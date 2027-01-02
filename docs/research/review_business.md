# A second reading of businesses: size, costs, life and money

Read on 2 January 2027 by dev-2, who entered none of these records. `node scripts/data/review_business.mjs` reads the tables of the publishers again and works every number out with formulas of its own (`scripts/data/lib/business-review.mjs` and `business-review-more.mjs`). `--write` puts the checks beside the records, `--verify` tests that they still hold, `--detail` shows what differs. No record was changed.

| Ticket | Records | Read again | Of these, in open doubt | Left open |
| --- | ---: | ---: | ---: | ---: |
| #2340 size of workplaces, closings by size | 842 | 842 | 12 | 0 |
| #2341 costs and profit | 284 | 284 | 0 | 0 |
| #2342 cash, start money, people who work alone | 233 | 233 | 0 | 0 |
| #2339 survival and reasons for closing | 757 | 653 | 0 | 104 |
| #2329 banks and the cash of companies | 261 | 253 | 0 | 8 |

## What a check here means
Most checks use the **same table** as the record. They test the reading, the definition and the sum, and not whether the publisher is right. The notes say which. Tables of the Census Bureau, Statistics Canada, the central banks, the IMF and the BIS came from files that the team had stored on 30 and 31 December 2026, because those sites refuse programs. They are the same edition as the record, so a later correction would not show. Tables of the ILO, Eurostat, the OECD, the World Bank and the American tax office were downloaded anew.

Numbers lent from one country to all others, mostly from the United States, were only worked out again. Whether they hold elsewhere is untested.

## Where the table gives something else
- **Albania 2024, Switzerland 2024 and Ukraine, people by size of company (Eurostat).** The sizes add up to 78%, 93% and 99% of the published total. Albania shows 89,362 people in companies of up to 9, after 212,212 the year before. As shares of the total, large companies of Albania have 0.406 and not 0.518, and small ones 0.378 and not 0.207. We don't know which count is off.
- **Korea 2020, people by size of company (OECD).** The sizes add up to 112% of the total: 18.39 against 16.42 million. Large ones have 0.374 and not 0.334.
- **Colombia, cash of companies (OECD).** The table has one line for deposits in pesos and one for all currencies. The record took the first, 0.0927. All other countries have the second, which is 0.1225 here. The same number is part of the median that fills in countries of upper middle income.

The finance update corrected Colombia before this set of checks was added. The new comparison belongs to #2677. The twelve size comparisons remain open since we cannot tell which count explains the gap.

## Definitions that we tested
- **Size bands of the ILO.** In 61 surveys the broad bands 1–4, 5–49 and 50 or more were set against the sum of the detailed ones. 60 are within one in a hundred, Liberia within 1.3. So "5–49" has the meaning that [workplace_bands.md](workplace_bands.md) gives it. Where a survey has only broad bands, 40.2% of the middle one counts as 5–9, the middle of 79 countries. Nobody has counted that in the country itself.
- **Newer surveys passed over.** Bangladesh, Jordan, Namibia, Rwanda, Somalia and Kosovo have later ones in which too much is unknown. Ivory Coast 2019 and Zambia 2018–2022 have only broad bands, and the record prefers an older detailed one.
- **Places, companies and people.** In the American tables a place, a company and its staff have three different rates. The line for large is 500 people there and 250 in Europe, so the two can't be held against each other.
- **Survival.** Each count was set against those that opened as many years earlier as the age says. The OECD's own rates agree with the division in all 195 cases, by less than 0.001. For all Korean businesses, also those without staff, the table has only the rate and no count of survivors. The 17 records now cite the reported percentage and identify the opening cohort. The opening count is used only for the minimum cohort size. The rates themselves are unchanged. Run `node scripts/data/business_lives_oecd.mjs --scope --verify` and `node scripts/data/workplaces.mjs --scope --verify` with the archived editions to verify the text and numbers for Korea and the twelve size records.
- **Reasons for closing.** All 98 divide by companies that had stopped. Owners could name several, so the reasons can't be added.
- **Profit and costs.** Costs are parts of sales of the same companies, with and without a profit. Interest paid is a cost, and wear is its own line. For some kinds the line of profit is kept back. There we took the middle of what the other lines allow.
- **Cash in months.** The two published steps, less than one month and three or more, are parts of those who knew. The number of months was derived from the same two steps, so the three fit but do not test each other.
- **Start money of people who work alone.** In 19 kinds the middle owner is in the lowest class, under 5,000 dollars. Where in it is a guess.
- **Loans in other money.** Each share divides loans to companies, or to people, by all loans to the same borrowers in the country. The share of the IMF is for all loans of the banks and stands in for companies.
- **Loans to small companies.** What is small differs by country. In 49 of 51 countries the amounts give the quoted share within half a point. Luxembourg gives 36.4% and not 37.9%, the Netherlands 30.8% and not 28.5%, and the table does not say why.
- **Loans between countries.** Japan and Saudi Arabia publish claims with bonds only. Their loans are what the total leaves once all others are taken off, by their claims.

## What stays open, by source
| Source | Records | What is missing |
| --- | ---: | --- |
| `census_bds` | 104 | The table by 4-digit branch and age of the company, `bds2023_vcn4_fa.csv`: American openings and survival after 1, 3 and 5 years in 26 kinds |
| `bcb_credit_quoted`, `bcb_scr_data` | 2 | Terms of the data service of the Brazilian central bank |
| `oecd_fin_bs` | 1 | Canada, bank loans: lent from the euro area by a part that no Canadian table tests |
| `tcmb_fsr_2026_2`, `tur_decree_32` | 2 | The Turkish report and decree were not opened again |
| `banky_cbe_2026_05` | 1 | Egypt: the report was not opened again |
| `cbu_fsr_2025` | 1 | Uzbekistan: the report was not opened again |
| `nbk_bank_loans` | 1 | Kazakhstan: the table was not opened again |
