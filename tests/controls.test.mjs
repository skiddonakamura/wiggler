import assert from 'node:assert/strict';
import { existsSync, readFileSync, readdirSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import test from 'node:test';
import { getControlMapping } from '../src/utils/controlsMapping.ts';
import { getGameControlMapping } from '../src/utils/gameControls.ts';
import { renderControlDisplay, resolveControlDisplay } from '../src/utils/controlDisplay.ts';
import { controlSchemes, getStoredControlScheme, storeControlScheme } from '../src/utils/controlSchemes.ts';

test('Gunlance platform columns retain their input scheme across every saved preference', () => {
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

test('all current guide controls resolve to known inputs and available icon assets', () => {
	const docs = fileURLToPath(new URL('../src/content/docs/', import.meta.url));
	let controls = 0;
	for (const file of readdirSync(docs, { recursive: true }).filter((file) => /\.mdx?$/.test(file))) {
		const source = readFileSync(`${docs}/${file}`, 'utf8');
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
