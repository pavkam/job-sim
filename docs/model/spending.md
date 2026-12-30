# Spending and the loop to jobs

## In plain words

People who lose their job spend less: a lot less if they get nothing, less if benefits replace part of their pay, and much less once their savings run out. People who keep their job but earn less spend a little less too. And those who keep it with the same pay fear for it when unemployment rises, so they put more aside and buy less. If companies make as much as before with fewer people, what they save in pay becomes profit, and part of it reaches the owners, who spend some of it. Owners spend less of an extra dollar than workers do, so at first household spending falls. Later, as more of the profits reach the owners, it depends on how large that part is: where companies keep up their output, spending can end a little lower or a little higher than before.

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
P_m = P_{m-1} + \frac{\Delta\Pi_{m-1} - P_{m-1}}{T_\Pi}, \qquad \Delta C^{\text{owners}}_m = \big((1 - f)\,P_m + A_m\big)\cdot \frac{\omega}{1 - f_{\text{ref}}} \cdot \mu_D
$$

- $\Delta\Pi$: change in profits after tax, last month (`keptProfits`). $P$: the part that has reached them so far (`payoutMoved`).
- $T_\Pi$: `profit_payout_months`. $\omega$: `profit_payout_households` (0.20), the share of a change in companies' profits that reaches households as dividends within two years. The rest stays in the companies or goes to owners abroad and to funds.
- $f$: `profit_owned_abroad`, the share of this country's profits that belongs to owners abroad: 4% in the United States, 69% in Ireland. They don't spend it here. In financial centres such as Luxembourg it is counted as all of it.
- $f_{\text{ref}}$: `profit_abroad_reference`, the same share in the 12 countries of the European Union where $\omega$ was measured. $\omega$ counts only the dividends that households there received, so their owners abroad are already out of it. Taking off $f$ alone would count them twice.
- $A$: what owners here get from companies abroad, compared with the start. Only in a run of the whole world (see [The world](world.md)), otherwise 0.
- $\mu_D$: `mpc_dividends` (0.35), the share of a change in dividends that households spend.
- So about 7 cents of a dollar more profit are spent, 2 to 3 in Ireland and none in Luxembourg. When profits fall, owners abroad bear their part of the loss. The (i) of household spending shows three lines: what owners would spend if all lived here, what those abroad take from it, and what comes from companies abroad. Who gets profits in the measure of inequality still follows `profit_payout`.

**People in work who fear for their jobs.** Worry $w$ goes from 0 to 1 and starts at 0. It follows how fast unemployment rises and how far:

$$
w_m = \min\big(1, \max(0,\ \alpha\,(u_m - u_{m-12}) + \beta\,(u_m - u_0))\big)
$$

$$
s_m = \min\Big(\bar s,\ \frac{\sigma}{\alpha + \beta}\,w_m\Big), \qquad \Delta C^{\text{worry}}_m = -s_m \sum_g E_{g,m}\,(1 - t)
$$

- $u$: unemployment, a share. Before the first month it stood at $u_0$. $E_g$: what everyone at work in group $g$ earns now, also in informal work, on shorter hours or in jobs from the state.
- $\alpha$: `worry_per_unemployment_rise` (7.67), points of worry per point that unemployment rose within 12 months. $\beta$: `worry_per_unemployment_level` (0.70), per point of its level. Both were measured over 8,468 country months in 27 countries of the European Union ([worry.md](../research/worry.md)). The speed counts most, so worry rises first and fades about a year after unemployment stops rising.
- $\sigma$: `precautionary_saving` (0.20), points of their pay after tax that people in work save more in a year in which unemployment rises by one point. That year brings $\alpha + \beta$ = 8.37 points of worry, hence the division. $\bar s$: `precautionary_saving_ceiling` (5 points), the middle of how far saving rose in Greece, Spain, Ireland and Portugal after 2007.
- **What it falls on.** It is part of what each group buys less, so it takes the same road as all of a group's cuts: first cars, furniture, clothes and restaurants, last food and energy.
- **Example.** Unemployment rises by 10 points in a year: worry is 84%, and those in work save 2.0% of their pay. A year later, with unemployment as high as before, worry is at 7% and they save 0.2%.
- **By worry, not by unemployment itself: our choice.** The study ([Carroll, Slacalek and Sommer](https://www.nber.org/papers/w26131)) ties saving to how high people expect unemployment to be, and in Spain and Ireland people still saved more than before in 2016. But by the level, people here would save as much in the eighteenth year of high unemployment as in the first. On 2026-12-30 we ran the seven real crises of [Real crises](crises.md) three ways. The average miss, in points of old GDP, over spending and GDP and with output lost and kept:

| | Spending | GDP | Both |
| --- | --- | --- | --- |
| Nobody saves out of worry | 2.63 | 5.70 | 4.16 |
| By the level of unemployment people expect | 2.55 | 5.50 | 4.02 |
| By worry, as the model does | 2.58 | 5.62 | 4.10 |

  By the level the model misses a little less, by 0.08 points, but these few crises can't settle it, and nothing was fitted. By worry the model may let saving fade too fast.
- **What they have put aside** lowers what they save later, by about 0.9 points for each year of income after tax ([the authors' copy of 1 May 2019](https://www.econ2.jhu.edu/people/ccarroll/papers/cssUSSaving.pdf), PDF p. 32, Table 3, baseline). We tried it on 2026-12-30, with people saving twice as much out of worry as they do now: after 20 years it changes spending by at most 0.4 points if people save by the level, and by about 0.1 if they save by worry, so the model leaves it out.
- **They also get a little less done:** `worry_output`, 1% less at the highest worry. Nobody has measured a size, so this is our own guess, from 0 to 2%. It lowers what companies can make ([Companies](companies.md)), and is felt only where they can't make all that is asked for.

**Nothing is counted twice.** What moves the spending of people in work besides worry, and why it is another thing:

| Already there | What it holds |
| --- | --- |
| Lower pay | what they can no longer earn. The extra saving is taken from the pay that is left |
| Homes | what they feel poorer by when homes lose value. The study of saving holds wealth fixed |
| The central bank's rate | cheaper or dearer loans. The study holds credit fixed |
| The chosen answer | the payment to everyone |
| People out of work | their cuts are counted for them alone, and only people in work save out of worry |

**Homes.** Homes worth less make their owners spend less only if research finds a `housing_wealth_effect`. Until then this link is off.

All of it together is the change in what households want to buy:

$$
\Delta C = \Delta C^{\text{jobless}} + \Delta C^{\text{pay}} + \Delta C^{\text{worry}} + \Delta C^{\text{owners}} + \Delta C^{\text{homes}} + \Delta C^{\text{policy}} + \Delta C^{\text{rate}}
$$

What they really get can be less, if companies can't make it or unrest destroys some of it. Those two parts are added after output is known.

**Why.** $\delta_0$ = 0.22 and $\kappa$ = 0.27 come from Gruber (1994): in the United States food spending falls by about 7% at job loss on average, and over three times as much without unemployment insurance; each 10 points of pay replaced make the fall 2.7 points smaller. $\mu$ comes from studies of lottery winners in Norway (Fagereng, Holm and Natvik, 2021) and of Italian households (Jappelli and Pistaferri, 2014): people with little cash spend almost all of a change in income, those with a lot about half. Those studies sort people by cash at hand, not by income tenth: the step from 0.7 for the poorest tenths to 0.5 for the richest is our reading. That owners spend half of a change in dividends holds up: Swedish shareholders spend 40 to 60% of a change in dividends in every wealth group, the richest included, but only about 3% of a rise in share prices ([Di Maggio, Kermani and Majlesi 2020](https://doi.org/10.1111/jofi.12968)). How much of the profits reaches owners, $\omega$ = 0.5, is our own judgement, from 0.3 to 0.8. It decides the sign where companies keep up their output: if a tenth of all jobs go in one year in France and companies produce as much as before, household spending is 0.1% higher after ten years, 1.7% lower with a payout of 0.3 and 2.1% higher with 0.8. So read such a result as "about as before".

## The loop to jobs

Less spending reaches businesses through two tables of each country. Households buy a known share of what each kind of business sells (`sector_household_share`), and businesses buy from each other (`sector_inputs`). A drop in household spending is passed through what businesses buy from each other at home, so that it reaches the suppliers of the shops too. The part that is imported is taken out once, from the total. Each kind of business then has lower sales $S_s$, and next month it cuts jobs as explained in [Losing and finding work](work.md#jobs-that-end). The loop goes round again with the people who lost those jobs: they spend less, and so on, each time weaker, until it settles.

### What is cut first

When households spend less, they don't cut everything alike. Restaurants, hotels, clothes and cars lose more than food, energy or the doctor. The model keeps what households spend less by who cuts it: each of the 8 groups, owners, and what everyone shares alike (lower pay of people who moved to other work, home prices, the chosen answer, the central bank's rate). For each buyer it spreads a lost dollar over the kinds of business by what households buy there, times how strongly that kind follows total spending, $\varepsilon_s$:

$
d_{b,s} = h_s \, \varepsilon_s \cdot \frac{\sum_t h_t}{\sum_t h_t \, \varepsilon_t}
$

- $h_s$: the share of its sales that kind of business $s$ sells to households.
- $\varepsilon_s$: the percent by which household spending there changes per 1% of all household spending, one number for rich and one for poorer countries. It comes from fourteen European slumps, the United States in 2007 to 2009 and a comparison of 176 countries.
- The fraction scales each row back, so that what a buyer stops buying adds up to the same as before. GDP moves as much as without the rule; only which businesses lose the sales changes.

Each row is then passed on to the suppliers, and is scaled so that GDP moves by the part of a dollar that is made at home. Until spending by income band is read, every buyer's row is the same. From that on, a professional's lost dollar will leave other businesses than a shop worker's.

| Kind of business | Rich countries | Poorer countries |
| --- | --- | --- |
| Farming, forestry and fishing | `spending_elasticity_agri_rich` 0.97 | `spending_elasticity_agri_poorer` 0.89 |
| Mining and quarrying | `spending_elasticity_mining_rich` 1 | `spending_elasticity_mining_poorer` 1 |
| Food, drink and tobacco factories | `spending_elasticity_mfg_food_rich` 1.09 | `spending_elasticity_mfg_food_poorer` 0.93 |
| Clothing, wood, paper and furniture factories | `spending_elasticity_mfg_light_rich` 2.03 | `spending_elasticity_mfg_light_poorer` 1.07 |
| Chemicals, plastics and building materials | `spending_elasticity_mfg_process_rich` 1.42 | `spending_elasticity_mfg_process_poorer` 1.08 |
| Metal, machinery and repair | `spending_elasticity_mfg_metal_rich` 2.29 | `spending_elasticity_mfg_metal_poorer` 1.46 |
| Electronics, electrical equipment and vehicles | `spending_elasticity_mfg_elec_veh_rich` 3.27 | `spending_elasticity_mfg_elec_veh_poorer` 1.44 |
| Energy, water and waste | `spending_elasticity_utilities_rich` 0.45 | `spending_elasticity_utilities_poorer` 0.81 |
| Construction | `spending_elasticity_construction_rich` 1.7 | `spending_elasticity_construction_poorer` 1.44 |
| Wholesale | `spending_elasticity_wholesale_rich` 1.87 | `spending_elasticity_wholesale_poorer` 1.12 |
| Shops and car trade | `spending_elasticity_retail_rich` 1.87 | `spending_elasticity_retail_poorer` 1.12 |
| Road, rail, sea and air transport | `spending_elasticity_transport_rich` 0.91 | `spending_elasticity_transport_poorer` 1.08 |
| Warehousing, post and delivery | `spending_elasticity_logistics_rich` 1 | `spending_elasticity_logistics_poorer` 1 |
| Hotels and accommodation | `spending_elasticity_hotels_rich` 1.32 | `spending_elasticity_hotels_poorer` 1.36 |
| Restaurants, cafes and fast food | `spending_elasticity_food_service_rich` 1.47 | `spending_elasticity_food_service_poorer` 1.43 |
| Software, media and telecoms | `spending_elasticity_info_comms_rich` 0.78 | `spending_elasticity_info_comms_poorer` 0.11 |
| Banks and finance | `spending_elasticity_banking_rich` 0.22 | `spending_elasticity_banking_poorer` 0.77 |
| Insurance and pensions | `spending_elasticity_insurance_rich` 1.8 | `spending_elasticity_insurance_poorer` 1.56 |
| Property and real estate | `spending_elasticity_real_estate_rich` -0.23 | `spending_elasticity_real_estate_poorer` 0.47 |
| Legal and accounting firms | `spending_elasticity_legal_account_rich` 1 | `spending_elasticity_legal_account_poorer` 1 |
| Consulting, engineering, design and research | `spending_elasticity_prof_other_rich` 1 | `spending_elasticity_prof_other_poorer` 1 |
| Business support, cleaning and security services | `spending_elasticity_admin_support_rich` 1 | `spending_elasticity_admin_support_poorer` 1.23 |
| Government and defence | `spending_elasticity_public_admin_rich` 1 | `spending_elasticity_public_admin_poorer` 1 |
| Education | `spending_elasticity_education_rich` 0.74 | `spending_elasticity_education_poorer` 0.71 |
| Hospitals, doctors and clinics | `spending_elasticity_health_rich` 0.47 | `spending_elasticity_health_poorer` 0.38 |
| Care homes and social work | `spending_elasticity_social_care_rich` 0.45 | `spending_elasticity_social_care_poorer` 0.88 |
| Arts, sport and entertainment | `spending_elasticity_arts_sport_rich` 1.07 | `spending_elasticity_arts_sport_poorer` 1.27 |
| Repairs, personal and household services | `spending_elasticity_personal_household_rich` 1.71 | `spending_elasticity_personal_household_poorer` 1.37 |

A value of 1 is a kind of business that households hardly buy from directly. Its sales follow the businesses it supplies.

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
The United States, 10% of office jobs drawn as lost in 2027, spread evenly over the year, 80% of output kept. An office worker spends $49,550 a year at the start and earns $50,110 after tax.

- Laid off without benefits, they spend 22% less: $10,900 a year.
- With benefits that replace 38% of pay, the drop is $0.22 - 0.27 \times 0.38 = 0.117$: $5,817 a year.
- After benefits (6 months) and savings (2 months) run out, it is $50,110 × 0.6 = $30,060 a year, 61% of what they spent.

Household spending of the whole country, from the engine, in billions of dollars a year:

| Month | Out of work | Lower pay | Worry of those in work | Owners | Rest | All, change |
| --- | --- | --- | --- | --- | --- | --- |
| 12 | −27.4 | −29.2 | −17.1 | +2.4 | −3.0 | −72.5 |
| 24 | −32.4 | −61.7 | −0.1 | +8.2 | −0.5 | −75.1 |
| 60 | −27.4 | −67.3 | −0.8 | +15.4 | −2.4 | −59.6 |

In month 12 and in month 60 lower pay weighs most. Crowding lowers the pay of everyone who still works, and the owners' part grows as profits reach them. In all, households spend 0.3% less after five years, and companies have 200,381 fewer jobs because their sales fell.
<!-- /example -->

## What it leaves out

- The drops in spending come from studies of food. Other spending may fall more.
- **Less worry than before the shock.** When unemployment falls below its start, people might save less than they did. The model leaves that out, because the crises that we have measured say nothing about it.
- **Who saves out of worry.** One study finds such savings only at middle and higher incomes, but the European surveys see people put off large purchases just as often at every income. So everyone in work saves the same part of their pay.
- Couples aren't modelled, only the measured drop in spending, which includes a partner's pay. Who is hit twice is missing.
- Rent that owners are counted as paying themselves is cut like other spending, so real estate takes a part of the loss that shops should feel. The total doesn't depend on this, but jobs lost as a result of others are shown 5 to 9% too low.
- Cheaper goods. The model has no prices: what nobody buys is simply not made.
- People too ill to work spend like people on benefits, but the state doesn't pay them in the model. What they really get differs too much between countries.

## In the code

- Spending at the start and the tenth of each group: [`prepare`](../../src/engine/model/start.ts).
- Drops of people out of work: the end of [`leaveOrWait`](../../src/engine/model/labour.ts), with `dropWith`.
- Worry, and what people in work save because of it: [`beginWorry`](../../src/engine/model/worry.ts).
- Lower pay, owners, homes: [`beginDemand`](../../src/engine/model/demand.ts), with the owners' payout in [`beginSociety`](../../src/engine/model/society.ts).
- Sales by kind of business: [`prepareSectors`](../../src/engine/model/start.ts) and [`beginOutput`](../../src/engine/model/output.ts).
- What each buyer cuts first: [`buyersOf`](../../src/engine/model/start.ts), with the spending by buyer from [`beginDemand`](../../src/engine/model/demand.ts).
