import { Link } from 'react-router-dom'
import { ArrowUpRight } from 'lucide-react'
import { cn } from '@/lib/cn'
import { type Post, formatDate, kicker, postUrl, readingTime } from '@/lib/posts'

/** White charts get a light panel so they don't glare on the dark page; photos fill their box. */
export const isPhoto = (src: string) => /\.(jpe?g|webp)$/i.test(src) || /(random_forest|cusp_digits|claims|pi_grid)\.png$/.test(src)

export function Thumb({ src, alt = '', className, eager = false }: { src: string; alt?: string; className?: string; eager?: boolean }) {
  return (
    <div className={cn('relative overflow-hidden border border-border', isPhoto(src) ? 'bg-surface' : 'bg-[#ececec]', className)}>
      <img src={src} alt={alt} loading={eager ? 'eager' : 'lazy'} fetchPriority={eager ? 'high' : undefined} decoding="async" className={cn('h-full w-full', isPhoto(src) ? 'object-cover' : 'object-contain p-[6%]')} />
    </div>
  )
}

/** A post in a list: the same row as the portfolio's Experiments page, plus a thumbnail. */
export function PostRow({ post, index, label }: { post: Post; index?: number; label?: string }) {
  return (
    <li>
      <Link
        to={postUrl(post)}
        className={cn(
          'group relative grid gap-4 border-b border-border py-8 transition-colors sm:gap-6',
          index !== undefined ? 'sm:grid-cols-[3rem_1fr_11rem]' : 'sm:grid-cols-[1fr_11rem]',
          'hover:bg-surface sm:px-6',
        )}
      >
        {index !== undefined && <span className="font-mono text-xs text-text-muted sm:pt-2">{String(index).padStart(2, '0')}</span>}
        <div className="min-w-0">
          <p className="mb-3 font-mono text-[11px] uppercase tracking-[0.14em] text-accent">{label ?? kicker(post)}</p>
          <h3 className={cn('mb-3 font-medium tracking-tight text-text-primary transition-colors group-hover:text-accent', 'text-xl sm:text-2xl')}>
            {post.title}
          </h3>
          <p className="line-clamp-3 max-w-[68ch] leading-relaxed text-text-secondary">{post.description}</p>
          <p className="mt-4 flex items-center gap-2 font-mono text-xs text-text-muted">
            {formatDate(post.date)} · {readingTime(post)} read
            <ArrowUpRight className="size-4 transition group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-accent" />
          </p>
        </div>
        <Thumb src={post.cover} className="hidden aspect-[4/3] self-start sm:block" />
      </Link>
    </li>
  )
}
