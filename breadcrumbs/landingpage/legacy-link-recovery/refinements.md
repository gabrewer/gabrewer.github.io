### Refinement: Restore legacy links that return 404
- **Date**: 2026-12-29
- **Who**: Frontend Builder (interactive)
- **What**: Added Astro redirects for the legacy Useful Links hub, its page 5, and the cluster-validation article. The static output uses instant HTML refreshes with canonical destinations and clickable fallback links. Confirmed the built targets exist and the legacy pages do not appear in the sitemap. The hub’s slash and `index.html` variants use the same generated file; the live host already normalizes slashless requests for existing directories.
- **Why**: Restore paths still being followed without changing current slugs or site hosting.
- **Files changed**: `astro.config.mjs`
- **Alternatives considered**: HTTP 301 rules at a proxy. Production currently serves directly from GitHub Pages, which cannot emit these custom 301 responses from static files. Do not change domain routing for this patch.
- **Confidence**: high for the built redirects; verify all old URLs against production after deployment.
