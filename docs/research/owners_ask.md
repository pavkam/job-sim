# What owners and lenders ask for their money

2026-12-30. Made by `scripts/data/owners_ask.mjs`. For the cost of capital in [the design of the rate](../model/rate.md).

| Fact | US | Germany | China | India | Brazil | Turkey | Nigeria |
| --- | --- | --- | --- | --- | --- | --- | --- |
| `safe_return` | 1.7% | 1.7% | 1.7% | 1.7% | 1.7% | 1.7% | 1.7% |
| Owners in all, `safe_return + owners_ask_for_risk` | 6.1% | 5.9% | 6.8% | 8.8% | 9.2% | 10.6% | 14.3% |
| Lenders in all, `safe_return + lenders_ask_for_risk` | 3.0% | 2.8% | 3.4% | 4.7% | 4.9% | 5.8% | 8.3% |
| For comparison: a year's profit over the price of shares | 4.4% | 5.0% | 2.5% | 4.0% | 9.9% | 4.8% | 7.9% |

All are a year and above rising prices. What a company pays in all is owners' part times the first sum and the borrowed part (`company_capital_borrowed`) times the second.

## Why not profit over price
We had only `equity_price_per_profit`, for 84 countries. Buyers pay more for a company whose profits they expect to grow. So profit over price is lower than what owners ask, most of all in China. It stays a fact: it says what owners' things are worth, not what a new machine must earn.

## How
- **Safe return:** the ten-year bond of the United States that moves with prices paid 1.91% on 5 January 2026. We take off 0.23 points for the risk of that state. The same for every country.
- **Owners:** the table of Aswath Damodaran of 5 January 2026, for 173 countries. He works out what buyers of American shares expect to get, and adds what lenders ask because a state might not pay, times about 1.5.
- **Lenders:** the state's part from the same table, plus 1.11 points for a company rated Baa2/BBB in the United States. That gives the 5.29% before inflation that he has for all American companies outside finance.
- **The other 64 places** get the median of similar countries. Tried on the 173: for owners half miss by less than 1.8 points, one in ten by more than 5.8. For the state's part of lenders it is 1.2 and 3.8.

## Checked
- **Owners** against profit over price in 80 countries: 42 are within 1.5 points. In 28 ours is higher, which growth can explain. In 10 ours is lower, and those stay open.
- **Lenders** against what companies in the euro area paid on new loans in 2025, less expected inflation: **ours is higher in all 20 countries, by 2.0 points in the middle one.** The safe return is an American one for ten years, and many loans there are short or have a rate that moves. The euro area may also have safe bonds of its own that pay less after inflation, which one safe return for all leaves out. We haven't shown that either is the reason, so 19 stay open. The number was not changed to fit.

## What the numbers can't say
- They come from the rating of the state's debt, so they say more about the country than about its companies.
- One safe return for all assumes that owners can take their money elsewhere and that moneys keep their worth once prices are taken into account. The euro area test speaks against that.
- **The day matters.** The same bond paid 2.9% at the end of December 2026, a point more. We keep January because the risks are of that day.
- Small companies pay more than one in the middle.
