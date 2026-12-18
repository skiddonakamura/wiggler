# Wiggler guide template

Create a new guide from the repository root:

```sh
npm run new-guide -- wilds charge_blade
```

Use one of `wilds`, `rise`, or `world`, then a weapon slug from `src/utils/siteConfig.ts`, such as `switch_axe`, `charge_blade`, or `greatsword`. The command refuses to overwrite existing guides. For an existing weapon, edit its current draft sections directly.

The command creates a guide at:

```text
src/content/docs/<game>/weapons/<weapon>/
```

1. Replace every `TODO` value in `index.mdx`.
2. Write the guide in `guide.mdx`, `progression.mdx`, and `endgame.mdx`.
3. Put all weapon-specific images in `public/<game>/<weapon>/images/`, then link them as `/<game>/<weapon>/images/filename.webp`.
4. Preview locally with `npm run dev`.
5. Run `npm run build` before submitting the guide.

Every page has a `publication.status`: `draft` for unfinished pages, `available` for usable guides, or `migration` for a usable guide with explicitly documented source material still to import. The navigation includes only `available` and `migration` weapon sections. Optional Data pages should be published only when they contain a useful reference.

Templates start as drafts with `pagefind: false`, `sidebar.hidden: true`, and a `noindex, follow` robots tag. Keep these settings while drafting. When a section is ready, set its publication status and remove those draft-only settings. Draft routes remain available for previews, but are excluded from public navigation and search.

Within `publication`, use optional `sourceUrl`, `version`, and `updated` (`YYYY-MM-DD`) only when the source or review record supports them. Preserve author credits and source caveats in the guide. Never infer a review date or claim a newer patch version merely because the file was edited.

These files are MDX: ordinary Markdown works everywhere, while the few angle-bracket blocks are reusable Wiggler components. Copy a component block as needed rather than changing its implementation.

## Math in Markdown and MDX

Use single dollars for inline calculations such as $40 + 40 + 45 = 125\,\mathrm{MV}$. Keep slashes inline when the source uses them. For a standalone equation in a bullet, indent the body and closing delimiter to match the list content.

- $$
  20 + (\textbf{Fire hit zone} \times (0.24 \times \text{Fire Element boosts}))
  $$

The existing remark-math and rehype-katex plugins produce visual HTML and accessible MathML at build time. Use \text{...} for labels, \textbf{...} for bold red emphasis, \times for multiplication and \% for percentages. Preserve source grouping, rounding, conditions and credits. Keep choices, inputs and explanatory prose outside equations. Check both ends of long formulas on a narrow screen.
