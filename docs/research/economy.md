# Economy: what was found

Scripts: `scripts/data/economy*.mjs` (read the live sources, run in the order: `economy`, `economy_pip`, `economy_imf`, `economy_ilo`, `economy_cofog`, `economy_oecd`, `economy_checks`, `economy_fill`, `economy_sources`, `economy_episodes`).

## Where the numbers come from
| Figures | Source | Quality | Countries |
| --- | --- | --- | --- |
| Population, age shares, GDP (market and PPP), growth, inflation, consumption, investment, government consumption, exports, imports, tax revenue, government spending, health spending, bad loans | World Bank WDI (indicator codes checked against the World Bank's own listing) | measured | about 215 |
| Public debt and balance of the whole state | IMF World Economic Outlook | measured, or modelled where the IMF estimates beyond the country's last report | about 190 |
| Income shares by tenth, Gini | World Bank Poverty and Inequality Platform, newest survey | measured (consumption surveys flagged: they are more equal than income) | 170 |
| Labour income share | ILO modelled estimates | modelled (many imputed, flagged) | 186 |
| Unemployed receiving benefits | ILO social security inquiry | measured | 197 |
| Police, prisons, unemployment benefits, social protection | IMF Government Finance Statistics by function | measured | 70 to 80 |
| Benefit pay level and months | OECD tax-benefit model | modelled | 39 |
| Taxes and social contributions of all government levels, seven tax types | OECD Global Revenue Statistics | measured | 139 |
| Spending of all government levels, debt, balance | IMF World Economic Outlook | measured | about 190 |
| Saving rate and spending share by income band | OECD distributional national accounts (fifths of the population, each given to two tenths) | modelled | 13 |
| Exports to the 15 largest partners | IMF trade statistics, goods only | measured | 201 |
| Value added of 28 kinds of business | OECD national accounts by group, split by employment; for others World Bank broad shares split by employment and OECD relative productivity | estimated | 176 |
| World rows | GDP-weighted mean of the countries (m_world_weighted) | estimated | WLD |
| Anything missing for the engine | our own median of countries in the same region and income level (method `m_fill_median`) | estimated | rest |

## Checks
- Every World Bank figure was read again by the reviewer through a second route and agrees.
- GDP, population, growth and inflation against the IMF, same year: most agree. The ones that do not (large ones: Sudan, Burundi, Turkmenistan, Iran for GDP; Yemen, Micronesia, Cyprus, Maldives for population) stay `differs_open`: the two publishers use different estimates and population definitions, and we did not choose between them.
- Age shares add up to 1, the ten income shares add up to 1, and household spending plus government spending plus investment plus exports minus imports is near 1 of GDP (large gaps flagged for Eritrea, Micronesia, Marshall Islands, Iran, Mauritania, French Polynesia, Turkmenistan: source quirks).
- Government health spending is compared with the IMF function figure: 50 agree within one point of GDP, 13 do not.
- Two published values were impossible (Somalia tax 610% and spending 1,672% of GDP) and are dropped, then filled as estimates.

## What the numbers cannot say
- Latest year differs by country (mostly 2022 to 2025). Gap fills carry the reference year 2025 but the donors' years differ.
- Tax and spending are for all levels of government. Where the OECD revenue statistics have no country (about 80), tax is a regional median scaled, marked estimated.
- Sector value added inside a group of industries follows employment: it understates capital-heavy kinds of business and overstates labour-heavy ones. For about 120 countries the whole split is a reasoned guess from three broad shares.
- Gini and income shares come from surveys that miss the very rich, and income shares for consumption surveys are not income shares.
- Welfare, police and prison spending are known for fewer than 80 countries. The rest is a guess from similar countries and is marked as such in the app.
- Benefit months come from a model with sampled durations (1, 2, 3, 6, 12, 13, 24, 60 months): the true end can be several months off.

## Added later
| What | Source | Quality | Countries |
| --- | --- | --- | --- |
| Household debt split into mortgage and other | IMF Global Debt Database total, ECB house-purchase share (euro area), median elsewhere | modelled, estimated | 86, rest filled by median |
| Interest rate on state debt | IMF WEO: (primary balance − overall balance) / gross debt | measured, modelled | 178, rest filled |
| Value added of 28 kinds of business | Eurostat A64 (EU), OECD supply-use (about 27 more), OECD groups split by employment, else World Bank broad shares | measured to estimated | all |
| Share of sales abroad | OECD TiVA: exports / gross output | modelled; median elsewhere | 82 |
| Share of sales to households, inputs bought from other kinds of business | Eurostat input-output tables, OECD supply and use tables, WIOD (2014). Only goods and services made in the country count | measured, or modelled where one code holds two of our kinds of business; median elsewhere (inputs: WLD row, median of 44) | 22, 11 and 14 / 19, 11 and 14 |
| House prices (episodes) | OECD national house price index | measured | USA, ESP, GRC |
| Wealth, income sources and income tax by tenth | OECD wealth and distributional accounts, tenths by stated method | modelled, estimated | 27 / 17 / 16 |

### Age and pensions in Taiwan

The IMF population in this release is **23,400,220 in 2024**. That is exactly the [household register total for December 2024, points 2 and 10](https://www.ris.gov.tw/info-liferay/app/channel/newsDetail/25010858). The register counts 2,742,386 children under 15, 16,169,127 people aged 15–64 and 4,488,707 aged 65 or over. They sum to that total, giving 11.72%, 69.10% and 19.18%. [Taiwan's national report](https://ws.mofa.gov.tw/001/Upload/402/relfile/20/1217/88666274-860e-4eab-aa5f-8dc213cc8fc4.pdf#page=13) reproduces those counts. The two publications draw on the same register. [The Department of Household Registration](https://www.ris.gov.tw/app/portal/133) permits reuse with credit.

The older share reached 20.06% in [December 2025](https://www.ris.gov.tw/info-liferay/app/channel/newsDetail/26007114) and 20.88% in [November 2026](https://www.ris.gov.tw/info-liferay/app/channel/newsDetail/26337285). Those shares use later populations. Keep the 2024 denominator for the present comparison. The register measures registration, which can differ from residence. As of 2 January 2027 the earnings calculation uses the unrounded 2024 senior share (19.1823%) and a separate pension coverage observation of 99.3% for 2023. It shows the assumption that everyone lives on earnings if either input is absent. The [age calculation](../../scripts/data/taiwan_age.mjs) verifies the sum and the printed shares before writing.

## Still to do
Office vacancy and loans, crime costs for businesses, savings buffer and mortgage defaults. Household shares and input tables are measured for 22 European countries (Eurostat), 11 others (OECD supply-use: USA, GBR, CAN, AUS, CHL, KAZ and more) and 14 more from the World Input-Output Database, year 2014 (JPN, KOR, MEX, BRA, IND, CHN, CHE, RUS, IDN, TWN, NOR, BGR, ROU, IRL); the rest are medians (estimated). China's value added by kind of business also comes from that database. Tax and wealth by tenth, and income sources, are measured for 16 to 27 OECD countries and estimated for the rest (economy_band_fill.mjs). Pensions are inside benefits in the income sources, and income sources by labour group are not done.

**What businesses buy from each other, corrected on 2026-12-29.** The second calculation found three errors. Eurostat's figures included imported goods, those of the OECD and WIOD did not: all are domestic now. For the 11 OECD countries the output of the buyer added totals, sections and parts together, so the shares were a third to a half too low (USA, construction: 3,199 instead of 1,040 billion of purchases). For Australia and Canada all factories shared one average, because one product code is missing there. The script now takes the published output, the finest complete set of codes, and stops when purchases, imports and value added don't give the output. A weakness that stays: in WIOD's table for Romania the value added of arts, sport and personal services is higher than their output (8.8 against 8.6 billion dollars), so what they buy is uncertain.
