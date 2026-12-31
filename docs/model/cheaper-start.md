# Starting gets cheap

A design, read by no run (1783). The user: "ai makes starting software business easy so we expect many people to open stuff. now vast majority cannot survive". It builds on [people who work for themselves](own-business.md), and its signs mean the same here.

## What a start costs is mostly time

In the United States the middle one-person business in software, media and telecoms was started with 3,800 dollars, long before AI. Less than a month's earnings can't be what kept many from it: by the rule a quarter of that money brings 1 to 6% more starts. What weighs is the months of work until there is something to sell, and what one could have earned meanwhile. So

$$
K = M + T\,\max(0, x)
$$

with $M$ the money, as before, $T$ the months of work before the first sale and $x$ what a month without the business is worth. **AI cuts $T$ and not $M$.** Three things follow without another number:

- **For who has no job it is cheaper already**, since a month without one is worth less.
- **Where tools and rooms cost a lot, AI changes little.** A restaurant needs its kitchen. So nobody has to say which kinds of business AI makes cheap: it is those where $T$ is most of $K$.
- **It can't cost nothing.** Some weeks stay, or everybody would start.

## Who starts

So far only people without a job. Here people with one may start too, by the same rule and on [the same line](own-business.md#who-likes-it-and-who-has-no-choice). At the start of a run the last one who works alone likes it just enough, and all with a job like it less. If a start costs less, the business is worth more than that, by $\ell$ of what a job pays, and $p_g(\ell)$ of those with a job are no further away.

How far that goes, worked out for a group of whom one in ten works alone. Five months less, spread over a business that lasts five years, is worth 8% of pay:

| Work saved before the first sale | The business lasts | Worth, % of pay | More people in own work, $\sigma = 1$ (2 to a third) |
| --- | --- | --- | --- |
| 5 months | 3 years | 14% | +27% (13 to 94) |
| 5 months | 5 years | 8% | +15% (8 to 51) |
| 10 months | 5 years | 17% | +32% (15 to 117) |
| 5 months | 10 years | 4% | +8% (4 to 24) |

That is how many want to, at today's earnings. **How many find room is another question**, and customers answer it.

- **Whoever leaves a job for it leaves a place that somebody else can fill**, in the line that the run has for places that change hands. So with many out of work it costs hardly any jobs.
- During $T$ they earn nothing from it. Who has less than that in money can't. `households_short_of_money` says it for one month only, so for longer it is too few who can't.

## Who pays them

Newcomers share customers, at the two ends that the rule has. If customers spend more on what gets cheap, they spend it less on something else: no dollar is new. So other kinds of business sell less by as much.

Invented numbers for one kind of business, once all has settled: all are alike in what they like, $M$ is 0.8 of what one earns there in a month, people differ by 0.4 to 0.8 in what they sell and find out within one to four years. Against before:

| | Start in a year | Are there | Each earns | Left after a year, of 100 | After five |
| --- | --- | --- | --- | --- | --- |
| the *money* falls to a quarter | 1.0 to 1.1 times | 1.0 | 1.0 | 42 to 81, as before | 12 to 40 → 11 to 40 |
| the *work* falls from 6 months to 1 | 1.1 to 1.5 | 1.04 to 1.07 | 0.94 to 0.96 | 47 to 82 → 43 to 81 | 17 to 44 → 13 to 41 |
| from 12 months to 2 | 1.3 to 1.8 | 1.07 to 1.11 | 0.90 to 0.93 | 50 to 84 → 44 to 81 | 22 to 48 → 14 to 42 |
| the same, and customers spend 30% more | 1.6 to 2.4 | 1.4 | 0.90 to 0.93 | the same | the same |
| the same, and they spend twice as much | 2.5 to 3.7 | 2.1 to 2.2 | 0.90 to 0.93 | the same | the same |
| from 12 months to 2, and a month without the business is worth a fifth less | 1.6 to 2.3 | 1.3 to 1.4 | 0.72 to 0.75 | the same | the same |

**So the user is right that many start and most don't last, and theory adds what happens to the number that is there: hardly anything.** It hangs on what customers spend. And what makes them earn much less isn't AI that builds, but jobs that are gone. Where people differ in what they like, still fewer come, so this table is the upper end.

## Two controls, for what nobody has measured

How much of the work before the first sale is left, from all of it to a tenth. How much more people spend on what gets cheap, from nothing to twice as much. Both say that nobody has measured them, and both stand at "no change" in every story until somebody moves them.

## Limits, written before any code

1. With both controls at "no change" every run is the same to the last bit.
2. Less work before the first sale: more start, each earns less, fewer last, and the number there grows less than the starts.
3. Customers who spend more bring more sellers, who earn and last the same.
4. A dollar spent more on one kind is spent less on others. All kinds together sell as much as before, in the first month.
5. Where $M$ is nearly all of $K$, nearly nothing happens.
6. Everybody who starts is counted once, and whoever left a job for it isn't there any more. The books of people say the same as the count (W24, SR12), also in the months before the first sale.
7. Where people with a job may start, never more do than are on the line up to $\ell$, and those without a job come first.
8. Without a shock, and with less work before the first sale, some start. Places that sell to the same customers sell less by as much.
9. The lives in the EU and the United States are held against it and choose nothing.

## What is there so far

The cost of a start, in [startCost.ts](../../src/engine/model/startCost.ts), read by [startingOwn.ts](../../src/engine/model/startingOwn.ts). No country gives $T$ yet, so it is 0 and every run is as before. Proofs, in [startCost.test.ts](../../src/engine/proofs/startCost.test.ts) with drawn cases:

- **CH1. As long as it takes the work that it took nobody starts, to the last bit.** Identity.
- **CH2. A month of work saved is as good as its worth in money.** Identity. So the first two rows of the table above differ only by how much is saved.
- **CH3. Less work: more start, each earns less, fewer last, and the number there grows less than the starts.** Theory, limits 2 and 8. For limit 8 only so far as people without a job.
- **CH4. The smaller the part of work in what a start costs, the fewer come once it is saved.** Theory, limit 5.
- **CH5. When jobs get worse more come where a start costs work than where it costs as much money**, if there are enough people who can. Theory.
- **CH6. Where only starting gets cheaper, never are fewer there than before**, however slowly others think of it. Theory: who comes brings each seller's takings down to where a start is just worth it, never up, and who works alone already likes it better than all who come. It showed that the rule for starting had judged the first by the taste of the last.

- **CH7. Nobody leaves a job for it as long as nothing changes, to the last bit.** Identity, limit 1.
- **CH8. Once a start takes less work people leave their job for it**, as readily as those come who have none, as long as a job is worth as much more than looking for one as before. Theory, limits 7 and 8.
- **CH9. The less there is to find for who looks for a job, the more readily those come, and who has a job comes last.** If jobs are worth less by as much, they are side by side again. Theory, limit 7.
- **CH10. Where all like it alike everybody would leave at once**, so the rule says that it can't tell.

People with a job need no second search. One threshold holds for all, and they are further from it by as much as their job is worth more than looking for one ([tastes.ts](../../src/engine/model/tastes.ts), `held`).

**Open before a run: the count is net.** It says how many more are there, and not how many came and how many of those who were there gave up because each earns less. Limit 6 needs both, since the first leave a place and the others look for one.

**What customers spend more** ([cheaperStart.ts](../../src/engine/model/cheaperStart.ts)): a kind gets as much more as the part of its start that is saved, times how much more customers would spend if starting cost nothing. All kinds together pay for it, each by the same part. How much more is a control for "what if", and no finding.

- **CH11. Nothing moves where a start takes the work that it took, or where nobody spends more**, to the last bit. Identity, limit 1.
- **CH12. All kinds together sell as much as before**, and none less than nothing. Accounting, limit 4.
- **CH13. The larger the part of work in what a start costs, the more customers come. Kinds that save nothing lose the same part each.** Theory, limit 5.
- **CH14. Where customers spend more, more are there, who each earn and last as if nobody had.** Theory of free entry, limit 3.

Next: both counts, then a run.

## What is missing

- **$T$ by kind of business**: how many months from the idea to the first sale. To be asked from research. Until then one month to a year, marked.
- **Beside a job.** Many of the businesses without staff in the United States are a second job. Who builds in the evening gives up free time and no pay, so it costs them less and takes longer. Left out at first, so too few start.
- **What the price does.** If software costs less to make, more sellers push its price down until each earns what a try is worth. Here that is in what each earns, and the buyers' gain is in no book yet.
- **Money for more than a month** by household, so that who can't wait $T$ months stays out.
