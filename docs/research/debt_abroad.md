# What a country pays for owing abroad

`debt_abroad_premium`: how many points a year more investors ask on a country's 10-year state bonds when it owes 100% of its GDP more abroad than it owns there. Default 1.0, low 0.25, high 1.9.

## What was found
- **Brzoza-Brzezina and Kotlowski (2016)**, 41 rich and emerging countries, 1991 to 2014, the long rate less that of the United States. At equal inflation, swings of the currency, public debt and deficit, it is 1.03 points higher for each 100% of GDP owed abroad (Table 2), and 1.20 with more controls. With a threshold, the study puts it at 74% of GDP: 1.92 points beyond it, next to nothing before it (Table 4).
- **Davis and Derr (2026)**, 19 rich countries, 1988 to 2024, without Greece, Ireland, Spain and Italy after 2008. There the effect grows with public debt. From Table 1, column 2 we work out 0.26 points at public debt of 100% of GDP, about 0.1 at 70% and 0.55 at 150%. Below about 56% the direction turns round. One of the coefficients is printed with a single digit, so these are orders of size.
- **Groth and Zampolli (2010)**, 18 rich countries, 1985 to 2007: the same direction (Table 14), but they can't reject that both the rate and what is owned abroad only follow how volatile a country is. The unit of their size isn't clear, so we take none from it.

## What the numbers can't say
- The first two studies differ sevenfold in size. They agree on the direction only where public debt is above about 56% of GDP.
- A straight line asks too much of countries that owe little, and too little of those that owe very much.
- It is the rate of the state, with the risk of its currency in it. What companies and households pay may move less or more.
- `bond_rate_per_debt` counts what more public debt costs, also when it is owed abroad. Where both are used, a part is counted twice.

## Not opened
Lane and Milesi-Ferretti (2001) and the OECD's paper 1103 (2013) could not be read by a script. Blanchard, Giavazzi and Sa (2005) assume a strength and try three values, so it is no evidence.
