# How to renew a number when a site refuses a request

Use the group in the [access register](source_access.md). Protect the original check date. A person can sometimes read a work that a program cannot fetch. A file can be kept and used only on the publisher’s terms. Never post raw extracts, substitute a mirror or mark an observation as freshly checked on the strength of a link.

## The largest groups

- **Service.** The World Bank and ILO account for 29,473 facts here. Compare the indicator and edition against the permitted service used by each script. The policy checks cleared the literal paths at api.worldbank.org, data360api.worldbank.org and rplumber.ilo.org. Name both the data service and the definition page. Check third-party rights by series. Do not retry blocked web pages.
- **Fund.** Hold automated refreshes across all three IMF sites, including the 21,440 direct facts. See [the restrictions on bulk downloads and redistribution](licences.md). Keep the edition, attribution and changes visible. Require permission covering the intended use before obtaining bulk data, even if a policy file later becomes available. Otherwise seek separate national releases or mark the series unavailable on renewal.
- **Labour.** US Bureau of Labor Statistics sites account for 2,259 direct facts. For a human-supplied public release, verify the edition, table, population and any third-party terms before using it. Separate spending by tenth from spending by fifth and pay by occupation. Match classifications before applying a crosswalk.
- **Groningen.** The [Penn World Table](https://www.rug.nl/ggdc/productivity/pwt/) 11.0 workbook and [WIOD](https://www.rug.nl/ggdc/valuechain/wiod/wiod-2016-release) 2016 national tables are recorded under CC BY 4.0. Their store refuses programs. With permitted human-supplied files, record version, file ID (554105 and 199099 respectively), attribution and changes. Check capital ratios and depreciation separately from input shares. For labour-share comparisons use the separate 10.01 release (file 354098) with its own terms.

## Smaller groups

- **Accounts.** The BEA annual text file is blocked. Its two current and eight historical comparisons need the corresponding dated release. Separate [ownership](us_ownership_sources.md) and [housing](source_replacements.md) depend on other paths.
- **Facts.** Use the [new sources and limits](source_replacements.md) for monetary targets, Bahrain, US debt and China. A report of one rule can support a citation, never a table extraction.
- **Farms** and **Unions.** Follow the [farm, migration and currency union checks](collective_sources.md). A regional target or a minimum entitlement needs its scope.
- **Laws** and **Small.** Follow [the publisher list](national_sources.md) for the legal texts, central banks, public funds, budgets and Delhi survey. Record the jurisdiction before quoting a number.
- **Script.** Do not use the blocked French ZIP, CSV or US renderer. Keep the optional French comparison out until an authorised release is available. Verify the US discretionary period from the regulation. Check Statistics Norway’s service response before the three loans or their comparisons are renewed.
- **Papers.** Retain bibliographic references. Cite a finding only when supported by a permitted reading. Defer file-based replication or remove its claim of verification. No current fact here needs an automatic download.
- **Records** and **Review.** Wait for a readable policy and matching release, or cite an independent authorised publisher. Keep any unverified comparison out of current sign-off. The UK legislation host alone covers 256 facts. The US Census survey page covers 78. Give these priority over one-off citations.

Earlier requests for possible future additions, such as paid research papers, do not establish that the app uses those files. For additions, obtain only the specific permitted item required and keep a missing value where the evidence falls short.

## Repeating the audit without fetching a file

Run `npm run data` once after changing the records. Run `npm run --silent sources:audit -- --summary` for current counts or omit `--summary` for the full JSON. The audit reads the local database, tracked scripts and the [dated path register](../../scripts/sources/access-2027-01-01.json). It makes no requests. It counts every distinct effect row once even when two sites support it. Compare each column separately. The [original totals](source_access.md) stay as a dated reference as sources change.

For a permitted update, set `SOURCE_AUDIT=1` on the normal loader. The downloader records each policy decision, date, redirect and outcome in `data/raw/access/routes.jsonl`. Only recognised series selectors are retained from query strings. Set `SOURCE_ID` for a single-source job if the URL alone cannot identify it. Keep this log local. A recorded response means bytes arrived. Verification of the file, units, edition and rights comes separately. Neither the audit nor the log renews a reading date.

[The series list](../../scripts/sources/series.ts) maps the 34 World Bank, seven DataBank and 21 ILO definitions to service paths and loaders. The date is when we read the edition. For example, the saved World Bank capital ratio file (FB.BNK.CAPA.ZS) reports a 16 December 2026 update. The quarterly debt file (DP.DOD.DECF.CR.CG.CD) reports 13 November 2026. The ILO employment file (EMP_TEMP_SEX_ECO_INS_NB_A) identifies each survey and year separately. Check the [series terms](https://datacatalog.worldbank.org/public-licenses) and the [ILO conditions](https://www.ilo.org/rights-and-permissions) for each edition. The Nigerian remittance reference has no active loader of its own. Data360 is a separate earlier comparison of seven republished ILO series. No new Data360 reading is implied.
