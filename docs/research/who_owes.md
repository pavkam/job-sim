# What people and companies owe, by country

2026-12-30. Made by `scripts/data/economy_household_debt.mjs` and `labour_banks.mjs`, then `economy_fill.mjs`. Every download goes through `scripts/data/lib/download.mjs`.

## What was wrong
Two guesses came from the euro area and were used for the whole world.
- **Home loans were 76% of what households owe**, the median of 20 euro countries, for 65 other countries. Brazil publishes 31%, Turkey 13%, Mexico 49%, Hungary 43%, Japan 60%, Switzerland 93%.
- **Bank loans to companies were the median of a few countries of the same income.** For 47 poor countries that was more than their banks lend to everybody together.

## Home loans
The share comes from the OECD where it has one, because it counts every lender, as the total of the IMF does. Else from the ECB (banks only; the United Kingdom's is of December 2021, the last month it reported), Statistics Norway, or the Bank of Korea by way of a newspaper. The United States moved from 72% (New York Fed, credit records) to 67% (OECD, all loans); both stand in the checks.

46 countries still publish no split that we may read, among them China, India, South Africa, Malaysia and Thailand. A rich country gets the median of rich countries like it. All others get 31%, the middle between the only two below high income that publish a share: Turkey and Mexico. None of the five could be checked: the sites of the central banks of China and India refuse programs, South Africa's tables don't say how much of the home loans households owe, and for Malaysia and Thailand we found no page with the figure that we could open. In countries with many home owners in debt the guess is too low.

## Loans to companies
29 countries publish what companies owe to banks: 21 of the euro area, six others by way of the ECB, the United Kingdom until 2021, and Norway. Brazil's figure is quoted for Brazil alone (below). For 143 more we take all that banks lend to people and companies (World Bank, from statistics of the IMF) times the part that companies owe in the middle one of the 29, 43%.

Three ways were tried on these countries and Brazil, each country guessed from the others:

| Way | Middle miss | Worst miss |
| --- | --- | --- |
| Median of the other countries | 1.48 times | 2.9 times (Ireland) |
| Part of all loans that companies owe (21 countries) | 1.20 times | 3.9 times |
| Part of all that banks lend | 1.16 times | 2.4 times (United Kingdom) |

The first two reasons for the third way don't depend on this test: companies can't owe banks at home more than banks at home lend, and it uses what the country itself reports. The part runs from 18% (United Kingdom) to 76% (Luxembourg). All 29 are European. Brazil has 27%, so elsewhere the guess may be too high. Loans from abroad and bonds are left out on purpose; they are another debt with another risk.

A fourth way, bank credit less what households owe, fails: households also owe to others than banks, and the rest came out below zero in the United Kingdom, the United States, Ireland and the Netherlands.

### When the company total is smaller than the bank part

We checked 191 pairs in the 1 January 2027 build. In 21 countries the bank estimate exceeds all company debt. Only Gambia, Madagascar and Tajikistan compare the same year. None of the 21 bank amounts is a direct observation.

- Cameroon, Lesotho, Sierra Leone, São Tomé and Príncipe and Tajikistan have reported company totals. Sierra Leone's recorded total is zero. Keep those observations visible and withhold the split until coverage is reconciled.
- Fourteen others use the same low-income estimate for debt, 3.61% of GDP. Gabon and Mauritania use private credit times an income-group ratio. The bank side of these 16 uses the share of private bank credit in 12 cases and an income-group median in four.
- The [IMF series](banks.md) covers non-financial companies' loans and securities. Private credit includes other borrowers. ECB loans omit bonds and lending inside groups, while Brazil counts legal persons including some in finance. The sources do not establish identical consolidation or borrower coverage for each pair.

**A check before filling both together.** Leave each of the 30 countries with two reported figures out in turn. Take the other 29 countries' median debt relative to GDP and multiply by their median bank share of debt. The typical error on bank loans, measured by the larger of estimate divided by observation and its reciprocal, is a factor of 1.45. Using the median bank loans alone gives 1.48. Both miss by more than a factor of two in five countries. Knowing total debt first lowers the typical factor to 1.24. All 30 pairs have different years and the sample is mostly European. A joint estimate would make the numbers add up but has little evidence behind it for the 16 countries. For now [the loan calculation](../model/lost-loans.md) declines the split.

## Creditor shares and credit conditions on 2 January

The 191 pairs include one world aggregate. The [replay](../../scripts/data/creditor_shares.mjs) confirms 21 excess estimates and five reported totals among them. All 30 pairs of reported amounts use different years. The [creditor calculation](../model/company-creditors.md) now uses shares from one dated sheet for 25 of the reported pairs. Five stay combined. The US lower bound comes from a separate matched account and sits outside the 30. All previous reported amounts remain available.

Run `CREDIT_TRIAL=1 npx vitest run --project logic src/engine/proofs/creditorBasis.test.ts` after building the data. The trial compares the old ratio with the new rule for all 30 economies. It removes 8% of work in each of two years. With the lending response off, the total losses to all lenders and the property amounts stayed identical in every month. With the same illustrative bank in each economy, a zero profit margin and a 17-month adjustment period, minimum lending rose in 26 cases and fell in four. The largest absolute change was 0.4643 percentage points of starting loans. These are sensitivity results. In the five combined cases the separate bank loss channel is unavailable.

## Brazil
The tables of Brazil's central bank are under the Open Database License, which passes on to every table made from them. So none is taken, and no median reads its numbers. Three figures of November 2026 are quoted, for Brazil alone: loans for homes and all loans to people (31%), and loans to companies (20.28% of GDP). BIS, World Bank and OECD don't have them.

Also read there, not records of the app:
- One point on the bank's rate for twelve months moves gross debt by 0.49 points of GDP, on a debt of 83.7% (Banco Central do Brasil, Estatísticas Fiscais, 30 November 2026, p. 3).
- Loans still run 33 months on average for companies (series 20925) and 80 for people (20926), 159 for home loans (20993), November 2026, weighted by the size of each payment.

## What the numbers can't say
- The total for households is the IMF's edition of 2024 for most countries. For Brazil it is 36.3% of GDP; the BIS has 37.6% at the end of 2025.
- Companies in Brazil are all legal persons, so a few that work in finance are among them.
- The IMF's own site refuses programs, so its total isn't refreshed.

## Household loan splits checked on 2 January

The [independent calculation](../../scripts/data/lib/debt-checks.mjs) matched 82 consumer debt and 77 mortgage amounts. OECD table 7HH also supplies annual data for two sectors. We use only quarterly S1M, household and non-profit institutions serving households, and require the same quarter for F4B long-term and F4 total. The ECB alternative needs the same month for A22 and A20. Norway's [table 08101](https://www.ssb.no/en/statbank/table/08101/) provides secured credit lines and repayment loans. [The Bank of Korea amounts reported on 18 November](https://www.koreatimes.co.kr/economy/20261118/household-credit-growth-slows-in-q3-amid-high-market-rate) cover total credit, which includes card purchases.

The 39 donors exclude [Brazil](https://dadosabertos.bcb.gov.br/dataset/20541-saldo-da-carteira-de-credito---pessoas-fisicas---total). Of 90 amounts based on medians, **76** rely on just Mexico and Türkiye. For each country the two amounts use one household debt total in the same year. The loan mix generally comes from a different date. The totals are the amounts already recorded from the Global Debt Database. The original source file was unavailable for a separate reading.
