# When a home loan isn't paid: what the law lets a lender do

## In plain words

Between a missed payment and a forced sale lie many steps, and most cases end before the last one: people catch up, agree on new terms or sell by themselves. The law sets how long a lender must wait before some steps. That is a *not before*. It doesn't say when the step comes, and none of these waits is a time to the sale. No run uses them.

## United States: day 120 and day 121

For a loan on a main home, a lender may not make the first notice or filing of a foreclosure until the loan is **more than 120 days** behind ([Regulation X](https://www.govinfo.gov/content/pkg/CFR-2026-title12-vol8/pdf/CFR-2026-title12-vol8-part1024.pdf), section 1024.41).

- A payment was due on 1 January 2026. 1 May is 120 days later: not yet. 2 May is day 121: allowed by this rule. The official examples count the same way: due on 1 January, 30 days behind on 31 January. State law can ask for more.
- **Four missed payments aren't 120 days.** Payments due on 1 January, February, March and April are all missed by 2 April, day 91.
- **Catching up moves the start.** Days count from the oldest payment that is still unpaid. Who pays January's in March is then behind since 1 February.
- **Exceptions.** The wait falls away if the home was passed on against the contract, or if the lender joins a case of another one.
- **Help stops it.** A complete request for help before the filing holds the filing back until it is decided. One that comes after the filing, more than 37 days before the sale, holds back the sale. Small lenders keep the 120 days, and may not begin while the borrower keeps to an agreed plan.

## Spain: a part, or the whole loan

| What is claimed | What is needed |
| --- | --- |
| The overdue payments | three months unpaid ([article 693](https://www.boe.es/buscar/act.php?id=BOE-A-2000-323#a693)), if the deed and the register say so |
| The whole loan, payments stopped in the first half of its term | 3% of what was lent, or 12 months |
| The whole loan, second half | 7% of what was lent, or 15 months |

- For the whole loan the lender must also have demanded the money, left at least a month to pay and warned of the claim ([article 24 of Law 5/2019](https://www.boe.es/buscar/act.php?id=BOE-A-2019-3814#ar-24)). Who pays in that month stops it.
- **Months, not instalments.** Where people pay each quarter, one missed instalment is three months, and four are twelve.
- Of 200,000 lent, 3% is 6,000. With 1,000 a month unpaid that takes six months, not twelve: the first of the two that is met counts.
- The law doesn't say which limit holds if payments stop exactly at half of the term. The engine then answers *unclear*, unless both are met.
- Older contracts follow article 24 too, unless the borrower shows that their own terms are better, or the whole loan was called in before June 2019.
- From 25 January 2027 a new article 25 ter asks lenders to have a policy of trying, where it fits, to agree on new terms before they claim the whole loan or go to court.

## United Kingdom and Japan: other starting points

| Where | The wait | Counts from |
| --- | --- | --- |
| England and Wales | 15 business days' written warning, and a claim only as a last resort ([protocol](https://www.justice.gov.uk/courts/procedure-rules/civil/protocol/prot_mha), 5.8 and 7.1) | a **broken agreement** about what is owed |
| United Kingdom | lenders who signed the [Mortgage Charter](https://www.gov.uk/government/publications/mortgage-charter-2026/mortgage-charter) don't make people leave within a year, with exceptions | the **first missed payment**; the court case can run in that year |
| Japan, one bank | the whole loan is owed at once if the borrower is still behind on the next due date ([contract](https://www.okinawa-bank.co.jp/_files/00046558/jyutakuloan_yu.pdf#page=2), article 5) | a **written demand** |
| Japan, housing agency | six months without a buyer can lead to an auction or to another broker ([guide](https://www.jhf.go.jp/files/topics/5253_ext_99_0.pdf), 5 (2)) | the **first contract with a broker** |

Japan's other numbers are of single places: one court told of eight months from the request for an auction until the money is shared out.

## Why these don't add up to a time

Waits overlap. The middle of one step plus the middle of another isn't the middle of both. And only the cases that got to the end are counted, not those that were settled or still run. It would take the same loans followed from the first missed payment to the sale. Until somebody publishes that, the time [stays unknown](home-loan-numbers.md#england-and-wales-from-the-claim-to-the-day-the-home-is-taken-back).

The rules are shortened here and are no legal advice. The [research note](../research/mortgage_sale.md) names all sources.

## In the code

- The rules: [`mayFile`](../../src/engine/model/arrears.ts), [`requestStopsSale`](../../src/engine/model/arrears.ts), [`mayClaimOverdue`](../../src/engine/model/arrears.ts) and [`beforeWholeClaim`](../../src/engine/model/arrears.ts).
- Their numbers and the times: [`US_FILING`, `SPANISH_CLAIM` and `STEP_TIMES`](../../model/arrears.ts).
