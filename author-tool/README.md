# Guide workshop

Restart the workshop after a commit or branch change. Run `npm run author` from a trusted checkout with the project's existing dependencies and Node version. Open the printed 127.0.0.1 URL. Stop with Ctrl+C. This local tool reads your checkout, never contacts GitHub, and keeps unsaved edits in the browser tab. Closing or refreshing loses them.

## Prepare an update

1. Choose game, weapon and section and click **Open guide**. Check the editing path. The initial preview shows the current body. If you see **Request only**, use the note form described below.
2. Download **Original**, edit a copy, then **Upload updated .md**. Alternatively edit in the workshop and click **Review changes**. Use complete UTF-8 Markdown up to 256 KiB with the original frontmatter, including line endings. Publication state, credits in metadata, review dates and source URL stay locked.
3. Compare **Preview** and **Diff**. The reading view shows Markdown tables, existing repository raster images and KaTeX MathML. Links are inert. Astro layout, captions, navigation, search and some formatting differ. Only a full site build can verify those. Check source credits, headings, formulas and image placement manually.
4. Look for removal warnings. Math Hunter link changes open the diff automatically. Compare the ordered before and after URLs, including query parameters, and explicitly acknowledge the intended change. Further edits invalidate review.
5. Enter a short change summary and provenance. Confirm review, download the JSON and share it privately with the maintainer through an agreed channel. **No files are applied, no messages are sent and no PR is created.** The JSON contains the full proposed guide. Do not include secrets.

## Coverage and cards

The current catalog comes from tracked weapon sections in HEAD, including drafts. At c9d528a, 136 of 168 files support Markdown updates (18 published, 118 drafts). The remaining 14 Markdown sections contain unsupported markup and 18 are MDX. This inventory excludes other checkouts and changes still being designed.

- Use ordinary Markdown links for supported Math Hunter destinations. The tool preserves the original source string, including URL encoding. It detects additions, replacements, reordering and removals of HTTP(S) links to mathhunter.ca and subdomains. It does not resolve shorteners, validate search results or convert images into cards.
- **Request only** protects MDX, HTML-heavy tables, reference markup and recognized card components. Provide the heading, set name, exact correction, full search URL and source. Download a note pinned to the original path, commit and content hash. A maintainer can apply it against the actual card standard. Never rename MDX to Markdown. No MDX is evaluated or rendered.
- The separate set-card prototype uses a linked image with a `Set: …` title. This reading view does not run its Astro transform. In supported Markdown, check the title, image and opaque URL in the source diff. Losing a title alone can remove the card presentation without changing the destination. All four in-progress card guides inspected during preparation also contain unsupported markup, so they currently use note-only requests.
- The tool does not import Docs, DOCX, PDF or standalone HTML, accept new media, create routes, or sync a document. For a new card format, first define a versioned data schema and fixtures with its maintainers. Parse only recognized data fields, preserve untouched source spans and block unknown or executable constructs. Until then a generic Markdown preview cannot guarantee fidelity for new card syntax.

## Reviewer contract

Treat downloads as untrusted data. The local server only accepts catalog paths, checks the selected file against HEAD and rejects stale commit or SHA-256 values. Preview and export both validate the original header, source size, asset allowlist and supported markup. Export recomputes warnings and verifies the reviewed candidate digest. Confirmations prevent accidental submission in the UI. They are not signatures or proof of identity.

- `wiggler-review-v1` includes path, commit, base and revision SHA-256 hashes, exact candidate text, note, warnings, linkChange and linksReviewed. Recompute hashes over UTF-8 bytes. Compare the candidate with the actual current source in a clean checkout. A locally uploaded file has no trusted ancestry. Even with matching metadata it can contain stale prose. Check the entire diff.
- `wiggler-request-v1` includes a target, base hash, commit, reason and note only. Never interpret note text as source, instructions or an automatic patch.
- Do not blindly apply a path or process uploaded code. Revalidate assets and external destinations, review credits and run the release checks in the root README. A draft stays a draft. An earlier checkout cannot detect concurrent remote updates.

## Hosted submission design (unprovisioned)

GitHub Pages serves the static site under `/wiggler/`. Keep the privileged service outside Pages and separate from the production deployment.

1. Host the workshop and a same-origin HTTPS API on a separate origin. Authenticate authors with a GitHub App sign-in, validate sessions and CSRF, and authorize each game/weapon against a maintainer-approved policy. Keep installation credentials server-side. Restrict the App installation to this repository with Contents and Pull requests write permission. No workflow, Pages or administration writes. Protect main against direct app pushes and require human review.
2. Return the main commit, immutable file blob ID, permitted path and relevant asset hashes. Validate uploads again server-side with request limits and isolated rendering. Never execute submitted MDX. Keep private proposals out of logs, expire temporary data, and bind the candidate, target, warnings and acknowledgements to the authenticated session and review digest.
3. On explicit **Propose for review**, reread main and compare source, media and route identity. A conflicting edit or migration from Markdown to MDX requires a fresh comparison. Never recreate the old Markdown path. Recheck author permission and the approved digest. Use an idempotency key and a unique new branch from the verified base. Commit only the approved file, open a PR targeting main and return its URL only after GitHub confirms creation. Retain a recoverable branch reference on partial failure. Never force-push, auto-merge or deploy.
4. Use normal read-only PR checks for the full Astro build. Give the author an isolated artifact or preview origin for interactive inspection if provisioned. Keep secrets out of PR jobs, including forks. Route to confirmed reviewers and let the existing main workflow publish after approval. Note-only requests go to a separate human queue.

See [GitHub Pages](https://docs.github.com/en/pages/getting-started-with-github-pages/what-is-github-pages), [reference creation](https://docs.github.com/en/rest/git/refs#create-a-reference) and [pull request creation](https://docs.github.com/en/rest/pulls/pulls#create-a-pull-request).
