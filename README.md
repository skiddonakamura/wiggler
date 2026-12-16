# Wiggler

Monster Hunter guides built with Astro and Starlight. The Astro project lives at the repository root.

## Development

Use the pinned Node.js 24.13.0 (`nvm use`), then run:

```sh
npm ci
npm run dev
```

Open `http://localhost:4321/wiggler/`. Run `npm run build` to generate `dist/`, and `npm run preview` to preview the production build.

`npm ci` installs exactly the committed lockfile, including the pinned `ffmpeg-static` binary used to prepare guide videos. The initial installation needs access to npm and the binary's GitHub release. Commit `package.json` and `package-lock.json` together when changing dependencies. Do not run `npm audit fix --force`; framework upgrades need compatibility review.

## Validation

Run the same release checks as CI before submitting a change:

```sh
npm test
npm run build
npm run check
npm run verify
```

The Node tests cover shared behavior and the output validator. `astro check` checks TypeScript and Astro templates. Build verification checks Astro pages for broken local links and fragments, missing assets, canonical URLs, descriptions, indexable template placeholders, and guide media dimensions/loading. It does not fetch external sites. The default expected production URL is `https://skiddonakamura.github.io/wiggler/`; set `SITE_URL` when validating an intentionally different deployment.

Use `npm audit` to review current dependency advisories separately from these deterministic release checks. A dependency advisory is not by itself evidence that the static output is exploitable; assess the affected build or runtime feature.

The scoped overrides in `package.json` keep both math plugins on the same patched KaTeX as the site styles, and SVGO/CSS Select on the patched CSS selector parser. Compatibility tests exercise actual math, chemistry, trust restrictions, and SVG style optimization. Review these overrides when upgrading their parent packages; do not remove them solely to satisfy the older declared ranges.

## Content

- `src/content/docs/`: Markdown and MDX guides.
- `src/components/`, `src/layouts/`, `src/utils/`: shared UI and behavior.
- `src/styles/custom.css`: site styles.
- `public/`: static guide media, fonts, and controller icons.
- `guide-template/`: templates for new guides.

Create a guide with `npm run new-guide -- wilds charge_blade`; see [the guide template](guide-template/README.md) for authoring details. Write content links and image paths relative to the site root, such as `/wilds/weapons/charge_blade/guide/`. The build adds the configured `/wiggler/` prefix. Components should use `withBasePath` from `src/utils/paths.ts` for root-relative URLs.

## Media and legacy content

`npm run dev` and `npm run build` prepare responsive images, video clips, and posters automatically. Run `npm run media` to refresh them explicitly after changing source media. Generated files under `public/_guide-media/` and `.cache/` are ignored; keep the original guide media under version control. The first run does the conversion work, and later runs reuse the cache.

Legacy HTML sources remain in Git history. The delivery integration uses Git history to generate a temporary archive under `/legacy/`, preserves old HTML entry points, and redirects migrated routes to their Astro guides. Archived pages are marked `noindex` and excluded from site search. Inherited broken archive links are reported separately by `npm run verify`; they do not block release of the maintained Astro pages. A full Git checkout is required for this compatibility archive, so CI uses `fetch-depth: 0`.

## GitHub Pages

The site is configured for **https://skiddonakamura.github.io/wiggler/** in `astro.config.mjs`. This repository does not use a custom domain or a `CNAME` file.

In [repository Settings → Pages](https://github.com/skiddonakamura/wiggler/settings/pages), select **GitHub Actions** as the publishing source and leave the custom domain empty.

[The deployment workflow](.github/workflows/deploy.yml) installs dependencies with `npm ci`, runs tests, builds from the repository root, checks types and generated output, and uploads `dist/`. Pull requests to `main` run validation; pushes to `main` deploy it. You can also run the workflow manually from `main` in the Actions tab.

Future site changes belong in the root Astro project. Do not commit `dist/` or build the removed `wiggler-astro/` subdirectory.
