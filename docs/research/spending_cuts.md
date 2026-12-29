# What households cut first

2026-12-29. Effects: `data/effects/spending.csv` (`spending_elasticity_<sector>_<rich|poorer>`). Method: `m_spending_by_sector` in `data/methods/spending.csv`. Made by `scripts/data/spending_effects.mjs` from three downloads in `data/raw/spending/` (not in Git).

## The question
When households have less, do they cut every kind of spending by the same share? No. In the middle of the slumps we measured, cars, furniture and appliances fell two to six times as fast as total spending, and restaurants, clothes and personal services about one and a half times as fast. Food for home fell about as fast as the total in rich countries. Rent, energy, health, education and care fell much less, or not at all.

## What was measured
- **Real slumps.** Eurostat `nama_10_co3_p3`, household spending by purpose in chain-linked volumes, 2006-2014. A slump runs from the year total spending peaked to its lowest year after it. Only falls of 5% or more count: ten in the euro area and the Baltics (Estonia, Ireland, Greece, Spain, Italy, Cyprus, Latvia, Lithuania, Portugal, Slovenia) and four in eastern Europe (Romania, Croatia, Hungary, Serbia). For each purpose we divide its log change by that of the total.
- **The United States, 2007-2009.** BEA NIPA Table 2.4.3, real spending by type of product. Total spending barely fell (-1.2%), so the ratio is taken against the 2004-2007 trend: the total fell 7% below it.
- **Across countries.** USDA ERS TB-1971 (2025), Table 3b: income elasticities by income group for 12 groups of spending, 176 economies, ICP 2017. Table 1a gives the budget shares that spread shop margins over goods.

| Spending | Europe slumps | US 2007-09 | Cross-country, high | **Rich** | Eastern slumps | Cross-country, low / middle | **Poorer** |
| --- | --- | --- | --- | --- | --- | --- | --- |
| Food for home | 0.88 | 1.05 | -0.089 | **0.97** -0.09 to 1.14 | 1.24 | 0.689 / 0.366 | **0.89** 0.37 to 1.43 |
| Alcohol and tobacco | 1.75 | 1.83 | 0.62 | **1.79** 0.62 to 2.37 | 1.62 | 0.763 / 0.627 | **1.16** 0.63 to 1.79 |
| Clothes and shoes | 1.16 | 1.91 | 0.801 | **1.53** 0.61 to 1.91 | 0.3 | 0.758 / 0.823 | **0.55** -0.09 to 1.53 |
| Rent (paid or own home) | -0.71 | 0.24 | 1.135 | **-0.23** -1.42 to 1.14 | - | 1.214 / 1.137 | **0.47** -0.23 to 1.21 |
| Repairs to the home | 1.55 | 1.86 | 1.135 | **1.7** 0.16 to 3.01 | - | 1.214 / 1.137 | **1.44** 1.14 to 1.7 |
| Energy and water | 0.63 | 0.26 | 1.135 | **0.45** 0.26 to 1.14 | - | 1.214 / 1.137 | **0.81** 0.45 to 1.21 |
| Furniture, appliances | 2.26 | 3.49 | 1.028 | **2.88** 1.03 to 3.49 | 1.94 | 1.032 / 1.026 | **1.48** 1.03 to 3.08 |
| Health | 0.84 | 0.1 | 1.189 | **0.47** -0.66 to 1.3 | -0.51 | 1.338 / 1.194 | **0.38** -1.63 to 1.34 |
| Buying cars | 5.38 | 2.69 | 1.226 | **4.04** 1.23 to 7.21 | 2.04 | 1.304 / 1.206 | **1.65** 0.71 to 4.04 |
| Fuel and car repairs | 1.28 | 1.55 | 1.226 | **1.41** 0.78 to 2.06 | - | 1.304 / 1.206 | **1.33** 1.21 to 1.41 |
| Fares | 1.32 | 0.51 | 1.226 | **0.91** 0.51 to 1.8 | - | 1.304 / 1.206 | **1.08** 0.91 to 1.3 |
| Phone and internet | -0.23 | 1.65 | 1.307 | **0.71** -0.78 to 1.65 | -1.64 | 1.361 / 1.205 | **-0.18** -2.48 to 1.36 |
| Hobby and electronic goods | 0.3 | 3.75 | 1.169 | **2.02** -0.27 to 3.75 | - | 1.666 / 1.266 | **1.74** 1.27 to 2.02 |
| Sport, culture, entertainment | 1.07 | 1.06 | 1.169 | **1.07** 0.13 to 1.71 | - | 1.666 / 1.266 | **1.27** 1.07 to 1.67 |
| Package holidays, travel abroad | 1.29 | 0.71 | 1.169 | **1** 0.66 to 2.37 | - | 1.666 / 1.266 | **1.23** 1 to 1.67 |
| School and course fees | 1.07 | 0.42 | 0.964 | **0.74** 0.17 to 1.83 | 0.47 | 0.943 / 0.957 | **0.71** 0.02 to 0.96 |
| Restaurants and takeaways | 1.49 | 1.45 | 1.152 | **1.47** 1.02 to 1.84 | - | 1.514 / 1.277 | **1.43** 1.28 to 1.51 |
| Hotels | - | 1.32 | 1.152 | **1.32** 1.15 to 1.32 | - | 1.514 / 1.277 | **1.36** 1.28 to 1.51 |
| Hairdressers, personal care | 1.27 | 1.37 | 1.17 | **1.32** 1.17 to 1.9 | - | 1.398 / 1.225 | **1.32** 1.23 to 1.4 |
| Child care, care homes | 0.57 | 0.34 | 1.17 | **0.45** -0.63 to 1.54 | - | 1.398 / 1.225 | **0.88** 0.45 to 1.4 |
| Insurance | 1.28 | 2.31 | 1.17 | **1.8** 0.89 to 2.31 | - | 1.398 / 1.225 | **1.56** 1.23 to 1.8 |
| Bank fees | 0.68 | -0.23 | 1.17 | **0.22** -0.23 to 2.07 | - | 1.398 / 1.225 | **0.77** 0.22 to 1.4 |

"-" means not used: European hotel figures held up with foreign visitors' spending, and with four eastern slumps only the large kinds of spending are steady enough. In that case the rich figure stands in for the slump.

## From spending to our kinds of business
Each kind of business gets the spending it sells to households. Restaurants get restaurant spending. Shops and wholesale get a mix of all goods, weighted by the USDA budget shares. Car and electronics factories get 60% cars, 20% appliances, 10% electronics and 10% phones. Where households buy hardly anything directly (mining, logistics, law firms, consulting, government) the number is 1. The mixes are our judgement and are listed in the script. The engine rescales the numbers so that total household spending stays as it is. Only the order and the gaps matter. Before that rescaling, in a rich country a 1% cut in spending means about 3.3% less for car and electronics factories, 1.5% for restaurants, 1% for farm food and 0.5% for health and care.

## What the numbers cannot say

- Rent, repairs and energy all take the cross-country figure for housing, so the range for energy (0.26 to 1.14) is wide. Rent includes what owners would pay for their own home, which nobody pays in cash.
- Office support services (rental, security, cleaning, employment agencies) sell mostly to businesses. They move with total spending (1); travel agencies are too small a part to give them the holiday figure.
- Cars are the least certain number: for rich countries the European median (5.38) is twice the US one (2.69).
- They describe slumps in which whole countries spent less. A shock that hits mostly high earners may shift spending further away from restaurants, travel and services than these averages show.
- No slump in a lower-middle or low income country was opened. The poorer numbers lean on a comparison across countries, which shows how spending changes as countries get richer, not how it falls in a crisis. Confidence is low.
- Phones and internet, and bank fees, kept growing in most slumps. That is their own trend, not resistance to the slump.
- Hotels and restaurants in tourist countries also depend on foreign visitors, which `tourism_income_elasticity` handles separately.
- Rent falls less than the total, or rises, partly because people who lose their home start renting.

## How to repeat
`node scripts/data/spending_effects.mjs` downloads all three files and fails if a table, row or number it expects is missing. `RESUME=1` uses the saved copies.

## How much less people spend out of work, and what they still spend on leisure
Effects in `data/effects/spending_drops.csv`, made by `scripts/data/spending_drops.mjs`.

- **At job loss, with benefits:** all spending falls about 6% at first (Ganong and Noel, US bank accounts, PDF p. 14). In Denmark it is 5-10% below its earlier level (Andersen et al., PDF p. 15). In Sweden household consumption is 15.8% lower after a full year (Kolsrud et al., PDF p. 31). This measures all spending, so it replaces Gruber's food-only 7% for the same moment.
- **When benefits end:** spending falls a further 12% in the US (Ganong and Noel). By kind, from before the job loss to the month after benefits end: restaurants -29%, hotels and car rental -29%, flights -28%, entertainment -20%, groceries -18% (Table 2, PDF p. 50). Denmark pays benefits for two years and sees no such cliff.
- **The better paid:** not measured by pay itself. Ganong and Noel's Figure 3 (PDF p. 42), read from the chart: households whose benefits replace least of their pay (mostly the better paid, because benefits have a ceiling) cut about three quarters as much as the middle group. So do those with the most savings. Confidence is low.
- **Leisure of people long out of work:** Eurostat's budget survey by activity status (hbs_str_t221, hbs_exp_t131; 32 countries, 2020 or 2015) compares households whose head is out of work with employee households, per adult equivalent. Median: all spending 0.68, food at home 0.82, eating out 0.44, culture and sport services 0.49, hotels and package holidays 0.30. Those who only earn less (the poorest fifth against the middle fifth) spend 0.71 overall, 0.54 on eating out, 0.62 on culture and 0.38 on hotels. So people out of work cut leisure deeply, a little more than people who are just poorer, but not completely. This compares different households at one time, not the same people before and after. Countries with too few such households in hotels are left out.
- **A known gap:** eating out and culture fall about as the elasticities in `spending_cuts.md` predict (1.47 × 32% ≈ 47%). Hotels and holidays fall about 70% among households out of work, much more than the elasticity gives (about 42%). Until the engine uses `unemployed_spending_ratio_hotels`, it understates that cut.
