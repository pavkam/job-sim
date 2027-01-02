# Who rents and what they pay, where no survey says it by income

**What there is.** 40 countries publish tenants by fifth of income, 36 what tenants pay. The rest had nothing.

**What stands there now** (`scripts/data/economy_rent_fill.mjs`), all but the first marked as estimates
- *How many rent*: the last census that a country reported to the UN, for 91 more places, and surveys for Brazil (23.8% in 2025) and [India](national_sources.md) (13.1% in 2018 for all hired dwellings, including any with a reduced rent). For 102 places it is the middle census of the same level of income. In the 37 countries with both, survey and census are mostly within 6 points. Colombia, Estonia, Luxembourg, Malta, New Zealand and Poland are not, and those checks stay open.
- *Who rents*: in rich countries 1.4 times the average in the poorest fifth and 0.6 times in the richest. In poorer ones all fifths rent about as much, but we know only three of them.
- *What they pay*: tenants times what rent takes per tenant elsewhere. Tried on the 30 countries that publish both, the middle error is 0.8 points of spending. A plain middle value would be 2.8 points off.
- *Tenants who move in a year*: 12%, the middle of 32 countries, nearly all in Europe.
- *Running rents*: they follow prices, the most usual rule among 30 countries.

## Estimates with no current spending table

On 1 January 2027 the records still contained 80 rent shares by income fifth and 16 totals for places shown only on the map. All 16 have an estimate of the share of tenants. None has the rent entries in `spending_share_by_band` used to select places and cap the amount for each fifth in [the original calculation](../../scripts/data/economy_rent_fill.mjs). Only Kiribati has the separate weights in `consumption_share_by_band`. [The calculation of the total](../../scripts/data/economy_rent_total.mjs) can substitute typical weights, but that cannot supply the missing cap.

On 2 January we removed the 16 totals and 80 shares by fifth. We kept tenant counts and all ten Kiribati consumption weights. The reader now needs the five spending limits before estimating a rent profile, and all five shares before calculating a total. A recorded zero still counts. All 145 remaining estimated profiles have ten rent entries. We compared the rebuilt database against the preceding version and found exactly those 96 removals. The two rent estimate tables therefore match the earlier reviewed draft. The places are Åland, Anguilla, Antigua and Barbuda, Aruba, Bermuda, Cayman Islands, Cook Islands, Guernsey, Kiribati, Liechtenstein, Monaco, Niue, Saint Martin, Saint Pierre and Miquelon, Seychelles and Sint Maarten. They do not enter a simulated country run.

**Who gets the rents**, as shares of rented homes, not of money. It isn't in the data yet.
- USA, 2021: persons 38%, partnerships and limited companies 40%, real estate companies and trusts 4%, others 18% (Rental Housing Finance Survey, in report R47332 for Congress).
- Germany, 2022: persons and owners' communities 63.5% of 23.06 million homes (Bundestag, paper 21/8329, page 3). Its total of 14,461,925 homes has two digits swapped: its own list of states adds up to 14,640,925, which fits the 63.5%.
- Brazil and India: we found no source.

**What it can't say.** Reduced rents are not told apart in the censuses. Some of those are old: Uganda's and Zimbabwe's are from 2002, Morocco's from 2004, Nigeria's from 2006.
