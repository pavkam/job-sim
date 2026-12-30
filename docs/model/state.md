# The state

## In plain words

When people lose their job, the state collects less tax and pays more: benefits, support, health care for those who fall ill, police and prisons. It keeps buying and employing as before and borrows the difference, and the new debt costs interest. The model doesn't let the state react by itself: it neither cuts spending nor raises taxes nor rescues banks. Only the [answers](../MODEL.md#what-could-be-done) change what it does.

## Taxes

The taxes of each country are split by type, as the OECD and IMF publish them, and each type follows its own base:

$$
\Delta T^{\text{income}} = T^{\text{income}}_0\big(j\cdot w^{\,\eta_T} - 1\big), \qquad \Delta T^{\text{social}} = T^{\text{social}}_0\Big(\frac{Y_L}{Y_L^0} - 1\Big)
$$

- $j$: labour income from the number of jobs alone, compared with the start (`jobsMove`). $w$: labour income per job compared with the start (`payMove`).
- $\eta_T$: `tax_elasticity`. Lower pay lowers income tax more than in proportion, because people pay a lower rate. Fewer people at work lower it only in proportion.
- $Y_L$: labour income.

- **Taxes on spending** follow household spending. Customs follow what is imported, and never fall by more than there was.
- **Taxes on profits** follow profits, and never fall below zero.
- **Taxes on property** follow house prices.

**Why.** `tax_elasticity` = 1.85 comes from a study of Spain that finds it in line with the OECD average (Balladares and Garcia-Miralles); 1, a flat tax, is the low end. That taxes on spending move one for one with spending is our assumption.

## Spending

- **Benefits and support**: everyone on unemployment benefits gets their rate of their old pay after tax; everyone on support the same amount (see [Losing and finding work](work.md#benefits-support-or-nothing)). People who were out of work before the shock and take one of the new jobs save the state what they got.
- **Health care**: each person too ill to work costs `illness_cost` times the average public health spending per person.
- **Police and prisons** follow crime (see [Society](society.md)).
- **Interest**: new debt costs the interest the state pays today. Where the inflation people expect is known, it costs the real rate instead, fixed at the start. The state's debt is counted in today's money, so the rest of the interest would only make up for rising prices:

$$
r_{\text{new}} = \frac{1 + r}{1 + \pi^e} - 1
$$

  - $r$: `interest_rate_debt`. $\pi^e$: `inflation_expected`. Where prices are expected to rise faster than the interest, more debt costs less.

- **Everything else** the state buys and pays stays as at the start.

## Balance and debt

$$
\text{balance} = \Delta T - \Delta\text{benefits} - \Delta\text{health} - \Delta\text{police} - \Delta\text{interest} - \text{policy}, \qquad
D_m = D_{m-1} - \frac{\Delta\text{balance}_m}{12\,\text{GDP}^0}
$$

- $D$: public debt in points of the first year's GDP. The balance is a yearly rate, so a twelfth of it is added each month.

## Example

<!-- example:state -->
The United States, 10% of office jobs drawn as lost in 2027, spread evenly over the year, 80% of output kept, in billions of dollars a year:

| | Month 12 | Month 60 |
| --- | --- | --- |
| Tax on pay | −73.5 | −114.0 |
| Tax on profits | +3.3 | +10.6 |
| Tax on property | −4.5 | −8.3 |
| Tax on spending | −7.1 | −3.9 |
| Benefits and support | +8.4 | +5.4 |
| Health care | +0.1 | +0.5 |
| Police and prisons | +3.2 | +2.3 |
| Interest | +0.3 | +3.7 |
| Balance, change | −94 | −127 |
| Debt, points of GDP | +0.15 | +1.80 |

Lower pay costs the state more than the benefits it pays. Profits change by +203 billion, and the tax on them by +10.6 billion.
<!-- /example -->

## What it leaves out

- The state doesn't react by itself: no cuts, no rescue, no stimulus.
- People too ill to work get no income in the model: the state pays only their health care.
- What the state pays on new debt doesn't follow the central bank's rate or the markets: it stays at its rate at the start. See [Prices, the central bank and interest rates](money.md).

## In the code

- Taxes by type at the start: [`prepare`](../../src/engine/model/start.ts).
- Taxes, benefits, health, police, interest, balance and debt: [`beginState`](../../src/engine/model/state.ts).
