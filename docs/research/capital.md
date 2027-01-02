# Capital by kind of business: the facts

How many machines, buildings, roads and programs each kind of business works with. They are the opening stock for investment and capacity in [theory_first.md](theory_first.md). Written by scripts/data/labour_capital.mjs.

## What was found
- **Capital per value added** (capital_per_value_added, 28 kinds of business). All fixed assets net of wear, at what it would cost to replace them, less homes, over what the kind of business adds in a year. Europe: Eurostat nama_10_nfa_st over nama_10_a64, 29 countries. USA, Japan, Korea, Canada, Australia and the United Kingdom: OECD Table 9A over Table 6. The middle country needs 1.9 years of value added in factories, 1.0 in shops, 3.9 in transport, 5.9 in energy and water.
- **All of it against GDP** (business_capital_to_gdp). The middle of 35 countries is 1.8 years, from 1.0 (Poland) to 3.3 (Hungary).

## Choices
- **Homes are left out.** They are a stock of their own. Korea, Australia and Canada publish homes for the whole economy only. In Korea they are inside the industries, and property is larger than all homes, so all are taken out there. That part isn't proven. In Australia and Canada property holds none ([second look](checking_pay_shares.md#capital-88)).
- **Kinds that share a section share its ratio.** The figures are read for sections of the industry list, so all factories have one ratio, and so do shops and wholesale.

## How gaps were filled
The median of the measured countries for that kind, marked estimated. It is not scaled by the capital per GDP of the Penn World Table: that one holds homes, is in prices of 2021, and stands at anything from 1.2 to 6.2 times our measured figure.

## What the numbers can't say
- India, Brazil, China and all other countries outside Europe and the six above are filled from richer countries.
- Value added of property holds the rent that owners would pay themselves, so its ratio is low.
- No second publisher was found for capital by kind of business. For 87 figures the parts were [added up again](checking_pay_shares.md#capital-88). The total has two checks: the sections add up to it in Europe, and the Penn World Table, which measures something wider.
- Mining in Cyprus stands at 40 years of value added. The industry is tiny there, and the figure stays open.
