---
title: "One law for 14 chaotic maps"
description: "The pi pattern from the Mandelbrot set is not special to z² + c. One formula with no free numbers predicts the step counts of 14 different chaotic maps to 109–150 digits. Then we tried hard to break it, and one prediction failed."
date: 2026-12-29T09:00:00Z
project: pi-chaos
kind: article
tags: [chaos, pi, mandelbrot, method]
cover: /images/collapse.png
coverAlt: "Left: step counts of 14 maps, each divided by its leading constant, approach 1 at different speeds. Right: after the law is applied, all 14 lie on the line 1."
series: "The pi project"
seriesOrder: 7
related: [206-digits-of-pi-from-the-mandelbrot-set, feigenbaum-veritasium-and-three-new-numbers, escape-times-paper]
---

At the Mandelbrot cusp, the escape count turned out to be a pi part plus a ruler part ([details here](/posts/206-digits-of-pi-from-the-mandelbrot-set/)). The natural next question: is that special to $z^2 + c$, or is it true for every bottleneck?

## What is a bottleneck?

Many processes have a place where each step moves only a tiny bit, so most of the time is spent squeezing through. Some examples:

- $z \to z^2 + c$ just past $c = 1/4$.
- A dripping tap, just before it starts dripping regularly.
- The logistic map just before its period-3 window. Physicists call this **intermittency**: long calm stretches, then sudden bursts.
- A forced oscillator just before it slips out of step (the "circle map").

In every case, the number of steps $k$ needed to get through grows like $1/\sqrt{\varepsilon}$, where $\varepsilon$ is how far you are past the edge (the "tangency"). Near the bottleneck, every such map looks like

$$
w \;\to\; w + G\varepsilon + a w^2 + b w^3 + \cdots
$$

where $a$ is the bend, $b$ the next correction, and $G$ how fast the gap opens as $\varepsilon$ grows.

## The prediction

For $\varepsilon > 0$ the map's fixed points are not real numbers any more: they become complex, "ghost" fixed points off the real line. Each has a **multiplier** $\lambda$, a complex number close to 1 that says how much the map stretches near it. The prediction, written down before computing:

$$
k \;=\; \operatorname{Re}\!\left[\frac{2\pi i}{\log\lambda(\varepsilon)}\right] \;+\; E_0 + E_1\,\varepsilon + E_2\,\varepsilon^2 + \cdots
$$

In words: **(steps) = (a pi part from the ghost fixed point) + (a constant from the two ends) + (small corrections).** The pi part uses the *true* multiplier, not an approximation. The ends come from each map's Fatou rulers, $E_0 = \Phi_{\text{out}}(\text{exit}) - \Phi_{\text{in}}(\text{start})$, and the ruler contains a shape number $\rho = 1 - b/a^2$ (called the **iterative residue**). The leading constant is $\pi/\sqrt{aG}$.

## 14 maps

Nothing was fitted in the prediction, so every map is a held-out test. Digits of agreement between measured and predicted (520-bit data):

| Map | Leading constant L | Pi part | E₀ |
|---|---|---|---|
| $z^2 + c$ | π | 139 | 142 |
| $z^3 + c$ | π/3^¼ = 2.3870942079... | 147 | 145 |
| $z^4 + c$ | 2.0359209496... | 150 | 145 |
| $z^5 + c$ | 1.8166180469... | 148 | 145 |
| logistic $f^3$ (three points of one cycle) | π/(7·2^¼) | 114–129 | 116–132 |
| four cubic maps $x + \varepsilon + x^2 + b\,x^3$ | π | 109–123 | 111–125 |
| exponential map | π | 137 | 140 |
| circle map, K = 0.5 | √(2π) | 137 | 140 |
| circle map, K = 0.9 | 1.8683304054... | 143 | 147 |

The next corrections $E_1$ to $E_4$ matched to 79–138 digits. Wrong formulas, used as controls, managed only 2 to 10 digits. And leaving the shape number $\rho$ out of the ruler drops $E_0$ to 2–5 digits, so the third derivative of the map enters exactly where theory says it should.

<figure class="chart">
  <a href="/images/digits_per_map.png"><img src="/images/digits_per_map.png" alt="Bar chart of digits of agreement for each of the 14 maps" loading="lazy" /></a>
  <figcaption><b>Digits matched, per map.</b> Every map is far above the success line, and far above the wrong formulas.</figcaption>
</figure>

### The neck puzzle, solved

At the neck of the Mandelbrot set ($c = -3/4$), odd and even counts had different correction terms, and nothing universal showed up after pi. The law explains why. At the neck the relevant multiplier is $1 + 4it$, which moves like $t$, not like $\sqrt{t}$. So nothing keeps the universal part separate from the "where you leave" part, and odd and even counts leave the circle at different places (exit angles −0.277 and −0.628 radians for radius 2). One extra constant, $-5\pi/16$, then predicted the neck's next term to 62–94 digits. That constant was recognised from its digits, not derived, so it is an observation <span class="lbl lbl-own">ours</span>.

### A fresh spot check

Before writing it up, we wrote a completely new check that shares no code with the main runs and uses different methods on purpose (bisection instead of Newton, a plain fit). For $z^3 + c$ it recovered $\pi/3^{1/4}$ to **81.9 digits**, plus the predicted next two coefficients. It also rebuilt $a_1$ from scratch and got the same digits.

## Trying to break it

A few successes could be luck. So we tried hard to break the law, with predictions written before computing:

| Test | Matching digits | Verdict |
|---|---|---|
| Complex start and exit (at the cusp) | 108–137 | holds |
| 1/3 bulb, a point with 3 petals | 52–56 | holds |
| Flat bottleneck $w + \varepsilon + w^3$ | 100–112 | holds in a more general form |
| $w + \varepsilon + w^3 + b\,w^4$ | **0.3** at first; 110 after a fix | **prediction failed** |
| Quartic $w + \varepsilon + w^4$ | 66–76 | holds (sum over 2 fixed points) |
| Two 2D maps (Hénon and another) | 87–89 | holds |
| Noise | within error bars, for small noise | holds with a known modification |
| Map with a corner (should fail) | stalls at about 10 | fails, as predicted |

<figure class="chart">
  <a href="/images/digits_per_test.png"><img src="/images/digits_per_test.png" alt="Horizontal bar chart of digits matched in each stress test" loading="lazy" /></a>
  <figcaption><b>Stress tests.</b> Blue: the pi part. Orange: the constant E₀. Grey: the best wrong formula. The kink map (bottom) is the negative control.</figcaption>
</figure>

### What changed

In every smooth case the law survived, but in a more general form <span class="lbl lbl-own">ours</span>: the pi part becomes **$2\pi i$ times a sum of $\pm 1/\log\lambda_j$ over the complex fixed points the path goes past**. For a flat bottleneck, the count grows like $\varepsilon^{-2/3}$ instead of $\varepsilon^{-1/2}$, the constant becomes $2\pi/(3\sqrt3)$, and a new log term appears when the path starts at the flat point. For the quartic $w + \varepsilon + w^4$, the pi part is a sum over two fixed points. In the 2D Hénon map, the leading constant is $1.3\pi$, as predicted.

### The failed prediction

For $w + \varepsilon + w^3 + b\,w^4$, my written prediction for $E_0$ matched to **0.3 digits**. A clean miss. The cause was a bookkeeping error on my side: a missing $-b^2/2$. With it, the match is 110 digits.

But here is the important part: **I found that fix after seeing the data.** So it is not a confirmed prediction. It is untested until someone checks it on a new map. The paper says this in several places, and its prediction record lists it as a failure.

### The negative control

The law needs a smooth map. So we built a map with a corner: its curvature jumps at zero. There is no complex fixed point there, and the law can't even be written. The prediction was that fits would stall. They did, at about 10 digits, while the same code on a smooth map gave 63.5. A test that fails when it should is good news.

## Is it new?

The pieces are published <span class="lbl lbl-pub">published</span>:

- The leading term $\pi/\sqrt{r}$ for a bottleneck is in Strogatz's textbook, and type-I intermittency goes back to Pomeau and Manneville (1980).
- The passage time $2\pi i/\log\lambda$, to first order, is parabolic implosion theory (Douady, Lavaurs, Shishikura).
- $E_0$ as a difference of Fatou coordinates is Lavaurs' theorem, and $\rho = 1 - b/a^2$ is Écalle's iterative residue.
- The full law very likely follows from the normal-form theory of Mardešić, Roussarie and Rousseau (2004).

What I could not find written down is the full formula for step counts with the true multiplier, its checks to 100+ digits on 14 maps, the $E_1$–$E_4$ values and the neck explanation <span class="lbl lbl-own">ours</span>. My search was not exhaustive. The $z^d + c$ constants like $\pi/3^{1/4}$ follow directly from the published leading-order law, so I don't count them as new.

## Next

The logistic map's windows come in copies, each smaller than the last. What happens to the bottleneck numbers under those copies? That led to [Feigenbaum, Veritasium and three new numbers](/posts/feigenbaum-veritasium-and-three-new-numbers/). For the full formal version, see [the paper](/posts/escape-times-paper/).
