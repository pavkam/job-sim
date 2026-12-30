# The path that everybody expects

**A design.** The path itself is code with its proofs ([ratePath.ts](../../src/engine/model/ratePath.ts)), and the state's lenders read it, but only behind the switch of the new rules, which the app never turns on (tasks 973 and 879, part of one set with [new workplaces and owners](workplaces.md) and [the bank's rate](rate.md)). It says how long people, companies, lenders and buyers of homes expect a slump and a low rate to last.

## What is wrong today

Whoever asks how long the bank's rate will stay away from its start is told: as long again as it already has. After ten years at the floor that is ten more. So a rate that stays low makes homes dearer every year without end: tried in the United States, they rise by 85% after 20 years. Today's engine only reads this rule in tests, and other numbers stand in for it elsewhere, `rate_gap_lasts_months` for one.

## The rule: one way back, and everybody reads it

**1. The country's gap closes as its slumps did.** With $y_m$ the gap of today (people out of work beyond the usual) and $\tau$ the country's own `slump_months`, people expect $s$ months from now

$$
\hat y_{m+s} = y_m\,e^{-s/\tau}
$$

How long the gap is already there plays no part.

**2. The bank does what its rule says on that way.** With $w$ the rate that would close the gap, $c$ how far the bank has gone and $T$ the months it takes:

$$
\hat w_{m+s} = w_m\,e^{-s/\tau}, \qquad \hat c_{m+s} = \hat c_{m+s-1} + \frac{\hat w_{m+s} - \hat c_{m+s-1}}{T}, \qquad \hat\imath_{m+s} = \max(\bar\imath,\ i_0 + \hat c_{m+s} + \hat p_{m+s})
$$

$\hat p$, the part for prices, fades by the bank's own smoothing. What the bank would do below its floor $\bar\imath$ counts. So the deeper the slump, the longer the rate is expected to stay at the floor, and then it comes back. $T$ is no longer the lag of `rate_on_gdp`: it is how long this country takes to answer a point of rate, from the same extra run in which the bank learns [what its rate does](rate.md#what-the-bank-believes).

**3. Each asks for the mean over their own years.** The state's lenders over the years of the loan, buyers of homes over those of theirs, builders of machines over about 20, owners over all years to come. The real rate takes off what prices are expected to do on the same way.

**4. Two clocks, and who goes by which.** What somebody loses or gains **themselves** may be gone for good: buyers went elsewhere, a trade is no longer needed. They learn that over $\tau$, as in [rule 1](workplaces.md#rule-1-a-place-is-built-when-it-is-needed-and-pays). The **country's** gap and the bank's rate go by the way back above, and nobody learns.

| | Learned over $\tau$: how long it has lasted counts | The way back: how long it has lasted doesn't count |
| --- | --- | --- |
| companies | sales of their own kind of business | the rate in the cost of capital |
| workers and owners | their pay, their profits | the rate on what they own |
| buyers of homes | the rents and pay in the place | the rate of their loan |
| the state | taxes lost and benefits paid | the interest on its debt |
| lenders | | all of it |

**The two can disagree, and that is a weak point.** After 18 years of an open gap a company takes its lost sales for lasting, and still expects the rate to come back within a few years. One kind of business can lose for good while the country recovers, but not all of them at once. We keep it, since a rate that is learned is what made homes rise without end. The other end below has no such conflict: there both last.

**5. Unions, pegs, the world.** Members of a union read the gap of the union and the path of its bank. Who holds on to another money reads that bank's path. In a run of the world there is one path for each bank.

## What it gives

Part of a move in the bank's rate that reaches a loan of ten years:

| United States | Germany | Japan | Brazil | India | studies |
| --- | --- | --- | --- | --- | --- |
| 0.26 | 0.31 | 0.36 | 0.44 | 0.27 | 0.44 (0.33 to 0.52) |

**Three of five lie below the studies, and we leave it so.** Lenders expected a rate to stay away longer than past slumps lasted. The mechanism that is missing may be that lenders are unsure. No number is changed for it.

At the floor, in the United States, where the bank can go 3.9 points down. A sum with the rule, for a bank that has gone as far as it wants to:

| It would like to go down by | It is expected to stay at the floor for | A loan of ten years gets | A machine of twenty years gets |
| --- | --- | --- | --- |
| 10 points | almost 3 years | 44% of the cut | 22% |
| 20 points | 4 years | 56% | 28% |

Next year, with the same gap, the answer is the same. With the old rule it would grow.

**What it does to the state's debt**, with nothing else of the set in. "AI stops improving", after 18 years, in % of GDP:

| | United States | Germany | Japan | Brazil | India |
| --- | --- | --- | --- | --- | --- |
| today: no cut reaches the state | 252 | 190 | 353 | 167 | 119 |
| the rate is expected to come back | 203 | 169 | 337 | 94 | 104 |
| it is expected to stay | 190 | 168 | 337 | 80 | 88 |

GDP moves by less than 0.2 points in all of them, since nobody spends less yet because the state pays less. That comes with [the rest of the rate](rate.md).

**Together with the bank that counts all who are idle** (1081), and no other new rule, the two ends nearly meet: 190 and 189 in the United States, 167 in Germany, 326 in Japan, 44 and 40 in Brazil, 104 and 88 in India. That bank wants to go so far down that its rate is expected to stay at the floor for years at either end. Brazil's fall is too good to be true: it still rests on `rate_on_gdp`, which goes with 1033.

## Where people are wrong

If the gap doesn't close, everybody expects a way back year after year and is wrong each time. That can go on in this engine, and real people would learn. We don't know how fast. So each story is also run with the other end: everybody takes today's gap and rate to last for good. The app shows the space between the two. For homes and what owners hold this end is a bound: they are worth at once what the old rule reached only slowly, 85% more after 20 years and still rising. If [owners pile up money](workplaces.md#rule-2-every-dollar-of-profit-goes-to-somebody), the other end is the likelier one, since then the rate itself has to stay low.

## Proofs it must pass

1. Without a shock nobody expects anything to move.
2. The same gap, the same rate and the same prices give the same expectation, however long they are there.
3. Away from the floor, with no part for prices, this month and all to come add up to $T\,c_m + w_m / (e^{1/\tau} - 1)$, which is close to $T\,c_m + \tau\,w_m$.
4. A longer loan gets a smaller part of the same cut, once the bank has gone as far as it wants to. Before that the rate still falls, and a longer loan may get more of it.
5. State, homes, machines and owners read one path of the rate: the same number of years gives the same mean.
6. At the floor, a larger wish never means an earlier way back.
7. **Tests, never sources.** For the United States the two we have pull apart. The 0.44 above needs a distance that lasts 53 months in all. How long gaps between central banks lasted (`rate_gap_lasts_months`) says 20, from 15 to 64. The rule gives $\tau + T$, 32. It can't meet both, and it lies between them. In Brazil it gives 56. That number goes once the worth of money reads this path too.

## What I expect

No run exists. United States, 4% of jobs lost a year for five years, output kept, homes after ten years: −27% today, +47% with the old rule for the rate. With this one, **between 0 and +15%**, and no longer higher each year while the gap stays the same.
