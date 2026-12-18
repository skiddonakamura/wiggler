import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import test from 'node:test';
import { mvFixtures } from './fixtures/wilds-mv.mjs';

const read = (slug) => readFileSync(new URL(`../src/content/docs/wilds/${slug}.md`, import.meta.url), 'utf8');

// Capcom English (US) version selector, through 1.043.00.02.
const archive = {
	'010': ['01.00', '00.00'],
	'011': ['00.00'],
	'020': ['02.00', '01.00', '00.00'],
	'021': ['03.00', '02.00', '01.00', '00.00'],
	'030': ['02.02', '02.01', '02.00', '01.00', '00.00'],
	'040': ['03.02', '03.01', '03.00', '02.00', '01.00', '00.00'],
	'041': ['03.00', '02.00', '01.00', '00.00'],
	'042': ['00.03', '00.02', '00.01', '00.00'],
	'043': ['00.02', '00.00'],
};

test('each Capcom version has its own platform scope and official URL', () => {
	const index = read('data');
	const steam = new Set();
	for (const [series, builds] of Object.entries(archive)) {
		assert.ok(index.includes(`/wilds/patches/1-${series}/`));
		const text = read(`patches/1-${series}`);
		assert.doesNotMatch(text, /\[\/?(?:list|img|b|h\d|\*)\]/);
		const posts = text.split(/^## Ver\. /m).slice(1);
		assert.deepEqual(posts.map(post => post.split('\n')[0]), builds.map(b => `1.${series}.${b}`));
		for (const post of posts) {
			const version = post.split('\n')[0];
			assert.ok(post.includes(`https://info.monsterhunter.com/wilds/update/en-us/Ver.${version}.html`));
			assert.match(post, /\*\*(?:PS5|Steam|Nintendo Switch 2)/);
			assert.match(post, /Release Date/);
			const id = post.match(/steam_community_announcements\/(\d+)/)?.[1];
			if (id) steam.add(id);
		}
	}
	assert.equal(steam.size, 27);
});

test('platform-specific fixes and archive corrections survive the import', () => {
	const switchPatch = read('patches/1-043').split('## Ver. 1.043.00.00')[0];
	assert.match(switchPatch, /Nintendo Switch 2 only[\s\S]*December 11, 2026[\s\S]*The Faithful Keepers/);
	assert.doesNotMatch(switchPatch, /steam_community_announcements/);
	assert.match(read('patches/1-042'), /PS5 Prologue Demo 1.0.1/);
	assert.match(read('patches/1-010'), /voice pitch settings/);
	assert.match(read('patches/1-020'), /RTX 2000/);
	assert.match(read('patches/1-020'), /Seikret Customization after the reset/);
});

test('Wilds MV comparisons retain both source versions and distinguish missing values from zero', () => {
	let previous = '000';
	for (const version of ['001', '010', '011', '020', '021', '030', '040', '041']) {
		const text = read(`patches/mv-${version}`);
		for (const v of [previous, version]) assert.ok(text.includes(`[1.${v}](https://`));
		for (const line of text.split('\n').filter(line => line.startsWith('| ') && line.includes(' · ') && !line.includes('RSID'))) {
			const [before, after] = line.split('|').slice(3, 5).map(cell => cell.trim());
			assert.notEqual(before, after);
			if (![before, after].includes('—')) assert.ok(distinct(before, after), line);
			for (const value of [before, after]) assert.match(value, /^(?:—|-?\d+(?:\.\d+)?)$/);
		}
		previous = version;
	}
	assert.match(read('patches/mv-030'), /PlShell_Slinger_Collab01 · 0 \| — \| 0 \|/);
	assert.match(read('patches/moves'), /Spinning Crimson Slash \| 55 \| 55 \| 60/);
});

test('later MV coverage separates compared fields from the unverified Switch 2 patch', () => {
	const index = read('data');
	const fields = index.split('### Fields that matched')[1].split('## Motion value sources')[0];
	const names = [...fields.matchAll(/`(\w+)`/g)].map(match => match[1]);
	assert.equal(new Set(names).size, 30);
	assert.match(index, /1\.043\.00\.02 · Nintendo Switch 2 only.*No matching Switch 2 export/);
	for (const version of ['042', '043']) {
		assert.ok(read(`patches/1-${version}`).includes('/wilds/data/#mv-verification'));
	}
});

// Reject a comparison whose only difference is a floating-point export tail.
// This guard never rounds published numbers or treats a missing value as zero.
function distinct(a, b) {
	const x = Number(a);
	const y = Number(b);
	if (!Number.isFinite(x) || !Number.isFinite(y)) return a !== b;
	return Math.abs(x - y) > Number.EPSILON * Math.max(Math.abs(x), Math.abs(y));
}

function rows(text) {
	return text.split('\n').filter(line => line.startsWith('| ') && !/^\| (Attack \||---)/.test(line))
		.map(line => line.split('|').slice(1, -1).map(cell => cell.trim()));
}

test('MV tables use sheet display precision and contain no noise-only changes', () => {
	const moves = read('patches/moves');
	// Google Sheets formatted CSV, column B. LBG uses Regular Shot.
	for (const [weapon, version, name, expected] of [
		['LBG', '1.010', 'Normal Lv3', '18.525'],
		['LBG', '1.010', 'Spread Lv1', '7.7'],
		['HBG', '1.011', 'Normal Lv2', '23.8'],
		['HBG', '1.011', 'Spread Lv2', '14.95'],
		['HBG', '1.011', 'Spread Lv3', '16.9'],
		['Lance', '1.040', 'Double Counter-thrust 1 Lv2', '46.2'],
	]) {
		const section = moves.split(`### ${weapon}\n`)[1].split('\n### ')[0];
		const column = section.match(/^\| Attack .*$/m)[0].split(' | ').indexOf(version);
		assert.equal(rows(section).find(row => row[0] === name)[column], expected);
	}
	assert.equal(distinct('7.699999999999999', '7.7'), false);
	assert.equal(distinct('18.525', '18.525000000000002'), false);
	assert.equal(distinct('4.4217', '4.4218'), true);
	assert.match(read('patches/mv-011'), /6 \| 4\.4217 \|/);
	for (const [name, ...cells] of rows(moves)) {
		cells.pop(); // Capcom references
		const values = cells.filter(x => x !== '—');
		assert.ok(values.some((v, i) => i && distinct(v, values[i - 1])), name);
		for (const [i, value] of values.entries()) {
			assert.doesNotMatch(value, /\.\d{12,}/);
			if (i && value !== values[i - 1]) assert.ok(distinct(value, values[i - 1]), name);
		}
	}
});

test('combined histories retain unique coverage, alternative values and source credits', () => {
	const moves = read('patches/moves');
	const table = rows(moves);
	for (const name of ['Charged Slash Lv1', 'Spinning Crimson Slash', 'Encore (hit 2, Failed Timing)', 'Dodge Slash']) {
		assert.equal(table.filter(row => row[0] === name).length, 1, name);
	}
	assert.match(moves, /Charged Slash Lv1 \| 101 \| 101 \| 101 \| 101 \| 106 \| 106 \| 106 \| 106/);
	assert.match(moves, /Strong Wide Slash Lv3 \| 130 \| 130 \| — \| — \| 134/);
	assert.match(moves, /Strong Wide Slash Lv3 \(multi-weapon\).*124.*conflict/);
	assert.match(moves, /Spirit Roundslash .*38\(42\)/);
	for (const author of ['cryptidtracker', 'Peppo', 'Trasiva', 'cerasium', 'dtlnor']) assert.ok(moves.includes(author));
});

test('MV references point to unique lines in the indicated Capcom release', () => {
	const targets = new Map();
	for (const series of Object.keys(archive)) {
		for (const post of read(`patches/1-${series}`).split(/^## Ver\. /m).slice(1)) {
			for (const [, id, text] of post.matchAll(/^- <span id="(mv-[\w-]+)"(?: data-source="(?:steam|ja-jp)")?>(.+)<\/span>.*$/gm)) {
				assert.ok(post.startsWith(`1.${series}.00.00\n`));
				const key = `${series}/#${id}`;
				assert.ok(!targets.has(key), key);
				targets.set(key, text);
			}
		}
	}
	const linked = new Set();
	for (const slug of ['moves', ...['010', '011', '020', '021', '030', '040', '041'].map(v => 'mv-' + v)]) {
		const text = read('patches/' + slug);
		for (const [, key] of text.matchAll(/\/wilds\/patches\/1-(\d{3}\/#mv-[\w-]+)/g)) {
			assert.ok(targets.has(key), key);
			linked.add(key);
		}
		for (const row of rows(text)) {
			const label = row.at(-1);
			assert.match(label, /#mv-|ambiguous|unnoted|one-sided/i);
			for (const [, v, dest] of label.matchAll(/\[1\.(\d{3})[^\]]*\]\(\/wilds\/patches\/1-(\d{3})\//g)) {
				assert.equal(v, dest);
				if (slug !== 'moves') assert.equal(slug, 'mv-' + v);
			}
			if (row.slice(2, 4).includes('—') && slug !== 'moves') assert.equal(label, 'One-sided');
		}
	}
	assert.deepEqual(linked, new Set(targets.keys()));
	assert.match(targets.get('020/#mv-chop'), /Chop and Side Slash.*decreased/);
	assert.match(targets.get('020/#mv-follow-up'), /Follow-up Heavy Slam.*increased/);
	assert.match(targets.get('011/#mv-lbg-normal'), /Normal Ammo/);
	assert.match(targets.get('011/#mv-hbg-spread'), /Spread Ammo/);
	const moves = read('patches/moves');
	assert.match(moves, /Dragon Piercer \| 23 .*1-040\/#mv-piercer/);
	assert.match(moves, /Charged Shot Lv1 .*1-040\/#mv-charged-shot/);
	assert.match(moves, /Charged Slash Lv3 .*1-021\/#mv-charged.*1-040\/#mv-charged/);
	assert.match(moves, /Counter Slash \| 60 .*1-020\/#mv-counter.*1-021\/#mv-counter/);
	assert.match(moves, /Crimson Slash II \(1st hit\).*1\.020 ambiguous/);
	assert.match(moves, /Crimson Slash III \(1st hit\).*1-020\/#mv-crimson/);
	assert.match(moves, /Normal Lv3 \| 18\.525 .*1-011\/#mv-lbg-normal/);
	assert.match(moves, /Spread Lv2 \| 12\.65 .*1-011\/#mv-hbg-spread/);
});

test('rendered MV cells pair each existing reference with its version, exact line and source', async t => {
	const { createMarkdownProcessor } = await import('@astrojs/markdown-remark');
	const { default: config } = await import('../astro.config.mjs');
	const processor = await createMarkdownProcessor(config.markdown.processor.options);
	const { parseFragment } = await import('parse5');
	const contents = node => node.value ?? node.childNodes.map(contents).join('');
	const attr = (node, name) => node.attrs?.find(a => a.name === name)?.value;
	const find = (node, tag) => node.tagName === tag ? [node] : (node.childNodes ?? []).flatMap(child => find(child, tag));
	const checkQualification = (cell, qualification, key) => {
		const statuses = find(cell, 'span').filter(node => attr(node, 'class') === 'mv-status');
		assert.deepEqual(statuses.map(contents), [qualification], key);
	};
	const examples = new Map();
	const checked = new Set();
	for (const slug of ['moves', 'mv-010', 'mv-011', 'mv-020', 'mv-021', 'mv-030', 'mv-040', 'mv-041']) {
		const markdown = read('patches/' + slug);
		const { code } = await processor.render(markdown);
		const expected = rows(markdown);
		const rendered = find(parseFragment(code), 'tbody').flatMap(body => find(body, 'tr'));
		assert.equal(rendered.length, expected.length, slug);
		for (const [index, row] of rendered.entries()) {
			const cells = find(row, 'td');
			const refs = [...expected[index].at(-1).matchAll(/\[1\.(\d{3})([^\]]*)\]\(([^)]+)#(mv-[\w-]+)\)/g)];
			const notes = find(cells.at(-1), 'div');
			assert.equal(notes.length, refs.length, expected[index][0]);
			assert.equal(find(row, 'q').length, refs.length);
			const values = cells.filter(c => attr(c, 'class') === 'mv-value');
			assert.equal(values.length, cells.length - (slug === 'moves' ? 2 : 3));
			for (const cell of values) {
				assert.equal(contents(find(cell, 'span')[0]), attr(cell, 'data-label'));
			}
			const key = contents(cells[slug === 'moves' ? 0 : 1]);
			const fixture = mvFixtures.find(([page, name]) => page === slug && name === key);
			if (fixture) {
				assert.ok(!checked.has(fixture), key);
				checked.add(fixture);
				const [, , from, before, to, after, expectedNotes, qualification] = fixture;
				const displayed = new Map(values.map(cell => [attr(cell, 'data-label'), contents(cell.childNodes.at(-1))]));
				assert.equal(displayed.get(from), before, key);
				assert.equal(displayed.get(to), after, key);
				assert.deepEqual(notes.map(note => {
					const [version, source] = find(note, 'a');
					return {
						anchor: attr(version, 'href').split('#')[1],
						label: contents(version),
						url: attr(source, 'href'),
						quote: contents(find(note, 'q')[0]),
					};
				}), expectedNotes, key);
				if (qualification) checkQualification(cells.at(-1), qualification, key);
			}
			for (const [i, [, series, qualifier, path, id]] of refs.entries()) {
				const [version, source] = find(notes[i], 'a');
				const [quote] = find(notes[i], 'q');
				assert.equal(attr(version, 'href'), config.base.slice(0, -1) + path + '#' + id);
				assert.equal(contents(version), `Ver. 1.${series}.00.00${qualifier}`);
				const archive = read('patches/1-' + series);
				const sentence = archive.match(new RegExp(`<span id="${id}"[^>]*>([^<]+)</span>`))[1];
				assert.equal(contents(quote), sentence);
				assert.equal(attr(quote, 'cite'), attr(source, 'href'));
				assert.ok(archive.includes('(' + attr(source, 'href') + ')'));
			}
			// Among the compared intervals only 1.011 → 1.020 has no intervening
			// archive entry. Release and 1.001 predate the version selector.
			const gaps = [];
			let last;
			for (const [i, cell] of values.entries()) {
				const value = expected[index][i + (slug === 'moves' ? 1 : 2)];
				if (value === '—') continue;
				const version = attr(cell, 'data-label');
				if (last && value !== last.value && !(last.version === '1.011' && version === '1.020')) {
					gaps.push(last.version + ' → ' + version);
				}
				last = { version, value };
			}
			const flags = find(row, 'small').filter(node => attr(node, 'class') === 'mv-gap');
			assert.deepEqual(flags.map(contents), gaps.length ? ['Snapshot gap · ' + gaps.join(' · ')] : [], expected[index][0]);
			if (slug === 'moves') examples.set(contents(cells[0]), cells.at(-1));
		}
	}
	assert.deepEqual(mvFixtures.filter(f => !checked.has(f)), [], 'Missing source fixtures');
	await t.test('rejects Quick Shot substituted only in the first sentence of either Power Shot qualification', async () => {
		const markdown = read('patches/moves').split('### Bow')[1];
		const table = markdown.split('\n').filter(line => line.startsWith('| '));
		const powerRows = table.filter(line => line.startsWith('| Power Shot/Flying Swallow Shot '));
		assert.equal(powerRows.length, 2);
		const mutant = [...table.slice(0, 2), ...powerRows].join('\n')
			.replaceAll('This line names Power Shot.', 'This line names Quick Shot.');
		const { code } = await processor.render(mutant);
		const rows = find(parseFragment(code), 'tbody').flatMap(body => find(body, 'tr'));
		assert.equal(rows.length, 2);
		for (const row of rows) {
			const cells = find(row, 'td');
			const key = contents(cells[0]);
			const fixture = mvFixtures.find(([page, name]) => page === 'moves' && name === key);
			assert.match(contents(cells.at(-1)), /This line names Quick Shot\. It does not separately confirm a change to Flying Swallow Shot\./);
			assert.throws(() => checkQualification(cells.at(-1), fixture.at(-1), key), assert.AssertionError);
		}
	});
	const quotes = name => find(examples.get(name), 'q').map(contents);
	assert.deepEqual(quotes('Counter Slash'), [
		'Counter Slash raw damage has been decreased.',
		'Counter Slash raw damage has been increased.',
	]);
	assert.deepEqual(quotes('Chop'), ['Chop and Side Slash raw damage have been slightly decreased.']);
	assert.match(contents(examples.get('Chop')), /Steam announcement says increased/);
	assert.match(contents(examples.get('Savage Axe')), /Capcom on Steam/);
	assert.match(contents(examples.get('Thousand Dragons')), /1\.021 ambiguous.*Ver\. 1\.040/);
	assert.match(contents(examples.get('Strong Wide Slash Lv3 (multi-weapon)')), /1\.021\.00\.00 conflict/);
	assert.deepEqual(quotes('Crimson Slash II (1st hit)'), []);
	assert.deepEqual(quotes('Focus Strike Dragon Piercer'), []);
	assert.deepEqual(quotes('Tracer Charged Shot x3'), quotes('Charged Shot Lv1'));
	assert.deepEqual(quotes('Arc Shot Arrow Attach'), quotes('Tracer Arrow'));
	assert.match(contents(examples.get('Offset Rising Slash Lv2')), /Capcom in Japanese.*相殺斬り上げ/);
	assert.match(contents(examples.get('Strong Wide Slash Lv3')), /Snapshot gap · 1.010 → 1.021/);
	assert.match(contents(examples.get('True Charged Slash 2 Lv0 (Unavailable)')), /1.040 ambiguous.*1.021 → 1.040/);
	assert.match(contents(examples.get('Dragon Piercer')), /Snapshot gap · 1.021 → 1.040/);
	assert.doesNotMatch(contents(examples.get('Chop')), /Snapshot gap/);
});

test('MV associations agree with the official weapon section, snapshot and raw direction', () => {
	const aliases = {
		SnS: 'Sword & Shield', 'Sword and Shield': 'Sword & Shield', DB: 'Dual Blades',
		GL: 'Gunlance', SA: 'Switch Axe', CB: 'Charge Blade', IG: 'Insect Glaive',
		LBG: 'Light Bowgun', HBG: 'Heavy Bowgun',
	};
	const notes = new Map();
	for (const series of Object.keys(archive)) {
		let section;
		for (const line of read('patches/1-' + series).split('\n')) {
			if (line.startsWith('##### ')) section = line.slice(6);
			const match = line.match(/<span id="mv-([\w-]+)"[^>]*>(.+?)<\/span>/);
			if (match) notes.set(series + '/' + match[1], { section, quote: match[2] });
		}
	}
	let count = 0;
	const unique = new Set();
	for (const slug of ['moves', 'mv-010', 'mv-011', 'mv-020', 'mv-021', 'mv-030', 'mv-040', 'mv-041']) {
		let weapon, headers;
		for (const line of read('patches/' + slug).split('\n')) {
			if (/^#{2,3} /.test(line)) weapon = line.split(/#+ /)[1];
			if (!line.startsWith('| ')) continue;
			const cells = line.split('|').slice(1, -1).map(cell => cell.trim());
			if (cells[0] === 'Attack') headers = cells;
			for (const [, version, qualifier, id] of cells.at(-1).matchAll(/\[1\.(\d+)([^\]]*)\]\([^)]+#mv-([\w-]+)\)/g)) {
				count++;
				const key = version + '/' + id;
				unique.add(key);
				const { section, quote } = notes.get(key);
				if (id === 'mantle') {
					assert.match(cells[0], /Corrupted Mantle/);
					assert.match(qualifier, /general/);
				} else if (weapon === 'Bowgun ammo') {
					const light = /^(lbg-|adhesive|wyvernblast)/.test(id);
					assert.equal(section, light ? aliases.LBG : aliases.HBG, line);
					assert.match(cells[1], /^WpGunShell_/);
				} else {
					assert.equal(id === 'thousand' ? 'Bow' : section, aliases[weapon] ?? weapon, line);
				}
				const end = headers.indexOf('1.' + version);
				const first = slug === 'moves' ? 1 : 2;
				assert.ok(end > first, line);
				const before = Number(cells.slice(first, end).findLast(v => v !== '—'));
				// Peppo gives the red gauge value in parentheses.
				const after = Number(cells[end] === '38(42)' && id === 'roundslash' ? 42 : cells[end]);
				assert.ok(Number.isFinite(before) && Number.isFinite(after) && before !== after, line);
				if (id === 'mantle') continue; // Capcom specifies no direction.
				const decrease = /raw damage.*decreased/i.test(quote);
				assert.equal(qualifier.includes('conflict'), (after < before) !== decrease, line);
			}
		}
	}
	assert.equal(count, 609);
	assert.equal(unique.size, 66);
});
