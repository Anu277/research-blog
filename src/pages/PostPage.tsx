import { useEffect, useMemo, useRef, useState, type RefObject } from 'react'
import { Link, Navigate, useParams } from 'react-router-dom'
import { ArrowLeft, ArrowRight, ArrowUpRight, Download } from 'lucide-react'
import { Container } from '@/components/layout/Container'
import { Markdown } from '@/components/blog/Markdown'
import { Thumb } from '@/components/blog/PostRow'
import { CardGrid } from '@/components/blog/Cards'
import { cn } from '@/lib/cn'
import { scrollToElement } from '@/lib/lenis'
import { ROUTES } from '@/constants/routes'
import { postMeta } from '@/constants/pageMeta'
import { useDocumentMeta } from '@/hooks/useDocumentMeta'
import { useActiveSection } from '@/hooks/useActiveSection'
import { POSTS, formatDate, getPost, getProject, projectUrl, kicker, postUrl, readingTime, relatedPosts, seriesItems, topicUrl } from '@/lib/posts'

/** Thin orange bar under the navbar that fills as the article is read. */
function ReadingProgress({ targetRef }: { targetRef: RefObject<HTMLElement | null> }) {
  const barRef = useRef<HTMLDivElement>(null)
  useEffect(() => {
    let frame = 0
    const update = () => {
      frame = 0
      const el = targetRef.current
      const bar = barRef.current
      if (!el || !bar) return
      const rect = el.getBoundingClientRect()
      const total = rect.height - window.innerHeight * 0.6
      bar.style.transform = `scaleX(${total > 0 ? Math.min(1, Math.max(0, -rect.top / total)) : 1})`
    }
    const onScroll = () => { if (!frame) frame = requestAnimationFrame(update) }
    update()
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onScroll)
    return () => {
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onScroll)
      cancelAnimationFrame(frame)
    }
  }, [targetRef])
  return (
    <div className="pointer-events-none fixed inset-x-0 top-16 z-40 h-0.5 bg-border/60" aria-hidden="true">
      <div ref={barRef} className="h-full origin-left bg-accent" style={{ transform: 'scaleX(0)' }} />
    </div>
  )
}

export function PostPage() {
  const { id } = useParams<{ id: string }>()
  const post = getPost(id)
  const sectionRef = useRef<HTMLElement>(null)
  const articleRef = useRef<HTMLElement>(null)
  const meta = post ? postMeta(post) : undefined
  useDocumentMeta(meta?.title ?? 'Post not found', meta?.description)

  // Table of contents from the rendered h2 headings (ids come from rehype-slug).
  const [toc, setToc] = useState<{ id: string; title: string }[]>([])
  useEffect(() => {
    const hs = [...(articleRef.current?.querySelectorAll('h2[id]') ?? [])] as HTMLElement[]
    setToc(hs.map((h) => ({ id: h.id, title: h.textContent ?? '' })))
  }, [id])
  const ids = useMemo(() => toc.map((t) => t.id), [toc])
  const activeId = useActiveSection(ids)

  if (!post) return <Navigate to={ROUTES.home} replace />

  const series = seriesItems(post.series)
  const i = series.findIndex((p) => p.id === post.id)
  const prev = i > 0 ? series[i - 1] : undefined
  const next = i >= 0 ? series[i + 1] : undefined
  const story = POSTS.find((p) => p.kind === 'story' && p.project === post.project)
  const related = relatedPosts(post, 3)
  const project = getProject(post.project)
  const backTo = project ? projectUrl(project) : post.kind === 'paper' ? ROUTES.papers : ROUTES.articles
  const backLabel = project ? project.title : post.kind === 'paper' ? 'All papers' : 'All articles'
  const showToc = toc.length >= 3

  const jump = (target: string) => {
    const el = document.getElementById(target)
    if (el) scrollToElement(el, -110)
  }

  return (
    <>
      <ReadingProgress targetRef={sectionRef} />

      <section className="border-b border-border">
        <Container className="py-12 md:py-16">
          <Link to={backTo} className="mb-10 inline-flex items-center gap-2 text-sm text-text-muted transition hover:text-text-primary">
            <ArrowLeft className="size-4" /> {backLabel}
          </Link>
          <p className="section-kicker">{kicker(post)}</p>
          <h1 className="mb-6 max-w-4xl text-4xl font-semibold leading-[1.06] tracking-[-0.045em] text-text-primary text-balance sm:text-6xl">{post.title}</h1>
          <p className="mb-8 max-w-[62ch] text-lg leading-relaxed text-text-secondary sm:text-xl">{post.description}</p>
          <p className="flex flex-wrap items-center gap-x-3 gap-y-1 font-mono text-xs text-text-muted">
            <span>Anurag Bheemani</span>
            <span aria-hidden="true">·</span>
            <span>{formatDate(post.date)}</span>
            <span aria-hidden="true">·</span>
            <span>{readingTime(post)} read</span>
            {showToc && (<><span aria-hidden="true">·</span><span>{toc.length} sections</span></>)}
          </p>
          <ul className="mt-6 flex flex-wrap gap-2">
            {post.tags.map((t) => (
              <li key={t}>
                <Link to={topicUrl(t)} className="inline-flex border border-border px-2 py-0.5 font-mono text-[11px] text-text-secondary transition-colors hover:border-accent hover:text-accent">{t}</Link>
              </li>
            ))}
          </ul>
        </Container>
      </section>

      <Container className="pt-10">
        <figure>
          <Thumb src={post.cover} alt={post.coverAlt} eager className={post.kind === 'story' ? 'aspect-[21/9]' : 'aspect-[16/9]'} />
          <figcaption className="mt-2 max-w-[90ch] text-xs leading-relaxed text-text-muted">{post.coverAlt}</figcaption>
        </figure>

        {post.kind === 'paper' && (
          <div className="mt-8 flex flex-col gap-5 border border-border bg-surface p-6 sm:flex-row sm:items-center sm:justify-between sm:p-8">
            <div>
              <p className="mb-1 font-mono text-[11px] uppercase tracking-[0.14em] text-text-muted">Status</p>
              <p className="text-sm text-text-secondary">{post.status}</p>
            </div>
            <div className="flex flex-wrap gap-3">
              {post.pdf && (
                <a href={post.pdf} className="inline-flex h-11 items-center gap-2 bg-accent px-5 text-sm font-medium text-background transition-colors hover:bg-accent-hover">
                  <Download className="size-4" /> Download PDF
                </a>
              )}
              {post.html && (
                <a href={post.html} className="inline-flex h-11 items-center gap-2 border border-border px-5 text-sm font-medium text-text-primary transition-colors hover:border-accent hover:text-accent">
                  Read the full paper <ArrowUpRight className="size-4" />
                </a>
              )}
            </div>
          </div>
        )}
      </Container>

      <section ref={sectionRef} className="py-14 md:py-20">
        <Container className={cn('grid gap-12', showToc && 'lg:grid-cols-[13rem_1fr] lg:gap-20')}>
          {showToc && (
            <nav className="hidden lg:block" aria-label="On this page">
              <div className="sticky top-28 max-h-[calc(100vh-8rem)] overflow-y-auto pb-6">
                <p className="mb-4 font-mono text-[11px] uppercase tracking-[0.14em] text-text-muted">On this page</p>
                <ol className="space-y-1 border-l border-border">
                  {toc.map((t) => (
                    <li key={t.id}>
                      <button
                        type="button"
                        onClick={() => jump(t.id)}
                        className={cn('-ml-px block border-l py-1.5 pl-4 text-left text-sm leading-snug transition-colors', activeId === t.id ? 'border-accent text-text-primary' : 'border-transparent text-text-muted hover:text-text-secondary')}
                      >
                        {t.title}
                      </button>
                    </li>
                  ))}
                </ol>
              </div>
            </nav>
          )}

          <div className="min-w-0">
            {showToc && (
              <details className="mb-10 border border-border bg-surface lg:hidden">
                <summary className="cursor-pointer px-5 py-3 font-mono text-xs uppercase tracking-[0.14em] text-text-secondary">On this page ({toc.length})</summary>
                <ol className="border-t border-border px-5 py-3">
                  {toc.map((t) => (
                    <li key={t.id}><button type="button" onClick={() => jump(t.id)} className="block py-1.5 text-left text-sm text-text-muted hover:text-text-primary">{t.title}</button></li>
                  ))}
                </ol>
              </details>
            )}

            <article ref={articleRef} className="prose">
              <Markdown source={post.body} />
            </article>

            {(prev || next) && (
              <nav aria-label="Series" className="mt-14 grid max-w-[70ch] gap-px border border-border bg-border sm:grid-cols-2">
                {prev ? (
                  <Link to={postUrl(prev)} className="group bg-background p-5 transition-colors hover:bg-surface">
                    <span className="font-mono text-xs text-text-muted">← Part {prev.seriesOrder}</span>
                    <span className="mt-1 block text-sm font-medium text-text-primary group-hover:text-accent">{prev.title}</span>
                  </Link>
                ) : <span className="hidden bg-background sm:block" />}
                {next ? (
                  <Link to={postUrl(next)} className="group bg-background p-5 text-right transition-colors hover:bg-surface">
                    <span className="font-mono text-xs text-text-muted">Part {next.seriesOrder} →</span>
                    <span className="mt-1 block text-sm font-medium text-text-primary group-hover:text-accent">{next.title}</span>
                  </Link>
                ) : <span className="hidden bg-background sm:block" />}
              </nav>
            )}

            {post.kind !== 'story' && story && (
              <Link to={postUrl(story)} className="group mt-6 block max-w-[70ch] border border-border p-6 transition-colors hover:border-accent sm:p-8">
                <p className="mb-3 font-mono text-[11px] uppercase tracking-[0.14em] text-text-muted">Part of the whole story</p>
                <p className="mb-2 flex items-center gap-2 text-xl font-medium tracking-tight text-text-primary group-hover:text-accent">
                  {story.title} <ArrowUpRight className="size-4 text-text-muted group-hover:text-accent" />
                </p>
                <p className="line-clamp-3 leading-relaxed text-text-secondary">{story.description}</p>
              </Link>
            )}
          </div>
        </Container>
      </section>

      {next && (
        <section className="border-t border-border">
          <Container>
            <Link to={postUrl(next)} className="group flex flex-col gap-4 py-14 md:flex-row md:items-end md:justify-between md:py-20">
              <div>
                <p className="mb-3 font-mono text-[11px] uppercase tracking-[0.14em] text-text-muted">Next · Part {next.seriesOrder}</p>
                <p className="max-w-3xl text-3xl font-medium leading-tight tracking-tight text-text-primary transition-colors group-hover:text-accent sm:text-5xl">{next.title}</p>
              </div>
              <span className="inline-flex shrink-0 items-center gap-2 text-sm text-accent">
                {readingTime(next)} read <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" />
              </span>
            </Link>
          </Container>
        </section>
      )}

      {related.length > 0 && (
        <section className="border-t border-border">
          <Container className="py-14 md:py-20">
            <p className="section-kicker">Keep reading</p>
            <h2 className="mb-8 border-b border-border pb-4 text-2xl font-medium tracking-tight text-text-primary sm:text-3xl">Related</h2>
            <CardGrid posts={related} />
          </Container>
        </section>
      )}
    </>
  )
}
