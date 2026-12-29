# Tourism: what visitors spend, and what happens when they stop coming

Task 437, question 2. Facts: `data/facts/tourism.csv` (380 rows), first checks: `data/checks/tourism.csv`, sources: `data/sources/tourism.csv`, method: `data/methods/tourism.csv`, effect: `data/effects/tourism.csv`. Script: `scripts/data/tourism.mjs`. Nothing in the engine reads these yet, so no run changes.

## What landed

**Two shares of GDP for 190 countries**, mostly for 2025:
- `tourism_receipts_share_gdp` is IMF balance of payments indicator **SD Travel, credit (CD_T)**: what visitors from abroad spend in the country.
- `tourism_spending_abroad_share_gdp` is the same item's **debit (DB_T)**: what the country's own people spend travelling abroad.

Both are in US dollars and divided by WDI `NY.GDP.MKTP.CD` for the same year. Each fact takes the newest year that has both numbers: 2025 for 310 rows, 2024 for 32, older for the rest.

- **What "travel" covers.** It counts what travellers buy in the country: lodging, meals, local transport and shopping. It also counts students and patients from abroad, and the purchases of seasonal and short-term foreign workers. These are sub-items SDB1, SDB2 and SDA1 in the IMF codelist CL_BOP_INDICATOR. Air and sea fares to and from the country are not counted; they are transport. So for tourism alone the share is a little high, and for an airline hub it is low.
- **Where the shares are large.** 64 of the 190 countries take in more than 5% of GDP from visitors. Macao takes in 76%, Andorra 72%, the Maldives 72% and Aruba 72%. Among the episode countries: Greece 9.7%, Thailand 7.8% and Spain 6.3%, all in 2025.
- **Why not the World Bank series.** The World Bank also publishes ST.INT.TVLR.CD and ST.INT.TVLX.CD, from UN Tourism. Most of those end in 2020, a year when travel had collapsed. That is why the IMF series is the main source and the World Bank series is the second.

**Effect `tourism_income_elasticity`**, default 1.5, low 1.0, high 2.85, confidence medium: when people earn 1% less, they spend about 1.5% less on trips abroad.
- Chen, Li, Liu and Morgan 2021 (PDF p. 20): income elasticities of outbound travel from 19 European countries have a median of 2.85, and 16 of the 19 medians are above 1. On p. 21, the median for Scotland's nine main visitor markets is 1.32.
- Mohammed 2019 (abstract): 1.48 to 1.78 for Australia, Canada, Japan and the USA.
- Nemec Rudež 2018 (p. 2, citing Crouch 1995): about 70 of the estimates are above 1.
- The literature agrees on the direction: travel abroad is a luxury, cut more than income falls. It disagrees on the size. Single estimates run from −26 to +25, and later decades show lower values (Nemec Rudež, abstract).
- Stråle 2021 (abstract) finds the elasticity largest for households that travel little.

## How the two sources were checked

- **Range.** Every share is between 0 and 1.5 of GDP. All 380 pass.
- **Second source.** In the newest year both sources publish, the IMF flow was compared with the World Bank / UN Tourism flow: 312 comparisons are for 2020, the rest earlier.
  - 276 agree within 5% (median gap 0.5%).
  - 97 differ, recorded as `differs_open`. The worst cases are Venezuela (+169%), Haiti debit (+108%), Bahrain (−83%) and North Macedonia (−51% to −71%).
  - 7 have no common year.
  - UN Tourism takes its figures from the same national balances of payments, so a gap most likely means a later revision or a reclassification. I did not confirm that country by country.
- **Weak point.** The comparison is mostly for 2020, while the facts are for 2025. It shows the two publishers carry the same series, not that 2025 is right.

## 2009 and 2020 in four countries

Visitors' spending is the IMF series above, in US dollars. Exchange-rate moves are mixed in and not separated. Jobs are from ILOSTAT EMP_TEMP_SEX_EC2_NB_A, accommodation (ISIC 55) plus food service (56), in thousands, from labour force surveys. The ILO marks Spain's 2008 and 2009 figures as a break in series.

| | Visitors' spending 2009 vs 2008 | 2020 vs 2019 | 2021 vs 2019 | Hotel and restaurant jobs 2009 vs 2008 | 2020 vs 2019 | All jobs 2020 vs 2019 |
|---|---|---|---|---|---|---|
| Spain | −13.2% | −76.9% | −57.0% | −2.4% (all jobs −6.7%) | −16.5% (about 283,000) | −2.9% |
| Greece | −15.8% | −75.3% | −39.1% | −0.5% (−4.5% by 2010) | −9.3% | +1.0% |
| Thailand | −11.6% | −79.1% | −92.7% | no ISIC 4 data before 2013 | accommodation −12.2%, food +2.7% | +0.2% |
| Maldives | −5.5% | −55.7% | +11.1% | no survey | no survey for 2020 | no survey |

What this says:
- **2009 was a dent, 2020 a stop.** In 2009 visitors' spending fell by about a sixth or less. Hotel and restaurant jobs fell less than all jobs in Spain and Greece. In 2020 spending fell by three quarters.
- **Jobs fell far less than spending in 2020.** Spain lost 16.5% of its hotel and restaurant jobs and Greece 9.3%. A likely reason is that job-retention schemes kept people counted as employed; I did not open a source on that. In Thailand accommodation lost 12% in 2020 and 30% by 2021, while food service grew by 2.7%; why is not shown by these numbers.
- **Recovery was uneven.** The Maldives was back above 2019 in 2021. Thailand was still more than 90% down.
- **Poverty was not found** for these episodes in a source I opened. It is left for question 5 or a dossier.

## What is not done yet, and why

- **`tourism_spending_to` (by destination) is not delivered.** A source for spending by origin and destination is a gravity model or the tourism satellite accounts. Eurostat tour_occ_ninraw has nights by country of residence for EU destinations only. UN Tourism's arrivals by origin sit behind a portal that I did not open. A share would need nights × spending per night, which is our estimate. I recommend splitting each destination's receipts by the shares of nights from Eurostat, and leaving non-EU destinations without a split until a source is opened.
- **The tourist share of hotel and food-service sales** (from tourism satellite accounts) is not done: the OECD TSA tables were not downloaded, because the OECD refuses repeated downloads.
- The Maldives series jumps from 0.29 billion USD in 2005 to 1.52 billion in 2007. That looks like a change of method, but the episode years are after it.

## What could not be opened

- Peng, Song, Crouch and Witt 2015, the main meta-analysis: the open copy at Birkbeck answered 401. I read the abstract only, and it gives no numbers.
- Stråle 2021: the PDF answered 403. I read the abstract only.
- Song and Li 2008: the repository answered with an HTML page. I read the 2019 review by Song, Qiu and Park instead, which has no elasticity numbers of its own.

## How to repeat

1. Run `node scripts/data/tourism.mjs`. It downloads the IMF BOP SD travel series for 2015 onwards for all countries, and WDI NY.GDP.MKTP.CD, ST.INT.TVLR.CD and ST.INT.TVLX.CD for 2015–2025, into `data/raw/tourism/`. It writes the facts and first checks. `RESUME=1` reuses the raw copies.
2. Episode table:
   - Spending: the same IMF query for THA, ESP, GRC and MDV from 2005, `https://api.imf.org/external/sdmx/2.1/data/IMF.STA,BOP/THA+ESP+GRC+MDV.CD_T.SD.USD.A?startPeriod=2005`, as SDMX CSV.
   - Jobs: the rows `EC2_ISIC4_I55`, `EC2_ISIC4_I56` and `EC2_ISIC4_TOTAL` with `SEX_T` in the ILOSTAT file of step 1 of `scripts/data/labour_download.mjs`.
