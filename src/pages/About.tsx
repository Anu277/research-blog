import { Link } from 'react-router-dom'
import { Container } from '@/components/layout/Container'
import { PAGE_META } from '@/constants/pageMeta'
import { useDocumentMeta } from '@/hooks/useDocumentMeta'
import { POSTS, postUrl } from '@/lib/posts'

export function About() {
  useDocumentMeta(PAGE_META.about.title, PAGE_META.about.description)
  const story = POSTS.find((p) => p.kind === 'story')
  return (
    <>
      <section className="border-b border-border">
        <Container className="py-16 md:py-24">
          <p className="section-kicker">About</p>
          <h1 className="mb-7 max-w-4xl text-4xl font-semibold leading-[1.05] tracking-[-0.045em] text-text-primary sm:text-6xl">Learning mathematics by experiment.</h1>
          <p className="max-w-[62ch] text-lg leading-relaxed text-text-secondary">I'm Anurag Bheemani, an independent researcher. This blog is where I write up my experiments with pi, chaos and the Mandelbrot set.</p>
        </Container>
      </section>
      <section className="py-14 md:py-20">
        <Container>
          <div className="prose">
            <p>I'm not a professional mathematician. I learn by trying things on my own laptop, checking them hard, and writing down what happened, including the parts that went wrong.</p>
            <h2>How I work</h2>
            <ul>
              <li>I search what is already known before I start.</li>
              <li>I write the plan and the pass mark down <em>before</em> I look at results.</li>
              <li>Every test gets a control: random data, and a fake pattern planted on purpose.</li>
              <li>Anything interesting has to survive on fresh data it has never seen.</li>
              <li>Every claim gets a label: <span className="lbl lbl-pub">published</span> (in a journal or book), <span className="lbl lbl-pre">preprint</span> (online, not peer reviewed) or <span className="lbl lbl-own">ours</span> (my own unchecked work).</li>
            </ul>
            <h2>Working with AI</h2>
            <p>The code, the computations and much of the drafting were done with Claude, an AI system made by Anthropic, under my direction. I chose the questions and the ideas, set the rules, read the results, and decided what to keep and what to say. I say this openly because it matters for how you should read the work: it is fast and checked, but not yet reviewed by an outside expert.</p>
            <h2>Elsewhere</h2>
            <p>My main site is <a href="https://anurawg.in">anurawg.in</a>. If you want one place to start here, read {story ? <Link to={postUrl(story)}>the whole story</Link> : 'the whole story'}.</p>
          </div>
        </Container>
      </section>
    </>
  )
}
