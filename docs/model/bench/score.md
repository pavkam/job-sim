# How the crises are scored

Written on 2026-12-30, before any of the measures below was worked out. Changes after the first result are listed at the end, with their reason.

*What was already seen.* The author had read the table of unemployment in seven crises, the count of 2 of 46, and an earlier print of the bench. So this is not blind. It uses standard measures only, and each choice below has a reason that doesn't look at a result.

## Why the old count goes

A number used to fit when the real one lay between two runs of the model, with and without the output of the lost jobs. That distance is no uncertainty: where both runs agree nearly nothing can fit, as with unemployment (Germany 7.8% against 7.9% was a miss), and where they are far apart a poor model fits.

## What is compared

- **Figures**: every figure of every crisis with a real record, as in `src/engine/compare.ts`. All as **changes** from the first year to the last. A level gives credit for where the country started, so the start is taken out of unemployment and of long unemployment too. In a crisis $c$ and figure $j$: $r_{jc}$ the real change, $m_{jc}$ the model's.
- **One run**: the one in which a lost job takes its output with it. These crises came from missing customers, not from machines that went on producing. The other run is shown beside it and never chosen where it is closer.
- **Fitted figures apart**: where one of our numbers was chosen with the figure in view ([list](fitted.md)), it is left out of every headline number and scored in a line of its own. Price slumps are listed, not scored: three of four are fitted.
- **Nothing is taken out because the model can't know it.** The model gets the lost jobs only, not the lost exports, a broken peg, rescue loans or the growth the country would have had. What it misses by that counts as a miss.

## The measures

**Q1. Direction.** The share of figures that moved the same way: $\operatorname{sign} m_{jc} = \operatorname{sign} r_{jc}$. Left out are those whose real change is smaller than the difference between our record and a second source, for there nobody knows the real direction. A model that moves by less than a hundredth of the real change has no direction: a miss.

**Q2. Typical miss.** Figures have different sizes, so each is measured against the usual size of its kind, $s_j = \operatorname{mean}_c |r_{jc}|$, over the crises scored. Then

$$
A(m) = \operatorname{mean}_{jc} \frac{|m_{jc} - r_{jc}|}{s_j}, \qquad A(\text{nothing changes}) = 1.
$$

This is the relative mean absolute error against a naive forecast (Hyndman and Koehler, 2006, International Journal of Forecasting 22, 679-688). A miss of 1 is as poor as saying that nothing happens. Percentages of single figures are not averaged: a real change near 0 would decide everything.

**Q3. Against two simple guesses.** (a) *Nothing changes*: 0 for every figure. (b) *Everything falls as jobs fall*, with $n_c$ the real change of jobs, which the model is given too: GDP by $n_c$; spending of households, investment and taxes by $n_c$ times their share of GDP in the first year; every lost job is one more person out of work, so unemployment by $-n_c(1 - u_c)$; no change of the rest. The model is worth its trouble only where $A(m)$ is below **both**.

**Q4. Is it luck?** Figures of one crisis move together, so there are seven cases and not 46. The difference to each guess is drawn again 10,000 times from whole crises (a cluster bootstrap, fixed seed) for its 95% range, and worked out with each crisis left out once. "Better than" is said only if the range leaves out 0 **and** no single crisis carries it. Else: "no better than a simple guess, as far as seven crises can tell".

**Q5. Is our own uncertainty honest?** The model is run with 200 draws of its effects, as the ranges in the app, with the same lost jobs. Its 95% range is widened at both ends by the difference between the record and the second source, and where no second source exists by the median difference of that kind of figure. Honest ranges hold about 95% of the real changes. Beside that share stands how wide the ranges are against $s_j$, and the interval score (Gneiting and Raftery, 2007, Journal of the American Statistical Association 102, 359-378): the width, plus 40 times the distance by which a real change lies outside. So a range that is wide enough to hold everything gains nothing.

## What is said in public

One sentence, filled in by the script and never by hand, with the poorer of the two comparisons when they differ:

> In seven real crises, the model got the direction right for **D of N** numbers. Its typical miss is **A%** of the usual size of the change. Saying that nothing changes misses by 100%, saying that everything falls as jobs fall by **B%**.

If Q3 or Q4 fails, the next sentence is: "So far that is no better than a simple guess." If Q5 holds fewer than 80%: "Its ranges are too narrow: they hold H of N real numbers."

## Changes after the first result

No rule changed. Two things about how it is run:

- The 95% range of our own numbers (Q5) isn't there yet. Its 200 draws take more than ten minutes and held up others, so they run only when asked. Until then its columns say "not run".
- The result has a page of its own, [crises.md](crises.md), not a part of latest.md.
