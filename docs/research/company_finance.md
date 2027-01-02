# Companies' borrowing, banks' capital and homes: the facts

The facts behind the forms in [theory_first.md](theory_first.md): what companies pay to borrow, what they owe to banks and hold in cash, how much capital banks have, and the stock of homes with how fast it wears out. Written by scripts/data/labour_banks.mjs.

## What was found
- **Rate on new loans to companies** (lending_rate_companies). Euro area: the ECB's cost of borrowing for corporations (MIR), the mean of 2025. Elsewhere: the World Bank's lending rate (FR.INR.LEND). That rate is what banks ask of their best borrowers, and in some countries the mean of all new loans with consumer credit. Brazil's 45% is of the second kind and far above what most companies pay. Where that rate is older than 2024 or missing, we work out one of today, see below.
- **Bank loans to companies** (bank_loans_companies). Euro area: ECB BSI, loans by banks to companies outside finance, December 2025. Elsewhere in Europe and in 13 OECD countries: all loans companies owe (financial accounts), times the share banks hold in the middle euro country (0.37). That leaves out loans from other companies, from abroad and from finance other than banks. Marked estimated.
- **Banks' capital** (bank_capital_to_risk_assets, bank_capital_to_assets). World Bank GFDD and WDI, from the IMF's Financial Soundness Indicators, 137 and 152 countries. Chad stands below the 8% that the Basel rules ask for.
- **Companies' cash** (company_cash). Currency and deposits of companies outside finance, from Eurostat's and the OECD's financial balance sheets, 43 countries. It is the opening cash of the companies' account.
- **Homes** (dwellings_stock, dwellings_wear). Eurostat balance sheets: net dwellings without land, 28 countries. Wear: what was built less how much the stock grew, in prices of 2015, the mean of the years since 2011, from about 1.7% (Spain) to 3.9% (Romania) a year.

## How gaps were filled
The median of the measured countries of the same income level, marked estimated. For homes and companies' cash the measured countries are almost all European, so the USA, India and Brazil are filled from them. That is a known weakness: the US Federal Reserve's accounts would give the US its own figures, but they could not be read by a script here.

**Rates of loans that are old or missing** (`scripts/data/company_loan_gap.mjs`). An old rate or the middle of similar countries knows nothing of what the central bank does now: Türkiye's companies borrowed at 9% with the central bank at 36%, and those of the United States at the 3.25% of 2021. What banks ask above the central bank changes less than the rates themselves. So 59 countries take the central bank's rate of today and add a gap:

- **Their own**, from the year of the old rate, where the central bank's rate of that year could be read: 18 countries, eight of them in West Africa with one central bank. Tried on 81 pairs of years, five years apart: half were off by less than 0.9 points and nine in ten by less than 4.5. The old rate left as it is was off by 1.5 in the middle.
- **The usual one** of countries with the same income level: 41 countries. In the [2 January comparison](../../scripts/data/lib/company-rates.mjs), we omitted each of 99 economies with a measured rate in turn. The median error was 1.13 points and the 90th percentile was 5.51. Taking the median rate for the income level instead gave a median error of 2.02.

21 countries and the world have no central bank rate here and keep the old way. No run reads the rate of loans yet.

## What the numbers can't say
- In Bangladesh, Belize, Bolivia, Moldova and Nigeria the published rate of loans is below the central bank's. Both stand as published.
- The usual gap says little where rates are very high. Türkiye's 40% may be 27% or 53%.
- Bank loans outside the euro area are estimates.
- The World Bank's lending rate is not the same measure in every country.
- Wear of homes measured this way also takes in homes torn down and statistical revisions.
