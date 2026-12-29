import { Link, Navigate, useParams } from 'react-router-dom'
import { ArrowLeft } from 'lucide-react'
import { Container } from '@/components/layout/Container'
import { CardGrid, FeaturedPost, ProjectCard } from '@/components/blog/Cards'
import { PostRow, Thumb } from '@/components/blog/PostRow'
import { ROUTES } from '@/constants/routes'
import { PAGE_META, projectMeta } from '@/constants/pageMeta'
import { useDocumentMeta } from '@/hooks/useDocumentMeta'
import { PROJECTS, getProject, projectPosts, readingMinutes } from '@/lib/posts'

export function ResearchIndex() {
  useDocumentMeta(PAGE_META.research.title, PAGE_META.research.description)
  return (
    <>
      <section className="border-b border-border">
        <Container className="py-16 md:py-24">
          <p className="section-kicker">Research</p>
          <h1 className="mb-7 max-w-4xl text-4xl font-semibold leading-[1.05] tracking-[-0.045em] text-text-primary text-balance sm:text-6xl">One question at a time, followed all the way.</h1>
          <p className="max-w-[62ch] text-lg leading-relaxed text-text-secondary">{PAGE_META.research.description}</p>
        </Container>
      </section>
      <section className="py-14 md:py-20">
        <Container className="grid gap-8">
          {PROJECTS.map((p) => <ProjectCard key={p.id} project={p} />)}
        </Container>
      </section>
    </>
  )
}

export function ResearchProjectPage() {
  const { project: id } = useParams<{ project: string }>()
  const project = getProject(id)
  const meta = project ? projectMeta(project) : undefined
  useDocumentMeta(meta?.title ?? 'Research not found', meta?.description)
  if (!project) return <Navigate to={ROUTES.research} replace />

  const posts = projectPosts(project.id)
  const story = posts.find((p) => p.kind === 'story')
  const parts = posts.filter((p) => p.series).sort((a, b) => (a.seriesOrder ?? 0) - (b.seriesOrder ?? 0))
  const papers = posts.filter((p) => p.kind === 'paper')
  const others = posts.filter((p) => p !== story && !parts.includes(p) && !papers.includes(p))
  const minutes = posts.reduce((s, p) => s + readingMinutes(p), 0)

  return (
    <>
      <section className="border-b border-border">
        <Container className="grid gap-10 py-12 md:py-16 lg:grid-cols-[minmax(0,1.2fr)_minmax(0,1fr)] lg:items-center">
          <div>
            <Link to={ROUTES.research} className="mb-10 inline-flex items-center gap-2 text-sm text-text-muted transition hover:text-text-primary">
              <ArrowLeft className="size-4" /> All research
            </Link>
            <p className="section-kicker">Research · since {project.started}</p>
            <h1 className="mb-3 text-4xl font-semibold leading-[1.05] tracking-[-0.045em] text-text-primary sm:text-6xl">{project.title}</h1>
            <p className="mb-6 text-xl text-text-secondary">{project.tagline}</p>
            <p className="max-w-[62ch] leading-relaxed text-text-secondary">{project.description}</p>
            <p className="mt-6 font-mono text-xs text-text-muted">{posts.length} posts · about {minutes} minutes of reading · {project.status}</p>
          </div>
          <Thumb src={project.cover} className="aspect-[16/10]" />
        </Container>
      </section>

      <Container className="space-y-20 py-14 md:py-20">
        {story && (
          <div>
            <h2 className="mb-8 border-b border-border pb-4 text-2xl font-medium tracking-tight text-text-primary sm:text-3xl">Start with the whole story</h2>
            <FeaturedPost post={story} />
          </div>
        )}
        {parts.length > 0 && (
          <div>
            <h2 className="mb-1 text-2xl font-medium tracking-tight text-text-primary sm:text-3xl">The parts, in order</h2>
            <p className="mb-6 text-text-secondary">{parts.length} shorter articles. Each one goes deeper into one step.</p>
            <ul className="border-t border-border">{parts.map((p) => <PostRow key={p.id} post={p} index={p.seriesOrder} label={p.tags.slice(0, 2).join(' · ')} />)}</ul>
          </div>
        )}
        {papers.length > 0 && (
          <div>
            <h2 className="mb-8 border-b border-border pb-4 text-2xl font-medium tracking-tight text-text-primary sm:text-3xl">Papers</h2>
            <CardGrid posts={papers} />
          </div>
        )}
        {others.length > 0 && (
          <div>
            <h2 className="mb-8 border-b border-border pb-4 text-2xl font-medium tracking-tight text-text-primary sm:text-3xl">More from this project</h2>
            <CardGrid posts={others} />
          </div>
        )}
      </Container>
    </>
  )
}
