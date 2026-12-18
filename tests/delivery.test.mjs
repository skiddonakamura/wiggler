import test from 'node:test';
import assert from 'node:assert/strict';
import { execFileSync } from 'node:child_process';
import { readFileSync } from 'node:fs';
import deliveryIntegration, { archiveUrl, legacyTarget, redirectHtml, rewriteArchiveReferences, filterDraftSitemap } from '../src/utils/deliveryIntegration.mjs';

test('legacy URLs reach a migrated section or the preserved archive, including a deployment base', () => {
	const available = new Set(['/wilds/weapons/hammer/guide/']);
	assert.equal(legacyTarget('wilds/guide/hammer.html', available, '/wiggler/'), '/wiggler/wilds/weapons/hammer/guide/');
	assert.equal(legacyTarget('rise/guide/hammer.html', available, '/wiggler/'), '/wiggler/legacy/rise/guide/hammer.html');
	assert.equal(legacyTarget('rise.html', available, '/'), '/legacy/rise.html');
});

test('redirects have a no-JavaScript fallback and preserve query strings/fragments in JavaScript', () => {
	const html = redirectHtml('/wiggler/wilds/', 'https://example.com/wiggler/wilds/');
	assert.match(html, /http-equiv="refresh"/);
	assert.match(html, /href="\/wiggler\/wilds\/"/);
	assert.match(html, /location\.search \+ location\.hash/);
	assert.match(html, /noindex,follow/);
});

test('archive pretty links resolve to explicit files, including game pages beside directories', () => {
	const files = new Set(['index.html', 'wilds.html', 'about.html', 'wilds/guide/hammer.html', 'images/map.webp', 'buttons.json']);
	assert.equal(archiveUrl('../../wilds?tab=guide#builds', 'wilds/guide/hammer.html', files, '/wiggler/'), '/wiggler/legacy/wilds.html?tab=guide#builds');
	assert.equal(archiveUrl('hammer', 'wilds/guide/gunlance.html', files, '/wiggler/'), '/wiggler/legacy/wilds/guide/hammer.html');
	assert.equal(archiveUrl('https://www.wiggler.pet/about', 'wilds/guide/hammer.html', files, '/wiggler/'), '/wiggler/legacy/about.html');
	assert.equal(archiveUrl('https://wiggler.pet/', 'index.html', files, '/wiggler/'), '/wiggler/legacy/index.html');
	assert.equal(archiveUrl('/images/map.webp', '404.html', files, '/wiggler/'), '/wiggler/legacy/images/map.webp');
	for (const value of ['#timing', '//example.com/image.webp', 'https://example.com/about', 'mailto:guide@example.com', 'missing.html']) {
		assert.equal(archiveUrl(value, 'index.html', files, '/wiggler/'), value);
	}
});

test('legacy JS menus, CSS URLs, and control-data attributes retain archived assets', () => {
	const files = new Set(['wilds.html', 'wilds/guide/hammer.html', 'images/map.webp', 'buttons.json', 'didact_gothic.woff2']);
	const menu = 'this.innerHTML = `<a href="../../wilds"><img src="../../images/map.webp"></a>`;';
	assert.equal(rewriteArchiveReferences(menu, 'burger-menu_level_3.js', files, '/wiggler/'),
		'this.innerHTML = `<a href="/wiggler/legacy/wilds.html"><img src="/wiggler/legacy/images/map.webp"></a>`;');
	assert.equal(rewriteArchiveReferences('<script dataPath = "../../buttons.json"></script>', 'wilds/guide/hammer.html', files, '/wiggler/'),
		'<script dataPath="/wiggler/legacy/buttons.json"></script>');
	assert.equal(rewriteArchiveReferences("src:url('/didact_gothic.woff2')", 'Global.css', files, '/wiggler/'),
		"src:url('/wiggler/legacy/didact_gothic.woff2')");
});

test('pinned legacy navigation and article references point into the archive', () => {
	const cwd = new URL('../', import.meta.url);
	const { revision } = JSON.parse(readFileSync(new URL('../scripts/legacy-snapshot.json', import.meta.url), 'utf8'));
	const files = new Set(execFileSync('git', ['ls-tree', '-r', '--name-only', revision], { cwd, encoding: 'utf8' }).trim().split('\n'));
	const source = (filename) => execFileSync('git', ['show', `${revision}:${filename}`], { cwd, encoding: 'utf8' });
	const menu = rewriteArchiveReferences(source('burger-menu_level_3.js'), 'burger-menu_level_3.js', files, '/wiggler/');
	assert.match(menu, /href="\/wiggler\/legacy\/wilds\.html"/);
	assert.match(menu, /href="\/wiggler\/legacy\/wilds\/guide\/hammer\.html"/);
	assert.match(menu, /src="\/wiggler\/legacy\/images\/map\.webp"/);
	const article = rewriteArchiveReferences(source('wilds/guide/switch_axe.html'), 'wilds/guide/switch_axe.html', files, '/wiggler/');
	assert.match(article, /href="\/wiggler\/legacy\/Global\.css"/);
	assert.match(article, /src="\/wiggler\/legacy\/wilds\/guide\/images\/switch_axe_guide_intro\.webp"/);
	assert.match(article, /href="\/wiggler\/legacy\/about\.html"/);
	assert.match(article, /Content-Security-Policy/);
});

test('draft sitemap filtering respects the deployment prefix and leaves the index intact', () => {
	const entry = (route) => `<url><loc>https://example.com${route}</loc><lastmod>2026-12-15</lastmod></url>`;
	const drafts = new Set(['/wilds/weapons/bow/guide/']);
	const draft = entry('/wiggler/wilds/weapons/bow/guide/');
	const published = entry('/wiggler/wilds/weapons/hammer/guide/');
	const unrelated = entry('/other/wilds/weapons/bow/guide/');
	assert.equal(filterDraftSitemap(`<urlset>${draft}${published}${unrelated}</urlset>`, drafts, '/wiggler/'), `<urlset>${published}${unrelated}</urlset>`);
	const index = '<sitemapindex><sitemap><loc>https://example.com/wiggler/sitemap-0.xml</loc></sitemap></sitemapindex>';
	assert.equal(filterDraftSitemap(index, drafts, '/wiggler/'), index);
});

test('sitemap filtering is registered after integrations added during Starlight setup', () => {
	const integrations = [{ name: 'starlight' }, { name: '@astrojs/sitemap' }];
	deliveryIntegration().hooks['astro:config:setup']({ updateConfig(config) { integrations.push(...config.integrations); } });
	assert.equal(integrations.at(-1).name, 'wiggler-sitemap-finalize');
	assert.equal(typeof integrations.at(-1).hooks['astro:build:done'], 'function');
});

test('all 14 sidebar icons match the original weapon artwork in the pinned archive', async () => {
	const { weaponConfigs } = await import('../src/utils/siteConfig.ts');
	const { revision } = JSON.parse(readFileSync('scripts/legacy-snapshot.json', 'utf8'));
	assert.equal(weaponConfigs.length, 14);
	for (const { slug } of weaponConfigs) {
		const original = execFileSync('git', ['show', `${revision}:images/${slug}.webp`]);
		assert.deepEqual(readFileSync(`public/weapon-icons/${slug}.webp`), original, slug);
	}
});
