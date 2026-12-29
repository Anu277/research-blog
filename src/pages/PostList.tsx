import { Container } from '@/components/layout/Container'
import { CardGrid } from '@/components/blog/Cards'
import { PAGE_META } from '@/constants/pageMeta'
import { useDocumentMeta } from '@/hooks/useDocumentMeta'
import { POSTS, type PostKind } from '@/lib/posts'

const COPY: Record<PostKind, { key: 'stories' | 'articles' | 'papers'; kicker: string; heading: string }> = {
  story: { key: 'stories', kicker: 'Stories', heading: 'Whole journeys, in one long read.' },
  article: { key: 'articles', kicker: 'Articles', heading: 'Every post, newest first.' },
  paper: { key: 'papers', kicker: 'Papers', heading: 'The research, written up properly.' },
}

export function PostList({ kind }: { kind: PostKind }) {
  const c = COPY[kind]
  const meta = PAGE_META[c.key]
  useDocumentMeta(meta.title, meta.description)
  // The Articles page lists stories and articles together; papers have their own page.
  const posts = kind === 'article' ? POSTS.filter((p) => p.kind !== 'paper') : POSTS.filter((p) => p.kind === kind)

  return (
    <>
      <section className="border-b border-border">
        <Container className="py-16 md:py-20">
          <p className="section-kicker">{c.kicker}</p>
          <h1 className="mb-6 max-w-4xl text-4xl font-semibold leading-[1.05] tracking-[-0.045em] text-text-primary text-balance sm:text-6xl">{c.heading}</h1>
          <p className="max-w-[62ch] text-lg leading-relaxed text-text-secondary">{meta.description}</p>
          <p className="mt-6 font-mono text-xs text-text-muted">{posts.length} {posts.length === 1 ? 'post' : 'posts'}</p>
        </Container>
      </section>
      <section className="py-14 md:py-20">
        <Container><CardGrid posts={posts} /></Container>
      </section>
    </>
  )
}
