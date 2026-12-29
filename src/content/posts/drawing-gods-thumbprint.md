---
title: "Drawing God's thumbprint"
description: "How the project began: one line of maths, z → z² + c, a first picture of the Mandelbrot set, a 1,000x zoom, and a browser explorer that stays sharp to a trillion times zoom."
date: 2026-12-27T09:00:00Z
project: pi-chaos
kind: article
tags: [mandelbrot, fractals]
cover: /images/mandelbrot.jpg
coverAlt: "The full Mandelbrot set, drawn with 1,000 loops per pixel at 1920 x 1280."
series: "The pi project"
seriesOrder: 1
related: [how-a-mandelbrot-picture-turned-into-a-law-of-chaos, 206-digits-of-pi-from-the-mandelbrot-set]
---

The whole project started with one picture. This is how I made it, and what I learned from making it.

## One line of maths

The Mandelbrot set comes from one rule:

$$
z \;\to\; z^2 + c
$$

Pick a number $c$. Start with $z = 0$. Square $z$ and add $c$. Repeat with the new $z$, again and again.

The numbers here are **complex numbers**. You can think of them as points on a flat map: left–right is the ordinary number line, and up–down is the "imaginary" direction. Squaring a complex number doubles its angle and squares its distance from the centre. That is why the rule can spin and stretch in such interesting ways.

For each $c$, one of two things happens:

- $z$ stays small forever. Then $c$ is **inside** the Mandelbrot set.
- $z$ grows and flies off to infinity. Then $c$ is **outside**.

There is a simple test for "flies off": once $z$ is further than 2 from the centre, it will never come back. So the computer counts the steps until $|z| > 2$. That number is the **escape count**. It will become the most important number in this whole project.

## The first picture

Every pixel on the screen is one value of $c$. My first Python script runs the rule up to 1,000 times per pixel. If $z$ never escapes, the pixel is black. If it escapes, the colour shows how fast.

The result, at 1920 × 1280 pixels, takes about 9 seconds to draw.

The picture at the top of this page is the result. The big heart shape is called the **main cardioid**. The dent on its right side is at $c = 1/4$. The point where it touches the big round bulb on the left is the **neck**, at $c = -3/4$. Both will matter a lot later.

People call this shape **"the thumbprint of God"**. I understand why. A rule that fits on a napkin makes a border with detail at every scale. Zoom in anywhere on the edge and you find spirals, seahorses, lightning, and tiny copies of the whole shape.

## Zooming in

The same script can zoom. Here is 1,000 times into a region called **Seahorse Valley**, between the cardioid and the bulb:

<figure>
  <a href="/images/mandelbrot_zoom_1000x.jpg"><img src="/images/mandelbrot_zoom_1000x.jpg" alt="A 1,000x zoom into Seahorse Valley: spirals of golden filaments on a blue background" loading="lazy" /></a>
  <figcaption><b>1,000x zoom into Seahorse Valley.</b> For zooms past about 100,000x, the loop limit has to go up, or the fine detail turns black.</figcaption>
</figure>

That last note matters. Deep in the zoom, points take many more steps to decide whether they escape. With too few loops, the computer gives up and colours them black, and the picture loses its detail.

## Why not one giant image?

I wanted to go much deeper. My first idea was to render one enormous image, about 50 GB, and then zoom around in it. That doesn't work: no browser can open a file like that.

The better idea is the one Google Maps uses for the Earth. Don't store everything. **Redraw only what you are looking at, at the sharpness you need, every time you move.** So we built a small web page that does exactly that.

- Scroll to zoom into the spot under your mouse, or double-click.
- Drag or use the arrow keys to move.
- The web address saves your spot, so bookmarks work.
- A menu switches between six equations:

| Name | Rule |
|---|---|
| Mandelbrot | $z^2 + c$ |
| Burning Ship | $(\lvert x\rvert + i\lvert y\rvert)^2 + c$ |
| Julia | $z^2 - 0.8 + 0.156i$ |
| Cubic | $z^3 + c$ |
| Tricorn | $\bar z^{\,2} + c$ |
| Celtic | $\lvert\operatorname{Re}(z^2)\rvert + i\operatorname{Im}(z^2) + c$ |

The loop limit starts at 1,000 and grows as you zoom deeper. In Chrome, a redraw took about 0.3 seconds normally, and about 1.2 seconds at 10 billion times zoom.

### Where it stops

The explorer stays sharp down to **1 trillion times zoom** ($10^{12}$). Past that, it breaks into blocks. The reason: a normal computer number holds only about 16 digits. Deep enough in the zoom, neighbouring pixels can no longer be told apart.

I didn't know it yet, but this limit would come back later in a much bigger way. To get 206 digits of pi from the Mandelbrot set, we needed numbers with 700 binary digits, which is about 210 decimal digits. [That story is here](/posts/206-digits-of-pi-from-the-mandelbrot-set/).

## Teaching myself

To understand what I was looking at, I made nine small interactive lessons, starting from zero:

1. What is $c$? (move over a map and watch the path $z^2 + c$ takes)
2. What is pi? (roll a wheel)
3. Where do the digits come from? (add up 4 − 4/3 + 4/5 − ...)
4. What counts as a pattern? (type a fraction and watch it repeat)
5. Look at pi with your eyes (colour squares, and a quiz: pi or dice?)
6. Count the digits (a test for a favourite digit)
7. Pattern lab (test a rule on one half, check it on the other)
8. Real patterns (jump to any digit of pi in base 16; pi hiding in the Mandelbrot set)
9. Where to dive next

Making them taught me more than reading would have. Three things stuck:

- **I scored 7 out of 8 in "pi or dice?".** Luck does that about 1 time in 28. A fair test decides on the number of rounds first, say 20, and then counts.
- **The "best rule" in the pattern lab** got 14.6% right on the digits it was chosen from, and 10.1% on fresh digits. Guessing gets 10%. It was luck. This lesson came back again and again in the [digit hunt](/posts/hunting-for-a-pattern-in-pi/).
- **A correction.** I had believed that walking towards the neck at $c = -3/4$ makes the loop counts spell pi: 3, 31, 314. The real counts go **3, 33, 315, 3143, 31417**. Close to pi times a power of 10, but not the digits themselves.

That last point planted the seed for everything that came later. Pi really does hide in the escape counts of the Mandelbrot set. Dave Boll noticed it in 1991, and a proof was published in 2001 for the dent at $c = 1/4$ <span class="lbl lbl-pub">published</span>. A 2025 preprint claims more points, including the neck <span class="lbl lbl-pre">preprint</span>.

But first, I went looking for pi somewhere else: in its digits. That's the [next part](/posts/200-million-digits-of-pi-on-a-laptop/).
