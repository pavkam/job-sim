# The state

## In plain words

When people lose their job, the state collects less tax and pays more: benefits, support, health care for those who fall ill, police and prisons. It keeps buying and employing as before and borrows the difference, and the new debt costs interest. The model doesn't let the state react by itself: it neither cuts spending nor raises taxes. The one exception is that it rescues banks. Only the [answers](../MODEL.md#what-could-be-done) change what it does.

## Taxes

The taxes of each country are split by type, as the OECD and IMF publish them, and each type follows its own base.

**Taxes on pay** use one of two rules. The explanation on a result shows which one applied that month.

- **Tax bands ([W8](equations.md)).** A rate applies to the part of pay within that band. Each schedule requires matching thresholds and rates starting at zero pay, for income tax (`income_tax_from`, `income_tax_rate`), worker contributions and employer contributions. The thresholds are multiples of annual reference pay (`tax_average_pay`). We have all three schedules for 41 countries, the 38 members of the OECD plus [Romania, South Africa and Cyprus](../research/tax_laws.md). They represent one worker without children. South Africa's earnings measure includes part-time jobs, and the calculation assumes a worker below 65 and an employer liable for the skills levy. A law can also put a levy on the income tax itself. The steps then hold the tax before it, and the levy multiplies what both a person and a group owe ([`levyOnTax`](../../src/engine/model/payTax.ts)). No country uses it yet.
- **Pay** is labour income per person at work less what the company pays on top by its own steps, in dollars. We don't use `average_pay` here: it comes from surveys of different kinds and years. Two limits: insurance that companies pay for is in it, though it isn't taxed in the United States, and Luxembourg's workers from abroad aren't counted among those at work, so pay per person comes out 1.7 times that of a full-time employee.
- **Nobody earns the average of their group.** Pay differs between the occupations of a group, and inside each it is spread like a lognormal curve (`pay_spread_within`), as for what people earn.
- **What is collected.** Where the state collects less than the law asks of all pay, everyone pays less by the same part: people deduct costs, are taxed as couples, don't report all, or the data count only the central government. Where it collects more, everyone pays what the law asks, and the rest is tax on pensions, rents and shares. That rest stands still when pay falls. This is a simplification of ours.
- **One sum for both sides.** What the state takes, people at work no longer have ([H18](equations.md)). The steps hold in money. Informal pay is taxed by nobody.
- **Effective rates ([W8b](equations.md)).** Where the reference pay or part of any schedule is missing or invalid, the entire calculation switches to this rule. Income tax follows earnings in each group with the elasticity `tax_elasticity`. Contributions move in proportion to earnings. A missing threshold cannot turn into a zero tax rate.

- **Taxes on spending** follow household spending. Customs follow what is imported, and never fall by more than there was.
- **Taxes on profits** follow profits, and never fall below zero.
- **Taxes on property** follow house prices, all of them and at once. [Tax on homes and its dates](home-tax.md) compares that with other rules.
- **Tax on rents** follows what landlords get, at the rate of income tax on average ([Spending](spending.md#rents)).

**Why.** The law says what somebody pays, so where it is known no study has to. `tax_elasticity` = 1.85 comes from a study of Spain that finds it in line with the OECD average (Balladares and Garcia-Miralles); 1, a flat tax, is the low end. That taxes on spending move one for one with spending is our assumption.

## Spending

- **Benefits and support**: everyone on unemployment benefits gets their rate of their old pay after tax; everyone on support the same amount (see [Losing and finding work](work.md#benefits-support-or-nothing)). People who were out of work before the shock and take one of the new jobs save the state what they got.
- **Health care**: each person too ill to work costs `illness_cost` times the average public health spending per person.
- **Police and prisons** follow crime (see [Society](society.md)).
- **Interest**: see [What the debt costs, and who gets it](#what-the-debt-costs-and-who-gets-it).

- **Other purchases** start at their usual level. A spending change alters the order. The state pays only for what arrives. Goods that cannot be delivered reduce the bill once, separately from any cut in the order.

## What the debt costs, and who gets it

Each fixed-rate loan keeps its original rate until it falls due. In an ordinary run the state refinances at the starting rate. A run with the optional `rate` rule uses what lenders expect the central bank to do over the life of each new loan.

$$
\Delta\text{interest} = r\,(D - D^0) + \sum_{\text{loans}} L\,\Delta r_L, \qquad \Delta r_{\text{new}} = \max\big(\Delta i^e,\ -r\big), \qquad \text{due} = \frac{1}{12\,\tau}
$$

- $r$: `interest_rate_debt`, what the state pays on its debt at the start, in money. $D$: what it owes. $L$: what a loan is still worth, $\Delta r_L$ how far its rate stood from the start on the day it was taken.
- $\Delta i^e$: how far the rate that lenders expect of the central bank, on average over the years of a loan, has moved since the start. See [Prices, the central bank and interest rates](money.md). Nobody pays a state to borrow from it, so the rate of a new loan never falls below zero.
- $\tau$: `debt_maturity`, the mean years until a loan falls due. Where it isn't known, one year.
- **Inflation takes a part of the debt.** Interest is paid in money, and the app counts in prices of the start. So what was borrowed since the start loses $\pi^e / (1 + \pi^e)$ of its worth a year, with $\pi^e$ = `inflation_expected`. That is a cause of its own in the debt. The debt of the start is left as it is: without a shock every country stands still.

**The opening year.** In 22 countries the [calendar of repayments](../research/debt_due.md) covers the whole opening balance in the same year. We divide `state_debt_due_year` into twelve equal amounts. For example, Portugal replaces 27.36% of its opening stock over the year. If that share is $q$, month $m$ takes $q/(12-(m-1)q)$ of the opening loans still outstanding. Early repayments lower later payments. Replacements retain their rate for the rest of the first year. Additional borrowing follows the mean term immediately. From month 13 the ordinary rule applies to the whole balance. Where the year or scope differs, the mean term applies from month one.

Interest on the floating share of a scheduled balance moves with the current rate. This changes no principal. The model uses the same floating share across the lenders outside the central bank and across issues, since the contractual reset calendar is missing. In Poland the Treasury figure of 23.6% is a proxy for this share. Without a recorded share, the model leaves this immediate response out and lists the gap. The cost of the central bank's reserves remains separate.

**Who gets it.** `public_debt_held_by` says who holds the debt: lenders abroad, the central bank, banks, pension funds and insurers, and others here. Each gets the interest on its part. New debt is lent by all of them in the same shares, but for the central bank, which buys bonds by its own rule only. Where nobody publishes the holders, all of it counts as held abroad, so nobody here is said to get it.

- **The central bank belongs to the state.** What it earns on the debt comes back as income of the state. It made the money for those bonds, and banks hold that money with it, so it pays them its own rate on it. This income is no tax.
- **Who holds the debt here pays tax on the interest** at the rate of income tax on average, and funds and other holders spend a part of what is left after inflation, as of dividends (`mpc_dividends`). What banks get stays with the banks. What the central bank's rate brings or costs them isn't counted as spending here: `rate_on_gdp` was measured with it.

**What lenders expect.** They can expect a rate change to fade, last, or last longer the longer it persists. [The expected path](expected-path.md) changes the interest on new borrowing and the portion refinanced each month. Older loans reprice gradually. With no path selected, the rate change on new loans is zero.

**How the budget responds.** In an ordinary run the state borrows to cover an extra deficit. The optional [budget response](state-answers.md) needs the rate path, trend growth, expected inflation and the usual length of a slump. Where a fund matters it needs the fund's payments too. Each month the state distinguishes a lasting loss from a temporary one. It can change purchases, benefits or taxes on pay and profits starting the following month. A union's statutory plan sets the period where known. Otherwise the two tests use one or seven years. A plan excluding interest can postpone the response to a rate cut. The model still lacks a separate premium for a government that owes more.

## Balance and debt

Measure the change in the yearly balance $B_m$ against the start. In the equation below $T$ includes taxes and the state's share of mining income, $I$ covers property income and the central bank's net payment, and $F$ is the fund's net transfer to the budget. $G$ includes benefits, health, policing, interest, policy costs and other purchases delivered.

$$
B_m = \Delta T_m + \Delta I_m + \Delta F_m - \Delta G_m
$$

Let $D_m$ be the amount owed in dollars at starting prices. $P_m$ is this month's change in the value of the debt caused by domestic prices, $X_m$ is the extra value of the original foreign-currency debt against the start, and $W_m$ is the monthly reduction in the burden of debt added since the start.

$$
D_m = D_{m-1} - \frac{B_m}{12} + P_m - W_m + (X_m-X_{m-1}) + (R_m-R_{m-1})\,\text{GDP}^0
$$

- A deficit adds to debt. The yearly rate is divided by twelve. The app divides the amount owed by that month's GDP to show the debt ratio, which can rise even when only GDP falls.
- Revalue the foreign part once, separately from the price change on the rest. New borrowing is in domestic currency. Expected inflation reduces the burden of added debt. Runs with the budget response also count underlying real growth.
- $R$ is the cumulative rescue as a share of starting annual GDP. A payment to restore bank capital raises the amount owed at once. Only the interest enters the yearly budget balance.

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
- **Limits of this rule.** The link between bad loans and rescue costs was loose in historical crises. A bank may need capital or cash before loan losses reach these levels.
- **It doesn't undo the cut in lending.** Investment falls by `credit_tightening` as before.
- **Nothing comes back.** In rich countries states got about half of it back later. The model leaves that out, so the debt is too high in the years after.

The optional [bank balance sheet](lost-loans.md#when-it-reaches-a-bank) replaces that rescue calculation. The state supplies only a shortfall remaining below the capital floor after retained earnings and changes to lending. It never pays both rescue calculations.

## Example

<!-- example:state -->
The United States, 10% of office jobs drawn as lost in 2027, spread evenly over the year, 80% of output kept, in billions of dollars a year:

| | Month 12 | Month 60 |
| --- | --- | --- |
| Tax on pay | −57.9 | −58.6 |
| Tax on profits | +2.4 | +5.9 |
| Tax on property | −4.5 | −7.2 |
| Tax on rents | −0.5 | −0.5 |
| Tax on spending | −6.7 | −1.3 |
| Tax on the interest it pays | +0.2 | +2.5 |
| Benefits and support | +10.3 | +5.3 |
| Health care | +0.7 | +0.7 |
| Police and prisons | +3.2 | +1.9 |
| Interest | +1.7 | +19.5 |
| of that: to lenders here | +1.2 | +13.5 |
| of that: to lenders abroad | +0.5 | +6.0 |
| Balance, change | −82 | −82 |
| Debt, points of GDP | +0.80 | +2.30 |

Lower pay costs the state more than the benefits it pays. Profits change by +113 billion, and the tax on them by +5.9 billion.
<!-- /example -->

## What it leaves out

- The ordinary run has no automatic spending cuts or stimulus. The optional rule can flag the first month when even its largest changes cannot cover the budget. What lenders do after that remains open.
- What states get back from the banks they rescued.
- People too ill to work get no income in the model: the state pays only their health care.
- Lenders don't ask for more when the state owes more, see above.
- Holders are banks, funds and others as groups: which households stand behind them isn't known, so the interest moves nobody's place in the spread of incomes.
- Only a linked world with [interest paid by lender](../../src/engine/payments.ts) sends payments on to the countries holding the debt.

## In the code

- What someone at work pays: [`payTaxOf`](../../src/engine/model/payTax.ts).
- Taxes by type at the start: [`prepare`](../../src/engine/model/start.ts).
- How each tax moves with the economy: [`normalTaxation`](../../src/engine/model/taxation.ts), an object in the country's definition, so a country can bring its own.
- Taxes, benefits, health, police, interest, balance and debt: [`beginState`](../../src/engine/model/state.ts).
- What the debt costs and who gets it is in [stateDebt.ts](../../src/engine/model/stateDebt.ts). The monthly response is in [stateActs.ts](../../src/engine/model/stateActs.ts).
- Bank rescues: [`beginRescue`](../../src/engine/model/rescue.ts).
