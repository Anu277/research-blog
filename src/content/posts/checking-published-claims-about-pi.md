---
title: "Checking published claims about pi"
description: "A 2025 preprint says pi's digits are not random. A 2012 paper says it is 'extraordinarily unlikely' that pi is not normal. I checked both the same way: by giving the test data where the answer is already known. Our checks suggest both numbers say less than they seem."
date: 2026-12-28T10:00:00Z
project: pi-chaos
kind: article
tags: [pi, statistics, method]
cover: /images/claims.png
coverAlt: "Left: truly random digit sequences that pass the 2025 test (0%, 5%) and the correct block test (about 95%). Right: long gaps in 16 trillion bits expected by the 2012 model (about 7,033), by a fair coin (about 2), and seen in pi (0)."
series: "The pi project"
seriesOrder: 4
related: [hunting-for-a-pattern-in-pi, what-no-pattern-really-means]
---

<div class="note">
<span class="callout-title">Please read this first</span>

Everything below is **our own unpublished check** <span class="lbl lbl-own">ours</span>. Nobody outside this project has reviewed it. **Nothing has been sent to the authors** of either paper. I wrote draft notes for them, but I haven't sent them. So please read every conclusion as "our check suggests", not "they were wrong". If you are one of the authors and see a mistake in my reasoning, I would honestly like to know.

</div>

The idea behind both checks is the same one I used for my own tests. **A fair test must pass data that we know is random.** If truly random data fails a test as often as pi does, then "pi fails" tells us nothing about pi.

## 1. The 2025 preprint: "pi is not random"

**What it says** <span class="lbl lbl-pre">preprint</span>. Roba and Podnieks, *Digits of pi: limits to the seeming randomness II* (arXiv 2504.10394, 2025), look at a **running total** of digits. They took 10 billion digits of pi (and 1 billion of 11 other constants), and at every point n worked out how far the total has wandered from its average:

$$
d(n) = \frac{S(n) - 4.5\,n}{\sqrt{8.25\,n}}
$$

Here $S(n)$ is the sum of the first n digits, 4.5 is the average digit, and 8.25 measures how spread out one digit is. They put all the values $d(1), d(2), \ldots$ from this one run into a histogram and compared it with the bell curve (the **central limit theorem**, or CLT). They also checked whether a scaled version swings across the whole range from −1 to +1 (the **law of the iterated logarithm**, or LIL). Pi failed both, and they concluded the digits "cannot be regarded as randomly generated".

**Why that may not work.** The bell curve describes **many separate runs**, all looked at after the same number of steps. Values from **one** run are not separate. $d(1{,}000{,}001)$ uses the same first million digits as $d(1{,}000{,}000)$, plus one more. Even $d$ at 1.9 billion and $d$ at 10 billion still have a correlation of 0.44. On top of that, a random running total often stays on one side of its average for a very long time. This is a published result called the **arcsine law** (Lévy, 1939) <span class="lbl lbl-pub">published</span>. So a histogram over time from one run usually looks lopsided, even for perfect dice.

**The control.** We gave their exact procedure to digits we know are random, from two different random generators. We fixed pass marks for their claims before running anything, since the preprint gives no numbers.

| Digits per sequence | Random sequences | Pass their CLT part | Pass their LIL part |
|---|---|---|---|
| 1 million | 1,368 | **0.1%** (1 of 1,368) | 10% |
| 10 million | 1,368 | **0.4%** | 8% |
| 100 million | 68 | **0%** | 1% |
| 1 billion | 300 | **0%** | 6% |
| 10 billion | 300 | **0%** | 5% |

Truly random digits fail their CLT check essentially always, and their LIL check about 90–95% of the time. A fair 5% test should pass random data 95% of the time. Their specific observation that "d < 0.6 for almost all n" turned up in **50%** of random sequences at 1 billion digits. And a curve staying on one side of zero from N/10 to N happened in 23% of random sequences, close to the 20.5% the arcsine law predicts.

**The correct test.** Cut the digits into separate, non-overlapping blocks, so each block sum is a new sample. Then compare with the bell curve:

| Block length | Blocks in pi | Pi's p-value | Random sequences "failing" at 5% |
|---|---|---|---|
| 100 | 2,000,000 | 0.79 | 5% |
| 1,000 | 200,000 | 0.91 | 5% |
| 10,000 | 20,000 | 0.70 | 5% |
| 100,000 | 2,000 | 0.39 | 4% |

This test behaves as a test should, and **pi passes at every block length**. Separate pieces of pi also have running-total curves just like random pieces (p = 0.62 to 0.77 on four features).

**Being fair to the authors.** One feature does look unusual. Their pi curve stays inside a band only 0.36 wide from 1.9 billion to 10 billion digits, and we saw that in 0 of 300 random runs of 10 billion digits. But that band was read off a graph after the fact, and it is one of many possible features. So it is a curiosity, not evidence. We also only had 200 million digits of pi, not 10 billion, so their longest runs were tested on random digits only. We found no published reply to the preprint.

## 2. The 2012 paper: 10<sup>−3064</sup>

**What it says** <span class="lbl lbl-pub">published</span>. Bailey, Borwein, Calude, Dinneen, Dumitrescu and Yee, *An Empirical Approach to the Normality of pi* (Experimental Mathematics 21(4), 2012), studied 15,925,868,541,400 bits of pi. First, they counted blocks of 1 to 5 bits. All counts were close to what normality predicts. Then they built a model of the **gaps** between 1-bits and got the number $4.3497 \times 10^{-3064}$. They wrote that "in this model, it is extraordinarily unlikely that pi is not asymptotically normal base 16".

A **gap** is the distance from one 1-bit to the next. In `1 0 0 1` the gap is 3. A gap of T means T − 1 zeros in a row. Long gaps are rare, and the whole calculation is about how rare they should be.

**What we found** <span class="lbl lbl-own">ours</span>:

1. **We reproduced both of their numbers exactly**: $2.5576 \times 10^{-66}$ for 400 million bits, and $4.3497 \times 10^{-3064}$ for 15.9 trillion bits.
2. **The gap law.** The model treats gaps as smooth "waiting times", like waiting for a bus, with $P(\text{gap} > d) = e^{-d/2}$. But bits come in whole steps, like coin flips. For a fair coin, $P(\text{gap} > d) = 2^{-d}$ exactly. At d = 42, the model's value is **3,335 times too big**.
3. **The simulations.** We confirmed the fair-coin law with about 15 billion simulated random bits. Then we ran the paper's event on fair coins, at scaled versions of the 16-trillion-bit settings. It happened in about **12%** of trials. The paper's law would predict $10^{-21}$ to $10^{-60}$ for the same trials.
4. **Tiny numbers are not special to pi.** Truly random bits get numbers between $10^{-33}$ and $10^{-136}$ from the same procedure at 400 million bits. Sequences that are clearly *not* normal get tiny numbers too.

A few refinements. The 0.12 is the main part of the calculation. If you pair the table values in a more consistent way, the chance is 0.37 to 0.40 instead. Each version is still ordinary.

There is also a point about logic. Even with the right law, the number is the chance of the data *assuming* pi behaves like coin flips. It is not "the chance that pi is not normal". That would need a definite alternative and a prior belief.

**Being fair to the authors.** The first part of their paper stands: the block counts look exactly as normality predicts (their Table 1 gives p about 0.93 by our calculation). Pi's longest runs of zeros are exactly as long as fair coin flips would make them. And the authors said "in this model" and that it "does not pretend to be a proof". The problem is the model and how the number is read, not their data or their computation. We only checked 640 million bits ourselves, not 15.9 trillion.

**One line:** pi still looks normal, but the evidence is "nothing unusual", not "$10^{-3064}$".

## What I took from this

Both papers are by serious people, and the second one is by well-known researchers in experimental mathematics. I'm a beginner. That is exactly why I trusted the method more than my own opinion: **give the test something where the answer is known, and see what it says.** Random digits failing a randomness test is a very clear signal.

It also made me more careful with my own work. If published results can have a hidden problem in the model, so can mine. That is why my own results come with controls, fresh data and labels. More on that in [What "no pattern" really means](/posts/what-no-pattern-really-means/), and the full journey is in [the whole story](/posts/how-a-mandelbrot-picture-turned-into-a-law-of-chaos/).
