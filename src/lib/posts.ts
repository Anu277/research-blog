import { parse } from 'yaml'
import { PROJECTS, type ResearchProject } from '@/content/projects'

export type PostKind = 'story' | 'article' | 'paper'

export interface Post {
  id: string
  title: string
  description: string
  date: Date
  kind: PostKind
  project: string
  tags: string[]
  cover: string
  coverAlt: string
  featured: boolean
  series?: string
  seriesOrder?: number
  related: string[]
  pdf?: string
  html?: string
  status?: string
  body: string
}

export const SITE = {
  title: 'Research notes by Anurag Bheemani',
  short: 'Research notes',
  description:
    'Independent experiments on pi, chaos and the Mandelbrot set by Anurag Bheemani: the stories, the dead ends and the drafts.',
  author: 'Anurag Bheemani',
  origin: 'https://blog.anurawg.in',
  portfolio: 'https://anurawg.in',
}

const files = import.meta.glob('/src/content/posts/*.md', { query: '?raw', import: 'default', eager: true }) as Record<string, string>

function load(path: string, raw: string): Post {
  const m = raw.match(/^---\n([\s\S]*?)\n---\n?([\s\S]*)$/)
  if (!m) throw new Error(`No front matter in ${path}`)
  const d = parse(m[1]) as Record<string, unknown>
  return {
    id: path.split('/').pop()!.replace(/\.md$/, ''),
    title: String(d.title),
    description: String(d.description),
    date: new Date(String(d.date)),
    kind: d.kind as PostKind,
    project: String(d.project ?? ''),
    tags: (d.tags as string[]) ?? [],
    cover: String(d.cover),
    coverAlt: String(d.coverAlt ?? ''),
    featured: Boolean(d.featured),
    series: d.series ? String(d.series) : undefined,
    seriesOrder: d.seriesOrder !== undefined ? Number(d.seriesOrder) : undefined,
    related: (d.related as string[]) ?? [],
    pdf: d.pdf ? String(d.pdf) : undefined,
    html: d.html ? String(d.html) : undefined,
    status: d.status ? String(d.status) : undefined,
    body: m[2],
  }
}

/** Newest first; inside a day, series order. */
export const POSTS: Post[] = Object.entries(files)
  .map(([p, raw]) => load(p, raw))
  .sort((a, b) => b.date.valueOf() - a.date.valueOf() || (a.seriesOrder ?? 0) - (b.seriesOrder ?? 0))

export const getPost = (id?: string) => POSTS.find((p) => p.id === id)
export const postUrl = (p: Post) => `/posts/${p.id}`
export const topicUrl = (t: string) => `/topics/${tagSlug(t)}`
export const KIND_LABEL: Record<PostKind, string> = { story: 'Story', article: 'Article', paper: 'Paper' }

export function wordCount(body = ''): number {
  const text = body
    .replace(/<[^>]+>/g, ' ')
    .replace(/\$\$[\s\S]*?\$\$/g, ' formula ')
    .replace(/\$[^$\n]+\$/g, ' x ')
    .replace(/\]\([^)]*\)/g, ']')
    .replace(/[#*_>|`[\]-]/g, ' ')
  return text.split(/\s+/).filter((w) => /[A-Za-z0-9]/.test(w)).length
}
export const readingMinutes = (p: Post) => Math.max(1, Math.round(wordCount(p.body) / 220))
export const readingTime = (p: Post) => `${readingMinutes(p)} min`

export const formatDate = (d: Date) =>
  d.toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric', timeZone: 'UTC' })

export const tagSlug = (tag: string) => tag.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '')

export const allTags = () => {
  const counts = new Map<string, number>()
  POSTS.forEach((p) => p.tags.forEach((t) => counts.set(t, (counts.get(t) ?? 0) + 1)))
  return [...counts.entries()].sort((a, b) => b[1] - a[1] || a[0].localeCompare(b[0]))
}

export const seriesItems = (name?: string) =>
  name ? POSTS.filter((p) => p.series === name).sort((a, b) => (a.seriesOrder ?? 0) - (b.seriesOrder ?? 0)) : []

/** "The pi project · Part 3 of 9" or the kind. */
export function kicker(p: Post) {
  if (p.series) return `${p.series} · Part ${p.seriesOrder} of ${seriesItems(p.series).length}`
  return KIND_LABEL[p.kind]
}

/** Explicit related posts first, then by shared tags, then newest. */
export function relatedPosts(post: Post, n = 3): Post[] {
  const others = POSTS.filter((p) => p.id !== post.id)
  const explicit = post.related.map((id) => others.find((p) => p.id === id)).filter(Boolean) as Post[]
  const scored = others
    .filter((p) => !explicit.includes(p))
    .map((p) => ({ p, s: p.tags.filter((t) => post.tags.includes(t)).length }))
    .filter((x) => x.s > 0)
    .sort((a, b) => b.s - a.s || b.p.date.valueOf() - a.p.date.valueOf())
    .map((x) => x.p)
  return [...explicit, ...scored].slice(0, n)
}

export type { ResearchProject }
export { PROJECTS }
export const getProject = (id?: string) => PROJECTS.find((p) => p.id === id)
export const projectUrl = (p: ResearchProject) => `/research/${p.id}`
export const projectPosts = (id: string) => POSTS.filter((p) => p.project === id)
export const featuredPost = () => POSTS.find((p) => p.featured) ?? POSTS.find((p) => p.kind === 'story') ?? POSTS[0]
