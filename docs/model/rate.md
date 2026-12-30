# How the bank's rate reaches people

**A design** (task 1033, one set with [new workplaces and owners](workplaces.md) and the mended bank, 1081). Three parts are code with their proofs, not tied into a run yet: [1, loans that are running](equations.md#loans-that-are-running), [3, what capital costs](equations.md#what-capital-costs), and [4, what owners spend](equations.md#what-owners-spend-when-the-rate-moves). The rest isn't built. Data on Brazil's loans: [Banco Central do Brasil](https://opendata.bcb.gov.br), read on 30 December 2026.

## What is wrong today

One line, `rate_on_gdp`, says that a point of rate moves GDP by 0.6% in every country. Nobody pays it and nobody gets it. In "AI stops improving", with the bank mended, Brazil's rate falls from 13.75% to almost 0, and the line alone turns GDP after 18 years from −4.3 to +4.4%.

## The rule: what is owed, what is owned, what is built

**1. Loans that are running.** A loan keeps its rate until it is renewed, or moves at once if the contract says so. Each month the borrower pays less by what the rate of the renewed part fell. Savers get less by what their bank pays them less, and the bank and its owners get less by the rest. Nothing is won or lost in total. Spending moves only because those who pay spend another part of a dollar than those who get it.

A new loan costs what the bank must earn on it. With $f$ what the bank itself pays for the money, $k$ its costs, taxes and margin, $d$ the part of loans that fail in a year and $\lambda$ what is lost of such a loan:

$$
L = \frac{f + k + d\lambda}{1 - d\lambda}
$$

So when $f$ falls by a point, a new loan gets cheaper by a little more than a point, but $k$ and the losses stay. **With the bank at 0, a loan still costs what banks add.**

**Left out while this part runs without part 4: everybody who gets less.** Savers who live on interest, and owners of banks and of bonds, have less after a cut and their spending doesn't move yet. Those who pay less and are short of money spend more at once. So alone it leans to the good side of a cut, and to the bad side of a rise. In the tables it is named so, until part 4 gives the answer of all who own something.

**2. The state's debt.** The path of the state's interest is [879's](expected-path.md). This rule says who gets less: banks, funds, owners abroad and the central bank, each by what they hold (`public_debt_held_by`). Today the engine leaves that out, because `rate_on_gdp` was measured with it.

**3. New places and machines.** The rate moves the cost of capital $u$ in rule 1 of [new workplaces](workplaces.md), and nothing else moves investment. What counts is the real rate that is expected over the life of the machine, one over the wear of the capital of companies (which fact that is stays open: `depreciation_rate` counts homes too), by [the path that everybody expects](expected-path.md) (973). A cut that is expected to last three years moves that mean by about a seventh of the cut. For the borrowed part it is the cost of new loans. The level at the start is wear and what owners and lenders ask: a safe return, the same everywhere, and something for the risk in that country, more for owners than for lenders. The rate moves the first and not the second. $1/P$ (`equity_price_per_profit`) stood here at first. It is what owners ask less the growth they expect, so it says what a company is worth and not what a machine must bring. It is not `lending_rate_companies`: that differs from country to country in what it measures, and for Turkey it would make capital cost less than nothing.

**4. What people own, and what they put off.** Who isn't short of money answers in two ways at once: which part of their wealth they spend, and what the wealth is worth. Both hang on one number, $\varepsilon$, how readily people move spending to a later year: 0.35, from 0.06 to 0.8 ([what was read](../research/owners_and_machines.md)). For each year in which the real rate is expected to be a point lower,

- who owns something that pays for good (companies, homes, land) spends $\varepsilon$% more, since it is worth more,
- who only has money at the bank spends $(1-\varepsilon)$% **less**, since it earns less and isn't worth more.

A loan or a bond with some years to run lies between. The two go in together or not at all: one alone has the wrong sign for half of the people. Who is short of money goes by what is left each month: 1 and 2, and their pay. For who isn't, 4 is the whole answer to the rate: what 1 and 2 take from savers, lenders and owners of banks must not lower their spending a second time.

**So it can go either way.** What those who aren't short of money spend a year, in % of GDP, right after a cut of the real rate by 1 point of which half is gone in three years. The rule alone, no run and without homes:

| $\varepsilon$ | Brazil | Turkey | United States | Germany |
| --- | --- | --- | --- | --- |
| 0.06 | -0.11 | -0.63 | -0.12 | -0.43 |
| 0.35 | +0.12 | -0.28 | +0.34 | -0.03 |
| 0.8 | +0.48 | +0.27 | +1.06 | +0.62 |

Neither theory nor what was read settles the sign, so a run shows all three. Looking twice as many years ahead changes nothing here. If a cut of 10 points stayed for good, owners in Brazil, the United States and Germany would have to ask for nothing for ever, and what they own would be worth more without end. Nobody can believe that, so there the rule gives no answer, and it says so. The home that somebody lives in doesn't count: it is worth more, but living in it costs as much more.

**5. Not here.** What the country's money is worth has its own rule already and isn't added again. Homes follow with 987, until then a cheaper loan doesn't make them dearer. Loans in foreign money are 995.

## What the bank believes

The bank works out how far to go from what its rate does to GDP. With the line gone, it asks the engine: before the run, the same country at rest with a point more, along a path that is set beforehand, over the two or three years that a bank looks ahead (36 months, our assumption, 24 to 36). A point *less* at rest does nothing: companies already make all they can, so more demand only makes goods short. In a slump, with people and machines idle, a cut is taken to do what a rise does at rest, the other way round. What the bank reads off is how many more or fewer are idle, the same people that it counts as its gap, not GDP. One run for each central bank, for a union with all its members together. So each bank knows its own country, and no number is given. That also says how long an answer takes. Until now two lengths of time were the lag of `rate_on_gdp`: how long the bank gives itself, and how fast people expect the rate to come back. The answer is that of a country at rest. In a slump it may be larger or smaller, and `rate_on_gdp_slump` goes with the line.

What it can't know is that the answer changes during the story. It sees that a gap stays open and goes on, as today. Where its rate does little, it would go very far. What stops it then is its floor, a money that loses worth, and prices, and all three are there already.

## What a cut from 13.75% to almost 0 does in Brazil

**It has happened.** From October 2016 to December 2020 the bank's rate went from 14.05 to 1.90%:

| Paid on running loans, a year | Oct 2016 | Dec 2020 | Nov 2026 |
| --- | --- | --- | --- |
| all | 22.9% | 16.6% | 24.5% |
| households | 29.3% | 21.3% | 28.7% |
| companies | 16.8% | 11.0% | 17.4% |
| home loans | 9.4% | 8.4% | 9.6% |
| of all, what banks add | 14.4 | 11.7 | 15.4 |

Running loans got cheaper by half a point for each point of the bank's rate, home loans hardly at all. 44% of all loans are under rules that set their rate or their purpose. 2020 isn't a clean year, since emergency loans changed the mix. The bank's rate is series 4189 of the same bank, the rate really paid, as the mean of the month. The BIS has the bank's target at 14.00 and 2.00% in the same months, which fits. This table tests the rule and gives it no number. `loan_rate_follows` says 1.6 for Brazil: that is new loans, overdrafts among them, not all that is owed.

**How large, if it went the same way again** (a sum, no run, in % of GDP a year):

- Households owe 35% and would pay 3.2 less. Companies owe banks 20% and would pay 1.3 less.
- The state owes 93% and pays 9.6 in interest. It would save up to that much, over the years in which its loans come due (5.4 on average).
- Savers, funds, banks and the central bank lose what these three win. Of the state's debt 12% is held abroad and 24% by the central bank, which belongs to the state.

So people and companies in Brazil would **get** less, not more, unless the state spends what it saves. By Brazil's law [it may not](state-answers.md) (877). What still pushes up are cheaper machines, companies and land that are worth more, and a weaker money. Who only has money at the bank spends less. A plus of 8.7 points of GDP from the rate isn't believable.

## Proofs it must pass

1. Each month all interest that moves adds up to 0 over payers and receivers, those abroad among them.
2. If everybody spent the same part of a dollar, parts 1 and 2 would move no spending at all.
3. If all loans keep their rate for good, a cut reaches no running loan. If all move at once, it reaches all in that month.
4. A cut that everybody expects to be gone next month moves investment by almost nothing.
5. A bank that never moves, and prices that nobody expects to move, give the same run as without this rule. Where the bank never moves but prices fall, a loan costs more in what money buys, by the part that is borrowed times what the tax takes off, and companies build less.
6. **Tests, never sources:** Brazil's cost of running loans month by month, 2016 to 2026, down and up. For the United States, the range of the studies behind `rate_on_gdp`, 0.3 to 1.5% of GDP per point.

## What I expect

No run of this rule exists. Per point of rate that fades as the bank's own rule lets it, one to two years later:

- **United States:** 0.3 to 0.9% of GDP. Most of it from wealth and machines, little from running loans if most home loans there keep their rate, which we have to look up. Written when $\varepsilon$ stood at 1. With 0.35 it is harder to reach. It stays, and the run decides.
- **Brazil:** less than half of that.
- **"AI stops improving" with the whole set:** Brazil's rate still falls far. GDP ends clearly below the +4.4% above. Whether it ends above or below the start I don't know.

## What goes

- `rate_on_gdp`, `rate_on_gdp_slump` and the factor that was measured to match them (`PUSH_PER_EFFECT`).
- What was left out because the line held it: what holders of the state's debt get from a move of the rate, also what banks get, which goes on to their owners and savers.
- The second stock of capital "as if the rate had never moved" in `capital.ts`. It keeps the bank from answering its own rate, so it is looked at together with 1081.

## Facts we need

- Which part of what is owed follows the bank's rate by contract, and of the rest, which part gets a new rate in a year, by country. From years alone: one over the mean years from signing to the next reset. Years still to run are something else, for loans of equal length only half of that.
- Who lent it: banks and funds here, or somebody abroad.
- What banks pay savers when the rate moves, and who holds the savings.
- Two of our estimates for Brazil are far off. Home loans are 31% of what households owe, we take 76% (the median of the euro area). Companies owe banks 20.3% of GDP, we take 11.6%. The first matters for 1034 too.
- The licence of these data is the Open Database License. Research decides whether tables may be taken.