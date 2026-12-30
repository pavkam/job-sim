# What the state does with money it saves or lacks

**A design.** Its rule stands alone in [stateAnswers.ts](../../src/engine/model/stateAnswers.ts) with [its proofs](../../src/engine/proofs/stateAnswers.test.ts), and no run uses it yet (task 877). The order in which a state pays for a loss (its fund, its lenders, itself), how much and how fast is in [state_saves.md](../research/state_saves.md). This page adds what the law says when interest falls, who gets the money, and Brazil's own rule.

## First the law: does its limit count interest?

| What the law limits | The state saves interest | It loses taxes | Where |
| --- | --- | --- | --- |
| Spending **without** interest | It may not spend it. It borrows less | It borrows more, until the limit itself moves | Brazil's federal state. Every member of the EU: each plan has a path for spending without interest |
| The deficit, interest **in** it | Room: it may spend it or lower taxes, once it stands at its limit | It has to cut, but for what the slump explains | India, Nigeria. In Germany, Sweden and Romania the national law says so, and the EU's path is tighter |
| Debt | Room, once it stands at its limit | It has to cut, once it stands at its limit | Kenya, India, central Africa, the eastern Caribbean |
| Nothing we could read, or a sum in dollars | theory, below | theory, below | the United States, Norway but for its fund, Britain, and 59 countries whose law nobody has read yet |

Where several apply, the tightest counts.

- **EU.** Its path counts ["government expenditure net of interest expenditure"](http://publications.europa.eu/resource/celex/32024R1263) and of new tax measures (Art. 2), and every member's plan must have one (Art. 11 and 13). So who lowers taxes has to spend less by as much. The path rests on where debt is heading (Art. 6), so what a state saves in interest gives room with its next plan. That last step is our reading.
- **Brazil.** The limit is on [primary spending](https://www.planalto.gov.br/ccivil_03/leis/lcp/lcp200.htm) (Art. 3). The law also asks for a yearly target for the balance without interest, until debt over GDP stops rising. Interest isn't in that either, so while the target binds, taxes can't fall because interest does. The targets in the draft budget laws: 0.25% of GDP in 2026, 0.5 in 2027, 1, 1.25 and 1.5 by 2030, each give or take 0.25. We haven't checked whether the laws passed unchanged.

**Brazil's rule in numbers** (`spending_growth_limit`). After prices, spending of the federal state may grow by 70% of the growth of its income, at least 0.6% and at most 2.5% a year. With $g$ the trend (2.5%) and $\Delta g$ what the story takes from the growth of its income:

$$
\Delta(\text{growth of spending}) = \mathrm{clamp}\big(0.7\,(g + \Delta g)\big) - \mathrm{clamp}(0.7\,g)
$$

So a loss slows spending by at most 1.15 points a year. If it lasted 18 years, spending would be about 18% lower than without the story. In the year after a missed target 70% becomes 50%. The states and cities of Brazil aren't in this law.

## Then theory, for what the law leaves open

A state that can't owe more for ever spends in the end what it takes. It changes spending and taxes only by what **lasts**, and lets debt carry what passes, or it would have to turn them up and down with every slump. So:

- Lost taxes and benefits are learned as lasting over `slump_months`. Interest goes by [the path that everybody expects](expected-path.md#the-rule-one-way-back-and-everybody-reads-it), and only as loans come due. A cut that is expected to end in three years pays back debt.
- What lasts is closed over $H$ years, by law or 3 (1 to 7), up **and** down. Taxes and each kind of spending move in proportion to their size.

**Habit.** Law and theory say where a state ends, habit says how fast it gets there. For $H$ = 3 the United States would save 10.6% of GDP a year after 18 years. In 95 of 100 years rich states saved no more than 2.6 points more than the year before, and 3 of 4 countries no more than 10.5 in one effort. So the app shows a second run where the state moves only as states did, about half as much, and says that no such effort is usual.

## Who gets it

Every dollar goes one of three ways, and each has another receiver:

| The state | Who gets it | What they do with it |
| --- | --- | --- |
| borrows less, or pays back | its lenders: banks, funds, savers, abroad | nobody is richer. They own money in place of a loan to the state, and look for something else to buy |
| lowers taxes | who pays each tax | they spend by their own rule |
| spends more | those who get benefits, the state's employees, companies it buys from | income and jobs |

The first moves GDP only through the rate and what people own. The other two move it at once. **So the same cut in interest does little in Brazil and the EU, by law, and more where the law leaves room.**

## Brazil, put together

If the bank's rate stayed near 0 until every loan had come due, the state would pay 9.6% of GDP a year less. Banks and funds hold 64% of that debt and would lose 6.1. Lenders abroad hold 12% and lose 1.2. The central bank holds 24%: its 2.3 go from one pocket of the state to the other, less what it saves on the money that banks keep with it.

**It will be less than that.** By the path above, lenders expect the rate to come back, so a new loan of 5.4 years gets only a part of the cut. But much of the debt doesn't wait for that. The central bank says that one point, held for a year, moves gross debt by 0.49% of GDP ([its report of 30 November 2026](https://www.bcb.gov.br/estatisticas/estatisticasfiscais), p. 3). So about 58% of what it counts as debt pays the rate of the day, and a cut of 13.7 points would save about 6.7% of GDP a year almost at once. The engine doesn't know that yet: it treats every loan as fixed until it comes due.

By law none of it comes back as spending or as lower taxes while the target binds. It lowers the debt, which stands at 93% of GDP. A law can be changed, and the page of a run says that it takes this one as it stands.

## Proofs it must pass

1. Without a shock no state answers.
2. What the state saves is what it borrows less, takes less and spends more, to the dollar and in every month. Each has a receiver.
3. Where the law limits spending without interest, less interest alone moves neither taxes nor spending.
4. Both ways: a gain and a loss of the same size, both lasting and away from any limit, give answers of the same size.
5. It comes to rest for $H$ from 1 to 7. Saving first lowers GDP, so debt over GDP may rise at first.
6. Norway and Romania come out different, for the reasons on [the page of the rule](../research/state_saves.md).
7. **Tests, never sources:** states saved 0.034 for each point of debt, and 0.57 of last year's saving carried over.

**Where they stand.** The rule alone passes 1, 3, 4, 5 and the sums of 2, for a hundred drawn states each. With a loss $L$ that stays, learned over $l$ months and closed over $h$, and interest above growth of $r$ a year, a state ends up owing $L\,(l + h - 2) / (12 - (h - 1)\,r)$ more, and its books close. **Neither passed nor failed yet:**

- That each dollar has a receiver (the second half of 2). Only a run can show it.
- 6 and 7. They need countries, and 6 needs the fund.
- What the rule leaves out so far: the fund and the order in which it pays before lenders and cuts, the limits on the deficit and on debt from the table above, and how far a state stands from its limit.

**What goes in when it is tied into a run**

- **The news of the month before.** The books of the state close last in a month, so it answers a month late.
- **Interest net of the central bank:** what the state pays its own central bank comes back to it.
- **Interest that lasts:** its debt times the move that lenders still expect once all loans of today have come due. With loans of $T$ years and an average move $m(T)$ over $T$ years, that is $2\,m(2T) - m(T)$. It is 0 where the rate is expected back by then.
- **Interest that growth doesn't cover:** added debt times the rate less `trend_growth_real`, less what prices wear away.
- **What it pays more** holds benefits, care and police. Help that the user of the app chose counts too: somebody has to pay for it. A bank saved once is new debt.
- **Its own answer stays out of the taxes it lost.** What its cuts do to jobs, and so to taxes, is real and stays in.

Two things a run can't do yet: change benefits during a run, and change a tax during a run so that those who pay it have less to spend.

## What I expect

No run exists. In "AI stops improving", with everything else as today, against a state that never answers:

- **United States:** the state lacks far more than it saves, so it cuts and taxes. GDP ends lower, and the state's debt rises by much less than it does today (from 124 to 252% of GDP).
- **With owners who [pile up money](workplaces.md#rule-2-every-dollar-of-profit-goes-to-somebody):** worse than without this rule. A state that closes its books is one borrower less for what they save, so GDP falls until they save less. With owners who spend it all this doesn't happen.
- **Brazil:** spending grows more slowly year by year, so GDP ends lower as well, but with a delay.

## What is missing

- Whether spending of today stands at its limit, country by country. We know the limits, not how far away each is.
- How much of each state's debt follows the rate of the day. We have it for Brazil only.
- Tax cuts and more spending in proportion is our simplification. No law says it.
