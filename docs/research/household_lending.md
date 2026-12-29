# Banks that lend less to households

2026-12-29. Made by `scripts/data/household_lending.mjs` (the lending surveys, by quarter, into `data/build/`) and `scripts/data/household_credit_supply.mjs` (the two effects in `data/effects/household_lending.csv`), from downloads in `data/raw/lending/` and `data/raw/debt/` (not in Git).

## What the surveys say
Every quarter the ECB (Bank Lending Survey) and the Federal Reserve (Senior Loan Officer Survey) ask banks whether they made their terms for loans to households stricter or easier. The answer is a net share: banks that tightened minus banks that eased. For home loans it ran from about -30 in the boom of 2005 to 56-90 in 2008 (United States 63, Spain 85, Portugal 90, Ireland 56), and again 35-90 in Greece, Italy and Portugal in 2010-2011.

## Two effects, both ours
- **`household_lending_tightening`: 1.4 points of net tightening (middle half 1.2 to 2.1) for each point a year by which bad loans rise.** 132 years of 8 euro countries and the United States, 2006-2024, against the World Bank's bad loans, each country's own mean taken out. Banks tighten while bad loans rise and ease once they stop rising, even if they stay high. The link is loose (correlation 0.21). In 2008 banks tightened by 30 to 90 points before bad loans rose, because they could not borrow money themselves; a model driven by bad loans alone misses that first wave.
- **`household_credit_supply`: household credit grows 0.043 points a year slower (middle half 0 to 0.086) for each point of net tightening, over that year and the two after,** with the demand for loans that the same banks report held fixed. 152 years of 8 euro countries, BIS credit to households. So 50 points of tightening for a year take about 2 points off the yearly growth of household loans.

## Is it so small?
Yes, and the literature agrees. Ciccarelli, Maddaloni and Peydró (ECB Working Paper 1228, abstract): "For household loans the demand channel is the strongest"; for companies, banks' own supply matters more. They also find that stricter terms for home loans in the United States cut GDP in the crisis. In our data household credit growth fell by 9 to 27 points from boom to bust (Ireland 27 to -6, Greece 21 to -6, Spain 12 to -6), far more than the banks' part explains. The rest is households who borrow less and pay back, and the fall of house prices.

## Counted once
- The fall of new borrowing in a slump is `household_net_repayment_slump` (piece 1). The bank part is inside that US figure. The engine should take `household_credit_supply` as the part of the lost borrowing that comes from banks, and the rest from households' own care, not add the two.
- Companies already invest less when bad loans rise (`credit_tightening`); these effects are only for households.
- Less mortgage lending lowers house prices; `house_prices` effects already follow rates and joblessness, so the spending loss from tighter home loans should not also move house prices.

## What the numbers cannot say
- Eight euro countries; the United States only in the first effect (its survey asks about demand in a form not yet read). Nothing for emerging economies.
- Without Ireland the supply effect falls to about zero, without Spain it doubles. Confidence is low.
- Standards are a share of banks, not of loans: a small bank and a large one count the same in a country's figure.
