---
title: "What \"no pattern\" really means"
description: "Every test said pi's digits look random. But a number can be proven random-looking and still be built from a simple rule. What my tests do and don't show, how I try not to fool myself, how I work with AI, and what comes next."
date: 2026-12-29T15:00:00Z
project: pi-chaos
kind: article
tags: [method, pi, statistics]
cover: /images/tests_by_source.png
coverAlt: "56 position tests per source: pi, e, the square root of 2, phi, random and shuffled digits all stay low; only the planted pattern shoots up."
series: "The pi project"
seriesOrder: 9
related: [hunting-for-a-pattern-in-pi, checking-published-claims-about-pi, how-a-mandelbrot-picture-turned-into-a-law-of-chaos]
---

My digit hunt ended with the same answer every time: **no pattern found.** This article is about what that sentence means, and what it doesn't. It is also about the habits I built along the way.

## A number that is random and not random

At the [chaos door](/posts/hunting-for-a-pattern-in-pi/#6-the-chaos-door), we used some proven-normal numbers as controls. Normal means every digit and every block of digits appears equally often, forever. These numbers are *proven* to pass every fair frequency test. Two of them surprised me.

**Champernowne's number** is 0.123456789101112..., just the counting numbers written in a row. It is proven normal in base 10, and it obviously has a rule. (In our base-16 tests it was flagged many times and was very easy to compress, so it doesn't look random there at all.)

**The Stoneham number** is more interesting. It is also proven normal. But from step 3.6 million on, its digits in base 16 **repeat exactly every 4,782,969 places** ($3^{14}$). We checked 1.6 million digits and 100% matched; pi gives 6.2%, which is the luck value 1/16. Our 17 tests could not see a repeat that long. They only saw a side effect: Stoneham was *too* even, more evenly spread than luck allows. This kind of structure was already described in the published literature, so it is expected, not new.

<div class="lesson">
<span class="callout-title">The lesson</span>

A number can be proven normal, pass every fair frequency test forever, and **still be built from a simple rule**. So "no test finds a pattern" does not mean "no design". If pi has a design, every kind of test we know is blind to it.

</div>

Even simpler: pi itself is printed by a short computer program. In the strictest sense, it is not random at all. Its digits can still be perfectly evenly mixed.

## What my tests actually ruled out

"No pattern" is always "no pattern of *this* kind, of *this* strength, in *this* much data". Here are the limits, as honestly as I can state them:

- **Far-apart positions:** a planted link in 0.1% of digits was found with p = 10⁻³⁷. A link about 6 times weaker would still have been flagged. Anything weaker could hide.
- **Test suites:** a coin with 50.05% ones failed loudly. A coin with 50.01% ones was only hinted at. With 200 million digits, a flaw that small in pi would be missed.
- **The chaos door:** a planted pattern was caught, but only by the test that matched its shape. A pattern with a different shape could slip past.
- **Data size:** 200 million digits sounds like a lot. Records today are in the hundreds of trillions. Some test suites normally run on terabytes.

And one fact from history: simple fractions like 1/p with a huge prime p also pass the well-known Diehard tests (Marsaglia, 2005) <span class="lbl lbl-pub">published</span>. Passing tells you little about *why* something looks random.

<figure class="chart">
  <a href="/images/pairs_2n.png"><img src="/images/pairs_2n.png" alt="Two heat maps of digit n against digit 2n: pi shows noise, the planted pattern shows a diagonal" loading="lazy" /></a>
  <figcaption><b>What "can see" looks like.</b> Pi (left) against pi with a planted 0.1% link between digit n and digit 2n (right). Every test needs a picture like the right one, or it proves nothing.</figcaption>
</figure>

## How I try not to fool myself

These rules weren't in a textbook for me. Each one came from a specific moment.

**1. Write the plan first, and don't change it.** Before the $a_1$ hunt, the 14 maps, the stress tests and the Feigenbaum work, the predictions and pass marks were written down and left unchanged. That is the only reason I can say one prediction *failed*. Without a written plan, I would have quietly "fixed" it.

**2. Always run controls.** Random data shows what "nothing" looks like. A planted pattern shows the test can see something. Wrong formulas show what "matching by accident" looks like (2 to 10 digits, against 109–150 for the law).

**3. Use fresh data.** My digit rule looked rare (z = −2.68) and vanished at the next three starting positions. Width 713 looked strong (z = 4.42) and vanished on the next million digits. Shuffled pi raised a false alarm (p = 0.00078) that only the second stage caught. One stage is never enough.

**4. Ask about everything, not just the strangest thing.** De Morgan found "missing sevens" in pi in 1872 after looking at all ten digits and picking the oddest. Venn fixed the logic in 1888 by asking about all ten together. If you run 56 tests, the best one will look good by luck.

**5. Label every claim.** <span class="lbl lbl-pub">published</span>, <span class="lbl lbl-pre">preprint</span>, or <span class="lbl lbl-own">ours</span>. It keeps me honest, and it tells readers how much to trust each sentence.

**6. Expect to rediscover.** My [regression idea](/posts/my-random-forest-idea-was-600-years-old/) was Madhava's, from around 1400. My [a₁ equation](/posts/206-digits-of-pi-from-the-mandelbrot-set/) was Lavaurs' theorem from 1989. That isn't failure. It shows the method works, and it shows where the real frontier is.

**7. Check other people's work the same way as your own.** When I [checked two published claims](/posts/checking-published-claims-about-pi/), I used exactly the same idea: give the test data where the answer is known.

## Working with AI

I did this project with Claude, an AI system made by Anthropic. I want to be clear about who did what.

- **Claude** wrote most of the code, ran the computations, searched the literature and drafted the write-ups.
- **I** chose the questions and several of the ideas (the colour grid, my digit rule, the random forest, the pi fractal), set the rules above, read the results, pushed back when something looked too good, and decided what to keep and what to claim.

AI made this fast. The whole journey, from the first picture to the second version of the paper, took about three days. But speed is a risk. Mistakes happened along the way:

- a data file written in a broken format (rewritten, values unchanged),
- a rule for choosing the curve size that over-claimed on pure noise (changed, everything rerun),
- two jobs running at once that wrote into the same output folder (results set aside and rerun),
- strong wording like "nobody has done this" that had to become "we did not find it written down".

They were caught because of the rules: written plans, controls, fresh data and independent spot checks with brand-new code. The paper has a declaration that says how AI was used. I think being open about that matters more than looking clever.

## What's next

- **Ask an expert.** Show the paper to one researcher in complex dynamics, and ask one question: is this formula already known? The most likely answer is "yes, it follows from known theory". That would still be useful.
- **arXiv.** Post the paper on arXiv, the open server for research papers. First-time authors usually need an endorsement from someone in the field, so that comes after expert feedback.
- **Learn the mathematics.** Taylor series, Fatou coordinates, Feigenbaum's renormalisation. I want to be able to explain the law myself.
- **Test the untested fix** from the stress tests on a new map.
- **Keep the digit hunt alive.** If pi's digits hide a design, finding it needs a kind of test nobody has invented yet.

Nothing has been sent to anyone yet: not the paper, and not the notes about the two published claims.

For the whole journey in one place, read [How a Mandelbrot picture turned into a law of chaos](/posts/how-a-mandelbrot-picture-turned-into-a-law-of-chaos/).
