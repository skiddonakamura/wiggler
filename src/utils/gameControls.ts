import type { ControlMapping } from './controlsMapping';
import { controlSchemes, type ControlScheme } from './controlSchemes.ts';
import { inputs, parts, type Input } from './input.ts';

export type GameId = 'wilds';

// Capcom's weapon pages use the same button positions across controllers.
// https://manual.capcom.com/mhwilds/en/switch2/page/4/14/
// https://manual.capcom.com/mhwilds/en/ps5/page/4/1/
// https://manual.capcom.com/mhwilds/en/xbseriesx/page/4/12/
// https://manual.capcom.com/mhwilds/en/steam/page/3/3/

const artwork: Record<ControlScheme, Record<string, string>> = {
	switch: {
		'ZL': 'switch_button_zl',
		'X': 'switch_button_x',
		'A': 'switch_button_a',
		'ZR': 'switch_button_zr',
		'B': 'switch_button_b',
		'Y': 'switch_button_y',
		'R': 'switch_button_r',
		'L': 'switch_button_l',
	},
	playstation: {
		'L2': 'playstation_trigger_l2',
		'Triangle': 'playstation_button_triangle',
		'Circle': 'playstation_button_circle',
		'R2': 'playstation_trigger_r2',
		'Cross': 'playstation_button_cross',
		'Square': 'playstation_button_square',
		'R1': 'playstation_trigger_r1',
		'L3': 'playstation_button_l3',
		'L1': 'playstation_trigger_l1',
	},
	xbox: {
		'LT': 'xbox_lt',
		'Y': 'xbox_button_y',
		'B': 'xbox_button_b',
		'RT': 'xbox_rt',
		'A': 'xbox_button_a',
		'X': 'xbox_button_x',
		'RB': 'xbox_rb',
		'LS': 'xbox_ls',
		'LB': 'xbox_lb',
	},
	keyboard: {
		'Right Click': 'mouse_right',
		'R': 'keyboard_r',
		'F': 'keyboard_f',
		'Left Click': 'mouse_left',
		'Space': 'keyboard_space_icon',
		'E': 'keyboard_e',
		'Alt': 'keyboard_alt',
		'Shift': 'keyboard_shift',
		'Middle Click': 'mouse_scroll',
		'Ctrl': 'keyboard_ctrl',
	},
};

type Button = { label: string; icon?: string };
type Binding = Input<Button>;
const { key, chord, hold, either, slash } = inputs<Button>();

function wilds(scheme: ControlScheme) {
	const button = (label: string) => {
		const name = artwork[scheme][label];
		const folder = scheme === 'keyboard' ? 'mouse_keyboard' : scheme;
		return key({ label, icon: name ? `/button_icons/${folder}/outline/${name}_outline.svg` : undefined });
	};
	const bind = (sw: string, ps: string, xbox: string, keyboard: string) =>
		button({ switch: sw, playstation: ps, xbox, keyboard }[scheme]);
	const primary = bind('X', 'Triangle', 'Y', 'Left Click');
	const secondary = bind('A', 'Circle', 'B', 'Right Click');
	const evade = bind('B', 'Cross', 'A', 'Space');
	const sheathe = bind('Y', 'Square', 'X', 'E');
	const strike = bind('R', 'R1', 'RB', 'Shift');
	const modifier = bind('L', 'L1', 'LB', 'Ctrl');
	const aim = bind('ZL', 'L2', 'LT', 'Right Click');
	const fire = bind('ZR', 'R2', 'RT', 'Left Click');
	const reload = bind('X', 'Triangle', 'Y', 'R');
	const mode = bind('A', 'Circle', 'B', 'F');
	const wheel = button('Mouse wheel up / down');
	const cycle = scheme === 'keyboard'
		? either(wheel, slash(button('↑'), button('↓')))
		: chord(modifier, slash(reload, evade));
	const bowgunSpecial = scheme === 'keyboard'
		? either(button('Mouse forward'), chord(reload, mode))
		: chord(reload, mode);
	return {
		move: bind('Left Stick', 'Left Stick', 'Left Stick', 'WASD'),
		sprint: strike,
		cycle_items: chord(modifier, scheme === 'keyboard' ? wheel : slash(sheathe, secondary)),
		item_loadouts: bind('Left Stick Press', 'L3', 'LS', 'Shift'),
		attack_primary: primary,
		attack_secondary: secondary,
		attack_primary_secondary: chord(primary, secondary),
		special_attack: bind('ZR', 'R2', 'RT', 'R'),
		evade, sheathe,
		focus_mode: bind('ZL', 'L2', 'LT', 'Alt'),
		focus_strike: strike,
		slinger_shot: bind('L3', 'L3', 'LS', 'Middle Click'),
		bow_aim_focus: hold(aim, 'suffix'),
		bow_charge_shoot: hold(fire, 'suffix'),
		bow_thousand_dragons: chord(fire, reload, mode),
		bow_quick_shot: mode,
		bow_dragon_piercer: chord(reload, mode),
		bow_apply_coating: reload,
		bow_flying_swallow: reload,
		bow_select_coating: cycle,
		bow_ready_tracer: chord(fire, sheathe),
		bow_focus_fire: chord(aim, strike),
		light_bowgun_aim_focus: hold(aim, 'suffix'),
		light_bowgun_fire: fire,
		light_bowgun_focus_blast: chord(aim, strike),
		light_bowgun_reload: reload,
		light_bowgun_energy_mode: mode,
		light_bowgun_chaser: mode,
		light_bowgun_special_ammo: bowgunSpecial,
		light_bowgun_select_ammo: cycle,
		light_bowgun_burst_step: chord(fire, evade),
		heavy_bowgun_aim_focus: hold(aim, 'suffix'),
		heavy_bowgun_fire: fire,
		heavy_bowgun_focus_blast: chord(aim, strike),
		heavy_bowgun_reload: reload,
		heavy_bowgun_secondary: reload,
		heavy_bowgun_ignition_mode: mode,
		heavy_bowgun_guard: bowgunSpecial,
		heavy_bowgun_select_ammo: cycle,
	} satisfies Record<string, Binding>;
}

export type GameAction = keyof ReturnType<typeof wilds>;
const bindings = {
	switch: wilds('switch'), playstation: wilds('playstation'),
	xbox: wilds('xbox'), keyboard: wilds('keyboard'),
} satisfies Record<ControlScheme, ReturnType<typeof wilds>>;

export function bindingFor(game: string, action: string, scheme: ControlScheme) {
	if (game !== 'wilds' || !Object.hasOwn(bindings[scheme], action)) return;
	return bindings[scheme][action as GameAction];
}

// Project the expression for server-rendered labels and existing control callers.
const projections = new Map<string, ControlMapping>();

export function getGameControlMapping(game: string, action: string): ControlMapping | undefined {
	if (game !== 'wilds') return;
	const cached = projections.get(action);
	if (cached) return cached;
	const mapping: ControlMapping = { switch: '', playstation: '', xbox: '', keyboard: '' };
	for (const scheme of controlSchemes) {
		const binding = bindingFor(game, action, scheme);
		if (!binding) return;
		mapping[scheme] = parts(binding).map(part => typeof part === 'string' ? part : part.label).join('');
		const leaf = binding.kind === 'hold' ? binding.input : binding;
		if (leaf.kind === 'key' && leaf.key.icon) (mapping.icons ??= {})[scheme] = leaf.key.icon;
	}
	projections.set(action, mapping);
	return mapping;
}
