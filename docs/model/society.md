# Inequality, resentment and unrest

## In plain words

When people lose their job or earn less, the gap between rich and poor usually widens. The model measures how its own incomes spread out, and moves the published inequality of the country by as much. Resentment is an index of our own: it starts at the share of people who don't trust their government and grows with people without work, with inequality and with lost pay. The chance of serious unrest within a year grows with people without work and inequality. Unrest damages business, so it costs GDP.

Crime as a whole also follows the share without work. The model doesn't count crimes. It moves today's costs of each country: those of companies and insurers with theft, those of police and prisons with theft and violence. Who turns to crime after a layoff is on [Illness, crime and early deaths](health.md).

## Inequality

The model sorts 21 kinds of people by their income after tax: workers in each of the eight groups, people on benefits from each group, those on benefits from before the shock, on basic support, without income, owners, and people in jobs from the state. Owners are `owners_share` of the workforce and share what profits pay out. Where more of the companies belong to owners abroad (`profit_owned_abroad`) than in the countries where dividends were measured, fewer owners live here, each as rich, and they get as much less of the profits. In a run of the whole world, owners also get what companies abroad send them: a profit that leaves one country arrives in the others, by how much their owners receive from abroad today (`profit_received_abroad`). It computes the Gini coefficient of these incomes three times, so that the change splits into parts:

$$
\Delta G = s\,\big(G_{\text{people}} - G_0\big) + s\,\big(G_{\text{pay}} - G_{\text{people}}\big) + \omega_G\,\big(G_{\text{owners}} - G_{\text{pay}}\big) + \Delta G_{\text{policy}}
$$

- $G_0$: the model's own Gini at the start. $G_{\text{people}}$: with today's people in each kind, at starting pay. $G_{\text{pay}}$: also with today's pay. $G_{\text{owners}}$: also with today's payout to owners.
- $s$: `household_sharing`. The model knows single workers, the published figure is about households, who share pay, pensions and support, so only a part of a change counts.
- $\omega_G$: `profits_in_inequality`. Published figures, which often rest on surveys, see little of profits.
- $\Delta G_{\text{policy}}$: a payment the same for everyone reaches every household, so nothing of it is shared away.

The published Gini of the country moves by $\Delta G$. The shares of the five fifths move by the same rules, by the factor by which the model's own shares moved.

**Why.** `household_sharing` and `profits_in_inequality` were chosen so that inequality comes close to what Greece and Spain showed after 2008: counting single workers and every dollar of profits, the model made Greece's inequality rise by 19 points. So those two crises prove nothing about this rule (see [Compared with real crises](crises.md)). `owners_share` is our rule: most profits reach few people everywhere, but we haven't opened a source for how few.

### Two gaps, under the new rules

Behind [the switch](equations.md#the-switch-of-the-new-rules) there are two numbers, since a company's profit makes its owners richer also when they don't get it paid out, and published figures of incomes see only what is paid out.

1. **All income** (`giniAll`), with every dollar of profit after tax and wear, counted for who owns it. This is the gap that the app is to show first.
2. **As published figures show it** (`metrics.gini`), with the part $p$ of that which is paid out:

$$
p = \min\Big(1,\ \frac{s}{1 - s} \cdot \frac{W}{H}\Big), \qquad s = \frac{\sum_t a_t\, k_t}{\sum_t a_t}
$$

- $a_t$: the part of all income that tenth $t$ of the households gets (`income_share_by_band`). $k_t$: the part of its income that comes from what it owns (`income_source_by_band`). So $s$ is the part of all income that is counted as from owning.
- $W$: pay after tax and what the state pays people, dollars a year. $H$: what owners here have, as in [H5](equations.md).

Resentment and the chance of unrest go by the second ([OS6](../../src/engine/proofs/ownersSpending.test.ts)), because their numbers were measured with published figures, and an effect mustn't be multiplied by something it was never measured with. The level of the first at the start is the published one plus the distance between the two in the model's own figures. Nobody publishes it. The part $p$ stays the same while a run goes on. `profits_in_inequality` isn't read: Greece and Spain, for which it was chosen, now test the rule. `household_sharing` was chosen with them too and is still read. That is open.

**How sure this is.** For 17 countries $k_t$ is a publisher's own estimate (OECD), for 163 it is ours. So $p$ is an estimate, and the app has to say so when these numbers go live. In the United States the source counts what people earn in a business of their own with what they own, so its $p$ (0.61) is too high. The level of the first gap also hangs on `owners_share`, how few people own the companies, which is our judgement. Its change over the years says more than its height.

## Resentment

Resentment $R$ is the share of people who don't trust the state. It starts at $d = 1 - \text{trust}$. Each reason turns a part of those who still trust it:

$$
A = \alpha_u\,u + \alpha_G\,\Delta G + \alpha_w\,\ell, \qquad
R = \begin{cases} 1 - (1 - d)\,e^{-A} & A \ge 0 \\ d\,e^{A} & A < 0 \end{cases}
$$

Who distrusted the state before can't be turned again, and who is hit by two reasons counts once, since $e^{-x} e^{-y} = e^{-(x + y)}$. So $R$ stays below 1 for every loss, and countries near the top can still be told apart. In the (i) each reason has its part of the change, $\alpha x\,(R - d)/A$, and the parts add up.

- $\text{trust}$: the share who trust their government (`trust_in_government`). $u$: share without work. $\ell$: share of pay lost, not counting the change that comes from which jobs remain. What people who fell back on informal work lose counts once, in $u$: each of them is without work for the part of their pay that is gone.
- $\alpha_u, \alpha_G, \alpha_w$: `resentment_without_work`, `resentment_inequality`, `resentment_pay`. Of those who still trust, the part that one share more of each reason turns, while it is small. All three are our rules for our own index, so its direction means more than its height.

## Unrest

The chance of serious unrest within a year starts at the same `unrest_base` for every country, because we found no open record of past protests to set it by country, and rises along a logistic curve:

$$
P = \frac{1}{1 + \frac{1 - P_0}{P_0}\, e^{-z}}, \qquad z = \beta_u \cdot 100\,u + \beta_G \cdot 100\,\Delta G
$$

- $P_0$: `unrest_base`. $\beta_u$: `unrest_unemployment`, $\beta_G$: `unrest_inequality`, both in log odds per point.

The money lost is the expected damage, $(P - P_0)\times$ `unrest_output` $\times$ GDP, so the same drawing always gives the same money. `unrest_output` is a GDP 1% lower six quarters after a major unrest event (Hadzi-Vaskov, Pienknagura and Ricci, 2021). The periods of unrest on screen, two months each, are drawn with the seed from the monthly share of the rise, $1 - (1 - (P - P_0))^{1/12}$. They are examples of when it could happen and change no other number; without a shock there are none. See [the decision](../decisions/expected-unrest.md).

Beside the chance stands its range: each of the three rules at the end that makes unrest least likely, and at the end that makes it most likely. It is the least sure result of the model: never show it without its range.

## Costs of crime

$$
\theta = \max(-1,\ c_p \cdot 100\,u), \qquad \Delta\text{police} = \text{police}_0 \cdot \max\big(-1,\ (1 - w)\,\theta + w\,c_v \cdot 100\,u\big)
$$

- $\theta$: rise in theft. $c_p$: `crime_property_unemployment` (our judgement). $c_v$: `crime_violent_unemployment`, from a study of EU countries that is barely significant (Stuckler and others, 2009). $w$: `violence_in_policing`, the weight of violence in what police and prisons cost, our rule, because budgets don't say.
- What shops lose to theft (`business_crime_cost`) and what insurers pay for burgled homes and stolen cars (`insured_theft_losses`) rise by $\theta$ too. It is a payment that nobody agreed to: profits fall by it, and those who steal have it. They live on it, so they use as much of it as people with the least income use of a dollar (`mpc_by_band`). Most of it is goods. Who takes goods worth 100 and would use 70 of a further 100 buys 30 less in shops, so 70 more has to be made. Companies are left with 30 less, and that is the same sum. Insurers stand in for the home that was robbed. Companies lose exactly as much as thieves get, so nobody is better off as a whole. What thieves take from homes without insurance goes from one household to another and isn't in our data, and who steals isn't counted apart in the measure of inequality.

## Example

<!-- example:society -->
The United States, 10% of office jobs drawn as lost in 2027, spread evenly over the year, 80% of output kept, after five years: the Gini rises from 41.76 to 41.86, by 0.10 points: 0.04 because people lost their jobs, 0.02 because pay fell and 0.04 because owners get more. Resentment rises from 0.634 to 0.638. The chance of unrest within a year rises from 2.0% to 2.1%, from 0.5% to 5.4% with its three rules at their ends. Police and prisons cost $1.9bn a year more.
<!-- /example -->

## What it leaves out

- Religion is shown in Tables but not simulated. One strong study found that in Indonesia's crisis of 1998 people who were hit became more religious, and religious groups acted as insurance (Chen 2010). Nothing we read shows that this holds elsewhere.
- Wealth. Inequality here is about income only. Wealth of owners is planned (see [What comes next](next.md)).
- Couples and families, beyond the share of a change that households share.

## In the code

- Inequality: [`Distribution`](../../src/engine/model/distribution.ts) and [`gini`](../../src/engine/model/distribution.ts).
- Resentment, unrest and the owners' payout, each month: [`beginSociety`](../../src/engine/model/society.ts), where they stand at the start: [`societyStart`](../../src/engine/model/society.ts). The rules, read once from the effects: [`readRules`](../../src/engine/model/rules.ts).
- Costs of crime: [`beginState`](../../src/engine/model/state.ts).
