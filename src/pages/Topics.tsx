import { Link, Navigate, useParams } from 'react-router-dom'
import { ArrowLeft } from 'lucide-react'
import { Container } from '@/components/layout/Container'
import { CardGrid } from '@/components/blog/Cards'
import { ROUTES } from '@/constants/routes'
import { PAGE_META, topicMeta } from '@/constants/pageMeta'
import { useDocumentMeta } from '@/hooks/useDocumentMeta'
import { POSTS, allTags, tagSlug, topicUrl } from '@/lib/posts'

export function Topics() {
  useDocumentMeta(PAGE_META.topics.title, PAGE_META.topics.description)
  const tags = allTags()
  return (
    <>
      <section className="border-b border-border">
        <Container className="py-16 md:py-24">
          <p className="section-kicker">Topics</p>
          <h1 className="max-w-4xl text-4xl font-semibold leading-[1.05] tracking-[-0.045em] text-text-primary sm:text-6xl">Browse by topic.</h1>
          <p className="mt-7 font-mono text-xs text-text-muted">{tags.length} topics</p>
        </Container>
      </section>
      <section className="py-14 md:py-20">
        <Container>
          <ul className="grid gap-px border border-border bg-border sm:grid-cols-2 lg:grid-cols-3">
            {tags.map(([t, n]) => (
              <li key={t}>
                <Link to={topicUrl(t)} className="flex items-center justify-between bg-background px-6 py-5 transition-colors hover:bg-surface hover:text-accent">
                  <span className="text-lg">{t}</span>
                  <span className="font-mono text-xs text-text-muted">{n} {n === 1 ? 'post' : 'posts'}</span>
                </Link>
              </li>
            ))}
          </ul>
        </Container>
      </section>
    </>
  )
}

export function Topic() {
  const { tag: slug } = useParams<{ tag: string }>()
  const tag = allTags().map(([t]) => t).find((t) => tagSlug(t) === slug)
  const posts = tag ? POSTS.filter((p) => p.tags.includes(tag)) : []
  const meta = topicMeta(tag ?? '', posts.length)
  useDocumentMeta(meta.title, meta.description)
  if (!tag) return <Navigate to={ROUTES.topics} replace />
  return (
    <>
      <section className="border-b border-border">
        <Container className="py-12 md:py-16">
          <Link to={ROUTES.topics} className="mb-10 inline-flex items-center gap-2 text-sm text-text-muted transition hover:text-text-primary">
            <ArrowLeft className="size-4" /> All topics
          </Link>
          <p className="section-kicker">Topic</p>
          <h1 className="text-4xl font-semibold tracking-[-0.045em] text-text-primary sm:text-6xl">#{tag}</h1>
          <p className="mt-7 font-mono text-xs text-text-muted">{posts.length} {posts.length === 1 ? 'post' : 'posts'}</p>
        </Container>
      </section>
      <section className="py-14 md:py-20">
        <Container>
          <CardGrid posts={posts} />
        </Container>
      </section>
    </>
  )
}
