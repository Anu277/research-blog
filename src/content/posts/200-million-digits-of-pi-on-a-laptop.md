---
title: "200 million digits of pi on a laptop"
description: "To hunt for patterns in pi, I needed a lot of pi. Here is how we computed 200 million digits in under four minutes, how we checked them, and the counting games we played with them."
date: 2026-12-27T11:00:00Z
project: pi-chaos
kind: article
tags: [pi, computing]
cover: /images/pi_grid.png
coverAlt: "The first 5,184 digits of pi as a colour grid, 96 digits per row, one colour per digit."
series: "The pi project"
seriesOrder: 2
related: [hunting-for-a-pattern-in-pi, what-no-pattern-really-means]
---

My aim was to find a hidden pattern in the digits of pi. A pattern that only shows up in the first thousand digits could easily be luck. So before any test, I needed a lot of digits, and I needed to trust them.

## Why not just download them?

You can download billions of digits of pi from the internet. But I wanted to understand every step, and I wanted to be sure the file was right. Computing them myself, and checking them with a second method, gave me both.

## The program

We wrote a small C program. It uses two well-known tools:

- **The Chudnovsky formula**, one of the fastest known formulas for pi.
- **GMP**, a free library for doing arithmetic with numbers that have millions of digits.

The program uses all the processor cores at once. On my laptop:

<div class="stats">
<div><b>200,000,000</b><span>digits after "3."</span></div>
<div><b>226 s</b><span>to compute them (under 4 minutes)</span></div>
<div><b>~2 GB</b><span>of memory used</span></div>
<div><b>200 MB</b><span>size of the digits file</span></div>
</div>

### Would a graphics card help?

I asked this too. A graphics card (GPU) is very fast at simple maths. But for pi it doesn't help much. Computing pi to many digits needs huge amounts of **memory** for giant numbers, not raw speed on small ones.

## Checking the digits

A wrong digit early on would ruin every test after it. So we checked in two ways:

1. **A second library.** The first 2 million digits were compared with MPFR, a separate high-precision library. They agree.
2. **A known landmark.** The string 12345678 first appears at digit **186,557,266**. That is its known position, so the digits up to there must be right.

Later, for other experiments, we also made 200 million digits of e, √2 and the golden ratio with another library (gmpy2), and checked their first 100,000 digits against a third one (mpmath). And for the check of a famous 2012 paper, we turned pi into 640 million binary digits and spot-checked them with a completely different method (the BBP formula, which can jump straight to a far-away digit of pi in base 16) at the 1 millionth and 100 millionth position.

## Is every number in pi?

People often say "every number is somewhere in pi". That would be true if pi is **normal**, which is believed but not proved. With 200 million digits you can see how far the idea goes:

- Any given 8-digit number has about an **86%** chance of appearing somewhere in 200 million digits.
- Any given 10-digit number has only about a **2%** chance.

And there is no shortcut. No faster way than searching is known for finding where a number appears in pi.

## Counting games

Once you have the digits, you can play.

### Game 1: where does 1, 12, 123, ... first appear?

Digit 1 here means the first digit after "3.".

| String | First position | Luck would expect about |
|---|---|---|
| 1 | 1 | 10 |
| 12 | 148 | 100 |
| 123 | 1,924 | 1,000 |
| 1234 | 13,807 | 10,000 |
| 12345 | 49,702 | 100,000 |
| 123456 | 2,458,885 | 1,000,000 |
| 1234567 | 9,470,344 | 10,000,000 |
| 12345678 | 186,557,266 | 100,000,000 |
| 123456789 | not in the first 200 million | 1,000,000,000 |

Every position is close to what luck predicts. Each extra digit makes the string about 10 times rarer, so it takes about 10 times longer to find.

### Game 2: count through pi

Find the next 1. Then the next 2 after it. Then 3, and so on: 10, 11, 12... Each number must come after the one before.

| Number | Found at digit |
|---|---|
| 1, 2, 3 | 1, 6, 9 (3.**1**4159**2**65**3**...) |
| 9 | 55 |
| 10 | 163 |
| 100 | 7,770 |
| 1,000 | 936,444 |
| 10,000 | 91,234,032 |
| **11,091** | the last one before the 200 million digits run out |

Why does it slow down so much? A number with k digits needs about $10^k$ digits of searching. All nine one-digit numbers fit in the first 55 digits. But each 5-digit number (10,000 and up) needs about 100,000 digits, so the count stalls near 11,000.

Both games behave exactly as random digits would. That is not a pattern. But it was a good warm-up, and it showed me something important: **random digits produce lots of things that look like patterns**, like 3.14159**2**65**3** spelling 1, 2, 3 in the first nine digits.

## Turning digits into coin flips

Some professional tests need bits (0s and 1s), not decimal digits. The obvious way is wrong: writing each digit as 4 bits gives 16 possible patterns, but digits only use 10 of them, so the bits are unfair.

The fair way: take 28 digits as one big number. If it is smaller than $2^{93}$, write it as 93 bits. Otherwise throw it away (that happens about 1 time in 104). Every block of 93 bits you keep is then perfectly fair, if the digits are. We used this to run the [modern randomness test suites](/posts/hunting-for-a-pattern-in-pi/#5-the-modern-exam-for-random-numbers) on pi.

With 200 million trusted digits, I was ready to start the hunt. [Here is what happened](/posts/hunting-for-a-pattern-in-pi/).
