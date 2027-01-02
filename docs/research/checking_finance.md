# Checking the finance and budget inputs

On 2 January 2027 the local comparison recorded 3,880 calculations. Of these, 3,839 were independent readings of existing numbers. The 41 calculations that changed a number are the entrant’s own work. They need a second reader. The count of current checks rose by 3,801 because 38 previously checked country estimates changed.

Run `node scripts/data/renew_finance.mjs --verify` with the original editions in `data/raw/`. Add a group name before the flag to select just that group. The command without a flag reports results and leaves the model alone. Only `--apply` writes checks and the corrections below. None of the readers downloads a file.

| Group | Calculations | What the comparison covers |
| --- | ---: | --- |
| payroll | 825 | Income tax and both sides of social contributions, including Romania |
| growth | 283 | Real GDP and the price deflator at the stated endpoints |
| markets | 133 | Trailing earnings multiples, ten-year yields and two national market figures |
| floating | 4 | Debt exposed to changing interest rates |
| currency | 1,238 | 1,162 investment positions, 70 debt splits and six reserve currencies |
| borrowers | 4 | Corporate loans in Kazakhstan, Uzbekistan and Turkey and the Turkish household restriction |
| holders | 705 | Five creditor categories, keeping the previous 220 comparisons separate |
| budget | 314 | Inventory status, national and union thresholds, adjustment paths and periods |
| capital | 331 | 42 financing shares, 145 statutory tax rates, 105 marginal rates, one world tax estimate and 38 revised medians |
| cash | 2 | Deposits in Colombia and company loans in Canada |
| losses | 41 | Duration, expiry and income limits in the laws and tax guidance of 17 countries |

## A reporting unit can cover several currencies

The OECD financial balance sheets report national currency as a unit of account (`UNIT_MEASURE=XDC`). The currency of the contract has its own dimension. Selecting the first row expressed in national money sometimes picked only contracts denominated in that money. The imports now require all denominations (`CURRENCY_DENOM=_T`). A missing observation stays missing.

| Measure | Before | After | Basis |
| --- | ---: | ---: | --- |
| Borrowed share of company capital, Colombia | 22.0% | 24.9% | Consolidated 2024 closing liabilities |
| Borrowed share of company capital, Hungary | 17.5% | 35.1% | Consolidated 2025 closing liabilities |
| Company cash over GDP, Colombia | 9.27% | 12.25% | Non-consolidated 2025 assets |

For each balance sheet the calculation joins F3 securities, F4 loans and F5 equity in the same year, instrument scope and accounting sector. It uses quarter four only when the corresponding annual series is incomplete. Of 139 estimated borrowing shares, 38 changed. The worldwide median went from 31.3% to 31.8%. The 43 company cash observations give the same 138 estimates after correction. The Colombian deposit share is still below the middle of the five upper-middle-income observations. The Canadian loan calculation uses the bank share of company borrowing estimated from ECB loans and Eurostat accounts.

The Kazakhstan workbook published on 25 December places both amounts used for the upper bound in **November 2026**. October gives about 27.9%. November gives 32.5%. The workbook separates currency and borrower totals but does not cross the two, so the actual company share could be lower. In the Turkish financial stability report, table III.2.1, the bank rows in August 2026 give 34.2 divided by 35.7 plus 34.2, or 48.9%. The household zero follows the restriction on new loans and is a proxy for the stock.

## What was observed and what was inferred

The payroll reader computes the liability from changes in marginal rates at successive thresholds. It checks pay just below and above each change, including caps. The OECD schedules are checked against reported bills at 67%, 100%, 133% and 167% of average earnings for one adult without children. A slope estimated from those bills is a reconstruction. Three entries with unusual decimal scales were checked against the prior year and the schedule, in Greece, Portugal and the United States. The checks do not turn an inferred bracket into enacted law.

Tax on an additional investment uses the composite marginal rate under fixed financial assumptions. The combined statutory rate applies to taxable profits. A loss offset expressed as a share of the original loss, as in Poland, cannot be treated as the same share of a future profit. Where the source is silent about a time or amount limit the relevant estimate remains labelled as such.

The EU adjustment period is four years, extendable to seven. The ordinary debt decline applies between the two debt reference points and the stronger decline above 90%. The deficit procedure has its own structural adjustment benchmark. The 59 entries from the 2021 fiscal rules inventory record the existence of rules only. Thirteen US and Eastern Caribbean entries were examined again but reserved for a different reader.

The creditor comparison keeps face-value and market-value tables separate. Bank claims use both central and local government. Foreign holdings take precedence when domestic reporting overlaps. Unreported fund holdings can sit in the residual. Floating-rate debt excludes separate inflation-linked rows. The Brazilian comparison uses the published gross debt response to a one-point interest change as a proxy.

## Files and gaps

The input folders are `state_budget`, `tax_laws`, `markets`, `second`, `currency_shares`, `debt_holders`, `market_loans`, `budget_rules`, `bank_rules`, `residence`, `capital_cost`, `banks`, `company_losses` and `dated_sources`. The borrower reader uses the November STB worksheet in `market_loans/kaz.xlsx` and the three central-bank and decree files named by source ID. The PDF checks of the Brazilian image and the Turkish table pin the edition read by hand.

- Egypt still needs both household loan totals in the same May 2026 bulletin. The one available report only establishes the nongovernment totals.
- The April 2026 IMF Fiscal Monitor appendix is missing for 45 remaining maturity checks. The four earlier comparisons and the separate country estimates are not counted here.
- The 360 capital and depreciation observations require the reviewed Penn World Table 11.0 release. The optional `stock` group validates the local file, resolves the named Data sheet, then selects the latest complete year for real net capital, real output and depreciation. The default run reports an unavailable release and stops on a fingerprint mismatch. An explicit `stock` run requires the file.
