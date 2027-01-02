# Losing and finding work

## In plain words

Everyone who works or looks for work at the start is in one of eight groups of work, or out of work. When a job ends, the person goes onto unemployment benefits if their country gives them, onto basic income support if it has that, or onto nothing. Each month some of them find work again, mostly in their own kind of work, some in another, usually for less pay. The longer someone is out of work, the less likely they are to find a job. Some stop looking for a while, a few retire, and people without income take informal work to get by, more where more of all work is informal.

Three things end jobs: the losses you draw, customers who buy less, and pay that rises again after it fell. Three things open them: the new jobs you draw, customers who come back, and pay that fell, which makes hiring cheaper.

## Who is where

- 8 groups of work and 6 places: benefits (unemployment benefits or basic support), no income, stopped looking, too ill to work, crime, died early.
- People out of work **before** the shock stay on benefits or without income. They compete for the new jobs drawn, and in normal turnover, but they are counted apart from those who lost a job because of the shock.
- People out of work **because of** the shock are tracked by the group they came from and by how many months they have been out (up to 60, the last bin holds everyone longer).
- **Without work** is the share of the starting workforce that has no job, wherever those people are now. Those in informal work count in it for the part of their pay that they lost. Debts, homes, crime, inequality and unrest follow it. The unemployment rate is only shown: it falls when people give up, fall ill or die, which would make a worse situation look better.

## Jobs that end

**Drawn.** In each month of year $y$, a group loses a twelfth of the share your scenario has for that year:

$$
L_{g,m} = \frac{\ell_{g,y}}{12}\,J^0_g
$$

- $\ell_{g,y}$: share of the group's starting jobs drawn as lost in that year (`lost` in the scenario). Losses stop once all of a group's starting jobs are drawn.
- $J^0_g$: jobs of group $g$ at the start (`jobs0`).

**Because customers buy less.** Each kind of business $s$ employs people of every group, $J_{s,g}$. If its sales $S_s$ fall below the start ($S_s = 1$), it wants fewer people:

$$
K^{*}_g = -\,\frac{R_g}{J^0_g}\sum_s \varepsilon_s(t_s)\,J_{s,g}\,(S_s - 1)
$$

$$
K_{g,m} = K_{g,m-1} + \frac{K^{*}_g - K_{g,m-1}}{T_J}
$$

- $K_g$: jobs lost because of sales (`lostToSales`). $K^*_g$ is where it heads.
- $\varepsilon_s(t_s)$: per cent fewer jobs in kind of business $s$ for each per cent less sales, after its sales have been below the start for $t_s$ months. In the first year it is `jobs_per_output_first_year` (0.36). From then on it rises in a straight line to its strength after five years, which it keeps: `jobs_per_output_years_industry` (0.61) for mining, factories, energy and water, `jobs_per_output_years_building` (0.57) for building, and `jobs_per_output_years` (0.49) for all others. The straight line between the two is ours. When sales are back at the start, $t_s$ starts again from 0.
- $R_g / J^0_g$: the part of the group's jobs that is still there to cut (`perJob`).
- $S_s$: sales of last month (`sales`).
- $T_J$: `jobs_adjust_months`. A sixth of the gap closes in each month.

If customers come back, these jobs come back too, but never the jobs drawn as lost: companies have learned to do without them. Companies react to what customers ask for, not to what they can produce, so a lack of hands doesn't cause a second round of cuts.

**Why.** Firms keep their people at first and cut later. The strengths come from 360 yearly and 216 five-year changes of six kinds of business in six European countries from 2007 to 2016, and agree with what was found for the United States: 0.54 for the whole economy, 0.39 for local shops and services. They are measured on output, not on sales. Germany in 2009, with short-time work, lies far below, and Spain's building far above. `jobs_adjust_months` (6) is our judgement. In the [ranges](ranges.md) the four strengths are drawn together, because they come from the same regression.

**Whom the state employs.** What the state makes itself is counted by what it costs. So if it spends a dollar less on its own schools, those who work there earn a dollar less, and their jobs go one for one. With $o_s$ what the state makes itself of all that kind $s$ sells and $c$ the part of its buying that it cuts, a fall of sales $f_s$ costs

$$
c\,o_s + \varepsilon_s\,(f_s - c\,o_s)
$$

of the jobs, with $\varepsilon_s$ as above. If it buys more, $c$ is below 0 and the same sum holds. $o_s$ is 1 for its offices, police and army, and the part of the people whom it employs (`state_employed_by_isic`) in schools and in health and care, never more than what it buys there. What it buys from others is in what those sell, so it isn't counted twice. If others buy more of a kind while the state buys less, the kind still loses jobs: its new customers bring only half as many. Under the [rule for hiring](equations.md#hiring-where-customers-wait) people change places within the kind instead. In 37 countries, China, India, Russia and South Africa among them, nobody has told us whom the state employs in schools and health. There this staff is still kept like a company's. In code: [`stateStaff.ts`](../../src/engine/model/stateStaff.ts).

**Before and after.** Until 2026-12-31 half of this staff stayed for good, and the profits of companies paid for them, which is wrong by any book. In the app's own stories the state buys as much as before, so none of them moved. In five real crises, given what customers, builders and the state bought less, it moved:

| Change in %, before, now and in life | GDP | Jobs | Pay | Profits |
| --- | --- | --- | --- | --- |
| Greece 2008–13 | −15.5, −16.3, −27.0 | −6.8, −9.4, −23.6 | −11.1, −14.9, −24.8 | −21.0, −18.0, −29.0 |
| Spain 2007–13 | −5.2, −5.4, −7.7 | −2.3, −2.7, −16.4 | −4.0, −4.5, −10.4 | −7.2, −6.8, −3.9 |
| Brazil 2014–16 | −1.8, −1.9, −6.7 | −0.4, −0.7, −2.3 | −0.6, −1.3, −4.2 | −3.3, −2.7, −8.4 |
| United States 2007–09 | −2.0, −2.0, −2.5 | −0.5, −0.4, −3.6 | −0.7, −0.5, −4.0 | −4.5, −4.6, −3.2 |
| Germany 2008–09 | −5.5, −5.5, −5.6 | −0.9, −0.9, −0.3 | −1.2, −1.1, −1.4 | −12.9, −12.9, −10.8 |

The typical miss over the 20 numbers goes from 5.1 to 4.9 points. Profits in Greece and Brazil and jobs and pay in the United States are further off than before. In the [score of the crises](bench/crises.md) nothing moves, since there the lost jobs are given and not what the state buys.

**Because pay rose again.** Lower pay opens jobs (see [Pay](pay.md)). If pay rises again, companies want fewer people by the same rule. First go those hired only while pay was low. After that nobody is laid off: companies don't replace those who leave, until as many people are out of work as before the shock, never more. So new jobs alone harm nobody.

## Benefits, support or nothing

The starting count uses `benefit_coverage`, the share of all unemployed people receiving insurance. For new layoffs we use `benefit_right_after_job_loss` where available. This estimates receipt from inflows or surveys and can differ from legal eligibility. Elsewhere we use the starting share. The dial at zero switches new payments off.

For the 21 complete national schedules, `benefit_paid_months` is the last paid month and `benefit_steps` gives the rate from each change. The first payment belongs to month one after a layoff. A partly paid final month uses its average amount, including the days with no payment. Oman pays 60% through month six, then 50% through month nine and 40% through month twelve. The comparison duration `benefit_months` remains six months, the last month paying at least nine tenths of month two.

With a complete schedule the dial scales the dates of the changes and their rates. A month crossing a change uses the time on each side. Each group gets the mean of what its recipients receive. A policy floor applies per recipient before taking the mean and only the extra amount counts against the policy budget. Without a complete schedule we use the summary duration and rate as before

$$
B = \texttt{benefit\_months} \times \text{dial}, \qquad p_d = \min\big(1, \max(0,\, B - d)\big)
$$

- $p_d$: share of them still paid after $d$ months (`paid`). The last month can be paid in part.
- The dial is the benefits slider in the app (`scenario.benefits`): 0 is none, 1 is as today, 2 is twice as long and twice as high (up to all of the pay). $B$ is at most 60 months, the longest that the model tracks.

The summary rate pays `benefit_replacement` × dial of pay after tax. Domestic legal rates often refer to gross pay, so applying them to net pay can understate protection.

**Basic income support.** Of those without unemployment benefits, whether they never had them or they ran out, a share $\sigma$ gets support for as long as they need it:

$$
\sigma = \begin{cases} \texttt{assistance\_coverage} & \text{if } \texttt{assistance\_replacement} \ge \texttt{support\_counts\_from} \\ 0 & \text{otherwise} \end{cases}
$$

Support pays everyone the same: `assistance_replacement` × average pay after tax. The dial doesn't touch it. Where it pays less than `support_counts_from` of average pay (10%), it is only food help, as in the United States, and the model counts it as no income. Benefits and support both count as the place "benefits"; everyone else out of work is in "no income". Those out of work before the shock are split by the same rule.

**Why.** Shares and durations are the OECD's for each country. `assistance_coverage` is on the high side: nobody publishes how many are turned away because a partner earns or they have savings.

## Finding work

**Where people look.** Most people look in their own kind of work. A share $\delta$ looks at all kinds of work, by their size, their own among them. Kinds that pay more than their own get a little less of that attention:

$$
\lambda_{gh} = \delta\,\frac{J^0_h}{J^0}\,\begin{cases}1 & w_h \le w_g\\ u & w_h > w_g\end{cases} \quad (h \ne g), \qquad \lambda_{gg} = 1 - \sum_{h \ne g} \lambda_{gh}
$$

- $\lambda_{gh}$: chance that someone from group $g$ looks in group $h$ (`looks[g][h]`).
- $\delta$: `downgrade_share`. $u$: `upward_moves`. $w$: pay of a group at the start.

The applicants in group $h$ are $A_h = \sum_g U_g\,\lambda_{gh}$, where $U_g$ is everyone from group $g$ who is out of work because of the shock and still looks.

**How many find work.** At most the country's `job_finding_rate` $f$ of those who apply can be hired in a month, with $f$ kept between 0.5% and 95%. Openings are filled in this order: first jobs that came back or opened because pay fell, then the new jobs drawn, which those out of work before the shock and those in informal work compete for too, in proportion to their numbers. Who has been out of work longer has less chance:

$$
\chi_d = 1 - (1 - \rho)\,\min\!\Big(1, \frac{d}{8}\Big)
$$

- $\chi_d$: chance after $d$ months, compared with someone who just lost their job (`chance`).
- $\rho$: `reemployment_long_ratio`, the chance after eight months or more.

**Pay in the new job.** Whoever finds a normal job agrees what it paid at the start, but at most their old pay less a lasting loss. That agreed pay is then multiplied by the group's pay now, $W_h$ (see [Pay](pay.md)):

$$
w^{\text{new}} = \min\big(w_h,\ (1 - \pi)\,w_g\big)
$$

- $\pi$: `lasting_pay_loss`. A new job drawn pays what you drew for it (the pay slider of the curve).

From then on, pay moves like everyone else's in that group (see [Pay](pay.md)), because the study we read in full compares with similar workers who kept their job.

**Why.** $\delta$ = 0.44 is the share of people out of work in the United States who changed occupation when they found a job again (Carrillo-Tudela and Visschers, 2020). Because everyone looks at all kinds of work by size, their own among them, in normal times about as many move from one kind to another as back, and in the United States nine of ten such moves do cancel out. $u$ = 0.87 is the ratio of moves to better paid and to worse paid occupations after a layoff (Forsythe, 2018). $\pi$ = 0.2 comes from studies of long-serving workers who lost their job in mass layoffs, in California, Canada, the United States and Europe (Davis and von Wachter, 2011, and others). $\rho$ = 0.5 and the eight months are our judgement: studies show that the chance falls, mostly in the first eight months, but we found no rate we could open. In the [ranges](ranges.md) `lasting_pay_loss` and `downgrade_share` are drawn together: both come from the same kind of layoff study.

## Trading places

Jobs change hands in normal times too: each month as many as `job_finding_rate` × the people out of work at the start. These normal openings are shared among everyone looking:

$$
\tau = \frac{f\,U^0\,J/J^0}{U + U^{\text{before}}}
$$

- $\tau$: chance in a month that someone looking takes the place of someone who leaves (`turnover`).
- $U^0$: out of work at the start. $J / J^0$: jobs now compared with the start. $U$, $U^{\text{before}}$: out of work now because of the shock, and from before it.

Someone out of work because of the shock who gets such a place pushes the person who left it out of work, so the number of jobs stays the same. This is how a clerk who takes a shop job can push a shop worker out. Within their own group, the one who takes the place starts anew, with a fresh right to benefits if they had one before. Across groups, the one pushed out gets benefits as a new job loser would. Only the part caused by the shock is counted: normal turnover never shows, so without a shock nobody moves.

## Leaving

- **Retiring at once.** `early_retirement` of those laid off retire and stay away. Laid off means jobs drawn as lost and jobs lost because sales fell (`dismiss`). Those who lose a place in normal turnover, those hired only while pay was low and let go when it rises, and those whose place the state takes over don't retire at once, and the illness, crime and early deaths below don't follow them either.
- **Stopping to look.** Each month `exit_workforce` of those out of work because of the shock stop looking. Of those, `return_to_workforce` start again each month, with the same rights and chances as others who lost their job when they did. While they don't look they get neither benefits nor support, but their savings last as long.
- **Informal work.** Each month some of those out of work find a place in informal work, and each takes it if it leaves them more than what they have ([People take what leaves them more](#people-take-what-leaves-them-more)):

$$
\iota_{g,m} = f\,s_g\,\beta_m\,c_d\,\tau(O_{g,m},\,H), \qquad k_m = \Big(1 + \frac{C_m}{F}\Big)^{\kappa}
$$

- $\iota_{g,m}$: the chance in month $m$ of someone from group $g$ who has $H$ to live on: unemployment benefits, the answer's longer benefits, support, or nothing. Who works loses that money. By law it is so nearly everywhere; where nobody checks, some keep it, and more would work.
- $f\,s_g$: how fast. In normal times $f$ of those out of work find work in a month (`job_finding_rate`), and $s_g$ of the places are informal: outside farming `informal_share_nonfarm`, on farms what is left of `informal_share`. Where the first isn't published, farm work is taken as all informal. The chance of one person doesn't fall when more people look, as it does for places in companies: who starts something small needs customers, not a vacancy, and customers come with lower pay ($k_m$). That is the theory of search with free entry.
- $\beta_m$: the part of those out of work who are more than in normal times. The others only take the places of people who leave, as they did before the shock. So people fall back on informal work only while more people look for a job than before.
- $c_d$: after $d$ months without work offers come more rarely, of this kind as of any other.
- $k_m$: what crowding leaves of informal pay (`crowded`). $\kappa$: `informal_pay_crowding`, −0.5, the per cent that informal pay falls for each per cent more people. $C_m$: those who fell back. It is one demand curve, so pay stays lower for as long as they are there. $F$: people in informal work outside farming at the start, where laid-off city workers go.

They stay in their group, count as working and earn less, for two reasons. Losing a job costs $p$ = `lasting_pay_loss` whatever comes next, as for those hired again. And informal work pays the same person $g$ = `informal_pay_gap` less than formal work, $w_i = (1 - g)\,w_f$. The usual pay of a group already mixes both kinds of work, $W = s\,w_i + (1 - s)\,w_f$, so as a share of it they earn

$$
(1 - p)\,\frac{1 - g}{1 - g\,s}\,k_m
$$

which is $(1 - p)(1 - g)\,k_m$ where all work is formal, and close to $(1 - p)\,k_m$ where nearly all is informal, as in India: the usual pay there is mostly informal pay already, and the gap isn't counted again on top of it. Whoever is hired back from informal work takes $p$ on the new job instead, once. Crowding falls on everyone in informal work outside farming, also on those who were there at the start: they sell to the same customers. They compete for the jobs that come back or open in their group and for the new jobs drawn, not for places in normal turnover, and `informal_still_looking` of them also hold pay down like others who look. No company hired them, and their customers pay them ([Who pays informal work](#who-pays-informal-work)). For debt, homes and crime they count as without work for the part of their pay they lost. Where new jobs leave fewer people looking than in normal times, that many of those in informal work look for a job again.

**Why.** `exit_workforce` is the median monthly flow from unemployment out of the workforce in 31 European countries (Eurostat). `return_to_workforce` was set so that the model matches unemployment and the workforce of Greece in 2013. `early_retirement` is our judgement. How many end up in informal work is no number of ours: it follows from the pay there, the country's benefits, how fast people find work and how much of all work is informal. Studies test it. Of those who lost formal jobs to Brazil's tariff cuts, 0.41 worked informally by 2000 and nearly all by 2010 (Dix-Carneiro and Kovak 2019, `informal_absorption_share`), 0.43 where labour inspection was strict and nearly all where it was weak (Ponczek and Ulyssea 2022). <!-- n:informal-brazil -->In the engine, of those in Brazil who lose their place in a cut of 5% of the jobs, 35% live from informal work after five years and 71% after fifteen<!-- /n -->. That is somewhat less than the studies found. A lower `nonwork_time_value` would come closer, but that number was measured on its own, and we don't change it to fit a study of informal work. What the engine doesn't have is inspection. In a downturn fewer formal workers move to informal work at first (Bosch and Maloney 2008), and in Brazil 2015-17, South Africa 2009, Colombia and Mexico 2020 informal work shrank too: its customers had less to spend, which the engine doesn't have. In Brazil informal pay fell 0.85% for 1% more informal workers by 2000, and the fall had gone by 2010 (Dix-Carneiro and Kovak). That is an upper bound, so we take half of it, 0.5. We don't let it fade by a clock: less crowding has to come from people leaving. The study saw informal work grow by about half. In a run it can double or more, and there the low and the high value say more than the default. `informal_still_looking` is the middle of nothing and everything, because nobody has measured it.

Illness, crime and early deaths after a layoff are on [Illness, crime and early deaths](health.md). Worry about jobs makes those still at work save more and get up to 1% less done: see [Spending](spending.md).

## People take what leaves them more

Someone has $H$ and is offered $O$, both in money in the hand, a year. Taking the offer costs them something else: time for the family, the home and rest, or a move. What that is worth differs from person to person and from month to month, spread evenly from nothing to twice its mean $Z$. So the share who take the offer is

$
\tau(O, H) = \min\Big(1,\ \max\Big(0,\ \frac{O - H}{2Z}\Big)\Big), \qquad Z = z\,\hat w_g
$

- $z$: `nonwork_time_value`, what time without work is worth, as a share of pay. The one number about behaviour here, with a range: 0.6 of pay before tax, from 0.4 to 1. Two field experiments measured it and agree, 0.58 for people looking for work in the United States and 0.60 for farming households in Kenya ([research](../research/nonwork.md)). Benefits aren't in it, they are in $H$. $\hat w_g$: the usual pay of the group before tax.
- Informal work for someone out of work: $O$ is what informal work pays them this month, crowding included. The gap $g$ to formal pay was measured before tax, where most people pay no income tax. We take it from pay after tax everywhere: where pay is taxed, people would move until both kinds of work leave them about as much; $H$ their benefit, support or nothing.
- A job from the state for someone out of work: $O$ is the state's pay after tax ([the answers](answers.md)).
- A job from the state for someone in informal work: both are work, so $Z = 0$ and only the pay counts. So many leave that informal pay, with fewer in it, rises to what the state pays.

In code: [`takes`](../../src/engine/model/choice.ts), used in [`fallingBack`](../../src/engine/model/labour.ts) and [`hireForState`](../../src/engine/model/labour.ts).

## Who pays informal work

Their customers do. What a newcomer earns, buyers spend with them and so not elsewhere. With $E_m$ what all newcomers earn, $E^{\text{there}}$ what those who did informal work outside farming before earned at the start, and $k_m$ from above:

$$
V_m = E^{\text{there}}\,(1 - k_m), \qquad N_m = E_m - V_m
$$

- $V_m$: what those who were there before lose, since more people share their customers.
- $N_m$: what companies sell less. It is spread over the kinds of business as households spend. Below 0, cheaper informal work leaves buyers more to spend at companies.

So informal work moves money and makes none. On impact GDP stays: $N_m$ is made in informal work instead of in companies. What follows depends on who has the money now: people who spend nearly all of it, instead of companies that need fewer people and build less. Informal pay is in the hand, without income tax or social contributions, and it is no cost of companies. The central bank sees that companies sell less.

In code: [`informalBooks`](../../src/engine/model/informal.ts). The run shows it as a series of its own, `informalIncome`, with these two parts as its causes.

**What it leaves out.** Nobody asks whether what is left is enough to live on. The run says how far informal pay falls, and that is all.

## Occupations

The model moves groups, not occupations. A group's people are shared among its occupations afterwards, so nothing else changes with the rule. By default every occupation loses the same part. If the scenario says so (`lossesWithin: 'exposure'`), the losses drawn for a group follow `automation_exposure`: what is left of an occupation is what is left of the group, to the power of its exposure divided by the average in the group. Twice the exposure loses about twice as much at first, and nobody loses more than all. A scenario can also give each occupation a weight (`lossesByOccupation`). Then an occupation loses the group's part times its weight over the average weight in the group, at most all of it. Occupations not named weigh nothing, and a group without any weights falls back to `lossesWithin`. This is our rule, not a finding. The ILO's scores say how much of the work generative AI can do, not how many jobs go, and nothing about robots. Knock-on losses, returns and new jobs are shared by size.

## Example

<!-- example:work -->
The United States, 10% of office jobs drawn as lost in 2027, spread evenly over the year, 80% of output kept. Numbers from the engine:

| Month | Office jobs | Benefits | No income | Stopped looking | Unemployment |
| --- | --- | --- | --- | --- | --- |
| 0 | 14,049,721 | 2,051,365 | 5,546,283 | 0 | 4.28% |
| 1 | 13,933,028 | 2,088,505 | 5,609,518 | 13,934 | 4.34% |
| 12 | 12,680,402 | 2,406,091 | 6,439,449 | 182,118 | 4.99% |
| 24 | 12,743,789 | 2,302,537 | 6,452,614 | 162,784 | 4.94% |
| 60 | 12,770,552 | 2,214,914 | 6,111,586 | 88,012 | 4.70% |

- In month 1, 117,081 office jobs end. 3% retire at once. Of the rest, 37% have a right to benefits. Basic support replaces only 6% of pay there, less than the 10% from which it counts, so the others have no income.
- By month 12 all 1,404,972 drawn jobs are gone, but office work has only 1,369,319 fewer jobs: some of those laid off found office work again.
- Unemployment rises by 0.7 points in the first year, less than the 0.8 points of the workforce that the drawn losses alone would make, because people find work, trade places and stop looking. After five years it is 4.70%. In this story no new jobs are drawn, so the only jobs that open are those that lower pay opens and those that customers bring back.
- After two years 189,000 people have been out of work for a year or longer because of the shock.
<!-- /example -->

## What it leaves out

- People who give up for good because they were out of work for long. In Greece and Spain participation doesn't show it; in the United States it fell, partly because people got older.
- Jobs come back only if your scenario has them, or if customers or lower pay bring them back. Most countries recover by themselves, so the unemployment line stays high longer than it would.
- New jobs fill no faster than people there usually find work, and stay open when almost nobody is left without work. Companies that pay more to find people, and people who come from abroad, are missing.
- After a layoff people move down a little more often than up, and nobody at work changes the kind of work. The first is measured, the second isn't true: people at work move up the ladder. So those out of work still gather a little where pay is low.
- `lasting_pay_loss` cuts pay at once for everyone who finds a job. The studies measure it 3 to 6 years later, for people with long service, and it includes time out of work. So pay falls somewhat too much.
- Few studies follow where people move outside the United States and Germany. We use the same shares everywhere.
- Couples aren't modelled.

## In the code

All in the labour market, [`beginLabour`](../../src/engine/model/labour.ts), except where people look:

- Jobs that end and open: [`loseJobs`](../../src/engine/model/labour.ts), [`endJobs`](../../src/engine/model/labour.ts), [`shrink`](../../src/engine/model/labour.ts).
- Benefits, support or nothing: [`putOut`](../../src/engine/model/labour.ts).
- Openings and finding work: [`fillOpenings`](../../src/engine/model/labour.ts), [`findWork`](../../src/engine/model/labour.ts).
- Where people look: [`whereTheyLook`](../../src/engine/model/start.ts).
- Leaving, informal work, the months out of work: [`leaveOrWait`](../../src/engine/model/labour.ts), [`fallingBack`](../../src/engine/model/labour.ts), [`lookAgain`](../../src/engine/model/labour.ts).
- Whole people: [`Ledger`](../../src/engine/model/ledger.ts).
