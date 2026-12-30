# The state

## In plain words

When people lose their job, the state collects less tax and pays more: benefits, support, health care for those who fall ill, police and prisons. It keeps buying and employing as before and borrows the difference, and the new debt costs interest. The model doesn't let the state react by itself: it neither cuts spending nor raises taxes. The one exception is that it rescues banks. Only the [answers](../MODEL.md#what-could-be-done) change what it does.

## Taxes

The taxes of each country are split by type, as the OECD and IMF publish them, and each type follows its own base.

**Taxes on pay** are what each person at work owes by the law of their country ([W8](equations.md)):

- **Steps.** `income_tax_from`, `income_tax_rate` and the same for the contributions of the worker and of the company. A step takes its rate of what somebody earns above it. Steps are amounts of money, measured in the pay of a full-time employee (`tax_average_pay`). They are known for 39 countries, for one person without children.
- **Pay** is labour income per person at work less what the company pays on top by its own steps, in dollars. We don't use `average_pay` here: it comes from surveys of different kinds and years. Two limits: insurance that companies pay for is in it, though it isn't taxed in the United States, and Luxembourg's workers from abroad aren't counted among those at work, so pay per person comes out 1.7 times that of a full-time employee.
- **Nobody earns the average of their group.** Pay differs between the occupations of a group, and inside each it is spread like a lognormal curve (`pay_spread_within`), as for what people earn.
- **What is collected.** Where the state collects less than the law asks of all pay, everyone pays less by the same part: people deduct costs, are taxed as couples, don't report all, or the data count only the central government. Where it collects more, everyone pays what the law asks, and the rest is tax on pensions, rents and shares. That rest stands still when pay falls. This is a simplification of ours.
- **One sum for both sides.** What the state takes, people at work no longer have ([H18](equations.md)). The steps hold in money. Informal pay is taxed by nobody.
- **Other countries**, until somebody reads their law: income tax follows the pay of each group with the elasticity `tax_elasticity` $\eta_T$, contributions one for one ([W8b](equations.md)).

- **Taxes on spending** follow household spending. Customs follow what is imported, and never fall by more than there was.
- **Taxes on profits** follow profits, and never fall below zero.
- **Taxes on property** follow house prices.
- **Tax on rents** follows what landlords get, at the rate of income tax on average ([Spending](spending.md#rents)).

**Why.** The law says what somebody pays, so where it is known no study has to. `tax_elasticity` = 1.85 comes from a study of Spain that finds it in line with the OECD average (Balladares and Garcia-Miralles); 1, a flat tax, is the low end. That taxes on spending move one for one with spending is our assumption.

## Spending

- **Benefits and support**: everyone on unemployment benefits gets their rate of their old pay after tax; everyone on support the same amount (see [Losing and finding work](work.md#benefits-support-or-nothing)). People who were out of work before the shock and take one of the new jobs save the state what they got.
- **Health care**: each person too ill to work costs `illness_cost` times the average public health spending per person.
- **Police and prisons** follow crime (see [Society](society.md)).
- **Interest**: see [What the debt costs, and who gets it](#what-the-debt-costs-and-who-gets-it).

- **Everything else** the state buys and pays stays as at the start.

## What the debt costs, and who gets it

Every loan keeps the rate of the day it was taken. A part falls due each month, and the state borrows it again at the rate of that day. **For now that rate stays where it was at the start**: a cut of the central bank doesn't reach the state yet, see below.

$$
\Delta\text{interest} = r\,(D - D^0) + \sum_{\text{loans}} L\,\Delta r_L, \qquad \Delta r_{\text{new}} = \max\big(\Delta i^e,\ -r\big), \qquad \text{due} = \frac{1}{12\,\tau}
$$

- $r$: `interest_rate_debt`, what the state pays on its debt at the start, in money. $D$: what it owes. $L$: what a loan is still worth, $\Delta r_L$ how far its rate stood from the start on the day it was taken.
- $\Delta i^e$: how far the rate that lenders expect of the central bank, on average over the years of a loan, has moved since the start. See [Prices, the central bank and interest rates](money.md). Nobody pays a state to borrow from it, so the rate of a new loan never falls below zero.
- $\tau$: `debt_maturity`, the mean years until a loan falls due. Where it isn't known, one year.
- **Inflation takes a part of the debt.** Interest is paid in money, and the app counts in prices of the start. So what was borrowed since the start loses $\pi^e / (1 + \pi^e)$ of its worth a year, with $\pi^e$ = `inflation_expected`. That is a cause of its own in the debt. The debt of the start is left as it is: without a shock every country stands still.

**Who gets it.** `public_debt_held_by` says who holds the debt: lenders abroad, the central bank, banks, pension funds and insurers, and others here. Each gets the interest on its part. New debt is lent by all of them in the same shares, but for the central bank, which buys bonds by its own rule only. Where nobody publishes the holders, all of it counts as held abroad, so nobody here is said to get it.

- **The central bank belongs to the state.** What it earns on the debt comes back as income of the state. It made the money for those bonds, and banks hold that money with it, so it pays them its own rate on it. This income is no tax.
- **Who holds the debt here pays tax on the interest** at the rate of income tax on average, and funds and other holders spend a part of what is left after inflation, as of dividends (`mpc_dividends`). What banks get stays with the banks. What the central bank's rate brings or costs them isn't counted as spending here: `rate_on_gdp` was measured with it.

**Not built yet: a rate that moves.** New loans don't get cheaper here when the central bank cuts its rate, so $\Delta r_L$ is 0 in every run. The loans can carry it, but the rule for what lenders expect can't yet: they would take each cut to last for ever. A ten-year rate is the average of what is expected over ten years, so it needs a rule for how soon the rate comes back. In studies 0.44 (0.33 to 0.52) of a move of the short rate reached new ten-year loans ([debt_costs.md](../research/debt_costs.md)). That number is only a test: the rule should come near it by itself.

**Not built yet: lenders who ask for more.** In real life they ask for a higher rate when a state owes more. That belongs together with a state that answers by saving. With the first and without the second the debt would feed itself without end. Until then the page says so at the interest.

## Balance and debt

$$
\text{balance} = \Delta T - \Delta\text{benefits} - \Delta\text{health} - \Delta\text{police} - \Delta\text{interest} + \Delta\text{central bank} - \text{policy}, \qquad
D_m = D_{m-1} - \frac{\Delta\text{balance}_m}{12\,\text{GDP}^0} - \frac{\pi^e}{1 + \pi^e}\,\frac{D_{m-1} - D_0}{12} + R_m - R_{m-1}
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
- **Prices can rise faster than its interest.** The state pays interest on what it borrowed for the rescue, and inflation takes a part of that debt each year. In Germany or Japan people expect prices to rise faster than that interest, so the debt from a rescue shrinks a little over the years.
- **One way it could go.** No state follows such a rule. Rescues begin when banks run out of capital or cash, which these numbers don't know, and the link between bad loans and cost was loose in past crises.
- **It doesn't undo the cut in lending.** Investment falls by `credit_tightening` as before.
- **Nothing comes back.** In rich countries states got about half of it back later. The model leaves that out, so the debt is too high in the years after.

## Example

<!-- example:state -->
The United States, 10% of office jobs drawn as lost in 2027, spread evenly over the year, 80% of output kept, in billions of dollars a year:

| | Month 12 | Month 60 |
| --- | --- | --- |
| Tax on pay | −58.1 | −58.6 |
| Tax on profits | +2.2 | +5.9 |
| Tax on property | −4.5 | −7.2 |
| Tax on rents | −0.5 | −0.5 |
| Tax on spending | −6.6 | −1.2 |
| Tax on the interest it pays | +0.2 | +2.6 |
| Benefits and support | +10.3 | +5.3 |
| Health care | +0.7 | +0.7 |
| Police and prisons | +3.2 | +1.9 |
| Interest | +1.7 | +19.8 |
| of that: to lenders here | +1.2 | +13.8 |
| of that: to lenders abroad | +0.5 | +6.1 |
| Balance, change | −83 | −87 |
| Debt, points of GDP | +0.81 | +2.34 |

Lower pay costs the state more than the benefits it pays. Profits change by +113 billion, and the tax on them by +5.9 billion.
<!-- /example -->

## What it leaves out

- Except for rescuing banks the state doesn't react by itself: no cuts, no stimulus.
- What states get back from the banks they rescued.
- People too ill to work get no income in the model: the state pays only their health care.
- Lenders don't ask for more when the state owes more, see above.
- Holders are banks, funds and others as groups: which households stand behind them isn't known, so the interest moves nobody's place in the spread of incomes.
- What a state pays to lenders abroad arrives in no other country, also in a run of the world.

## In the code

- What someone at work pays: [`payTaxOf`](../../src/engine/model/payTax.ts).
- Taxes by type at the start: [`prepare`](../../src/engine/model/start.ts).
- How each tax moves with the economy: [`normalTaxation`](../../src/engine/model/taxation.ts), an object in the country's definition, so a country can bring its own.
- Taxes, benefits, health, police, interest, balance and debt: [`beginState`](../../src/engine/model/state.ts).
- What the debt costs and who gets it: [`beginStateDebt`](../../src/engine/model/stateDebt.ts). The plan for what comes next: [The state's budget](state-budget-plan.md).
- Bank rescues: [`beginRescue`](../../src/engine/model/rescue.ts).
