# Homes, loans and banks

## In plain words

People who lose their income fall behind on their home loans and other loans. Benefits, a pension or informal work leave them a part of it, and then fewer do. Fewer buyers and more forced sales make house prices fall, and a home worth less than its loan makes paying it back harder. Offices empty as office jobs go, and loans on them fail too. Banks lose part of every loan that fails, and once enough loans have gone bad, they lend less, so companies invest less (see [Companies](companies.md#investment)).

House prices follow **without work**: the share of the starting workforce that has no job, wherever those people are now (see [Losing and finding work](work.md#who-is-where)). Loans follow the **income that is lost**: the same people, each counted by the part of their pay after tax that nothing replaces.

## The rules

**House prices** head toward a fall in proportion to the share without work, and close a part of the gap each month:

$$
H_m = H_{m-1} + \frac{-\,h\,u - H_{m-1}}{T_H}, \qquad H \ge -0.95
$$

- $H$: change in house prices, as a share. $u$: share without work (`without`). $h$: `house_price_unemployment` × 100, the fall for each point without work. $T_H$: `house_price_adjust_months`.

Both numbers are **our own assumption**. No study that we found measures them. So we tested the rule on three real falls of home prices, and tried two others. Each run follows the jobs that were really lost, and keeps none of the output:

| Change of home prices | Really | Today's rule | Worth of the rents | Worth of the rents, with interest |
| --- | --- | --- | --- | --- |
| Greece, 2008 to 2014 | −37% | −30% | −3% | −3% |
| Spain, 2007 to 2013 | −35% | −20% | −0.5% | +2% |
| United States, 2007 to 2012 | −18% | −3% | −0.4% | +6% |

- The real prices are in money of the day (OECD). The model's are after inflation.
- *Worth of the rents*: a home is worth the rent that it will bring or save, less its upkeep. That is what theory asks for, but it isn't in the model yet. Without interest it leaves out who can still pay for a home when work is lost: what banks lend on an income and a deposit, and homes that are sold because their loan wasn't paid. With interest, buyers expected low rates to last far too long.
- That today's rule comes closer proves nothing: nobody has shown where its number comes from. It stays until those two parts are in, and no number was changed to fit the three countries.

**Income lost.** A loan fails when income no longer covers it. So each of those who lost their place counts by what is missing of the pay they had:

$$
y = u - \frac{1}{W}\sum_i r_i
$$

- $r_i$: the part of the pay after tax that reaches person $i$: the rate of unemployment benefits, basic support, an early or a disability pension, and what a tax on profits pays to everyone. 0 without any income. $W$: the workforce at the start.
- Informal work counts in $u$ already, by the pay it brings. People on shorter hours and in jobs from the state count as at work, so what they miss of their pay is taken off.
- Money alone never makes more loans fail: with benefits 1.4 times as high, no country has a month with more bad loans in any of the three stories. The answer "Longer, higher benefits" does more than that. Fewer people then fall back on informal work, and where that pays more than the benefit, a few more loans fail.
- Not counted yet: lower pay of those who kept their job or found a new one.

**Home loans.** Of the home loans of people without income, a share $a$ falls into serious arrears. A fall in house prices adds to that, for those without income and, less, for the others:

$$
\delta = \min\Big(1, \frac{\max(0, -H)}{q}\Big), \qquad
\Delta M = a\,y \;+\; a\,\delta\,y \;+\; a\,\delta\,\phi\,(1 - y)
$$

- $a$: `mortgage_arrears_without_work`. $q$: `mortgage_default_unemployment`, the fall in house prices that does as much as losing the job. $\delta$: how far of the way prices have fallen to that.
- $\phi$: `price_fall_alone`, the share of borrowers with work who react to the fall as well. In the United States that is all of them, because in many states a bank can't ask for more than the home, so people can walk away. Everywhere else it is a tenth: borrowers there still owe the rest.
- $\Delta M$: rise in the share of home loans in default.

**Other loans** of households fail by `loan_default_unemployment` for each point of $y$.

**Offices** empty as office, knowledge and executive jobs go, over about twelve months:

$$
V^{*} = v\,\Big(1 - \frac{J_{\text{desks}}}{J^0_{\text{desks}}}\Big)(1 - V^0)
$$

- $v$: `office_vacancy_jobs`. $V^0$: office vacancy at the start. Loans on offices fail by `office_loan_default_vacancy` for each point of space that empties.

**Bad loans and banks.** The rise in bad loans is the three kinds of failing loans, weighted by how much of all debt each is (home loans, consumer loans, office loans as shares of GDP). Banks lose `bank_loss_given_default` of every failed loan.

**Why.** That a fall of 35% in what an owner owns does as much as losing the job comes from US mortgage data (Gerardi and others, 2018); a working paper of the same authors gives 56%, our high end. That study measures what the owner owns, which falls faster than the price, so we are on the low side. For the United States the two studies disagree on $\phi$: over all borrowers a fall by 35% does as much as losing the job, which is our default of 1; of defaults on homes worth less than the loan, 70% come from events such as job loss alone and only 6% from the lower price alone (Ganong and Noel, 2020), which is our low end of 0.06. A study of five European countries finds that a home worth less than the loan adds little by itself; how little is our judgement, so the range goes up to the 77% that a comparison of US states gives. All other rules here (`mortgage_arrears_without_work`, `house_price_unemployment`, `loan_default_unemployment`, the office rules and `bank_loss_given_default`) are our judgement, waiting for a study. Several of them are among the effects that move GDP most.

## Example

<!-- example:homes -->
The United States, 10% of office jobs drawn as lost in 2027, spread evenly over the year, 80% of output kept:

| | Start | Month 12 | Month 60 |
| --- | --- | --- | --- |
| House prices | 100 | 99.5 | 99.2 |
| Home loans in default | 0.63% | 0.98% | 1.28% |
| Bad loans | 0.96% | 1.29% | 1.44% |
| Empty office space | 22.5% | 22.8% | 23.1% |

Most of the rise in defaults comes from borrowers with work whose homes lost value, because in the United States the model lets them all walk away (`price_fall_alone` = 1).
<!-- /example -->

## What it leaves out

- How much of their homes people own, which isn't known for most countries.
- Homes that banks sell because a loan wasn't paid. We know [no time to such a sale](home-loan-numbers.md), and [what the law asks of lenders](arrears.md) doesn't give it.
- Homes valued by their rents. An experiment can ask for it, and [this page](home-inputs.md) says which country has what it takes. [What a typical rent would change](typical-returns.md) elsewhere is a trial of its own.
- What the law lets a lender lend. It is [an experiment for one borrower](loan-rules.md) beside the runs.
- Loans to companies, except those on offices, and a bank crash like 2008. What the state pays when too many loans fail is in [The state](state.md#rescuing-banks).
- Homes worth less don't make their owners spend less yet. The study is there (`wealth_effect_housing`, see [Spending](spending.md)), but it counts per dollar of housing wealth, and that figure for each country isn't in the data yet.
- Prices of homes don't follow rents yet, although a home is worth what its rent is. What tenants pay is in [Spending](spending.md#rents). Housing that works differently is missing, such as public flats paid from a savings fund. See [What comes next](next.md).

## In the code

- House prices and home loans: [`beginHousing`](../../src/engine/model/housing.ts).
- Offices, other loans, bad loans and bank losses: [`beginFinance`](../../src/engine/model/finance.ts).
