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
