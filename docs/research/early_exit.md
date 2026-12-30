# Leaving work for good after a layoff

How many older people who lose work leave for good, by country where the data allow it, and what the state pays them.

## What was found

**Retiring after a layoff depends almost only on age.** The US Current Population Survey asks people who lost a job in the last three years what they do now (Displaced Worker Supplements of January 2020, 2022, 2024 and 2026; 10,300 people; `scripts/data/retire_after_job_loss.mjs`). By their age at the layoff:

| Age at the layoff | Retired now | Too ill or disabled to work | People asked |
| --- | --- | --- | --- |
| under 45 | 0.05% | 1.2% | 4,194 |
| 45 to 54 | 0.8% | 3.3% | 1,402 |
| 55 to 59 | 6.5% | 3.1% | 671 |
| 60 to 64 | 21.9% | 3.1% | 526 |
| 65 or older | 40.1% | 1.5% | 383 |

Of all ages together 3.8% are retired and 1.9% disabled. The model today has 3% retiring for everyone (`early_retirement`, our guess).

**Pathways make a difference that age alone does not show.** Chan and Stevens (1999, US men in the Health and Retirement Study): "For a worker starting post-displacement employment at age 55, there is a 42 percent chance of having left employment three years on, compared to just 21 percent for the non-displaced group." Tatsiramos (2010, the European Community Household Panel): where "institutional provisions for older unemployed … offer a pathway to early retirement such as, Germany and Spain, older displaced workers exhibit lower reemployment and higher retirement rates", while "displaced workers in Italy and the U.K. are less likely to retire compared to the non-displaced". Huttunen, Møen and Salvanes (Norway, men up to 55, so before any pension) find that a layoff raises the chance of leaving the workforce by about 5 points, all of it on health grounds, mostly disability pensions.

**By country.** We weight the US shares by age with each country's employment by age (ILOSTAT EMP_TEMP_SEX_AGE_NB_A, 182 countries): `early_exit_retire_share` and `early_exit_disabled_share`, marked `estimated` (method `m_early_exit_age_mix`). Japan gets 8.3% who retire, Germany and the US 5.1%, France 3.5%, Nigeria 3.2%. Against the survey's own 3.8% for the US the weighted 5.2% is higher, because those laid off are younger than all workers.

**What the state pays.** Who gets paid: `pension_coverage`, the share of people above the pension age who get an old-age pension, and `disability_coverage`, the share of people with severe disabilities who get a disability benefit (ILO, SDG 1.3.1; 301 and 280 countries and territories, the country's own report before the ILO's model). How much: `pension_replacement`, the OECD's gross pension of a man on the average wage after a full career, as a share of his pay (50 countries, 2024): Germany 42%, the US 40%, Japan 37%, France 57%.

## One route for each person

On losing a job, a person goes one way only:

1. **Retires** (`early_retirement_<age>`): leaves for good. If the country pays pensions (`pension_coverage`), they get `pension_replacement` of their pay from the pension budget, not unemployment benefits. **This replaces `early_retirement` (3% for everyone).** `cohort_early_retirement` (the kind of work) still multiplies it.
2. **Too ill to work** (`disabled_after_job_loss_<age>`): the same people as `illness_after_job_loss` (entry to disability benefits 1.5 times as often within four years) and the same as "too ill to work" today. It is a check by age on that rule, **not a second flow**: count a person once, in the illness stock, paid at `disability_coverage`.
3. **Stops looking** (`exit_workforce`, `return_to_workforce`): this flow is for people who may come back. Nobody counted in 1 or 2 is in it. Eurostat's flow from unemployment to inactivity includes the retired and the ill, so taking routes 1 and 2 out of it leaves it slightly too high. We have no number for how much.
4. Everyone else looks for work.

## What the numbers can't say

- The routes are those of the United States, where early pensions start at 62 and disability benefits are hard to get. Where the state opens early pensions to older people out of work (Germany and Spain in Tatsiramos' years, much less after later reforms), more retire; we found no number to scale this by country.
- The survey counts those retired at the survey, including some who would have retired anyway. It is the share who leave, not the extra caused by the layoff.
- `pension_replacement` is the rule for a full career at the normal age. Someone who leaves at 58 gets less, and in many poorer countries only a few get a pension at all (`pension_coverage`).
- We found no data for the size of disability benefits by country; the model can use `benefit_replacement` until there is one, marked as our guess.

## Only until the usual pension age
Leaving work early lasts only until the usual pension age. We take that age from OECD Pensions at a Glance (DF_DPS, CRPLF22: the current age at which someone who began work at 22 gets a full pension, men and women averaged) for its 52 countries. Elsewhere we take the median of the OECD countries of the same World Bank income level, marked estimated; in many poorer countries the true age is lower. By the same age weights as the shares who leave, we take the mean years from the layoff to that age (`early_exit_retire_years`, `early_exit_disabled_years`). Those who retire are mostly over 60, so this is 1 to 4 years; those who leave as disabled are younger, so 13 to 22 years. Each year 1 in that many reach the pension age, and the pension or disability benefit stops being an extra cost.

The number of people is held fixed. So, as in the run without the layoffs, a younger person enters the workforce in place of each one who reaches the pension age. The job is gone, so that person looks for work. That is why unemployment rises a little while GDP barely moves. The pensioners themselves don't look for work.

No data we have gives the reduced rate of an early pension, so the full rate is kept, which is rather too much. The OECD rate is of pay before tax, applied to pay after tax.
