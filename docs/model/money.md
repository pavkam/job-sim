# Prices, the central bank and interest rates

## In plain words

When many people lose their work, they buy less, and prices rise more slowly than they would have. A central bank that sets its own rate sees both, and cuts its rate. Cheaper borrowing makes households and companies buy a little more again. That softens the slump, but slowly: it takes about a year and a half to be felt in full.

Not every country can do this. In a currency union like the euro, one bank sets the rate for all members, so a slump in one country moves it only by that country's part of the union. A country whose currency is tied to another's, like Saudi Arabia to the US dollar, takes that country's rate. There, prices still fall, so borrowing gets dearer after inflation just when it hurts.

**So far no country uses this.** Every country runs with money `none`: prices stand still and the rate stays where it started, as the model always did. The block is built and tested. The United States, Germany and Saudi Arabia come first, once the results have been checked (see [MONEY.md](../MONEY.md), step 2).

## Prices

Every number here is a change from the start. Without a shock nothing moves, and the model needs no guess of the neutral rate.

$$
\pi_m = \pi^e_m + \kappa\,\Delta u_m, \qquad \pi^e_m = \pi^e_{m-1} + \frac{(1 - a)\,\pi_{m-1} - \pi^e_{m-1}}{12}
$$

- $\pi_m$: yearly inflation in month $m$, compared with the start. $\Delta u_m$: unemployment above its start, this month.
- $\kappa$: `phillips_slope`, flat: −0.2 points of inflation per point of unemployment.
- $\pi^e$: what people expect. $a$: `inflation_anchoring`, the part of a change that they leave out, because they trust the bank's target. They follow the rest within about a year.
- Prices against their path without the shock grow by $(1 + \pi_m)^{1/12}$ a month.

**Why.** The slope is small and was small even in the early 1980s (Hazell, Herreño, Nakamura and Steinsson). What differs between countries is how firmly expectations are anchored, not the slope (IMF World Economic Outlook, April 2013, chapter 3). The sources and pages are in [MONEY.md](../MONEY.md), section 2.

## The central bank's rule

$$
w_m = s\,w_{m-1} + (1 - s)\,\omega\,\big(\phi_\pi\,\pi_m + \phi_u\,\Delta u_m\big), \qquad i_m = \max\big(i_{\text{floor}},\ i_0 + w_m\big)
$$

- $i_0$: the bank's rate at the start (`policy_rate`). $w_m$: how far it wants to move it.
- $\phi_\pi = 1.5$: `rate_rule_inflation`. $\phi_u = -2$: `rate_rule_unemployment`. These are the Fed's balanced-approach rule, written with the unemployment gap.
- $s$: `rate_smoothing`, 0.85 a quarter, so $0.85^{1/3}$ a month: the Fed's inertial rule.
- $\omega$: how much this country's own slump moves the rule: 1 with its own bank (`target`), its part of the union's GDP in a union (`union_gdp_weight`), 0 with a peg.
- $i_{\text{floor}}$: `rate_floor`, 0. Below it the wish $w_m$ is kept, so the rate stays low for longer afterwards.
- Below the floor, buying bonds stands in for up to `qe_points` (2 points) of the cut, through long rates only.

## What the rate does to demand

$$
r_m = i_m - b_m - i_0 - \pi^e_m, \qquad F_m = F_{m-1} + \frac{100\,r_m - F_{m-1}}{6}, \qquad \text{push}_m = c\,\beta\,F_m\,Y_0
$$

- $r_m$: the real rate against the start, after bond buying $b_m$. $F_m$: how much of it is felt, in points, within about six months.
- $\beta$: `rate_on_gdp`, −0.6% of GDP per point. $Y_0$: GDP at the start.
- $c = 0.6$: a rate held a point higher would otherwise cost the US 1.0% of GDP after 18 months, because what people buy less costs jobs, which cost spending again. With it, the model gives 0.60% after 18 months and 0.66% after two years. Iacoviello and Navarro find about 0.7% after two years for the US.
- The push is split between household spending (`byRate`) and investment (`byRateInvesting`), by their shares at the start. In the books it is the reason "Borrowing costs more after inflation, so people buy less" or "Borrowing is cheaper, so people buy more".

## Example

Tested by switching the three countries on in a copy of the code, on 29 December 2026: a tenth of all jobs lost in 2026 and 2027, half the output kept.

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

- **Prices fall for as long as the slump lasts.** With jobs that never come back, prices fall about 2% a year in all three countries, 23% over 14 years. Nothing reads the price level yet: debts and pay stay in today's money.
- Pay that hardly falls in money terms, what companies save on pay reaching prices (`cost_pass_through`), and shortages that raise prices (`shortage_inflation`) come in later landings, as do home loans, home prices, the currency and the US rate in a world run.
- Countries steered by a basket (`basket`) or using another's currency (`dollarised`) don't run yet.

## In the code

`src/engine/model/money.ts`: `beginMoney`, `readMoneyRules`, `PUSH_PER_EFFECT`, `FELT_WITHIN`. The month calls it in `moveMoney`, after work is counted ([The month](month.md)). The kind of money of a country is in its definition, `src/engine/model/define.ts`. Its fact, `monetary_regime`, comes from the IMF's table of exchange rate arrangements as of April 2026.
