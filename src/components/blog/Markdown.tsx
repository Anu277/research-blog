import ReactMarkdown, { type Components } from 'react-markdown'
import remarkGfm from 'remark-gfm'
import remarkMath from 'remark-math'
import rehypeRaw from 'rehype-raw'
import rehypeSlug from 'rehype-slug'
import rehypeKatex from 'rehype-katex'
import { Link } from 'react-router-dom'

/** Wrap every table so wide tables scroll inside their own box on phones. */
function rehypeWrapTables() {
  type Node = { type: string; tagName?: string; children?: Node[]; properties?: Record<string, unknown> }
  return (tree: Node) => {
    const visit = (node: Node) => {
      if (!node.children) return
      node.children = node.children.map((child) => {
        if (child.type === 'element' && child.tagName === 'table') {
          return { type: 'element', tagName: 'div', properties: { className: ['table-wrap'] }, children: [child] }
        }
        visit(child)
        return child
      })
    }
    visit(tree)
  }
}

const isInternalPage = (href = '') => href.startsWith('/') && !href.startsWith('/papers/') && !href.startsWith('//') && !/\.[a-z0-9]+$/i.test(href)

const components: Components = {
  a: ({ href = '', children, ...rest }) =>
    isInternalPage(href) ? (
      <Link to={href.replace(/\/$/, '') || '/'}>{children}</Link>
    ) : (
      <a href={href} {...(href.startsWith('http') ? { target: '_blank', rel: 'noreferrer' } : {})} {...rest}>{children}</a>
    ),
  img: ({ src, alt, ...rest }) => <img src={src} alt={alt ?? ''} loading="lazy" decoding="async" {...rest} />,
}

export function Markdown({ source }: { source: string }) {
  return (
    <ReactMarkdown
      remarkPlugins={[remarkGfm, remarkMath]}
      rehypePlugins={[rehypeRaw, rehypeSlug, [rehypeKatex, { strict: false, output: 'html' }], rehypeWrapTables]}
      components={components}
    >
      {source}
    </ReactMarkdown>
  )
}
