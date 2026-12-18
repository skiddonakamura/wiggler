import assert from 'node:assert/strict';
import { existsSync, readFileSync, readdirSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import test from 'node:test';
import { getControlMapping } from '../src/utils/controlsMapping.ts';
import { bindingFor, getGameControlMapping } from '../src/utils/gameControls.ts';
import { renderControlDisplay, resolveControlDisplay } from '../src/utils/controlDisplay.ts';
import { controlSchemes, getStoredControlScheme, storeControlScheme } from '../src/utils/controlSchemes.ts';

import { inputs, parts } from '../src/utils/input.ts';
import { guideCombos } from '../src/utils/guideCombos.ts';

function expandCombos(source) {
	return source.replace(/<ControlCombo name="(\w+)" \/>/g, (_, name) => {
		assert.ok(Object.hasOwn(guideCombos, name), name);
		return parts(guideCombos[name]).map(token => typeof token === 'string'
			? token : `<ControlDisplay action="${token.action}" />`).join('');
	});
}

// The checks that read the Wilds guides run once all of them are in the repo.
const hasGuides = ['greatsword', 'longsword', 'sword_and_shield', 'dual_blades', 'hammer', 'hunting_horn', 'lance', 'gunlance', 'switch_axe', 'charge_blade', 'insect_glaive', 'light_bowgun', 'heavy_bowgun', 'bow']
	.every((weapon) => existsSync(new URL(`../src/content/docs/wilds/${weapon}/guide.mdx`, import.meta.url)));
const guideTest = hasGuides ? test : test.skip;

test('Explicitly fixed platform displays retain their input scheme across every saved preference', () => {
	const expected = { keyboard: 'R', xbox: 'RT', playstation: 'R2' };
	for (const preferred of controlSchemes) {
		for (const [scheme, value] of Object.entries(expected)) {
			assert.equal(resolveControlDisplay({ game: 'wilds', action: 'special_attack', scheme }, preferred).value, value);
		}
	}
});

test('unfixed controls follow the preference, while invalid mappings remain readable', () => {
	const input = { game: 'wilds', action: 'special_attack' };
	assert.equal(resolveControlDisplay(input, 'keyboard').value, 'R');
	assert.equal(resolveControlDisplay(input, 'playstation').value, 'R2');
	assert.equal(resolveControlDisplay({ ...input, scheme: 'invalid' }, 'xbox').value, 'RT');
	assert.equal(resolveControlDisplay({ control: 'Custom input' }, 'keyboard').value, 'Custom input');
	assert.equal(resolveControlDisplay({ action: 'unknown' }, 'keyboard').value, 'unknown');
	assert.equal(resolveControlDisplay({}, 'keyboard').value, 'N/A');
	assert.equal(getControlMapping('constructor'), undefined);
	assert.equal(getGameControlMapping('wilds', 'constructor'), undefined);
});

test('legacy Wilds notation uses canonical actions and leaves other game mappings intact', () => {
	for (const [control, action] of Object.entries({
		X: 'attack_primary', A: 'attack_secondary', B: 'evade', Y: 'sheathe',
		ZR: 'special_attack', ZL: 'focus_mode', R: 'focus_strike',
		'X+A': 'attack_primary_secondary', 'Left Stick Press': 'slinger_shot',
	})) {
		assert.deepEqual(getControlMapping(control, 'wilds'), getGameControlMapping('wilds', action));
	}
	assert.equal(getControlMapping('ZR', 'wilds').keyboard, 'R');
	assert.equal(getControlMapping('ZR', 'rise').keyboard, 'M5');
	assert.equal(getControlMapping('ZR').keyboard, 'M5');
	assert.equal(getControlMapping('D-Pad Up', 'wilds').keyboard, 'Up Arrow');
});

test('persisted preferences tolerate invalid values and unavailable storage', (t) => {
	const original = Object.getOwnPropertyDescriptor(globalThis, 'localStorage');
	t.after(() => original ? Object.defineProperty(globalThis, 'localStorage', original) : delete globalThis.localStorage);
	let saved = 'keyboard';
	Object.defineProperty(globalThis, 'localStorage', {
		configurable: true,
		value: { getItem: () => saved, setItem: (_key, value) => { saved = value; } },
	});
	assert.equal(getStoredControlScheme(), 'keyboard');
	storeControlScheme('xbox');
	assert.equal(getStoredControlScheme(), 'xbox');
	saved = 'invalid';
	assert.equal(getStoredControlScheme(), 'switch');
	Object.defineProperty(globalThis, 'localStorage', { configurable: true, get() { throw new Error('Blocked'); } });
	assert.equal(getStoredControlScheme(), 'switch');
	assert.doesNotThrow(() => storeControlScheme('keyboard'));
});

test('failed and stale icon loads cannot leave the previous platform input visible', (t) => {
	const originals = Object.fromEntries(['document', 'Image'].map((name) => [name, Object.getOwnPropertyDescriptor(globalThis, name)]));
	t.after(() => {
		for (const [name, descriptor] of Object.entries(originals)) {
			if (descriptor) Object.defineProperty(globalThis, name, descriptor);
			else delete globalThis[name];
		}
	});
	const element = () => ({
		children: [], textContent: '',
		replaceChildren(...children) { this.children = children; this.textContent = ''; },
	});
	const images = [];
	class TestImage extends EventTarget {
		constructor() { super(); images.push(this); }
	}
	Object.defineProperty(globalThis, 'document', { configurable: true, value: { createElement: element } });
	Object.defineProperty(globalThis, 'Image', { configurable: true, value: TestImage });
	const display = { ...element(), dataset: { game: 'wilds', action: 'special_attack' } };
	renderControlDisplay(display, 'xbox');
	assert.equal(display.children[0].textContent, 'RT');
	images[0].dispatchEvent(new Event('load'));
	assert.equal(display.children[0].children[0].alt, 'RT');
	renderControlDisplay(display, 'keyboard');
	assert.equal(display.children[0].textContent, 'R');
	images[1].dispatchEvent(new Event('error'));
	assert.equal(display.children[0].textContent, 'R');
	renderControlDisplay(display, 'playstation');
	renderControlDisplay(display, 'keyboard');
	images[2].dispatchEvent(new Event('load'));
	assert.equal(display.children[0].textContent, 'R');
	images[3].dispatchEvent(new Event('load'));
	assert.equal(display.children[0].children[0].alt, 'R');
	display.dataset.scheme = 'xbox';
	renderControlDisplay(display, 'playstation');
	assert.equal(display.children[0].textContent, 'RT');
});

guideTest('all current guide controls resolve to known inputs and available icon assets', () => {
	const docs = fileURLToPath(new URL('../src/content/docs/', import.meta.url));
	let controls = 0;
	for (const file of readdirSync(docs, { recursive: true }).filter((file) => /\.mdx?$/.test(file))) {
		const source = expandCombos(readFileSync(`${docs}/${file}`, 'utf8'));
		for (const match of source.matchAll(/<ControlDisplay\b[^>]*>/g)) {
			controls++;
			const attributes = Object.fromEntries([...match[0].matchAll(/(\w+)="([^"]+)"/g)].map((attribute) => [attribute[1], attribute[2]]));
			const game = attributes.game ?? file.split('/')[0];
			const mapping = attributes.action
				? getGameControlMapping(game, attributes.action)
				: getControlMapping(attributes.control, game);
			assert.ok(mapping, `Unknown input in ${file}: ${match[0]}`);
			if (attributes.scheme) assert.ok(controlSchemes.includes(attributes.scheme), `Invalid scheme in ${file}`);
			for (const icon of Object.values(mapping.icons ?? {})) {
				assert.ok(existsSync(new URL(`../public${icon}`, import.meta.url)), `Missing icon ${icon}`);
			}
		}
	}
	assert.ok(controls > 0, 'No guide controls were checked');
});

guideTest('Wilds weapon guides offer a switcher and inputs in every layout', () => {
	const weapons = new URL('../src/content/docs/wilds/', import.meta.url);
	const folders = readdirSync(weapons, { withFileTypes: true }).filter((item) => item.isDirectory() && item.name !== 'patches');
	assert.equal(folders.length, 14);
	for (const { name } of folders) {
		const guide = expandCombos(readFileSync(new URL(name + '/guide.mdx', weapons), 'utf8'));
		assert.equal(guide.match(/<ControlSchemeSwitcher\s*\/>/g)?.length, 1, name);
		assert.doesNotMatch(guide, /Capcom controls ·|The selector changes the input badges/, name);
		const inputs = [...guide.matchAll(/<ControlDisplay\b([^>]*)\/>/g)].map(([, props]) =>
			Object.fromEntries([...props.matchAll(/(\w+)="([^"]+)"/g)].map(([, key, value]) => [key, value])));
		assert.ok(inputs.some((input) => !input.scheme), name);
		for (const input of inputs) {
			for (const preferred of controlSchemes) {
				const result = resolveControlDisplay({ game: 'wilds', ...input }, preferred);
				assert.equal(result.scheme, input.scheme ?? preferred);
				assert.ok(result.value && result.value !== 'N/A', name);
			}
		}
	}
});

test('Wilds controller positions and ranged shortcuts match the manual', () => {
	for (const [action, expected] of Object.entries({
		attack_secondary: ['A', 'Circle', 'B', 'Right Click'],
		evade: ['B', 'Cross', 'A', 'Space'],
		attack_primary_secondary: ['X + A', 'Triangle + Circle', 'Y + B', 'Left Click + Right Click'],
		bow_dragon_piercer: ['X + A', 'Triangle + Circle', 'Y + B', 'R + F'],
	})) {
		assert.deepEqual(controlSchemes.map((scheme) => getGameControlMapping('wilds', action)[scheme]), expected);
	}
	for (const action of ['bow_select_coating', 'light_bowgun_select_ammo', 'heavy_bowgun_select_ammo']) {
		const mapping = getGameControlMapping('wilds', action);
		assert.equal(mapping.switch, 'L + X / B');
		assert.match(mapping.keyboard, /Mouse wheel/);
	}
});

// Capcom weapon pages 4/12–14 give controller chords. Steam page 3/3
// supplies keyboard actions, which differ from the melee button positions.
const fire = ['ZR', 'R2', 'RT', 'Left Click'];
const aim = ['ZL (Hold)', 'L2 (Hold)', 'LT (Hold)', 'Right Click (Hold)'];
const reload = ['X', 'Triangle', 'Y', 'R'];
const mode = ['A', 'Circle', 'B', 'F'];
const focus = ['ZL + R', 'L2 + R1', 'LT + RB', 'Right Click + Shift'];
const cycle = ['L + X / B', 'L1 + Triangle / Cross', 'LB + Y / A', 'Mouse wheel up / down or ↑ / ↓'];
const rangedSpecial = ['X + A', 'Triangle + Circle', 'Y + B', 'Mouse forward or R + F'];

for (const [weapon, actions] of Object.entries({
	bow: {
		charge_shoot: fire.map((key) => key + ' (Hold)'), aim_focus: aim,
		quick_shot: mode, dragon_piercer: ['X + A', 'Triangle + Circle', 'Y + B', 'R + F'],
		apply_coating: reload, select_coating: cycle,
		ready_tracer: ['ZR + Y', 'R2 + Square', 'RT + X', 'Left Click + E'], focus_fire: focus,
	},
	light_bowgun: {
		fire, aim_focus: aim, focus_blast: focus, reload, energy_mode: mode,
		special_ammo: rangedSpecial, select_ammo: cycle,
	},
	heavy_bowgun: {
		fire, aim_focus: aim, focus_blast: focus, reload, ignition_mode: mode,
		guard: rangedSpecial, select_ammo: cycle,
	},
})) {
	const guide = hasGuides ? expandCombos(readFileSync(new URL('../src/content/docs/wilds/' + weapon + '/guide.mdx', import.meta.url), 'utf8')) : '';
	for (const [index, scheme] of ['switch', 'playstation', 'xbox', 'keyboard'].entries()) {
		guideTest(weapon + ' inputs on ' + scheme, () => {
			for (const [suffix, expected] of Object.entries(actions)) {
				const action = weapon + '_' + suffix;
				assert.ok(guide.includes('action="' + action + '"'), action);
				assert.equal(resolveControlDisplay({ game: 'wilds', action }, scheme).value, expected[index], action);
			}
		});
	}
}

const readGuide = (weapon) =>
	expandCombos(readFileSync(new URL('../src/content/docs/wilds/' + weapon + '/guide.mdx', import.meta.url), 'utf8'));

// Exercise the bindings that appear next to the original move names. A separate
// switchable summary must never satisfy these checks.
const primary = ['X', 'Triangle', 'Y', 'Left Click'];
const secondary = ['A', 'Circle', 'B', 'Right Click'];
const special = ['ZR', 'R2', 'RT', 'R'];
const dodge = ['B', 'Cross', 'A', 'Space'];
const movement = ['Left Stick', 'Left Stick', 'Left Stick', 'WASD'];
const nativeRows = {
	greatsword: [['CS = Overhead Slash', primary], ['ORS = Offset Rising Slash', primary, secondary]],
	longsword: [['**Special Sheathe:**', special, dodge]],
	sword_and_shield: [['The Shield combo is done', secondary]],
	dual_blades: [['The standard combo is done', primary, secondary, special]],
	hammer: [['**Charge:** Hold', special]],
	hunting_horn: [['- Echo Bubble (', special, dodge]],
	lance: [['While in focus mode (', ['ZL', 'L2', 'LT', 'Alt'], primary], ['Power Guard returns', special, secondary]],
	gunlance: [['<td>Reload</td>', special, secondary], ['<td>Wyvern’s Fire</td>', special, primary, secondary]],
	switch_axe: [['**Axe - Offset Rising Slash:**', primary, secondary]],
	charge_blade: [['**Load Phials:**', special, secondary]],
	insect_glaive: [['<td>Special Action</td>', special], ['<strong>Vault:</strong>', special, dodge]],
	light_bowgun: [
		['<td>Special Ammo</td>', rangedSpecial], ['<td>RF Chaser', mode],
		['<td>Burst Step (while aiming', movement, ['ZR + B', 'R2 + Cross', 'RT + A', 'Left Click + Space']],
		['<td>Burst Step (after firing', movement, dodge], ['<td>Sidestep Reload (after firing', movement, dodge]],
	heavy_bowgun: [
		['<td>Manual Guard</td>', rangedSpecial], ['manually guard by pressing', rangedSpecial],
		['<td>Enter/Exit Ignition Mode', mode], ['<td>Fire Secondary Special Ammo', reload]],
	bow: [
		['Aim with ', aim, mode], ['Select with ', cycle, reload],
		['Charging Sidestep (', aim, dodge, reload], ['Hold both inputs', focus],
		['to ready the tracer', ['ZR + Y', 'R2 + Square', 'RT + X', 'Left Click + E']]],
};

for (const [weapon, rows] of Object.entries(nativeRows)) {
	const source = hasGuides ? readGuide(weapon) : '';
	guideTest(weapon + ' original move instructions follow all four platforms', () => {
		assert.doesNotMatch(source, /## Quick inputs|Selected input|Input \(M\+KB\)|<th>PC Input|<strong>PS Controller/);
		const section = source.split('<ControlSchemeSwitcher />')[1];
		for (const [label, ...expected] of rows) {
			const line = section.split('\n').find((line) => line.includes(label));
			assert.ok(line, label);
			const inputs = [...line.matchAll(/<ControlDisplay ([^>]+)\/>/g)].map(([, props]) =>
				Object.fromEntries([...props.matchAll(/(\w+)="([^"]+)"/g)].map(([, key, value]) => [key, value])));
			for (const [index, scheme] of controlSchemes.entries()) {
				assert.deepEqual(inputs.slice(0, expected.length).map((input) =>
					resolveControlDisplay({ game: 'wilds', ...input }, scheme).value),
				expected.map((values) => values[index]), label + ' on ' + scheme);
			}
		}
	});
}

guideTest('Bow charge indicators have separate accessible dots, levels and descriptions', () => {
	const rows = readGuide('bow').split('### Charge levels')[1].split('### Ramping up')[0];
	for (const [count, state] of ['Uncharged', 'Half charge', 'Max charge'].entries()) {
		const row = rows.split('\n').find((line) => line.includes('aria-label="' + count + ' of 2 dots"'));
		assert.ok(row?.includes('| Level ' + (count + 1) + ' | ' + state + ' |'));
		assert.equal(row.match(/<circle /g).length, 2);
		assert.equal(row.match(/fill="none"/g)?.length ?? 0, 2 - count);
	}
});

guideTest('both Figure 3A tables retain every source action with an adaptive input', () => {
	for (const [weapon, count] of [['light_bowgun', 22], ['heavy_bowgun', 17]]) {
		const figure = readGuide(weapon).split('## 3. Inputs and Basics')[1].split('Figure 3A')[0];
		const rows = [...figure.matchAll(/<tr><td>(.*?)<\/td><td>(.*?)<\/td><\/tr>/g)];
		assert.equal(rows.length, count, weapon);
		for (const [, label, cell] of rows) {
			assert.match(cell, /<ControlDisplay action="/, label);
			assert.doesNotMatch(cell, /scheme=/, label);
		}
	}
});

test('nested groups preserve scope, context, hold style and literal key names', () => {
	const { key, sequence, chord, either, hold, context } = inputs();
	const a = key({ label: 'A + B' });
	const b = key({ label: 'X / Y' });
	const c = key({ label: 'or' });
	const expression = sequence(context(chord(hold(a), b), 'After firing: '), either(c, hold(chord(a, b), 'suffix')));
	assert.deepEqual(parts(expression), [
		'After firing: ', 'Hold ', a.key, ' + ', b.key, '', ' → ', c.key, ' or ', a.key, ' + ', b.key, ' (Hold)',
	]);
});

test('ranged alternatives and item modifiers apply to the intended buttons', () => {
	const guard = bindingFor('wilds', 'heavy_bowgun_guard', 'keyboard');
	assert.equal(guard.kind, 'alternative');
	assert.deepEqual(guard.children.map(node => node.kind), ['key', 'chord']);
	const ammo = bindingFor('wilds', 'light_bowgun_select_ammo', 'playstation');
	assert.equal(ammo.kind, 'chord');
	assert.equal(ammo.children[1].kind, 'alternative');
	const bow = bindingFor('wilds', 'bow_charge_shoot', 'keyboard');
	assert.equal(bow.kind, 'hold');
	assert.equal(bow.input.key.label, 'Left Click');
	assert.equal(bindingFor('rise', 'bow_charge_shoot', 'keyboard'), undefined);
});

guideTest('all 801 guide displays resolve across four schemes including nested button artwork', () => {
	const counts = {
		greatsword: 14, longsword: 53, sword_and_shield: 258, dual_blades: 50,
		hammer: 45, hunting_horn: 38, lance: 22, gunlance: 39, switch_axe: 69,
		charge_blade: 67, insect_glaive: 77, light_bowgun: 30, heavy_bowgun: 22, bow: 17,
	};
	for (const [weapon, count] of Object.entries(counts)) {
		const guide = readGuide(weapon);
		assert.doesNotMatch(guide, /<ControlCombo\b/);
		const displays = [...guide.matchAll(/<ControlDisplay action="(\w+)" \/>/g)];
		assert.equal(displays.length, count, weapon);
		for (const [, action] of displays) {
			for (const scheme of controlSchemes) {
				const tokens = parts(bindingFor('wilds', action, scheme));
				const text = tokens.map(token => {
					if (typeof token === 'string') return token;
					if (token.icon) assert.ok(existsSync(new URL('../public' + token.icon, import.meta.url)), token.icon);
					return token.label;
				}).join('');
				assert.equal(text, resolveControlDisplay({ game: 'wilds', action }, scheme).value);
			}
		}
	}
});

const weaponPage = (path) =>
	readFileSync(new URL('../src/content/docs/wilds/' + path, import.meta.url), 'utf8');

// Capcom 4/3 (SnS), 4/5 (Hammer), 4/6 (Horn) and Steam 3/3.
// The manual covers the underlying actions. BK supplies the experimental routes.
guideTest('reference tables and Hammer endgame follow all four layouts', () => {
	const bindings = {
		attack_primary: ['X', 'Triangle', 'Y', 'Left Click'],
		attack_secondary: ['A', 'Circle', 'B', 'Right Click'],
		special_attack: ['ZR', 'R2', 'RT', 'R'],
		move: ['Left Stick', 'Left Stick', 'Left Stick', 'WASD'],
		focus_mode: ['ZL', 'L2', 'LT', 'Alt'],
		focus_strike: ['R', 'R1', 'RB', 'Shift'],
	};
	const actions = (text) => [...text.matchAll(/<ControlDisplay action="(\w+)" \/>/g)].map(m => m[1]);
	for (const [path, count] of [
		['hammer/endgame.mdx', 3], ['hunting_horn/data.mdx', 5], ['sword_and_shield/data.mdx', 343],
	]) {
		const source = expandCombos(weaponPage(path));
		assert.equal(source.match(/<ControlSchemeSwitcher \/>/g)?.length, 1);
		assert.doesNotMatch(source, /<ControlCombo|<ControlDisplay [^>]*scheme=|\b(?:RT|R[12]|ZR|X\+A)\b/);
		assert.equal(actions(source).length, count, path);
		for (const action of actions(source)) {
			assert.deepEqual(controlSchemes.map(scheme =>
				resolveControlDisplay({ game: 'wilds', action }, scheme).value), bindings[action], action);
		}
	}
	const primary = 'attack_primary';
	const secondary = 'attack_secondary';
	assert.deepEqual(actions(expandCombos(weaponPage('hunting_horn/data.mdx'))),
		[primary, secondary, primary, secondary, 'special_attack']);
	const hammer = expandCombos(weaponPage('hammer/endgame.mdx'));
	assert.deepEqual(actions(hammer.split('Overhead Smash combo')[1]), [primary, primary, primary]);
	const rows = expandCombos(weaponPage('sword_and_shield/data.mdx')).split('\n');
	const row = label => actions(rows.find(line => line.startsWith('| ' + label + ' |')));
	assert.deepEqual(row('Sliding Swipe 1'), ['special_attack', primary]);
	assert.deepEqual(row('Spinning Reaper'), [primary, secondary, primary, secondary, secondary]);
	assert.deepEqual(row('Hard Bash'), [secondary, secondary, secondary]);
	assert.deepEqual(row('Charged Chop 1st Hit'), [primary, secondary]);
	assert.deepEqual(row('46'), ['focus_mode', 'focus_strike', secondary]);
	assert.deepEqual(row('58'), [primary, primary, primary, primary, 'special_attack', primary, secondary]);
});

guideTest('bowgun captions identify source WIP and post-fire correction is visible', () => {
	for (const [weapon, count] of [['light_bowgun', 11], ['heavy_bowgun', 5]]) {
		const text = readGuide(weapon);
		assert.doesNotMatch(text, /image needed/i);
		assert.equal(text.match(/Figure 5\..*illustration pending in the authors’ v1\.4\.5 guide/g)?.length, count);
	}
	const light = readGuide('light_bowgun').replace(/\{\/\*[\s\S]*?\*\/\}/g, '');
	assert.match(light, /Burst Step correction.*manual\.capcom\.com\/mhwilds\/en\/ps5\/page\/4\/12\/.*movement plus evade/);
});

guideTest('versioned data separates unavailable entries and recorded zeroes', () => {
	const history = weaponPage('hunting_horn/data.mdx').split('## Motion value history')[1];
	assert.ok(history.includes('| Perform | 29 | 29 | 0 | 29 | — | — | — | — | — |'));
	assert.ok(history.includes('| Sonic Waves | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |'));
	assert.ok(history.includes('| Echo Wave (Poison) | 45 | 45 | 0 | 45 | 45 | 0 | 45 | 45 | 0 |'));
	assert.doesNotMatch(history, /^\| Echjo/m);
	assert.match(weaponPage('greatsword/data.md'), /main tab’s game version is unknown/);
});
