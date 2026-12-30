# When a state saves: the fund, the lenders, the cut

30 December 2026. The rule and its place in the engine are in [the plan for the state's budget](../model/state-budget-plan.md#4-when-a-state-saves). This page adds what that section lacks: in which order a state pays for a loss, what the rules of its fund and its debt say, and what we expect to see. Nothing here is built yet, and no number below was chosen by a past crisis.

## The rule

A state that loses income has three ways to pay, in this order.

1. **Its fund**, as far as the fund's own rule allows. The size of the fund alone says little.
2. **Lenders**, up to the limit in the law, or as long as somebody lends.
3. **Itself**: it spends less and taxes more, until its books close for good.

$$
s^* = \underbrace{L}_{\text{lasting loss a year}} + \underbrace{(r - g)\,(D - D_0)}_{\text{interest that growth doesn't cover}} - \underbrace{A}_{\text{what the fund's rule allows more}}, \qquad \frac{ds}{dt} = \frac{s^* - s}{H}
$$

- $s$: what the state saves a year against the start, in points of GDP. $L$: what it loses for good, without the part that only the slump explains. $D$: what it owes. $r$ and $g$: the rate on its debt and the growth of GDP, both with inflation.
- **Why it ends there.** A debt that grows for ever is paid by nobody, so in the end a state can't spend more than it gets. That is accounting. It works both ways: where a shock improves the books, taxes fall or spending rises.
- $H$: how many years it takes. By law where the law says it: 4 to 7 years in the EU (`budget_rule_years`). Elsewhere it is **the one behaviour number**: 3 years, from 1 to 7. Three is how far Kazakhstan's budget looks ahead, 7 the EU's longest plan. It is marked as ours.
- **What is cut**: each kind of spending and each tax in proportion to its size in that country. Oil income is no tax that can be raised, so Iraq must cut spending where Germany can also tax. Romania's law names its own order, see below.

## Whose fund pays, and how much of the oil income goes in

Made by `scripts/data/economy_fund_rules.mjs`: 17 countries, each record with the words of its source. Most have one source only, read by one person.

| | Fund, % of GDP | Held abroad | What goes in | What may come out | Out for each dollar of oil income in |
| --- | --- | --- | --- | --- | --- |
| Norway | 386 | all | all of the state's oil income | about 3% of the fund a year, on average | 0.87 (2026, plan) |
| Kuwait | 636* | nearly all* | only a surplus, since 2020 | since September 2026 loans, at most 10% of the fund in all | |
| Abu Dhabi | 228* of the Emirates' GDP | 78% or more* | what the budget doesn't need | what the state asks for | |
| Qatar | 244* | not known | what the budget doesn't need | emergencies only, never used so far | |
| Azerbaijan | 83 | all | all of the state's part of the oil | what the budget of the year says | 1.41 (2025) |
| Kazakhstan | 17 | all of the part we count* | all taxes of oil companies but export duties | a transfer by rule, and one for projects | 1.16 (2027, plan) |
| Timor-Leste | 979 | 95% or more* | all | 3% a year as a guide, parliament may take more | |
| Guyana | not known | all | all | up to a limit by what came in the year before | 0.62 (2024) |
| Trinidad and Tobago | 23 | not known | what oil brings above plan | the smaller of 60% of the shortfall and 25% of the fund | |
| Russia | 5 | not known | oil income above 59 dollars a barrel | all that is missing below that price | |
| Nigeria | not known | not known | what oil brings above plan | in hard times, from the smallest of three funds | |
| Oman | 48 | 37% | a surplus | what the budget of the year says | |
| Botswana | 10 | all | what the reserves don't need | the state's own part | |
| Libya | 145*, much of it frozen | mostly | a surplus | no rule found | |
| Singapore | 116* | all | a surplus, no oil | half of the expected return | |
| Algeria | 0 | | oil income above the price in the budget | the shortfall, but it is empty | |
| Iraq | none | | | | |

\* An estimate.

- **What a fund does when oil gets cheaper follows from the kind of rule.** Where the budget gets a fixed sum or a share of the fund (Norway, Azerbaijan, Kazakhstan), a loss of oil income reaches the budget only slowly, through a smaller fund. Where only a surplus goes in (Kuwait, Abu Dhabi, Qatar, Oman), the budget feels it at once.
- **Azerbaijan and Kazakhstan take out more than oil brings in.** Today only what the funds earn covers the rest.
- **Saudi Arabia** has 8% of GDP at its central bank, no rule that we found, and plans to [borrow and keep that](https://www.mof.gov.sa/documents/d/group-328541/bud-2027-eng-final). Its large fund (71% of GDP) is mostly invested at home and is no buffer.
- **Chile's rule is not read yet**: the ministry's pages turned our reader away for now.

**A fund abroad also holds up the money.** Oil income that goes straight into a fund abroad never buys the country's own money. When it falls, less is put abroad, and nobody sells the money for it. The same holds when a fund abroad pays the budget: it sells foreign money and buys its own. So what a state loses should weaken its money only by the part that no fund abroad covers. For Norway that is close to nothing at first, for Algeria all of it. The part that oil companies lose is apart from this and weakens the money in both.

## Who lends when there is no fund

- **Romania** owes 59% of GDP. [Its law](state_budget.md#rules-on-debt-and-deficit) freezes public pay above 50% and social assistance above 55%, and above 60% debt must fall. By its words both freezes hold today, but it allows exceptions, and the government is changing it. The EU's rules on deficits come on top. 53% of its debt is in foreign money.
- **Algeria** has no fund and no foreign lenders: its central bank holds 42% of the debt, banks 54%, lenders abroad under 1%. The next dollar can only come from its own banks or its central bank.
- **Iraq** is the same: 9% abroad, and its money is tied to the dollar, so the central bank can't simply make more.
- **The United States and Norway** have no limit as a share of GDP.

**Where a state can't save that much.** The table below asks for more than states ever did. Then something else gives, and the money that the debt is in decides what. Nothing of this is built.

- **Its own money, with its own central bank** (the United States, Norway, India, Algeria): it can always pay. If it neither saves nor finds lenders, its bank makes the money. Prices rise, the money falls, and lenders are paid in full with money that buys less.
- **Its own money, tied to another** (Iraq, Saudi Arabia): it can do that only by giving up the tie. Until then it is as below.
- **Money that it can't make** (Germany and all of the euro area, and the 53% of Romania's debt in foreign money): it stops paying in full, or others pay for it.

**What we tried and dropped.** We asked how much debt a state could add until its interest outgrows its economy. That gave Algeria 300% of GDP and Nigeria 820%. It compares old, often cheap debt with growth in home money, and uses a rate rise measured in rich countries. So it is no limit.

## What we expect, written down before it is built

By hand, from an early run in which AI takes over work fast, without the effect of saving on the economy. These losses will change. The order of the countries matters, not the decimals.

| | Lost a year after 5, 10, 18 years, % of GDP | Added debt by year 18 if nobody answers | Saved a year after 5, 10, 18 years by the rule | Added debt then |
| --- | --- | --- | --- | --- |
| Norway, no use of the fund beyond its rule, 7 years | 5.4, 13.1, 15.4 | 173 | 1.5, 5.7, 11.7 | 81 |
| Romania, 4 years | 2.9, 6.4, 9.8 | 95 | 1.1, 3.9, 8.0 | 32 |
| Germany, 4 years | 4.6, 11.4, 14.9 | 156 | 1.9, 6.8, 12.8 | 50 |
| Algeria, 3 years | 2.9, 6.9, 7.4 | 89 | 1.5, 4.7, 7.1 | 21 |
| Iraq, 3 years | 6.2, 11.9, 9.2 | 144 | 3.1, 8.6, 9.9 | 29 |
| United States, 3 years | 3.1, 8.4, 11.9 | 118 | 1.5, 5.6, 10.6 | 31 |

- **Algeria and Iraq cut first and by most of what they lose**, more of it in spending than others, because they tax little beside oil. GDP and jobs there must come out worse than in a run where nobody saves.
- **Norway saves too, but later.** Its rule and not its wealth decides: the fund could pay all of it for more than 18 years, but may give only its return. Most of what it loses is tax on pay, not oil. What the state loses of oil hardly weakens its money.
- **Romania freezes public pay and social assistance at once**, then saves over four years.
- **Azerbaijan's fund** would last about 13 years if it paid the whole loss, Kazakhstan's 8, Russia's 4. Then they are where Algeria is on the first day.

## Tests, never inputs

- In the past, states saved 0.034 points for each point of debt, and 0.57 of last year's saving carried over ([fiscal_reaction.md](fiscal_reaction.md)). In the table that gives about half of our rule after ten years: 2.8 points in Norway, 1.4 in Romania, 1.7 in the United States. **So our rule asks for more than states did.** Their losses were smaller and mostly passed, and ours last. The app should show both.
- Rich states never saved more than 2.6 points in one year (95 of 100 years) or 10.5 in one effort (3 of 4 countries). The rule stays below the first everywhere in the table, and goes beyond the second in Norway, Germany and the United States. Then the (i) must say that no such effort is usual. Both numbers come from 35 rich states and say little about Algeria or Iraq.
- Oil sellers after 2014, when the price of oil halved, are the test to add: who drew on a fund, who cut, whose money fell.

## What building it needs

1. **Taxes come first in the plan.** If saving is built before them, a country with steep income taxes loses too little here, and so saves too little.
2. The state's loss split into what lasts and what the slump explains, as for exports.
3. How many years ahead each country's budget plans. The rules of the funds are in the data (`swf_in_rule`, `swf_out_rule` and their numbers).
4. **A check that it comes to rest**: saving lowers GDP, and so at first raises debt over GDP. It must settle at both ends of $H$.
