# Rechecking changed amounts and shares

These 1,920 entries are part of the [register for 1 January 2027](check_register.md). Of these, 1,536 reproduce at the stored precision. For 384 we could test only the limits implied by the published percentages. These results concern how a figure was made. They leave the source's accuracy and the suitability of the estimates open.

## Households and the state

- **686 consumption shares.** We took the median for each tenth across the donors named on that record, then divided each median by the sum of ten. All 740 values for 74 places matched at six significant digits, including the 666 changed ones. For Mexico in 2022 and Sweden in 2015, we added the twelve spending categories CP01–12 for each fifth in the [OECD distributional accounts](https://data-explorer.oecd.org/vis?df%5Bid%5D=DSD_EGDNA_CONS_INC%40DF_CONS_INC), P31DC in national currency. Splitting each fifth in proportion to income in its two tenths reproduced all 20 shares at five decimal places. The assumption that consumption follows income within each fifth remains untested.
- **159 household debt estimates.** We multiplied the recorded IMF household debt totals by the housing share or its complement. The 82 consumer and 77 mortgage amounts matched at five significant digits. There were 50 splits from OECD financial accounts, 13 from ECB bank lending, four from Norwegian and Korean figures and two from Brazil. Another 90 used medians from 39 countries. The fallback below high income rests on Mexico and Türkiye alone. The total is an input to this check. See [the sources and coverage](who_owes.md).
- **77 health spending figures.** The country and year in [WHO's government expenditure indicator](https://www.who.int/data/gho/data/indicators/indicator-details/GHO/domestic-general-government-health-expenditure-%28gghe-d%29-as-percentage-of-gross-domestic-product-%28gdp%29-%28-%29) as distributed in [WDI, SH.XPD.GHED.GD.ZS](https://api.worldbank.org/v2/country/all/indicator/SH.XPD.GHED.GD.ZS?source=2&date=2021:2024&format=json&per_page=2000) matched after dividing by 100. The WDI edition was dated 16 December 2026.
- **54 tax totals and 330 breakdowns in 55 places.** Applying the [coverage rule](state_taxes.md) to spending plus the government balance gives an interval when each quoted percentage can vary by half its last digit. Each recorded total was in its interval. Each component's share was within 0.05 percentage points of the quoted percentage. Retrieve the exact government level, amounts, year and denominator from an authorised snapshot before accepting an exact comparison.
- **One Greek debt share.** [Eurostat, gov_10dd_dcur](https://ec.europa.eu/eurostat/databrowser/view/gov_10dd_dcur/default/table), EL, S13, GD, 2025, reports €5 million issued in US dollars. Dividing by €362,319.3 million in national and €675 million in foreign currency together gives 0.00001 at five decimal places.

## Industry and trade

[Industry value added](checking_industries.md) accounts for 448 entries. For Guam, we fitted industries and labour groups alternately for 40 rounds, finishing with industries. We weighted each industry's workers by relative pay, divided its value added between groups and limited farming to agricultural output. Seven GDP shares and the seven investment shares that use them matched. The investment split is an assumption.

- **81 mining export shares.** We added mined goods by exporter in [BACI HS22](https://www.cepii.fr/CEPII/en/bdd_modele/bdd_modele_item.asp?id=37), version 202601, year 2024. The headings were 2501–19, 2524–30, 2601–17, 2701–03, 2709, 2711, 7108 and four rough stone codes (710210, 710221, 710231, 710310). Convert thousands of dollars to dollars, divide by GDP and then by estimated mining sales as a share of GDP. All 48 results matched the industry weights at the time. [Four changed](trade_checks.md#mining-exports) after the national accounts reconciliation. **26 hit the 95% ceiling**, including 14 whose raw exports exceeded estimated sales by more than half. Check transit trade and the output denominator before interpreting those cases. The other 33 were medians, ten among eight countries with similar resource rents and 23 among the listed OECD donors.
- **30 partner shares.** The archived IMF IMTS 2025 FOB dollar amounts for Guyana and Tuvalu, divided by 2025 GDP and rounded to five significant digits, summed to 0.844179 and 0.10100482 respectively across the selected partners. Scaling the 15 partners in each to the recorded **2024** export ratios, 0.833018 and 0.0646875, reproduced every entry. The year difference matters, particularly in Tuvalu.
- **Nine export weights.** Averaging the [WDI merchandise percentages](https://databank.worldbank.org/source/world-development-indicators) over the named years after multiplying by merchandise exports divided by the greater of merchandise and total exports reproduced each weight.

### Partner exports reviewed on 2 January

The [offline calculation](../../scripts/data/align_trade.mjs) checks the December 2026 IMF IMTS file by its SHA-256 digest. It ranks the destinations by annual merchandise exports in dollars, verifies all 30 earlier published shares against 2025 GDP, then reads 2024 GDP and exports from the same [UN national accounts](https://data.un.org/Data.aspx?d=SNAAMA&f=grID%3A101%3BcurrID%3AUSD%3BpcFlag%3A0). Goods and services exports for 2025 were missing from both of the [World Bank series](https://api.worldbank.org/v2/country/GUY;TUV/indicator/NE.EXP.GNFS.CD?date=2024:2025&format=json) we checked, including the [balance of payments](https://api.worldbank.org/v2/country/GUY;TUV/indicator/BX.GSR.GNFS.CD?date=2024:2025&format=json).

| Exporter | 2024 top 15 before any limit, % of GDP | 2024 total exports, % of GDP | Factor on every destination | Different buyers from 2025 |
| --- | ---: | ---: | ---: | ---: |
| Guyana | 74.8340 | 83.3018 | 1 | 4 |
| Tuvalu | 9.6624 | 6.46875 | 0.669476 | 11 |

Using a single year removes the conflict for Guyana. Tuvalu's range shows each share with and without the national limit. The calculation keeps the order and weights of the 15 biggest destinations. Run `node scripts/data/align_trade.mjs` to check the stored estimates and `--apply` to refresh them. The 2025 comparison remains in the reader. A change of year now expires an earlier review even when the reported figures are close. That matters for the Guyana to Italy entry. The 30 replacement estimates still need another reader.

We compared six stories each for Taiwan, Guyana, the four EU members and the three Andean partners. All 54 national comparisons matched. Tuvalu is on the map only. All nine world stories completed with 180 economies and 43 finite series. The largest change in final GDP was 0.000071% of starting GDP or less.

[The commodity reader](../../scripts/data/check_export_weights.mjs) reproduces six fuel weights, two metal weights and one food weight using three years per country in WDI dated 16 December 2026. All nine agree at four decimal places. The checks keep the unrounded differences as well as the current estimates.

## Other changes

[Hong Kong's vacancies](https://data.gov.hk/en-data/dataset/hk-rvd-tsinfo_rvd-property-market-statistics/resource/910afbe2-a4d6-470e-9d29-03d9280194dc) divided by [stock](https://data.gov.hk/en-data/dataset/hk-rvd-tsinfo_rvd-property-market-statistics/resource/85c0c1c2-52a5-43a4-bca9-36399a5b94e0) were 2,385,700 / 13,545,400 square metres in 2025, or 17.61%. [Singapore's office release](https://www.ura.gov.sg/news/media/pr26-73/) gives 10.0% at the end of the third quarter of 2026. Both match.

For two Taiwanese loss estimates the four donors all have identical values within each series. This checks the arithmetic only. All 27 world means match at six significant digits, 25 weighted by employment across 180 places and two by GDP across 182.
