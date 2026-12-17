import { execFileSync } from 'node:child_process';
import { readFile, readdir, mkdir, writeFile, rm } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = fileURLToPath(new URL('../../', import.meta.url));
const escapeHtml = (value) => value.replaceAll('&', '&amp;').replaceAll('"', '&quot;').replaceAll('<', '&lt;');

async function walk(directory) {
	return (await Promise.all((await readdir(directory, { withFileTypes: true })).map((entry) => entry.isDirectory()
		? walk(path.join(directory, entry.name)) : path.join(directory, entry.name)))).flat();
}

export function legacyTarget(filename, publishedRoutes, base = '/') {
	const prefix = base.replace(/\/$/, '');
	const match = filename.match(/^(wilds|rise|world)\/(guide|progression|endgame)\/([\w_]+)\.html$/);
	const route = match ? `/${match[1]}/weapons/${match[3]}/${match[2]}/` : null;
	return prefix + (route && publishedRoutes.has(route) ? route : `/legacy/${filename}`);
}

export function redirectHtml(target, canonical) {
	return `<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width"><meta name="robots" content="noindex,follow"><meta name="wiggler:legacy" content="true"><title>Guide moved | Wiggler</title><link rel="canonical" href="${escapeHtml(canonical)}"><meta http-equiv="refresh" content="0;url=${escapeHtml(target)}"></head><body data-pagefind-ignore="all"><p>This guide has moved. <a href="${escapeHtml(target)}">Continue to the guide</a>.</p><script>location.replace(${JSON.stringify(target)} + location.search + location.hash);</script></body></html>`;
}

/** Resolve trusted legacy links to explicit archive files, including old pretty URLs. */
export function archiveUrl(value, filename, files, base = '/') {
	if (!value || value.startsWith('#') || value.startsWith('//')) return value;
	const url = new URL(value, `https://legacy.invalid/${filename}`);
	if (!['legacy.invalid', 'wiggler.pet', 'www.wiggler.pet'].includes(url.hostname)) return value;
	if (!['http:', 'https:'].includes(url.protocol)) return value;
	let source = decodeURIComponent(url.pathname).replace(/^\/+/, '').replace(/\/$/, '');
	if (!source) source = 'index.html';
	if (!files.has(source) && files.has(`${source}.html`)) source += '.html';
	if (!files.has(source)) return value;
	return `${base.replace(/\/+$/, '')}/legacy/${source}${url.search}${url.hash}`;
}

/** Rewrites HTML attributes in documents and trusted legacy JS templates alike. */
export function rewriteArchiveReferences(source, filename, files, base = '/') {
	let result = source.replace(/\b(href|src|poster|dataPath)\s*=\s*(['"])(.*?)\2/gi,
		(_match, name, quote, value) => `${name}=${quote}${archiveUrl(value, filename, files, base)}${quote}`);
	if (filename.endsWith('.css')) {
		result = result.replace(/url\(\s*(['"]?)([^)'"\s]+)\1\s*\)/gi,
			(_match, quote, value) => `url(${quote}${archiveUrl(value, filename, files, base)}${quote})`);
	}
	return result;
}

export function filterDraftSitemap(xml, drafts, base = '/') {
	const prefix = base.replace(/\/+$/, '');
	return xml.replace(/<url>.*?<loc>(.*?)<\/loc>.*?<\/url>/gs, (entry, url) => {
		const pathname = new URL(url).pathname;
		if (prefix && !pathname.startsWith(`${prefix}/`)) return entry;
		const route = pathname.slice(prefix.length).replace(/\/?$/, '/');
		return drafts.has(route) ? '' : entry;
	});
}

export default function deliveryIntegration() {
	let config;
	const drafts = new Set();
	return {
		name: 'wiggler-delivery',
		hooks: {
			'astro:config:setup': ({ updateConfig }) => {
				// Starlight appends its sitemap integration during setup. Append our
				// finalizer after it so drafts cannot be reintroduced by a later writer.
				updateConfig({ integrations: [{
					name: 'wiggler-sitemap-finalize',
					hooks: { 'astro:build:done': async ({ dir }) => {
						const out = fileURLToPath(dir);
						for (const file of (await readdir(out)).filter((name) => /^sitemap.*\.xml$/.test(name))) {
							const filename = path.join(out, file);
							await writeFile(filename, filterDraftSitemap(await readFile(filename, 'utf8'), drafts, config.base));
						}
					} },
				}] });
			},
			'astro:config:done': ({ config: resolved }) => { config = resolved; },
			'astro:build:done': async ({ dir, logger }) => {
				const out = fileURLToPath(dir);
				const base = config.base.replace(/\/$/, '');
				const origin = config.site ?? 'https://skiddonakamura.github.io';
				const publishedRoutes = new Set();
				drafts.clear();
				for (const file of await walk(path.join(root, 'src/content/docs'))) {
					if (!/\.mdx?$/.test(file)) continue;
					const text = await readFile(file, 'utf8');
					const route = '/' + path.relative(path.join(root, 'src/content/docs'), file).replace(/\.mdx?$/, '').replace(/(^|\/)index$/, '') + '/';
					const normalized = route.replaceAll('//', '/');
					(/status:\s*['"]?draft(?:['"]|\s|$)/.test(text.split('---')[1] ?? '') ? drafts : publishedRoutes).add(normalized);
				}
				const { revision } = JSON.parse(await readFile(path.join(root, 'scripts/legacy-snapshot.json'), 'utf8'));
				let files;
				try {
					files = execFileSync('git', ['ls-tree', '-r', '--name-only', revision], { cwd: root, encoding: 'utf8' }).trim().split('\n')
						.filter((file) => /^(?:[^/.][^/]*\.(?:html|css|js|json|woff2|otf|ico)|(?:images|wilds|rise|world|other)\/)/.test(file));
				} catch {
					throw new Error(`Legacy snapshot ${revision} is missing. Fetch repository history (CI checkout fetch-depth: 0) before building.`);
				}
				const archiveFiles = new Set(files);
				await mkdir(path.join(out, 'legacy'), { recursive: true });
				await writeFile(path.join(out, 'legacy', 'archive-banner.css'),
					'.wiggler-archive-banner{padding:12px;background:#213c39;color:#fff;font:16px/1.5 system-ui;text-align:center}.wiggler-archive-banner a{color:#d6fff1}\n');
				let redirects = 0;
				for (const filename of files) {
					let bytes = execFileSync('git', ['show', `${revision}:${filename}`], { cwd: root, maxBuffer: 32 * 1024 * 1024 });
					if (/\.(?:html|js|css)$/.test(filename)) {
						bytes = Buffer.from(rewriteArchiveReferences(bytes.toString(), filename, archiveFiles, config.base));
					}
					if (filename.endsWith('.html')) {
						let html = bytes.toString();
						const head = `<meta name="robots" content="noindex,follow"><meta name="wiggler:legacy" content="true"><link rel="stylesheet" href="${base}/legacy/archive-banner.css">`;
						html = html.replace(/<head[^>]*>/i, (tag) => tag + head);
						const banner = `<aside class="wiggler-archive-banner">Archived guide — this page has not been reviewed for the current game version. <a href="${base}/">Visit the current Wiggler guides</a>.</aside>`;
						html = html.replace(/<body([^>]*)>/i, `<body$1 data-pagefind-ignore="all">${banner}`);
						bytes = Buffer.from(html);
						if (!['index.html', '404.html'].includes(filename)) {
							const target = legacyTarget(filename, publishedRoutes, config.base);
							const destination = path.join(out, filename);
							await mkdir(path.dirname(destination), { recursive: true });
							await writeFile(destination, redirectHtml(target, new URL(target, origin).href));
							redirects++;
						}
					}
					const destination = path.join(out, 'legacy', filename);
					await mkdir(path.dirname(destination), { recursive: true });
					await writeFile(destination, bytes);
				}

				const manifest = JSON.parse(await readFile(path.join(root, '.cache/guide-media.json'), 'utf8'));
				const html = (await Promise.all((await walk(out)).filter((file) => file.endsWith('.html')).map((file) => readFile(file, 'utf8')))).join('\n');
				let removedBytes = 0;
				for (const [url, asset] of Object.entries(manifest.images)) {
					// Keep source animations in the repository, but do not ship unused 20 MB copies.
					if (asset.kind === 'video' && !html.includes(url)) {
						await rm(path.join(out, url.slice(1)), { force: true });
						removedBytes += asset.originalBytes;
					}
				}
				logger.info(`Preserved ${files.length} archive files and ${redirects} legacy routes; omitted ${(removedBytes / 1e6).toFixed(1)} MB of replaced animations.`);
			},
		},
	};
}
