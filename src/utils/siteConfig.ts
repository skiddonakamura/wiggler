import { stripBasePath, withBasePath } from './paths.ts';

export const gameConfigs = [
	{ slug: 'wilds', label: 'Monster Hunter Wilds', navLabel: 'Wilds' },
	{ slug: 'rise', label: 'Monster Hunter Rise: Sunbreak', navLabel: 'Rise' },
	{ slug: 'world', label: 'Monster Hunter World: Iceborne', navLabel: 'World' },
] as const;

/** The newest game. The right-hand column links to its Endgame Sets; change this when a new game ships. */
export const LATEST_GAME_SLUG: (typeof gameConfigs)[number]['slug'] = 'wilds';
export const latestGame = gameConfigs.find((game) => game.slug === LATEST_GAME_SLUG)!;

export const weaponConfigs = [
	{ slug: 'greatsword', label: 'Greatsword' },
	{ slug: 'longsword', label: 'Longsword' },
	{ slug: 'sword_and_shield', label: 'Sword and Shield' },
	{ slug: 'dual_blades', label: 'Dual Blades' },
	{ slug: 'hammer', label: 'Hammer' },
	{ slug: 'hunting_horn', label: 'Hunting Horn' },
	{ slug: 'lance', label: 'Lance' },
	{ slug: 'gunlance', label: 'Gunlance' },
	{ slug: 'switch_axe', label: 'Switch Axe' },
	{ slug: 'charge_blade', label: 'Charge Blade' },
	{ slug: 'insect_glaive', label: 'Insect Glaive' },
	{ slug: 'light_bowgun', label: 'Light Bowgun' },
	{ slug: 'heavy_bowgun', label: 'Heavy Bowgun' },
	{ slug: 'bow', label: 'Bow' },
] as const;

export const sectionConfigs = [
	{ slug: 'guide', label: 'Guide', tabLabel: 'Guide' },
	{ slug: 'progression', label: 'Progression', tabLabel: 'Progression' },
	{ slug: 'endgame', label: 'Endgame Sets', tabLabel: 'Endgame' },
	{ slug: 'data', label: 'Game Data', tabLabel: 'Data' },
] as const;

export const paginationSectionConfigs = sectionConfigs.filter(
	(section) => section.slug !== 'data'
);

export type GameSlug = (typeof gameConfigs)[number]['slug'];
export type WeaponSlug = (typeof weaponConfigs)[number]['slug'];
export type SectionSlug = (typeof sectionConfigs)[number]['slug'];

/**
 * The navigation is intentionally modelled separately from the Starlight sidebar.
 * That lets a game opt into a different weapon roster or section set as guides are
 * ported, without creating a deeply nested global navigation tree.
 */
export type GuideNavigationConfig = {
	game: GameSlug;
	weapons: readonly WeaponSlug[];
	sections: readonly SectionSlug[];
};

const standardWeaponRoster = weaponConfigs.map((weapon) => weapon.slug) as WeaponSlug[];
const standardSections = sectionConfigs.map((section) => section.slug) as SectionSlug[];

export const guideNavigationConfigs = [
	{ game: 'wilds', weapons: standardWeaponRoster, sections: standardSections },
	{ game: 'rise', weapons: standardWeaponRoster, sections: standardSections },
	{ game: 'world', weapons: standardWeaponRoster, sections: standardSections },
] satisfies readonly GuideNavigationConfig[];

export const weaponSlugs = weaponConfigs.map((weapon) => weapon.slug);

export const weaponDisplayNames = Object.fromEntries(
	weaponConfigs.map((weapon) => [weapon.slug, weapon.label])
) as Record<WeaponSlug, string>;

export const gameOverviewHrefs = Object.fromEntries(
	gameConfigs.map((game) => [game.slug, withBasePath(`/${game.slug}/`)])
) as Record<GameSlug, string>;

export const weaponConfigBySlug = Object.fromEntries(
	weaponConfigs.map((weapon) => [weapon.slug, weapon])
) as Record<WeaponSlug, (typeof weaponConfigs)[number]>;

export const sectionConfigBySlug = Object.fromEntries(
	sectionConfigs.map((section) => [section.slug, section])
) as Record<SectionSlug, (typeof sectionConfigs)[number]>;

export function getGuideNavigationConfig(game: GameSlug) {
	const config = guideNavigationConfigs.find((entry) => entry.game === game);

	if (!config) {
		throw new Error(`No guide navigation configuration exists for "${game}".`);
	}

	return config;
}

export function getGuideHref(game: GameSlug, weapon: WeaponSlug, section: SectionSlug) {
	return withBasePath(`/${game}/weapons/${weapon}/${section}/`);
}

/** Temporary original-library destinations for sections still being prepared. */
export function getLegacyGuideHref(game: GameSlug, weapon?: WeaponSlug, section?: SectionSlug) {
	return withBasePath(weapon && section && section !== 'data'
		? `/${game}/${section}/${weapon}.html`
		: `/${game}.html`);
}

const validGameSlugs = new Set(gameConfigs.map((game) => game.slug));
const validWeaponSlugs = new Set(weaponConfigs.map((weapon) => weapon.slug));
const validSectionSlugs = new Set(sectionConfigs.map((section) => section.slug));

export function normalizePathname(pathname: string) {
	return stripBasePath(pathname).replace(/\/$/, '') || '/';
}

export function parseGameOverviewPath(pathname: string): GameSlug | null {
	const normalizedPath = normalizePathname(pathname);
	const match = normalizedPath.match(/^\/(\w+)$/);
	const game = match?.[1];

	if (game && validGameSlugs.has(game as GameSlug)) {
		return game as GameSlug;
	}

	return null;
}

export function parseWeaponPagePath(pathname: string) {
	const normalizedPath = normalizePathname(pathname);
	const match = normalizedPath.match(/^\/(\w+)\/weapons\/([\w_]+)\/(guide|progression|endgame|data)$/);

	if (!match) {
		return null;
	}

	const [, game, weapon, section] = match;

	if (
		!validGameSlugs.has(game as GameSlug) ||
		!validWeaponSlugs.has(weapon as WeaponSlug) ||
		!validSectionSlugs.has(section as SectionSlug)
	) {
		return null;
	}

	return {
		game: game as GameSlug,
		weapon: weapon as WeaponSlug,
		section: section as SectionSlug,
	};
}
