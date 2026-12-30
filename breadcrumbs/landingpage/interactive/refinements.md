### Refinement: Give the homepage a readable link preview
- **Date**: 2026-12-29
- **Who**: Frontend Builder (interactive)
- **What**: Added a 1200 × 630 homepage card and image alt text for Open Graph and Twitter. Verified the built tags, canonical URL, image dimensions, and unchanged fallback on About. Reviewed the card for contrast, legibility, and centered text that survives a square crop.
- **Why**: Replace the solid-purple image people may see when sharing the homepage without changing the visible homepage or other routes.
- **Files changed**: `src/pages/index.astro`, `src/layouts/BaseLayout.astro`, `public/images/social/greg-brewer-home.png`
- **Alternatives considered**: Replace the shared default for all routes; rejected to keep this change scoped to the homepage and give the card a fresh image URL.
- **Confidence**: high
