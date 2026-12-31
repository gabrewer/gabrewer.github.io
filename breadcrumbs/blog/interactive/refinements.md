### Refinement: Publish the pinned AI writing notice
- **Date**: 2026-12-29
- **Who**: Frontend Builder (interactive)
- **What**: Marked the AI writing post as published. Verified that the production build generates the post and links to it once in the blog index's pinned notice.
- **Why**: The existing draft flag hid both the post and its pinned notice from production.
- **Files changed**: `src/content/blog/2026-12-29-how-i-use-ai-to-write.md`
- **Alternatives considered**: None; the existing pin and draft handling already work as intended.
- **Confidence**: high

### Refinement: Improve sharing and onward reading for AI Development Is Made of People!
- **Date**: 2026-12-30
- **Who**: Frontend Builder (interactive)
- **What**: Added a post description, a dedicated social card with alt text, and a Read next link to the orchestration article. Verified the build, canonical URLs, preview tags, image dimensions, and the destination. The homepage card and other posts’ fallback images are unchanged.
- **Why**: Give people a reason to click the shared article and a useful next step after reading it.
- **Files changed**: `src/content/blog/2026-10-24-ai-development-is-made-of-people.md`, `src/content.config.ts`, `src/pages/blog/[...slug].astro`, `public/images/social/ai-development-is-made-of-people.png`
- **Alternatives considered**: Change the default image across the blog or create a related-post feature; scoped this to one article without changing its existing prose or URL.
- **Confidence**: high
