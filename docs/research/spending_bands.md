# Who buys what

2026-12-29. Facts: `spending_ratio_by_band` in `data/facts/countries_spending_bands.csv`, category `<band>|<sector>`. Methods: `m_spending_ratio_by_band` (measured) and `m_spending_ratio_fill` (estimated), in `data/methods/countries_spending_bands.csv`. Made by `scripts/data/spending_bands.mjs` from downloads in `data/raw/spending/` (not in Git).

## What the number says
For each income tenth (d1 the poorest, d10 the richest) and each of our 28 kinds of business: how much of the tenth's spending goes there, against the average household. 1 is average. A dollar that a rich household stops spending lands on other businesses than a dollar a poor household stops spending. Combined with what households cut first (`spending_cuts.md`), this lets the engine decide where lost sales fall.

## Where it comes from
- **Europe, 33 countries:** Eurostat household budget survey, 2020 (2015 where 2020 is missing). Spending structure by income fifth (`hbs_str_t223`) against all households (`hbs_str_t211`), by COICOP group. Both tenths of a fifth get the same ratio.
- **United States:** BLS Consumer Expenditure Surveys 2023, Table 1110, by tenth of income before taxes. bls.gov refuses programs, so the Internet Archive copy was read. Three amounts withheld for single tenths (miscellaneous d4, drugs d5, gifts d9) take the share of total spending of their neighbours. Education and reading are the rest of the total. Pensions, life insurance and gifts are left out, and owners count the rent their home would fetch.
- **Spending to kinds of business:** goods go 30% to shops, 10% to wholesale and 60% to whoever made them. Services go to whoever provides them. The table is `scripts/data/lib/buying.mjs`, one for all scripts, and is our judgement. The parts of every purchase add up to 1, and a test holds that.
- **Everyone else:** the median of the measured countries of the same income level, marked estimated. The United States are left out of it until their numbers are mended. Lower-middle and low income countries take the upper-middle median (Montenegro, North Macedonia, Serbia, Türkiye, Kosovo).

## Corrected on 2026-12-31
Purchases that are part goods and part services were added up wrongly. Running a car lost the half that goes to repairs and kept only 0.7 of itself. Repairs of the home's things and care of the body counted 1.2 times. A second pair of eyes found it.

- **Europe and everyone filled from it:** worked out again from Eurostat. In the measured countries shops moved by 1.2% in the middle case and 8.3% at most (Bulgaria's poorest fifth, 1.00 to 0.92), wholesale by 0.8% and 6.9%, everything else by at most 1.6%. Four figures for Germany that somebody had worked out by hand before now agree to the last digit.
- **What the engine reads** (`data/taxonomy/spending_kinds.csv`, "everything else"): shops 0.139 to 0.195, wholesale 0.046 to 0.022. We ran the same shock in ten countries, 2% of jobs lost a year for five years. Jobs lost through less spending changed by 0.3% or less by the fifth year, people at work and GDP by about 0.01% or less. By 2040, when few such losses are left, they changed by up to 1.7% (Nigeria).
- **United States: still wrong.** Five purchases count 1.2 to 1.32 times there. BLS refuses programs, so a person has to save the table. Each of these numbers says so.
- **Owners' rent is missing** in the surveys of Czechia, Malta, the United Kingdom and North Macedonia (0 of 1,000 spent), and far too low in Kosovo (23, against 159 in the middle country). There, property is mostly what tenants pay. Each of these numbers says so.

## What it shows
United States (with the fault above), d1 / d3 / d5 / d8 / d10:

| Kind of business | d1 | d3 | d5 | d8 | d10 |
| --- | --- | --- | --- | --- | --- |
| agri | 1.39 | 1.09 | 1.11 | 1.00 | 0.77 |
| food_service | 0.85 | 0.84 | 0.88 | 1.13 | 1.09 |
| hotels | 0.57 | 0.50 | 0.63 | 0.82 | 2.04 |
| arts_sport | 0.60 | 0.61 | 0.65 | 0.98 | 1.64 |
| mfg_elec_veh | 0.70 | 0.73 | 1.00 | 1.09 | 1.19 |
| education | 1.25 | 0.41 | 0.67 | 0.76 | 2.06 |
| health | 0.97 | 0.89 | 1.12 | 0.97 | 1.04 |
| social_care | 0.73 | 0.89 | 0.86 | 1.02 | 1.22 |
| utilities | 1.24 | 1.26 | 1.12 | 0.95 | 0.73 |
| real_estate | 1.15 | 1.15 | 1.03 | 0.94 | 0.88 |
| retail | 0.98 | 0.94 | 1.00 | 1.05 | 0.97 |
| construction | 0.68 | 1.03 | 1.11 | 0.96 | 1.16 |

Germany:

| Kind of business | d1 | d3 | d5 | d8 | d10 |
| --- | --- | --- | --- | --- | --- |
| agri | 1.24 | 1.12 | 1.04 | 1.00 | 0.88 |
| food_service | 0.77 | 0.91 | 0.93 | 1.02 | 1.10 |
| hotels | 0.58 | 0.76 | 0.93 | 1.02 | 1.24 |
| arts_sport | 1.00 | 1.06 | 1.00 | 0.96 | 1.00 |
| mfg_elec_veh | 0.49 | 0.57 | 0.82 | 0.94 | 1.42 |
| education | 0.17 | 0.33 | 0.50 | 1.16 | 1.34 |
| health | 0.57 | 0.71 | 0.86 | 1.14 | 1.10 |
| social_care | 0.50 | 0.50 | 1.00 | 1.00 | 1.00 |
| utilities | 1.59 | 1.32 | 1.11 | 0.95 | 0.72 |
| real_estate | 1.24 | 1.11 | 1.05 | 0.98 | 0.89 |
| retail | 0.84 | 0.93 | 0.98 | 1.01 | 1.08 |
| construction | 0.37 | 0.50 | 1.00 | 1.25 | 1.26 |

In the US the richest tenth puts twice the average share into hotels and 1.6 times into culture and sport; in Germany a quarter more into hotels. In both, the richest put more into cars, electronics and schooling. The poorest put more into food, energy and rent. Restaurants differ less than one might think (US d10 about 1.1 against 0.85 at d1), because the survey counts all eating out together, from fast food to restaurants with service. The split between cheap and expensive kinds follows below.

## Second check
Somebody who did not enter the ratios worked them out again from a fresh download, with a script of their own (`scripts/data/check_spending_bands.mjs`). All 9,240 of 33 European countries and all 41,440 filled ones agree. The first time they did not: some purchases added up to 0.7 or 1.2, and that is put right. The American ratios (280) were not checked and still have the fault.

- **The fifths give the whole back.** Weighed by what each fifth spends, they come within 3% of all households in 95% of 535 cases.
- **Small kinds are coarse.** For 1,580 of the 9,240 ratios, all households spend under 0.5% there. The survey rounds to a tenth of a percent, so these can jump.
- **What goes to whom is a judgement**, such as 30% of the price of goods to the shop. The check took it as it is.

## What it cannot say
- No survey of a lower-middle or low income country was read. There the gap between poor and rich households is probably larger.
- The US poorest tenth spends more on education than its income suggests, probably because it includes students and people who live on savings: its retirement income is larger than its wages (3,709 against 2,303 dollars).
- The shares are of spending, not of income: what the richest save is not in them.

## Cheap and expensive kinds, and trading down
Effects in `data/effects/spending_tiers.csv`, made by `scripts/data/spending_tiers.mjs`. Only restaurants and shops: no study we opened measured hotels, building or cars by price tier, so they have none.

Jaimovich, Rebelo and Wong (author copy of 2018) group US sellers by price: Yelp's $, $$ and $$$ for restaurants and most shops, producer prices for general merchandise. Their Tables 1 and 2 (PDF p. 10) give sales shares and jobs per million dollars of sales by tier, 2007 and 2012:
- **Restaurants:** the basic kind sold 52% in 2007 and 61% in 2012. A dollar at the higher-priced kinds pays for 1.52 times as many jobs. Most of that is the middle tier: the dearest restaurants have slightly fewer staff per dollar than the middle ones (22.4 against 24.0 per million dollars).
- **Shops** (furnishings, grocery, clothing and general merchandise, weighted by sales): the basic kind sold 31% in 2007. A dollar at the higher-priced kinds pays for 1.61 times as many jobs.
- **Trading down:** by 2012 US spending was 10.8% below its 2004-2007 trend (BEA Table 2.4.3). About two thirds of the jobs lost through trading down were not trend (PDF p. 11: 1.99 of 3 points). So per 1% of spending below trend, about 0.55 points of restaurant sales and 0.37 points of shop sales moved to the basic kind. Restaurant traffic data from NPD, which group chains by their kind of service, show a smaller shift (quick service 57.7% to 60%, PDF p. 15), so the low end is 0.21.
- **What it does to jobs:** the authors find that trading down explains about half of the fall in US employment in the five kinds of business they cover, and about 58% once the trend is taken out (PDF p. 11).

Dubé, Hitsch and Rossi (NBER w21446, abstract) find that falling income moves grocery buyers to store brands, but only a little. That fits a modest shift inside grocery.

What it cannot say: one country and one slump. Who buys each kind is not measured here. The engine can let richer bands buy more of the higher-priced kind by `spending_ratio_by_band`.
