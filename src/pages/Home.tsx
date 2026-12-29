import { Link } from 'react-router-dom'
import { ArrowRight } from 'lucide-react'
import { Container } from '@/components/layout/Container'
import { Reveal } from '@/components/animations/Reveal'
import { CardGrid, FeaturedPost, ProjectCard } from '@/components/blog/Cards'
import { ROUTES } from '@/constants/routes'
import { PAGE_META } from '@/constants/pageMeta'
import { useDocumentMeta } from '@/hooks/useDocumentMeta'
import { POSTS, PROJECTS, allTags, featuredPost, topicUrl } from '@/lib/posts'

function SectionHead({ title, to, label }: { title: string; to?: string; label?: string }) {
  return (
    <div className="mb-8 flex items-end justify-between gap-4 border-b border-border pb-4">
      <h2 className="text-2xl font-medium tracking-tight text-text-primary sm:text-3xl">{title}</h2>
      {to && <Link to={to} className="inline-flex shrink-0 items-center gap-2 text-sm text-accent hover:text-accent-hover">{label} <ArrowRight className="size-4" /></Link>}
    </div>
  )
}

export function Home() {
  useDocumentMeta(PAGE_META.home.title, PAGE_META.home.description)
  const featured = featuredPost()
  const latest = POSTS.filter((p) => p !== featured && p.kind !== 'paper').slice(0, 6)
  const papers = POSTS.filter((p) => p.kind === 'paper').slice(0, 3)

  return (
    <>
      <section className="relative overflow-hidden">
        <div className="hero-glow" aria-hidden="true" />
        <Container className="relative pt-14 pb-10 md:pt-20">
          <p className="section-kicker">Research notes</p>
          <p className="max-w-[60ch] text-lg leading-relaxed text-text-secondary">
            Independent research by Anurag Bheemani. Each project is written up as it happens: the long story, the experiments one by one, the dead ends, and a paper when there is one.
          </p>
        </Container>
      </section>

      <Container className="space-y-24 pb-8">
        {featured && <Reveal><FeaturedPost post={featured} /></Reveal>}

        <Reveal>
          <SectionHead title="Latest" to={ROUTES.articles} label="All articles" />
          <CardGrid posts={latest} />
        </Reveal>

        <Reveal>
          <SectionHead title="Research projects" to={ROUTES.research} label="All research" />
          <div className="grid gap-8">
            {PROJECTS.map((p) => <ProjectCard key={p.id} project={p} />)}
          </div>
        </Reveal>

        {papers.length > 0 && (
          <Reveal>
            <SectionHead title="Papers" to={ROUTES.papers} label="All papers" />
            <CardGrid posts={papers} />
          </Reveal>
        )}

        <Reveal>
          <SectionHead title="Topics" />
          <ul className="flex flex-wrap gap-2">
            {allTags().map(([t, n]) => (
              <li key={t}>
                <Link to={topicUrl(t)} className="inline-flex items-center gap-2 border border-border px-3 py-1.5 font-mono text-xs text-text-secondary transition-colors hover:border-accent hover:text-accent">
                  {t} <span className="text-text-muted">{n}</span>
                </Link>
              </li>
            ))}
          </ul>
        </Reveal>
      </Container>
    </>
  )
}
