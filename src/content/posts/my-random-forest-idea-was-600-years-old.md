---
title: "My \"random forest\" idea was 600 years old"
description: "I tried to combine formulas for pi the way a random forest combines guesses. Averaging failed. But fitting how one formula improves gained up to 35 digits. Then I learned that Madhava did something like it around 1400."
date: 2026-12-28T13:00:00Z
project: pi-chaos
kind: article
tags: [pi, method, history]
cover: /images/random_forest.png
coverAlt: "Correct digits of pi for three classic formulas: plain, and after fitting the curve of improvement (Richardson extrapolation)."
series: "The pi project"
seriesOrder: 5
related: [206-digits-of-pi-from-the-mandelbrot-set, how-a-mandelbrot-picture-turned-into-a-law-of-chaos]
---

After the digit hunt found nothing, I went back to where pi really follows rules: the formulas. And I had an idea from machine learning.

## The idea

A **random forest** is a machine-learning method. It builds many rough predictors, called trees, and combines their guesses into one better answer. Each tree is a bit wrong in its own way, and the mistakes partly cancel.

So I asked: can we treat each formula for pi as one tree? Stop every formula early, so each gives a rough answer, then combine them.

One rule from the start: **pi is only used to score the answers.** No method is allowed to see it.

## Step 1: the trees

We stopped seven famous formulas after 5 steps each:

| Formula ("tree") | Correct digits after 5 steps |
|---|---|
| Leibniz / Madhava (around 1400) | 0.7 |
| Wallis (1656) | 0.9 |
| Viète (1593) | 2.9 |
| Nilakantha (around 1500) | 3.0 |
| Archimedes' polygon (250 BC) | 3.9 |
| Machin (1706) | 7.5 |
| BBP (1995) | 8.1 |

("Correct digits" can be a fraction. 0.7 digits means the answer is off by about 0.2.)

## Step 2: plain average

The plain average of all seven gave **2.1 digits**. That is much worse than BBP alone, at 8.1.

Averaging only helps when the trees are about equally good. Here, some are millions of times better than others, so the bad ones drag the answer down.

## Step 3: weight the good ones more?

The obvious fix is to give the good formulas more weight. But how do you know which are good? Only by comparing with the right answer. A real random forest learns its weights from training data where the answers are known. For pi there is no honest training data. So this would be cheating.

## Step 4: regression on one tree

This is where it worked. Instead of combining different formulas, **watch one formula improve as it takes more steps. Fit a curve to that improvement. Then ask the curve where it ends up after infinitely many steps.**

The chart at the top of this page shows it. Here are the numbers:


| Formula | Steps used | Plain | After the fit | Gained |
|---|---|---|---|---|
| Leibniz / Madhava | 38 | 1.6 digits | **20.1 digits** | +18.5 |
| Wallis | 19 | 1.4 digits | **13.5 digits** | +12.1 |
| Archimedes' polygon | 8 doublings (1,536 sides) | 5.7 digits | **40.2 digits** | +34.6 |

Archimedes' method, with a polygon of only 1,536 sides, gave 40 correct digits of pi once we extrapolated. Without ever seeing pi.

### The shape of the curve matters

Our first fit for Leibniz gained almost nothing. The reason: we used the wrong shape, with even powers of $1/N$. The error of the Leibniz series shrinks in **odd** powers: $1/N$, $1/N^3$, $1/N^5$, and so on. With the right shape, it gained 18.5 digits. Getting the form right is most of the work. (This came back later: at the Mandelbrot cusp, a wrong form gave 4.8 digits and the right one gave 160.)

## Step 5: history

Then the literature check, which is always step one, and which I should have done before getting excited.

- **Madhava**, around 1400, added a "correction term" to the end of his series for pi. With 10 terms, his series gives 1.0 correct digit plain and **7.3 digits corrected**.
- **Huygens** did something similar with polygons in 1654.
- **Richardson** made it a general method in 1911. It is now called **Richardson extrapolation**.

So my idea was real, and it works very well. It is also about 600 years old.

## Why I'm happy anyway

For about a minute I was disappointed. Then two things sank in.

First, rediscovering a real method from scratch means my thinking was on a good track. Second, and much more important: I now had a tool that turns slow, rough, step-by-step data into very precise numbers, without knowing the answer.

And I knew exactly where there was slow, rough, step-by-step data with pi hiding in it: the escape counts of the Mandelbrot set. Pointing this tool there took me from **5 correct digits to 206**. That is the [next article](/posts/206-digits-of-pi-from-the-mandelbrot-set/).

## What I learned

- **Averaging different formulas loses** to the best one, because they are not equally good.
- **Weighting by quality needs the answer**, which is cheating.
- **Fitting how one formula improves works**, without knowing pi. It turns a slow formula into a fast one.
- **The right curve shape is everything.**
- **Check the history first.** Old ideas are often the best ones, and finding out early saves you from claiming them as new.

Other ways to speed up slow formulas exist too, such as Aitken's method and Wynn's epsilon algorithm. I haven't tried them yet.
