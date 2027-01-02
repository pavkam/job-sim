# Which public debt falls due in the first year?

At the end of 2025 Portugal had to repay or refinance 27.36% of its debt within one year. The average term alone would suggest about half as much. Czechia goes the other way. On 1 January 2027 we recomputed the [earlier comparison](debt_costs.md) from both original releases read on 30 December.

## What the simulation renews

Without a dated calendar, [the monthly calculation](../../src/engine/model/stateDebt.ts) applies a share of 1 / (12 × years) each month, capped at one. With debt held constant, the **volume** renewed in a year is 1 / years for these countries. That volume can include some of the new loans more than once. The share of the **opening balance** replaced at least once is one minus the twelfth power of the monthly survival share. That is the closer comparison with a calendar of maturities.

| Country | Mean years | Annual volume | Opening balance replaced | ECB due in one year |
| --- | ---: | ---: | ---: | ---: |
| AUT | 12.4 | 8.06% | 7.77% | 14.94% |
| CZE | 3.2 | 31.25% | 27.14% | 12.04% |
| POL | 5.3 | 18.87% | 17.32% | 10.30% |
| PRT | 7.7 | 12.99% | 12.24% | 27.36% |

## Two sources, eight overlaps

[ECB, GFS, GD.TS, annual, 2025](https://data-api.ecb.europa.eu/service/data/GFS/A.N..W0.S13.S1.C.L.LE.GD.TS._Z.XDC_R_GD._T.F.V.N._T?startPeriod=2023&format=csvdata) covers the consolidated Maastricht debt of general government at face value. TS includes **all original terms** with at most a year remaining. The 22 observations cover AUT BEL BGR CYP CZE DEU EST ESP FIN FRA HRV HUN ITA LTU LVA MLT POL PRT ROU SWE SVN SVK. The release marks BEL DEU ESP MLT SVK provisional and CZE estimated. DNK GRC IRL LUX NLD have no values. No break flag appears in this 2023–25 extract. Preserve the status with each year.

[World Bank, Quarterly Public Sector Debt, source 20](https://datacatalog.worldbank.org/search/dataset/0037906/quarterly-public-sector-debt), release of 13 November 2026, covers securities and loans here. Use the same country and quarter for all six general government series in percent of GDP. Add the short-term amounts (DSDS, DSLO) and the long-term amounts with at most one year remaining (DLDS and DLLO with L1). Divide by the two **all-maturity** amounts (DLDS and DLLO without L1). The codes start with DP.DOD and use CR, GG and Z1. The [comparison script](../../scripts/data/debt_due.mjs) names each series. Adding short-term amounts to the denominator again would count them twice. In Brazil the amounts originally issued for at most a year round to 0.00% of these instruments, against 25.77% including the long-term debt coming due.

| Latest common quarter passing the screen | Countries |
| --- | --- |
| 2026 Q2 | BGR BRA CRI DEU ISL ITA LTU MEX MKD MLT ROU SVK SWE THA TUR |
| 2026 Q1 | RWA SLV |
| 2025 Q4 | PER |
| 2025 Q2 | HND IDN MUS |
| 2024 Q3 | LCA |

The screen takes the last complete quarter and compares its two instrument totals with the model's 2025 public debt ratio. BGD (58.9%) and KOR (0.1%) fail the 60% minimum. BIH and GEO report zero long-term securities in the last year and the script excludes them. A zero needs checking for missing coverage. The screen is approximate. Lithuania reaches 110.4%, showing why periods and definitions matter. Keep the early end dates in the table visible as gaps.

Matching **2025 Q4** in the eight shared countries gives ECB and World Bank percentages respectively of BGR 10.76 and 3.99, DEU 17.87 and 17.33, ITA 19.21 and 14.50, LTU 9.49 and 8.92, MLT 15.76 and 14.47, ROU 16.36 and 14.39, SVK 6.47 and 6.35, SWE 28.16 and 30.88. Even after aligning dates, using one as a replacement for the other can change the answer materially.

## What to preserve

The two files give 44 comparisons across 36 countries. The reciprocal of the share is within 25% of the recorded mean term 18 times and outside 26 times. Before 2 January, [the checks](../../model/checks/state/yearsUntilRepaid.ts) retained 36 comparisons across 30 countries. The missing eight were ECB BEL MLT PRT SWE and World Bank ISL LCA MUS TUR. Retain the raw share, date, scope and difference. The reciprocal is a comparison under a constant renewal rule. It cannot recover an average maturity from one point in a repayment schedule.

## Restoring the eight comparisons on 2 January

The archive contained all 44 at commit `d564f9b30`. A later migration (`9d4e12feb`) looked in the old CSV history for each check's original number. These comparisons arrived after the switch to TypeScript. Where history had no number, the migration tried to recover it from the reciprocal and its percentage difference. Both had been rounded to one decimal. Replaying the 0.5% test rejected exactly the eight above. The new records keep both at full precision. The tolerance for changes to an original number is unchanged.

Run `node scripts/data/debt_due.mjs --verify` with the archived GFS file and all six QPSD series. This checks every value, period, status and comparison against the saved records. All 44 comparisons remain visible. The 22 ECB schedules are separate [opening shares](../../model/checks/state/dueWithinYear.ts). Provisional and estimated statuses stay with them. Only eight have a second, partial comparison for that same quarter. We never use the partial measure to set a repayment date.

The [interest calculation](../model/state.md#what-the-debt-costs-and-who-gets-it) spreads the observed share uniformly over twelve months. That spread and the use of Treasury floating coupons as a proxy in Poland are assumptions. Interest changes neither advance nor defer a principal payment.
