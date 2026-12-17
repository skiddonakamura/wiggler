import test from 'node:test';
import assert from 'node:assert/strict';
import { readFile, readdir } from 'node:fs/promises';
import path from 'node:path';
import { buildGuideAvailability, getAvailableGuideHref, getAvailableSections, getAvailableWeapons } from '../src/utils/guideAvailability.ts';

const entry = (id, status) => ({ id, data: status ? { publication: { status } } : {} });

test('draft and unclassified sections never appear in reader navigation', () => {
	const availability = buildGuideAvailability([
		entry('wilds/weapons/bow/guide', 'draft'),
		entry('wilds/weapons/bow/endgame'),
		entry('wilds/weapons/gunlance/guide', 'migration'),
		entry('wilds/weapons/hammer/progression', 'available'),
		entry('prototype', 'available'),
	]);
	assert.deepEqual(getAvailableWeapons(availability, 'wilds'), ['hammer', 'gunlance']);
	assert.deepEqual(getAvailableSections(availability, 'wilds', 'bow'), []);
	assert.equal(getAvailableGuideHref(availability, 'wilds', 'hammer', 'data'), '/wilds/weapons/hammer/progression/');
	assert.equal(getAvailableGuideHref(availability, 'rise', 'hammer', 'endgame'), '/rise/');
});

test('section order and preferred-section navigation remain stable', () => {
	const availability = buildGuideAvailability([
		entry('wilds/weapons/hammer/endgame', 'available'),
		entry('wilds/weapons/hammer/guide', 'available'),
		entry('wilds/weapons/hammer/progression', 'available'),
	]);
	assert.deepEqual(getAvailableSections(availability, 'wilds', 'hammer'), ['guide', 'progression', 'endgame']);
	assert.equal(getAvailableGuideHref(availability, 'wilds', 'hammer', 'endgame'), '/wilds/weapons/hammer/endgame/');
});

test('all draft content and templates opt out of search and indexing', async () => {
	const roots = ['src/content/docs', 'guide-template'];
	let drafts = 0;
	for (const root of roots) {
		const files = await readdir(root, { recursive: true });
		for (const file of files.filter((file) => /\.mdx?$/.test(file) && file !== 'README.md')) {
			const source = await readFile(path.join(root, file), 'utf8');
			const frontmatter = source.split('---')[1];
			assert.match(frontmatter, /publication:\s*\n\s+status: (draft|available|migration)/, `${root}/${file}`);
			if (!/status: draft/.test(frontmatter)) continue;
			drafts++;
			assert.match(frontmatter, /pagefind: false/, `${root}/${file} must not enter Pagefind`);
			assert.match(frontmatter, /content: noindex, follow/, `${root}/${file} must not be indexed`);
		}
	}
	assert.ok(drafts > 0);
});
