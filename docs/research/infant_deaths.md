# Babies die when incomes fall in poor countries

Task 572: how many more infants die when a poor country's income falls below its trend, for the countries of the study only. Shown soberly: these are deaths of babies.

## What was found

Baird, Friedman and Schady (World Bank Policy Research Working Paper 4346, 2007; revised 2009; Review of Economics and Statistics 2011) use 1.7 million births from Demographic and Health Surveys in 59 developing countries, 1975-2004. They compare each year's GDP per head with its trend.

- **All infants:** "a one percent decrease in per capita GDP is associated with an increase in mortality of between 0.24 and 0.40 infants per 1,000 children born" (2009). The 2007 version gives 0.18 to 0.44.
- **Girls and boys apart:** the study tests the difference and finds it in every region. Over all years it is 0.53 per 1,000 for girls and 0.27 for boys. Where GDP is at or below its trend (Table 6), it is 0.55 for girls (s.e. 0.14) and 0.21 for boys (s.e. 0.10). In falls of 1.5 standard deviations or more it is 1.05 and 0.53. In the 2007 version the slope for boys in falls is 0.12 (s.e. 0.19), not different from nothing, and for girls 0.69 (0.24). The 2007 paper also says: "The average increase in girl infant mortality during these negative shocks to aggregate income is 7.4 deaths per 1000, that of boy mortality is 1.5 per 1,000", in falls of 5.9% on average.

| Effect | Default | Low | High |
| --- | --- | --- | --- |
| `infant_deaths_income_girls`, deaths per 1,000 girls born per 1% below trend | 0.55 | 0.33 | 1.05 |
| `infant_deaths_income_boys`, deaths per 1,000 boys born per 1% below trend | 0.21 | 0 | 0.53 |

Both apply to the 59 countries of the study only (`applies_to` lists them), and only while GDP per head is below its trend.

**Data for those countries:** `infant_mortality_girls` and `infant_mortality_boys` today, `birth_rate` and `sex_ratio_at_birth` (World Bank, UN estimates, 2024). All 118 infant mortality values agree within 5% with WHO's Global Health Observatory. Method `m_infant_deaths_income` counts girls and boys born from the birth rate and the population.

## What the numbers can't say

- It is a link measured in surveys, not a trial. The authors find that weather, conflict and changes in who gives birth don't explain it, but the cause isn't proved.
- The surveys end in 2004, when infant mortality was higher. Whether the same number of extra deaths per 1,000 holds today, when fewer babies die anyway, is not known. A share of today's rate might be closer.
- Rich countries are outside the study, and so are the poor countries that had no survey. The model shows nothing for them.
- Sudan's surveys are from before South Sudan's independence.
