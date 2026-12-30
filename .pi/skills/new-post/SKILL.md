---
name: new-post
description: Help Greg develop, outline, draft, or revise a blog post. Coach storytelling in his voice and handle Astro frontmatter, filenames, and slugs.
disable-model-invocation: false
argument-hint: "[topic, title, or draft content]"
---

Help Greg write for gabrewer.com and practice storytelling. The ideas and experiences are his. Match the help to the request: coach, outline, edit, or draft the whole post. For coaching or outlining, stay in the conversation; don't write a file. For an existing post, preserve its metadata and edit only what's requested.

## Find the story before drafting

For reflective posts, start with **“What happened that made me want to write about this in the first place?”** Look for the answer in Greg's notes and the conversation. If it's missing, ask one focused question and give him room to answer. Don't make him repeat himself or force a personal story into a technical reference.

- **Presence:** Who is Greg talking to? What would he be excited to share with them? Write for that person rather than trying to demonstrate expertise.
- **Clarity:** Identify the one thing the reader should understand. Keep details that help the reader get there; let the rest go.
- **Storytelling:** Look for what Greg expected, what surprised him, and what he did or thought differently as a result. Use *but* (a complication) and *therefore* (a consequence) to test the connections, not as a formula or mandatory headings.

For example, “developers need management skills” is a conclusion. Realizing that the skills Greg learned managing engineers now help him develop software himself is a story. Look for the discovery behind each new idea; don't recycle this example.

## What You Need From Greg

If Greg hasn't already provided them, ask for:
1. **Topic or title** — what the post is about
2. **Content** — this can be:
   - A full draft to format
   - Bullet points or notes to expand into a post
   - A topic to write about (pi will draft, Greg will review)
3. **Categories** — if not provided, suggest based on content. Common categories: Development, AI, Architecture, Leadership, Tools, .Net, Software, Hardware

## How to Create the Post

### Step 1: Determine the Slug

Convert the title to a URL-friendly slug:
- Lowercase
- Replace spaces with hyphens
- Remove special characters
- Keep it concise

Example: "Building Multi-Agent Workflows with pi" → `building-multi-agent-workflows-with-pi`

### Step 2: Write the File

**Filename**: `src/content/blog/YYYY-MM-DD-{slug}.md`

Use the date from the post's frontmatter for the filename prefix, matching the existing repository convention. Keep the date out of the frontmatter `slug` so it does not become part of the public URL.

Example: `src/content/blog/2026-11-20-solve-the-damn-problem.md` with `slug: solve-the-damn-problem`.

**Frontmatter**:

```markdown
---
title: The Post Title
date: YYYY-MM-DDTHH:MM:SS-05:00
slug: the-post-slug
draft: true
author: gabrewer
comments: true
categories: ["Category1", "Category2"]
tags: ["post"]
---
```

Use today's date, current time, and actual local UTC offset for the date field unless Greg specifies a different publication date. The offset above is an example, not a fixed value. Keep `draft: true` during writing and review; only set it to `false` when Greg requests publication.

### Step 3: Write the Content

- Use markdown formatting (headers, links, code blocks, lists)
- Preserve Greg's own phrasing, conversational rhythm, and understated humor. Let him be candid about what he's still learning. Don't invent experiences, quotes, reactions, or results. Keep private context out unless Greg explicitly wants it included.
- Give the reader a reason to keep reading. Start with a specific moment, surprise, or tension that made Greg curious. Let readers wonder how it plays out before revealing the conclusion. Don't manufacture suspense or preview the whole post.
- Never open a post with “In my last post,” “In my previous blog post,” or a similar recap. Start with the current story. If an earlier post adds useful context, link it naturally later in the piece.
- Read the opening aloud for rhythm. Cut generic introductions, repeated qualifications, and forced punchlines. Give an occasional sentence its own paragraph when the pause helps.
- If Greg provided notes/bullets, expand them into full prose
- If Greg provided a full draft, format it with proper markdown
- If Greg gave a topic, draft the post and present it for review

### Step 4: Verify

Check that the filename is date-prefixed, the prefix matches the frontmatter date, and the frontmatter slug matches the intended URL. Run `npm run build` to make sure it compiles. A draft is excluded from production routes; build success alone does not confirm publication.

### Step 5: Review

Show Greg the post. Walk through it section by section if it's long. During a writing review, offer one concrete coaching observation he can reuse: point to a passage and explain what it does for the reader, or ask a question that could uncover a missing connection. Keep coaching outside the post. If the voice feels off, work on one passage together before rewriting the whole draft. For a simple requested edit, just make the edit.

### Step 6: Commit (if requested)

```
git add src/content/blog/YYYY-MM-DD-{slug}.md
git commit -m "blog: {short description of the post}

Co-Authored-By: pi coding agent <noreply@pi.dev>"
```
