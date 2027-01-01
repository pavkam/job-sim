# What the state pays on its debt

Three numbers for the interest on public debt: how much of a lasting change of the central bank's rate reaches the rate on new long government debt, how much that rate rises with debt, and how long the debt runs before it falls due. Made by `scripts/data/debt_costs.mjs` and `scripts/data/debt_maturity.mjs`. Every quote and table value is checked in the text of the paper by the script.

## The short rate and the long rate (`bond_rate_policy_pass`)
Davis and Derr (Dallas Fed WP 2614, 2026) estimate the 10-year rate of 19 OECD countries, 1988-2024, year by year, on the 3-month government rate (0.225, s.e. 0.017) and on its own value a year before (0.487, s.e. 0.024). A lasting point on the short rate therefore moves the 10-year rate by 0.225 / (1 - 0.487) = 0.44 in the long run, two standard errors 0.36 to 0.52 (delta method; the covariance of the two is not published, so it is left out). About half comes in the first year. Ardagna, Caselli and Lane (ECB WP 411, 2004; 16 OECD countries, 1960-2002) find 0.39 and 0.45 in their two samples. The range, 0.33 to 0.52, spans both studies. The short rate stands in for the central bank's rate.

For poorer countries no study we opened gives a number. Ito and Tran (RIETI 19-E-012) find the link weaker where capital flows in freely, so it may be lower there. The world row has the same values, confidence low.

## More debt, a higher rate (`bond_rate_per_debt`)
The same panel: 0.424 basis points (s.e. 0.090) per point of expected gross debt to GDP, 0.83 in the long run, two standard errors 0.47 to 1.19. By external position (Table 3), the effect runs from 0.73 for a net creditor borrowing from its own savers to 1.22 for a net debtor borrowing abroad. That is why Japan, the most indebted rich country but a net creditor, pays little: the paper names it. Studies of the United States alone find 2 to 4 basis points (Laubach; Gamber and Seliski; Neveu and Schafer; Plante et al.; Ehrlich et al. 5.6), as Davis and Derr report them. Those studies read debt expected five years ahead, and often the forward rate, not the 10-year rate the state pays. The high end, 0.03, is our judgement: wider than two standard errors so as to hold the US studies and the high-debt study below.

## At high debt (`bond_rate_per_debt_high`, `bond_rate_debt_threshold`)
Ardagna, Caselli and Lane find more debt raises the rate only above 65.4% of GDP (62.5% in their other sample), and steeply near the top of what they saw, 141%: 94 basis points for 26 points of debt, 0.036 a point. Their sample runs from 12% to 141% of GDP. The model does not read either number for now; they are kept as what another study finds. Beyond 141% nobody we read saw anything, and Japan sits far above it at low rates.

Without a currency of one's own (euro members, pegs, debt in dollars) no study we opened gives a number. The effect is probably larger there, but that is not measured here.

## How long the debt runs (`debt_maturity`)
IMF Fiscal Monitor, April 2026, Tables A23 and A24: the average term to maturity of government securities in 2026, weighted by amount, for 73 countries (36 advanced, 37 emerging and middle-income). Examples: US 5.8 years, Germany 7.1, Japan 8.6, UK 13.3, Brazil 5.4, India 12.3. Re-read against the October 2025 edition: 68 within 15%, 5 further apart, from debt issued or repaid in between. That is not an independent source. The OECD and the national debt offices refused our downloads. The world, 7.1 years, is the GDP-weighted mean of the 73, covering 95% of world GDP. Other countries get the median of the same region and income level, marked estimated.

What it can't say: only securities are counted, not loans. Low-income countries are not in the IMF tables. Their debt is mostly long concessional loans, so the median of richer neighbours probably makes it fall due too soon there. One year's average also hides how much falls due in each year.

**Held against what falls due within a year** (`scripts/data/debt_due.mjs`). The model renews one part in that many years each year: with 7.1 years, 14% of Germany's debt. The ECB publishes for 22 countries which part of all state debt really falls due within a year (end of 2025), and the World Bank's Quarterly Public Sector Debt lets us work it out from securities and loans for 22 (last quarter with all parts). Of these 44 looks, 18 are within a quarter of our years and 26 are not.

| Falls due within a year | By our years | ECB | World Bank |
| --- | --- | --- | --- |
| Portugal | 13% | 27% | |
| Austria | 8% | 15% | |
| Italy | 14% | 19% | 13% |
| Germany | 14% | 18% | 16% |
| Spain | 13% | 14% | |
| Sweden | 27% | 28% | 31% |
| Poland | 19% | 10% | |
| Czechia | 31% | 12% | |
| Brazil | 19% | | 26% |
| Peru | 8% | | 2% |

So a change of rates reaches Portugal's or Austria's budget faster in the first year than the model says, and Poland's or Czechia's more slowly. Two reasons are possible and we can't tell them apart: the IMF's years are of securities only, while states also owe loans and savings certificates, and an average doesn't say how the dates are spread. No number was changed for it. The part that falls due would be the better number for the first year where it is published. Of the countries whose years are our estimate, Rwanda, Honduras and Costa Rica have much less falling due than estimated (6%, 7% and 5% against 14%), Mauritius more (27% against 13%). Korea and Bangladesh are left out: the securities and loans they report are less than 60% of their public debt.

[Which public debt falls due in the first year?](debt_due.md) reconciles the 44 comparisons, identifies the eight missing checks and separates renewals of the starting balance from renewals of new loans.

## How much of the debt pays the rate of the day (`state_debt_floating`)
Made by `scripts/data/state_floating.mjs`. Four countries, each from its own debt office or central bank, 2026:

| | Share | What is counted as debt |
| --- | --- | --- |
| United States | 2.1% | all that the public holds. Bills aren't in it, they fall due within a year |
| Poland | 23.6% | the State Treasury, without 3.6 points of bonds tied to prices |
| Turkey | 29.3% | central government. Half of it is in foreign money or gold |
| Brazil | 58.5% | all parts of the state. Ours, worked out from the central bank's "one point for a year moves the debt by 0.49% of GDP" |

All others are empty, and that doesn't mean zero. The ECB has a table for the whole European Union, but it can't be compared: Italy reports 16.5% and seems to count bonds tied to prices, France reports 0.2% and has about 11% in such bonds. The debt offices of Italy, Cyprus and Mexico and the Treasury of Brazil don't let programs read their pages. A person could add them.
