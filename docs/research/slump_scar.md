# What a long slump leaves behind

Less investment means fewer machines, people out of work for years leave or lose skills, and output stays lower. What studies agree on, where they disagree, and what the model already counts.

## What studies find

- **Output stays lower, but studies disagree how much the slump caused.** Ball (2014, 23 OECD countries after 2008): "shortfalls of actual output from pre-recession trends have reduced potential output almost one-for-one"; "the average loss, weighted by economy size, is 8.4%". Blanchard, Cerutti and Summers (2015, 122 recessions): "about two-thirds, are followed by lower output relative to the pre-recession trend even after the economy has recovered", but "It is likely that, in many cases, the correlation … reflects reverse causality": growth that was already slowing causes both the recession and the weak years after. Even recessions caused on purpose to bring inflation down are followed by lower output nearly two-thirds of the time, so some of it is caused by the slump. `output_scar_share` 0.5 (0 to 1), confidence low.
- **The lasting loss goes through work and investment.** Furlanetto et al. (2021): "Recessions driven by permanent demand shocks lead to a permanent decline in employment and investment, while output per worker is largely unaffected", with hysteresis working through long-term unemployment and people leaving the workforce. `productivity_scar` 0 (0 to 0.3; the high is our judgement).
- **Fewer people at work years later.** Yagan (2019, US local areas): 1 point more unemployment in 2007-2009 left 0.39 points fewer working-age people at work in 2015 (0.30 to 0.59). It "typically involved a layoff". `employment_scar`.

## What the model counts, and what this adds

| Way | Where it is counted |
| --- | --- |
| Fewer machines | **New:** `m_capital_scar`. The stock wears out at `depreciation_rate` and grows with `investment`; output falls by (1 − `labour_share`) times the stock's shortfall. |
| People who leave for good | `early_retirement_<age>`, `disabled_after_job_loss_<age>` ([early exit](early_exit.md)), `exit_workforce` |
| Lost skills and pay | `lasting_pay_loss` (20% of pay, twice that when unemployment is above 8%) |
| Lower output per worker | Nothing (`productivity_scar` 0) |

`output_scar_share` and `employment_scar` are **for checking a run, not rules**. If the capital, exit and pay rules together leave much less than half of a slump's loss after six years, or employment recovers fully, the run is off from these studies. Adding them as rules would count the same people twice.

**Capital by country.** `capital_output_ratio` (net capital stock over GDP, both at 2021 prices) and `depreciation_rate`, Penn World Table 11.0, 2023, 180 countries: the US 3.2 years of GDP and 4.8% a year, Germany 4.1 and 3.6%, Japan 5.4 and 4.2%, India 3.8 and 5.7%.

## What the numbers can't say

- **Two sources for the capital stock differ.** Eurostat's national accounts give stocks 30% to 60% smaller than PWT for most of Europe (Germany within 12%). We keep PWT so that all countries are measured alike. Where the national accounts are right, a slump shrinks the stock by a larger part and the scar from capital is up to twice as large.
- PWT does not write off capital destroyed by war, so the ratio is too high in Ukraine, Venezuela and Yemen; for five other countries outside 0.5 to 10 we don't know why.
- Ball's and Blanchard's results are for rich countries. For poorer ones we found nothing we could open; the IMF's study page (Cerra, Fatás and Saxena) returns 403.
- The studies measure six to eight years. Nobody can say whether the loss is forever.
