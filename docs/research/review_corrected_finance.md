# Company finance, rates and targets corrected on 2 January 2027, read a second time

`node scripts/data/review_corrected_finance.mjs` reads the saved originals and compares. It asks nothing of the network. `--write` records the checks, `--verify` compares them with what stands, `--detail` prints the sums. They are in `scripts/data/lib/company-sheets.mjs`, written without the code that made the numbers.

| Records | Compared | Signed |
| --- | ---: | ---: |
| Borrowed part of company capital, Colombia and Hungary | 2 | 2 |
| The 38 medians that moved with them | 38 | 38 |
| Cash of companies in Colombia | 1 | 1 |
| Policy rates of Bahrain, Myanmar, Pakistan and Tunisia | 4 | 3 |
| Inflation targets of Canada and the Dominican Republic | 2 | 1 |

## The unit is not the currency of the contract

The OECD's tables have one column for the unit that an amount is counted in and another for the currency that a contract is in. Our numbers now take contracts in all currencies. The old ones come out again when the wrong rows are taken, so this explains the whole change.

| | All currencies | Old number | What it had counted |
| --- | ---: | ---: | --- |
| Colombia, borrowed, 2024 | 24.93% | 22.0% | Bonds in pesos only |
| Hungary, borrowed, 2025 | 35.08% | 17.5% | Loans and bonds in forints only |
| Colombia, cash over GDP, 2025 | 12.25% | 9.27% | Money in pesos only |

GDP is the World Bank's in pesos, 1,852.67 trillion in 2025, edition of 16 December 2026.

## The medians

We built the share of all 42 countries again from the OECD's files, and chose the countries for each guess by the words of the rule. All 139 guesses come out, the 38 that moved and the 101 that didn't. We signed the 38. All 138 medians of company cash come out as well, with Colombia's new number among them.

**Two kinds of table are mixed.** For 33 countries the OECD sets off what companies owe each other (table 710). Brazil, Canada, Chile, Iceland, Japan, South Korea, New Zealand, Switzerland and the United States have only table 720, which counts those debts and shares in full. Each record names its table. The method now identifies all nine countries using table 720 and explains the treatment of claims between companies. In the 31 countries with both tables for the same year the middle difference is 0.2 points. For single countries it can be large: from 28 points lower to 10 points higher in table 720. The lowest is Türkiye, 58.8% in table 710 and 30.9% in table 720, which we can’t explain. So the medians hardly suffer, and the nine single numbers may.

## Policy rates

- **Bahrain, 5%.** The central bank's page has 5.00% for one week and 4.75% overnight. Another page of the bank calls the one-week rate its key policy rate. Its chart puts the rise from 4.75% on 9 December 2026. A newspaper dates the overnight rise to 10 December.
- **Pakistan, 12%.** Dawn, Monday 14 December 2026: kept unchanged.
- **Tunisia, 7%.** Webmanagercenter, 31 December 2026: the board met on Wednesday and kept it. The 10% in the same text is the part of deposits that banks must set aside.
- **Myanmar stays open.** The digest says that the rate rose from 7% to 9% on 1 September 2024. Our record is for 2026. No file that we have shows that it still held then.

For Pakistan and Tunisia we read the press, not the banks.

## Inflation targets

- **Canada, 2%.** Global News, 24 November 2026: the bank is "committed to its two per cent inflation target". The report gives no band, and our record claims none.
- **The Dominican Republic stays open.** The saved page holds only its menu and a title. It has no target and no band.
