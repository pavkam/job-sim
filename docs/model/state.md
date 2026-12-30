# The state

## In plain words

When people lose their job, the state collects less tax and pays more: benefits, support, health care for those who fall ill, police and prisons. It keeps buying and employing as before and borrows the difference, and the new debt costs interest. The model doesn't let the state react by itself: it neither cuts spending nor raises taxes. The one exception is that it rescues banks. Only the [answers](../MODEL.md#what-could-be-done) change what it does.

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
D_m = D_{m-1} - \frac{\Delta\text{balance}_m}{12\,\text{GDP}^0} + R_m - R_{m-1}
$$

- $D$: what the state owes, in points of the first year's GDP. The balance is a yearly rate, so a twelfth of it is added each month. The app shows it in dollars, and as a share against the GDP of the same month, as statistics do ($D_m\,\text{GDP}^0 / \text{GDP}_m$). So the share also rises when GDP falls.
- $R$: what the state has paid so far to rescue banks, in points of the first year's GDP, see below. We model it as a financial deal, as when a state buys a part of a bank: it raises the debt at once and stays out of the yearly balance. Its interest is part of the balance.

## Rescuing banks

The more loans go bad, the more of what that costs the banks the state takes over. With $B_m$ the share of all loans that are bad, $\hat B_m$ the highest it has been so far and $B_0$ the share at the start:

$$
K(B) = \kappa\,B\,\min\Big(1, \max\Big(0,\ \frac{B - \beta/2}{\beta}\Big)\Big), \qquad R_m = K(\hat B_m) - K(B_0)
$$

- $\beta$: `bank_rescue_threshold`, 11% of loans in high-income countries and 30% in others. That is how many loans were bad at the peak of a typical past crisis ([banks.md](../research/banks.md)).
- $\kappa$: `bank_rescue_cost_per_bad_loans`, a share of a year of GDP for each 1 of bad loans, 0.56 in high-income countries and 0.49 in others.
- **Our rule: a slope, not a line.** The state pays nothing up to half of $\beta$, half of the cost at $\beta$ and all of it from one and a half times $\beta$ on. So no single loan decides whether there is a rescue. In a rich country that is nothing up to 5.5% bad loans, 3.1% of GDP at 11% and 9.3% at 16.5%.
- $K(B_0)$: with the bad loans that banks had before the shock they have lived without a rescue, so only what comes on top counts.
- **Its interest can be below zero.** The state pays interest on what it borrowed for the rescue, after inflation. In Germany or Japan people expect prices to rise faster than that interest, so the debt from a rescue shrinks a little over the years.
- **One way it could go.** No state follows such a rule. Rescues begin when banks run out of capital or cash, which these numbers don't know, and the link between bad loans and cost was loose in past crises.
- **It doesn't undo the cut in lending.** Investment falls by `credit_tightening` as before.
- **Nothing comes back.** In rich countries states got about half of it back later. The model leaves that out, so the debt is too high in the years after.

## Example

<!-- example:state -->
The United States, 10% of office jobs drawn as lost in 2027, spread evenly over the year, 80% of output kept, in billions of dollars a year:

| | Month 12 | Month 60 |
| --- | --- | --- |
| Tax on pay | −71.5 | −101.3 |
| Tax on profits | +2.4 | +9.8 |
| Tax on property | −4.5 | −7.5 |
| Tax on spending | −7.0 | −1.5 |
| Benefits and support | +10.1 | +5.4 |
| Health care | +0.7 | +0.7 |
| Police and prisons | +3.2 | +2.0 |
| Interest | +0.5 | +5.3 |
| Balance, change | −95 | −114 |
| Debt, points of GDP | +0.88 | +2.82 |

Lower pay costs the state more than the benefits it pays. Profits change by +186 billion, and the tax on them by +9.8 billion.
<!-- /example -->

## What it leaves out

- Except for rescuing banks the state doesn't react by itself: no cuts, no stimulus.
- What states get back from the banks they rescued.
- People too ill to work get no income in the model: the state pays only their health care.
- What the state pays on new debt doesn't follow the central bank's rate or the markets: it stays at its rate at the start. See [Prices, the central bank and interest rates](money.md).

## In the code

- Taxes by type at the start: [`prepare`](../../src/engine/model/start.ts).
- How each tax moves with the economy: [`normalTaxation`](../../src/engine/model/taxation.ts), an object in the country's definition, so a country can bring its own.
- Taxes, benefits, health, police, interest, balance and debt: [`beginState`](../../src/engine/model/state.ts).
- Bank rescues: [`beginRescue`](../../src/engine/model/rescue.ts).
