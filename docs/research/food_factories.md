# How much of what factories add comes from food
Script: `scripts/data/economy_food_factories.mjs`. Fact: `sector_value_added`, the five kinds of factories.

## What was wrong
Many countries publish only all of manufacturing. We shared it out by how many people work in each kind of factory, times what one of them adds elsewhere. In poor countries many people sew or build furniture at home, and each counted as much as a worker in a European factory. So food, drink and tobacco got far too little: 26% in Burundi, 24% in Madagascar.

## What we do now
1. **The country's own accounts**, where they name food factories: Burkina Faso, Cameroon, Madagascar, Mali, Rwanda, Senegal.
2. **UNIDO**, in the World Development Indicators (`NV.MNF.FBTO.ZS.UN`, CC BY 4.0), mean of its last three years since 2010: 69 countries.
3. **Workers, as before**, for the other 80.

All of manufacturing stays as published. The other four kinds share the rest as before.

## The test
We wrote it down before we calculated. The three ways were workers, UNIDO, and half way between. What the countries themselves publish is the truth.

| Country | Own accounts | UNIDO | Shared by workers |
| --- | --- | --- | --- |
| Cameroon, 2024 | 53% | 52% | 34% |
| Madagascar, 2024 | 66% | 65% | 24% |
| Mali, 2024 | 71% | 74% | 27% |
| Rwanda, 2024 | 54% | 63% | 32% |
| Senegal, 2024 | 48% | 37% | 28% |
| Burkina Faso, 2022 | 61% | none | 55% |

| Mean miss in points | UNIDO | Workers | Half way |
| --- | --- | --- | --- |
| Five poor countries | 5.2 | 29.2 | 14.7 |
| Eight middle-income countries | 3.5 | 4.6 | 3.4 |
| 28 rich countries | 2.8 | 3.8 | 3.0 |

- **Our first yardstick was wrong.** Seven of its countries had only a wider sum that we had split by workers ourselves, so workers looked good there. We took them out.
- **The test isn't perfect.** We read the accounts of those poor countries that we could find and open, and we don't know how much their offices take from the same surveys as UNIDO.

## Where UNIDO isn't used
Two rules, added after we saw odd results: its part for food more than doubles or halves within the three years, or is smaller than in any country that publishes its own (4%). That leaves out Bahrain, the Maldives, Myanmar, Puerto Rico and Switzerland. For Puerto Rico 3% may well be right, since medicines weigh so much there. We keep 40%, which is likely far too high.

In Nigeria, Pakistan, Laos, Angola and the Emirates the OECD's trade tables say how factories divide, not workers. They stay. Their notes said “by workers” and are corrected.

## The largest changes
Food as part of factories: Burundi 26 to 88%, Malawi 37 to 83%, Eswatini 46 to 86%, Madagascar 24 to 66%, Tanzania 18 to 58%, Zimbabwe 31 to 60%. DR Congo went from 1 to 54%: its labour survey is scrambled. In Ireland it fell from 20 to 6%, since medicines weigh so much.

## What the numbers can't say
- UNIDO often counts only larger factories. Small bakeries, mills and tailors may be missing.
- Eswatini's figure is of 2011. Later ones hide food among “other”.
- In 13 low-income countries without a figure, Uganda, Mozambique and Sudan among them, the old way stays and is likely too low for food.
- How the other four kinds divide is still by workers. Senegal and Madagascar publish that too, for another day.
