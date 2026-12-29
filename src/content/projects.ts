/**
 * Research projects. Each one groups its posts (front matter `project: <id>`).
 * To start a new research project: add an entry here, then write posts with `project: <id>`.
 */
export interface ResearchProject {
  id: string
  title: string
  /** One line under the title. */
  tagline: string
  description: string
  cover: string
  status: string
  started: string
}

export const PROJECTS: ResearchProject[] = [
  {
    id: 'pi-chaos',
    title: 'The pi project',
    tagline: 'Pi, chaos and the Mandelbrot set',
    description:
      'I went looking for a hidden pattern in the digits of pi. Every test said there was none. On the way I found exact rules for how pi hides inside chaos: a formula checked to over 100 digits on 14 different maps, and a draft paper.',
    cover: '/images/mandelbrot_zoom_1000x.jpg',
    status: 'Draft paper, not yet peer reviewed',
    started: 'December 2026',
  },
]
