---
title: "Feigenbaum, Veritasium and three new numbers"
description: "The logistic map's chaos is full of windows, and the windows come in smaller and smaller copies. We predicted how the bottleneck numbers change from copy to copy, and found Feigenbaum's 4.669 to 16 digits, plus three limits that look new."
date: 2026-12-29T12:00:00Z
project: pi-chaos
kind: article
tags: [feigenbaum, chaos, pi]
cover: /images/bifurcation_windows.png
coverAlt: "The logistic map's bifurcation diagram with the windows studied: copies of the period-3 window in red, windows near the end of chaos in blue, and a family inside the period-3 window in green."
series: "The pi project"
seriesOrder: 8
related: [one-law-for-14-chaotic-maps, escape-times-paper]
---

## The map from the video

Many people first meet chaos through Veritasium's popular video about the **logistic map**:

$$
x \;\to\; r\,x\,(1 - x)
$$

It is a toy model of a population. $x$ is the population as a fraction of the maximum, and $r$ is how fast it grows. For each $r$, run the rule many times and plot where $x$ settles. For small $r$ it settles on one value. Past $r = 3$ it jumps between two values, then four, then eight. The splits come faster and faster, and after $r \approx 3.57$ the picture turns grey: **chaos**.

In 1978 Mitchell Feigenbaum discovered that the splits get closer by a fixed factor, $\delta = 4.669\ldots$, and that this same number appears for a whole family of maps <span class="lbl lbl-pub">published</span>. It is one of the famous constants of mathematics, like pi. A second constant, $\alpha = -2.5029\ldots$, says how the picture shrinks in the $x$ direction.

## Windows, and copies of windows

Inside the grey chaos there are white stripes: **windows**, where the orbit becomes regular again with some period $p$. The biggest is the period-3 window.

Every window opens with a **bottleneck**. Just before it opens, the orbit passes slowly through a narrow gap. That is exactly the situation where [our law](/posts/one-law-for-14-chaotic-maps/) applies, and the law describes each bottleneck with a few numbers: $a$ (the bend), $G$ (how fast the gap opens when $r$ changes), $aG$ (the bottleneck strength), the leading constant $L = \pi/\sqrt{aG}$, and the shape number $\rho$.

And the windows come in copies. The period-3 window has smaller copies of period 6, 12, 24, ..., each about 4.669 times narrower, piling up at $r_\infty = 3.5699\ldots$. And the period-3 window itself contains a small copy of the whole picture.

The picture at the top of this page shows the windows we followed. **Family A** (red): copies of the period-3 window, periods 3, 6, 12, 24, ... **Family B** (green): a family inside the period-3 window, periods 9, 18, 36, ... **Family C** (blue): the period-n windows nearest $r = 4$, which are *not* copies of each other.

## The prediction

The question: when a window is copied, what happens to its bottleneck numbers?

Before computing, we reasoned it out. A bottleneck number that does not care how $x$ is measured (like $aG$ or $\rho$) can only change by how $r$ is measured. Each copy shrinks $r$ by $\delta$. So:

- $aG$ should grow by exactly $\delta$ per copy (the two $\alpha$'s cancel),
- $L$ should shrink by $1/\sqrt{\delta}$,
- $a$ should grow by $\alpha$, and $G$ by $\delta/\alpha$,
- and $\rho$ should settle to a fixed limit.

That limit would be a fingerprint of the period-3 shape, shared by every one-hump map with a rounded top.

## What we measured

We followed family A down to **period 24,576** and family B to period 18,432, in the logistic map and in a second map, the sine map $x \to r\sin(\pi x)$. We also computed $\delta$ and $\alpha$ ourselves from Feigenbaum's equation, and our values agree with the published digits to about 62 places.

| Quantity per level deeper | Predicted | Measured | Digits |
|---|---|---|---|
| $aG$ ratio (logistic) | δ = 4.6692016... | 4.669201609102990844 | 15.8 |
| $aG$ ratio (sine map) | δ | 4.6692016091029906779 | 17.2 |
| $a$ ratio | α = −2.5029... | −2.5029078750958978 | 14.3 |
| $L$ ratio | δ^(−1/2) = 0.46278437426335... | 0.462784374263356592 | 16.8 |

<figure class="chart wide">
  <a href="/images/aG_scaling.png"><img src="/images/aG_scaling.png" alt="Left: log aG against level for families A and B in two maps, following the slope of delta. Right: family C, with slope 16 for the logistic map and pi squared for the sine map" loading="lazy" /></a>
  <figcaption><b>Left:</b> copies of a window grow by δ per level in both maps and both families, as predicted. <b>Right:</b> windows that are not copies grow by the square of the slope at x = 0: 16 for the logistic map, π² for the sine map. Not universal.</figcaption>
</figure>

## Three numbers that look new

Three pure numbers settled to the **same limit in all four runs**: two maps, two families. The logistic and sine values agree to 20–24 digits. (Below, r<sub>tan</sub> is where a window opens, r<sub>sup</sub> is its most stable point, and r<sub>∞</sub> = 3.5699... is where the copies pile up.)

<div class="stats">
<div><b>ρ∞</b><span>1.028953195975332253620<br>the shape number of the bottleneck</span></div>
<div><b>W∞</b><span>0.2411829429290519954<br>W = aG × (r<sub>sup</sub> − r<sub>tan</sub>), a little below 1/4</span></div>
<div><b>U∞</b><span>14.034242190326848<br>U = aG × (r<sub>tan</sub> − r<sub>∞</sub>)</span></div>
</div>

As far as our short search goes, these three are new <span class="lbl lbl-own">ours</span>. The search was short and mostly read abstracts, so they may exist somewhere we didn't look, for example in work on window scaling.

### How fast they settle

One thing we did not predict: how fast $\rho$, $W$ and $U$ approach their limits. They all do it by the same factor per level, $-0.1236527125\ldots$. We then computed the spectrum of Feigenbaum's renormalisation operator separately, and $-0.12365271255\ldots$ is one of its eigenvalues, matching to 10 digits. That is a nice fit, but it was **explained after the fact**, so it is not a prediction.

## A family that is not universal

The windows of period 3, 4, 5, 6, ... closest to $r = 4$ (family C) are not copies of each other. There the orbit creeps away from $x = 0$, which stretches by a factor 4 every step in the logistic map, so $aG$ grows by $4^2 = 16$ per step. Our formula, $aG \approx 16^n/(4\pi^2)$, matched to 21–22 digits at $n = 40$. For the sine map the stretch at $x = 0$ is $\pi$, so the factor is $\pi^2$. Different maps, different factors: **not universal**. What *is* universal there is the shape: $W \to 1/4$ and $\rho \to 1$, the values of the simplest map $z^2 + c$.

## The law still holds deep inside

We also checked that the law itself still works inside the deep windows of period 6 and 12: the pi part matched to 108–110 digits and $E_0$ to 105–106 digits.

## Is pi hiding in δ?

I had to ask. Feigenbaum's $\delta$ is a famous constant, pi is a famous constant, and here they sit in the same formula. We searched for a whole-number relation between $\delta$, $\alpha$ and pi (plus $\pi^2$, $e$, $\log 2$, $\sqrt2$, $\sqrt3$) with coefficients up to a million. **Nothing.** That matches the literature: no closed form for $\delta$ or $\alpha$ is known, even with thousands of digits computed by others. The three new numbers show no simple relation with pi either.

## What is known and what is ours

- **Known** <span class="lbl lbl-pub">published</span>: Feigenbaum scaling, the order of windows (Metropolis, Stein and Stein), the copies (Derrida, Gervois and Pomeau), and that windows look like the quadratic family after stretching (Yorke, Grebogi, Ott and Tedeschini-Lalli, 1985).
- **Ours, not found written down** <span class="lbl lbl-own">ours</span>: the scaling of the bottleneck constants (it follows in two lines from published theory, but we didn't find it stated), the three limits, and the match of the settling speed to the eigenvalue.

All of it is numerical. It was tested on two maps only, both with a rounded top, and only for the period-3 window and one family inside it. Other windows will have their own limits.

This is also where the paper ends. Read [the paper](/posts/escape-times-paper/), or the [whole story](/posts/how-a-mandelbrot-picture-turned-into-a-law-of-chaos/) from the beginning.
