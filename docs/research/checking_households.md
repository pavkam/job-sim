# Checking household income, spending, wealth and rent

On 2 January 2027 the second reader rebuilt 3,721 comparisons. The change to world rent below still needs an independent reader. Run `node scripts/data/renew_households.mjs --verify` with the archived inputs. Name any of the groups below before the flag for a smaller check. Use `--apply` to write the checks. No file is fetched by this review.

| Group | Rebuilt | Scope |
| --- | ---: | --- |
| family | 895 | 710 household shares, 142 other-earner estimates and 43 comparisons with donors |
| care | 20 | Child care jobs, sales, sole providers and public funding |
| work | 72 | 16 sole-earner shares and 56 cumulative limits on meeting expenses |
| panel and worry | 29 | Two US transitions and 27 survey balances |
| money | 137 | 46 shortfall records, ten US ownership shares and 81 cohort entries |
| wealth | 185 | 174 totals and asset shares, plus 11 estimates of totals alone |
| spend | 245 | 230 spending records and 15 actual-rent shares by income |
| tenure | 1,957 | National and income group tenancy, moving and running contracts, including the estimated shares of paid rent |
| rent | 181 | 42 national accounts and 139 estimates |

## What changes with the survey

`family` joins ILO population and employment on country, survey and year before checking coverage and employment by sex. It reproduces [nine breaks in coverage](household_comparison.md). In Madagascar the estimated chance that another adult earns falls from 84.90% in BA:7423 in 2015 to 55.72% in BX:220 in 2022. The newer survey covers only 795,024 of the 6,527,011 people in the earlier denominator. Tunisia drops from 3,636,708 to 9,647. These comparisons cannot separate a change at home from a change of survey. Historical groups remain separate.

In the 2025 US Survey of Consumer Finances everyone at the same normal income has the same chance of falling either side of a tenth. The reviewer grouped tied observations first and split their combined weight at every boundary. The ten shares cover all families. The 81 entries concern employees aged 25–64 and their job groups. Liquid savings use the weighted median among those with positive wage income. The shortfall review also checks the US and Mexican surveys, OECD controls and world estimates.

`wealth` uses six asset classes before debt and matches year-end stocks with annual GDP in local money. The latest distribution can be a different quarter. The eleven estimates require both coordinates inside the range of measured donors. Each check rebuilds the order of the five neighbours using log income per head at purchasing power parity and log debt. Only a gross total is borrowed.

## How to reproduce the rent calculation

Use the original UN census list and the matched Brazil and India observations. Six places added to the country list after the census import cannot silently change the donor medians. Keep unknown tenure out of the denominator, require less than 15% unknown and preserve a published zero. The Indian hired-dwelling observation from NSS report 584 is an input pending another reader. The remaining records include two caps at the reported cost of housing in the lowest fifth.

Pair each rent fifth with both of its consumption tenths. The middle of 33 ratios of accounts to directly surveyed rent is 0.81755452. Apply that adjustment only to the 139 countries without a direct accounts total. Retain the ten Kiribati consumption weights without using them to manufacture a rent profile. None of the 96 retired estimates returns.

The old world figure of 3.61136% still included withdrawn totals. With 181 eligible countries the GDP-weighted result is 3.61022%. They cover 99.88% of recorded national GDP. Measured totals cover 57.49% of the included GDP. The other country totals are estimates. Check both imports without writing by running `RESUME=1 node scripts/data/economy_rent_fill.mjs --verify` and `RESUME=1 node scripts/data/economy_rent_total.mjs --verify`.

## What remains open

The US rent extract lets us check the five ratios of payments to consumption. It cannot stand for the missing Consumer Expenditure tables. The remaining 278 spending ratios, 110 weights and ten cheap-meal shares require their own original releases. The other countries use Japan's FIES, Brazil's POF and the UK family spending tables. In the Brazilian tables split every income class crossing a fifth in proportion to family counts before dividing spending totals.

All inputs stay in the local archive under `data/raw/`. See the group readers in `scripts/data/lib/household-*.mjs` and `survey-money.mjs` for file names, years and fields. Responses from the same publication check how it was read. For an estimate the comparison tests the arithmetic and scope, and cannot measure whether a particular family would face the predicted shortfall.
