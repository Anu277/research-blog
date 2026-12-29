export const ROUTES = {
  home: '/',
  research: '/research',
  project: (id: string) => `/research/${id}`,
  stories: '/stories',
  articles: '/articles',
  papers: '/papers',
  topics: '/topics',
  about: '/about',
  post: (id: string) => `/posts/${id}`,
} as const
