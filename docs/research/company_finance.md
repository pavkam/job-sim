# Companies' borrowing, banks' capital and homes: the facts

The facts behind the forms in [theory_first.md](theory_first.md): what companies pay to borrow, what they owe to banks and hold in cash, how much capital banks have, and the stock of homes with how fast it wears out. Written by scripts/data/labour_banks.mjs.

## What was found
- **Rate on new loans to companies** (lending_rate_companies). Euro area: the ECB's cost of borrowing for corporations (MIR), the mean of 2025. Elsewhere: the World Bank's lending rate (FR.INR.LEND). That rate is what banks ask of their best borrowers, and in some countries the mean of all new loans with consumer credit. Brazil's 45% is of the second kind and far above what most companies pay. 155 countries measured.
- **Bank loans to companies** (bank_loans_companies). Euro area: ECB BSI, loans by banks to companies outside finance, December 2025. Elsewhere in Europe and in 13 OECD countries: all loans companies owe (financial accounts), times the share banks hold in the middle euro country (0.37). That leaves out loans from other companies, from abroad and from finance other than banks. Marked estimated.
- **Banks' capital** (bank_capital_to_risk_assets, bank_capital_to_assets). World Bank GFDD and WDI, from the IMF's Financial Soundness Indicators, 137 and 152 countries. Chad stands below the 8% that the Basel rules ask for.
- **Companies' cash** (company_cash). Currency and deposits of companies outside finance, from Eurostat's and the OECD's financial balance sheets, 43 countries. It is the opening cash of the companies' account.
- **Homes** (dwellings_stock, dwellings_wear). Eurostat balance sheets: net dwellings without land, 28 countries. Wear: what was built less how much the stock grew, in prices of 2015, the mean of the years since 2011, from about 1.7% (Spain) to 3.9% (Romania) a year.

## How gaps were filled
The median of the measured countries of the same income level, marked estimated. For homes and companies' cash the measured countries are almost all European, so the USA, India and Brazil are filled from them. That is a known weakness: the US Federal Reserve's accounts would give the US its own figures, but they could not be read by a script here.

## What the numbers can't say
- Bank loans outside the euro area are estimates.
- The World Bank's lending rate is not the same measure in every country.
- Wear of homes measured this way also takes in homes torn down and statistical revisions.
