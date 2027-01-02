# Who loses on loans that aren't paid back

When [whole workplaces close](closing.md#who-loses-what-nobody-pays), the model separates what banks, other lenders, staff and landlords lose. The ordinary comparison shows those losses. An optional [bank balance sheet](#when-it-reaches-a-bank) also lets them change lending and public debt.

## In plain words

A shop closes and still owes the bank. The bank sells what is left in it and loses the rest. If somebody else takes the shop over, the bank forgives what the shop can't bear and gets the rest as before. Banks know that some loans fail, and ask for interest that covers it. So only what fails beyond the usual makes them poorer.

In the United States the directly identified loans of depository institutions make up 9.26% of corporate loans and bonds at the end of 2024. The figure excludes separately classified mortgages, including any held by banks. It gives a lower bound. We keep all other lenders together.

## The rule

With $C$ what closed places owed in a month and $W$ what is written down where a new owner runs a place on, all in dollars:

$$
V = \lambda\,(C - C_0) + (W - W_0), \qquad V_{\text{banks}} = b\,V, \quad V_{\text{abroad}} = a\,V, \quad V_{\text{others}} = (1 - a - b)\,V
$$

- $C_0$ and $W_0$ are those of a normal month **on the loans that are still there**: each times the part of its leases that is left, by kind of business and size. Who is gone fails no more, but pays no interest either that would cover the usual losses. Below them lenders lose less than usual, and $V$ is below 0: where the weak ones failed early, fewer fail later, and that gain is real.
- $\lambda$ is the part that lenders don't get back of what a closed place owed. It is measured as it is, so after everybody who is paid before them. It doesn't count for $W$: what a place can't bear is gone in full, and the rest is paid on.
- $b$ is `company_monetary_loan_share`, the share held as loans by local monetary institutions on [one balance sheet](company-creditors.md). $a$ is `company_foreign_creditor_share` on that same sheet. Without a residence split all other lenders stay together.

## What we assume

- **A loan of a bank fails as often as a bond.** Large companies have most of the bonds and probably fail less often. Then banks lose more than is told here.
- **All lenders get back the same part.** A bank often has a building as a pledge and a holder of bonds has none. Then banks lose less.
- **The usual losses are in the interest**, so they make nobody poorer.
- **Leases stand for loans.** Where a new owner runs a place on, a part of its loan was written down and only the rest pays interest. That isn't counted, so a little too much is taken for usual.

## Which facts it needs

| | What we have |
| --- | --- |
| $\lambda$ | `bank_loss_given_default`, 0.4 from 0.2 to 0.6 for every country, our own judgement. [Loans before a court](bank-enforcement.md) test it and don't set it |
| $b$ | both facts in 191 countries, both measured in 30. In the middle 0.58. United States 0.26, Germany 0.34, Brazil 0.36, Japan 0.42. In 21 countries it is above 1, which can't be: there the two are estimated apart, and the function refuses them |
| $a$ | for 27 countries of the EU from [one balance sheet](company-creditors.md). No run reads it yet |

## Proofs

In [lostToLenders.test.ts](../../src/engine/proofs/lostToLenders.test.ts), for 200 drawn months:

- **LL1.** What failed is what comes back, what is paid on and what all lenders lose. Accounting.
- **LL2.** In a normal month nobody loses anything. Theory: it is in the price of a loan.
- **LL3.** Of places that run on, lenders lose what is written down and no more. Theory.
- **LL4.** Lenders never lose more than what failed. Bound.
- **LL5.** The less comes back, the more is lost. Theory.
- **LL6.** Who is paid first changes nothing for lenders, since $\lambda$ is measured after it. Identity.
- **LL7.** All sums times two, all losses times two. Identity.
- **LL8.** Who lent nothing loses nothing, and an unknown part from abroad stays with the others. Accounting.

## In a run

A run with whole workplaces closing keeps their monthly losses in `places.lost.all`, excluding property. When their balance sheet supports a split, `banks` and `others` add up to this amount. Where residence is known, `othersHere` and `abroad` divide the second amount. A missing or inconsistent split leaves the original total visible, with the reason. The optional credit rule only assigns verified shares to banks.

**Landlords are told apart.** A run already counts loans on empty offices, by how many desks are empty ([finance.ts](../../src/engine/model/finance.ts)). What companies that let buildings can't pay is the same money, seen from who owes it. So what their lenders lose stands by itself and is in neither of the two sums. Only one of the two ways may ever reach a bank.

**Places removed directly by the shock.** If the same reduction in work is shared across surviving workplaces, it may leave no unpaid bill. The other extreme closes whole workplaces. Where we can value both debt and staff claims, [the calculation](../../src/engine/model/takenPlaces.ts) keeps that upper estimate in `places.lost.taken`. Each kind and size of business uses its own cash first. Compare `staffFirst` with `lendersFirst`, with landlords last in both. The cash left to repay loans depends on that order. On any debt still uncovered, the same loss fraction applies. The results stay separate from the ordinary closures above.

**Units matter.** [The split among lenders](../../src/engine/model/lostToLenders.ts) and [the monthly series](../../src/engine/model/lostInRun.ts) are in dollars lost during that month, above the usual amount. A negative month means a smaller loss than usual. Sum the twelve monthly amounts to compare a year. The displayed `bankLosses` is an annual rate.

**Proofs**, LL9 to LL13 in [lostInRun.test.ts](../../src/engine/proofs/lostInRun.test.ts):

- Without a shock nobody loses more than usual (LL9). After one everybody who lent does (LL11). With a fifth of all places gone for good and all else at rest nobody loses more or less than usual (LL13). Theory.
- Banks, others and lenders to landlords lose together what doesn't come back, in every month (LL10). Accounting.
- Where a fact is missing, or two can't both be true, nobody is said to lose, and the facts are named (LL12).

## When it reaches a bank

The ordinary rule for [bank rescues](state.md#rescuing-banks) follows bad loans. The optional `lending` rule uses [the bank's accounts](../../src/engine/model/bankCapital.ts). It needs a country's capital ratio and explicit assumptions for the loan book, risk weights, profit, loss on loans replaced each year, the capital floor and the time allowed to rebuild capital. Without those assumptions the ordinary rule stays in force.

[The bank](../../src/engine/model/lending.ts) books the change in expected losses on outstanding bad loans, the continuing cost of replacing bad loans, settled business losses and currency losses. It takes one share of each non-property business loss, including any directly removed workplaces under the chosen priority. Lenders go first unless the scenario gives staff priority. Property loans are already counted through offices. A missing split between banks and other lenders is flagged in the result. The bank retains profit first, cuts the supply of credit if that falls short, then receives the shortfall below the floor from the state. The [checks on capital and lending](../../src/engine/proofs/lending.test.ts) follow both sides of those transfers.

## How far this explains 2008–12

The [historical check](../../src/engine/proofs/companyLoansThen.ts) starts from 2007 output and industries in the US and Spain. Each year supplies exports, public purchases and homebuilding. The run lets whole places close and leaves the self-employed in charge of their own jobs. It sums additional losses on non-property company loans each month, excluding the separate upper estimate for workplaces taken by the shock. The denominator is opening GDP times the recorded debt ratio times the monetary loan share for that same year. We lack the matched 2007 loan book.

- **United States.** The [Federal Reserve](https://www.federalreserve.gov/releases/chargeoff/chgallsa.htm) reports net charge-offs on commercial and industrial loans relative to the average balance outstanding. We average four seasonally adjusted annual rates per year and subtract 2007. In 2009 the increase was **1.83 percentage points**. The model gives **0.03 points** of its opening book. The difference remains large in 2010, when the model already shows smaller losses than usual.
- **Spain.** We lack a matching series of net losses. The [Banco de España, table 1](https://www.bde.es/f/webbde/SES/Secciones/Publicaciones/InformesBoletinesRevistas/BoletinEconomico/13/Nov/Files/be1311e.pdf#page=22) reports a 5.5-point fall in non-financial company debt relative to GDP from the end of 2010 Q2 to the end of 2012. That includes transfers to Sareb and changes in securities. Over those 30 months the model's excess losses across all lenders, including lenders to landlords, were −0.034 points of opening GDP. A change in the debt ratio and a loss to lenders measure different things.

The experiment isolates lost orders. It cannot reconstruct pre-crisis leverage, exposure to property developers, falling collateral values or the time between arrears and a final write-off. A fixed recovery assumption also leaves out the costs and delays in [formal enforcement](../research/banks.md#how-much-lenders-recover). We kept these checks apart from the choice of parameters. [The annual results](bench/latest.md) come from `npm run bench`.
