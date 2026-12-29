---
title: "Escape times near parabolic points: a universal asymptotic formula with π, verified to over 100 digits"
description: "The research paper behind this blog. Draft version 2: the exact formula for how many steps an orbit needs to pass a bottleneck, checked to 52–150 digits on many maps, with known theorems, formal arguments and conjectures kept apart."
date: 2026-12-29T18:00:00Z
project: pi-chaos
kind: paper
tags: [paper, mandelbrot, chaos, pi, feigenbaum]
cover: /images/collapse.png
coverAlt: "Left: step counts of 14 different maps, each divided by its leading pi constant, approach 1 at different speeds. Right: after the formula is applied, all 14 lie on the line 1 (largest deviation 3.2e-07), with nothing fitted."
pdf: /papers/pi-chaos/paper.pdf
html: /papers/pi-chaos/
status: "Draft version 2, 29 December 2026. Not peer reviewed. Numerical evidence and formal arguments, not a proof."
related: [how-a-mandelbrot-picture-turned-into-a-law-of-chaos, one-law-for-14-chaotic-maps, 206-digits-of-pi-from-the-mandelbrot-set]
---

**Anurag Bheemani**, independent researcher. Draft version 2, 29 December 2026. Not peer reviewed.

This is the formal write-up of the results described in [the story](/posts/how-a-mandelbrot-picture-turned-into-a-law-of-chaos/). It is written for researchers in complex dynamics, so it uses their language. If you want the plain-English version first, read [206 digits of pi from the Mandelbrot set](/posts/206-digits-of-pi-from-the-mandelbrot-set/) and [One law for 14 chaotic maps](/posts/one-law-for-14-chaotic-maps/).

## Abstract

The escape time of $z\mapsto z^2+c$ at $c=1/4+\varepsilon$ satisfies $N\sqrt\varepsilon\to\pi$ (Boll; Klebanoff). We study the full asymptotic expansion of passage times through saddle-node bottlenecks. Replacing the integer count by its exact jump points, computed with 300–700-bit arithmetic, gives smooth data that can be extrapolated; $\pi$ is recovered to 206 digits from counts up to $819\,200$. The data support a conjecture: the count equals $\operatorname{Re}[2\pi i/\log\lambda(\varepsilon)]$, with $\lambda$ the exact multiplier of the complex fixed point, plus a power series in $\varepsilon$ whose constant term is the Lavaurs phase $\Phi_{\mathrm{out}}-\Phi_{\mathrm{in}}$. We derive this split formally, together with a generalisation in which the $\pi$ part is $2\pi i$ times a sum of $\pm1/\log\lambda_j$ over the complex fixed points passed. With nothing fitted, predicted amplitudes and constant terms agree to 52–150 digits on 14 one-dimensional maps, degenerate tangencies, Hénon-type maps, complex endpoints and a three-petal root; one advance prediction failed. With noise the constant term survives as the noise vanishes; a map with a corner fails, as predicted. Across Feigenbaum copies of a window, $aG$ scales by $\delta$ and the residue tends to a universal limit, at the rate set by the eigenvalue $-0.12365\ldots$ (identified after the fact). All results are numerical.

## The formula in one line

$$
k(\varepsilon) \;=\; \operatorname{Re}\!\left[\frac{2\pi i}{\log\lambda(\varepsilon)}\right] \;+\; E_0 + E_1\,\varepsilon + E_2\,\varepsilon^2 + \cdots
$$

Here $k$ is the number of steps an orbit needs to pass a bottleneck, $\varepsilon$ is how far the map is past the tangency, $\lambda(\varepsilon)$ is the multiplier (the stretch factor) of the complex fixed point, and $E_0 = \Phi_{\mathrm{out}}(\text{exit}) - \Phi_{\mathrm{in}}(\text{start})$ comes from the two Fatou coordinates. The leading constant is $\pi/\sqrt{aG}$, with $a = f''/2$ and $G = \partial f/\partial\varepsilon$.

<figure class="chart wide">
  <a href="/images/digits_per_map.png"><img src="/images/digits_per_map.png" alt="Bar chart: digits of agreement between measured and predicted constants for each of the 14 maps" loading="lazy" /></a>
  <figcaption><b>Digits of agreement per map.</b> Measured against predicted, with nothing fitted in the prediction, on 520-bit data. The pi part matches to 109–150 digits and the constant term E0 to 111–146 digits.</figcaption>
</figure>

## What is in the paper

- **The method.** Exact "jump points" of the escape count found with Newton's method at 300 to 700 bits of precision, then extrapolation. How the number of correct digits is measured, and how the method's own error estimate behaves (including where it over-claims).
- **Known theorems, formal arguments and conjectures, kept apart.** The leading term and the Lavaurs phase are published theory. The full formula with the true multiplier is stated as a conjecture.
- **The cusp $c = 1/4$.** 206 digits of $\pi$, the correction terms $\pi/3$, $-19\pi/45$, $863\pi/945, \ldots$, and the equation for the constant $a_1$.
- **The general formula on 14 maps**, and the stress tests: degenerate (flat) tangencies, two-dimensional maps, complex endpoints, a three-petal root, noise, and a map with a corner.
- **Feigenbaum scaling** of the bottleneck constants across copies of the period-3 window, and three limits that look new.
- **A prediction record**: which results were predicted before computing and which were found afterwards. One advance prediction failed; the fix was found after seeing the data, so it is untested.
- **The neck of the Mandelbrot set**, and possible errors found in a 2025 preprint, written politely as discrepancies.
- **Three fresh spot checks** with new code and different methods. All agreed.

## Honest status

- **Strong evidence, not proof.** Agreement to 100+ digits between independent computations is very unlikely to be luck. The real risk is a hidden error shared by both sides, which is why independent spot checks were run.
- **Partly known.** The building blocks are published (Lavaurs, Douady, Shishikura, Écalle, Feigenbaum, and the bottleneck and intermittency papers). I could not find the full formula written down for step counts, or the three window constants, but my search was not exhaustive. The most likely expert answer is "this follows from known theory", and that would still be useful.
- **Not reviewed.** Nobody outside this project has checked it yet.
- **Made with AI help.** The code, computations and drafting were done with substantial help from Claude (Anthropic), directed and checked by me. The paper says so in its declaration.

## Read it

- [Download the PDF](/papers/pi-chaos/paper.pdf)
- [Read the full paper as a web page](/papers/pi-chaos/) (formulas are drawn by a self-hosted copy of MathJax)
