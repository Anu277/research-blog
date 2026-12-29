import { mkdir, readFile, writeFile } from 'node:fs/promises'
import { join } from 'node:path'
import { createServer } from 'vite'

const origin = 'https://blog.anurawg.in'

// Load the real site data (TypeScript + path aliases) through Vite, so every page's static HTML
// gets the same title and description the app sets at runtime.
const vite = await createServer({ appType: 'custom', logLevel: 'error', server: { middlewareMode: true, hmr: false } })
const { PAGE_META, fullTitle, postMeta, topicMeta, projectMeta } = await vite.ssrLoadModule('/src/constants/pageMeta.ts')
const { POSTS, PROJECTS, allTags, tagSlug, formatDate, kicker, projectPosts } = await vite.ssrLoadModule('/src/lib/posts.ts')
const { renderMarkdown } = await vite.ssrLoadModule('/src/lib/renderStatic.tsx')
await vite.close()

const esc = (v) => String(v).replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('>', '&gt;').replaceAll('"', '&quot;')
const nav = `<nav aria-label="Primary navigation"><a href="/">Home</a> <a href="/research/">Research</a> <a href="/articles/">Articles</a> <a href="/papers/">Papers</a> <a href="/topics/">Topics</a> <a href="/about/">About</a></nav>`
const list = (posts) => `<ul>${posts.map((p) => `<li><a href="/posts/${p.id}/">${esc(p.title)}</a>: ${esc(p.description)}</li>`).join('')}</ul>`

const routes = [
  { route: 'research', ...PAGE_META.research, body: `<ul>${PROJECTS.map((p) => `<li><a href="/research/${p.id}/">${esc(p.title)}</a>: ${esc(p.tagline)}</li>`).join('')}</ul>` },
  ...PROJECTS.map((p) => ({ route: `research/${p.id}`, ...projectMeta(p), image: p.cover, body: `<p>${esc(p.description)}</p>${list(projectPosts(p.id))}` })),
  ...['stories', 'articles', 'papers', 'about'].map((route) => {
    const kind = { stories: 'story', articles: 'article', papers: 'paper' }[route]
    return { route, ...PAGE_META[route], body: kind ? list(POSTS.filter((p) => p.kind === kind)) : '' }
  }),
  { route: 'topics', ...PAGE_META.topics, body: `<ul>${allTags().map(([t, n]) => `<li><a href="/topics/${tagSlug(t)}/">${esc(t)}</a> (${n})</li>`).join('')}</ul>` },
  ...allTags().map(([t]) => {
    const posts = POSTS.filter((p) => p.tags.includes(t))
    return { route: `topics/${tagSlug(t)}`, ...topicMeta(t, posts.length), body: list(posts) }
  }),
  ...POSTS.map((p) => ({
    route: `posts/${p.id}`,
    ...postMeta(p),
    image: p.cover,
    type: 'article',
    body: `<article><p>${esc(kicker(p))} · ${esc(formatDate(p.date))} · Anurag Bheemani</p><img src="${esc(p.cover)}" alt="${esc(p.coverAlt)}" />${renderMarkdown(p.body)}</article>`,
  })),
]

const setAttr = (html, pattern, value) => html.replace(pattern, (_, start, end) => `${start}${esc(value)}${end}`)
const applyMeta = (html, { url, title, description, image, type }) => {
  let out = html.replace(/<title>.*?<\/title>/, () => `<title>${esc(title)}</title>`)
  out = setAttr(out, /(<meta name="description" content=").*?("\s*\/?>)/, description)
  out = setAttr(out, /(<link rel="canonical" href=").*?("\s*\/?>)/, url)
  out = setAttr(out, /(<meta property="og:url" content=").*?("\s*\/?>)/, url)
  out = setAttr(out, /(<meta property="og:title" content=").*?("\s*\/?>)/, title)
  out = setAttr(out, /(<meta property="og:description" content=").*?("\s*\/?>)/, description)
  out = setAttr(out, /(<meta name="twitter:title" content=").*?("\s*\/?>)/, title)
  out = setAttr(out, /(<meta name="twitter:description" content=").*?("\s*\/?>)/, description)
  if (image) {
    out = setAttr(out, /(<meta property="og:image" content=").*?("\s*\/?>)/, new URL(image, origin).href)
    out = setAttr(out, /(<meta name="twitter:image" content=").*?("\s*\/?>)/, new URL(image, origin).href)
  }
  if (type) out = setAttr(out, /(<meta property="og:type" content=").*?("\s*\/?>)/, type)
  return out
}

const template = await readFile('dist/index.html', 'utf8')
await writeFile('dist/index.html', applyMeta(template, { url: `${origin}/`, title: PAGE_META.home.title, description: PAGE_META.home.description }))

for (const { route, title, description, image, type, body } of routes) {
  const resolvedTitle = fullTitle(title)
  const fallback = `<main class="mx-auto max-w-6xl px-6 py-16" data-static-fallback><header><h1>${esc(resolvedTitle)}</h1><p>${esc(description)}</p>${nav}</header>${body ?? ''}</main>`
  const html = applyMeta(template, { url: `${origin}/${route}/`, title: resolvedTitle, description, image, type })
    .replace(/(<div id="root">)[\s\S]*?(<\/div>\s*<\/body>)/, (_, open, close) => `${open}${fallback}${close}`)
  const directory = join('dist', route)
  await mkdir(directory, { recursive: true })
  await writeFile(join(directory, 'index.html'), html)
}

// Sitemap, using the trailing-slash URLs the host serves.
const entries = [`${origin}/`, ...routes.map(({ route }) => `${origin}/${route}/`), `${origin}/papers/pi-chaos/`]
await writeFile('dist/sitemap.xml', `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${entries.map((loc) => `  <url><loc>${loc}</loc></url>`).join('\n')}
</urlset>
`)

// RSS feed, newest first.
await writeFile('dist/rss.xml', `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0"><channel>
<title>Research notes by Anurag Bheemani</title><link>${origin}/</link>
<description>Independent experiments on pi, chaos and the Mandelbrot set.</description><language>en</language>
${POSTS.map((p) => `<item><title>${esc(p.title)}</title><link>${origin}/posts/${p.id}/</link><guid>${origin}/posts/${p.id}/</guid><pubDate>${p.date.toUTCString()}</pubDate><description>${esc(p.description)}</description></item>`).join('\n')}
</channel></rss>
`)

console.log(`Generated ${routes.length} static pages, a sitemap with ${entries.length} URLs and an RSS feed with ${POSTS.length} posts.`)
