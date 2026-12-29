# Research notes · blog.anurawg.in

Built from the anurawg.in portfolio code (React, Vite, Tailwind), turned into a blog for many research projects.

## Run

```
npm install
npm run dev        # local preview while writing
npm run build      # builds dist/ + one static HTML page per post (for Google), sitemap.xml and rss.xml
```

Pushing to GitHub rebuilds the live site on Netlify by itself.

## Start a new research project

1. Add an entry to `src/content/projects.ts` (id, title, tagline, description, cover, status, started).
2. Write its posts in `src/content/posts/` with `project: <that id>`.

The project then gets its own page at `/research/<id>`, appears under "Research projects" on the home page, and its posts appear in Latest, Articles and Topics.

## Write a post

Create `src/content/posts/<slug>.md`:

```markdown
---
title: "Post title"
description: "One or two sentences shown on cards and in Google."
date: 2027-01-15T10:00:00Z
project: pi-chaos
kind: article            # story (long read) | article | paper
tags: [pi, chaos]
cover: /images/my-cover.png
coverAlt: "What the cover image shows."
featured: false          # true = the big top story on the home page
series: "The pi project" # optional: numbered parts
seriesOrder: 10
related: [other-post-slug]
---

Text in Markdown. Maths with $...$ and $$...$$. Tables, images and HTML figures work.
```

Images go in `public/images/`. A paper's PDF and web version go in `public/papers/<slug>/`; its post sets `pdf:` and `html:`.
