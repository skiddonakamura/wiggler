import type { GameAction } from './gameControls.ts';
import { inputs, type Input } from './input.ts';

type GuideKey = { action: GameAction };
const { key, chord, compact, hold, either, sequence, chain, context } = inputs<GuideKey>();
const action = (action: GameAction) => key({ action });
const primary = action('attack_primary');
const secondary = action('attack_secondary');
const special = action('special_attack');
const focus = action('focus_mode');
const strike = action('focus_strike');
const evade = action('evade');
const move = action('move');
const both = chord(primary, secondary);
const triple = chord(special, primary, secondary);
const focusStrike = chord(focus, strike);
const spiral = chord(focus, secondary);
const directional = context(primary, 'Directional ');
const glaiveStart = { kind: 'alternative', children: [primary, directional], separator: ' OR ' } satisfies Input<GuideKey>;
const charged = context(hold(secondary), '(', ')');
const release = context(secondary, 'Release charged ');
const triplePrimary = sequence(primary, primary, primary);

// SnS uses compact chords and > for successive presses. Preserve the authors'
// directional notation and timing cues without treating D as a keyboard key.
const dual = compact(primary, secondary);
const shield = context(secondary, 'D+');
const backhop = context(secondary, '↓D+');
const chop = chain(primary, primary, primary, primary);
const lateral = chain(secondary, secondary, secondary);
const bash = chain(shield, shield, shield);
const chargedChop = hold(dual, 'hold');
const reaper = context(dual, '', ' (Spinning Reaper)');
const timed = context(primary, '', ' (timed)');

const shieldThrust = sequence(primary, both);
const swordAED = sequence(shieldThrust, both);
const guardSAED = sequence(special, both);

const guardSlash = compact(special, secondary);
const threeChops = chain(primary, primary, primary);
const rushStart = context(chain(primary, primary), 'Backhop > ');
const rushMiddle = chain(rushStart, primary);
const rushEnd = chain(rushMiddle, primary);
const chargedSlash = hold(secondary, 'hold');
const guardCounter = chain(guardSlash, primary);

export const guideCombos = {
	both, triple, focusStrike, triplePrimary,
	holdPrimary: hold(primary),
	holdSecondary: hold(secondary),
	holdSpecial: hold(special),
	specialPrimary: chord(special, primary),
	specialSecondary: chord(special, secondary),
	specialEvade: chord(special, evade),
	primarySpecial: chord(primary, special),
	eitherAttack: either(primary, secondary),
	doubleSecondary: sequence(secondary, secondary),
	fourPrimary: sequence(triplePrimary, primary),
	focusFinisher: chord(focus, strike, primary),
	chargedSidestep: sequence(context(chord(action('bow_aim_focus'), evade), '(', ')'), action('bow_flying_swallow')),
	arcShot: chord(action('bow_aim_focus'), action('bow_charge_shoot'), action('bow_quick_shot')),
	burstStep: chord(move, action('light_bowgun_burst_step')),
	movingEvade: chord(move, evade),
	chargeAndLoad: sequence(hold(secondary), primary, hold(secondary), chord(special, secondary)),
	elementalRoundslash: sequence(swordAED, context(special, 'cancel with ')),
	loadAndBoost: chord(special, hold(secondary, 'hold')),
	fastShieldBoost: sequence(shieldThrust, triple),
	swordSAED: sequence(swordAED, both),
	axeRisingSlash: sequence(secondary, secondary, primary),
	axeAEDFollowup: sequence(secondary, secondary, secondary, secondary),
	swordAEDFollowup: sequence(swordAED, secondary),
	axeAEDLoop: sequence(both, secondary, special, both),
	guardSAED,
	guardAED: sequence(guardSAED, context(primary, 'cancel SAED with Back + ')),
	screwSlicer: sequence(evade, primary),
	bladeDance: sequence(both, both, both),
	bladeFlurry: sequence(both, special, special, special, special),
	archdemonFlurry: sequence(both, special, both),
	turningTide: sequence(hold(focus), strike),
	slashFlurry: sequence(primary, both),
	boostFlurry: sequence(evade, both, both),
	slinger: sequence(hold(focus), action('slinger_shot')),
	turningTidedrill: sequence(hold(focus), strike, primary),
	mightyCharge: sequence(secondary, secondary, secondary, secondary, triple,
		context(special, 'Charge → Release ')),
	bigBang: sequence(secondary, secondary, secondary, secondary, secondary),
	spinCharge: sequence(both, primary, triple),
	harvest: chord(hold(special), primary),
	recall: chord(hold(special), secondary),
	chargeKinsect: chord(hold(special), hold(primary)),
	markTarget: chord(special, strike),
	spiral,
	spiralLoop: sequence(glaiveStart, directional, both, spiral),
	descendingLoop: sequence(glaiveStart, directional, both),
	chargedSpiral: sequence(charged, release, spiral),
	vaultSpiral: sequence(compact(special, evade), chord(charged, evade), release, spiral),
	sweepLoop: sequence(primary, context(chord(secondary, primary), '(', ')'), primary, primary),
	spiritCombo: sequence(special, special, special, special),
	foresightRoundslash: sequence(chord(special, secondary), special),
	iaiSpirit: sequence(chord(special, evade), special),
	whirlRoundslash: sequence(chord(special, secondary), special, special),
	crimsonLoop: sequence(primary, special),
	helmRelease: sequence(chord(special, primary), special),
	fullRelease: sequence(chord(special, secondary, primary), primary, special),
	tripleSlash: sequence(triplePrimary, secondary),
	discharge: hold(both),
	wildMorph: sequence(secondary, secondary, special),
	morphLoop: sequence(special, primary, special),
	sheathedSlinger: chord(context(focus, '', ' (hold/toggle)'), special),
	drawnSlinger: chord(context(focus, '(', ')'), action('slinger_shot')),
	dual, chop, lateral, shield, backhop,
	doubleChop: chain(primary, primary),
	doubleLateral: chain(secondary, secondary),
	shieldCombo: chain(shield, secondary, secondary),
	chopReaper: chain(chop, dual),
	lateralReaper: chain(lateral, dual),
	shieldReaper: chain(bash, dual),
	directionalReaper: context(dual, 'D+'),
	slidingSwipe: compact(special, primary),
	guardSlash,
	// BK's MV and rotation tables. Keep the route separate from the
	// timing and damage observations in each spreadsheet row.
	threeChops, bash, chargedChop, rushStart,
	attackOptions: either(primary, secondary, shield),
	doubleShield: chain(shield, shield),
	chopsToLateral: chain(primary, primary, secondary),
	lateralRoundslash: chain(secondary, dual),
	chopRising: chain(chop, triple),
	chopGuardCounter: chain(chop, guardCounter),
	perfectGuardCounter: chain(special, primary),
	lateralChops: chain(lateral, chop),
	chargedBash: chain(chargedSlash, secondary),
	chargedPlunge: chain(chargedSlash, dual),
	quickCharge: chain(primary, chargedChop),
	lateralQuickCharge: chain(secondary, chargedChop),
	rushBash: chain(rushEnd, secondary),
	rushPlunge: chain(rushEnd, dual),
	rushRoundslash: chain(rushMiddle, dual),
	rushRoundslashCharge: chain(rushMiddle, dual, chargedChop),
	rushCharge: chain(rushMiddle, chargedChop),
	vitalBash: chain(focusStrike, secondary),
	vitalSlash: chain(focusStrike, primary),
	vitalDual: chain(focusStrike, dual),
	vitalDualCharge: chain(focusStrike, dual, chargedChop),
	vitalCharge: chain(focusStrike, chargedChop),
	lateralChargeGuardCounter: chain(lateral, dual, chargedChop, guardCounter),
	chopChargeChop: chain(chop, chargedChop, primary),
	lateralChargeChop: chain(lateral, chargedChop, primary),
	shieldChargeChop: chain(bash, chargedChop, primary),
	chopReaperChargeChop: chain(chop, dual, chargedChop, primary),
	lateralReaperChargeChop: chain(lateral, dual, chargedChop, primary),
	chopCharge: chain(chop, chargedChop),
	lateralCharge: chain(lateral, chargedChop),
	shieldCharge: chain(bash, chargedChop),
	chopReaperCharge: chain(chop, reaper, chargedChop),
	lateralReaperCharge: chain(lateral, reaper, chargedChop),
	shieldReaperCharge: chain(bash, reaper, chargedChop),
	mixedChops: chain(primary, primary, secondary, secondary, primary, primary),
	mixedSlashes: chain(primary, primary, primary, secondary, primary),
	lateralBackhop: chain(lateral, backhop),
	chopBackhop: chain(primary, backhop),
	guardBackhops: chain(special, backhop, backhop),
	perfectRush: chain(primary, timed, timed, timed),
	lateralOrShield: either(secondary, shield),
	shieldRoundslash: chain(shield, shield, dual),
	chopLoop: chain(primary, dual, primary, dual),
	chopRoundslash: chain(primary, primary, primary, dual),
	lateralLoop: chain(secondary, secondary, dual),
	lateralBurst: chain(lateral, dual, hold(dual, 'held')),
	chopBurst: chain(chop, dual, hold(dual, 'held')),
} satisfies Record<string, Input<GuideKey>>;
