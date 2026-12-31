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

## How people learn that a rate stays

**Behind the switch, never in the app** (`rate: 'is learned'`, 1286). It is to take the place of the two ends above after a table of all countries. It mends F36: a state that expects its rate back for 40 years and so never takes for lasting what it saves on interest.

**What is wrong.** At one end everybody expects the rate back within a few years, and is wrong each year for as long as the story goes. At the other everybody takes the first month for the rest of time. Nobody learns at either end.

**The rule.** Of what would close the gap, $w_m$, people take a part $\ell_m$ for lasting, and learn it as they learn whether [their own income](equations.md#what-lasts-in-an-income) lasts. The rest goes the way back as before:

$$
\bar\ell_m = \ell_{m-1} \text{ cut to between } 0 \text{ and } w_m, \qquad \hat w_{m+s} = \bar\ell_m + (w_m - \bar\ell_m)\,e^{-s/\tau}, \qquad \ell_m = \bar\ell_m + \frac{w_m - \bar\ell_m}{\tau}
$$

It is cut before it is used: when a gap closes nobody expects it to open again. And $w_m$ is counted from the start, not on top of what the bank has done: it holds the help that is felt already. So a gap that is closed only because the rate is low leaves $w_m$ where it was, and what was learned with it.

$\hat c$, $\hat p$ and the floor stay as they are in part 2. $\tau$ is still the country's own `slump_months`, so there is **no new number**. That somebody learns over the time that slumps lasted is judgement, the same as for incomes.

- **Why by $w$ and not by the rate.** At the floor the rate stands still and says nothing. What the bank would do if it could says how deep the slump is.
- **Why the old rule went wrong and this one doesn't.** "As long again as it has lasted" has no end: each year homes got dearer. Here $\ell$ never goes beyond $w$. What is learned ends at "it stays", and gets there over years and not in the first month.
- **The two clocks become one.** After 18 years of an open gap a company no longer expects the rate back within a few years while it takes its lost sales for lasting. That was the weak point named above.
- **Prices go by the same part.** What a gap does to prices lasts by a share and fades by the rest. The share is learned in the same way, from that push itself, since a country without a bank of its own has no $w$. Whoever expects the gap to stay expects its push on prices to stay too. What the bank adds for prices fades as before.
- **Who reads another bank's path** gets the learned part with it. Members of a union learn from the gap of the union.

### What must hold, written before any code

1. In the first month of a gap the path is that of "comes back", to the last bit.
2. The same gap **and the same learned part** give the same path. This takes the place of 2 below and of EP2, which asks for the same path however long the gap is there. It is changed here, before anything runs, because learning is what this rule is for.
3. Where the bank has gone as far as it wants to, every mean over coming years lies between "comes back" and "it stays".
4. The longer the same gap is there, the lower the expected rate for every loan, and it comes to rest.
5. A gap that closes leaves nothing learned. A slump that is over leaves no lower rate (R8).
6. A gap that changes sides starts anew, and after one that got smaller nobody expects a later month to need more than today.
7. Without a shock nobody expects anything to move.
8. Off, and at both ends of today, every run is the same to the last bit.
9. A country in a kept world is the same as in the world (EV6) with this rule too. So the kept world has to keep the learned part.

### What I expect

- **F36.** In the United States and India the state takes what it saves on interest for lasting, spends it, and its debt comes to rest. In Brazil I don't expect it: its law leaves interest out, which is a reason of its own. Germany rests already.
- **A cut that is new** reaches a loan of ten years as today: 26% of it in the United States, against 44% in studies. This rule doesn't mend that.
- **Homes** where the rate stays at its floor get dearer over the years that people learn, up to what "it stays" gives at once.
- **The shortage** gets smaller by what is built and bought because of a rate that is believed to stay, and doesn't end by it.
- **A test held apart:** what forecasters expected of the rate in Japan and the euro area against what came. The rule should be wrong in the same direction as they were, and less so the longer it lasted. Research looks for it, and the rule was written before.

### What came

2% of jobs lost in each of three years, all output kept, the state answers over seven years, one country alone, people spend alike. What the state owes more than at the start, % of GDP, after 10, 20 and 40 years, and its move in the last five:

| | The rate comes back | It is learned | It stays |
| --- | --- | --- | --- |
| United States | 5.9 / −3.4 / −24.5, −5.6 | 8.5 / 6.1 / 3.0, −0.6 | 8.7 / 9.9 / 10.3, −0.1 |
| India | 2.0 / −0.4 / −5.0, −1.2 | 1.6 / 0.6 / 0.4, 0.0 | 1.3 / 0.4 / 0.6, 0.1 |
| Brazil | −1.3 / −18.2 / −73.0, −17.0 | −1.1 / −18.0 / −71.1, −16.2 | −0.2 / −13.6 / −58.8, −14.1 |
| Germany | 14.8 / 16.7 / 17.4, 0.0 | 14.7 / 16.7 / 17.5, 0.1 | 14.1 / 16.5 / 17.8, 0.1 |

As expected in all four. GDP in the United States ends 0.4% above the start and not 0.7% below, beyond both ends. Why it isn't between them is not traced yet.

The whole world in "AI stops improving", all output kept, people spend alike, no state that answers, after 18 years:

Each as "comes back / learned / stays":

| | Rate, points | GDP, % | Out of work, points | The money, % |
| --- | --- | --- | --- | --- |
| Brazil | −13.5 / −9.1 / −9.6 | 13.7 / 13.5 / 13.7 | 0.0 / 0.0 / 0.0 | −27 / −22 / −22 |
| Turkey | −15.4 / −8.9 / −9.7 | 15.7 / 15.6 / 15.6 | 0.1 / 0.1 / 0.1 | −31 / −25 / −25 |
| United States | −3.7 / −3.7 / −3.7 | 10.8 / 15.5 / 15.7 | 6.2 / 4.2 / 4.1 | −6 / −10 / −10 |
| Germany | −2.5 / −2.5 / −2.5 | 0.3 / 2.0 / 2.0 | 10.6 / 10.5 / 10.5 | 1 / 2 / 2 |
| Sweden | −1.3 / −1.3 / −1.3 | −10.8 / −9.8 / −9.9 | 12.7 / 12.4 / 12.5 | 10 / 12 / 12 |
| Taiwan | −2.0 / −2.0 / −2.0 | −21.3 / −20.9 / −21.0 | 14.4 / 14.3 / 14.4 | 24 / 27 / 27 |

After 18 years people have learned nearly all of it, so the world ends close to "it stays". A bank with room needs a smaller cut, since what it does is believed to last. Where banks stand at their floor little changes against "it stays", and moneys that end too dear stay so. So [the shortage](lasting-shortage.md) isn't a matter of what people expect of the rate.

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
