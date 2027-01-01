# Taxes in the same part of the state as its income

29 December 2026. The [country records](../../model/countries/) contain `tax_revenue` and `tax_by_type`. The original calculations are in `scripts/data/state_taxes.mjs` and `scripts/data/undivided_taxes.mjs`.

## The fault
- **Where the figures come from.** The state's income, spending and balance come from the IMF World Economic Outlook. Taxes came from the OECD's Revenue Statistics.
- **Different parts of the state.** For about half of the countries the IMF counts only the central government. The OECD counted the whole state, with its social security funds.
- **Result.** In 9 countries the taxes came out larger than the state's whole income. The state's other income then started below zero.

## What was done
For the 192 countries in the IMF's World Revenue Longitudinal Database (WoRLD), per country:

1. **Which part of the state the IMF counts.** WoRLD is built from the same IMF fiscal reports as the World Economic Outlook and names the part for each country: the whole state (102 countries) or the central government (90).
2. **Taxes and social contributions for that same part.** These come from the OECD for the same sector (S13 or S1311), or else from WoRLD itself (55 countries).
   - Where WoRLD gives no social contributions, they are worked out from its revenue: revenue is taxes, social contributions, grants and other revenue.
   - In 7 countries none of that is published: Brunei, Cyprus, Micronesia, San Marino, Turkmenistan, the United Arab Emirates and Zimbabwe. Their social contributions are estimated as their taxes times the median ratio of social contributions to taxes in countries of the same coverage. The United Arab Emirates comes out at 22% of GDP in taxes, since the IMF counts 18% of GDP there as taxes; which taxes these are, this source does not say.
3. **The share of the state's income that is taxes.** The taxes are divided by the IMF's revenue for the same part and year.
   - That share is applied to the state's income used in the app (spending plus balance).
   - Taxes therefore stay within the state's income by construction, and in the same year.
   - The kinds of tax keep their shares.

## Old against new for the nine
All three columns are percent of GDP.

| Country | The IMF counts | State's income | Taxes before | Taxes now |
| --- | --- | --- | --- | --- |
| CRI | central government | 14.4 | 24.2 | 14.4 |
| GIN | central government | 12.5 | 18.3 | 11.0 |
| BOL | whole state | 16.8 | 23.6 | 16.2 |
| TUN | central government | 29.0 | 34.3 | 26.6 |
| MAR | central government | 27.5 | 31.5 | 20.9 |
| BRB | central government | 26.9 | 30.7 | 24.5 |
| GTM | central government | 12.6 | 14.3 | 12.1 |
| TGO | whole state | 16.6 | 17.4 | 15.2 |
| JAM | central government | 29.8 | 30.7 | 27.4 |

**All 192 countries.**
- 100 are within 10% of their earlier value; the median change is 9%.
- 54 of the 192 had no published taxes before and used a fill. Some now have their own figure, a lot lower than the fill: in the Gulf states and Iraq the state lives on oil, and taxes are 2-6% of GDP. Other fills were too low: Serbia, Belarus and Bosnia had the median 24.5%, and now have 38-41%.

## Kinds that a source gives only together (2026-12-31)
A second look found that some kinds of tax stood as a published 0, though the source only doesn't divide them. `scripts/data/undivided_taxes.mjs` mends it in 16 places. All taxes together stay as they were, but for Cyprus.

- **Botswana, Pakistan.** Their income taxes had been counted twice. **Nauru** also gives one sum. The sum is now divided as in similar countries (an estimate).
- **Ecuador.** The OECD has its taxes on pay and on profits only in money, and the percentages were empty. Now read from the money. Nearly half of its income taxes stay undivided, under other taxes. The [country checks and split calculations](unallocated_income.md) show how much depends on who paid that amount, in Ecuador and 61 other places.
- **Cyprus.** The IMF names no kinds, so it had no taxes on goods. Eurostat has all kinds and the social contributions. Taxes are 32.3% of GDP, before 30.6%.
- **Afghanistan, Andorra, Comoros, Haiti, Libya, Myanmar, Venezuela.** Income taxes were inside the other taxes. They are taken out by the World Bank's own figure for the country (three of them), Venezuela's last year at the OECD, or similar countries, then divided.
- **Micronesia, San Marino, the United Arab Emirates, Kuwait.** No kinds at all. The first two take the World Bank's proportions, the others those of their neighbours in the Gulf.

| Percent of GDP, before and now | On pay | On profits | On goods | Budget after 5 years |
| --- | --- | --- | --- | --- |
| Botswana | 0 → 3.0 | 0 → 4.2 | 4.0 → 6.1 | −6.15 → −6.17 |
| Pakistan | 0 → 2.4 | 0 → 4.0 | 6.1 → 8.7 | −5.39 → −5.41 |
| Ecuador | 4.7 → 4.9 | 0 → 2.7 | 10.4 → 10.4 | −2.89 → −2.89 |

The run loses 10% of office jobs in 2027. On pay includes social contributions, on goods includes customs.

## Checks
- Each tax total is compared with the other publisher for the same part of the state and year.
  - 67 agree within 10%.
  - 38 differ by more and are marked open, not explained case by case.
  - 87 have no second figure: the IMF publishes no social contributions, or only the IMF has taxes.
- The seven kinds add up to the total, and the total is between 0 and the state's income.

## What it can't say
- **Old proportions.** Afghanistan's are from 2017 and Myanmar's from 2019, before their governments fell. Venezuela's are from 2015.
- **Other zeros.** Where the IMF is the source, a 0 for taxes on property or for social contributions may also mean that nobody reported it. Its site doesn't let programs read it now, so we couldn't look.
- **Different parts in different countries.** Where the IMF counts only the central government, regional and local taxes and the social security funds are left out of both income and taxes. Countries are then compared on different parts of the state.
- **Years.** The share of taxes is from 2024 or earlier; it is applied to the income of the latest year.
- **Places without IMF revenue figures.** Territories and small places keep their earlier filled figures.
