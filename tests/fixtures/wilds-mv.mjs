// Hand-checked against Capcom's pages and the original workbook/CSV exports.
// These offline expectations must stay independent of Wiggler's Markdown and
// note loader. They detect local drift, not later revisions to remote sources.
function note(series, anchor, quote, qualifier = '', locale = 'en-us') {
	const version = '1.' + series + '.00.00';
	return {
		anchor: 'mv-' + anchor,
		label: 'Ver. ' + version + qualifier,
		url: 'https://info.monsterhunter.com/wilds/update/' + locale + '/Ver.' + version + '.html',
		quote,
	};
}

const offset = note('021', 'offset', '溜め斬り、ジャンプ溜め斬り、強溜め斬り、真・溜め斬り、強なぎ払い、相殺斬り上げの威力を僅かに上げるよう調整します。', '', 'ja-jp');
const powerShotScope = 'This line names Power Shot. It does not separately confirm a change to Flying Swallow Shot.';
const shot = note('040', 'charged-shot', 'Charged Shot, Power Shot, Power Volley, and Thousand Dragons raw damage and elemental scaling has been increased.', ' general');
const tracer = 'Increased the raw damage of Tracer arrows and Fuse arrows.';
const piercer = note('040', 'piercer', 'Dragon Piercer and Arc Shot raw damage has been increased.', ' general');
const red = note('020', 'roundslash', 'Spirit Roundslash raw damage has been increased when the Spirit Gauge is red.');
const perfectGuard = note('021', 'retribution', 'Raw damage and elemental scaling for Retribution Thrust following a Perfect Guard have been increased.', ' general');
const grand = note('021', 'high', 'Payback Thrust, Grand Retribution Thrust, and High Thrust I, II, III raw damage have been increased.', ' general');
const ammo = (name, weapons) => weapons.map(weapon => note('011',
	weapon.toLowerCase() + '-' + name.toLowerCase(), name + ' Ammo damage has been increased.', ' ' + weapon));

// Named sheet rows use the displayed name. Raw exports use group and RSID.
// The two numbers belong to the specified source snapshots, even across gaps.
export const mvFixtures = [
	// cryptidtracker, Great Sword 1.010 and 1.021, B/D. Capcom EN omits Offset.
	['moves', 'Offset Rising Slash Lv1', '1.010', '94', '1.021', '96', [offset]],
	// Multi-weapon sheets, Bow A/B, 1.021 and 1.040.
	['moves', 'Power Shot/Flying Swallow Shot Lv2 x4', '1.021', '10', '1.040', '11', [shot], powerShotScope],
	['moves', 'Power Shot/Flying Swallow Shot Lv3 x5', '1.021', '11', '1.040', '12', [shot], powerShotScope],
	['moves', 'Quick Shot/Flying Swallow Shot Lv1 x3', '1.021', '9', '1.040', '10', [], '1.040 ambiguous'],
	['moves', 'Focus Strike Dragon Piercer', '1.021', '20', '1.040', '22', [], '1.040 ambiguous'],
	['moves', 'Tracer Charged Shot x3', '1.021', '12', '1.040', '13', [shot]],
	['moves', 'Tracer Dragonpiercer', '1.021', '27', '1.040', '29', [piercer]],
	['moves', 'Arc Shot Arrow Attach', '1.021', '12', '1.040', '13', [note('040', 'tracer', tracer, ' general')]],
	// Peppo, Long Sword B/D, red gauge in parentheses.
	['moves', 'Spirit Roundslash', '1.011', '38', '1.020', '38(42)', [red]],
	// dtlnor/mhws-rcol-record, Player/*.csv, Attack column.
	// WpGun, 7c827ba → 7e5b2c1. Only HBG has the Slicing announcement.
	['mv-011', 'WpGunShell_Normal · 0', '1.010', '15', '1.011', '17', ammo('Normal', ['LBG', 'HBG'])],
	['mv-011', 'WpGunShell_ShotGun · 0', '1.010', '11', '1.011', '13', ammo('Spread', ['LBG', 'HBG'])],
	['mv-011', 'WpGunShell_ConstBullet · 1', '1.010', '25', '1.011', '30', ammo('Sticky', ['LBG', 'HBG'])],
	['mv-011', 'WpGunShell_ConstBullet · 2', '1.010', '33', '1.011', '35', ammo('Slicing', ['HBG'])],
	// Wp03, 7e5b2c1 → eb6407b. Wp00 and Wp06, eb6407b → 3187293.
	['mv-020', 'Wp03_Attack · 51', '1.011', '38', '1.020', '42', [red]],
	['mv-021', 'Wp00_Attack · 101', '1.020', '94', '1.021', '96', [], 'Ambiguous'],
	['mv-021', 'Wp06_Attack · 51', '1.020', '55', '1.021', '58', [perfectGuard]],
	['mv-021', 'Wp06_Attack · 53', '1.020', '15', '1.021', '20', [], 'Ambiguous'],
	['mv-021', 'Wp06_Attack · 705', '1.020', '45', '1.021', '50', [grand]],
	// Wp11, f4b13a6 → 238121a. Homing, attached arrow and mixed variants.
	['mv-040', 'Wp11Shell_NormalHoming · 201', '1.030', '6', '1.040', '7', [shot]],
	['mv-040', 'Wp11Shell_Tsugiya · 103', '1.030', '12', '1.040', '13', [note('040', 'tracer', tracer)]],
	['mv-040', 'Wp11Shell_GoshaHoming · 202', '1.030', '6', '1.040', '7', [], 'Ambiguous'],
	['mv-040', 'Wp11Shell_MultiLockonDerivation · 303', '1.030', '20', '1.040', '22', [], 'Ambiguous'],
];
