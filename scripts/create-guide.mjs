import { access, cp, mkdir } from 'node:fs/promises';
import { constants } from 'node:fs';
import path from 'node:path';
import { gameConfigs, weaponSlugs } from '../src/utils/siteConfig.ts';

const [game, weapon] = process.argv.slice(2);
const supportedGames = new Set(gameConfigs.map(({ slug }) => slug));

if (!supportedGames.has(game) || !weaponSlugs.includes(weapon)) {
	console.error('Usage: npm run new-guide -- <wilds|rise|world> <weapon-slug>');
	console.error(`Supported weapons: ${weaponSlugs.join(', ')}`);
	process.exit(1);
}

const projectRoot = process.cwd();
const template = path.join(projectRoot, 'guide-template');
const destination = path.join(projectRoot, 'src', 'content', 'docs', game, 'weapons', weapon);
const imageDestination = path.join(projectRoot, 'public', game, weapon, 'images');

try {
	await access(destination, constants.F_OK);
	console.error(`Refusing to overwrite existing guide: ${path.relative(projectRoot, destination)}`);
	process.exit(1);
} catch {
	await cp(template, destination, {
		recursive: true,
		filter: source => !source.endsWith(`${path.sep}README.md`),
	});
	await mkdir(imageDestination, { recursive: true });
	console.log(`Created ${path.relative(projectRoot, destination)}`);
	console.log(`Created ${path.relative(projectRoot, imageDestination)}`);
	console.log('Created as unpublished drafts. Replace TODO values and follow guide-template/README.md before publishing.');
}
