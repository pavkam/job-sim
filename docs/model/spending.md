# Spending and the loop to jobs

## In plain words

People who lose their job spend less: a lot less if they get nothing, less if benefits replace part of their pay, and much less once their savings run out. People who keep their job but earn less spend a little less too. If companies make as much as before with fewer people, what they save in pay becomes profit, and part of it reaches the owners, who spend some of it. Owners spend less of an extra dollar than workers do, so at first household spending falls. Later, as more of the profits reach the owners, it depends on how large that part is: where companies keep up their output, spending can end a little lower or a little higher than before.

Less spending means less sales for the businesses that sell to households, and for the businesses that supply them. They let people go, who spend less in turn. This loop is how a loss of jobs in one kind of work reaches all the others.

## What each person spends at the start

Each worker's pay after tax, less what people at that level of income save, is what rests on their pay. The sum is scaled down where it would be more than all household spending of the country:

$$
c_g = y_g\,(1 - t)\,(1 - \text{save}_g)\cdot \min\!\Big(1, \frac{C^0}{\sum_h J^0_h\, y_h (1 - t)(1 - \text{save}_h)}\Big)
$$

- $c_g$: yearly household spending that rests on one worker's pay in group $g$ (`spending`).
- $y_g$: labour income of one worker (see [Pay](pay.md)). $t$: tax on pay, income tax and social contributions over labour income, at most 60% (`taxOnPay`).
- $\text{save}_g$: `saving_rate_by_band` of the income tenth whose share is closest to the group's relative pay, kept between 0 and 0.9. A tenth that spends more than it earns (in the United States the lower four) counts as saving nothing. The same tenth gives the group's $\mu_g$ below.
- $C^0$: household spending of the country.

## Less spending, by reason

Each month the model adds up the drop in spending of everyone touched by the shock. For one person from group $g$, in dollars a year:

| Situation | Drop in spending | Code |
| --- | --- | --- |
| On unemployment benefits | $c_g\,(\delta_0 - \kappa\,\theta)$ | `dropWith(rate)` |
| On basic support | $c_g\,(\delta_0 - \kappa\,\theta_S)$ | `onSupportLost` |
| No income, still living on savings | $c_g\,\delta_0$ | `onSavings` |
| No income, savings gone | $\max\big(c_g\,\delta_0,\ \min(c_g,\ y^{\text{net}}_g\,\mu_g)\big)$ | `lasting` |
| On support, savings gone | the larger of the support drop and $\text{lasting}\cdot(1 - \theta_S)$ | |
| Too ill to work | as on benefits at today's rate, also when the answer "Longer, higher benefits" raises it for others | `dropBenefits` |
| Paid longer by the answer "Longer, higher benefits" | $c_g\,(\delta_0 - \kappa\,\theta_F)$, $\theta_F$: `policy_benefit_floor` | `onLonger` |
| Retired early, or in crime or prison | as with savings gone | |
| Died early | all of $c_g$ | |

- $\delta_0$: `consumption_drop_no_income`, the drop at job loss without any benefits.
- $\kappa$: `consumption_drop_per_replacement`, by how much each point of pay replaced softens it. The drop never goes below zero or above $\delta_0$.
- $\theta$: share of pay after tax that benefits replace. $\theta_S$: what support replaces of this person's pay.
- $y^{\text{net}}_g$: pay after tax. $\mu_g$: `mpc_by_band`, the share of a lost dollar that is no longer spent.

**Savings run out** after `savings_months` without income. For people with benefits the count starts when benefits end. People who stopped looking get neither benefits nor support, but their savings last as long.

**People who earn less** at work spend less by what they lost after tax × $\mu_h$ of the group they work in. Someone who found work in a group that pays less also spends less, by the average $\mu$ of the eight groups, and someone who found better paid work spends more by the same rule.

**Owners.** A change in profits after tax reaches the owners little by little:

$$
P_m = P_{m-1} + \frac{\Delta\Pi_{m-1} - P_{m-1}}{T_\Pi}, \qquad \Delta C^{\text{owners}}_m = P_m\cdot \omega \cdot \mu_{10}
$$

- $\Delta\Pi$: change in profits after tax, last month (`keptProfits`). $P$: the part that has reached them so far (`payoutMoved`).
- $T_\Pi$: `profit_payout_months`. $\omega$: `profit_payout`, the share of a change in profits that reaches households of owners.
- $\mu_{10}$: `mpc_by_band` of the richest tenth (0.5).

**Homes.** Homes worth less make their owners spend less only if research finds a `housing_wealth_effect`. Until then this link is off.

All of it together is the change in what households want to buy:

$$
\Delta C = \Delta C^{\text{jobless}} + \Delta C^{\text{pay}} + \Delta C^{\text{owners}} + \Delta C^{\text{homes}} + \Delta C^{\text{policy}}
$$

What they really get can be less, if companies can't make it or unrest destroys some of it. Those two parts are added after output is known.

**Why.** $\delta_0$ = 0.22 and $\kappa$ = 0.27 come from Gruber (1994): in the United States food spending falls by about 7% at job loss on average, and over three times as much without unemployment insurance; each 10 points of pay replaced make the fall 2.7 points smaller. $\mu$ comes from studies of lottery winners in Norway (Fagereng, Holm and Natvik, 2021) and of Italian households (Jappelli and Pistaferri, 2014): people with little cash spend almost all of a change in income, those with a lot about half. Those studies sort people by cash at hand, not by income tenth: the step from 0.7 for the poorest tenths to 0.5 for the richest is our reading. That owners spend half of a change in dividends holds up: Swedish shareholders spend 40 to 60% of a change in dividends in every wealth group, the richest included, but only about 3% of a rise in share prices ([Di Maggio, Kermani and Majlesi 2020](https://doi.org/10.1111/jofi.12968)). How much of the profits reaches owners, $\omega$ = 0.5, is our own judgement, from 0.3 to 0.8. It decides the sign where companies keep up their output: if a tenth of all jobs go in one year in France and companies produce as much as before, household spending is 0.1% higher after ten years, 1.7% lower with a payout of 0.3 and 2.1% higher with 0.8. So read such a result as "about as before".

## The loop to jobs

Less spending reaches businesses through two tables of each country. Households buy a known share of what each kind of business sells (`sector_household_share`), and businesses buy from each other (`sector_inputs`). A drop in household spending is passed through what businesses buy from each other at home, so that it reaches the suppliers of the shops too. The part that is imported is taken out once, from the total. Each kind of business then has lower sales $S_s$, and next month it cuts jobs as explained in [Losing and finding work](work.md#jobs-that-end). Those people spend less, and the loop goes round again, each time weaker, until it settles.

```mermaid
flowchart LR
  L[Jobs lost] --> P[Less income]
  P --> C[Less spending]
  C --> S[Less sales, also of suppliers]
  S --> K[More jobs lost, next month]
  K --> P
  L --> W[More people looking, lower pay]
  W --> P
  L --> R[If output is kept: higher profits]
  R --> O[Owners spend a part]
  O --> C
```

## Example

<!-- example:spending -->
The United States, 10% of office jobs drawn as lost in 2027, spread evenly over the year, 80% of output kept. An office worker spends $49,630 a year at the start and earns $50,190 after tax.

- Laid off without benefits, they spend 22% less: $10,920 a year.
- With benefits that replace 38% of pay, the drop is $0.22 - 0.27 \times 0.38 = 0.117$: $5,827 a year.
- After benefits (6 months) and savings (2 months) run out, it is $50,190 × 0.6 = $30,110 a year, 61% of what they spent.

Household spending of the whole country, from the engine, in billions of dollars a year:

| Month | Out of work | Lower pay | Owners | Rest | All, change |
| --- | --- | --- | --- | --- | --- |
| 12 | −27.6 | −29.2 | +10.0 | −1.4 | −48.2 |
| 24 | −33.3 | −62.6 | +30.6 | −0.4 | −65.8 |
| 60 | −27.8 | −69.0 | +52.8 | −1.3 | −45.2 |

In month 12 lower pay weighs more, in month 60 lower pay. Crowding lowers the pay of everyone who still works, and the owners' part grows as profits reach them. In all, households spend 0.2% less after five years, and companies have 193,298 fewer jobs because their sales fell.
<!-- /example -->

## What it leaves out

- The drops in spending come from studies of food. Other spending may fall more.
- Couples aren't modelled, only the measured drop in spending, which includes a partner's pay. Who is hit twice is missing.
- Rent that owners are counted as paying themselves is cut like other spending, so real estate takes a part of the loss that shops should feel. The total doesn't depend on this, but jobs lost as a result of others are shown 5 to 9% too low.
- Cheaper goods. The model has no prices: what nobody buys is simply not made.
- People too ill to work spend like people on benefits, but the state doesn't pay them in the model. What they really get differs too much between countries.

## In the code

- Spending at the start and the tenth of each group: [`prepare`](../../src/engine/model/start.ts).
- Drops of people out of work: the end of [`leaveOrWait`](../../src/engine/model/run.ts), with `dropWith`.
- Lower pay, owners, homes: [`beginDemand`](../../src/engine/model/demand.ts), with the owners' payout in [`beginSociety`](../../src/engine/model/society.ts).
- Sales by kind of business: [`prepareSectors`](../../src/engine/model/start.ts) and [`beginOutput`](../../src/engine/model/output.ts).
