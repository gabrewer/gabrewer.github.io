### Refinement: Restore legacy links that return 404
- **Date**: 2026-12-29
- **Who**: Frontend Builder (interactive)
- **What**: Added Astro redirects for the legacy Useful Links hub, its page 5, and the cluster-validation article. The static output uses instant HTML refreshes with canonical destinations and clickable fallback links. Confirmed the built targets exist and the legacy pages do not appear in the sitemap. The hub’s slash and `index.html` variants use the same generated file; the live host already normalizes slashless requests for existing directories.
- **Why**: Restore paths still being followed without changing current slugs or site hosting.
- **Files changed**: `astro.config.mjs`
- **Alternatives considered**: HTTP 301 rules at a proxy. Production currently serves directly from GitHub Pages, which cannot emit these custom 301 responses from static files. Do not change domain routing for this patch.
- **Confidence**: high for the built redirects; verify all old URLs against production after deployment.

### Refinement: Restore every migrated article URL
- **Date**: 2026-12-30
- **Who**: Frontend Builder (interactive)
- **What**: Rebuilt `gabrewer-old-site` at `b897ec9` to recover the exact Eleventy sitemap paths. Added 23 article redirects plus `/archive/` and the October 26, 2024 links roundup. Retained the existing aliases. Verified all 28 built redirects, target canonicals, fallback links, sitemap exclusion, and the absence of redirect chains.
- **Why**: Keep old article links useful without moving the current homepage or relying on individual Search Console 404s.
- **Files changed**: `astro.config.mjs`, `src/data/legacy-redirects.mjs`
- **Alternatives considered**: Infer historical paths from current filenames or redirect all missing routes to `/blog/`. Neither preserves exact matches, particularly Collection+JSON and Aspire. Retired category and pagination paths are out of scope.
- **Confidence**: high for the builds; verify production after deployment.

### Refinement: Repair malformed links in three 2014 roundups
- **Date**: 2026-12-30
- **Who**: Frontend Builder (interactive)
- **What**: Fixed seven malformed article links with verified HTTPS destinations, using Microsoft Learn for two retired MSDN blog URLs and the author’s site for the DZone item. Also used Greg’s supplied Visual Studio Magazine URL for the generic constraints entry; the publisher returned 403 during automated checks. Kept the Agile Manifesto title as plain text because no destination was identified. Checked the build, rendered links, and unchanged roundup canonicals.
- **Why**: Stop readers from following external-looking links to local 404s or mismatched articles, while preserving the original archive text.
- **Files changed**: `src/content/links/2014-05-29.md`, `src/content/links/2014-06-01.md`, `src/content/links/2014-06-10.md`
- **Alternatives considered**: Add HTTPS mechanically; rejected because it would preserve the duplicate destination under mismatched titles and leave several links unverified.
- **Confidence**: high for verified destinations and the built output.
