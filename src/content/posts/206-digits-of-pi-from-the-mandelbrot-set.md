---
title: "206 digits of pi from the Mandelbrot set"
description: "Counting escape steps near the Mandelbrot set's dent gives about 5 digits of pi. Using the exact edges of the steps and a curve fit gives 206. Along the way: a clean pattern of correction terms, and an equation for a mystery number that turned out to be Lavaurs' theorem."
date: 2026-12-28T17:00:00Z
project: pi-chaos
kind: article
tags: [pi, mandelbrot, chaos, method]
cover: /images/cusp_digits.png
coverAlt: "Correct digits of pi against the largest escape count used: the plain count stays near 5 digits, a curve fit reaches about 160, and a fit using the correction pattern reaches about 206."
series: "The pi project"
seriesOrder: 6
related: [my-random-forest-idea-was-600-years-old, one-law-for-14-chaotic-maps, escape-times-paper]
---

This is the part of the project where pi stopped looking random and started following exact rules.

## Pi in the escape counts

Take the Mandelbrot rule $z \to z^2 + c$, start at $z = 0$, and count the steps $N$ until $z$ is further than 2 from zero. Now choose $c = 1/4 + \varepsilon$: a tiny bit to the right of the dent (the "cusp") of the big heart shape, where $\varepsilon$ is a small positive number.

Then $N\sqrt{\varepsilon}$ gets close to pi <span class="lbl lbl-pub">published</span>. Dave Boll noticed this in 1991, and Klebanoff proved it in 2001.

| $\varepsilon$ | $10^{-2}$ | $10^{-4}$ | $10^{-6}$ | $10^{-8}$ | $10^{-10}$ | $10^{-12}$ |
|---|---|---|---|---|---|---|
| $N$ | 30 | 312 | 3,140 | 31,414 | 314,157 | 3,141,591 |

Why? Near the cusp, the path of $z$ has to squeeze through a **bottleneck**, a place where each step moves only a tiny amount. Almost all the steps are spent there, about $\pi/\sqrt{\varepsilon}$ of them.

The problem is that it is slow: about one more digit for every 10 times more steps. And $N$ is a whole number that jumps, so you can't fit a smooth curve through it. To get 10 digits you would need about 10 billion steps.

## Has anyone done better?

The literature check came first. Klebanoff's proof has no correction terms. A 2025 preprint by Brockmoeller, Scherz and Srkalovic proves a version at every "bulb" of the Mandelbrot set, but only up to a bounded error <span class="lbl lbl-pre">preprint</span>. A bachelor thesis cited there might have more, but I couldn't find it online. Searches for "Mandelbrot pi" with "extrapolation", "correction term" or "more digits" found nothing. Not finding something is not proof it doesn't exist.

## The trick: jump points

We stopped counting and found the **exact edges** of the steps instead. The count drops from $k$ to $k - 1$ exactly where step $k$ lands on the circle $|z| = 2$. For each whole number $k$, we solved for that exact $\varepsilon_k$ with **Newton's method**, which improves a guess again and again until it is exact. At $\varepsilon_k$ the count is exactly $k$, with no rounding. A perfect data point.

Two practical problems:

- **Precision.** Ordinary computer numbers hold about 16 digits; our earlier notes saw rounding errors already at $\varepsilon = 10^{-14}$. So every number used 300 to 700 **bits** (binary digits). We computed everything at 300, 450 and 700 bits. They agree to 86 digits (300 vs 700) and 131 digits (450 vs 700).
- **Stability.** Newton's method was unstable when it ran all $k$ steps in one go. So we walked $k/2$ steps forward from $z = 0$ and $k/2$ steps backward from $z = 2$, and made the two ends meet in the middle. Then 4 to 6 Newton steps were enough.

Then we fitted a curve to $k\sqrt{\varepsilon_k}$ and read off its value at $\varepsilon = 0$: the [regression idea](/posts/my-random-forest-idea-was-600-years-old/) from the formula experiment. The size of the curve was chosen by the method itself, and pi never entered the fit.

## The result

The chart at the top of this page shows the result. Here are the numbers:


| Largest count used | Plain count | Free fit | Fit using the pattern |
|---|---|---|---|
| 400 | 1.7 | 14.7 | 25.7 |
| 1,600 | 2.3 | 30.5 | 56.1 |
| 6,400 | 2.9 | 50.9 | 96.0 |
| 25,600 | 3.5 | 76.0 | 145.4 |
| 102,400 | 4.1 | 105.9 | 196.7 |
| 819,200 | 5.0 | **159.7** | **205.9** |

The last column stops at about 206 only because the 700-bit data hold about 210 digits. The method's own error estimate was always a little cautious, 2 to 8 digits below the true number.

### Controls

| Control | Result | Meaning |
|---|---|---|
| Wrong curve shape | 4.8 digits | fails, as it should |
| Another valid shape | 160.2 digits | same answer a different way |
| Fake noise of size $10^{-20}$ / $10^{-40}$ | 21.2 / 40.3 digits | capped at the noise, and the method knows it |
| Fitting the plain jumpy counts | 3.4 digits | the jump points really are the key |
| Pure random numbers | 0.5 digits, but it claimed 2.5 | a small over-claim on pure noise |

### Mistakes along the way

- Our **first rule** for choosing the curve size claimed 3.5 digits on pure random numbers, when the truth was 0.6. We changed the rule to "the answer must agree with both neighbouring sizes" and reran everything. The headline dropped from 164.9 to 159.7 digits. The new rule still over-claims a little on noise, as the table shows.
- At the **neck** ($c = -3/4$), my first fit mixed all counts together and gave nonsense. A plain scan showed why: there the count rises in steps of 2, and even counts only live in very thin windows. Fitting odd and even counts separately fixed it: **84.5 digits**.
- A first batch of runs at the other bulbs failed to start, and one used the wrong step size between families. We fixed the starting points and reran. All succeeded.

**This is not a good way to compute pi.** Modern formulas give millions of digits per second. The point is that escape counts carry far more information about pi than the plain count suggests <span class="lbl lbl-own">ours</span>.

## The pattern: π/3, −19π/45, 863π/945

The fit gives the full series:

$$
N\sqrt{\varepsilon} = \pi + a_1 s + a_2 s^2 + a_3 s^3 + \cdots, \qquad s = \sqrt{\varepsilon}
$$

| Term | Value | Simple form? |
|---|---|---|
| $a_1$ | −2.46383665339207711488559... | none found |
| $a_2$ | 1.04719755119659774615421... | **π/3** (agrees to 148 digits) |
| $a_3$ | 0.76432509966068247198644... | none found |
| $a_4$ | −1.32645023151569047846200... | **−19π/45** (138 digits) |
| $a_5$ | −1.44454387197707948091922... | none found |
| $a_6$ | 2.86898884661163128549551... | **863π/945** (128 digits) |
| $a_8$ | −7.52497321815409169844953... | **−33953π/14175** (118 digits) |

Where do the fractions come from? At $c = 1/4 + \varepsilon$ the map has a fixed point (a $z$ the rule sends to itself), and its **multiplier**, the stretch factor near that point, is $\lambda = 1 + 2i\sqrt{\varepsilon}$. The fractions are exactly the even terms of

$$
\operatorname{Re}\!\left[\frac{2\pi i}{\log(1 + 2i\sqrt{\varepsilon})}\right],
$$

and the numbers behind them (1/2, −1/12, 1/24, −19/720, ...) are the old **Gregory coefficients**.

When we moved the escape circle from radius 2 to 3 and 10, $a_1$, $a_3$, $a_5$ changed, but the pi terms stayed the same to 53–68 digits. So I stated a conjecture <span class="lbl lbl-own">ours</span>: the count is exactly $\operatorname{Re}[2\pi i/\log(1 + 2i\sqrt{\varepsilon})]$ plus a series in whole powers of $\varepsilon$ that depends on the escape radius. The idea that the passage time is about $2\pi i/\log\lambda$ is standard theory (Douady, Lavaurs, Shishikura). What we add is the claim that it is exact for all the half-power terms, with the explicit numbers.

## Every bulb, and a preprint's misprints

The same method works at every bulb of the main heart with denominator up to 8, on both sides ("horns"). The constants all matched the 2025 preprint's prediction, to **55–79 digits**. Several of these points are not in the preprint's table, so they are new independent checks of its theorems <span class="lbl lbl-own">ours</span>.

We also found possible errors in that preprint (our check, not reviewed, not yet sent):

- It says $\tau(-5/4) = 1/2$. Its own formula gives 2, and its own observation needs 2. Probably a misprint.
- One table row lists a doubling point that is wrong from the 13th digit, labels the new cycle as period 12 when it has period 6, and implies a scale factor about $10^{-4}$ too small. With the correct scale, its own count gives 3.141594 instead of the 3.141238 it prints. So that row's poor result is a scale error, not a failure of the theorem.

## The equation for the mystery number $a_1$

One number was left: $a_1 = -2.4638366533\ldots$, which changes with the escape radius $R$. This time I wrote the plan first: measure $a_1$ at 14 radii, use only $R = 2, 3, 10$ to fix any free number, and predict the other 11. Success meant at least 30 matching digits at **every** held-out radius.

The key idea is a **Fatou coordinate**: a ruler laid along the path of $z$, marked so that every step adds exactly 1. Then counting steps becomes subtraction. Shift to $w = z - 1/2$, so one step is $w \to w + w^2 + \varepsilon$. The path starts at $w = -1/2$, squeezes through the bottleneck near $w = 0$, and leaves at $w = R - 1/2$. With $\varepsilon = 0$ the bottleneck is closed and there are two rulers, $\Phi_{\text{in}}$ before it and $\Phi_{\text{out}}$ after it. The answer:

$$
a_1(R) = \Phi_{\text{out}}\!\left(R - \tfrac12\right) - \Phi_{\text{in}}\!\left(-\tfrac12\right)
$$

No free numbers. It matched all 11 held-out radii to **122–144 digits**. The same idea one level deeper predicts $a_3$ and $a_5$ to 106–134 digits.

<figure class="chart">
  <a href="/images/a1_vs_R.png"><img src="/images/a1_vs_R.png" alt="a1 against escape radius with the Fatou equation through every point, and a bar chart of digits matched per radius" loading="lazy" /></a>
  <figcaption><b>The a₁ equation against the data.</b> A rough guess levels off at −2. The real a₁ keeps growing, and the Fatou equation follows it at every radius, fitting and held-out alike.</figcaption>
</figure>

We also found $\Phi_{\text{in}}(-1/2) = 1.767993786136154050443634406781\ldots$, and that for large $R$, $a_1$ grows like $\log_2(\log R) - 2.0038425926898\ldots$ plus a tiny wobble of size $6.4 \times 10^{-8}$. We searched for a closed form for $a_1$ in terms of pi, logs and other constants, and found none. It seems to be a constant defined by a limit.

**And the honest part.** After we found the equation, the literature search showed that it follows from **Lavaurs' theorem (1989)** <span class="lbl lbl-pub">published</span>. Our numbers found it first, and then the theory explained it. Our own parts are the 140-digit check, the $a_3$ and $a_5$ equations, and a few small observations.

## What came next

The obvious question: is this only about $z^2 + c$? Or does every bottleneck follow the same rule? That became [one law for 14 chaotic maps](/posts/one-law-for-14-chaotic-maps/). The formal write-up is [the paper](/posts/escape-times-paper/).
