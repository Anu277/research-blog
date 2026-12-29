import { renderToString } from 'react-dom/server'
import { MemoryRouter } from 'react-router-dom'
import { Markdown } from '@/components/blog/Markdown'

/** Full article HTML for the search-engine copy of each post page (no JavaScript needed). */
export const renderMarkdown = (source: string) =>
  renderToString(<MemoryRouter><Markdown source={source} /></MemoryRouter>)
