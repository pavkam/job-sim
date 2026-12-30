# What the law pays those who lose their job

Script: `scripts/data/benefit_laws.mjs`, then `scripts/data/economy_fill.mjs`. Read on 30 December 2026. Indicators: `benefit_replacement`, `benefit_months` (both read by the engine) and `benefit_steps` (new, not read yet).

## Why

The OECD's tax-benefit model covers 39 countries. The other 198 places had the middle value of others: 59% of the pay for 9 months. In about 57 of them anybody has a right to a benefit, so only there the guess matters. We now read the rules of 14 countries. In Egypt and Indonesia they change nothing in a run yet, because the ILO counts nobody there who gets a benefit. For Indonesia that is out of date: the ILO's figure is of 2022, and the first benefits were paid in 2023.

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

\* Ours, marked as estimated: a highest or fixed sum decides, and we set it against average pay.

**The highest sum matters more than the share.** Russia's law names 75%, but never more than 12,792 roubles a month, which was a fifth of average pay. In Argentina, Thailand and South Africa the limit decides too.

**The same person everywhere:** the one of the OECD's table. Single, average pay, insured for long. That table gives Spain 24 months, which its law pays only from 2,160 days of insurance on, so the OECD's person has been insured for about six years or more. After five years Viet Nam pays 5 months, not 12, Iran 12, not 36, and China 18, not 24. The young and those just hired get less than our figures say.

**Who may claim.** Oman and Indonesia pay their own citizens only. In Bahrain workers from abroad may claim while they live there legally.

## How sure

- **Test.** Read the same way, the laws of Spain and Germany give 24 and 12 months, as the OECD has them. We didn't test the shares.
- **Before and after tax.** The laws count pay before deductions, the OECD after them. So our shares are rather low beside the OECD's. The flat British benefit shows how much: 95.55 pounds a week are about 9% of the pay that the OECD takes as average, before tax. The OECD's figure after tax is 11%.
- **Two rows have a second source** that agrees: Viet Nam and Chile. The others were read in one place.
- **Weakest:** China (90% of the minimum wage is an aim, provinces may pay less), Russia (limit of 2023, pay of 2021), Argentina (prices rise so fast that the share depends on the month), Iran (text of 1990, and the minimum wage may lift the benefit).
- **Not the law itself:** Egypt (translation by a law firm), Thailand (public broadcaster), Russia (the paper of the parliament).
- Bahrain's law of 2006 says 6 months and at most 500 dinars. A law of 2019 made that 9 months and 1,000 dinars.

## What is missing

Ukraine, Mexico, Belarus, Malaysia, Colombia, Kazakhstan, Algeria, Tanzania, Venezuela, Tunisia, Uzbekistan and about 30 smaller places. They keep the middle value of similar countries, which now counts these 14 laws too and fell to 52 to 60% for 6 to 9 months.

The world's handbook of these rules, the ISSA's country profiles, bars programs like ours and allows short excerpts only. The American edition and the ILO's page on social protection refuse programs too. So each law has to be found on its own.
