# Owners' wealth: what households own, and who owns shares

Facts: `data/facts/wealth.csv` (178 rows), with first checks in `data/checks/wealth.csv`. Sources, methods and effects are in `data/sources/wealth.csv`, `data/methods/wealth.csv` and `data/effects/wealth.csv`. The script is `scripts/data/wealth.mjs`. Nothing in the engine reads these yet, so no run changes.

## What landed

**`wealth_by_asset`, for 27 European countries and the US.** It splits what households own into six kinds of asset, each as a share of the six together (method `m_wealth_by_asset`):

| Asset | What it counts |
| --- | --- |
| `equity_listed` | listed shares and fund shares |
| `business_unlisted` | unlisted shares and other equity, such as family firms |
| `housing` | dwellings and land |
| `deposits` | deposits and cash |
| `bonds` | bonds |
| `pensions` | life insurance and pensions |

- Debts are not taken off: a mortgage does not lower the housing share. The gross share is what can be measured, and the indicator is described as a share of what households own before debts.
- Europe:
  - Sources: Eurostat `nasa_10_f_bs` (S14_S15, assets, non-consolidated) and `nama_10_nfa_bs` (N111N dwellings and N211N land), for the newest year with both: 2023 to 2025.
  - Medians across the 27: housing 55%, deposits 16%, business equity 13%, pensions 7%, listed shares and funds 5%, bonds 0.6%.
  - Extremes: Spain has the most in housing (69%), Sweden the most in listed shares (14%), Denmark the most in pensions (32%), and Greece the most in deposits (30%).
  - Austria, Denmark, Greece, Latvia and Romania publish no land value, so their housing share is too low. Denmark's 22% is the clearest case. Each of their rows notes this.
  - Missing: Switzerland, Ireland, Iceland, Turkey, North Macedonia and Albania publish no full year.
- USA: Fed Distributional Financial Accounts, 2026:Q3. Listed shares and funds 34%, housing 26%, pensions 20%, deposits 10%, business equity 9%, bonds 3%.
- **What this says:** a household in continental Europe owns mostly its home and its deposits. An American household owns far more listed shares, so a fall in share prices hits American owners much harder.

**`household_wealth`, for the same countries.** The six kinds together, before debts, over GDP of the same year (method `m_household_wealth`). Households own as much as the country makes in 3.6 years in the middle of the 28, from 1.7 in Poland to 6.0 in Spain.

- Austria, Denmark, Greece, Latvia and Romania are too low, since the land under homes isn't published. Romania's 0.9 is the clearest case.
- United States: 5.9 from the Fed. The balance sheets at the OECD come to 6.6. They also count churches, clubs and charities, which may not explain it all. The check is open.
- Brazil, Turkey and Mexico: see [wealth_more.md](wealth_more.md).

**`equity_share_by_band`, US only.** This is the share of families in each tenth of usual income that own any shares, directly, in funds or in retirement accounts. It comes from the Survey of Consumer Finances 2025 (HEQUITY by NORMINC, weighted; method `m_equity_share_by_band`). Families that report exactly the same income are shared out in proportion where a cut falls among them.

| Income tenth | d1 | d2 | d3 | d4 | d5 | d6 | d7 | d8 | d9 | d10 |
|---|---|---|---|---|---|---|---|---|---|---|
| Own shares | 9% | 22% | 28% | 45% | 52% | 64% | 78% | 81% | 86% | 97% |

The [2025 Survey of Consumer Finances](https://www.federalreserve.gov/publications/october-2026-changes-in-us-family-finances-from-2022-to-2025.htm) reports that 56% of US families owned shares, down from 58% in 2022. Ownership was 31% in the lower half of usual income, 77% in the next four tenths and 97% in the top tenth. Median real net worth rose 2% overall to $215,900 but fell 23% to $33,000 among families under 35. These groups cannot confirm individual tenths. This table and the [figures by occupation](cohorts.md) moved to the survey of 2025 together on 2 January 2027, with one script, `scripts/data/us_finances.mjs`.

[The 2025 survey check](us_finances_2025.md) reproduces the 2022 tenths, sets both years side by side and shows how much ties in reported income matter.

**Effects:**
- `wealth_effect_housing`: 0.03, range 0.024 to 0.072, high-income countries, confidence medium.
  - Guren, McKay, Nakamura and Steinsson (NBER w24729, PDF p. 6): 2.4 cents a year per dollar of housing wealth, or 3.3 cents without the years before 1990.
  - They cite Mian, Rao and Sufi 2013 at 7.2 cents, and (PDF p. 21) Aladangady at about 3.1 cents overall.
  - The literature disagrees on the size by a factor of three.
- `wealth_effect_stocks`: 0.032, range 0.01 to 0.05, confidence medium.
  - Chodorow-Reich, Nenov and Simsek (abstract): 3.2 cents a year per dollar of stock wealth.
  - Slačálek 2009 (abstract): about 5 cents per dollar of total wealth on average. Spending barely reacts outside market-based economies, so the low of 0.01 is ours, from that finding.
- Both are measured in the US and other market-based economies. Slačálek finds the effect strong where people can borrow against their homes and weak elsewhere, so the defaults are too high for much of continental Europe and for poorer countries.

## How it was checked

- **Range and totals:** every share is between 0 and 1, and the six shares of each country add up to 1. All pass.
- **Share ownership of 2022, in the model until January 2027, against the Fed's own publication.** The Federal Reserve Bulletin of October 2023, box 2 (pp. 20 and 21), gives the shares of families owning stock by usual income. All four agree to within one point:

  | Group | Bulletin | Ours |
  |---|---|---|
  | Bottom half | 34% | 34.1% |
  | 50th to 90th percentile | 78% | 78.6% |
  | Top tenth | 95% | 94.9% |
  | All families | 58% | 58.0% |

- **US asset mix against the survey.** I compared the distributional accounts for 2022:Q3 with the SCF 2022 totals.
  - Agree within 20%: housing (+10%) and listed shares and funds (−12%).
  - Differences I can explain: business equity (+99%), because the survey values businesses as their owners do; and pensions (−21%), because the survey leaves out defined-benefit pension promises.
  - Differences left open: deposits (−51%) and bonds (−48%). The survey finds about half of what the accounts count; I didn't trace why.
- **Europe has no second source yet.** The ECB Household Finance and Consumption Survey would be one, but its tables were not opened. Every European row says so.

## What is missing

- **`equity_share_by_band` outside the US.** The HFCS would give euro-area countries. I recommend filling the other countries only from a survey, not by method: who owns shares depends on pension rules (retirement accounts in the US, state pensions in much of Europe).
- **Wealth outside Europe and the US.** 20 more countries stand in [wealth_more.md](wealth_more.md) and [wealth_large.md](wealth_large.md). The OECD Wealth Distribution Database (already used for `wealth_share_by_band`) has only financial assets, non-financial assets and debts, with no split by kind of asset.

## How to repeat

Run `node scripts/data/wealth.mjs`. It downloads the following into `data/raw/wealth/` and writes the facts and first checks; `RESUME=1` reuses the copies.
- The two Eurostat tables, through the dissemination API, for 2015 onwards.
- The World Bank country list, to turn two-letter codes into three-letter ones.
- The Fed's `dfa.zip` and `scfp2022excel.zip`. Only the CSV files are unpacked.

The bulletin figures used for the check are written in the script, with their place in the bulletin.
