import { Link } from 'react-router-dom'
import { ArrowRight } from 'lucide-react'
import { Thumb } from '@/components/blog/PostRow'
import { type Post, type ResearchProject, formatDate, getProject, kicker, postUrl, projectPosts, projectUrl, readingTime } from '@/lib/posts'

/** Blog card: image on top, then label, title, two lines of summary and the date. */
export function PostCard({ post }: { post: Post }) {
  return (
    <article className="group relative flex flex-col">
      <Thumb src={post.cover} className="aspect-[16/10] transition-colors group-hover:border-text-muted" />
      <p className="mt-5 font-mono text-[11px] uppercase tracking-[0.14em] text-accent">{kicker(post)}</p>
      <h3 className="mt-2 text-xl font-medium leading-snug tracking-tight text-text-primary transition-colors group-hover:text-accent">
        <Link to={postUrl(post)} className="after:absolute after:inset-0">{post.title}</Link>
      </h3>
      <p className="mt-2 line-clamp-2 leading-relaxed text-text-secondary">{post.description}</p>
      <p className="mt-4 font-mono text-xs text-text-muted">{formatDate(post.date)} · {readingTime(post)} read</p>
    </article>
  )
}

export function CardGrid({ posts }: { posts: Post[] }) {
  return (
    <div className="grid gap-x-8 gap-y-14 sm:grid-cols-2 lg:grid-cols-3">
      {posts.map((p) => <PostCard key={p.id} post={p} />)}
    </div>
  )
}

/** The top story: large image beside the headline, like a news front page. */
export function FeaturedPost({ post }: { post: Post }) {
  const project = getProject(post.project)
  return (
    <article className="group relative grid gap-8 lg:grid-cols-[minmax(0,1.45fr)_minmax(0,1fr)] lg:items-center lg:gap-12">
      <Thumb src={post.cover} alt={post.coverAlt} eager className="aspect-[16/10] transition-colors group-hover:border-text-muted" />
      <div>
        <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-accent">Featured{project ? ` · ${project.title}` : ''}</p>
        <h2 className="mt-4 text-3xl font-semibold leading-[1.08] tracking-[-0.035em] text-text-primary text-balance transition-colors group-hover:text-accent sm:text-[2.6rem]">
          <Link to={postUrl(post)} className="after:absolute after:inset-0">{post.title}</Link>
        </h2>
        <p className="mt-5 text-lg leading-relaxed text-text-secondary">{post.description}</p>
        <p className="mt-6 flex items-center gap-3 font-mono text-xs text-text-muted">
          <span>{formatDate(post.date)}</span><span aria-hidden="true">·</span><span>{readingTime(post)} read</span>
          <ArrowRight className="size-4 text-accent transition-transform group-hover:translate-x-1" />
        </p>
      </div>
    </article>
  )
}

/** A research project: cover, title, tagline, and what it contains. */
export function ProjectCard({ project }: { project: ResearchProject }) {
  const posts = projectPosts(project.id)
  const parts = posts.filter((p) => p.series).length
  const papers = posts.filter((p) => p.kind === 'paper').length
  const stories = posts.filter((p) => p.kind === 'story').length
  const bits = [stories && `${stories} story`, parts && `${parts} parts`, papers && `${papers} paper${papers > 1 ? 's' : ''}`].filter(Boolean)
  return (
    <article className="group relative grid border border-border transition-colors hover:border-text-muted sm:grid-cols-[minmax(0,1fr)_minmax(0,1.2fr)]">
      <Thumb src={project.cover} className="aspect-[16/10] border-0 sm:aspect-auto sm:h-full" />
      <div className="flex flex-col p-6 sm:p-8">
        <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-accent">Research · since {project.started}</p>
        <h3 className="mt-3 text-2xl font-medium tracking-tight text-text-primary transition-colors group-hover:text-accent sm:text-3xl">
          <Link to={projectUrl(project)} className="after:absolute after:inset-0">{project.title}</Link>
        </h3>
        <p className="mt-1 text-text-secondary">{project.tagline}</p>
        <p className="mt-4 line-clamp-3 text-sm leading-relaxed text-text-muted">{project.description}</p>
        <p className="mt-auto pt-6 font-mono text-xs text-text-muted">{bits.join(' · ')} · {project.status}</p>
      </div>
    </article>
  )
}
