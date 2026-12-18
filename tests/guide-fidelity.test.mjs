import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import test from 'node:test';
import { createMarkdownProcessor } from '@astrojs/markdown-remark';

async function firstList(markdown) {
	let list;
	const processor = await createMarkdownProcessor({
		remarkPlugins: [() => tree => { list = tree.children.find(node => node.type === 'list'); }],
	});
	await processor.render(markdown);
	return list;
}

function read(route) {
	return readFileSync(new URL('../src/content/docs/wilds/weapons/' + route, import.meta.url), 'utf8');
}

test('the Bow comparison has one clip and both coating sets per route', () => {
	const guide = read('bow/guide.mdx').split('## Advanced Combos')[1].split('## Additional Information')[0];
	const routes = [...guide.matchAll(/<BowCombo (.*?)<\/BowCombo>/gs)].map(match => match[1]);
	assert.equal(routes.length, 9);
	for (const route of routes) {
		assert.equal(route.match(/<video /g)?.length, 1);
		assert.match(route, /close=\{\{mvRate:/);
		assert.match(route, /pierce=\{\{mvRate:/);
	}
	assert.match(routes[0], /seconds=\{3\.72\}.*Reload.*CS1.*CS2.*PS3.*PV3/);
	assert.match(routes[0], /mvRate: 50\.9.*mvRate: 79\.5/s);
});

test('each Perfect Rush hit owns both timing results and their formulas', async () => {
	const section = read('sword_and_shield/guide.mdx').split('#### 6.5.2.')[1];
	const hits = await firstList(section);
	assert.equal(hits.children.length, 3);
	for (const hit of hits.children) {
		const results = hit.children.find(node => node.type === 'list');
		assert.equal(results.children.length, 2);
	}
	assert.match(section, /timed: \$40 \+ 40 \+ 45 = 125/);
	assert.match(section, /mistimed: \$10 \+ 10 \+ 15 = 35/);
});

test('the Artian reinforcement choices stay subordinate to step three', async () => {
	for (const weapon of ['light_bowgun', 'heavy_bowgun']) {
		const section = read(weapon + '/endgame.md').split('#### 2.2.3 ')[1].split('#### 2.2.4')[0];
		const steps = await firstList(section);
		assert.ok(steps.ordered);
		assert.equal(steps.children.length, 3);
		const choices = steps.children[2].children.find(node => node.type === 'list');
		assert.equal(choices.children.length, 2);
	}
});

test('Bow routes keep one disclosure cue alongside the native summary', () => {
	const component = readFileSync(new URL('../src/components/BowCombo.astro', import.meta.url), 'utf8');
	const css = readFileSync(new URL('../src/styles/bow-guides.css', import.meta.url), 'utf8');
	assert.equal(component.match(/class="bow-chevron"/g)?.length, 1);
	assert.match(css, /\.bow-route > summary::before\s*\{\s*content: none;/);
	assert.match(css, /\.bow-route\[open\] \.bow-chevron\s*\{\s*transform: rotate\(90deg\)/);
});
