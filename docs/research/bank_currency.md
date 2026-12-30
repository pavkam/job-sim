# Banks, debt in foreign money and money that must be paid back soon

Script: `scripts/data/bank_currency.mjs`. Read on 30 December 2026.

When a country's money falls or its rate rises, some debts grow and some payments rise at once. These facts say whose.

| Fact | For | Rule of the engine that reads it |
| --- | --- | --- |
| `loans_in_foreign_currency_by_borrower` | Companies in 62 countries, households in 29 | When the currency falls, these debts grow in the borrower's own money while the income stays. More of them fail, and the banks lose |
| `home_loans_moving_rate` | 26 countries | How fast a change of the rate reaches those who pay for a home |
| `foreign_assets_share_gdp`, reserves | 29 more countries | How long a central bank can hold its currency |
| `short_debt_abroad_share_gdp` | 165 countries | What must be found in foreign money within a year if lenders abroad stop renewing |

Reserves and short debt stand as amounts over GDP. The engine forms their ratio itself, since both move during a run.

## What we found

- **Romania:** 55% of the loans to companies are in foreign money, almost all of it euro, but only 6% of those to households. **Hungary:** 48% and close to 0. **Poland:** 30% and 4%.
- **Home loans** differ more than anything else here. In Bulgaria, Estonia, Finland, Latvia, Lithuania and Sweden nine new loans in ten follow the rate within a year. In Slovakia and Slovenia it is one in sixty.
- **Debt due within a year** is small in most countries. It is above a year of GDP in places such as Hong Kong, Ireland, Luxembourg and Singapore, where it belongs to banks and companies of the whole world that are only registered there.

## How gaps were filled

- **Five countries from their own central bank:** Uzbekistan 62%, Turkey 49%, Kazakhstan at most 33%, Egypt 18%, Brazil 8%. Only the first two are published as such. The others are put together from sums for all borrowers (`scripts/data/foreign_money_single.mjs`, `running_loans_turkey.mjs`, `running_loans_brazil.mjs`). For Ghana we found nothing in four reports of 2025 and 2026.
- **Companies outside the ECB's statistics, 29 countries, marked as estimated.** The IMF has only the share for all loans of the banks. We take it for companies. In Romania and Poland the true share of companies is higher than that number, so ours is rather too low.
- **Left out on purpose.** Where a country's banks lend more abroad than twice their loans in foreign money, the IMF's number says something about foreigners and nothing about companies at home. This leaves out 47 countries, with Argentina, Indonesia, Nigeria, South Africa and Ukraine among them, and financial centres such as Hong Kong. For 26 more we don't know how much they lend abroad.
- **Countries that use another country's money** have no row, since "foreign" says nothing there.
- **Households** are never filled in.

## What the numbers can't say

- Whether a borrower earns in foreign money too. An exporter with a loan in euros is safe, a shop is not. Only Turkey's central bank says it by borrower, see [running loans](running_loans.md#brazil-and-turkey).
- The terms of older home loans. The fact is about loans of the last twelve months. Denmark is missing because the ECB withholds most of its months.
- Short debt counts what was made for a year or less. Longer debt that ends this year comes on top.
- The United Kingdom stopped reporting to the ECB. Its row is from December 2021 and says so.

## Second sources

- **Debt due within a year:** the quarterly and the yearly statistics of the World Bank agree within two points of GDP for most countries that have both. Six differ more: Kyrgyzstan, North Macedonia, South Africa, Suriname, Tunisia and Ukraine. These stay open. For Dominica, Nicaragua and Zambia the quarterly number is less than half of the yearly one, so we use the yearly one.
- **Loans in foreign money by borrower** have none. The IMF's share for all loans stands beside them as a check.
- **New home loans and reserves** have none.
