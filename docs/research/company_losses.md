# How long a company may set an old loss against later profit

Script: `scripts/data/company_losses.mjs`. Read on 30 December 2026. Indicators: `company_loss_ends`, `company_loss_years`, `company_loss_share`. The engine doesn't read them yet. They are for the tax on profits after a slump.

## What was found

| | Years | Share of a year's profit |
| --- | --- | --- |
| United States, Italy, South Africa | no end | 80% |
| Germany, Spain | no end | 70% |
| United Kingdom, France, Netherlands | no end | 50% |
| Brazil | no end | 30% |
| Sweden | no end | all |
| South Korea | 15 | 80% |
| Japan | 10 | 50% |
| Romania | 5 | 70% |
| Poland, Turkey, China | 5 | all |
| Philippines | 3 | all |

**One rule per country.** It is the general one, for a company that is neither small nor among the largest. Japan and South Korea let small companies use their whole profit. Spain allows less from 20 million euros of sales (50%) and from 60 million (25%).

**A first part of the profit is free of the limit** in Germany, France, the Netherlands (1 million euros each), the United Kingdom (5 million pounds) and South Africa (1 million rand). Spain also always allows a loss of 1 million euros. So the share bites on large companies only.

## How sure

- **Read from silence.** The laws of Turkey, China and the Philippines name years and no share. Those of Germany, the United Kingdom and South Africa carry a loss on and name no last year. Poland limits the loss, not the profit. These records are ours and marked as estimated (`m_loss_law_silent`).
- **Second source.** The Tax Foundation's table writes years times share as one number. It has 12 of these countries and agrees for 10. Spain differs, because the table takes the largest companies. Poland differs, because the table counts the limit on the loss.
- **No second source:** Brazil, China, the Philippines, Romania, South Africa.
- **Older texts:** Italy 2011 (the table of 2026 agrees), China 2018, Brazil 2020.

## What is missing

Australia, Canada, India, Indonesia and Mexico: the official pages refuse programs or didn't answer. For Switzerland only a draft for a new law opened. Every other country hasn't been looked at.
