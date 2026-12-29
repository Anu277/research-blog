import { getCollection, type CollectionEntry } from 'astro:content';

export type Post = CollectionEntry<'posts'>;

export const SITE = {
  title: 'Research notes by Anurag Bheemani',
  short: 'Research notes',
  description:
    'Independent experiments on pi, chaos and the Mandelbrot set by Anurag Bheemani: the stories, the dead ends and the drafts.',
  author: 'Anurag Bheemani',
  portfolio: 'https://anurawg.in',
};

export async function getPosts(): Promise<Post[]> {
  const posts = await getCollection('posts');
  return posts.sort((a, b) => b.data.date.valueOf() - a.data.date.valueOf() || (a.data.seriesOrder ?? 0) - (b.data.seriesOrder ?? 0));
}

/** Words in the Markdown body, ignoring HTML tags, math and markup symbols. */
export function wordCount(body = ''): number {
  const text = body
    .replace(/<[^>]+>/g, ' ')
    .replace(/\$\$[\s\S]*?\$\$/g, ' formula ')
    .replace(/\$[^$\n]+\$/g, ' x ')
    .replace(/\]\([^)]*\)/g, ']')
    .replace(/[#*_>|`\[\]-]/g, ' ');
  return text.split(/\s+/).filter((w) => /[A-Za-z0-9]/.test(w)).length;
}

export function readingTime(body = ''): string {
  const minutes = Math.max(1, Math.round(wordCount(body) / 220));
  return `${minutes} min read`;
}

export function formatDate(d: Date): string {
  return d.toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' });
}

export function tagSlug(tag: string): string {
  return tag.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '');
}

export function postUrl(p: Post): string {
  return `/posts/${p.id}/`;
}

export function coverStyle(src: string): 'is-photo' | 'is-dark' | 'is-chart' {
  if (/\.(jpe?g|webp)$/i.test(src)) return 'is-photo';
  if (/(random_forest|cusp_digits|claims|pi_grid)\.png$/.test(src)) return 'is-dark';
  return 'is-chart';
}

/** Explicit related posts first, then by number of shared tags, then newest. */
export function relatedPosts(post: Post, all: Post[], n = 3): Post[] {
  const others = all.filter((p) => p.id !== post.id);
  const explicit = post.data.related.map((id) => others.find((p) => p.id === id)).filter(Boolean) as Post[];
  const scored = others
    .filter((p) => !explicit.includes(p))
    .map((p) => ({ p, s: p.data.tags.filter((t) => post.data.tags.includes(t)).length }))
    .filter((x) => x.s > 0)
    .sort((a, b) => b.s - a.s || b.p.data.date.valueOf() - a.p.data.date.valueOf())
    .map((x) => x.p);
  return [...explicit, ...scored].slice(0, n);
}

export function seriesNeighbours(post: Post, all: Post[]) {
  if (!post.data.series) return { prev: undefined, next: undefined, items: [] as Post[] };
  const items = all
    .filter((p) => p.data.series === post.data.series)
    .sort((a, b) => (a.data.seriesOrder ?? 0) - (b.data.seriesOrder ?? 0));
  const i = items.findIndex((p) => p.id === post.id);
  return { prev: items[i - 1], next: items[i + 1], items };
}

export const KIND_LABEL = { story: 'Story', article: 'Article', paper: 'Paper' } as const;
