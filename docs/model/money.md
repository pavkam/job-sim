# Prices, the central bank and interest rates

## In plain words

When many people lose their work, they buy less, and prices rise more slowly than they would have. A central bank that sets its own rate sees both, and cuts its rate. Cheaper borrowing makes households and companies buy a little more again. That softens the slump, but slowly: it takes about a year and a half to be felt in full.

Not every country can do this. In a currency union like the euro, one bank sets the rate for all members, so a slump in one country moves it only by that country's part of the union. A country whose currency is tied to another's, like Saudi Arabia to the US dollar, takes that country's rate. There, prices still fall, so borrowing gets dearer after inflation just when it hurts.

Every country whose kind of money is known uses this block. A country without that record, or without a known central bank rate, keeps money `none`: prices stand still and the rate stays where it started, as the model always did. Unions whose bank holds its currency to another, like the two CFA francs and the Eastern Caribbean dollar, take that rate as a peg does.

## Prices

Every number here is a change from the start. Without a shock nothing moves, and the model needs no guess of the neutral rate.

$
\pi_m = \pi^e_m + \kappa\,\min(\Delta u_m, k), \qquad \pi^e_m = \pi^e_{m-1} + \frac{(1 - a)\,\pi_{m-1} - \pi^e_{m-1}}{12}
$$

- $\pi_m$: yearly inflation in month $m$, compared with the start. $\Delta u_m$: unemployment above its start, this month.
- $\kappa$: `phillips_slope`, flat: −0.2 points of inflation per point of unemployment.
- $k$: `phillips_kink`, 5 points. Beyond it, more unemployment lowers inflation no further, because pay is seldom cut in money terms, so the curve bends. The shape is from Doser, Nunes, Rao and Sheremirov (Boston Fed WP 17-11, Table 1), who put the bend at 1.95 points in US data; Daly and Hobijn (FRBSF WP 2013-08) find the same. The 5 is **our own fit** to three crises, below. The paper's 1.95 is the low end of its range, and 20, in effect a straight curve, is the high end.
- $\pi^e$: what people expect. $a$: `inflation_anchoring`, the part of a change that they leave out, because they trust the bank's target. They follow the rest within about a year.
- Prices against their path without the shock grow by $(1 + \pi_m)^{1/12}$ a month.

**Why.** The slope is small and was small even in the early 1980s (Hazell, Herreño, Nakamura and Steinsson). What differs between countries is how firmly expectations are anchored, not the slope (IMF World Economic Outlook, April 2013, chapter 3). The sources and pages are in [MONEY.md](../MONEY.md), section 2.

### Tested on real crises

The unemployment that really happened goes into the price block, and its prices are set beside the real ones (World Bank, `SL.UEM.TOTL.NE.ZS` and `FP.CPI.TOTL.ZG`). Without the crisis, prices would have risen at the bank's target of 2% a year. Japan had no target, so it gets its mean of 1992 to 1996, 0.74%. This is the test in `src/engine/model/money.crises.test.ts`.

| Prices at the end, against the start | Unemployment rose by at most | Real | Straight curve | Bend at 1.95 | Bend at 5 |
| --- | --- | --- | --- | --- | --- |
| Greece 2009–2016 | 20 points | +5.9% | −7.6% | +13.2% | +7.9% |
| Spain 2009–2016 | 14.8 points | +7.9% | −3.9% | +13.0% | +6.9% |
| United States 2008–2012 | 5 points | +10.7% | +6.1% | +8.3% | +6.1% |
| Japan 1998–2012 | 2 points | −3.3% | +6.9% | +6.9% | +6.9% |

- Over Greece, Spain and the US the bend at 5 misses by 7.6 points in all, the bend at 1.95 by 14.8 and the straight curve by 29.9.
- **Not sure:** if the path without the crisis is the inflation of the five years before, about 3.2% a year in Greece and Spain, the straight curve fits better.
- **Japan fits no version.** Its unemployment rose by 2 points at most. Prices fell because people came to expect them to, and the block holds expectations at the target.
- Greece raised its VAT and cut its minimum wage by law. Neither is in the block.

## The central bank's rule

$$
w_m = s\,w_{m-1} + (1 - s)\,\omega\,\big(\phi_\pi\,\pi_m + \phi_y\,y_{m-1}\big), \qquad i_m = \max\big(i_{\text{floor}},\ i_0 + w_m\big)
$$

- $i_0$: the bank's rate at the start (`policy_rate`). $w_m$: how far it wants to move it.
- $\phi_\pi = 1.5$: `rate_rule_inflation`. $\phi_y = 1$: `rate_rule_output_gap`. These are the Fed's balanced-approach rule. Its gap is GDP against what companies can make: jobs lost because companies need fewer people leave that where it was, so only customers who are missing make the bank cut.
- $s$: `rate_smoothing`, 0.85 a quarter, so $0.85^{1/3}$ a month: the Fed's inertial rule.
- $\omega$: how much this country's own slump moves the rule: 1 with its own bank (`target`), its part of the union's GDP in a union (`union_gdp_weight`), 0 with a peg.
- $i_{\text{floor}}$: `rate_floor`, 0. Below it the wish $w_m$ is kept, so the rate stays low for longer afterwards.
- Below the floor, buying bonds stands in for up to `qe_points` (1.2 points) of the cut, through long rates only.
- Where prices already rise well above what people expect, a bank that cut for a slump would lose its word. So it leans on the gap in full up to `rate_unemployment_fade` (1 point) above, less beyond, and not at all from twice that. Above is the inflation of the country now less what people expect for the years ahead (`inflation_expected`). This is our own fit to Brazil in 2015 to 2017.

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

- **Prices far out are less sure than the rest.** With jobs that never come back, prices fall about 1.2% a year below their path for as long as the slump lasts. That is more than Japan had for long. Nothing reads the price level yet: debts and pay stay in today's money.
- Pay that hardly falls in money terms, what companies save on pay reaching prices (`cost_pass_through`), and shortages that raise prices (`shortage_inflation`) come in later landings, as do home loans, home prices, the currency and the US rate in a world run.
- A basket (`basket`) or another country's currency (`dollarised`) works like a peg: the rate comes from abroad, and a slump here doesn't move it.
- **The seven real crises don't test it.** With the jobs of each crisis given and two to six years, every figure was the same with money and without it, to three decimals, when this was measured before money was switched on. The rule is checked on Brazil's rate in 2015 to 2017 instead: run on the real inflation and unemployment it gives 13.6%, 13.8% and 6.2% at the end of each year, against the real 14.25%, 13.75% and 7%.
- **No currency yet.** A slump that makes the currency fall raises the prices of what comes from abroad and holds the bank back. Brazil in 2015 raised its rate while unemployment rose for that reason. Here only inflation that already stands high at the start can hold it back. It is on the list for later.
- **A point of rate moves every country the same.** Where few people and companies borrow from banks, a cut should help less. Mishra and Montiel (IMF WP 12/143, p. 6) say that link "is likely to be weak" when the formal financial sector is small, but give no size. Brandão-Marques and others (IMF WP 20/35, abstract) find that a modern framework "matters more for monetary transmission than financial development". Without a number, no country is scaled by its credit. This is open.

## In the code

`src/engine/model/money.ts`: `beginMoney`, `readMoneyRules`, `PUSH_PER_EFFECT`, `FELT_WITHIN`. The month calls it in `moveMoney`, after work is counted ([The month](month.md)). The kind of money of a country is in its definition, `src/engine/model/define.ts`. Its fact, `monetary_regime`, comes from the IMF's table of exchange rate arrangements as of April 2026.
