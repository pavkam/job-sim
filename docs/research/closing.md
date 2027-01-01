# How a business closes as a whole

2026-12-30. Which economic models let a business shut its doors instead of shrinking a little, and which form suits our engine. It is a proposal: nothing here is built. The facts it needs come next. Page numbers are those of the PDF.

**In short.** Today a kind of business that sells 10% less makes 10% less and has about as many jobs less, a little everywhere. In reality most places stay whole and some close with everybody in them. We propose to count **places** for each kind of business, and to let three things decide in a month: how many places sell too little to pay for their smallest staff and their rent, when their lease ends, and when their reserves are gone. In the end the number of places follows sales, as today. What changes is when it happens, that a deep fall closes far more at once, who is left with the bill, and that places come back slowly.

## What the models say

| Model | A place closes when | How it was tested | For us |
| --- | --- | --- | --- |
| **Shut down now or later**, the textbook ([OpenStax 8.2](https://openstax.org/books/principles-economics-3e/pages/8-2-how-perfectly-competitive-firms-make-output-decisions)) | it doesn't even earn the costs that end with the door: close now. It earns those but not the rent: stay until the lease ends, since closing would lose more | a rule of arithmetic | **The two lines we take** |
| **How many customers a place needs** ([Bresnahan and Reiss 1987](https://www.brookings.edu/wp-content/uploads/1988/12/1987c_bpea_bresnahan_reiss_willig_stigler.pdf)) | what all customers leave after running costs is less than the fixed costs: customers needed = fixed costs / what each leaves (p. 7) | small US towns: about 730 people for a first doctor, 580 for a drugstore, 1,890 for an optician (p. 27), and two to four times as many for a second one | The same line, seen from the customers. A test for child care and shops |
| **Waiting under uncertainty** ([Dixit 1989](https://econpapers.repec.org/RePEc:ucp:jpolec:v:97:y:1989:i:3:p:620-38), [1992](https://econpapers.repec.org/RePEc:aea:jecper:v:6:y:1992:i:1:p:107-32), abstracts) | the price is well below running costs, since who closes can't come back for free. Who isn't there yet waits for a price well above all costs. In between nothing moves | worked examples; the gap is large even when little is lost by closing | Left out at first. We say that we close places too early |
| **Whole industries with births and deaths** ([Hopenhayn 1992](https://econpapers.repec.org/RePEc:ecm:emetrp:v:60:y:1992:i:5:p:1127-50), abstract; [Melitz](https://www.nber.org/papers/w8881.pdf), pp. 8 and 13; [Clementi and Palazzo](https://www.nber.org/papers/w19217.pdf), p. 10) | places differ, each has a fixed cost, and those below a cut-off leave. New ones come while it pays. In the third the fixed cost differs too, so the chance to close rises smoothly | in the third, several numbers are chosen so that sizes and the normal death rate of US factories come out (p. 13) | **The spread and the steady state we take**, not the solving by thousands of steps |
| **Many lumpy decisions added up** ([Caballero and Engel](https://www.nber.org/papers/w4887.pdf), pp. 7 and 16) | each acts all or nothing. Of those equally far from where they want to be, the same share acts, and more the further away. The sum needs no single company and no dice | US investment: fits better than a smooth rule | **The way to add up** |
| **Out of cash** ([Gourinchas and others](https://www.nber.org/papers/w27877.pdf), pp. 4 and 14) | what it had in the bank and what comes in no longer pay what is due | accounts of small companies in 11 European countries | **The clock before the lease ends** |

## The form we recommend

For each kind of business, $n$ is the number of places and $S$ what customers want to buy, both 1 at the start. Those still open share the customers, $q = S/n$. Of a dollar of normal sales, $v$ goes to costs that follow customers, $s$ to the smallest staff and all that ends with the door, $r$ to rent. Places differ by $z$, how well each does, with a spread $\sigma$. A place earns

$$
b(z) = (1 - v)\,q\,e^{z} - s - r
$$

- **Close now:** $(1-v)\,q\,e^{z} < s$. Staying costs more than leaving, whatever the lease says.
- **Close when the lease ends:** $b < 0$ at the sales that are *expected*, by the same path that builders of places read ([rule 1](../model/workplaces.md#rule-1-a-place-is-built-when-it-is-needed-and-pays)). Of leases of $T$ years, $1/(12\,T)$ end in a month.
- **Close when the money is gone:** a place that loses $-b$ a year and has reserves $R$ closes at the rate $-b/(12\,R)$ a month on average.
- **Open:** new places come as long as their idea pays at the expected sales, what it costs to set them up included. At the start as many open as close.
- **Good and bad times pass:** each year a part $\delta$ of places draws a new $z$.

Places are kept in some 100 to 400 steps of $z$ for each kind. That is a few million simple operations for 28 kinds over 20 years, with no dice.

**Jobs.** With $\varphi$ the part of staff that a place can't do without, $J = \varphi\,n + (1-\varphi)\,S$. At first only the second part goes, and the rest when places close. In [the map](../model/map.md) this touches four rows: let people go when sales fall, fail, pay rent when sales fall, found companies. With the rule for letting go it could replace the four fitted lines `jobs_per_output_*`. People stay whole: a closed part of a place is rounded as every other flow.

**No spread is guessed.** $\sigma$ is the one at which the normal number of places closes in a normal year. Then the rise of closures in a slump is a result, and past slumps can test it. The form also says how many places lose money in a normal year. That can be held against tax or company accounts, a second test.

**One number is left open: $\delta$.** US factories keep 76 to 84% of a lead over others from one year to the next ([Foster, Haltiwanger and Syverson](https://www.nber.org/papers/w11555.pdf), p. 42, not weighted by size), so 0.2, from 0.1 to 0.3. For shops and care nobody we read has measured it.

## What it does

Tried apart from the engine, for one kind of business with **invented numbers** ($v$ 0.20, $s$ 0.55, $r$ 0.15, lease 5 years, reserves 15% of a year's fixed costs, 8% close in a normal year, $\varphi$ 0.6, $\delta$ 0.2). It shows the shape, not a country. Closing went by the sales of the month here, not by expected ones.

| Places against the start, % | 1 month | 1 year | 2 years | 5 years | In the end |
| --- | --- | --- | --- | --- | --- |
| No shock | 0 | 0 | 0 | 0 | 0 |
| Sales −1% at once | −0.1 | −0.6 | −0.8 | −0.9 | −1 |
| Sales −10% at once | −2.0 | −7.1 | −8.4 | −9.5 | −10 |
| Sales −30% at once | −19.8 | −25.3 | −27.2 | −29.1 | −30 |
| −10% for two years, then as before | −2.0 | −7.1 | −8.4 | −1.6 | 0 |

- **Not in proportion at first.** Thirty times the fall closes about 200 times as many places in the first month. In the end it is in proportion.
- **It doesn't run away.** Each closure sends customers to those still open, so $q$ rises back to 1.
- **Slow to come back.** A year after sales are normal again, half of the lost places are still missing (−4.4%).
- **Small changes in lease, reserves, $\delta$ or the normal rate** move the first year between −6.0 and −8.9%, never the end.

**So for a whole kind of business the sum is smooth, even though each closure is not.** The jump that a town sees when its only child care closes is real, but it needs a place on the map that the engine doesn't have. The app can show it as one worked example.

## Who is left with the bill

- **Landlord:** rent for the rest of the lease, or an empty room. **Lender:** what the closed place owed. **Staff:** notice and severance by law, if there is money left. **Owner:** what was put in.
- **Pay owed to staff.** A guarantee fund and the order in which creditors are paid are different protections. [EU Directive 2008/94, articles 3–4](https://eur-lex.europa.eu/eli/dir/2008/94/oj/eng) requires a guarantee for unpaid claims. The usual minimum is three months. With a reference period of at least 18 months a country may cover eight weeks instead, and national ceilings can apply. In the US, [11 USC §507(a)(4)](https://www.law.cornell.edu/uscode/text/11/507) gives priority among unsecured claims to eligible pay earned within 180 days before filing or the business closing, whichever came first. The [limit per person](https://www.uscourts.gov/sites/default/files/2025-04/instructions-individuals-2025-04v2-instructions.pdf#page=26) is $17,150 for cases filed from 1 April 2025. Neither rule by itself gives staff first claim on collateral pledged to the bank.
- **One rule for closing and for debts.** A separate calculation of company failure would use a spread of its own, for what companies earn against what they owe. Two spreads would close the same business twice. Debts due belong into the money test above, as one more bill, and bad loans are the debts of those that close or can't pay. A place that earns its running costs but not its debts may go on under a new owner. How often is open.

## Proofs to ask for

1. Without a shock closures equal openings in every kind, to the last digit.
2. Sales held at $S$ for good: $n \to S$, without a second fall.
3. A small shock twice as large does twice as much, since the spread has no gap.
4. A country twice as large has twice the places, each as large as before. It holds because places are copied, not stretched.
5. Staff, rent and debts of a closed place each have somebody who loses them.

## What studies disagree on

- **Do those next door gain or lose?** In our form survivors get the customers. But where chains of US shops went bankrupt, other shops nearby closed more often too, since fewer people came ([Benmelech and others](https://www.nber.org/papers/w20254.pdf), p. 2). For child care and doctors the first is likely, for shopping streets not always. How many customers are lost for good is unknown to us.
- **Lack of money or a bad business?** Of US companies that paid 60 to 90 days late, 5% closed in a normal year and nearly 20% in 2008 to 2009 ([Leibovici and Wiczer](https://www.minneapolisfed.org/institute/working-papers-institute/iwp74.pdf), p. 13). Yet companies in good standing made up 2.9 of the 4.1 points by which closures rose in 2008 (p. 20). So both clocks are needed.
- **How far closures rise in a slump.** In the US about 7.5% of companies and 8.5% of places close in a normal year, and for companies it was 1.5 points more in the Great Recession ([Crane and others](https://www.federalreserve.gov/econres/feds/files/2020089pap.pdf), p. 6). Leibovici and Wiczer find 4.1 in other data. It is mostly the very small that close. **This is a test, not an input.**

## What we don't know

- No study we found follows places up to the end of their lease. The rule rests on arithmetic.
- Many closures aren't about money: owners retire, fall ill or begin something else. In the US that is [about half](closing_reasons.md), more in health and care, less in restaurants. They are in the normal rate, so our spread is too wide unless they are taken out first.
- A shock that hits towns differently closes more places than an even one. We only have the even one.
- **Not for the state's own places.** Schools, most hospitals and offices close by a decision on a budget. In the US a 10% fall in pupils raises the chance that a public school closes by only 0.3 percent in the paper's words ([Goulas](https://docs.iza.org/dp17902.pdf), p. 5). Who works alone has no staff to let go and stays while it pays more than what else there is. That comes with the self-employed.

## The facts it needs, by kind of business and country

| Fact | State |
| --- | --- |
| Rent, and what goes to other businesses | On main (`sector_inputs`); pay by kind in `labour_kind_pay` |
| Length of leases | 38 countries on the unfinished branch, weak: two law firms' guides |
| Places closing and opening in a normal year | [Found](business_lives.md): companies in 36 countries, places only in the USA |
| People in a place, by kind | Three sizes for all kinds together (`people_by_workplace_size`), by kind missing |
| Smallest staff $\varphi$ | [Studies](keeping_open.md) from 14 to 63%, by kind only factories and the rest. Child care by law |
| Reserves in months of costs | [Found](keeping_open.md) by kind for the USA. Elsewhere only the cash of all companies together (`company_cash`) |
| Places that lose money in a normal year | Missing, a test |

The unit is the **place** (Eurostat: local unit, US: establishment), since customers and staff belong to it. Debts belong to the company. Where only companies are counted, we say so.
