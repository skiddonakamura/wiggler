import {
	gameConfigs,
	gameOverviewHrefs,
	getGuideHref,
	getGuideNavigationConfig,
	parseWeaponPagePath,
	type GameSlug,
	type SectionSlug,
	type WeaponSlug,
} from './siteConfig.ts';

export type PublicationStatus = 'draft' | 'available' | 'migration';

type GuideEntry = {
	id: string;
	data: { publication?: { status: PublicationStatus } };
};

export type GuideAvailability = Record<GameSlug, Partial<Record<WeaponSlug, SectionSlug[]>>>;

/** Only explicitly published sections belong in reader navigation. */
export function buildGuideAvailability(entries: readonly GuideEntry[]): GuideAvailability {
	const availability: GuideAvailability = { wilds: {}, rise: {}, world: {} };
	const published = new Set<string>();
	for (const entry of entries) {
		if (entry.data.publication?.status !== 'available' && entry.data.publication?.status !== 'migration') continue;
		const route = parseWeaponPagePath(`/${entry.id.replace(/^\/+|\/+$/g, '')}/`);
		if (route) published.add(`${route.game}/${route.weapon}/${route.section}`);
	}

	// Preserve configured order, independent of filesystem order.
	for (const { slug: game } of gameConfigs) {
		const config = getGuideNavigationConfig(game);
		for (const weapon of config.weapons) {
			const sections = config.sections.filter((section) => published.has(`${game}/${weapon}/${section}`));
			if (sections.length) availability[game][weapon] = sections;
		}
	}
	return availability;
}

export function getAvailableWeapons(availability: GuideAvailability, game: GameSlug): WeaponSlug[] {
	return getGuideNavigationConfig(game).weapons.filter((weapon) => availability[game][weapon]?.length);
}

export function getAvailableSections(availability: GuideAvailability, game: GameSlug, weapon: WeaponSlug): SectionSlug[] {
	return availability[game][weapon] ?? [];
}

/** Keep the selected section when possible; otherwise choose a real section or the hub. */
export function getAvailableGuideHref(
	availability: GuideAvailability,
	game: GameSlug,
	weapon: WeaponSlug,
	preferredSection: SectionSlug = 'guide',
): string {
	const sections = getAvailableSections(availability, game, weapon);
	const section = sections.includes(preferredSection) ? preferredSection : sections[0];
	return section ? getGuideHref(game, weapon, section) : gameOverviewHrefs[game];
}
