# Profits that leave the country

2026-12-29. Facts in `data/facts/countries_profits_abroad.csv` (`profit_owned_abroad`), effect in `data/effects/profits_abroad.csv` (`profit_abroad_payout_share`), made by `scripts/data/profits_abroad.mjs`.

## What was found
**Share of company profits that belongs to owners abroad.**
- **What is counted.** The IMF balance of payments records what foreign owners earn in a country: dividends, the earnings they leave in their companies there, and dividends on shares held from abroad. These are the debit side of direct investment income on equity and of portfolio equity income.
- **Divisor.** That income is summed for 2021 to 2023 (at least two of those years) and divided by GDP. It is then divided by the part of GDP that is not pay, which is how the simulation counts profits, in every country.
  - That part also holds the self-employed and the rent owners would pay themselves. Over the operating surplus of companies alone the share is larger: about twice as large in the 31 European countries where Eurostat publishes it (Hungary 23% here, 48% over companies alone). Each record's note gives that figure.
- **Coverage.** 151 countries are measured; 86 are estimated.
- **Typical values.** The median measured country sends 6% of its company profits abroad: the United States, Germany, China and Japan 3-4%, Brazil 9%, Chile 13%, the Czech Republic 15%, Hungary 23%.
- **Ireland: 69%.** Its equity income paid abroad is 49% of GDP (2021-2022). The CSO's gap between GDP and GNI* in 2024 is 43% of GDP (EUR 562.8 bn against 321.1 bn). The two are not the same measure: GNI* is net of what residents earn abroad and also takes out the wear of foreign-owned patents and aircraft.
- **Financial centres.** Luxembourg, Cyprus, Malta, Hong Kong and Mauritius pass 100% and are capped at 1; the Netherlands is at 66%, Switzerland and Singapore near 58%. Much of that income only passes through holding companies.

**How much of it leaves at once.** Of the income foreign owners earn on their direct investment, the median country sees 61% paid out as dividends within the year (middle half 45-88%, 160 countries). The rest is reinvested where it was made.

## How gaps were filled
- **Total only.** Ten countries publish only the total income they pay abroad: China, Russia, Saudi Arabia, Singapore, Viet Nam and others. Their total is multiplied by the median part of it that is equity income in their income level (`m_profit_owned_abroad_income`).
- **Nothing usable.** Countries without such figures, or whose labour share is itself a guess, take the median of measured countries of their income level (`m_profit_owned_abroad_fill`).

## What the numbers can't say
- **Who owns it in the end.** The figures follow the first owner abroad, not the final owner. Profits routed through a holding company in the Netherlands count as Dutch income paid abroad again.
- **Tax.** Part of the profit is taxed at home before it leaves. That overlaps the profit-tax figures and is not taken out here.
- **Volatility.** One large company can move a small country's figure from year to year.
- **Second source.** Only Ireland has one.
