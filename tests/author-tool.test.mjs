import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { once } from 'node:events';
import { review, digest, limit } from '../author-tool/review.mjs';
import { catalog, prepare, server, source } from '../author-tool/server.mjs';

const c = catalog();
const id = 'wilds/weapons/charge_blade/progression.md';
const current = source(id, c);
const text = current.text + '\n\n## Test\n\n| Skill | Value |\n| --- | --- |\n| Raw | $x^2$ |\n\n$$\n\\frac{1}{2}\n$$\n';
const input = { id, ...current, text, reviewed: digest(text), confirmed: true, note: 'Author correction' };

test('preserves the full source and renders tables, inline/display math, line breaks and existing images', () => {
  const { html, warnings } = prepare(input, c, false);
  assert.match(html, /<table>/);
  assert.equal(html.match(/<math /g).length, 2);
  assert.match(html, /<br>/);
  assert.match(html, /src="\/media\/wilds\/charge_blade\/images\//);
  assert.doesNotMatch(html, /<a href=/);
  assert.deepEqual(warnings, []);
  const proposal = JSON.parse(JSON.stringify(prepare(input, c, true)));
  assert.equal(proposal.text, text);
  assert.equal(proposal.base, digest(current.text));
  assert.equal(proposal.revision, digest(text));
  assert.equal(proposal.path, current.path);
  assert.equal(readFileSync(current.path, 'utf8'), current.text);
});

test('rejects stale, unreviewed, misdirected or empty proposals', () => {
  for (const change of [{ base: 'stale' }, { commit: 'old' }, { reviewed: 'wrong' }, { confirmed: false },
    { note: '  ' }, { id: '../README.md' }, { id: id.replace('progression.md','guide.mdx') },
    { text: text.replace('status: available', 'status: draft') }, { text: current.text }])
    assert.throws(() => prepare({ ...input, ...change }, c, true));
});

test('flags lost media, math, source links and tables, blocks active or unsupported markup', () => {
  const header = '---\ntitle: Test\n---\n';
  const image = [...c.assets][0];
  const original = header + '![a](' + image + ')\n\n$x$\n\n[Source](https://example.org)\n\n| a |\n| - |\n| b |\n';
  const { warnings } = review(original, header + 'Replacement', c.assets);
  for (const type of ['image','inlineMath','link','table','shorter']) assert.ok(warnings.some(w => w.includes(type)));
  for (const body of ['<script>bad()</script>', '![x](https://example.org/x.png)', '![x](/missing.png)',
    '[bad](javascript:alert)', '<img src=x onerror=alert()>', '$\\badcommand$', 'x'.repeat(limit+1), ' ', '\0'])
    assert.throws(() => review(original, header + body, c.assets), body.slice(0, 20));
});

test('draft available by direct selection, header remains locked', () => {
  const draft = source('rise/weapons/charge_blade/guide.md', c);
  const next = draft.text + '\n\n## Notes\n';
  assert.match(next, /status: draft/);
  assert.match(review(draft.text, next, c.assets).html, /<h2>Notes/);
  assert.throws(() => review(draft.text, next.replace('pagefind: false', 'pagefind: true'), c.assets));
});

test('HTTP boundary denies cross-origin writes, unknown assets and traversal', async t => {
  const app = server(c).listen(0, '127.0.0.1');
  t.after(() => app.close());
  await once(app, 'listening');
  const origin = 'http://127.0.0.1:' + app.address().port;
  const post = (path, data, from = origin) => fetch(origin + path, {
    method: 'POST', headers: { origin: from, 'content-type': 'application/json' }, body: JSON.stringify(data),
  });
  assert.equal((await post('/export', input, 'https://example.org')).status, 403);
  assert.equal((await post('/source', { id: '../../package.json' })).status, 400);
  assert.equal((await fetch(origin + '/media/package.json')).status, 404);
  assert.equal((await post('/preview', input)).status, 200);
  assert.equal((await (await post('/export', input)).json()).text, text);
});

test('MDX and HTML-heavy guides allow only pinned note requests, never replacement text', () => {
  for (const id of ['wilds/weapons/charge_blade/guide.mdx', 'wilds/weapons/switch_axe/endgame.md']) {
    const info = source(id, c);
    assert.ok(info.reason);
    assert.equal(info.text, undefined);
    const note = { ...info, id, mode: 'request', confirmed: true, note: 'Review the set link' };
    const request = prepare(note, c, true);
    assert.equal(request.format, 'wiggler-request-v1');
    assert.equal(request.text, undefined);
    assert.throws(() => prepare({ ...note, text: '<BuildCard />' }, c, true));
    assert.throws(() => prepare({ ...note, base: 'stale' }, c, true));
  }
});

test('Markdown Math Hunter URLs are preserved byte for byte and cannot be silently replaced by cards', () => {
  const url = 'https://www.mathhunter.ca/switchaxe.html?id=weapon;gem;armor%20set&rank=3';
  const old = '---\ntitle: Set\n---\n[Search](' + url + ')\n';
  const next = old + '\nExtra advice.\n';
  const result = review(old, next, c.assets);
  assert.equal(result.changes.filter(x => !x.removed).map(x => x.value).join(''), next);
  assert.doesNotMatch(result.html, /href=/);
  assert.deepEqual(review(old, next.replace('gem','other'), c.assets).linkChange, { before: [url], after: [url.replace('gem','other')] });
  assert.deepEqual(review(old, next.replace(url, 'https://example.org'), c.assets).linkChange, { before: [url], after: [] });
  for (const card of ['<BuildCard title={run()} />',':::set-card','import Card from "./card"'])
    assert.throws(() => review(old, next + card, c.assets));
});

test('changing or deleting a real Math Hunter link requires revision-specific confirmation', () => {
  const id = 'wilds/weapons/switch_axe/data.md';
  const guide = source(id, c);
  const old = 'https://mathhunter.ca/switchaxe.html';
  for (const replacement of [old + '?id=changed;set', 'https://example.org/']) {
    const text = guide.text.replace(old, replacement);
    const proposal = { ...input, ...guide, id, text, reviewed: digest(text) };
    const preview = prepare(proposal, c, false);
    assert.ok(preview.linkChange.before.includes(old));
    assert.throws(() => prepare(proposal, c, true), /Math Hunter/);
    assert.throws(() => prepare({ ...proposal, linksReviewed: digest(text + ' ') }, c, true), /Math Hunter/);
    const saved = prepare({ ...proposal, linksReviewed: preview.revision }, c, true);
    assert.deepEqual(saved.linkChange, preview.linkChange);
    assert.equal(saved.text, text);
  }
});
