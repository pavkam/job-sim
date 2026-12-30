# How the bank's rate reaches people

**A design, not built yet** (task 1033, one set with [new workplaces and owners](workplaces.md) and the mended bank, 1081). Data on Brazil's loans: [Banco Central do Brasil](https://opendata.bcb.gov.br), read on 30 December 2026.

## What is wrong today

One line, `rate_on_gdp`, says that a point of rate moves GDP by 0.6% in every country. Nobody pays it and nobody gets it. In "AI stops improving", with the bank mended, Brazil's rate falls from 13.75% to almost 0, and the line alone turns GDP after 18 years from −4.3 to +4.4%.

## The rule: what is owed, what is owned, what is built

**1. Loans that are running.** A loan keeps its rate until it is renewed, or moves at once if the contract says so. Each month the borrower pays less by what the rate of the renewed part fell. Savers get less by what their bank pays them less, and the bank and its owners get less by the rest. Nothing is won or lost in total. Spending moves only because those who pay spend another part of a dollar than those who get it.

A new loan costs what the bank must earn on it. With $f$ what the bank itself pays for the money, $k$ its costs, taxes and margin, $d$ the part of loans that fail in a year and $\lambda$ what is lost of such a loan:

$$
L = \frac{f + k + d\lambda}{1 - d\lambda}
$$

So when $f$ falls by a point, a new loan gets cheaper by a little more than a point, but $k$ and the losses stay. **With the bank at 0, a loan still costs what banks add.**

**2. The state's debt.** The path of the state's interest is 879's. This rule says who gets less: banks, funds, owners abroad and the central bank, each by what they hold (`public_debt_held_by`). Today the engine leaves that out, because `rate_on_gdp` was measured with it.

**3. New places and machines.** The rate moves the cost of capital $u$ in rule 1 of [new workplaces](workplaces.md), and nothing else moves investment. What counts is the real rate that is expected over the life of the machine, about 20 years, by the path of 973. A cut that is expected to last three years moves that mean by about a seventh of the cut. For the borrowed part it is the cost of new loans. The level at the start is what buyers of companies ask for, $1/P$ (`equity_price_per_profit`), and wear. It is not `lending_rate_companies`: that differs from country to country in what it measures, and for Turkey it would make capital cost less than nothing.

**4. What people own, and what they put off.** Who isn't short of money spends the same part of their wealth, as in rule 2 of [new workplaces](workplaces.md), where the two answers to a lower return cancel. But the wealth itself, all that is still to come, is worth more when the rate is lower. A real rate that is expected to be a point lower for a year makes it worth 1% more, so they spend 1% more now. Savings that are paid at the rate of the day aren't worth more, they only earn less. So who owns homes, companies and long bonds wins, and who has money at the bank doesn't. That is one number, 1, with a range on both sides, and research has to read it. Who is short of money goes by what is left each month: 1 and 2, and their pay.

**5. Not here.** What the country's money is worth has its own rule already and isn't added again. Homes follow with 987, until then a cheaper loan doesn't make them dearer. Loans in foreign money are 995.

## What the bank believes

The bank works out how far to go from what its rate does to GDP. With the line gone, it asks the engine: before the run, the same country with a point less, held as its own rule holds it. So each bank knows its own country, and no number is given. What it can't know is that the answer changes during the story. It sees that a gap stays open and goes on, as today. Where its rate does little, it would go very far. What stops it then is its floor, a money that loses worth, and prices, and all three are there already.

## What a cut from 13.75% to almost 0 does in Brazil

**It has happened.** From October 2016 to December 2020 the bank's rate went from 14.05 to 1.90%:

| Paid on running loans, a year | Oct 2016 | Dec 2020 | Nov 2026 |
| --- | --- | --- | --- |
| all | 22.9% | 16.6% | 24.5% |
| households | 29.3% | 21.3% | 28.7% |
| companies | 16.8% | 11.0% | 17.4% |
| home loans | 9.4% | 8.4% | 9.6% |
| of all, what banks add | 14.4 | 11.7 | 15.4 |

Running loans got cheaper by half a point for each point of the bank's rate, home loans hardly at all. 44% of all loans are under rules that set their rate or their purpose. 2020 isn't a clean year, since emergency loans changed the mix. This table tests the rule and gives it no number. `loan_rate_follows` says 1.6 for Brazil: that is new loans, overdrafts among them, not all that is owed.

**How large, if it went the same way again** (a sum, no run, in % of GDP a year):

- Households owe 35% and would pay 3.2 less. Companies owe banks 20% and would pay 1.3 less.
- The state owes 93% and pays 9.6 in interest. It would save up to that much, over the years in which its loans come due (5.4 on average).
- Savers, funds and banks lose what these three win. Of the state's interest at most 12% goes abroad.

So people and companies in Brazil would **get** less, not more, unless the state spends what it saves, and today no rule of the engine makes it (877). What still pushes up are cheaper machines, wealth that is worth more, and a weaker money. A plus of 8.7 points of GDP from the rate isn't believable.

## Proofs it must pass

1. Each month all interest that moves adds up to 0 over payers and receivers, those abroad among them.
2. If everybody spent the same part of a dollar, parts 1 and 2 would move no spending at all.
3. If all loans keep their rate for good, a cut reaches no running loan. If all move at once, it reaches all in that month.
4. A cut that everybody expects to be gone next month moves investment by almost nothing.
5. A bank that never moves gives the same run as without this rule.
6. **Tests, never sources:** Brazil's cost of running loans month by month, 2016 to 2026, down and up. For the United States, the range of the studies behind `rate_on_gdp`, 0.3 to 1.5% of GDP per point.

## What I expect

No run of this rule exists. Per point of rate that fades as the bank's own rule lets it, one to two years later:

- **United States:** 0.3 to 0.9% of GDP. Most of it from wealth and machines, little from running loans if most home loans there keep their rate, which we have to look up.
- **Brazil:** less than half of that.
- **"AI stops improving" with the whole set:** Brazil's rate still falls far. GDP ends clearly below the +4.4% above. Whether it ends above or below the start I don't know.

## What goes

`rate_on_gdp`, `rate_on_gdp_slump` and the factor that was measured to match them. All that was left out because the line held it becomes a payment of its own.

## Facts we need

- How long loans still run and which part moves with the rate, by country. Brazil publishes both.
- What banks pay savers when the rate moves, and who holds the savings.
- Two of our estimates for Brazil are far off. Home loans are 31% of what households owe, we take 76% (the median of the euro area). Companies owe banks 20.3% of GDP, we take 11.6%. The first matters for 1034 too.
- The licence of these data is the Open Database License. Research decides whether tables may be taken.
