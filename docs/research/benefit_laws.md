# What the law pays those who lose their job

This table is the **30 December 2026 edition** from `scripts/data/benefit_laws.mjs`. See [the January update](checking_benefits.md#january-2027-update) for current figures and replay instructions. The simulation now reads `benefit_steps` for complete national schedules identified by `benefit_paid_months`. Other countries use `benefit_replacement` and `benefit_months`.

The [1 January 2027 comparison](checking_benefits.md) identifies later changes in Oman, Russia and Thailand. The table below describes the edition used for the calculation. The OECD duration column counts months at or above 90% of the second month's rate. Payment can continue at a lower rate.

## Why

The OECD's tax-benefit model covers 39 countries. The other 198 places had the middle value of others: 59% of the pay for 9 months. In about 57 of them anybody has a right to a benefit, so only there the guess matters. We now read the rules of 27 countries. In Egypt and Indonesia they change nothing in a run yet, because the ILO counts nobody there who gets a benefit. For Indonesia that is out of date: the ILO's figure is of 2022, and the first benefits were paid in 2023.

## What was found

| | Share of pay in month 2 | Months by the OECD's rule | All steps |
| --- | --- | --- | --- |
| Viet Nam | 60% | 12 | the same throughout |
| Indonesia | 60% | 6 | the same throughout |
| Oman | 60% | 6 | the same throughout |
| Bahrain | 60% | 9 | the same throughout |
| Iran | 55% | 36 | the same throughout |
| Philippines | 50% | 2 | the same throughout |
| Egypt | 63% | 2 | 74, 63, 53, 45, 45, 45 and 20% |
| Chile | 60% | 2 | 70, 60, 45, 40 and 35% |
| Brazil* | 70% | 5 | the same throughout |
| Thailand* | 54% | 6 | the same throughout |
| Argentina* | 46% | 4 | 46% for 4 months, 39% for 4, 32% for 4 |
| South Africa* | 44% | 8 | 44% for 238 days, then 20% to a year |
| China* | 32% | 24 | the same throughout |
| Russia* | 22% | 3 | 22% for 3 months, 9% for 3 |
| Azerbaijan | 100% | 2 | 100, 80 and 70%, two months each |
| Algeria* | 69% | 9 | 69, 55, 42 and 35%, nine months each |
| Cabo Verde | 65% | 4 | the same throughout |
| Laos | 60% | 12 | the same throughout |
| North Macedonia | 50% | 10* | the same throughout |
| Moldova | 50% | 9 | the same throughout |
| Uzbekistan | 50% | 3 | 75, 50 and 50% |
| Bosnia and Herzegovina | 40% | 12 | the same throughout |
| Ukraine* | 44% | 3 | the same throughout, under martial law |
| Tunisia* | 44% | 12 | the same throughout |
| Colombia* | 30% | 2 | 40, 30, 20 and 10% |
| Serbia* | 29% | 9 | the same throughout |
| Albania* | 21% | 12 | the same throughout |

\* Ours, marked as estimated: a highest or fixed sum decides, and we set it against average pay.

**The highest sum matters more than the share.** Russia's law names 75%, but never more than 12,792 roubles a month, which was a fifth of average pay. In Ukraine the law names 70%, but never more than the minimum wage. In Argentina, Thailand, South Africa and Tunisia the limit decides too. Albania and Bosnia pay everybody the same sum.

**The same person everywhere:** the one of the OECD's table. Single, average pay, insured for long. How long shows in Croatia: in that table the benefit ends after month 14, and the Croatian law pays 420 days to those with more than 20 and up to 25 years of work. After five years Viet Nam pays 5 months, not 12, Iran 12, not 36, China 18, not 24, Algeria 12, not 36, and Serbia and Bosnia about 3, not 9 and 12. The young and those just hired get less than our figures say.

**Who may claim.** Oman, Indonesia and Algeria pay their own citizens only. In Bahrain workers from abroad may claim while they live there legally.

### Contribution histories checked on 2 January 2027

- [Viet Nam, articles 38–39](https://congbao.chinhphu.vn/tai-ve-van-ban-so-74-2025-qh15-45562-57700?format=pdf#page=20). The 2025 law applies from 1 January 2026. A qualifying worker ordinarily needs 12 months in 24, or in 36 for a contract of one to under twelve months. The rate is 60% of the last six contribution months, subject to five times the regional minimum. We tested the cap with 2024 earnings. Contributions for 12–36 months earn three months, then one per additional full year. After twelve years payment stops at month 13.
- [Iran, ISSA profile, page 16](https://www.issa.int/sites/default/files/documents/2025-10/Iran%20%28Islamic%20Republic%20of%29_0.pdf#page=16). The 1990 case uses 55% of average covered daily earnings in the previous 90 days. The unskilled minimum wage can raise the amount. Reference earnings are capped at seven times the minimum and the payment at 80% of reference pay. A single worker under 55 needs at least 241 insured months for the 36-month maximum. Payment falls to zero in month 37. Dependants can raise the amount and maximum duration, and payment can extend to retirement at 55 or older.

## How sure

- **Test.** Read the same way, the laws of Spain, Germany and Croatia end after 24, 12 and 14 months, as the OECD has them. We didn't test the shares.
- **Before and after tax.** The laws count pay before deductions, the OECD after them. So our shares are rather low beside the OECD's. The flat British benefit shows how much: 95.55 pounds a week are about 9% of the pay that the OECD takes as average, before tax. The OECD's figure after tax is 11%.
- **Three rows have a second source** that agrees: Viet Nam, Chile and Ukraine. The others were read in one place.
- **Weakest:** China (90% of the minimum wage is an aim, provinces may pay less), Russia (limit of 2023, pay of 2021), Argentina (prices rise so fast that the share depends on the month), Iran (text of 1990, and the minimum wage may lift the benefit), Albania (table last changed in 2019), Tunisia (pay and minimum wage of 2019), Laos (text of 2013), Algeria (average pay is itself an estimate), North Macedonia (the table gives only some lengths, 10 months are ours).
- **Not the law itself:** Egypt (translation by a law firm), Thailand (public broadcaster), Russia (the paper of the parliament), Uzbekistan (a business newspaper), Algeria, Tunisia and Cabo Verde (the French office for social security abroad), Serbia, Moldova, Bosnia, North Macedonia, Albania and Azerbaijan (tables of the Council of Europe, filled in by the governments).
- Bahrain's law of 2006 says 6 months and at most 500 dinars. A law of 2019 made that 9 months and 1,000 dinars.

## What is missing

Mexico, Belarus, Malaysia, Kazakhstan, Tanzania, Venezuela and about 20 smaller places. They keep the middle value of similar countries, which now counts these 27 laws too and is mostly 50 to 60% for 7.5 to 9 months.

The world's handbook of these rules, the ISSA's country profiles, bars programs like ours and allows short excerpts only. The American edition and the ILO's page on social protection refuse programs too. So each law has to be found on its own.
