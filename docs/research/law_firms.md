# Law and accounting firms got too little of what is added

2026-12-31. National accounts publish law and accounting (ISIC 69) together with head offices and consulting (70). They are two kinds of business here, `legal_account` and `prof_other`, so the sum has to be split.

**What was wrong.** We split it by all people of our two kinds of business. But `prof_other` also holds engineers, architects, researchers, advertising and vets (71 to 75), whose value added isn’t in that sum. In Germany law and accounting got 29% of the sum. In Finland a lawyer or accountant seemed to add a quarter of what the average worker does.

**Now** Eurostat’s business statistics (`sbs_ovw_act`) share the sum. They have the value added of 69 and of 70. Each published sum stays as it was. This changes 30 countries, 27 of them by these statistics. For Georgia, Turkey and the United Kingdom, which aren’t in them, the people at work in 69 and 70 share it, from their labour surveys.

Made by `scripts/data/economy_law_firms.mjs`. `economy_sectors.mjs` has the same rule, but hasn’t run with it yet: its downloads are no longer at hand.

| Law and accounting, of GDP | Before | Now | In the business statistics | A worker adds, average worker = 1, before and now |
| --- | --- | --- | --- | --- |
| Germany | 0.89% | 1.79% | 1.35% | 0.56 and 1.12 |
| France | 0.76% | 2.01% | 1.34% | 0.52 and 1.37 |
| Italy | 1.22% | 1.89% | 1.30% | 0.47 and 0.74 |
| Spain | 0.70% | 1.27% | 1.18% | 0.41 and 0.74 |
| Finland | 0.33% | 0.98% | 0.82% | 0.26 and 0.78 |
| Denmark | 0.48% | 1.13% | 1.14% | 0.36 and 0.86 |
| Romania | 1.10% | 0.63% | 0.23% | 0.71 and 0.41 |

## What to know
- **The third column is a check.** The split comes from these statistics, the size of the sum does not. The two are now within a quarter of each other in 16 of 27 countries. Before, 7 were.
- **In eleven they aren’t,** most of all Romania and Belgium. There the national accounts have far more for law, accounting, head offices and consulting together than the statistics of businesses. We did not find out why, and these checks stand as open.
- **Head offices** can make the second part large in countries where many companies have theirs, such as Belgium and the Netherlands.
- **Countries that publish only a wider sum,** such as all professional services, share it by people times what one of them adds elsewhere. For law and accounting that was 0.49 of the average worker, the middle of six countries. With 27 of those above it is 0.71, and for the other professional services 1.09 instead of 1.34. This reaches 146 countries. Where workers are counted, law and accounting mostly get about half as much again. In Japan they get three tenths of what they had, because nobody was counted there before. Made by `scripts/data/economy_law_elsewhere.mjs` and `labour_japan.mjs`.
- **One sum for all professional services.** Argentina, Australia, Brazil, Cameroon, Cape Verde, Chile, Colombia, India, New Zealand, Russia, Saudi Arabia, Senegal and South Africa publish 69 to 75 as one. There both kinds of business lie in the sum, so sharing it by people isn’t wrong, only rough: a lawyer counts as much as an engineer.

## Second check
Somebody else read the published sums, the business statistics and the people at work anew and worked out both kinds of business for all 30 countries, with a script of its own (`scripts/data/check_sectors.mjs`). 58 of 60 numbers agree within 0.1%. The two of North Macedonia are 5.7% higher than with today's GDP, which was revised upwards. The value added by industry was not, so ours holds two of the same edition against each other.
- **Turkey** shares a sum of 2023 by the people of 2025. With those of 2023 law and accounting would get 0.61% of GDP, not 0.66%.
