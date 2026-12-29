# Research notes blog (blog.anurawg.in)

A static blog built with [Astro](https://astro.build). It holds the long story of the pi and Mandelbrot project, short
articles about each experiment, and the research paper. The look copies the anurawg.in portfolio: the same colour
tokens, square corners, Poppins and JetBrains Mono, the faint orange grid and glow.

No analytics, no cookies, no forms, and no requests to other sites when a page is viewed. Fonts, KaTeX and MathJax
are all served from this site.

## Stack (exact versions in `package.json`)

| Part | Package |
|---|---|
| Site generator | `astro` 7.5.4, `output: 'static'` |
| Styles | `tailwindcss` 4.3.5 with `@tailwindcss/vite`; tokens in `src/styles/global.css` (`@theme`) |
| Markdown | `@astrojs/markdown-remark` 7.4.0 (`unified()` processor) + `remark-math` 6.0.0 + `rehype-katex` 7.0.1, `katex` 0.19.4 |
| MDX | `@astrojs/mdx` 8.2.1 (available; current posts are plain `.md`) |
| Feed and sitemap | `@astrojs/rss` 4.0.20, `@astrojs/sitemap` 3.7.8 (`site: 'https://blog.anurawg.in'`) |
| Paper page formulas | `mathjax` 3.2.2, copied to `public/vendor/mathjax/` by `npm run sync-paper` |

Node 22.23 or newer is needed (built and tested here with Node 26). `netlify.toml` sets the build command
(`npm run build`) and the publish folder (`dist`).

## Commands (run inside `blog/`)

| Command | What it does |
|---|---|
| `npm install` | Install the packages (once) |
| `npm run dev` | Local preview with live reload at http://localhost:4321 |
| `npm run build` | Build the site into `dist/` |
| `npm run preview` | Serve the built `dist/` locally |
| `npm run check-links` | After a build: check every internal link, image and `#anchor`, and list any outside resource a page would load (should be none) |
| `npm run sync-paper` | Copy the latest paper into the blog (see below) |

## Add a post

Create a Markdown file in `src/content/posts/`. The file name becomes the address: `my-post.md` is served at
`/posts/my-post/`. Start it with this front matter:

```yaml
---
title: "My new article"
description: "One or two sentences. Used on cards, in search results and in the RSS feed."
date: 2027-01-05T10:00:00Z
kind: article            # story | article | paper
tags: [pi, method]       # each tag gets a page at /tags/<tag>/
cover: /images/my-cover.png
coverAlt: "What the cover image shows."
series: "The pi project" # optional; gives previous/next links
seriesOrder: 10          # optional, order inside the series
related: [hunting-for-a-pattern-in-pi]  # optional, file names without .md; shown first under "Related articles"
featured: false          # optional; the featured story is shown big on the home page
---
```

- Reading time is worked out automatically (about 220 words a minute).
- Put images in `public/images/` and link them as `/images/name.png`. Keep them under about 1600 px wide.
  White charts look best inside `<figure class="chart">`, which gives them a light frame. Photos and dark charts
  can use a plain `<figure>`.
- Maths: `$...$` inline and `$$...$$` on its own lines (KaTeX).
- Useful bits of HTML that the styles know: `<div class="note">`, `<div class="lesson">` (with
  `<span class="callout-title">Title</span>` inside), claim labels `<span class="lbl lbl-pub">published</span>`,
  `lbl-pre` (preprint) and `lbl-own` (ours), and `<div class="stats">` for big numbers.
- Story chapters: put `<p class="chapter-kicker">Chapter 1</p>` just before a `##` heading.
- Wide tables scroll inside their own box on phones automatically.

## The paper

The paper post is `src/content/posts/escape-times-paper.md`. The files it links to live in
`public/papers/pi-chaos/`:

- `paper.pdf`: the PDF.
- `index.html` and `figures/`: the full paper as a web page (made by `../src/convert.py` in the paper folder).
- `paper.css`: the blog-style stylesheet for that page (kept by hand; not touched by the sync).

After the paper changes, run `npm run sync-paper`. It copies `../paper.pdf` and `../site/pi-chaos/{index.html,figures/}`,
points the page at `paper.css`, swaps the MathJax address for the self-hosted copy, and puts the blog's menu on top.
It prints a note if one of these replacements didn't match (for example if `convert.py` changes its header).
Then run `npm run build`.

## Folders

| Path | What it is |
|---|---|
| `src/content/posts/` | All posts (Markdown) |
| `src/content.config.ts` | The front-matter rules for posts |
| `src/pages/` | Home, `/posts/[slug]/`, `/stories/`, `/articles/`, `/papers/`, `/tags/`, `/about/`, `/rss.xml`, 404 |
| `src/layouts/Base.astro`, `src/components/` | Page frame, header, footer, post cards |
| `src/lib/posts.ts` | Sorting, reading time, related posts, series links |
| `src/styles/global.css` | Tokens, fonts and the long-form text styles |
| `public/fonts/` | Poppins (400, 500, 600, 700) and JetBrains Mono (400), Latin, with their OFL licence files |
| `public/images/` | Post images (optimised copies of the project's figures, plus three charts drawn from the project's numbers) |
| `scripts/` | `sync-paper.mjs`, `check-links.mjs` |
