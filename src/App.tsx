import { lazy } from 'react'
import { Navigate, Route, Routes } from 'react-router-dom'
import { Layout } from '@/components/layout/Layout'
import { Home } from '@/pages/Home'

// Home ships in the main bundle; every other page loads its own code only when visited.
const PostPage = lazy(() => import('@/pages/PostPage').then((m) => ({ default: m.PostPage })))
const PostList = lazy(() => import('@/pages/PostList').then((m) => ({ default: m.PostList })))
const Topics = lazy(() => import('@/pages/Topics').then((m) => ({ default: m.Topics })))
const Topic = lazy(() => import('@/pages/Topics').then((m) => ({ default: m.Topic })))
const ResearchIndex = lazy(() => import('@/pages/Research').then((m) => ({ default: m.ResearchIndex })))
const ResearchProjectPage = lazy(() => import('@/pages/Research').then((m) => ({ default: m.ResearchProjectPage })))
const About = lazy(() => import('@/pages/About').then((m) => ({ default: m.About })))
const NotFound = lazy(() => import('@/pages/NotFound').then((m) => ({ default: m.NotFound })))

function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route index element={<Home />} />
        <Route path="research" element={<ResearchIndex />} />
        <Route path="research/:project" element={<ResearchProjectPage />} />
        <Route path="stories" element={<PostList kind="story" />} />
        <Route path="articles" element={<PostList kind="article" />} />
        <Route path="papers" element={<PostList kind="paper" />} />
        <Route path="posts/:id" element={<PostPage />} />
        <Route path="topics" element={<Topics />} />
        <Route path="topics/:tag" element={<Topic />} />
        <Route path="tags" element={<Navigate to="/topics" replace />} />
        <Route path="about" element={<About />} />
        <Route path="*" element={<NotFound />} />
      </Route>
    </Routes>
  )
}

export default App
