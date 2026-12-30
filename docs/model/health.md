# Illness, crime and early deaths

## In plain words

Losing a job harms more than income. Studies that follow people for years after a mass layoff find that more of them fall too ill to work, more are charged with a crime, and more die earlier than similar people who kept their job. The model takes these rises from the studies and applies them to everyone laid off by the shock, whether they later found work again or not, as the studies do. These numbers are small beside the jobs lost, and they are shown soberly: they are a reminder of what job losses cost, not a forecast of who will die.

## Who is counted

Only layoffs count: jobs drawn as lost, jobs lost because sales fell, and jobs on short hours whose support ends. Of each layoff, `early_retirement` (3%) leave work for good at once. They are counted among those laid off, but nobody is taken from them below. Someone who only trades places in normal turnover adds nothing, because they would have left that job anyway. The model keeps, for each group, how many were laid off in each month, and from that:

- $A_g$: laid off in the last 12 months (`thisYear`),
- $B_g$: laid off 12 to 48 months ago (`nextYears`),
- $C_g$: laid off more than 12 months ago (`longAgo`).

The people who fall ill, die or turn to crime are taken from those still out of work or in informal work, although some of the people the studies counted had found another job. In one month, at most 20% of a group's people out of work fall ill and at most 20% die; what doesn't fit waits for the next month.

**Harm avoided isn't counted.** If new jobs take in people who were out of work before the shock, some of them may live longer or stay healthy. None of the studies we read measures the way back. So harm never goes below that of a country without a shock. See [the decision](../decisions/from-the-layoff.md).

## Too ill to work

$$
\text{ill}_{g,m} = \frac{n\,(r_I - 1)}{2}\Big(\frac{A_g}{12} + \frac{B_g}{36}\Big)
$$

- $n$: `illness_normal_entry`, the share of similar workers who go on disability benefit within four years anyway, 2.8%. $r_I$: `illness_after_job_loss`, 1.5 times as many among those laid off.
- So 1.4% of those laid off fall too ill to work within four years, half of them in the first year.
- `recovery_from_illness` of those too ill come back each month, and look for work like someone out of work for 12 months.
- Each costs the state `illness_cost` times the average public health spending per person (see [The state](state.md)).
- They get a disability benefit as far as it reaches in the country (`disability_coverage`: everyone in Germany and Brazil, 18 of 100 in India, 2 of 100 in Nigeria), whether they left with the job or fell ill later. The study counts people who go on this benefit, so where everyone has a right to it, all of them get it. The others live without income.

**Why.** A study of mass layoffs in Hungary finds 1.5 times as many going on disability benefit within four years, half of it in the first year (Bíró and Elek, 2020); one of Norway finds 24% more, one of the United States twice as many among workers who didn't finish school. How fast people recover is our judgement.

## Early deaths

$$
\text{died}_{g,m} = \frac{D}{12}\Big((r_D - 1)\,A_g + (r_L - 1)\,C_g\Big)
$$

- $D$: the country's deaths a year at working age, per person (`working_age_death_rate`).
- $r_D$: `mortality_after_job_loss`, 1.75 in the first year. $r_L$: `mortality_after_job_loss_long`, 1.12 after that.

**Why.** In the United States the death rate of displaced workers was 50% to 100% higher in the year after the layoff, and still 10% to 15% higher twenty years later (Sullivan and von Wachter, 2009). In Sweden men died 44% more often in the first four years (Eliason and Storrie, 2009), and in Hungary 1.7 times as often (Bíró and Elek, 2020). The long-run rise is disputed: the United States finds it, Sweden doesn't, so the low end of $r_L$ is 1, no rise at all.

## Crime

$$
\text{crime}_{g,m} = \frac{t\,k\,(r_C - 1)}{12}\cdot\min\Big(1,\ \frac{\max(E_g,\ S_g)}{P_g}\Big)
$$

- $t$: the country's thefts a year per person (`theft_rate`). $k$: `crime_involvement`, people charged per recorded theft. $r_C$: `crime_entry`, 1.2 times the chance of a charge after a layoff.
- $E_g$: laid off within `crime_entry_duration` (48 months). $S_g$: still out of work because of the shock, plus those in informal work for the part of their pay they lost. That part is what a lost job costs (`lasting_pay_loss`) together with what informal work pays less (`informal_pay_gap`, counted only where usual pay isn't informal already), and more while many crowd in. $P_g$: everyone out of work in the group, plus that part of informal work. After 48 months only those still out of work count: no study followed anyone that long, so that is ours.
- People on benefits or support turn to crime at `crime_benefit_offset` of that rate.
- They are away for `prison_stay_months` on average, then look for work like someone out for 12 months.

**Why.** All male workers in Brazil were 23% more likely to commit a crime after a mass layoff, unchanged after four years, where the data end; in Norway the rate of charges rose by 20%, mostly in the year of the layoff. In Brazil benefits held it back entirely while they were paid, in Denmark hardly at all, so our default is the middle, 0.5. The costs of crime are on [Inequality, resentment and unrest](society.md#costs-of-crime).

## Babies who die when incomes fall

In poor countries more babies die in their first year when the income of a country falls below its usual path. The model counts that only in the 59 countries of the study, and only while GDP is below the run without the shock:

$
D^{\text{inf}}_m = \Big(G\,\frac{\beta_G}{1000}\,s_G + B\,\frac{\beta_B}{1000}\,s_B\Big)\,\min(f,\ x_{m-1}), \qquad s = \min\Big(1,\ \frac{q}{q_0}\Big)
$

- $G$, $B$: girls and boys born in a year, from `birth_rate`, `population` and `sex_ratio_at_birth`.
- $\beta_G$: `infant_deaths_income_girls`, 0.55 more deaths per 1,000 girls born for each 1% that income per person is below its path (0.33 to 1.05). $\beta_B$: `infant_deaths_income_boys`, 0.21 for boys (0 to 0.53).
- $s$: today's infant mortality $q$ (`infant_mortality_girls`, `infant_mortality_boys`) over that of the study's surveys, $q_0$, 78.5 girls and 88.4 boys per 1,000 (`infant_deaths_sample_mortality_*`): where fewer babies die today, fewer die of a fall in income too. At the high end of `infant_deaths_plain_share` the study's numbers hold unchanged.
- $x_{m-1}$: how many per cent GDP was below the run without the shock last month. $f$: `infant_deaths_largest_fall`, 5.9%: the study saw no deeper falls, so the link is not carried further.
- Girls and boys are causes of their own. Elsewhere, and without a shock, nothing moves.

**Why.** Baird, Friedman and Schady (2011) followed 1.7 million births in 59 developing countries: a fall of 1% in GDP per head below its trend raised infant deaths by 0.24 to 0.40 per 1,000, much more for girls than for boys. Shown soberly: these are deaths of babies.

## Example

<!-- example:health -->
The United States, 10% of office jobs drawn as lost in 2027, spread evenly over the year, 80% of output kept, from the engine:

| | Month 12 | Month 60 |
| --- | --- | --- |
| Too ill to work | 30,018 | 27,641 |
| Away for crime | 798 | 1,404 |
| Died earlier than they would have, in all | 1,661 | 5,520 |
<!-- /example -->

## What it leaves out

- The studies come from rich countries, and from Brazil for crime. Where they apply less, the numbers are too high or too low; we don't know which.
- Illness that doesn't stop people working, and the harm to families and children.
- The United States has no published theft rate in our sources, so it has the median of rich countries in Europe, marked as estimated.
- Crimes are not counted one by one; only their costs move (see [Society](society.md)).

## In the code

- Who was laid off when: [`dismiss`](../../src/engine/model/labour.ts).
- Illness, deaths and crime each month: [`leaveOrWait`](../../src/engine/model/labour.ts).
- Babies who die when incomes fall: [`infantsAt`](../../src/engine/model/society.ts), counted each month in the society block.
