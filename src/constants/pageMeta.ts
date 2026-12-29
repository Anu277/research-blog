/**
 * Titles and descriptions for every page. Used at runtime (useDocumentMeta) and by
 * scripts/generate-static-routes.mjs, so search engines and link previews see the same text.
 */
import type { Post } from '@/lib/posts'
import type { ResearchProject } from '@/content/projects'

export const PAGE_META = {
  home: {
    title: 'Research notes | Anurag Bheemani',
    description:
      'Independent experiments on pi, chaos and the Mandelbrot set by Anurag Bheemani: I looked for a pattern in the digits of pi, found none, and found exact rules for how pi hides inside chaos.',
  },
  research: {
    title: 'Research',
    description: 'Every research project on this blog. Each one has its whole story, its experiments as short articles, and a paper when there is one.',
  },
  stories: { title: 'Stories', description: 'Long reads with the whole journey, including the dead ends.' },
  articles: {
    title: 'Articles',
    description: 'Every story and article from every research project, newest first.',
  },
  papers: { title: 'Papers', description: 'Research write-ups with the full method, evidence and limits.' },
  topics: { title: 'Topics', description: 'Every topic on the research notes blog.' },
  about: { title: 'About', description: 'About Anurag Bheemani and how this research blog is made.' },
} as const

/** Full browser/tab title, matching what useDocumentMeta shows. */
export const fullTitle = (title: string) => (title.includes('|') ? title : `${title} | Anurag Bheemani`)

/** Trim long text to a preview-friendly length, cutting at a word. */
export function clampDescription(text: string, max = 230) {
  const clean = text.replace(/\s+/g, ' ').trim()
  if (clean.length <= max) return clean
  const cut = clean.slice(0, max - 1)
  return `${cut.slice(0, cut.lastIndexOf(' ')).replace(/[\s,;:.–-]+$/, '')}…`
}

export const postMeta = (post: Post) => ({ title: post.title, description: clampDescription(post.description) })
export const topicMeta = (tag: string, n: number) => ({ title: `#${tag}`, description: `${n} ${n === 1 ? 'post' : 'posts'} about ${tag} by Anurag Bheemani.` })

export const projectMeta = (p: ResearchProject) => ({ title: p.title, description: clampDescription(`${p.tagline}. ${p.description}`) })
