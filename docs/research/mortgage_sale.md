# From the first missed payment to a forced sale

The [calculation](../../src/engine/model/homeMoney.ts) asks for months from first missed payment to sale. A household can catch up, agree new terms or sell voluntarily. Among those that do reach a forced sale, the dates for calling in the loan, starting proceedings, taking possession, transferring ownership and distributing the proceeds can all differ.

## What the one measured interval covers

For England and Wales, [April–June 2026](https://www.gov.uk/government/statistics/mortgage-and-landlord-possession-statistics-april-to-june-2026/mortgage-and-landlord-possession-statistics-april-to-june-2026) gives a median of 49.1 weeks from mortgage claim to repossession. Multiplying by 84 and dividing by 365.25 reproduces the stored 11.29 months. In [July–September](https://www.gov.uk/government/statistics/mortgage-and-landlord-possession-statistics-july-to-september-2026/mortgage-and-landlord-possession-statistics-july-to-september-2026) the comparable figure is 52.0 weeks, or 11.96 months. The 49.0 weeks for outright orders alone misses suspended orders. Both quarters leave out the time before a claim and the time from repossession to sale.

Under the [pre-action protocol](https://www.justice.gov.uk/courts/procedure-rules/civil/protocol/prot_mha) §§5.8 and 7.1, a lender should give 15 business days' written warning after breach of an agreement and allow a remedy. A claim is a last resort. Signatories to the [Mortgage Charter](https://www.gov.uk/government/publications/mortgage-charter-2026/mortgage-charter) undertake, with exceptions, to avoid making a covered borrower leave without consent within a year of the first miss. That year can overlap proceedings. Adding it to the court median would double count time.

## When can a case start?

**United States.** For covered principal residences, [Regulation X](https://www.govinfo.gov/content/pkg/CFR-2026-title12-vol8/pdf/CFR-2026-title12-vol8-part1024.pdf), §§1024.30–31 and [1024.41(f), (g) and (j)](https://www.law.cornell.edu/cfr/text/12/1024.41), normally bars the first required foreclosure notice or filing, judicial or otherwise, through day 120 of delinquency. The loan must be **more than** 120 days delinquent. Count from the unpaid periodic payment's due date, allowing for cure. A calendar count of four missed payments will give the wrong boundary. Exceptions include a due-on-sale violation and joining another lienholder's foreclosure. Small servicers retain the initial restriction and separate protections for borrowers performing under an agreement. Where paragraph (g) applies, a complete request for loss mitigation after filing and more than 37 days before sale can still prevent sale pending resolution.

**Spain.** [Civil Procedure Act, article 693](https://www.boe.es/buscar/act.php?id=BOE-A-2000-323#a693), distinguishes a claim for overdue instalments from calling in the entire balance. The former can proceed for at least three monthly instalments or equivalent, subject to the deed and registration requirements. For the latter, [Law 5/2019, article 24](https://www.boe.es/buscar/act.php?id=BOE-A-2019-3814#ar-24) covers specified residential loans involving an individual borrower, surety or guarantor. It requires arrears, a demand allowing at least one month to pay and warning of a full claim, and the applicable amount test.

- In the first half of the term the threshold is 3% of original principal. Twelve monthly instalments or the equivalent suffice to meet it.
- In the second half it is 7%, with fifteen monthly instalments or the equivalent sufficient.

The percentage can be reached sooner. Check transitional provision 1(4) for earlier contracts, more favourable terms invoked by the debtor and prior acceleration. None of these dates establishes an auction date. From 25 January 2027 a new article 25 ter requires a policy of seeking renegotiated terms, where appropriate, before such a claim.

## Japan

[Bank of Okinawa, article 5(1)(i)](https://www.okinawa-bank.co.jp/_files/00046558/jyutakuloan_yu.pdf#page=2) gives one contractual route to immediate repayment in full. After late payment and a written demand, the borrower remains behind at the next due date. A [guarantor paying the lender](https://www.bk.mufg.jp/kariru/jutaku/column/019/index.html) can still pursue the borrower. In the [housing agency's April 2026 guidance](https://www.jhf.go.jp/files/topics/5253_ext_99_0.pdf), §5(2), six months **from the first brokerage contract** without a prospective buyer can prompt an auction or a change of broker. Counting six missed payments would start that period at the wrong event.

[Fukushima District Court in 2016](https://www.courts.go.jp/fukushima/vc-files/fukushima/file/280705.pdf#page=7) described roughly three months from application to the direction to conduct a sale and eight to distribution. A [2007 Ministry of Justice hearing](https://www.moj.go.jp/content/000011267.pdf#page=6) records one servicer's eight to ten months across a mixed portfolio. The estimates have different endpoints and populations. The courts explain that [ownership transfers on payment](https://www.bit.courts.go.jp/words/ka-ko/ka03.html), normally [due within a month of final sale authorisation](https://www.bit.courts.go.jp/words/ta-to/ta11.html). We found no current national duration from first miss to that payment.

## Effect in the model

[The market calculation](../../src/engine/model/homeMarket.ts) uses the previous month's change in mortgage defaults. It divides the positive part times the mortgaged share times 12 by the delay and annual turnover. It never schedules a particular sale. Holding the other inputs fixed, replacing 49.1 by 52 would lower this ratio by 5.6%. This is a sensitivity calculation. [Current coverage](housing_register.md) lacks the joint buyer inputs for that comparison in a country run.

Keep geography, cohort and both dates with each observation. Store filing rules separately. To estimate the full interval, follow the same loans through completion and report cures, withdrawals and unfinished cases. Separate medians cannot supply that result.
