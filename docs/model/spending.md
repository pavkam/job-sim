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
| Too ill to work, with a disability benefit | as on benefits, at the rate of that benefit. It reaches `disability_coverage` of them and pays `disability_pay_share` of the unemployment benefit | `onDisability` |
| Too ill to work, without one | as without income once savings are gone | `lasting` |
| Paid longer by the answer "Longer, higher benefits" | $c_g\,(\delta_0 - \kappa\,\theta_F)$, $\theta_F$: `policy_benefit_floor` | `onLonger` |
| Retired early, or in crime or prison | as with savings gone | |
| Died early | all of $c_g$ | |

- $\delta_0$: `consumption_drop_no_income`, the drop at job loss without any benefits.
- $\kappa$: `consumption_drop_per_replacement`, by how much each point of pay replaced softens it. The drop never goes below zero or above $\delta_0$.
- $\theta$: share of pay after tax that benefits replace. $\theta_S$: what support replaces of this person's pay.
- $y^{\text{net}}_g$: pay after tax. $\mu_g$: `mpc_by_band`, the share of a lost dollar that is no longer spent.

**Savings run out** after `savings_months` without income. For people with benefits the count starts when benefits end. People who stopped looking get neither benefits nor support, but their savings last as long.

**People who earn less** at work spend less by what they lost after tax × $\mu_h$ of the group they work in. Someone who found work in a group that pays less also spends less, by the average $\mu$ of the eight groups, and someone who found better paid work spends more by the same rule. Who fell back on informal work spends less by the same rule as people who earn less. They lose `lasting_pay_loss` of their old pay, and the gap of informal work, `informal_pay_gap`, where the usual pay isn't informal already. Crowding takes a part more (see [Pay](pay.md)).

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
- So about 8 cents of a dollar more profit are spent (7.5 in the United States), 2 to 3 in Ireland and none in Luxembourg. When profits fall, owners abroad bear their part of the loss. The (i) of household spending shows three lines: what owners would spend if all lived here, what those abroad take from it, and what comes from companies abroad. Who gets profits in the measure of inequality still follows `profit_payout`.

**People in work who fear for their jobs.** When unemployment rises, those who still have work save more of their pay:

$$
s_m = \min\big(\bar s,\ \max(0,\ \sigma_1\,(u_m - u_{m-12}) + \sigma_2\,(u_{m-12} - u_{m-60}))\big), \qquad \Delta C^{\text{worry}}_m = -s_m \sum_g E_{g,m}\,(1 - t)
$$

- $u$: unemployment, with those who fell back on informal work (below, $v$), a share. Before the first month it stood at $u_0$. $E_g$: what everyone at work in group $g$ earns now, also in informal work, on shorter hours or in jobs from the state.
- $\sigma_1$: `precautionary_saving_rise` (0.68), points of their pay after tax that they save more for each point that unemployment rose within the last 12 months. $\sigma_2$: `precautionary_saving_rise_later` (0.10), the same for each point that it rose one to five years ago. What rose earlier no longer counts.
- $\bar s$: `precautionary_saving_ceiling` (5 points), the middle of how far saving rose in Greece, Spain, Ireland and Portugal after 2007.
- **What it falls on.** It is part of what each group buys less, so it takes the same road as all of a group's cuts: first cars, furniture, clothes and restaurants, last food and energy.
- **Example.** Unemployment rises by 5 points in a year: those in work save 3.4% of their pay. A year later, with unemployment as high as before, they save 0.5%, and six years after it began to rise nothing more than before.
- **By the rise, not by the level.** Both numbers were measured within 31 European countries from 1996 to 2024, without 2020 and 2021 ([research](../research/spending.md#the-level-or-the-rise-of-unemployment)). Where unemployment rose, saving rose. Where it had long been high, people saved no more than usual. A slow rise therefore adds little saving, a sudden one much. An American study ([Carroll, Slacalek and Sommer](https://www.nber.org/papers/w26131)) ties saving to how high people expect unemployment to be, with 0.20 points per point (`precautionary_saving`). The model used that until 2026-12-30.
- **Rather too low.** The saving rate that was measured is that of all households. It also holds those who lost their job, and they save less, so people still in work probably save more than this.
- **Against real crises.** On 2026-12-30 we ran the seven crises of [Real crises](crises.md) three ways. Nothing was fitted. The average miss, in points of old GDP, with output lost and kept:

| | Spending | GDP | Both |
| --- | --- | --- | --- |
| Nobody saves more | 2.63 | 5.68 | 4.16 |
| 0.20 points, by the worry index below, as before | 2.58 | 5.61 | 4.09 |
| By the rise of unemployment, as the model does | 2.50 | 5.41 | 3.95 |

  It doesn't help everywhere: in Spain and the United States spending falls further below what really happened.
- **What they have put aside** lowers what they save later, by about 0.9 points for each year of income after tax ([the authors' copy of 1 May 2019](https://www.econ2.jhu.edu/people/ccarroll/papers/cssUSSaving.pdf), PDF p. 32, Table 3, baseline). In the stories that the app offers, people in the United States and Germany save at most 1.8% of household spending more in any year. Even if they did so in all 19 years, it would be about a third of a year's spending, and lower later saving by about 0.3 points. So the model leaves it out.

**Worry about jobs.** The app also shows how much more people fear unemployment. Worry $w$ goes from 0 to 1 and starts at 0. It follows how fast the number of people without the job they had rises, and how far:

$$
w_m = \min\big(1, \max(0,\ \alpha\,(v_m - v_{m-12}) + \beta\,(v_m - v_0))\big)
$$

- $v$: unemployment, and with it those who lost their job and live from informal work since, as a share of the workforce. They count as working, but whoever still has a job sees that theirs is gone. In the countries where worry was measured hardly anyone falls back on informal work, so there $v$ is the unemployment rate. The saving above follows $v$ too.
- $\alpha$: `worry_per_unemployment_rise` (7.67), points of worry per point that unemployment rose within 12 months. $\beta$: `worry_per_unemployment_level` (0.70), per point of its level. Both were measured over 8,468 country months in 27 countries of the European Union ([worry.md](../research/worry.md)). The speed counts most, so worry rises first and fades about a year after unemployment stops rising. In the example it is 42% after a year and 4% a year later.
- **People who worry get a little less done:** `worry_output`, 1% less at the highest worry. Nobody has measured a size, so this is our own guess, from 0 to 2%. It lowers what companies can make ([Companies](companies.md)), and is felt only where they can't make all that is asked for.

**Nothing is counted twice.** What moves the spending of people in work besides worry, and why it is another thing:

| Already there | What it holds |
| --- | --- |
| Lower pay | what they can no longer earn. The extra saving is taken from the pay that is left, and was measured with the growth of incomes held apart |
| Homes | what they feel poorer by when homes lose value. What all countries went through in the same year is taken out of the measured saving, a fall of home prices in one country alone isn't |
| The central bank's rate | cheaper or dearer loans. Here too, only what all countries shared in a year is taken out |
| The chosen answer | the payment to everyone |
| People out of work | their cuts are counted for them alone, and only people in work save out of worry |

**Homes.** Homes worth less would make their owners spend less: about 3 cents a year less for each dollar their home loses, after 12 months, in high-income countries (`wealth_effect_housing`, 0.024 to 0.072). The effect is measured per dollar of housing wealth, and how much housing wealth each country has isn't in the data yet. Until it is, this link is off: 0 in every country.

All of it together is the change in what households want to buy:

$$
\Delta C = \Delta C^{\text{jobless}} + \Delta C^{\text{pay}} + \Delta C^{\text{worry}} + \Delta C^{\text{owners}} + \Delta C^{\text{homes}} + \Delta C^{\text{policy}} + \Delta C^{\text{rate}}
$$

What they really get can be less, if companies can't make it or unrest destroys some of it. Those two parts are added after output is known.

**Why.** $\delta_0$ = 0.22 and $\kappa$ = 0.27 come from Gruber (1994): in the United States food spending falls by about 7% at job loss on average, and over three times as much without unemployment insurance; each 10 points of pay replaced make the fall 2.7 points smaller. $\mu$ comes from studies of lottery winners in Norway (Fagereng, Holm and Natvik, 2021) and of Italian households (Jappelli and Pistaferri, 2014): people with little cash spend almost all of a change in income, those with a lot about half. Those studies sort people by cash at hand, not by income tenth: the step from 0.7 for the poorest tenths to 0.5 for the richest is our reading. Swedish shareholders spend 40 to 60% of a change in dividends in every wealth group, the richest included, but only about 3% of a rise in share prices ([Di Maggio, Kermani and Majlesi 2020](https://doi.org/10.1111/jofi.12968)). The model takes less: `mpc_dividends` is 0.35, from 0.16 to 0.35. How much of a change in profits reaches households, $\omega$ = 0.20 (0.13 to 0.59), is our own calculation from the accounts of 12 countries of the European Union. Who gets profits in the measure of inequality still follows our own judgement, `profit_payout` (0.5, from 0.3 to 0.8). $\omega$ decides the sign where companies keep up their output, so read such a result as "about as before".

## The loop to jobs

Less spending reaches businesses through two tables of each country. Households buy a known share of what each kind of business sells (`sector_household_share`), and businesses buy from each other (`sector_inputs`). A drop in household spending is passed through what businesses buy from each other at home, so that it reaches the suppliers of the shops too. The part that is imported is taken out once, from the total. Each kind of business then has lower sales $S_s$, and next month it cuts jobs as explained in [Losing and finding work](work.md#jobs-that-end). The loop goes round again with the people who lost those jobs: they spend less, and so on, each time weaker, until it settles.

### What is cut first

When households spend less, they don't cut everything alike. Restaurants, hotels, clothes and cars lose more than food, energy or the doctor. The model keeps what households spend less by who cuts it: each of the 8 groups, owners, and what everyone shares alike (lower pay of people who moved to other work, home prices, the chosen answer, the central bank's rate). Each buyer cuts as households of its income do. A group buys as the tenth of incomes its pay belongs to, owners as the top tenth, and what everyone shares as all tenths together, by their income. A lost dollar of buyer $b$ falls on each kind of spending $k$ (food at home, cheap places to eat, restaurants with table service, travel, leisure, paid care, energy, home repairs, everyday goods, goods that can wait, everything else) by its share of the tenth's budget and by how strongly it moves with a household's own spending:

$$
c_{b,k} = \frac{w_{b,k}\,\varepsilon_{k,h(b)}}{\sum_j w_{b,j}\,\varepsilon_{j,h(b)}}, \qquad d_{b,s} = h_s\,\frac{\sum_k c_{b,k}\,m_{k,s}}{B_s}
$$

- $w_{b,k}$: the share of the tenth's spending on kind $k$ (`spending_share_by_band`; eating out split by `eating_out_cheap_share_by_band`), measured in 33 European countries and the US, elsewhere the median of the same income level, marked estimated.
- $\varepsilon_{k,h}$: per cent that the kind changes per 1% of the household's own spending, for the lower or the upper half of incomes $h(b)$ (`spending_cut_<kind>_<lower|upper>`, from the steps between fifths in 33 countries; the US 2023 and Greece 2010–15 as second readings). The upper half gives up restaurants (2.45) and travel (2.65) first, food at home least (0.38).

| Kind of spending | Lower half of incomes | Upper half of incomes |
| --- | --- | --- |
| Food at home | `spending_cut_food_home_lower` 0.66 (0.51 to 0.91) | `spending_cut_food_home_upper` 0.38 (0.21 to 0.52) |
| Cheap places to eat | `spending_cut_eat_out_cheap_lower` 1.55 (0.9 to 2.36) | `spending_cut_eat_out_cheap_upper` 1.6 (1.15 to 2.06) |
| Restaurants with table service | `spending_cut_eat_out_full_lower` 1.83 (1.07 to 2.79) | `spending_cut_eat_out_full_upper` 2.45 (1.77 to 3.16) |
| Travel and holidays | `spending_cut_travel_lower` 1.8 (1 to 3.04) | `spending_cut_travel_upper` 2.65 (1.8 to 3.16) |
| Leisure and culture | `spending_cut_leisure_lower` 1 (0.41 to 1.89) | `spending_cut_leisure_upper` 1.68 (1 to 2.68) |
| Paid care | `spending_cut_care_lower` 1.98 (1 to 2.36) | `spending_cut_care_upper` 2.42 (0.42 to 4.76) |
| Energy | `spending_cut_energy_lower` 0.23 (-0.16 to 0.58) | `spending_cut_energy_upper` 0.13 (-0.24 to 0.36) |
| Home repairs | `spending_cut_home_repair_lower` 1.61 (0.58 to 2.7) | `spending_cut_home_repair_upper` 1.35 (0.17 to 2.75) |
| Everyday goods | `spending_cut_goods_everyday_lower` 1.21 (0.82 to 1.48) | `spending_cut_goods_everyday_upper` 1.09 (0.8 to 1.35) |
| Goods that last (furniture, appliances, cars) | `spending_cut_goods_durable_lower` 2.52 (1.55 to 3.14) | `spending_cut_goods_durable_upper` 2.38 (1.56 to 3.24) |
| Everything else | `spending_cut_other_lower` 1.55 (1.21 to 2.07) | `spending_cut_other_upper` 1.18 (0.94 to 1.47) |

- **How sure the middle of each is** is another question than how much places differ: [How sure the 24 spending responses are](spending-uncertainty.md).
- **Rent is not among them.** The homes stay and people go on living in them, so less income makes homes cheaper and no landlord sells less. See [Rents](#rents).
- $m_{k,s}$: the share of kind $k$ that goes to kind of business $s$ (data/taxonomy/spending_kinds.csv). The input-output table says how much households buy from each kind of business at home, imports already out ($h_s$); the budgets only say how a buyer's dollar differs from the average household's there, $B_s = \sum_k \bar w_k m_{k,s}$.
- The $c_{b,k}$ add up to 1, so what a buyer stops buying adds up to the same as before. Each row is then passed on to the suppliers and scaled so that GDP moves by the part of a dollar that is made at home: GDP moves as much as without the rule; only which businesses lose the sales changes.

*Example*, the US, professionals lose 6% of their jobs a year for five years, sales in 2031 against the start, with every buyer alike before → by income now: paid care −2.0% → −7.9%, hotels −5.0% → −5.3%, health −2.2% → −4.6%, shops −7.0% → −4.5%, personal services −6.5% → −4.6%. Germany: hotels −5.1% → −8.4%, restaurants −6.0% → −7.3%. GDP in the US −4.43% → −4.79%, because businesses with more jobs per sale lose more.

*What it leaves out:* Savings and debts are still those of the group, not of each household.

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


### Rents

A country has about as many homes at the end of a run as at its start. When people have less, they can't pay the old rents, and a home that is let anew goes for less. When they have more, it goes for more. A new rent moves with the income of its fifth, in full at the default (`rent_new_contract_income`, 1, from 0.32 to 1.5).

Most tenants don't move, so their rent follows the rule of their lease. That is a fact of each country (`rent_running_rule`): it rises with prices, in steps agreed before, up to what is usual in the area, or it is set anew when the contract ends. In the United States most contracts end after a year, so the average rent is soon close to a new one. In Germany about one tenant in twelve moves in a year, and the rent of the others may rise to the local level but doesn't fall. In normal years they lag 7.5% behind new rents there. When prices rise by 0.75% a year instead of 2.3%, only 2.5%. So in a slump the average rent falls about 5 points less than a new one, also after 18 years, when four in five have moved.

What tenants pay at the start is in the national accounts (`actual_rent_share`): 3.7% of all household spending in the United States, 6.9% in Germany. Surveys of budgets say how it falls on the fifths of incomes (`actual_rent_share_by_income`). Homes let below the market, such as those of the city, keep their rent. What tenants save they can spend on something else (`mpc_by_band`). Their landlords have as much less, pay less tax on it and spend less (`mpc_dividends`). So the money changes hands, and no home and no job goes with it. The rule, its proofs and a small example are in [Equations](equations.md#rents).

**Is there a floor?** Nobody lets a home for less than it costs to run. Upkeep and property tax (`home_upkeep_share`, `home_tax_share` over `home_rent_yield`) take 23% of the rent in the United States, 18% in Germany and at most a third in the other countries with a figure, but for Poland, where the sources disagree. The lowest rent of a fifth in our futures is 64% of the rent today, so no average comes near the floor, and the model has none. Single cheap homes may, and would then stand empty. We don't know how many.

*What it leaves out:* who the landlords are. All of them count as persons who live in the country and spend what they get as they spend dividends. In the United States persons own 38% of the rented homes, partnerships and limited companies 40%. In Germany persons and owners' communities own 64%. These are shares of homes, not of rent, and none says how much goes abroad. For most countries, also for Brazil and India, we found no source. Owners who live in their own home pay nobody, so nothing changes for them. Homes that are built or not built because rents move are not counted either, nor does the price level know of rents yet.

### Cheap and dear places

Restaurants and shops have cheap places and dear ones, and a dollar at the dear ones pays more people: 1.52 times as many in restaurants, 1.61 in shops (`tier_jobs_ratio_food_service`, `tier_jobs_ratio_retail`; Jaimovich, Rebelo and Wong, Table 1). At the start the cheap places make 52% of restaurants' sales and 31% of shops' (`tier_basic_share_food_service`, `tier_basic_share_retail`). Two things move sales between them, while all sales of the kind move as above:

- **Who cuts.** A buyer's lost dollar at restaurants falls on cheap and dear places as its budget has them (`eating_out_cheap_share_by_band`, cut by `spending_cut_eat_out_cheap_*` and `spending_cut_eat_out_full_*`), against the average household. Shops have no such budget yet: there every buyer cuts both alike.
- **Trading down.** For each 1% that households spend less than at the start (and back for each 1% more), 0.553 points of restaurants' sales and 0.366 points of shops' move to the cheap places (`trading_down_food_service`, `trading_down_retail`; the same study, 2007 against 2012).

$$
B = b_0 + h^{B} + (\Delta S - h)\,b_0 + d\,u\,S, \qquad H = S - B, \qquad
S^{\text{jobs}} = \frac{B + r H}{b_0 + r(1 - b_0)}
$$

- $S = 1 + \Delta S$: all sales of the kind against the start; $h$ the part of $\Delta S$ that households' cuts make, $h^B$ the part of it at cheap places; $u$ per cent that households spend less than at the start; $d$ trading down per point; $r$ the ratio of people per dollar.
- **On the screen**: "Look closer", Business, two lines under restaurants and shops. Their (i) splits the change of $B$ and $H$ into what each group of buyers cuts, what moves between the two, and the rest (companies, the state, buyers abroad). The parts add up to it (`src/engine/model/tiers.test.ts`).
- Jobs there follow $S^{\text{jobs}}$ instead of $S$: the same sales keep fewer people when they move to cheap places. GDP still follows $S$.

*Example*, the US, professionals lose 6% of their jobs a year for five years, 2031: restaurants sell 7.0% less, the cheap ones 1.4% and those with table service 13.0%, and 4.2% fewer people work there (3.5% if both kinds lost alike). Germany: 8.3% less, cheap 2.0%, table service 15.1%, people 4.9% fewer (4.1%). GDP doesn't change; all jobs fall 0.1 point more.

*What it leaves out:* the study measured the US; we use its numbers everywhere. Prices don't differ by tier in the model, only people per dollar.

## Example

<!-- example:spending -->
The United States, 10% of office jobs drawn as lost in 2027, spread evenly over the year, 80% of output kept. An office worker spends $51,510 a year at the start and earns $50,110 after tax.

- Laid off without benefits, they spend 22% less: $11,330 a year.
- With benefits that replace 38% of pay, the drop is $0.22 - 0.27 \times 0.38 = 0.117$: $6,047 a year.
- After benefits (6 months) and savings (2 months) run out, it is $50,110 × 0.6 = $30,060 a year, 58% of what they spent.

Household spending of the whole country, from the engine, in billions of dollars a year:

| Month | Out of work | Lower pay | Worry of those in work | Owners | Central bank | Rest | All, change |
| --- | --- | --- | --- | --- | --- | --- | --- |
| 12 | −26.9 | −27.3 | −58.6 | +1.1 | +3.5 | −0.5 | −108.7 |
| 24 | −31.8 | −60.7 | −6.9 | +4.7 | +27.5 | +10.6 | −56.5 |
| 60 | −20.6 | −60.0 | −5.8 | +9.4 | +45.8 | +9.2 | −22.0 |

In month 12 worry weighs most, in month 60 lower pay. Crowding lowers the pay of everyone who still works, and the owners' part grows as profits reach them. In all, households spend 0.1% less after five years, and companies have 60,794 fewer jobs because their sales fell.
<!-- /example -->

## What it leaves out

- The drops in spending come from studies of food. Other spending may fall more.
- **Less worry than before the shock.** When unemployment falls below its start, people might save less than they did. The model leaves that out, because the crises that we have measured say nothing about it.
- **Who saves out of worry.** One study finds such savings only at middle and higher incomes, but the European surveys see people put off large purchases just as often at every income. So everyone in work saves the same part of their pay.
- Couples aren't modelled, only the measured drop in spending, which includes a partner's pay. Who is hit twice is missing.
- Goods that get cheaper than others. Prices move only as a whole ([Money](money.md)): when companies save pay, all prices fall a little and pay buys more. That one kind of goods gets cheaper and people buy more of it is left out: what nobody buys is simply not made.

## In the code

- Spending at the start and the tenth of each group: [`prepare`](../../src/engine/model/start.ts).
- Drops of people out of work: the end of [`leaveOrWait`](../../src/engine/model/labour.ts), with `dropWith`.
- Worry, and what people in work save because of it: [`beginWorry`](../../src/engine/model/worry.ts).
- Lower pay, owners, homes: [`beginDemand`](../../src/engine/model/demand.ts), with the owners' payout in [`beginSociety`](../../src/engine/model/society.ts).
- Sales by kind of business: [`prepareSectors`](../../src/engine/model/start.ts) and [`beginOutput`](../../src/engine/model/output.ts).
- What each buyer cuts first: [`buyersOf`](../../src/engine/model/start.ts), with the spending by buyer from [`beginDemand`](../../src/engine/model/demand.ts).
