# Interactive Refinements — landingpage/design-refinement

Catchup breadcrumbs for changes made during interactive session on 2026-03-10.
These changes were made outside the automated pipeline during a design review with Greg.

---

### Refinement: Lessi AI section — full-bleed to contained card
- **Date**: 2026-03-10
- **Who**: Frontend Builder (interactive)
- **What**: Changed LessiFeature from a full-width `bg-primary` stripe to a contained card with `bg-base-200 rounded-box` inside the content column
- **Why**: Greg found the full-bleed primary background "too much" — overwhelming and dominant. Tried `bg-secondary` next which was "much worse." Landed on `bg-base-200` — a subtle lift off the background that distinguishes the section without fighting with everything else. The accent colors on buttons, links, and status dot are doing enough color work.
- **Files changed**: `src/components/landing/LessiFeature.astro`, `src/pages/index.astro`
- **Alternatives considered**: full-width `bg-primary` (too dominant), `bg-secondary` (worse), `bg-accent` (not tried), `bg-base-200` (selected — subtle but effective)
- **Confidence**: high — Greg confirmed "perfect"

### Refinement: Page width max-w-2xl to max-w-4xl
- **Date**: 2026-03-10
- **Who**: Frontend Builder (interactive)
- **What**: Widened the main content column from `max-w-2xl` (672px) to `max-w-4xl` (896px)
- **Why**: Greg said the page was "too narrow on larger screens"
- **Files changed**: `src/pages/index.astro`
- **Alternatives considered**: `max-w-3xl` (768px) as middle ground — not needed, `max-w-4xl` was accepted
- **Confidence**: high

### Refinement: Gravatar in header navbar
- **Date**: 2026-03-10
- **Who**: Frontend Builder (interactive)
- **What**: Added Greg's Gravatar photo (32px, rounded) next to his name in the navbar. Replaced the "GB" initials placeholder.
- **Why**: Greg wanted "a small photo by my name in the upper left of the header" — adds personality and recognition to the nav
- **Files changed**: `src/layouts/BaseLayout.astro`
- **Alternatives considered**: Keep initials placeholder (Greg preferred real photo), use a local image file (Gravatar is easier and already available)
- **Confidence**: high
- **Gravatar URL**: `https://2.gravatar.com/avatar/9e475f93cce80d8702128abda3c29861197ddc3a84260c1abecee39470c1e442?s=64`

### Refinement: Gravatar in Connect section
- **Date**: 2026-03-10
- **Who**: Frontend Builder (interactive)
- **What**: Replaced "GB" initials placeholder in the Connect section with Greg's Gravatar (192px, rounded, primary ring)
- **Why**: Consistent with header change — real photo humanizes the "reach out" moment better than initials
- **Files changed**: `src/components/landing/Connect.astro`
- **Alternatives considered**: none — direct follow-on from header change
- **Confidence**: high

### Refinement: Useful Links top-level navigation
- **Date**: 2026-03-10
- **Who**: Frontend Builder (interactive)
- **What**: Added "Useful Links" nav item to both desktop and mobile menus, linking to `/links`. Positioned between Blog and About. Includes active state styling and `aria-current="page"`.
- **Why**: Greg plans to post link roundups daily and wants them promoted to top-level navigation, not buried under Blog
- **Files changed**: `src/layouts/BaseLayout.astro`
- **Alternatives considered**: none — clear request
- **Confidence**: high

### Refinement: Footer Astro & DaisyUI on one line
- **Date**: 2026-03-10
- **Who**: Frontend Builder (interactive)
- **What**: Changed footer from multi-line "Built with / Astro / and / DaisyUI" to single-line "Built with Astro & DaisyUI"
- **Why**: Greg's request — reads cleaner on one line
- **Files changed**: `src/layouts/BaseLayout.astro`
- **Alternatives considered**: none
- **Confidence**: high

### Refinement: Useful Links page redesign — archive list to inline feed
- **Date**: 2026-03-10
- **Who**: Frontend Builder (interactive)
- **What**: Completely redesigned `/links` index page. Was a flat archive list grouped by year requiring click-through to read content. Now a scrollable feed that renders full post content inline (quote of the day, categorized links) matching the format of the original 11ty site at gabrewer.com/useful_links/. Each entry is a `bg-base-200 rounded-box` card. Added file-based pagination (10 posts per page) via `[page].astro` for pages 2+. Page 1 is `index.astro`. Updated width to `max-w-4xl` to match landing page.
- **Why**: Greg wants to start posting daily link roundups and wants them consumable without clicking into each one. The original 11ty format showed everything inline and that's the experience he wants to preserve.
- **Files changed**: `src/pages/links/index.astro` (rewritten), `src/pages/links/[page].astro` (new)
- **Alternatives considered**: Query-parameter pagination (not possible with Astro static builds — requires file-based routes). Infinite scroll (rejected — adds JS complexity, worse for accessibility). Kept individual post pages at `/links/[slug]` for direct linking.
- **Confidence**: high

### Refinement: Links page — scoped component approach for content styling
- **Date**: 2026-03-10
- **Who**: Frontend Builder (interactive)
- **What**: Created `LinksContent.astro` wrapper component with scoped CSS to style rendered markdown content. Replaces inline Tailwind prose modifiers with targeted CSS selectors: h4 category headers get primary-colored underlined section dividers, blockquotes become featured callout cards with bg-base-200 and primary left border, link-only paragraphs display as bulleted items with `›` markers via `:has(> a:only-child)`. Removed post count from feed page headers. Applied component consistently across all three links pages (index, [page], [...slug]).
- **Why**: Greg found the prose-modifier approach was a "weak attempt" — category headers blended in, Quote of the Day didn't stand out, links weren't clearly clickable items. Prose utility classes don't have enough specificity to target the markdown structure (bare link paragraphs, mixed h4 usage). Greg suggested following Astro's blog layout pattern — use a component with scoped styles like the old 11ty BlogPost layout, rather than fighting with prose overrides.
- **Files changed**: `src/components/links/LinksContent.astro` (new), `src/pages/links/index.astro`, `src/pages/links/[page].astro`, `src/pages/links/[...slug].astro`
- **Alternatives considered**: (1) Fix markdown source to use bullet lists — cleanest but requires changing 76 files. (2) Remark/rehype plugin to transform AST — too much infrastructure. (3) Custom rendering by parsing HTML output — most complex. (4) More aggressive prose modifiers — already tried, insufficient. Landed on scoped CSS component as the best balance of control and simplicity.
- **Confidence**: high

### Refinement: Blog index — archive list to proper blog listing
- **Date**: 2026-03-10
- **Who**: Frontend Builder (interactive)
- **What**: Rewrote `/blog/index.astro` from a year-grouped archive (just title + date) to a proper blog listing matching the old gabrewer.com blog page. Each post now shows: title as primary-colored link, full formatted date, category tags as DaisyUI `badge-ghost` badges, and description when available. Removed year grouping, post count, and the "Looking for curated links?" cross-link. Widened from `max-w-2xl` to `max-w-4xl` to match rest of site.
- **Why**: Greg said the blog page was "very bad" — it looked like it took the blog archives page instead of the main blog page. The old 11ty site's `/blog/` showed a proper listing with title, date, categories, and description per post.
- **Files changed**: `src/pages/blog/index.astro`
- **Alternatives considered**: Keep year grouping with richer post cards (rejected — the old site didn't group by year). Add pagination (not needed yet with only 23 posts).
- **Confidence**: high

### Refinement: Rename "Link Roundups" to "Useful Links" site-wide
- **Date**: 2026-03-10
- **Who**: Frontend Builder (interactive)
- **What**: Replaced all user-facing instances of "Link Roundups" with "Useful Links" across RSS feed title/descriptions, individual link post page breadcrumb and meta description, blog page cross-link, and back-navigation link text.
- **Why**: Greg requested consistency — the nav says "Useful Links", the page title says "Useful Links", so all references should match.
- **Files changed**: `src/pages/links.xml.ts`, `src/pages/links/[...slug].astro`, `src/pages/blog/index.astro`
- **Alternatives considered**: none — clear request
- **Confidence**: high

### Refinement: Blog page — full content inline with BlogContent component
- **Date**: 2026-03-10
- **Who**: Frontend Builder (interactive)
- **What**: Rewrote `/blog/index.astro` to render full post content inline (like the links feed) instead of just title/date. Created `BlogContent.astro` wrapper component with scoped CSS that handles: legacy HTML tables with hardcoded `width="900"` attributes (forced to 100% with table-layout:fixed), Shiki code blocks (rounded corners, padding, margins — not fighting inline dark theme), image containment (max-width:100%, margin), inline code styling, and blockquote accents. Applied component to both blog index and individual post pages for consistency.
- **Why**: Greg pointed out the blog page had no content — just titles and dates. None of the blog posts have a `description` field so the page was empty. Also found tables overflowing containers (Chocolatey post has `width="900"` HTML tables), images running into text, and code blocks lacking spacing. Iterated through several rounds of Playwright screenshots to verify fixes.
- **Files changed**: `src/components/blog/BlogContent.astro` (new), `src/pages/blog/index.astro`, `src/pages/blog/[...slug].astro`
- **Alternatives considered**: Prose modifier classes only (insufficient — can't target legacy HTML table attributes or override Shiki inline styles). Page-level `<style>` block (Astro scoping prevented styles from reaching `<Content />` children — had to use `:global()` in a wrapper component).
- **Confidence**: high

### Refinement: Add CAMP IT conference talk
- **Date**: 2026-07-11
- **Who**: Frontend Builder (interactive)
- **What**: Added the July 16, 2026 CAMP IT Conferences AI / Data Innovation Strategies session to the Talks & Training section, including the event context, talk title, summary, date, type badge, and external event link.
- **Why**: Greg asked to add the new CAMP IT talk to the Talks & Training section so the landing page reflects the upcoming speaking engagement.
- **Files changed**: `src/components/landing/Speaking.astro`
- **Alternatives considered**: Add only a plain text event without a link (rejected because Greg provided the event URL and the talk title is useful as a direct outbound link).
- **Confidence**: high

### Refinement: Remove Microsoft ecosystem positioning
- **Date**: 2026-12-29
- **Who**: Frontend Builder (interactive)
- **What**: Simplified the Technical Background introduction. Verified the generated About page after building.
- **Why**: Greg no longer considers the ecosystem label relevant.
- **Files changed**: `src/pages/about.astro`
- **Alternatives considered**: Kept specific technologies listed as background.
- **Confidence**: high

### Refinement: Add a shareable speaking page
- **Date**: 2026-12-29
- **Who**: Frontend Builder (interactive)
- **What**: Added `/speaking/` with two talk topics, a short bio, shared past appearances, and an email CTA using the existing PostHog contact event. Linked it from Home and About. Verified the build, sitemap, canonical, headings, links, and event handler with a local mock; no live inquiry or event was sent.
- **Why**: Greg wanted a link to send to conference organizers and people making introductions while he continues writing posts.
- **Files changed**: `src/pages/speaking.astro`, `src/components/landing/Speaking.astro`, `src/pages/about.astro`
- **Alternatives considered**: Expand the homepage section only; a dedicated route gives organizers a direct link without duplicating appearance data.
- **Confidence**: high

### Refinement: Lead with the Merge talk topic
- **Date**: 2026-12-29
- **Who**: Frontend Builder (interactive)
- **What**: Replaced the first speaking topic with Greg’s submitted title and a short public description that distinguishes analysts leading discovery from AI helping with investigation. Updated the page description and verified the built route, topic order, canonical URL, and unchanged CTA.
- **Why**: The title Greg submitted to Merge better captures the effect of AI adoption on people outside engineering.
- **Files changed**: `src/pages/speaking.astro`
- **Alternatives considered**: Keep the narrower requirements-focused title or repeat the whole abstract; the shorter description suits the page without changing the application.
- **Confidence**: high

### Refinement: Add a curated Start Here section
- **Date**: 2026-12-29
- **Who**: Frontend Builder (interactive)
- **What**: Added two selected articles and the speaking page near the top of Home, with a short description for each. Verified the generated heading order and all three destinations, and confirmed Latest Writing remains in place.
- **Why**: First-time visitors need an introduction to Greg’s work that does not depend on what he published most recently.
- **Files changed**: `src/components/landing/StartHere.astro`, `src/pages/index.astro`
- **Alternatives considered**: Feature items in Latest Writing; a separate curated section preserves the chronological list. Kept the work in the speaking PR so the speaking link ships with its destination.
- **Confidence**: high
