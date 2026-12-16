import test from 'node:test';
import assert from 'node:assert/strict';
import { mkdtemp, mkdir, writeFile, rm } from 'node:fs/promises';
import path from 'node:path';
import os from 'node:os';
import { auditBuild } from '../scripts/verify-build.mjs';

const site = 'https://example.test/wiggler/';
const html = (body, head = '') => `<!doctype html><html><head><meta name="description" content="A real guide"><link rel="canonical" href="${site}">${head}</head><body><main>${body}</main></body></html>`;
async function fixture(t, files) {
  const directory = await mkdtemp(path.join(os.tmpdir(), 'wiggler-verify-'));
  t.after(() => rm(directory, { recursive: true, force: true }));
  for (const [name, content] of Object.entries({ 'sitemap-index.xml': '<sitemapindex/>', ...files })) {
    await mkdir(path.dirname(path.join(directory, name)), { recursive: true });
    await writeFile(path.join(directory, name), content);
  }
  return directory;
}

test('resolves project-base links, encoded assets, and fragments', async t => {
  const directory = await fixture(t, { 'index.html': html('<h1 id="overview">Guide</h1><a href="/wiggler/#overview">Overview</a><img src="/wiggler/a%20b.webp">'), 'a b.webp': '' });
  assert.deepEqual((await auditBuild({ directory, site })).errors, []);
});

test('rejects broken links, fragments, placeholders, and incorrect canonicals', async t => {
  const directory = await fixture(t, { 'index.html': html('<p>TODO author</p><a href="/wiggler/#missing">Missing heading</a><a href="/outside/">Outside base</a>').replace(`href="${site}"`, 'href="https://example.test/"') });
  const { errors } = await auditBuild({ directory, site });
  assert.equal(errors.length, 4);
  assert.ok(errors.some(error => error.includes('missing fragment')));
  assert.ok(errors.some(error => error.includes('placeholder')));
});

test('reports inherited archive problems without blocking Astro output', async t => {
  const directory = await fixture(t, { 'index.html': html('<h1>Guides</h1>'), 'legacy/guide.html': html('<a href="missing.html">Old link</a>', '<meta name="wiggler:legacy" content="true"><meta name="robots" content="noindex">') });
  const result = await auditBuild({ directory, site });
  assert.deepEqual(result.errors, []);
  assert.equal(result.legacyPages, 1);
  assert.equal(result.legacyWarnings.length, 1);
});

test('checks guide media dimensions and demand loading', async t => {
  const route = 'wilds/weapons/sword_and_shield/guide/';
  const directory = await fixture(t, { 'index.html': html('Welcome'), [`${route}index.html`]: html('<img src="/wiggler/demo.webp"><video src="/wiggler/demo.mp4" autoplay></video>').replace(`href="${site}"`, `href="${site}${route}"`), 'demo.webp': '', 'demo.mp4': '' });
  const result = await auditBuild({ directory, site });
  assert.equal(result.errors.length, 4);
  assert.ok(result.errors.some(error => error.includes('no autoplay')));
});
