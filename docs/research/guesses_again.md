# Our guesses, worked out again

31 December 2026. Made by `scripts/data/check_fills.mjs`, `check_worked_out.mjs` and `check_world_bank.mjs`, by somebody who had not made the guesses.

Where no number is published for a country, we fill the gap by a rule that the app shows, mostly the middle of similar countries. Of about 193,000 estimates here, 42,000 had no look by somebody of whom we know that they hadn't made them. This is about four in ten of those. Much of the rest was made by the one who did this, so somebody else has to look at it.

## What was asked

Does the rule, applied to the numbers that stand in `model/` today, give the number that stands there? That finds slips, and guesses that stayed behind when the numbers under them changed. The scripts share no code with those that made the guesses.

## What came out

All 18,363 come out the same: 12,704 that are filled from other countries, 4,960 worked out from other numbers here, and 699 for which a table of the World Bank or the OECD was read again. 131 of the 4,960, the part of machines that comes from abroad, were first made by the same person, so the app doesn't count that look as a second one.

| Rule | Guesses | What they are |
| --- | --- | --- |
| Middle of all countries in Europe and the OECD that were measured | 4,260 | Capital by kind of business |
| Middle of similar countries: same region and income, else same income, else the incomes beside it | 4,041 | Pay and self-employed by kind of business, contracts with an end date, what owners and lenders ask |
| Mean of the USA and the United Kingdom | 1,790 | Cheap places as a part of eating out |
| As the share in GDP | 1,440 | Investment by kind of worker |
| Middle of the same income, else of all | 589 | Homes and their wear, companies' cash, loans and capital of banks |
| Middle of the same income, scaled to add up to 1 | 584 | Who pays for building |
| Worked out from other numbers | 4,960 | What each kind of worker adds, spends and lives from, pay by occupation, the money that trade is billed in, tax on new machines, what people short of money own and owe |
| Tables read again | 699 | How long slumps last, what wears out besides homes, loans of banks to companies, who is short of money by income per person |

## What is wrong

- **Places without people have guesses about their people.** For 36 small places, among them Heard Island and South Georgia, where nobody lives, there is a guess of what people short of money own, owe, earn and spend, but no number for how many they are. Whoever keeps these tables should take them out.
- **33 places have a tax on new machines without a tax rate** beside it. The rate that was used stands only in the words of the record.

## What it can't say

- **Whether a guess is good.** It only says that the sum is right.
- **What a household buys from abroad** is filled for 93 places and the world from 49 countries with full tables, nearly all rich or large. The OECD has 38 more, many of them poor, but its number counts the state and companies too, so they aren't used. For the 45 countries that have both, our number is 0.99 times the OECD's in the middle, and between 0.79 and 1.28 times in eight of ten. Low-income countries get the middle of all 49, 35%, which is little more than a placeholder.
- **Who pays for building** in 114 countries comes from four of upper-middle income.
- **Eating out** in every country follows two rich ones.
