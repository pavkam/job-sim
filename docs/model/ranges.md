# Less sure: the range

## In plain words

Nobody knows exactly how strongly people, companies and banks react. Each effect in the model has a best guess, a low and a high. To show how much that matters, the app runs the same story 200 times, each time with every effect at another strength somewhere between its low and its high, mostly near the best guess. The band around a line holds 9 of every 10 of those runs. A wide band means: the result depends on things that research hasn't pinned down.

The band is not a probability that reality ends up there. Many ends are our own judgement, facts are taken as exact, and what the model leaves out is missing from the band too.

## How a band is made

**One strength for each effect, in each of 200 runs.** For effect $e$ and run $k$, a position $q_{e,k}$ between 0 and 1 is turned into a strength with a triangular distribution that runs from the low end $a$ to the high end $b$ and peaks at the default $c$:

$$
x = \begin{cases} a + (b-a)\sqrt{q\,p} & q < p \\ a + (b-a)\Big(1 - \sqrt{(1-q)(1-p)}\Big) & q \ge p \end{cases}, \qquad p = \frac{c-a}{b-a}
$$

- $x$: the strength used in that run (`strengthAt`).
- $p$: where the default lies between the two ends.

The 200 positions of an effect are spread evenly: one in each two-hundredth of the way from 0 to 1, at a random point inside it, in random order (`positionsOf`). So every run gets a different mix of strong and weak effects, but over all runs each effect covers its whole range evenly. The random order depends only on the country and the effect, never on the curves you draw. So the band doesn't flicker while you drag a curve.

- Effects vary independently of each other. Rows of one effect for several income tenths, such as the share of a lost dollar that people no longer spend (`mpc_by_band`), move together.
- Effects that are only shown as evidence, and those whose low and high are equal, stay fixed.

**The band.** In each month the 200 results are sorted. The band runs from the 11th to the 190th, so 180 of 200 lie inside, as many above as below. Where the main run, with every effect at its default, would fall outside, the band is widened to include it.

**Drivers.** Then each varied effect is moved alone to its low end and to its high end, with all others at their defaults. The three that move a line most, added over all months, are its drivers. The (i) shows them with the two lines they give.

**Evidence from richer countries.** Where an effect was measured only in other places, and the country isn't one of high income, the end of its range nearest to "no effect" is moved to no effect: nobody has shown that it holds there. An effect that is a size of one thing that does as much as another (an equivalence) keeps its range, because zero would make it the strongest effect of all.

**The difference between two runs.** To compare a run with an answer to the same run without it, both runs of each draw get the same strong and weak effects, and the band is that of the difference (`Simulator.rangeOfDifference`, 100 draws). Two bands can't simply be subtracted: what is unsure in both alike would hide almost every difference.

**Unrest** has a range of its own: the chance with each of its three rules at the end that makes unrest least likely, and at the end that makes it most likely.

**Why this way.** A triangular distribution needs nothing but the three numbers each effect has, and keeps most runs near the best guess. Spreading the positions evenly makes 200 runs enough for a steady band; drawn at random, the ends of the band would wander from one country to the next. Treating effects as independent is a simplification: studies rarely say how their errors move together.

## Example

<!-- example:ranges -->
The United States, 10% of office jobs drawn as lost in 2027, spread evenly over the year, 80% of output kept, after five years. From the engine, with 73 effects that moved a line when varied:

| | Main run | Band |
| --- | --- | --- |
| GDP, change | −0.20% | −0.48% to −0.14% |
| Household spending, change | −0.23% | −0.52% to −0.13% |
| Unemployment rate | 4.82% | 4.66% to 4.98% |
| Chance of unrest within a year | 2.1% | 0.5% to 5.6%, its three rules at their ends |

- **The band is lopsided.** GDP can fall 2.5 times as much as in the main run, but hardly less. Strong effects feed each other: more pay lost means less spending, fewer sales, more jobs lost. Weak ones only take a little away.
- **Drivers of GDP**: `wage_curve` (−0.17% at its low end, −0.28% at its high end), `profit_payout` (−0.31% at its low end, −0.12% at its high end), `investment_response`. Of unemployment: `labour_demand_elasticity` (5.03% at its low end, 4.68% at its high end), `pay_adjust_months`, `wage_curve`.
- **Unrest is the least sure result.** Its chance spans a factor of 11. Never show it without its range.
<!-- /example -->

## What it leaves out

- How effects move together. If two effects were really strong together, the band would be wider.
- Doubt about the facts of a country. They are taken as exact, also those that are estimated.
- The world as a whole has no band: 200 runs of all countries would take minutes.
- What the model leaves out entirely.

## In the code

- The band and its drivers: [`beginRange`](../../src/engine/range.ts), with [`strengthAt`](../../src/engine/range.ts) and [`positionsOf`](../../src/engine/range.ts).
- The band of a difference: [`differencesFrom`](../../src/engine/range.ts).
- Evidence from other places: [`markBorrowed`](../../src/engine/model/effects.ts).
- The range of unrest: `unrestRange` in [`beginSociety`](../../src/engine/model/society.ts).
- What a band means, for the app: [`Ranges`](../../src/contract/range.ts).
- The example: [`examples.mjs`](../../scripts/docs/examples.mjs).
