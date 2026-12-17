import { readdir, readFile } from 'node:fs/promises';
import path from 'node:path';
import { pathToFileURL } from 'node:url';
import { parse } from 'parse5';

const defaultSite = 'https://skiddonakamura.github.io/wiggler/';

async function listFiles(directory, prefix = '') {
  const entries = await readdir(path.join(directory, prefix), { withFileTypes: true });
  const nested = await Promise.all(entries.map(entry => {
    const name = path.posix.join(prefix, entry.name);
    return entry.isDirectory() ? listFiles(directory, name) : [name];
  }));
  return nested.flat();
}

function inspect(html) {
  const elements = [];
  const ids = new Set();
  const text = [];
  function visit(node, inMain = false) {
    const attrs = Object.fromEntries((node.attrs ?? []).map(({ name, value }) => [name, value]));
    const main = inMain || node.tagName === 'main';
    if (node.tagName) {
      elements.push({ tag: node.tagName, attrs, inMain: main });
      if (attrs.id) ids.add(attrs.id);
      if (node.tagName === 'a' && attrs.name) ids.add(attrs.name);
    }
    if (node.nodeName === '#text' && main) text.push(node.value);
    if (node.tagName !== 'script' && node.tagName !== 'style') {
      for (const child of node.childNodes ?? []) visit(child, main);
    }
  }
  visit(parse(html));
  const meta = (name) => elements.find(el => el.tag === 'meta' && el.attrs.name === name)?.attrs.content;
  return {
    elements,
    ids,
    text: text.join(' '),
    noindex: /\bnoindex\b/i.test(meta('robots') ?? ''),
    legacy: meta('wiggler:legacy') === 'true' || elements.some(el => 'data-wiggler-legacy' in el.attrs),
    redirect: elements.some(el => el.tag === 'meta' && el.attrs['http-equiv']?.toLowerCase() === 'refresh'),
    description: meta('description'),
  };
}

function pagePath(file) {
  return file === 'index.html' ? '' : file.replace(/index\.html$/, '');
}

function resolveFile(pathname, files, base) {
  if (pathname === base.replace(/\/$/, '')) pathname = base;
  if (!pathname.startsWith(base)) return undefined;
  let relative;
  try { relative = decodeURIComponent(pathname.slice(base.length)); }
  catch { return undefined; }
  if (files.has(relative)) return relative;
  const index = `${relative.replace(/\/$/, '')}${relative ? '/' : ''}index.html`;
  return files.has(index) ? index : undefined;
}

/** Validate only local output; external HTTP links are intentionally not fetched. */
export async function auditBuild({ directory = 'dist', site = defaultSite } = {}) {
  const origin = new URL(site.endsWith('/') ? site : `${site}/`);
  const files = new Set(await listFiles(directory));
  const documents = new Map();
  for (const file of files) {
    if (file.endsWith('.html')) documents.set(file, inspect(await readFile(path.join(directory, file), 'utf8')));
  }
  const errors = [];
  const legacyWarnings = [];
  let legacyPages = 0;
  let redirects = 0;
  const report = (file, document, message) => (document.legacy && !document.redirect ? legacyWarnings : errors).push(`${file}: ${message}`);
  if (!files.has('sitemap-index.xml') && !files.has('sitemap.xml')) errors.push('Missing sitemap output.');

  for (const [file, document] of documents) {
    const current = new URL(pagePath(file), origin);
    if (document.legacy && !document.redirect) legacyPages++;
    if (document.redirect) redirects++;
    if (!document.legacy && !document.redirect && !document.noindex && file !== '404.html') {
      const canonicals = document.elements.filter(el => el.tag === 'link' && el.attrs.rel === 'canonical');
      if (canonicals.length !== 1 || canonicals[0]?.attrs.href !== current.href) {
        report(file, document, `expected one canonical URL: ${current.href}`);
      }
      if (!document.description?.trim()) report(file, document, 'missing page description');
      if (/\bTODO\b|\bLorem ipsum\b|\[AUTHOR\]|\bguide coming soon\b/i.test(document.text)) {
        report(file, document, 'template placeholder text is publicly indexable');
      }
    }

    function checkUrl(value, label, checkFragment = false) {
      if (!value || value === '#' || /^(?:data|mailto|tel|javascript|blob):/i.test(value)) return;
      let url;
      try { url = new URL(value, current); }
      catch { report(file, document, `invalid ${label}: ${value}`); return; }
      if (url.origin !== origin.origin) return;
      const target = resolveFile(url.pathname, files, origin.pathname);
      if (!target) {
        report(file, document, `missing local ${label}: ${value}`);
        return;
      }
      if (checkFragment && url.hash) {
        let id;
        try { id = decodeURIComponent(url.hash.slice(1).split(':~:')[0]); }
        catch { report(file, document, `invalid fragment: ${value}`); return; }
        const targetDocument = documents.get(target);
        if (id && targetDocument && !targetDocument.redirect && !targetDocument.ids.has(id)) {
          const output = document.legacy || targetDocument.legacy ? legacyWarnings : errors;
          output.push(`${file}: missing fragment: ${value}`);
        }
      }
    }

    for (const { tag, attrs, inMain } of document.elements) {
      if (tag === 'a') checkUrl(attrs.href, 'link', true);
      if (['img', 'script', 'iframe', 'video', 'audio', 'source', 'track'].includes(tag)) checkUrl(attrs.src, 'asset');
      if (tag === 'video') checkUrl(attrs.poster, 'video poster');
      if (tag === 'link' && ['stylesheet', 'icon', 'preload', 'modulepreload'].includes(attrs.rel)) checkUrl(attrs.href, 'asset');
      if ((tag === 'img' || tag === 'source') && attrs.srcset && !attrs.srcset.startsWith('data:')) {
        for (const candidate of attrs.srcset.split(',')) checkUrl(candidate.trim().split(/\s+/)[0], 'srcset asset');
      }
      const guideMedia = inMain && /\/weapons\//.test(current.pathname) && !document.legacy && !document.redirect;
      if (guideMedia && (tag === 'img' || tag === 'video') && !attrs.class?.split(/\s+/).includes('control-icon')) {
        if (!(Number(attrs.width) > 0 && Number(attrs.height) > 0)) report(file, document, `${tag} needs intrinsic width and height: ${attrs.src ?? attrs.poster}`);
        if (tag === 'img' && attrs.loading !== 'lazy' && attrs.fetchpriority !== 'high') report(file, document, `guide image is not lazy loaded: ${attrs.src}`);
        if (tag === 'video' && (!('controls' in attrs) || attrs.preload !== 'none' || !attrs.poster || 'autoplay' in attrs)) {
          report(file, document, 'guide video needs controls, preload="none", a poster, and no autoplay');
        }
      }
    }
  }
  return { errors: [...new Set(errors)], legacyWarnings: [...new Set(legacyWarnings)], pages: documents.size, legacyPages, redirects };
}

if (process.argv[1] && import.meta.url === pathToFileURL(path.resolve(process.argv[1])).href) {
  try {
    const result = await auditBuild({ directory: process.argv[2] ?? 'dist', site: process.env.SITE_URL ?? defaultSite });
    console.log(`Checked ${result.pages} HTML pages (${result.legacyPages} archived pages, ${result.redirects} redirects).`);
    if (result.legacyWarnings.length) {
      console.warn(`Archived-content warnings: ${result.legacyWarnings.length} (do not block release).`);
      for (const warning of result.legacyWarnings.slice(0, 12)) console.warn(`  ${warning}`);
    }
    if (result.errors.length) {
      for (const error of result.errors) console.error(`  ${error}`);
      console.error(`Build verification failed with ${result.errors.length} error(s).`);
      process.exitCode = 1;
    } else console.log('Build verification passed.');
  } catch (error) {
    console.error(`Build verification failed: ${error.message}`);
    process.exitCode = 1;
  }
}
