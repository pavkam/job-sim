# Income tax and contributions outside the OECD

Script: `scripts/data/tax_laws.mjs`. State of 30 December 2026: Romania is done, six countries are begun and have no rows yet.

## Romania

Income tax, over average pay: nothing up to 0.125, then 6.5%, 10.55% from 0.406 and 6.5% again from 0.607. The worker pays 35%, the company 2.25%, both without a ceiling. The steps count pay before contributions: the law taxes 10% of what is left after 35%, which is 6.5% of pay. The rate falls again because the law takes the free amount away between the minimum wage and 2,000 lei above it.

**Checked:** the steps give Eurostat's tax and contributions at 50, 67, 80, 100, 125 and 167% of average pay, to within 0.2% of pay. Eurostat's average worker is defined as in the OECD's table.

**Left out:** the 300 lei free of tax at exactly the minimum wage, and higher contributions of companies for dangerous work.

## Begun: what was read and what is missing

| | Read in the source | Not read yet |
| --- | --- | --- |
| South Africa | Tax year March 2025 to February 2026 (tax office): 18% to 237,100 rand, 26% to 370,500, 31% to 512,800, 36% to 673,000, 39% to 857,900, 41% to 1,817,000, then 45%. Less 17,235 for everybody below 65. Unemployment insurance 1% each (treasury's tax guide) | The ceiling of that insurance in a tax source (17,712 a month stands in `benefit_laws.mjs`), the skills levy, a recent average pay: the newest at the ILO is of 2020 |
| Indonesia | 5% up to 60 million rupiah, 15% on the next step, 35% above 5 billion, 54 million free for a single person. Worker 2% and 1% for old age, company 3.7% and 2%, plus 0.3% and 0.24 to 1.74%. The 1% and 2% count pay up to 10,547,000 a month | The limits of the 15, 25 and 30% steps, health insurance, whether the law lets a worker deduct anything for costs |
| Brazil | Tax from May 2025, a month: free to 2,428.80 reais, 7.5% to 2,826.65, 15% to 3,751.05, 22.5% to 4,664.68, then 27.5%. A quarter of the free step may be deducted instead of contributions. Contributions of 2026: 7.5% to 1,621.00, 9% to 2,902.84, 12% to 4,354.27, 14% to 8,475.55 | Both for the same year: the tax table is of 2025, the contributions of 2026. The tax of 2026. What companies pay |
| India | Default rates for income of 2025-26 (memorandum to the budget): free to 400,000 rupees, then 5, 10, 15, 20 and 25% for each further 400,000, 30% above 2,400,000 | The rebate for low incomes and the standard deduction, which decide at average pay. Provident fund: every official page refused or was gone |
| Nigeria | From 2026 (an accounting firm on the act): free to 800,000 naira, 15% to 3 million, 18% to 12 million, 21% to 25 million, 23% to 50 million, then 25% | The act itself. Pension contributions and whether they lower the tax |
| China | 60,000 yuan a year stay free, rates from 3 to 45% (law). Companies pay 16% for pensions (State Council 2019) | The steps between 3 and 45%, what the worker pays, floor and ceiling of the contributions |

**Average pay.** Only Eurostat's countries have the OECD's average worker. For the others there is the ILO's pay of all employees, a lower figure. A row with it must say so.

**An easy next step.** Eurostat's table `earn_nt_net` may also have Bulgaria, Croatia, Cyprus and Malta, which the OECD's rows lack. Not looked at yet.
