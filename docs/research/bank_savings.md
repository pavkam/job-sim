# What savers get, and how far that follows the bank

2026-12-30. Made by `scripts/data/bank_savings.mjs`. For the savers in part 1 of [the design of the rate](../model/rate.md).

## What we have
| Fact | For | Germany | France | Turkey | Brazil |
| --- | --- | --- | --- | --- | --- |
| `bank_savings_rate`: on all money in banks | 20 countries, euro area | 1.0% | 1.4% | none | none |
| `bank_savings_rate_follows` | 12 countries, euro area | 0.19 | 0.25 | none | none |
| `time_savings_rate`: on money put away for a fixed time | 115 countries | 2.0% | 2.7% | 57.6% | 7.7% |
| `time_savings_rate_follows` | 37 countries | 0.37 | 0.28 | 0.90 | 0.97 |
| `bank_money_kept_for_time`: part put away for a time | 35 countries | 37% | 58% | 55% | none |

## All money and money put away aren't the same
Savers with money put away for a time get most of a move of the rate. People with money in a current account get little of it. So a country's number for the one must not stand in for the other, and they are facts of their own.

For most countries only the rate on money put away is published. Can the number for all money be made from it? We tried it where both are known: the part put away, times its rate, with nothing for the rest. In the euro area that gives 0.51% for Germany against a true 1.02%, and 0.09 against 0.19 for how far it follows. It is about half in most countries, since current and savings accounts do get something. So we don't publish such a number. It is good for a range only: for Turkey all money gets at least 0.55 x 57.6% = 32% and at most 57.6%, and follows by at least 0.49 and at most 0.90.

## How
- **Euro area**: the ECB's rates on money at any time, for a fixed time and with notice, weighted by the sums in each.
- **Elsewhere**: the World Bank's yearly deposit rate, which comes from the IMF. The licence field of that indicator says CC BY 4.0.
- **How far it follows**: changes over a year against changes of the central bank's rate (BIS), over at least ten years. With a correlation below 0.6 we give no number. That leaves out China (0.41) and, for all money, eight euro countries.
- **Part put away**: balance sheets of people and companies (OECD).

## What the numbers can't say
- They sum up what banks did, and that can change. Calculated again for the later years alone, Hong Kong, Kuwait and Thailand come out more than 0.2 lower. The check at each number says so.
- The World Bank's rate isn't for the same kind of account everywhere. Brazil's fell from 12.1% in 2023 to 7.7% in 2024, while the central bank's rate stayed above 10%, so another kind of account may be in it since.
- Countries draw the line between current and other accounts in their own way. In Sweden and the United Kingdom almost everything counts as current, savings accounts too.
- By people and companies apart we only have what they get now, in the note of each euro country.
- Nothing here says for how many years a new loan keeps its rate.
