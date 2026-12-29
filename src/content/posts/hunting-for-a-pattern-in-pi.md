---
title: "Hunting for a pattern in pi's digits"
description: "Classic tests, my own digit rule, colour grids, far-apart positions, professional test suites, a chaos door and a brand-new test of my own. Every test had controls and planted patterns. Pi always looked random."
date: 2026-12-27T16:00:00Z
project: pi-chaos
kind: article
tags: [pi, statistics, method]
cover: /images/pi_fractal.png
coverAlt: "The pi fractal: z → z² + c steered by pi's first 300 digits (left), by 300 random digits (middle), and with a fixed c (right)."
series: "The pi project"
seriesOrder: 3
related: [what-no-pattern-really-means, checking-published-claims-about-pi, 200-million-digits-of-pi-on-a-laptop]
---

This was the biggest part of the project, and it found nothing. Here is every test in one place, with the numbers. The short version: **in every test, pi looked exactly like random digits, and every test could see a planted pattern.**

## How to read the numbers

- A **p-value** is the chance that fair dice would look at least this strange. Around 0.5 is ordinary. Below 0.001 is suspicious. But about 1 test in 20 falls below 0.05 by luck alone, so if you run many tests, some small p-values are expected.
- A **z-score** says how far a result is from what you expected, measured in units of normal wobble. About 95% of fair results land between −2 and +2.
- A **control** is something where you already know the answer. **Random digits** show what "nothing" looks like. A **planted pattern** (pi with a tiny fake pattern added on purpose) shows whether the test can see anything at all.

## 1. Fourteen classic tests

We started with the classic tests from history, run on all 200 million digits.

| Test | From | Question | Result |
|---|---|---|---|
| De Morgan's count | 1872 | Are 7s missing? | 50 sevens in the correct digits; p = 0.91 |
| Frequency | 1938 | A favourite digit? | p = 0.90 |
| Serial (pairs) | 1938 | Some pairs more common? | p = 0.68 |
| Poker | 1938 | Are hands of five fair? | p = 0.10 |
| Gap | 1938 | Gaps between 7s normal? | p = 0.62 |
| Runs | – | Repeats like 7777 normal? | p = 0.86; longest run 9 |
| Triples | 2016 | Blocks of 3 even? | p = 0.25 |
| Six-digit blocks | – | Any of a million blocks stand out? | p = 0.20 |
| Autocorrelation | – | Do digits echo 1–20 places later? | biggest z = −1.64 |
| Predict next digit from last 5 | – | Can a machine learn it? | 10.001% on fresh digits (guessing: 10%) |
| Predict high/low from last 6 | 2018 | Can it learn high/low? | 49.99% (guessing: 50%) |
| Predict odd/even from last 16 | – | Can it learn odd/even? | 50.00% (guessing: 50%) |

(Two more rows are left out here: De Morgan's count on Shanks's old hand-computed digits, 44 sevens, p = 0.59, and an ENIAC-style count of 2,000 digits, p = 0.89. All 14 were ordinary.) The bell curve fit too: 2 million blocks of 100 digits average 450.00, with a spread of 28.74. Fair dice give 450 and 28.72.

## 2. My own digit rule

The fair method for testing your own idea:

1. Choose the rule **before** looking.
2. Explore only the first half of the digits.
3. Compare with fake random digits.
4. Test the second half **once**, at the very end.

I picked a four-digit string and counted how often it appears.

| Part | Found | Expected | z |
|---|---|---|---|
| Pi, first half | 2,459 | 2,500 | −0.82 |
| Random control | 2,456 | 2,500 | −0.88 |
| Pi, second half | 2,366 | 2,500 | **−2.68** |

−2.68 looks rare, about 7 times in 1,000. But counting from the next three starting positions gave +0.52, +1.32 and −0.54. **The shortage was luck.** My rule since then: only get excited when |z| is above 5 and it happens again on new digits.

## 3. Colour grids, every width up to 10,000

The idea: give each chunk of digits a colour and write them in rows. If some row width makes stripes, that is a pattern. A computer can measure "does each cell look like the one below it?" for every width at once, using the FFT. (This is a standard **autocorrelation** or lag test.)

When you try many widths, luck sometimes goes high: about ±3.48 for 1,000 widths and ±4.56 for 10,000 widths, once in 20 scans. Only bigger values count.

**Check the detector first.** The fraction 1/7919 repeats every 3,959 digits. The scan found width 3,959 with z = +4,472.

**Then pi**, 200 million digits:

| Chunk | Strongest width | Its z | Widths past the luck line |
|---|---|---|---|
| 1 digit | 5,041 | +3.96 | 0 |
| 3 digits | 3,144 | +3.82 | 0 |
| 6 digits | 5,111 | +3.82 | 0 |

**The false alarm.** On just the first million digits, the grid page had flagged **width 713 with z = 4.42**. On the next five million-digit blocks it scored 0.84, −0.43, −0.96, 0.44 and 0.51, and on all fresh digits from 1 million to 200 million, −0.38. A strong-looking result vanished on new data. That moment shaped every test after it.

## 4. Far-apart positions

Most tests look at neighbours. This one asks whether digit *n* is linked to a digit far away. 17 position rules: 2n, 3n, ... 11n, ⌊n·φ⌋, ⌊n·√2⌋, ⌊n·√3⌋, ⌊n·π⌋, ⌊n·e⌋, n², and the mirror position. For each, three scores: a 10 × 10 table of digit pairs, a correlation, and a same-digit rate. Plus five special position sets (primes, squares, triangular numbers, Fibonacci numbers, powers of 2). 56 tests per source.

**Three stages**, to stop false alarms like width 713: discovery (half the data), validation (a quarter), and an untouched final test (the last quarter). A pattern counts only if it passes all three.

| Source | Flagged | Passed validation | Passed final test |
|---|---|---|---|
| **pi** | **0 of 56** | 0 | 0 |
| e, √2, golden ratio | 0 | 0 | 0 |
| random digits | 0 | 0 | 0 |
| shuffled pi | 1 (p = 0.00078) | 0 (p = 0.72) | 0 |
| **planted 0.1% pattern** | **3** | 3 | **3** (final p = 10⁻³⁷) |

<figure class="chart">
  <a href="/images/pairs_2n.png"><img src="/images/pairs_2n.png" alt="Two 10 by 10 heat maps of digit n against digit 2n: pi is plain noise, the planted pattern shows a bright diagonal" loading="lazy" /></a>
  <figcaption><b>Digit n against digit 2n.</b> Left: pi, plain noise. Right: pi with the planted pattern (digit 2n copied from digit n for 0.1% of n). The bright diagonal is the planted link.</figcaption>
</figure>

The planted pattern changed only 0.1% of digits and was found with enormous certainty. A link about 6 times weaker would still have been flagged. Pi's strongest test (the 3n table) had p = 0.055 in discovery, weaker than what luck usually gives as the best of 56.

## 5. The modern exam for random numbers

Experts grade random number generators with big batteries of tests. We ran **TestU01** (Rabbit, Alphabit, BlockAlphabit), **PractRand** and **NIST SP 800-22** on the same 82 MB of each kind of data, with pi turned into fair bits.

| Data | TestU01 (159 checks) | PractRand | NIST |
|---|---|---|---|
| **Pi** | 0 flags | passed | passed (2 lines just under the bar: luck, gone on fresh pi bits) |
| Good random data 1 | 0 flags | passed | passed |
| Good random data 2 | 0 flags | passed | passed (also 2 lines) |
| Weak generator | 126 flags | FAILED | FAILED |
| Pi digits as 4 bits (the wrong way) | 150 flags | FAILED | FAILED |
| Coin with 50.05% ones | 93 flags | FAILED | FAILED |
| Coin with 50.01% ones | 3 flags | missed | missed |

Pi looks exactly like good random data. The last row shows the limit: a flaw as tiny as 50.01% would be missed with this much data. We could not find any earlier record of TestU01 or PractRand being run on pi, so this appears to be the first documented run <span class="lbl lbl-own">ours</span>. It agrees with NIST's own published result on the first million binary digits of pi, and Marsaglia's on a billion decimal digits <span class="lbl lbl-pub">published</span>.

## 6. The chaos door

Bailey and Crandall (2001) found a chaotic "bouncing point" whose box number, step by step, gives pi's digits in base 16 <span class="lbl lbl-pub">published</span>:

$$
x_n = \big(16\,x_{n-1} + r(n)\big) \bmod 1, \qquad r(n) = \frac{120n^2 - 89n + 16}{512n^4 - 1024n^3 + 712n^2 - 206n + 21}
$$

"mod 1" means: keep only the part after the decimal point. It is proven that this point spreads evenly if and only if pi is normal in base 16. So it is the same question, seen through chaos.

We ran 17 tests on 10 million exact steps, with a discovery half and a confirmation half. Pi had 1 flag in the first half (p = 0.00009), gone in the second. A planted 0.1% pattern was caught in both halves (z = +7.4). And Bailey and Crandall's Conjecture 3.1, that the box always gives the right digit, now holds up to **165,999,940 steps**. They had checked 100,000 <span class="lbl lbl-own">ours</span>.

## 7. My own new test: the pi fractal

Finally, a test I invented: **let pi's digits steer the Mandelbrot rule**, $z \to z^2 + c_{\text{digit}}$, with ten values of $c$ placed on a small circle. Start at $z = 0$, count the steps until $z$ escapes, then start again with the next digits. The escape times are a chaotic fingerprint of the digits.

We chose five settings (near the cusp, a wider cusp, the neck, Seahorse Valley and the tip) using only random digits, before touching pi. Then 11 tests, three stages, the same controls as before.

<figure class="chart wide">
  <a href="/images/escape_times.png"><img src="/images/escape_times.png" alt="Histograms of escape times for pi and random digits in five settings; the curves lie on top of each other" loading="lazy" /></a>
  <figcaption><b>Escape times, pi against random digits</b>, in the five settings. They lie on top of each other.</figcaption>
</figure>

| Source | Flagged | Passed all 3 stages |
|---|---|---|
| **pi** | **0 of 11** | 0 |
| e, √2, φ, random, shuffled pi | 0 | 0 |
| **planted (1% repeated digits)** | 7 | **4** (final p down to 10⁻¹²³) |

Three web searches found no earlier use of pi's digits to steer $z^2 + c$ as a test. That is not proof that nobody tried it.

## What it adds up to

Every test, from 1872-style counting to a test I made up, says the same thing: pi's digits look like fair dice. The two times something looked special, my digit rule and width 713, fresh data killed it.

But "no pattern found" has a precise and limited meaning. I wrote about that in [What "no pattern" really means](/posts/what-no-pattern-really-means/). And for the turn the project took next, read [the whole story](/posts/how-a-mandelbrot-picture-turned-into-a-law-of-chaos/).
