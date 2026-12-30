# Prices, the central bank and interest rates

## In plain words

When many people lose their work, they buy less, and prices rise more slowly than they would have. A central bank that sets its own rate sees both, and cuts its rate. Cheaper borrowing makes households and companies buy a little more again. That softens the slump, but slowly: it takes about a year and a half to be felt in full.

Not every country can do this. In a currency union like the euro, one bank sets the rate for all members, so a slump in one country moves it only by that country's part of the union. A country whose currency is tied to another's, like Saudi Arabia to the US dollar, or that uses another's money, like Ecuador, takes that country's rate, whatever happens at home. In a slump of its own no cut comes. Prices still fall there, so borrowing gets dearer after inflation just when it hurts. In a slump that the other country shares, its cut arrives too, a month later. And a country without a slump gets the low rate all the same, so its people borrow and buy more.

Every country whose kind of money is known uses this block. A country without that record, or one that sets its own rate and doesn't publish it, keeps money `none`: prices stand still and the rate stays where it started. Where a country follows another's bank and nobody publishes its own rate, the run shows no rate. **Our assumption:** in a run of the world its rate begins where that of the bank it follows does, with nothing added. In a run of that country alone the level isn't known and nothing reads it. Unions whose bank holds its currency to another, like the two CFA francs and the Eastern Caribbean dollar, take that rate as a peg does.

## Prices

Every number here is a change from the start. Without a shock nothing moves, and the model needs no guess of the neutral rate.

$$
\pi_m = \pi^e_m + \kappa\,\min(\Delta u_m - n_m, k) + \Big(\frac{1 - C_m/Y_0}{1 - C_{m-1}/Y_0}\Big)^{12} - 1, \qquad \pi^e_m = \pi^e_{m-1} + \frac{(1 - a)\,\pi_{m-1} - \pi^e_{m-1}}{12}
$$

- $\pi_m$: yearly inflation in month $m$, compared with the start. $\Delta u_m$: unemployment above its start, this month.
- $n_m$: how far normal unemployment has followed it. Where unemployment stays high, people long out of work push pay and prices down less (hysteresis): $n_m = n_{m-1} + f\,(\Delta u_{m-12} - n_{m-1})$, with $f = 1 - (1 - $ `nairu_follow_speed`$)^{1/12}$. The speed is 0.1 of the gap a year (0 to 0.24), after a year, from Ball (1999, Table 5, 19 OECD countries in the early 1980s); Ball and Mazumder (2011) find the same in long-term unemployment. With it the four crises below are missed by 6.9 points in all instead of 7.6. Where unemployment rises far past the bend, the push fades only once normal unemployment has come within 5 points, so after many years.
- $\kappa$: `phillips_slope`, flat: −0.2 points of inflation per point of unemployment.
- $k$: `phillips_kink`, 5 points. Beyond it, more unemployment lowers inflation no further, because pay is seldom cut in money terms, so the curve bends. The shape is from Doser, Nunes, Rao and Sheremirov (Boston Fed WP 17-11, Table 1), who put the bend at 1.95 points in US data; Daly and Hobijn (FRBSF WP 2013-08) find the same. The 5 is **our own fit** to three crises, below. The paper's 1.95 is the low end of its range, and 20, in effect a straight curve, is the high end.
- $\pi^e$: what people expect. $a$: `inflation_anchoring`, the part of a change that they leave out, because they trust the bank's target. They follow the rest within about a year.
- Prices against their path without the shock grow by $(1 + \pi_m)^{1/12}$ a month.

### What gets cheaper

$$
C_m = C_{m-1} + \frac{p\,S_{m-1} - C_{m-1}}{24}, \qquad G_m = L_m\,\frac{C_m}{Y_0 - C_m}
$

- $S_m$: the pay of the jobs lost to the shock whose work is still done (the output kept), less what the machines doing it cost, dollars a year. It costs companies that much less to make what they sell.
- The machines cost a part of the pay they replace each year: `automation_cost_share_ai` 0.5 (0.1 to 0.9, our estimate, since no study gives it) for AI, `automation_cost_share_robots` 0.25 (0.1 to 0.72) for robots, from a robot's price over its life against the pay of factory work. The scenario says, by group and year, what share of the losses robots take (`robotShare`); without it all is AI. That money is income of the makers. The part bought abroad, `machine_import_share` (software, computers and machines, FIGARO; the import share of all that is bought where FIGARO has no row), leaves GDP and profits alike: GDP's cause "Companies pay for AI and robots. Part of that money goes to makers abroad". The part made at home stays in GDP as the makers' income, in profits. In a world run that money doesn't yet arrive in the countries that make the machines.
- $p$: `cost_price_pass_through`, 0.85 (0.55 to 1): the part of a saving in costs that reaches the prices buyers pay. Nordhaus (2008) finds at least 95% over decades; Ganapati, Shapiro and Walker (2020) 70% within a year or two; Amiti, Itskhoki and Konings (2019) 65%, large firms 55%. It comes over its lag of 24 months, the "some years" of the record. Sources in [costs_technology.md](../research/costs_technology.md).
- $C_m$: what companies give up by selling for less, dollars a year. Prices fall by $C_m/Y_0$ against what is made, and that fall is inflation like any other, for those who expect it and for the bank.
- $G_m$: pay holds in money terms, so the same pay $L_m$ buys $1/P - 1$ more where prices are $P$ of what they were. It is a part of labour income ("What companies make with fewer people costs less than it would, so the same pay buys more"), and households spend it as they spend pay. Profits are GDP less pay and what is stolen, so they are less by as much: what is made still adds up to what people and companies have.
- Not yet: benefits and pensions also buy more, the state pays less for what it buys, and buyers abroad get cheaper exports. Prices by kind of business, held by what they pay for land, energy and materials (`sector_scarce_cost_share`), are the next step. Under the money `none` prices stand still, so nothing gets cheaper there.

**Why.** The slope is small and was small even in the early 1980s (Hazell, Herreño, Nakamura and Steinsson). What differs between countries is how firmly expectations are anchored, not the slope (IMF World Economic Outlook, April 2013, chapter 3). The sources and pages are in [MONEY.md](../MONEY.md), section 2.

### Tested on real crises

The unemployment that really happened goes into the price block, and its prices are set beside the real ones (World Bank, `SL.UEM.TOTL.NE.ZS` and `FP.CPI.TOTL.ZG`). Without the crisis, prices would have risen at the bank's target of 2% a year. Japan had no target, so it gets its mean of 1992 to 1996, 0.74%. `src/engine/priceCrises.ts` works it out from `data/episodes/price_crises.csv`, for this test and for *How it works*.

| Prices at the end, against the start | Unemployment rose by at most | Real | Straight curve | Bend at 1.95 | Bend at 5 |
| --- | --- | --- | --- | --- | --- |
| Greece 2009–2016 | 20 points | +5.9% | −3.7% | +13.2% | +7.9% |
| Spain 2009–2016 | 14.8 points | +7.9% | +0.4% | +13.0% | +7.2% |
| United States 2008–2012 | 5 points | +10.7% | +6.6% | +8.3% | +6.6% |
| Japan 1998–2012 | 2 points | −3.3% | +9.0% | +9.0% | +9.0% |

- Against the path without the crisis, with the bend at 5: Greece ends 7.9% below it in the model and 9.6% below in reality, so the model falls a little less; Spain 8.5% against 7.9% and the United States 3.5% below against 0.3% above, so there it falls more; Japan 2.4% against 13.4%, the miss the other way. So a long, deep slump in the model lowers prices by about a point a year, as these crises did, and not faster.
- Over Greece, Spain and the US the bend at 5 misses by 6.9 points in all, the bend at 1.95 by 14.7 and the straight curve by 21.2.
- **Not sure:** if the path without the crisis is the inflation of the five years before, about 3.2% a year in Greece and Spain, the straight curve fits better.
- **Japan fits no version.** Its unemployment rose by 2 points at most. Prices fell because people came to expect them to, and the block holds expectations at the target.
- Greece raised its VAT and cut its minimum wage by law. Neither is in the block.

## The central bank's rule

$$
p_m = s\,p_{m-1} + (1 - s)\,\omega\,\phi_\pi\,\pi_m, \qquad c_m = c_{m-1} + \frac{\ell}{T}\Big(\omega\,\Big(\frac{y_m}{-100\,b} + h_{m-1}\Big) - c_{m-1}\Big), \qquad i_m = \max\big(i_{\text{floor}},\ i_0 + p_m + c_m\big)
$$

- $i_0$: the bank's rate at the start (`policy_rate`). $p_m$: how far prices make it move the rate, $c_m$: how far the gap does.
- $\phi_\pi = 1.5$: `rate_rule_inflation`, the Fed's rule on prices.
- The answer to the gap is worked out, not taken from a rule of thumb. $y_m$ is last month's GDP against what companies can make in normal times, as a share of GDP at the start: $y_m = \big(\Delta Y_{m-1} - (\Delta\bar O_{m-1} - \Delta\bar O^{\text{grown}}_{m-1} - \Delta\bar O^{\text{moved}}_{m-1})\big)/Y^0$. Jobs lost because companies need fewer people leave that where it was, so only customers who are missing make the bank cut. People hired beyond the start because sales rose are left out of it, and so is what their empty old places lose ([Companies](companies.md#what-companies-can-make)): they are the boom itself. Counted in, GDP could never stand above what companies can make, so the bank would only ever cut and never raise its rate again.
- $b$ is what a point of the bank's real rate does to GDP once it is felt in full, `rate_on_gdp` (−0.006 of GDP), and $T$ = 18 months is how long that takes, its lag. So a bank that sees a gap of 1% of GDP knows that it takes $1/0.6 \approx 1.7$ points of rate.
- $h_m$ is the part of the bank's help for the gap that is felt by now, bonds included. Today's GDP already holds it, so the gap without help is today's gap and that part. The bank moves to the rate that closes this over $T$. So it counts what it has ordered and nobody feels yet, goes on while the gap lasts, and comes back as the gap closes.
- In a union the gap is that of all members, of which this country is the part $\omega$, and the help reaches them all. So the bank doesn't cut until one member's gap is closed: that member keeps a part of it.
- Where the rate sits at its floor, $c_m$ is what the bank would do if it could. It never goes beyond the rate that would close the gap, so it doesn't grow with the time spent at the floor.
- The Fed's rule of thumb on the gap, `rate_rule_output_gap` ($\phi_y = 1$), is no longer in the rule. It is evidence the bank is held against: where a gap stays open, the rule of thumb holds the rate still, while the bank above goes on until the gap has closed or the floor is reached.
- What people expect of the rate over the coming $n$ years is the mean of a path: the bank's rate stays where it is away from the start while the gap lasts, as long as it took to close at last year's pace, then comes back to the start over $T$. Never below the floor. The state's interest is to read it.
- $s$: `rate_smoothing`, 0.85 a quarter, so $0.85^{1/3}$ a month: the Fed's inertial rule.
- $\omega$: how much this country's own slump moves the rule: 1 with its own bank (`target`), its part of the union's GDP in a union (`union_gdp_weight`), 0 with a peg.
- In a run of the world the bank of a union sees all its members in the run together, each by its $\omega$, as they were a month before, and all of them get the same rate. Every member has a copy of the same bank, and all copies see the same. Members that aren't in the run stay as they were.
- Who holds on to the dollar or the euro, or pays with it, gets the change of that bank's rate a month later, its bonds and what people expect of it included ([banks.ts](../../src/engine/banks.ts), proofs G9 and G10). In a run of that country alone nothing moves the rate.
- $i_{\text{floor}}$: `rate_floor`, 0. Below it both parts are kept as a wish, so the rate stays low for longer afterwards.
- Below the floor, buying bonds stands in for up to `qe_points` (1.2 points) of the cut, through long rates only.
- Where inflation already stands above what people expect, by $x$ in points of the start's inflation $\pi_0 - \pi^e_0$ plus the change $\pi_m$, the bank cuts for the gap only at the pace $\ell = 1 - h^2(3 - 2h)$ with $h = \min(1, \max(0, (x - f)/f))$, $f$ = `rate_unemployment_fade`, 1 point: in full up to one point above, not at all from two (Brazil 2015 to 2017), smoothly between, so that a country near either end doesn't jump when prices move a little. The width, one point of inflation, is `rate_unemployment_fade` as fitted to Brazil 2015 to 2017 (0.5 to 2 points). It is narrow on purpose: a bank whose inflation is well above what people expect holds its rate, and cuts once a slump has brought inflation down. So in a country in between, as Brazil, a larger shock lowers inflation more and makes the bank cut more than in proportion: twice the shock is not twice the effect. This holds for cuts only. Raising its rate in a boom costs a bank none of its word, so there $\ell = 1$.

## Prices of the start, or money of the month

Every amount of a run is in prices of the start, as GDP is: what it buys, not how many dollars it is. Only debts are fixed in money, and that is where falling prices weigh.

### Debts, owed in money

- **The state's debt** weighs more when prices fall: each month the debt of last month grows by $P_{m-1}/P_m - 1$, a cause of its own, "prices". The deficit alone is the cause "balance", so the deficit is still the change in debt less that part (proof C12).
- **Home loans** stay what they were in money while a home is worth its price of the day, $(1 + h_m)\,P_m$. A fall of prices sinks homes under their loans as a fall of their own price does, by `mortgage_default_unemployment` and `price_fall_alone`: the cause "prices" of unpaid home loans. Unpaid loans go on to bad loans and tighter credit as before.
- **Households that owe** pay more of what they have when prices end lower than they expected, and cut more than those owed to them spend more: consumption moves by `fisher_consumption_elasticity` 0.05 (0 to 0.12) per share of the price level, $0.05\,(P_m - 1)\,C_0$. Auclert (NBER w23451, Table 3) measures this whole effect in Italy (0.07) and the United States (0.02 and 0.11); in his words a 1% higher price level "raises consumption today by no more than 0.1%".
- Not yet: company debt (`company_debt_payment_rate`, `company_debt_service_ratio`), which weighs more against falling sales.

| Series | In | Why, and what its evidence measured | Where the code turns one into the other |
| --- | --- | --- | --- |
| GDP, capacity, household spending, investment | prices of the start | national accounts in constant prices; the crises compare constant-price GDP (`NY.GDP.MKTP.KD`) | nowhere: nothing in the model is in money of the day |
| Average pay, pay by group, labour income | prices of the start | the wage curve compares regions in the same year, so it moves real pay. The slack part of inflation moves money pay and prices alike and leaves it as it is. Where companies sell for less what they make with fewer people, pay holds in money and buys more: its part "prices" | `limits.ts` takes the rise of prices out of the pay that crises recorded in money, to compare like with like. Nothing divides the model's pay by prices |
| Profits | prices of the start | GDP less pay and what is stolen, so less by what pay gains from cheaper goods | none |
| Taxes, benefits, health, policing, other spending of the state | prices of the start | rates and shares of real bases; benefits replace a share of real pay. Benefits and pensions fixed in money would buy more when prices fall: not yet | none |
| Interest the state pays | money | each loan at the rate of its day; what inflation takes from added debt is a part of the debt, not of the interest | `stateDebt.ts` |
| The state's debt | share of GDP, from real balances | fixed in money: it weighs $1/P$ more when prices fall to $P$ | `state.ts`, its cause "prices" |
| Prices | against the same country without the shock | the Phillips curve and cheaper goods, above | `money.ts` |
| The central bank's rate | a share a year, in money | the bank sets it so | `money.ts`: the real rate is the rate less what people expect prices to do |

## What the rate does to demand

$$
r_m = i_m - b_m - i_0 - \pi^e_m, \qquad F_m = F_{m-1} + \frac{100\,r_m\,s_m - F_{m-1}}{6}, \qquad \text{push}_m = c\,\beta\,F_m\,Y_0
$$

$$
s_m = 1 - (1 - \sigma)\,\min\!\Big(1,\ \max\!\Big(0,\ \frac{u_m - u_{m-12}}{0.005}\Big)\Big)
$$

- $r_m$: the real rate against the start, after bond buying $b_m$. $F_m$: how much of it is felt, in points, within about six months.
- $\beta$: `rate_on_gdp`, −0.6% of GDP per point. $Y_0$: GDP at the start.
- $s_m$: in a slump money pushes less (Tenreyro and Thwaites 2016). $\sigma$ = `rate_on_gdp_slump`, 0.6, in full where unemployment rose by half a point or more over the past year, and gradually below that, so that a tiny rise doesn't start a cycle of its own.
- $c = 0.6$: a rate held a point higher would otherwise cost the US 1.0% of GDP after 18 months, because what people buy less costs jobs, which cost spending again. With it, the model gives 0.60% after 18 months and 0.66% after two years. Iacoviello and Navarro find about 0.7% after two years for the US.
- The push is split between household spending (`byRate`) and investment (`byRateInvesting`), by their shares at the start. In the books it is the reason "Borrowing costs more after inflation, so people buy less" or "Borrowing is cheaper, so people buy more".

## Example

Tested by switching the three countries on in a copy of the code, on 29 December 2026, before the curve had its bend and before the rule that holds the bank back where prices already rise fast: a tenth of all jobs lost in 2026 and 2027, half the output kept. It is still to be measured again with the code as it is now.

| | GDP after 5 years | Unemployment after 5 years | Rate |
| --- | --- | --- | --- |
| United States, money `none` | −6.5% | 13.6% | 3.875% throughout |
| United States, `target` | −5.5% | 12.5% | 0 from the second year |
| Germany, money `none` | −5.0% | 11.6% | 2.5% throughout |
| Germany, `union` (28% of the euro area) | −5.0% | 11.1% | 0 from the second year |
| Saudi Arabia, money `none` | −5.0% | 11.3% | 4.5% throughout |
| Saudi Arabia, `peg` | −5.0% | 11.4% | 4.5% throughout |

In Germany and Saudi Arabia GDP is held by what can still be made, so cheaper money moves jobs but hardly output.

## What it leaves out, for now

- **Prices far out are less sure than the rest.** With jobs that never come back, prices fall below their path for many years. Against the year before, with the rise people expect, that is at worst about −0.3% a year in the United States in the robots story, and −0.8% in Germany. Japan had −0.28% a year from 1999 to 2012 and −1.35% in 2009 (World Bank `FP.CPI.TOTL.ZG`): no country has had it so long, and a bank or a government would probably act before. The (i) of prices says so.
- Pay that hardly falls in money terms, and shortages that raise prices (`shortage_inflation`) come in later landings, as do home loans, home prices and the value of the currency.
- A basket (`basket`) or another country's currency (`dollarised`) works like a peg: the rate comes from abroad, and a slump here doesn't move it. The bank followed is that of the dollar or the euro, or the one that the fact `anchor_currency` names (India, South Africa, Australia, Switzerland, Hong Kong). For a basket, and where no such fact is known, nobody says whose bank to follow, so the rate stays also in a run of the world.
- **The seven real crises don't test it.** With the jobs of each crisis given and two to six years, every figure was the same with money and without it, to three decimals, when this was measured before money was switched on. The rule is checked on Brazil's rate in 2015 to 2017 instead: run on the real inflation and unemployment it gives 13.6%, 13.8% and 6.2% at the end of each year, against the real 14.25%, 13.75% and 7%.
- **No currency yet.** A slump that makes the currency fall raises the prices of what comes from abroad and holds the bank back. Brazil in 2015 raised its rate while unemployment rose for that reason. Here only inflation that already stands high at the start can hold it back. It is on the list for later.
- **A point of rate moves every country the same.** Where few people and companies borrow from banks, a cut should help less. Mishra and Montiel (IMF WP 12/143, p. 6) say that link "is likely to be weak" when the formal financial sector is small, but give no size. Brandão-Marques and others (IMF WP 20/35, abstract) find that a modern framework "matters more for monetary transmission than financial development". Without a number, no country is scaled by its credit. This is open.

## In the code

`src/engine/model/money.ts`: `beginMoney`, `readMoneyRules`, `PUSH_PER_EFFECT`. The month calls it in `moveMoney`, after work is counted ([The month](month.md)). A currency is an object that brings its rule: `src/engine/model/currency.ts` has the kinds (own, shared, following, still), `src/engine/model/centralBank.ts` what their banks do (`leansAgainst`, `follows`, `holds`, `CLOSE_WITHIN`, `FELT_WITHIN`). Which one a country has is in its definition, `src/engine/model/define.ts`. Its fact, `monetary_regime`, comes from the IMF's table of exchange rate arrangements as of April 2026.
