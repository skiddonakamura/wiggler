import assert from 'node:assert/strict';
import { existsSync, readFileSync } from 'node:fs';
import { parse } from 'parse5';
import { weaponConfigs } from '../src/utils/siteConfig.ts';

const attr = (node, name) => node.attrs?.find(a => a.name === name)?.value;
const text = node => node.value ?? node.childNodes.map(text).join('');
function find(node, tag) {
	const matches = node.tagName === tag ? [node] : [];
	for (const child of node.childNodes ?? []) matches.push(...find(child, tag));
	return matches;
}

const base = '/wiggler/';
const published = weaponConfigs.filter(({ slug }) => existsSync(`dist/wilds/${slug}/guide/index.html`));
for (const current of published) {
	const page = parse(readFileSync(`dist/wilds/${current.slug}/guide/index.html`, 'utf8'));
	const sidebar = find(page, 'nav').find(nav => attr(nav, 'aria-label') === 'Monster Hunter Wilds weapons');
	assert.ok(sidebar, current.slug);
	const links = find(sidebar, 'a');
	assert.equal(links.length, published.length);
	for (const [index, { slug, label }] of published.entries()) {
		const link = links[index];
		assert.equal(attr(link, 'href'), `${base}wilds/${slug}/guide/`);
		assert.equal(attr(link, 'aria-current'), slug === current.slug ? 'page' : undefined);
		assert.equal(text(link).trim(), label);
		const icons = find(link, 'img');
		assert.equal(icons.length, 1, slug);
		assert.equal(attr(icons[0], 'alt'), '', slug);
		assert.equal(attr(icons[0], 'src'), `${base}weapon-icons/${slug}.webp`);
	}
}
console.log(`Verified ${published.length} Wilds guide sidebars.`);
