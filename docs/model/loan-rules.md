# What lenders may lend for a home

## In plain words

Many countries limit home loans: by the worth of the home, by what part of an income the payments take, by the years. We keep these limits with their dates. They answer one question only: how much may **this** borrower borrow on **this** day? They don't say what people do borrow, and no run uses them. An ordinary run goes on with the [loan that buyers really take](../research/mortgage_observations.md), where somebody measured it, and with nothing where nobody did.

## One borrower, step by step

Each rule that holds for the borrower on that day gives a largest loan:

| Test | Largest loan |
| --- | --- |
| Worth of the home | limit × price, appraisal or the lower of them, as the rule says |
| Payments | the loan that (limit × income − payments on other loans) repays |
| This loan over income | limit × income of a year |
| All debts over income | limit × income of a year − other debts |
| What has to stay | the loan that (income − the amount − payments on other loans) repays |

The smallest one binds. Payments are reckoned with the interest and the years that the rule asks for, which are often stricter than the contract. Each case uses its own term. A recommended term can reduce the advised amount, while an authorised exception can allow a longer loan.

Ana buys a first home and Ben the next one, both for 400,000 in Ireland with 48,000 a year before tax. 90% of the home would be 360,000, but the multiple of income binds: 4 × 48,000 = 192,000 for Ana and 3.5 × 48,000 = 168,000 for Ben. On a home of 200,000 the 90% binds for Ana: 180,000.

## What the answer keeps apart

- **Binding** rules, and the same **with advice** that isn't binding.
- **With an exception.** A lender may pass the limit for a part of its loans. That shows how far such a loan could go, or that the rule gives no end. It is not the chance of getting one.
- **Unknown.** Without a borrower's other debts, or where the rule doesn't say which income counts, that test has no answer. The smallest amount is then *at most*, not exactly.
- **Lines for lenders.** In the United Kingdom at most 15% of new loans, by number, may be 4.5 incomes or more. Since 28 October 2026 that counts for all lenders together. It limits no single borrower.

## How sure we are

- **Text read**: the researcher of the [two notes](../research/mortgage_limits.md) read the page of the authority. Nobody has checked these a second time.
- **Register only**: Bulgaria, Malta, Poland and Romania, and some rules of Finland, Portugal and Slovakia, as the European Systemic Risk Board lists them. These examples remain visible with a flag and are excluded from the calculated ceilings.
- [Dated national rules](../research/mortgage_limits.md) resolve France’s 70% primary-home reservation, the inclusive age of 35 in Portugal and Slovakia and the Slovak transition in July 2027. France uses net income before tax. A Slovak market purchase requires both valuations and any prior secured balance. Values for other transaction types still require separate evidence.
- **The list** has 200 lines. 114 in 27 places are marked active, but some of those are out of date, such as the British stress test that ended in 2022. Our copy leaves out its descriptions, writes countries and tests in short, and turns its dates into days. Source: European Systemic Risk Board.
- **No limit found** isn't *no limit*. Germany and Spain have the power and hadn't used it when we read. Italy's 80% is a habit.

Special cases of many rules stay in their notes: loans in foreign money, small loans, companies, retirement, second borrowers.

## In the code

- The reckoning: [`loanRange`](../../src/engine/model/loanRange.ts).
- The rules: [`AUSTRIA_TO_IRELAND`](../../model/mortgageRules/austriaToIreland.ts), [`LATVIA_TO_UNITED_KINGDOM`](../../model/mortgageRules/latviaToUnitedKingdom.ts), the [list](../../model/mortgageRules/register.ts), and [`legalLoan`](../../model/mortgageRules/index.ts) for a country and a day.
