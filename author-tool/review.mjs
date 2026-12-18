import { createHash } from 'node:crypto';
import { diffLines } from 'diff';
import { VFile } from 'vfile';
import { unified } from 'unified';
import parse from 'remark-parse';
import gfm from 'remark-gfm';
import math from 'remark-math';
import rehype from 'remark-rehype';
import katex from 'rehype-katex';
import stringify from 'rehype-stringify';
import { visit } from 'unist-util-visit';

export const digest = text => createHash('sha256').update(text).digest('hex');
export const limit = 256 * 1024;

function split(text) {
  const header = /^---\r?\n[\s\S]*?\r?\n---(?:\r?\n|$)/.exec(text)?.[0];
  if (!header) throw Error('Use the complete Markdown file, including its original metadata.');
  return { header, body: text.slice(header.length) };
}

function inspect(body, assets) {
  if (/<\/?[A-Z][\w.]*Card\b|^ *(?:import\s|export\s|:{2,}[\w-]*card\b)/im.test(body))
    throw Error('Card components and directives need maintainer review. Keep their original source intact.');
  const pipeline = unified().use(parse).use(gfm).use(math);
  const tree = pipeline.parse(body);
  const protectedItems = new Map();
  const links = [];
  visit(tree, node => {
    if (node.type === "html" && /^<br *\/?>$/i.test(node.value)) {
      node.type = "break";
      return;
    }
    if (['html', 'imageReference', 'linkReference', 'definition', 'yaml'].includes(node.type))
      throw Error('Raw HTML and reference-style links or images are unsupported. No conversion was made.');
    if (node.type === 'image') {
      if (!assets.has(node.url)) throw Error('Use an existing repository PNG, JPEG, GIF or WebP image: ' + node.url);
    }
    if (node.type === 'link' && !/^(?:https?:\/\/|mailto:|#|\/(?!\/))/i.test(node.url))
      throw Error('Use HTTPS, mailto, fragment or site-root links.');
    if (node.type === 'link' && /^https?:/i.test(node.url)) {
      const host = new URL(node.url).hostname;
      if (/(^|\.)mathhunter\.ca\.?$/i.test(host)) links.push(node.url);
    }
    if (['image', 'math', 'inlineMath', 'link', 'table', 'code'].includes(node.type)) {
      const value = node.url ?? (node.type === 'table' ? 'table' : node.value);
      const key = node.type + ': ' + value;
      protectedItems.set(key, (protectedItems.get(key) ?? 0) + 1);
    }
  });
  return { pipeline, tree, protectedItems, links };
}

export function originalPreview(text, assets) {
  return render(inspect(split(text).body, assets));
}

export function review(base, candidate, assets) {
  if (typeof candidate !== 'string' || Buffer.byteLength(candidate) > limit ||
      candidate.includes('\0') || !candidate.isWellFormed()) throw Error('Expected UTF-8 Markdown up to 256 KiB.');
  if (candidate === base) throw Error('No changes yet. Edit the source or choose an updated file.');
  const old = split(base), next = split(candidate);
  if (old.header !== next.header) throw Error('Metadata or guide mismatch. Start from the selected source and keep the header unchanged.');
  if (!next.body.trim()) throw Error('The guide body cannot be empty.');
  const before = inspect(old.body, assets);
  const { pipeline, tree, protectedItems, links } = inspect(next.body, assets);
  // Compare ordered occurrences, including duplicates and swapped set targets.
  const linkChange = JSON.stringify(before.links) === JSON.stringify(links)
    ? null : { before: before.links, after: links };
  const warnings = [];
  for (const [item, count] of before.protectedItems) {
    if ((protectedItems.get(item) ?? 0) >= count) continue;
    warnings.push('Removed or changed ' + item.slice(0, 120));
  }
  if (next.body.length < old.body.length * 0.8) warnings.push('The guide is over 20% shorter.');
  const changes = diffLines(base, candidate, { maxEditLength: 3000, timeout: 1500 });
  if (!changes) throw Error('Too many changes to compare safely. Split this update.');
  return { html: render({ pipeline, tree }), warnings, changes, linkChange };
}

function render({ pipeline, tree }) {
  // Only local raster images can load. Keep links visible but inert in the preview.
  visit(tree, 'image', n => { n.url = '/media' + n.url; });
  const renderer = pipeline().use(rehype).use(katex, {
    trust: false, maxExpand: 500, maxSize: 20, output: 'mathml',
  }).use(stringify);
  const file = new VFile();
  const rendered = renderer.runSync(tree, file);
  if (file.messages.length) throw Error('Check the equation syntax before exporting.');
  visit(rendered, 'element', n => {
    if (n.tagName === 'a') {
      n.properties.title = n.properties.href;
      delete n.properties.href;
    }
    if (n.properties.className?.includes('katex-error')) throw Error('Check the equation syntax before exporting.');
  });
  return renderer.stringify(rendered);
}
