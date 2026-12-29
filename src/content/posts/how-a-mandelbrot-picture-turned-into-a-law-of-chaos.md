---
title: "How a Mandelbrot picture turned into a law of chaos"
description: "I wanted to find a hidden pattern in the digits of pi. Every test said there was none. On the way, I found something else: exact rules for how pi hides inside chaos. This is the whole story, with the dead ends and the mistakes."
date: 2026-12-29T20:00:00Z
project: pi-chaos
kind: story
featured: true
tags: [pi, mandelbrot, chaos, statistics, feigenbaum, method]
cover: /images/mandelbrot_zoom_1000x.jpg
coverAlt: "A 1,000x zoom into Seahorse Valley of the Mandelbrot set, drawn with z → z² + c and 1,000 loops per pixel."
related: [escape-times-paper, hunting-for-a-pattern-in-pi, 206-digits-of-pi-from-the-mandelbrot-set]
---

It started with one picture. A few days later I had a draft research paper about pi, chaos and a formula that matches the computer to more than 100 digits. In between, I tried to find a pattern in the digits of pi in every way I could think of, and failed every time.

This is the whole story. The paper only tells the clean ending. Here I want to tell the rest: what I hoped for, what went wrong, which ideas turned out to be hundreds of years old, and what I learned about not fooling myself.

<div class="note">
<span class="callout-title">Before we start</span>

- It started on **27 December 2026**. The second version of the paper is dated **29 December 2026**. That is fast, and fast work needs extra checking. I come back to this at the end.
- When I say **"we"**, I mean me and Claude, an AI system made by Anthropic. Claude wrote most of the code and ran the computations. I chose the questions, set the rules and checked the results.
- Every claim gets a label: <span class="lbl lbl-pub">published</span> means it is in a journal or a book. <span class="lbl lbl-pre">preprint</span> means it is online but not peer reviewed. <span class="lbl lbl-own">ours</span> means it is my own work and nobody outside has checked it yet.
- **Nothing here is peer reviewed.** I'm an independent researcher and a beginner in this field.

</div>

<p class="chapter-kicker">Chapter 1</p>

## The spark: God's thumbprint

The Mandelbrot set is made by one tiny rule:

$$
z \;\to\; z^2 + c
$$

Here is what that means. Pick a number $c$. Start with $z = 0$. Square it and add $c$. Then do it again with the new $z$, and again, and again. Two things can happen. Either $z$ stays small forever, or it grows and flies off to infinity.

Now do this for every point on a screen. Each pixel is one value of $c$. (These are complex numbers, which you can think of as points on a flat map: one direction is the ordinary number line, the other is the "imaginary" direction.) If $z$ stays small, colour the pixel black: that point is inside the set. If $z$ flies away, colour it by how fast it escaped.

The result is the famous shape people call **"the thumbprint of God"**. A rule you can write on a napkin gives a border with endless detail. You can zoom in forever and keep finding new spirals, seahorses and tiny copies of the whole shape.

My first program was a short Python script. It runs the rule up to 1,000 times for each pixel and draws a 1920 × 1280 picture in about 9 seconds.

<figure>
  <a href="/images/mandelbrot.jpg"><img src="/images/mandelbrot.jpg" alt="The full Mandelbrot set: a black heart shape with a round bulb on its left, surrounded by colour bands" loading="lazy" /></a>
  <figcaption><b>My first picture.</b> The full Mandelbrot set, 1,000 loops per pixel. The big heart shape is called the main cardioid. Its dent on the right, at c = 1/4, will matter a lot later.</figcaption>
</figure>

Then I zoomed 1,000 times into a region called Seahorse Valley. That is the picture at the top of this page. I wanted to go deeper. My first idea was a single giant image of about 50 GB. No browser can open a file like that. So instead we built a small web page that redraws the fractal wherever you look, like Google Maps does with the Earth. It has six equations (Mandelbrot, Burning Ship, Julia, Cubic, Tricorn and Celtic), and it stays sharp down to **1 trillion times zoom**. Past that, the normal numbers inside a browser run out of digits.

I also made myself nine small interactive lessons, from "what is $c$?" to "how do you test an idea fairly?". Two lessons from that page stayed with me for the whole project:

- In a quiz called "pi or dice?", I scored 7 out of 8. That felt like skill. But pure luck gives a score that good about 1 time in 28. A fair test fixes the number of rounds first, then counts.
- A "best rule" for guessing the next digit got 14.6% right on the digits it was chosen from, and 10.1% on fresh digits. Guessing gets 10%. It was luck.

And one correction that planted a seed. I had read that if you walk towards the "neck" of the Mandelbrot set (the point $c = -3/4$, where the heart meets the big round bulb), the number of loops before escaping spells out pi: 3, 31, 314... The real counts are **3, 33, 315, 3143, 31417**. Close to pi, but not the digits themselves. Still, pi really is hiding there. Dave Boll noticed this in 1991. I didn't know yet that this would become the most important part of the project.

<p>Deep dive: <a href="/posts/drawing-gods-thumbprint/">Drawing God's thumbprint</a>.</p>

<p class="chapter-kicker">Chapter 2</p>

## Wanting a pattern in pi

Pi's digits, 3.14159265..., look completely random. Many people say no pattern can be found. But nature is full of hidden designs: the golden ratio, and now this Mandelbrot shape, where a tiny equation makes endless detail. **I believed pi might hide something too.** So I set myself an aim:

<blockquote>Find a hidden pattern in pi, and derive the equation behind it.</blockquote>

The door is open, at least in principle. Mathematicians believe pi is **normal**. That means every digit, every pair of digits and every longer block turns up equally often in the long run, like fair dice. But nobody has proved it <span class="lbl lbl-pub">published</span>. What *is* proved is that the digits never fall into a repeating loop: pi is not a fraction (Lambert, 1760s). Nobody can even prove that the digit 7 keeps appearing forever.

### First, what others had done

Before testing anything, I read the history. People have hunted for patterns in pi's digits for more than 2,000 years. No confirmed pattern has ever been found. The real patterns live in the **formulas** for pi: Madhava's series around 1400, the BBP formula in 1995, and many more.

My favourite story from that reading is about missing sevens. By 1872, Augustus De Morgan counted the digits of pi that William Shanks had worked out by hand. He found only 44 sevens in 608 figures, when about 61 were expected. Suspicious! But De Morgan spotted the 7s *after* looking at all ten digits, and then worked out the odds for 7 alone. Something always looks strangest. John Venn fixed the reasoning in 1888 by asking about all ten digits together, and found nothing remarkable.

That became the first lesson of the whole project: **if you look at enough things, something will always look special.**

### My rules

So before running a single test, I wrote down the rules I would follow:

1. Search the literature first, to see whether it has been done.
2. Write the plan **before** looking at results.
3. Always compare with a **control**: random digits, and a fake pattern planted on purpose, to prove the test can see something.
4. Anything interesting must survive on **fresh data it has never seen**.
5. Label every claim: published, preprint, or ours.

### 200 million digits on a laptop

To test pi, I needed a lot of pi. We wrote a C program that uses the Chudnovsky formula (one of the fastest known formulas for pi) and GMP, a library for numbers with millions of digits. It computed **200 million digits in 226 seconds**, using about 2 GB of memory. The first 2 million digits were checked against a second, separate library (MPFR).

One more check: the string 12345678 first appears at digit **186,557,266**. That is its known position, which confirms the digits are right.

<p>Deep dive: <a href="/posts/200-million-digits-of-pi-on-a-laptop/">200 million digits of pi on a laptop</a>.</p>

<p class="chapter-kicker">Chapter 3</p>

## The digit hunt

This was the longest part of the project, and it ended with nothing. I want to tell it properly anyway, because "nothing" was hard work, and because the mistakes here taught me how to do the later part right.

Two words help. A **p-value** is the chance that fair dice would look at least this strange. A p of 0.5 is ordinary. A p of 0.001 is "1 time in 1,000", which deserves a second look. A **z-score** says how far a result is from the expected value, in units of normal wobble. About 95 out of 100 fair results land between −2 and +2.

### The classic tests

We started with 14 classic tests from history: digit counts, pairs, "poker hands" of five digits, gaps between 7s, runs like 7777, blocks of three and of six digits, echoes between nearby digits, and three machine-learning tests that try to predict the next digit. Everything was ordinary. Predicting the next digit from the last five got **10.001%** on fresh digits. Guessing gets 10%.

Even the bell curve fit. 2 million blocks of 100 digits had an average of 450.00 (fair dice: 450) and a spread of 28.74 (fair dice: 28.72).

### My own digit rule, and my first false alarm

Then I tried my own idea: count how often one four-digit string, chosen in advance, appears. I followed the fair method. Explore only the first half of the digits. Compare with fake random digits. Test the second half **once**, at the very end.

The first half was ordinary (z = −0.82). The random control was ordinary (z = −0.88). Then the second half gave **z = −2.68**. That looks rare: about 7 times in 1,000. For a moment I was excited.

But then we counted from the next three starting positions. They gave +0.52, +1.32 and −0.54. The shortage was luck. I wrote a new rule for myself: only get excited when |z| is above 5, and it happens again on new digits.

### A detour into formulas

Since the real patterns live in formulas, we built a formula hunter. It uses PSLQ, a program that searches for small whole numbers that make a sum of known pieces exactly equal to a target. In 479 tries it found 11 real formulas, all already known. The best moment: it **rediscovered the BBP formula for pi by itself**, and then the known formulas for $\pi^2$ in bases 64 and 729.

A second tool mixed 17 famous numbers (pi, e, √2, the golden ratio, logs and others) looking for whole-number recipes. It found three: the golden ratio is (1 + √5)/2, 1 + 1/4 + 1/9 + ... = π²/6 (Euler, 1734), and ln 2 + ln 3 = ln 6. All known for centuries. The tools worked. Nothing was new.

### Colour grids and the width-713 false alarm

This was my favourite idea. Cut pi's digits into chunks, give each chunk a colour, and write them in rows like text on a page. If some row width makes stripes or shapes, that is a pattern.

<figure>
  <img src="/images/pi_grid.png" alt="A grid of small coloured squares, one colour per digit, 96 squares per row, with no visible stripes" loading="lazy" />
  <figcaption><b>The first 5,184 digits of pi as a colour grid</b>, 96 digits per row, one colour per digit (made for this page). At this width there are no stripes. The question is: is there any width where stripes appear?</figcaption>
</figure>

The problem: which width? Trying them by hand could take forever. The trick is that stripes at width W only appear if each cell tends to look like the cell directly below it, that is, like the digit W places later. A computer can measure this for every width at once, using a fast method called the FFT. (Statisticians call this kind of test **autocorrelation**.)

First we checked the detector on something with a known pattern. The fraction 1/7919 repeats every 3,959 digits. The scan found width 3,959 with z = +4,472. The detector works.

Then pi: all 200 million digits, chunks of 1, 3 and 6 digits, every width up to 10,000. When you try 10,000 widths, luck alone sometimes reaches about ±4.56. No width came close to that line. The strongest was z = +3.96.

But before that full scan, something happened. On the first 1 million digits, the grid page flagged **width 713, with z = 4.42**. Past the luck line! I really thought this might be it. Then we checked it on fresh digits:

| Digits | z at width 713 |
|---|---|
| 0 to 1 million (where it was found) | **4.42** |
| 1 to 2 million | 0.84 |
| 2 to 3 million | −0.43 |
| 3 to 4 million | −0.96 |
| 4 to 5 million | 0.44 |
| 5 to 6 million | 0.51 |
| 1 million to 200 million (all fresh) | −0.38 |

It vanished. A strong-looking result, found in a small sample, disappeared as soon as it met new data. I had read about this. Now I had felt it. After width 713, every test in this project was built with stages: find something in one part, then confirm it in a part you have never touched.

### Counting games

Some lighter tests. Where do 1, 12, 123, 1234... first appear? 123 first appears at digit 1,924, 1234 at 13,807, and 12345678 at 186,557,266. Each one is close to what luck predicts, since every extra digit makes a string about 10 times rarer. And 123456789 is not in the first 200 million digits at all, which is also normal: you would expect to wait about a billion digits.

Another game: find the next 1, then the next 2 after it, then 3, and so on. Counting through pi like this reaches **11,091** before the 200 million digits run out.

### Far-apart digits

Ordinary tests look at digits that sit next to each other. So we asked a different question: is digit number *n* linked to a digit far away, like digit 2n, 3n, n², or n times the golden ratio? We tried 17 such position rules, plus digits at special positions (primes, squares, Fibonacci numbers and others): 56 tests in all.

This time everything had three stages: **discovery** (half the data), **validation** (a quarter), and an **untouched final test** (the last quarter). And we ran the same tests on six other sources: e, √2, the golden ratio, random digits, shuffled pi, and a **planted pattern**, which is pi with digit 2n copied from digit n for just 0.1% of positions.

<figure class="chart">
  <a href="/images/tests_by_source.png"><img src="/images/tests_by_source.png" alt="Dot plot of 56 test strengths for each source; pi, e, square root of 2, phi and random are all low; planted has three very high dots" loading="lazy" /></a>
  <figcaption><b>56 position tests per source, discovery stage.</b> Higher means more pattern-like. Pi (blue) looks like every other source. Shuffled pi has one dot just over the flag line: a false alarm, caught by the validation stage. The planted pattern (red) shoots off the scale.</figcaption>
</figure>

Pi: **0 of 56 tests flagged**. The planted pattern was found in all three stages, with a final p of $10^{-37}$. The test could have caught a link about 6 times weaker than that. And shuffled pi raised one false alarm (p = 0.00078) that failed validation (p = 0.72), exactly as the stages are meant to catch.

### The modern exam for random numbers

Experts grade random number generators with big test suites. We ran three of them on pi: **TestU01, PractRand and NIST**. The tricky part is turning digits into fair coin flips. Writing each digit as 4 bits is wrong, because 4 bits make 16 patterns and digits only use 10. We used a fair method instead: take 28 digits as one big number, and if it is below $2^{93}$, write it as 93 coin flips; otherwise throw it away.

Pi passed everything, just like two good random sources we ran next to it. TestU01: 0 flags in 159 results. PractRand: nothing worse than "normalish". NIST: two lines just below the bar, which is what luck gives, and the good generator PCG64 also had exactly two. On fresh pi bits those two lines passed easily. Meanwhile the bad controls failed loudly, most within the first megabyte.

One control taught me a limit. A coin that lands 1 just 50.01% of the time was only *hinted* at, not caught. A flaw that small in pi would also be missed.

As far as we could find, this is the first documented run of TestU01 and PractRand on pi <span class="lbl lbl-own">ours</span>. That doesn't mean nobody did it privately.

There was also a mistake here. A follow-up job started too early, so for 13 minutes two jobs ran at once, and two NIST runs wrote into the same output folder. We set both reports aside and reran them alone. One of them came out different, so setting it aside mattered.

### The chaos door

Then a beautiful idea from Bailey and Crandall (2001) <span class="lbl lbl-pub">published</span>. Take a point between 0 and 1. Each step, multiply it by 16, keep only the part after the decimal point, and add a tiny nudge that shrinks every step. Multiplying by 16 is a stretching machine: two nearby points get 16 times further apart every step. This is **chaos**.

The surprise: if you split the line into 16 boxes, the box number at step *n* is the *n*-th digit of pi in base 16 (almost always, and perhaps always). And it is proven that the point spreads out evenly if and only if pi is normal in base 16. So this "chaos door" leads to exactly the same question, seen from a new angle.

We ran 10 million exact steps and 17 tests, with a discovery half and a confirmation half. One flag in the first half (p = 0.00009), gone in the second. Nothing survived. But one side result was new: Bailey and Crandall's Conjecture 3.1 says the box always gives pi's digit. They had checked it to 100,000 steps. We checked it to **165,999,940 steps**, with no mistakes <span class="lbl lbl-own">ours</span>.

<figure class="chart wide">
  <a href="/images/chaos_door.png"><img src="/images/chaos_door.png" alt="Three panels: the return map of the bouncing point, the Conjecture 3.1 check with no dots under the mistake line, and how long the nudge stays invisible" loading="lazy" /></a>
  <figcaption><b>The chaos door.</b> Left: each step stretches the point by 16. Middle: a wrong digit would need a dot under the red line; there is none up to 166 million steps. Right: pi (blue) behaves like a random number (grey).</figcaption>
</figure>

### My own test: the pi fractal

By now I wanted to try something nobody had tried. So I joined the two halves of the project. **Let pi's digits steer the Mandelbrot rule.** At every step, the next digit picks which $c$ to use: $z \to z^2 + c_{\text{digit}}$, with 10 values of $c$ on a small circle. Count the steps until $z$ escapes, then start again with the next digits. The escape times become a chaotic fingerprint of the digits. If pi's digits hide any structure, the fingerprint should look different from random digits.

<figure class="chart wide">
  <a href="/images/pi_fractal.png"><img src="/images/pi_fractal.png" alt="Three fractals side by side: steered by pi's first 300 digits, steered by 300 random digits, and a regular fractal with fixed c" loading="lazy" /></a>
  <figcaption><b>The pi fractal.</b> Left: steered by pi's first 300 digits. Middle: steered by 300 random digits. Right: no steering. Pi's fractal looks like the random one, not like the regular one. The numbers agree.</figcaption>
</figure>

We tested 5 regions of the Mandelbrot set, 11 tests, three stages, the same controls. Pi: **0 of 11 flagged**. The planted pattern (1% of digits replaced by the digit before them) was found with a final p as small as $10^{-123}$. Three web searches found no earlier use of this as a test. That is not proof nobody tried it.

<div class="lesson">
<span class="callout-title">Scorecard for chapter 3</span>

Every test had a control and a planted pattern. Every test could see the planted pattern. In every single one, **pi looked exactly like random digits**, and so did e, √2 and the golden ratio. The two times something looked special (my digit rule and width 713), fresh data killed it.

</div>

<p>Deep dive: <a href="/posts/hunting-for-a-pattern-in-pi/">Hunting for a pattern in pi's digits</a>.</p>

<p class="chapter-kicker">Chapter 4</p>

## Checking other people's claims

While reading, I found two famous-sounding results about pi's randomness. One says pi is *not* random. The other says it is "extraordinarily unlikely" that pi is not normal. Both sounded strong. I wanted to check them the same way I checked my own ideas: give the test something where we already know the answer.

I want to be careful here. These are **our own unchecked checks** <span class="lbl lbl-own">ours</span>. Nobody has reviewed them, and **nothing has been sent to the authors**. I wrote draft notes, but I haven't sent them. So please read "our check suggests", not "they were wrong".

### The 2025 "pi is not random" preprint

Roba and Podnieks (2025) <span class="lbl lbl-pre">preprint</span> followed one **running total** of pi's digits. Think of rolling a 10-sided die and adding up the results. On average each roll adds 4.5, so the total wanders around 4.5 × n. They measured how far pi's total wanders, at every point up to 10 billion digits, put all those values into one histogram, and compared it with the bell curve. It didn't match, so they concluded the digits are not random.

Our check suggests a problem. The bell curve describes **many separate runs**, all looked at after the same number of rolls. But values from *one* run are not separate: the total after a million and one digits is almost the same as after a million. And a random walk often stays on one side for a very long time (this is a known result called the **arcsine law** <span class="lbl lbl-pub">published</span>).

So we gave their exact test to digits we *know* are random. They failed it just like pi. Only 1 of 1,368 random sequences of a million digits passed their bell-curve part, and 0 of 300 at their full length of 10 billion digits. A fair test should pass random digits about 95% of the time. Done the correct way, with separate blocks, pi passes (p = 0.79, 0.91, 0.70, 0.39 for four block sizes).

To be fair: one feature of their pi curve does look unusual (it stays inside a narrow band; we saw that in 0 of 300 random runs). But that band was read off a graph after the fact. It is a curiosity, not evidence.

### The 2012 "10<sup>−3064</sup>" calculation

Bailey, Borwein, Calude, Dinneen, Dumitrescu and Yee (2012) <span class="lbl lbl-pub">published</span> studied almost 16 trillion bits of pi. Their block counts look exactly as normality predicts. Then they built a model of the **gaps** between 1-bits and got a chance of $4.3497 \times 10^{-3064}$. They wrote that "in this model" it is "extraordinarily unlikely" that pi is not normal in base 16.

Our check suggests the model uses the wrong gap law. It treats gaps as smooth waiting times, like waiting for a bus. But bits come in whole steps, like coin flips. For a fair coin, the chance of a gap longer than d is exactly $2^{-d}$, while the model uses $e^{-d/2}$. At d = 42 the model's number is 3,335 times too big. With fair-coin maths, the same event has a chance of about **0.12**, which is ordinary. And random bits get tiny numbers from the same procedure too.

The fair summary: pi still looks normal. But the evidence is "nothing unusual", not "$10^{-3064}$". The first part of their paper stands, and pi's longest runs of zeros are exactly as long as fair coin flips would make them.

<figure>
  <img src="/images/claims.png" alt="Two bar charts: random sequences that pass the 2025 test (0%, 5%, about 95% for the correct test), and long gaps expected by the 2012 model (about 7,033), by a fair coin (about 2) and seen in pi (0)" loading="lazy" />
  <figcaption><b>Both checks in one picture</b> (numbers from our checks, made for this page). Left: truly random digits fail the 2025 test too. Right: the 2012 model expects about 7,033 gaps of more than 42 zeros; a fair coin expects about 2; pi had 0, which a fair coin does about 12% of the time.</figcaption>
</figure>

<p>Deep dive: <a href="/posts/checking-published-claims-about-pi/">Checking published claims about pi</a>.</p>

<p class="chapter-kicker">Chapter 5</p>

## The turn: from digits to formulas

By now, the digits had said "random" in every language I knew. So I went back to the place where pi really does follow rules: the formulas. And then to the Mandelbrot set.

### My "random forest" idea

I knew a machine-learning method called a **random forest**. It makes many rough guesses (like many weather forecasts) and combines them into one better answer. My idea: treat each formula for pi as one "tree", and combine them.

It didn't work the way I hoped. The plain average of 7 famous formulas, each stopped after 5 steps, gave **2.1 correct digits**, worse than the best formula alone (BBP, 8.1 digits). Averaging only helps when the guesses are about equally good. Weighting the good formulas more would need the right answer to know which are good, and that is cheating.

But one version worked very well: **watch one formula improve as it takes more steps, fit a curve to that improvement, and predict where it ends up after infinitely many steps.** The Leibniz–Madhava series went from 1.6 digits to 20.1 digits. Archimedes' polygon method went from 5.7 to **40.2 digits**. Pi was never used inside the method, only to score it.

Then the literature check. This is called **Richardson extrapolation**, named after a paper from 1911. Huygens did it with polygons in 1654. And Madhava did something like it **around 1400** with his "correction term". My idea was real. It was also about 600 years old.

I was a bit disappointed for maybe a minute. Then I realised I now had a tool that turns slow, rough data into precise numbers. And I knew exactly where to point it.

<p>Deep dive: <a href="/posts/my-random-forest-idea-was-600-years-old/">My "random forest" idea was 600 years old</a>.</p>

### Pi in the Mandelbrot set

Remember the seed from chapter 1. Take $c = 1/4 + \varepsilon$, just to the right of the dent in the heart shape, where $\varepsilon$ (epsilon) is a tiny positive number. Count the steps $N$ until $z$ escapes. Then $N\sqrt{\varepsilon}$ gets close to pi. For example, $\varepsilon = 10^{-12}$ gives $N = 3{,}141{,}591$. Boll noticed this in 1991, and Klebanoff proved it in 2001 <span class="lbl lbl-pub">published</span>.

The trouble: it's slow. You get about one more digit of pi for every 10 times more steps. And $N$ is a whole number that jumps in steps, so you can't fit a smooth curve to it. To get 10 digits you need about 10 billion steps.

Our trick was to stop counting and **find the exact edges of the steps**. The count drops from k to k − 1 exactly where step k lands on the escape circle. For every k, we solved for that exact $\varepsilon$ using **Newton's method** (a way to improve a guess again and again until it is exact). At that point the count is exactly k: a perfect data point.

This needed very precise arithmetic: 300 to 700 **bits** (binary digits; 700 bits hold about 210 decimal digits). Ordinary computer numbers hold about 16 digits, which is far too few. And Newton's method was unstable when it ran over all k steps, so we walked half the steps forward from $z = 0$ and half backward from the escape circle, and made them meet in the middle.

Then I pointed my "random forest" regression at these exact points.

<figure>
  <img src="/images/cusp_digits.png" alt="Line chart: correct digits of pi against the largest escape count used. The plain count stays near 5 digits; the curve fit reaches 160; the fit using the pi/3 pattern reaches 206" loading="lazy" />
  <figcaption><b>From 5 digits to 206</b> (numbers from our run, made for this page). With counts no bigger than 819,200, the plain count gives 5 correct digits of pi. A plain curve fit through the exact jump points gives about 160. A fit that also uses the pattern below gives about 206, and stops there only because the 700-bit data hold about 210 digits.</figcaption>
</figure>

The controls behaved. A wrong curve shape gave 4.8 digits. Adding fake noise capped the answer at the noise level, and the method knew it. Fitting the plain jumpy counts gave 3.4 digits: the jump points really are the key.

There were mistakes too. Our first rule for choosing the curve's size claimed 3.5 correct digits on **pure random numbers**, where the truth was 0.6. So we changed the rule and reran everything (the headline dropped from 164.9 to 159.7 digits). Even the new rule still over-claims a little on pure noise, and the paper says so. At the neck, my first fit mixed odd and even counts and gave nonsense, until we saw that the count there rises in steps of 2.

This is **not** a good way to compute pi. Modern formulas give millions of digits per second. The point is different: escape counts carry far more information about pi than anyone had squeezed out of them <span class="lbl lbl-own">ours</span>.

### The pattern: π/3, −19π/45, 863π/945

The fit also gives the correction terms after pi:

$$
N\sqrt{\varepsilon} \;=\; \pi \;+\; a_1\sqrt{\varepsilon} \;+\; \frac{\pi}{3}\,\varepsilon \;+\; a_3\,\varepsilon^{3/2} \;-\; \frac{19\pi}{45}\,\varepsilon^2 \;+\; \cdots \;+\; \frac{863\pi}{945}\,\varepsilon^3 \;+\; \cdots
$$

The terms with whole powers of $\varepsilon$ came out as simple fractions of pi, matching to 148, 138 and 128 digits. Where do they come from? At $c = 1/4 + \varepsilon$, the map has a fixed point (a value of $z$ that the rule sends to itself). Its **multiplier**, which says how strongly the map stretches near that point, is $\lambda = 1 + 2i\sqrt{\varepsilon}$. The fractions are exactly the terms of $\operatorname{Re}[2\pi i/\log\lambda]$. The numbers involved are the old "Gregory coefficients".

We also changed the escape circle from radius 2 to 3 and 10. The other terms ($a_1$, $a_3$, ...) changed. The pi terms stayed the same to 53–68 digits. That is a strong hint that the pi part is a separate, universal piece <span class="lbl lbl-own">ours</span>.

We also did every "bulb" of the Mandelbrot set up to a certain size, and checked the constants predicted by a 2025 preprint (Brockmoeller, Scherz and Srkalovic) <span class="lbl lbl-pre">preprint</span>. Every one matched, to 55–79 digits. Along the way we found possible errors in that preprint: one value looks like a misprint (1/2 where 2 is needed), and one table row has a starting point that is wrong from the 13th digit and a scale factor that is slightly off. Again: our check, not reviewed, not yet sent.

### The equation for a₁

One number was left unexplained: $a_1 = -2.4638366533\ldots$, which changed with the escape radius. This time I wrote the plan before computing anything. We would measure $a_1$ at 14 radii, use only 3 of them (R = 2, 3, 10) to fix any free number, and then predict the other 11. Success meant matching every held-out radius to at least 30 digits.

The answer came from an idea called a **Fatou coordinate**. Think of it as a ruler laid along the path of $z$, marked so that every step of the rule adds exactly 1. If you know the ruler, counting steps becomes subtraction: steps = ruler at the end − ruler at the start. The equation is:

$$
a_1(R) \;=\; \Phi_{\text{out}}\!\left(R - \tfrac12\right) - \Phi_{\text{in}}\!\left(-\tfrac12\right)
$$

with no free numbers at all. It matched all 11 held-out radii to **122–144 digits**.

<figure class="chart">
  <a href="/images/a1_vs_R.png"><img src="/images/a1_vs_R.png" alt="Top: a1 against escape radius R, the Fatou equation passes through every measured point while a rough guess levels off. Bottom: digits matched at each radius, all far above the 30-digit success line" loading="lazy" /></a>
  <figcaption><b>The equation for a₁.</b> Filled dots: the 3 radii used for fitting. Open dots: the 11 held-out radii. The success rule asked for 30 matching digits; every radius gave more than 120.</figcaption>
</figure>

And then, the honest part. After we found it, the literature search showed that this equation follows from **Lavaurs' theorem (1989)** <span class="lbl lbl-pub">published</span>. Our numbers found it first, and then the theory explained it. Our own parts are the 140-digit check and the equations for the next terms, $a_3$ and $a_5$. I'm fine with that. Rediscovering a real theorem from raw numbers means the method works.

<p>Deep dive: <a href="/posts/206-digits-of-pi-from-the-mandelbrot-set/">206 digits of pi from the Mandelbrot set</a>.</p>

<p class="chapter-kicker">Chapter 6</p>

## The law

Here is the question that turned this into a law: **is this only about $z^2 + c$, or about every "bottleneck"?**

A bottleneck is a place where each step moves only a tiny bit, so most of the time is spent squeezing through. A dripping tap just before it starts dripping regularly has one. So does the logistic map just before its period-3 window, and a forced oscillator just before it slips. In all of them, the number of steps grows like $1/\sqrt{\varepsilon}$, where $\varepsilon$ is how far you are past the edge.

### One law, 14 maps

The prediction, written down before computing, was one formula for every bottleneck:

$$
\text{steps} \;=\; \operatorname{Re}\!\left[\frac{2\pi i}{\log\lambda(\varepsilon)}\right] + E_0 + E_1\,\varepsilon + E_2\,\varepsilon^2 + \cdots
$$

The first part is the pi part. It depends only on the multiplier $\lambda$ of the "ghost" fixed point (a fixed point that has moved off the real line into the complex numbers). The rest, $E_0, E_1, \ldots$, comes from the Fatou rulers of each map: where you start and where you stop. The leading constant is $\pi/\sqrt{aG}$, where $a$ is the bend of the map and $G$ is how fast the gap opens.

We tested it on 14 maps: $z^3$, $z^4$ and $z^5 + c$, the logistic map's period-3 window (at three points), four cubic maps, an exponential map and two circle maps. Nothing was fitted. Every map was a held-out test.

The pi part matched to **109–150 digits** on every map. The constant $E_0$ matched to 111–146 digits. Wrong formulas, used as controls, managed 2 to 10 digits.

<figure class="chart wide">
  <a href="/images/collapse.png"><img src="/images/collapse.png" alt="Left: 14 curves of step counts approaching 1 at different speeds. Right: after applying the law, all 14 lie exactly on the line 1" loading="lazy" /></a>
  <figcaption><b>14 maps, one line.</b> Left: each map's step count divided by its leading constant, approaching 1 at its own speed. Right: after the law is applied, with nothing fitted, all 14 lie on the line 1 (largest deviation 3.2 × 10⁻⁷).</figcaption>
</figure>

It also solved a puzzle from the neck of the Mandelbrot set: why did odd and even counts behave differently there? At the neck, the multiplier moves like $t$, not like $\sqrt{t}$, so only pi is universal there, and odd and even counts escape through different places.

Then we wrote a completely fresh check, with new code and different methods (bisection instead of Newton, different fits). It agreed on three key numbers. For $z^3 + c$ it got the constant $\pi/3^{1/4}$ to 81.9 digits.

Is this new? The pieces are published: the leading term (Strogatz's textbook, and Pomeau and Manneville in 1980), the $1/\log\lambda$ idea (Douady, Lavaurs, Shishikura), and the rulers (Écalle). The full law probably follows from published theory by Mardešić, Roussarie and Rousseau. But **I could not find it written down** as a formula for step counts, with these checks.

### Trying to break it

A few successes could be luck, so next we tried hard to break the law. The predictions were written before computing. We tried flat bottlenecks (where the bend is missing), two-dimensional maps (the Hénon map), complex start and end points, a three-petal point of the Mandelbrot set, random noise, and a map with a sharp corner.

In every smooth case, the law survived, but in a more general form: the pi part becomes a sum over the complex fixed points the path goes past. Matches ranged from 52 to 137 digits.

<figure class="chart">
  <a href="/images/digits_per_test.png"><img src="/images/digits_per_test.png" alt="Bar chart of digits matched per stress test; most between 50 and 137 digits, the kink map near 10, wrong formulas in grey near zero" loading="lazy" /></a>
  <figcaption><b>Stress tests: digits matched.</b> Blue: the pi part. Orange: the constant term. Grey: the best wrong formula. The "kink" at the bottom is the map with a corner, which was supposed to fail.</figcaption>
</figure>

And one prediction **failed**. For the map $w + \varepsilon + w^3 + b\,w^4$, my written prediction for the constant term matched to **0.3 digits**. A clean miss. The cause was my own bookkeeping error: a missing $-b^2/2$. With it, the match is 110 digits. But I found that fix **after** seeing the data, so it doesn't count as a confirmed prediction. It is still untested, and the paper says so in several places.

The map with a corner failed too, but that one was supposed to. The law needs a smooth map. With a corner, the fits stalled at about 10 digits. A negative control that fails when it should is good news.

### Feigenbaum, Veritasium, and three new numbers

Many people know the **logistic map**, $x \to r\,x(1-x)$, from Veritasium's popular video about chaos. Plot where $x$ settles for each $r$, and you get the famous bifurcation diagram: one line splits into two, then four, then eight, faster and faster, until chaos. Mitchell Feigenbaum discovered in 1978 that the splits come closer by a universal factor, $\delta = 4.669\ldots$, the same for a whole family of maps <span class="lbl lbl-pub">published</span>.

Inside the chaos there are white stripes called **windows**, where the orbit becomes regular again. Every window starts with a bottleneck. And the windows come in copies: the period-3 window has smaller copies of period 6, 12, 24, ..., each about 4.669 times narrower.

<figure class="chart wide">
  <a href="/images/bifurcation_windows.png"><img src="/images/bifurcation_windows.png" alt="Three panels of the logistic map's bifurcation diagram with windows marked: the full view, a zoom where copies of the period-3 window pile up, and a view inside the period-3 window" loading="lazy" /></a>
  <figcaption><b>The windows we followed.</b> Left: the logistic map, with copies of the period-3 window in red. Middle: the copies pile up, each gap 4.669 times smaller than the one before. Right: a second family inside the period-3 window.</figcaption>
</figure>

So I asked: when a window is copied, what happens to its bottleneck numbers? Before computing, we predicted the answer: the bottleneck strength $aG$ should grow by exactly $\delta$ per copy, and the leading constant should shrink by $1/\sqrt{\delta}$.

We followed the copies all the way to period 24,576, in the logistic map and in a second map (the sine map). The growth factor came out as **4.669201609102990844**, matching $\delta$ to 15.8 digits.

<figure class="chart wide">
  <a href="/images/aG_scaling.png"><img src="/images/aG_scaling.png" alt="Left: log of aG against level for four families, all following the slope of delta. Right: for windows near the end of chaos the slope is 16 for the logistic map and pi squared for the sine map" loading="lazy" /></a>
  <figcaption><b>Feigenbaum scaling of the bottleneck.</b> Left: copies of a window, in two maps and two families, all grow by δ = 4.669 per level, as predicted. Right: a family of windows that are not copies grows by a different factor in each map, so it is not universal.</figcaption>
</figure>

And three numbers settled to the same limit in all four runs, two maps and two families:

<div class="stats">
<div><b>1.02895…</b><span>ρ∞ = 1.0289531959753322536, the limit of the bottleneck's shape number</span></div>
<div><b>0.24118…</b><span>W∞ = 0.2411829429290519954</span></div>
<div><b>14.0342…</b><span>U∞ = 14.034242190326848</span></div>
</div>

As far as our short search goes, these three look new <span class="lbl lbl-own">ours</span>. The speed at which they settle is $-0.12365271255\ldots$ per level, which turned out to be an eigenvalue of Feigenbaum's own equation. We only explained that after seeing it, so it is not a prediction. And we found **no link between pi and $\delta$**, which matches the literature: none is known.

<p>Deep dives: <a href="/posts/one-law-for-14-chaotic-maps/">One law for 14 chaotic maps</a> and <a href="/posts/feigenbaum-veritasium-and-three-new-numbers/">Feigenbaum, Veritasium and three new numbers</a>.</p>

### Writing the paper

All of this was spread over many folders of notes, code and logs. Nobody outside could check it quickly. So we wrote it up as a research paper, in the normal language of the field, for a researcher who works on the Mandelbrot set and Fatou coordinates.

Version 1 covered the 206 digits, the $a_1$ equation and the 14 maps. Version 2 added the stress tests and Feigenbaum, three more spot checks with fresh code (all agreed), a record of which results were predicted and which were found afterwards, and a section on what failed. It keeps known theorems, our own formal arguments and our conjectures clearly apart. [Read the paper](/posts/escape-times-paper/), or go straight to the [PDF](/papers/pi-chaos/paper.pdf).

<p class="chapter-kicker">Chapter 7</p>

## What I learned

### How not to fool yourself

Every rule I follow now came from a moment in this story:

- **Write the plan first.** Before the $a_1$ hunt, the 14 maps and the stress tests, the predictions and pass marks were written down and left unchanged. That is how we know the failed prediction really failed.
- **Use controls.** Random digits show what "nothing" looks like. A planted pattern shows the test can see something. Without both, a result means little.
- **Use fresh data.** My digit rule and width 713 both looked real. Fresh digits killed both in minutes. Shuffled pi raised a false alarm that only the second stage caught.
- **Label every claim.** Published, preprint, or ours. It keeps me honest, and it tells you how much to trust each sentence.
- **Expect to rediscover.** My regression idea was Madhava's. My $a_1$ equation was Lavaurs'. That is not failure. It is evidence the method works, and it tells you where the real frontier is.

### What "no pattern found" does and doesn't mean

At the chaos door, I met the **Stoneham number**. It is *proven* to be normal, so it passes every fair test of randomness forever. Yet it is built from a simple rule, and its digits even repeat exactly every 4,782,969 places. Another number, 0.123456789101112... (just the counting numbers in a row), is also proven normal, with an obvious rule.

So "no test finds a pattern" does **not** mean "no design". It means: these tests, on this much data, found nothing. My tests ruled out many kinds of patterns, down to a certain strength, in 200 million digits. If pi has a design, every known kind of test is blind to it. Finding it would need a kind of test nobody has invented yet.

<p>Deep dive: <a href="/posts/what-no-pattern-really-means/">What "no pattern" really means</a>.</p>

### Working with AI

I couldn't have done this alone in a few days. Claude wrote most of the code and ran the computations. I chose the questions and the ideas (the colour grid, the digit rule, the random forest, the pi fractal), set the rules, read every result and decided what to keep.

But speed is also a risk. Mistakes happened along the way: a broken file format, a curve-size rule that over-claimed, two jobs running at once, strong wording that had to be toned down for the paper. Those were caught because of the rules above: written plans, controls, fresh data, and independent spot checks with brand-new code. The paper has a declaration saying exactly how AI was used. I think that honesty matters more than looking clever.

### What's next

- **Show it to an expert** in complex dynamics, and ask one simple question: is this formula already known? The most likely answer is "yes, it follows from known theory". That would still be useful, and they could tell me where it is written.
- **Post it on arXiv**, the open server for research papers. A first-time author usually needs an endorsement from someone in the field, so that comes after expert feedback.
- **Learn the mathematics properly**: Taylor series, Fatou coordinates, Feigenbaum's renormalisation. I want to be able to explain the law myself, at a whiteboard, without notes.
- **Test the one untested fix** from the stress tests on a new map.
- **Keep the digit hunt alive.** If pi's digits hide a design, it needs a new kind of test.

I set out to find a pattern in pi's digits, and I didn't. But I found that pi follows exact, beautiful rules wherever chaos squeezes through a bottleneck. It all started with one picture of $z \to z^2 + c$.
