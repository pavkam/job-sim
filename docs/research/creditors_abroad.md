# Which lenders are abroad?

At the end of 2025, the calculated external share of non-financial company borrowing ranged from 8.7% to 57.3% among the 27 EU countries. The tables identify creditor residence. They do not identify the currency, who owns a bank or which loans will fail.

## How to reproduce it

Use the [quarterly financial accounts](https://ec.europa.eu/eurostat/cache/metadata/en/nasq_10_f_esms.htm) as read on 1 January 2027, in millions of euros. Take the [liabilities](https://ec.europa.eu/eurostat/api/dissemination/statistics/1.0/data/nasq_10_f_bs?lang=en&unit=MIO_EUR&time=2024-Q4&time=2025-Q4&na_item=F3&na_item=F4&sector=S11&finpos=LIAB) of resident non-financial corporations (S11) in debt securities (F3) and loans (F4). The denominator is both together, including borrowing between resident companies. For each instrument subtract the [claims of all residents](https://ec.europa.eu/eurostat/api/dissemination/statistics/1.0/data/nasq_10_f_cp?lang=en&unit=MIO_EUR&time=2024-Q4&time=2025-Q4&na_item=F3&na_item=F4&sector=S2&sector=S121_S122_S123&sector=S1&sector2=S11&finpos=ASS&stk_flow=STK) on S11. Both differences together give the external amount. The local financial column uses resident monetary institutions' loans only (S121_S122_S123). This group includes central banks and money market funds. Other domestic holdings include bonds held by these institutions.

| Country | Abroad 2024 (%) | Abroad 2025 (%) | Local monetary loans 2025 (%) | Other local 2025 (%) |
| --- | ---: | ---: | ---: | ---: |
| BEL | 35.0 | 33.0 | 20.8 | 46.1 |
| BGR | 29.5 | 28.4 | 45.6 | 26.1 |
| CZE * | 30.2 | 29.9 | 32.9 | 37.2 |
| DNK | 25.7 | 27.0 | 36.4 | 36.6 |
| DEU | 29.8 | 30.5 | 27.7 | 41.8 |
| EST | 26.2 | 24.6 | 32.7 | 42.7 |
| IRL * | 54.9 | 57.3 | 5.0 | 37.7 |
| GRC | 31.3 | 30.9 | 53.7 | 15.5 |
| ESP | 30.1 | 29.4 | 33.9 | 36.7 |
| FRA | 20.0 | 20.3 | 29.1 | 50.6 |
| HRV | 30.9 | 28.2 | 33.0 | 38.9 |
| ITA | 23.6 | 25.8 | 45.8 | 28.4 |
| CYP | 56.7 | 57.0 | 21.4 | 21.6 |
| LVA | 26.3 | 26.6 | 31.1 | 42.3 |
| LTU | 20.1 | 17.5 | 37.4 | 45.0 |
| LUX | 45.5 | 40.4 | 6.1 | 53.5 |
| HUN | 35.8 | 33.5 | 21.0 | 45.5 |
| MLT | 9.3 | 8.7 | 13.4 | 78.0 |
| NLD | 35.0 | 34.3 | 15.1 | 50.6 |
| AUT | 23.9 | 22.6 | 50.4 | 27.1 |
| POL | 38.1 | 36.4 | 32.8 | 30.8 |
| PRT | 27.4 | 28.0 | 32.5 | 39.5 |
| ROU | 43.6 | 45.6 | 38.7 | 15.7 |
| SVN | 29.4 | 29.1 | 39.9 | 31.0 |
| SVK * | 30.1 | 27.7 | 39.2 | 33.1 |
| FIN | 29.4 | 29.0 | 21.3 | 49.7 |
| SWE | 28.0 | 28.9 | 29.7 | 41.4 |

All 54 splits add up before rounding. The securities difference agrees with [direct rest-of-world holdings](https://ec.europa.eu/eurostat/api/dissemination/statistics/1.0/data/nasq_10_f_cp?lang=en&unit=MIO_EUR&time=2024-Q4&time=2025-Q4&na_item=F3&na_item=F4&sector=S11&finpos=LIAB&stk_flow=STK&sector2=S1&sector2=S11&sector2=S2&sector2=S121_S122_S123) exactly in 39 cases and within €1 million in the rest. The loan counterpart is absent on that side. The two tables come from the same accounts.

Compared each instrument with the [annual non-consolidated balance sheet](https://ec.europa.eu/eurostat/api/dissemination/statistics/1.0/data/nasa_10_f_bs?lang=en&freq=A&unit=MIO_EUR&time=2024&time=2025&na_item=F3&na_item=F4&sector=S11&finpos=LIAB&co_nco=NCO). In 49 country-years both match within €1 million. **Keep the starred vintages flagged.** Quarterly minus annual total debt in 2024 differs by €321.0 million in Czechia and €41,619.9 million in Ireland. In 2025 the differences are −€1,426.1 million, €1,786.6 million and −€12.4 million in Czechia, Ireland and Slovakia. The releases do not establish which vintage should take precedence.

## What breaks if the denominators are mixed

Romania's 2025 liabilities are €110,267.7 million, of which €50,297.5 million are held abroad and €42,651.1 million are local monetary loans. The [existing figures](who_owes.md) for bank loans and company debt are 11.06% and 11.93% of GDP in different years. Their ratio plus the new external share would allocate **138.3%** of losses. A cap would conceal the mismatch. Use a single balanced set, or keep external losses together with the other lenders as the [current rule](../model/lost-loans.md) allows.

Consolidation also matters. Excluding [loans and securities held by other resident companies](https://ec.europa.eu/eurostat/api/dissemination/statistics/1.0/data/nasq_10_f_cp?lang=en&unit=MIO_EUR&time=2024-Q4&time=2025-Q4&na_item=F3&na_item=F4&sector=S11&sector2=S11&finpos=ASS&stk_flow=STK) would raise France's external share from 20.3% to 34.6%. Keep the sector boundary with each result. Outside this comparison, cross-border bank claims alone cannot measure all foreign loans and bond holdings.
