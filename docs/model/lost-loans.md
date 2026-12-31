# Who loses on loans that aren't paid back

**Told by a run, and read by nothing yet** ([lostToLenders.ts](../../src/engine/model/lostToLenders.ts), [lostInRun.ts](../../src/engine/model/lostInRun.ts)). A run already tells how much places can't pay whose money is gone ([closing](closing.md#who-loses-what-nobody-pays)). This page says who loses it. It reaches no bank yet: how often small and large companies close is known for few countries, and where it isn't, too many debts fail in a normal year.

## In plain words

A shop closes and still owes the bank. The bank sells what is left in it and loses the rest. If somebody else takes the shop over, the bank forgives what the shop can't bear and gets the rest as before. Banks know that some loans fail, and ask for interest that covers it. So only what fails beyond the usual makes them poorer.

And it isn't only banks. In the United States about a quarter of what companies owe is owed to banks, by our estimate. The rest are bonds and loans of funds, of other companies and from abroad.

## The rule

With $C$ what closed places owed in a month and $W$ what is written down where a new owner runs a place on, all in dollars:

$$
V = \lambda\,(C - C_0) + (W - W_0), \qquad V_{\text{banks}} = b\,V, \quad V_{\text{abroad}} = a\,V, \quad V_{\text{others}} = (1 - a - b)\,V
$$

- $C_0$ and $W_0$ are those of a normal month **on the loans that are still there**: each times the part of its leases that is left, by kind of business and size. Who is gone fails no more, but pays no interest either that would cover the usual losses. Below them lenders lose less than usual, and $V$ is below 0: where the weak ones failed early, fewer fail later, and that gain is real.
- $\lambda$ is the part that lenders don't get back of what a closed place owed. It is measured as it is, so after everybody who is paid before them. It doesn't count for $W$: what a place can't bear is gone in full, and the rest is paid on.
- $b$ is what companies owe to banks here against all that they owe, `bank_loans_companies` over `company_debt`. $a$ is the same for lenders abroad. Where nobody knows $a$, the sum isn't told apart from the others.

## What we assume

- **A loan of a bank fails as often as a bond.** Large companies have most of the bonds and probably fail less often. Then banks lose more than is told here.
- **All lenders get back the same part.** A bank often has a building as a pledge and a holder of bonds has none. Then banks lose less.
- **The usual losses are in the interest**, so they make nobody poorer.
- **Leases stand for loans.** Where a new owner runs a place on, a part of its loan was written down and only the rest pays interest. That isn't counted, so a little too much is taken for usual.

## Which facts it needs

| | What we have |
| --- | --- |
| $\lambda$ | `bank_loss_given_default`, 0.4 from 0.2 to 0.6 for every country, our own judgement. A fact by country is asked for |
| $b$ | both facts in 191 countries, both measured in 30. In the middle 0.58. United States 0.26, Germany 0.34, Brazil 0.36, Japan 0.42. In 21 countries it is above 1, which can't be: there the two are estimated apart, and the function refuses them |
| $a$ | nothing yet |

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

A run whose places close as a whole tells it by month in `places.lost`: banks here, and all others together. Where a fact is missing, or banks here would have lent more than all that companies owe, nobody is said to lose, and the facts are named.

**Landlords are told apart.** A run already counts loans on empty offices, by how many desks are empty ([finance.ts](../../src/engine/model/finance.ts)). What companies that let buildings can't pay is the same money, seen from who owes it. So what their lenders lose stands by itself and is in neither of the two sums. Only one of the two ways may ever reach a bank.

**Places that the shock itself takes leave no debts yet.** Where work is gone and nobody does it any more, its places leave the count, and what they owed is told nowhere. So in such a story too little is lost. Their reserves pay first, and lenders lose a part of the rest. That is being built. Where machines take the work over no place goes that way.

**What it comes to.** Machines take 5% of the work in each of two years and keep making what people made. In the United States banks then lose at most about 0.01% of a year's GDP more than usual, and all others 0.03%. In Spain it is 0.01% each. That is with two sizes, where large companies owe the bonds. So by this rule companies that close are a small matter for banks, next to people who can't pay their loans. We don't know whether that is right: the rule is kept apart from past crises until it can be tested on them.

**Proofs**, LL9 to LL13 in [lostInRun.test.ts](../../src/engine/proofs/lostInRun.test.ts):

- Without a shock nobody loses more than usual (LL9). After one everybody who lent does (LL11). With a fifth of all places gone for good and all else at rest nobody loses more or less than usual (LL13). Theory.
- Banks, others and lenders to landlords lose together what doesn't come back, in every month (LL10). Accounting.
- Where a fact is missing, or two can't both be true, nobody is said to lose, and the facts are named (LL12).

## When it reaches a bank

Today a run knows three sorts of loans that fail: on homes, of people who lost their income, and on empty offices. What other companies owe isn't among them, so this adds what is missing. What a bank does when it loses more, keep its profit or lend less, is a rule of its own and still open.
