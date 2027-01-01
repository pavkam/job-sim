# When an employer fails, how much pay reaches the worker?

1 January 2027. Evidence for the simulation. These notes describe particular laws and published examples. They cannot decide an individual claim. Check the law at the relevant date, the proceeding, the type of worker and whether the business transfers to a buyer.

**Keep two separate calculations.** The estate can owe a worker money without enough assets to pay it. A guarantee can put cash in the worker's hands even when a bank is first in line. Neither the worker's statutory entitlement nor the ranking alone tells us how much to credit to a household this month.

## What we have

- The data contain notice and severance schedules for 197 places and a world row. [The closing calculation](../../src/engine/model/leftUnpaidHere.ts) adds the two obligations for an estimated length of service. It has no separate observation of wage arrears. An employer can have none.
- [The two orders of payment](../../src/engine/model/leftUnpaid.ts) illustrate extremes. If lenders are owed 100, staff 20 and the observed lender recovery is 60%, the inferred assets are 60 with lenders first and 80 with staff first. The lender recovers 60 either way. That calculation holds bank recovery fixed. It cannot say what would happen if the law changed and the assets stayed the same.
- [Places taken whole](../../src/engine/model/takenPlaces.ts) spend their remaining cash first. Treat that payment as reducing what is owed before calculating a guarantee. Never apply the same settlement again when the firm runs out of money.

## Test the claim on a fixed estate

Suppose the same creditors have a **fixed 60** to share after costs. Ignore collateral and other creditors for this illustration. On ordinary wage priority the employee could receive 20 and the lender 40. With the lender first, the employee could receive zero and the lender 60. If the claims share the same rank, they would receive 10 and 50.

Suppose a fund first advances 12 of the 20 and takes over the same rank for that amount. Under wage priority the employee gets another 8, the fund recovers 12 and the lender gets 40. With lender priority the fund loses 12, the employee loses 8 and the lender loses 40. Losses add to 60 in both cases. Where the fund has a different rank or no right to recover, use that rule. A public advance is a cost to the fund net of recoveries. It never increases the failed firm's assets.

## What the sources establish

[ILO Convention 173](https://normlex.ilo.org/dyn/nrmlx_en/f?p=NORMLEXPUB%3A12100%3A0%3A%3ANO%3A%3AP12100_ILO_CODE%3AC173) lets a country accept protection by preference, guarantee or both. Its [preference rules](https://www.ilo.org/dyn/normlex/fr/f?p=1000%3A12100%3A0%3A%3ANO%3A%3AP12100_INSTRUMENT_ID%2CP12100_LANG_CODE%3A312318%2Cen%3ANO) include at least three months of pay and its [guarantee rules](https://www.ilo.org/dyn/normlex/en/f?p=NORMLEXPUB%3A12100%3A0%3A%3ANO%3A12100%3AP12100_INSTRUMENT_ID%3A312318%3ANO) at least eight weeks, together with specified other claims including severance. They allow limits. [Ratifications and declarations](https://www.ilo.org/dyn/normlex/en/f?p=1000%3A11300%3A0%3A%3ANO%3A11300%3AP11300_INSTRUMENT_ID%3A312318) vary. A signature or a general preference cannot identify who beats a mortgagee. The [European Commission](https://employment-social-affairs.ec.europa.eu/policies-and-activities/rights-work/labour-law/working-conditions/employer-insolvency_en) explains the EU minimum of three months of remuneration, or eight weeks within a reference period of at least 18 months. Domestic ceilings and special cases matter. The [OECD's earlier Asian comparison](https://www.oecd.org/content/dam/oecd/en/publications/reports/2001/03/insolvency-systems-in-asia_g1ghg95f/9789264189539-en.pdf#page=379) illustrates why the type of security matters even within the same country. Never use its historical example as a current cap.

- [All 27 EU countries](employee_claims_europe.md) with the claim and the guarantee side by side.
- [25 other economies](employee_claims_elsewhere.md), including the UK, North America, East Asia, India and South Africa.
- [25 more in the Americas](employee_claims_americas.md), [41 in Africa](employee_claims_africa.md), [18 across North Africa and the Middle East](employee_claims_middle_east.md), [18 in Eurasia](employee_claims_eurasia.md) and [26 in Asia and the Pacific](employee_claims_asia.md). Together the seven notes cover all 180 simulated places. Some entries document a gap or a historical rule. No world law can fill those cells.
- [Country recovery and time](recovery_by_country.md) and [bank enforcement](creditor_losses.md) describe what lenders eventually get back under the prevailing system. Subtracting employee preference from that observed recovery a second time would overstate losses.

## What needs to be written

For each claim separate pay for work already done, pay during notice, pay in lieu of notice, accrued leave and severance. Keep the date earned, the statutory limit and the eligible amount per worker. Classify them against collateral, estate expenses, preferred unsecured debt and the ordinary pool. Record the fund's qualifying event, deadline, waiting time, cap, payer and right of recovery. The number of months protected, how long the worker has to file and how long payment takes are different clocks.

Where those pieces are missing, retain the two illustrative orders, show which facts are missing and leave the national rule unset. Do not assign an average law, assume immediate cash, or treat a failed search as proof there is no protection.
