# Who loses on loans that aren't paid back

**A function with proofs, not in a run yet** ([lostToLenders.ts](../../src/engine/model/lostToLenders.ts)). A run already tells how much places can't pay whose money is gone ([closing](closing.md#who-loses-what-nobody-pays)). This page says who loses it. It goes into a run once we know how often small and large companies close: until then too many debts fail in a normal year.

## In plain words

A shop closes and still owes the bank. The bank sells what is left in it and loses the rest. If somebody else takes the shop over, the bank forgives what the shop can't bear and gets the rest as before. Banks know that some loans fail, and ask for interest that covers it. So only what fails beyond the usual makes them poorer.

And it isn't only banks. In the United States about a quarter of what companies owe is owed to banks, by our estimate. The rest are bonds and loans of funds, of other companies and from abroad.

## The rule

With $C$ what closed places owed in a month and $W$ what is written down where a new owner runs a place on, all in dollars:

$$
V = \lambda\,(C - C_0) + (W - W_0), \qquad V_{\text{banks}} = b\,V, \quad V_{\text{abroad}} = a\,V, \quad V_{\text{others}} = (1 - a - b)\,V
$$

- $C_0$ and $W_0$ are those of a normal month. Below them lenders lose less than usual, and $V$ is below 0.
- $\lambda$ is the part that lenders don't get back of what a closed place owed. It is measured as it is, so after everybody who is paid before them. It doesn't count for $W$: what a place can't bear is gone in full, and the rest is paid on.
- $b$ is what companies owe to banks here against all that they owe, `bank_loans_companies` over `company_debt`. $a$ is the same for lenders abroad. Where nobody knows $a$, the sum isn't told apart from the others.

## What we assume

- **A loan of a bank fails as often as a bond.** Large companies have most of the bonds and probably fail less often. Then banks lose more than is told here.
- **All lenders get back the same part.** A bank often has a building as a pledge and a holder of bonds has none. Then banks lose less.
- **The usual losses are in the interest**, so they make nobody poorer.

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

## When it goes into a run

Today a run knows three sorts of loans that fail: on homes, of people who lost their income, and on empty offices ([finance.ts](../../src/engine/model/finance.ts)). What other companies owe isn't among them, so this adds what is missing. Only loans on offices would then be counted twice, here with whoever owns the building and there, and have to go from one of the two. What a bank does when it loses more, keep its profit or lend less, is a rule of its own and still open.
