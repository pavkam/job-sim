# Who lent to companies

When a company can't pay, somebody here or abroad loses. For the 27 countries of the EU one balance sheet says who lent, at the end of 2024 and 2025. We keep it in [companyCreditors.json](../../model/companyCreditors.json).

## How the split is made

All four numbers are of the same companies, day and sheet, in millions of euros:

- **Abroad** = all loans and bonds that companies here owe, less those that residents hold. We calculate it.
- **Loans of banks here** = loans of the central bank, banks and money market funds. The publisher doesn't give banks alone.
- **Others here** = the rest: other companies, funds, insurers, the state, people, and the bonds that banks hold.

Loans between companies of one group are in it (the accounts aren't consolidated). In France the part from abroad would be 34.6% instead of 20.3% without them.

Example: a Romanian company sector owes 110,267.7. 50,297.5 of it is owed abroad, and banks here lent 42,651.1. So 45.6% is owed abroad, 38.7% to banks here and 15.7% to others here. Our two older facts, each from its own source and year, give banks here 92.7%. With the 45.6% from abroad that makes 138.3%, which can't be.

## When nothing is split

[creditorsOf](../../src/engine/model/companyCreditors.ts) leaves the loss in one sum where

- the quarterly and the yearly accounts differ by more than 1 million: Czechia and Ireland in both years, Slovakia in 2025,
- the two sides of the bonds differ by more than that,
- lenders would hold more than is owed, or the country isn't in the table.

**The split never changes how much is lost.** It takes every lender to lose the same part, which is an assumption: a bank often has a pledge and a bondholder has none.

## From the balance sheet to a run

[The importer](../../scripts/data/creditor_shares.mjs) selects the sheet for the year of the recorded total corporate debt. For the 2024 balances, 25 of the 27 European countries have both shares. Czechia and Ireland remain combined. The Slovak 2025 disagreement does not invalidate its reconciled 2024 amounts. The [research note](../research/creditors_abroad.md) gives the table, addresses and licence.

The United States has a separate, narrower measure. In the [Federal Reserve's Financial Accounts](https://www.federalreserve.gov/releases/z1/), S11.1.s, 2024 Q4, divide line 35 ($1,290,265 million) by lines 30 and 34 ($8,030,242 million and $5,907,511 million). We checked line 35 in F4.2.s line 3 and reconciled the other two totals against their components. The 9.26% covers depository loans outside separately classified categories. It leaves out mortgages. The residence of the remaining creditors is unknown.

The [monthly calculation](../../src/engine/model/lostInRun.ts) uses these shares on a loss that has already been calculated. The bank loss receipt shows the annual rate for each group separately. Property loans are counted elsewhere. If the total is zero, an estimate exceeds the total or the share lacks matching coverage, we show the combined amount and withhold the split. The bank amount as a share of GDP remains available for questions about the stock of loans itself. The [size calculation](../../src/engine/model/companySizes.ts) uses the same eligibility rule for its lower bound.
