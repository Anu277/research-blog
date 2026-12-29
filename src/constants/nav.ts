import { ROUTES } from '@/constants/routes'
import type { NavLink } from '@/types/nav'

export const NAV_LINKS: NavLink[] = [
  { label: 'Research', href: ROUTES.research },
  { label: 'Articles', href: ROUTES.articles },
  { label: 'Papers', href: ROUTES.papers },
  { label: 'Topics', href: ROUTES.topics },
  { label: 'About', href: ROUTES.about },
]
