# How the model works

This is a teaching model. It shows how job losses travel through an economy and how strongly, given what research has found. It isn't a forecast.
Every number in it is a fact from `data/facts` or an effect from `data/effects`. Rules without a source are listed under "Our own rules".

## The idea in ten lines
1. You draw how many jobs disappear and appear in each group of work, year by year.
2. Those who lose a job get benefits for as long as their country pays them, then nothing.
3. They spend less, so companies sell less, buy less from each other and let more people go.
4. People look for other work, usually paid less. Where many crowd in, pay falls, and cheaper work makes companies hire a few more.
5. If companies keep up their output without the people, what they save in pay becomes profit. Owners spend less of an extra dollar than workers do, so sales still fall.
6. The state collects less tax and pays more support. It borrows the difference.
7. Some people give up looking, fall ill, turn to crime or die earlier than they would have.
8. Loans fail, homes lose value, offices stand empty. Banks lend less, companies invest less.
9. Inequality and bitterness grow, and with them the chance of unrest, which damages business again.
10. All of it runs month by month, and each step feeds the next month.

## What is held still
The model compares a country with itself without the shock. Without a shock nothing moves: no growth, no inflation, no ageing, no change of policy. So every movement on screen is caused by what was drawn.

## People
Everyone who works or looks for work at the start is in exactly one of 14 nodes: 8 groups of work, benefits, noIncome, leftWorkforce, ill, crime, diedEarly.
- Those already out of work at the start stay in benefits and noIncome. The other four places count only what the job losses add.
- The model calculates with fractions and moves whole people: each route rounds its running total, so people are conserved exactly and no error builds up.
- Those out of work are tracked by the group they came from and by the months since they lost their job.
- **Without work** means the share of the starting workforce that has no job, wherever those people are now. It drives debt, homes, crime, inequality and unrest. The unemployment rate is only shown: it falls when people give up, fall ill or die, which would make a worse situation look better.

Each month, in this order:
1. **Losses drawn.** Share of the year / 12 x starting jobs of the group.
2. **Losses as a result.** Each kind of business cuts `jobs_per_sales` x the share by which customers ask for less than at the start, taken from the jobs it still has. It closes the gap over `jobs_adjust_months`, so a sixth of it in the first month. If customers return, these jobs come back, but never the jobs drawn as lost: companies have learned to do without them. It reacts to what customers ask for, not to what it can produce, so a lack of hands doesn't cause a second round of cuts.
3. **Who gets benefits.** `benefit_coverage` of those who lose a job, for `benefit_months` x dial. Benefits are `benefit_replacement` x pay after tax, as the OECD measures them.
   - **Basic income support.** Of those without unemployment benefits, whether they never had them or they ran out, `assistance_coverage` get support for as long as they need it. It pays everyone the same: `assistance_replacement` x average pay after tax. The dial for benefits doesn't touch it. The rest go to noIncome. Both benefits and support count as the place benefits. Those out of work before the shock are split by the same rule.
   - Below `support_counts_from` of average pay, support is only food help, as in the United States, and counts as no income. The model then leaves it out altogether.
   - `assistance_coverage` is on the high side: nobody publishes how many are turned away because a partner earns or they have savings.
4. **Open jobs.** The new jobs drawn, plus jobs that open because pay fell: `labour_demand_elasticity` x fall in pay, spread over `pay_adjust_months`. If pay rises, companies want fewer people by the same rule. First go those they hired only while pay was low. After that nobody is laid off: companies don't replace those who leave, until as many people are out of work as before the shock, never more. So new jobs alone harm nobody.
5. **Who gets them.** People look in their own group first. `downgrade_share` of them look at all kinds of work by size, their own among them. So in normal times as many move from one kind to another as back, and in the United States nine of ten such moves do cancel out. After a layoff `upward_moves` find better paid work for each one who moves to work that pays less, and the rest of them stay with their own. Few studies follow this outside the United States and Germany. Jobs fill at most at the speed of the country's own `job_finding_rate`. Who has been out of work for eight months or more has only `reemployment_long_ratio` of the chance of someone who just lost a job. People who were out of work before the shock compete for the new jobs drawn too. Whoever returns to a normal job earns what it pays at the start, but at most their old pay less `lasting_pay_loss`. Where people crowd in, it falls like the pay of everyone else there, because the study we read in full on this compares with similar workers who kept their job (Davis and von Wachter, Brookings Papers on Economic Activity, fall 2011, pages 12, 15 and 16 of the file at brookings.edu, read on 2026-12-29).
6. **Trading places.** Jobs change hands in normal times too: as many as the `job_finding_rate` of those out of work at the start. Someone out of work because of the shock gets a job that another person leaves, and that person is now out of work. The number of jobs stays the same. This is how a clerk who takes a shop job can push a shop worker out. Only the part caused by the shock is counted: normal turnover never shows, so without a shock nobody moves.
7. **Leaving.** `early_retirement` is the share who retire at once when they lose their job. Of those out of work because of the shock, each month:
   - `exit_workforce` stop looking for work. Of those, `return_to_workforce` start again each month. They get no benefits while they aren't looking. After that they have the same rights and chances as others who lost their job when they did. Those who retired early stay away.
   - **Informal work.** Where more than `informal_work_from` of all work is informal, people without income fall back on it: up to `informal_work_entry` a month where all work is informal. They stay in their group, count as working and earn `informal_pay_loss` less than before. They compete for every normal job that opens in their group. `informal_still_looking` of them also hold pay down like others who look. Nobody has measured that, so it is half of them. No company hired them, so they add nothing to what is produced. They share what customers already spend. For debt, homes and crime they count as without work for the part of the pay they lost, also when we count who turns to crime. Without this rule, unemployment in India rose by 18 points and stayed there. We found no study that measures the move, so this is our own. In normal times that way is open too, and still some people are out of work. So a shock brings their number back down to that, never below: people fall back on informal work only while more look for a job than in normal times, and where new jobs leave fewer looking, that many in informal work look again. Before this rule, India ended "Two hard years" with more people at work than without them.
   - Some fall too ill to work: `illness_normal_entry` x (`illness_after_job_loss` - 1) of all who were laid off, within four years, half of them in the first. `recovery_from_illness` come back each month.
   - Some turn to crime, for as many as were laid off within `crime_entry_duration`: the country's `theft_rate` x `crime_involvement` x (`crime_entry` - 1), and for those with benefits or support only `crime_benefit_offset` of it. A study of Brazil sees the rise unchanged after four years, where its data end, one of Norway mostly in the first year. In Brazil benefits hold it back entirely while they are paid, in Denmark hardly at all, so our default is the middle. After `crime_entry_duration` only those count who are still out of work because of the shock. Those stuck in informal work count for the part of their pay that they lost. No study followed anyone that long, so that is our own. They are away for `prison_stay_months` on average.
   - Some die earlier than they would have: the country's `working_age_death_rate` x (`mortality_after_job_loss` - 1) of all who were laid off, in the first year, then with `mortality_after_job_loss_long`.
   - **Counted from the day of the layoff.** The studies behind these three follow everyone laid off on one day, whether they find work again or not. So do we. Someone who only trades places in normal turnover adds nothing, because they would have left that job anyway. We take the people from those still out of work or in informal work, although some of them have found another job. Only layoffs count: jobs drawn as lost and jobs lost because sales fell.
   - **Harm avoided isn't counted.** If new jobs take in people who were out of work before the shock, some of them may live longer or stay healthy. The studies follow people who lose a job, none that we read measures the way back. So harm never goes below that of a country without a shock.

**Occupations.** The model moves groups, not occupations. A group's people are shared among its occupations afterwards, so nothing else changes with the rule. By default every occupation loses the same part. If the scenario says so (`lossesWithin: 'exposure'`), the losses drawn for a group follow `automation_exposure`: what is left of an occupation is what is left of the group, to the power of its exposure divided by the average in the group. Twice the exposure loses about twice as much at first, and nobody loses more than all. This is our rule, not a finding. The ILO's scores say how much of the work generative AI can do, not how many jobs go, and nothing about robots. Knock-on losses, returns and new jobs are shared by size.

**Who works where.** The survey's table of groups by kind of business is fitted to the published jobs of each group and of each kind of business. A group that a survey didn't find in a kind of business stays out of it. Only a kind of business the survey says nothing about gets the mix of the whole country.

## Pay
At the start all pay of the country (`labour_share` x GDP) is divided by `pay_by_group`. Farmers are held to what farming makes: their pay, compared with everybody's, is at most what a person in farming adds to GDP, compared with everybody's. Published pay is that of employees, but most farmers work for themselves. Until 2026-12-29 the model left this out, so in 47 countries farmers earned more than farming makes, and losing them cost too much: in Bangladesh, with 20% of farm jobs lost over ten years, 3.1% of GDP instead of 1.5%.

Pay in a group follows the wage curve: `wage_curve` x change in the unemployment rate among those who look in that group. Those who crowd in from elsewhere count. It moves over `pay_adjust_months`. The curve reacts to relative change, so rates below `unemployment_floor` count as that. New jobs drawn pay the group's pay at the start x the factor drawn when they are filled. From then on their pay moves with that of the group.

## Spending, sales and output
- **People too ill to work** spend like people on benefits. The state doesn't pay them in the model, and inequality counts them as without income. What they really get differs too much between countries.
- **People out of work** without benefits spend less by `consumption_drop_no_income`. Benefits and support soften that: each point of pay they replace takes off `consumption_drop_per_replacement`.
- **Savings run out.** After `savings_months` without income the drop grows to what they lost in pay x `mpc_by_band`. For people on support it grows to the part of it that support doesn't replace.
- **People who earn less** cut spending by `mpc_by_band` x what they lost. `profit_payout` of a change in profits reaches the owners, spread over about `profit_payout_months`, and they spend it by the figure of the richest tenth (0.5). That share holds up: Swedish shareholders spend 40 to 60% of a change in dividends in every wealth group, the richest included, but only about 3% of a rise in share prices ([Di Maggio, Kermani and Majlesi 2020](https://doi.org/10.1111/jofi.12968), read in the version of April 2019, pages 4 and 14; a simpler estimate there gives 17% for the richest 5%). How much of the profits reaches owners is our own rule, and it decides the sign: if a tenth of all jobs go in one year and companies produce as much as before, household spending in France is 0.1% higher after ten years, 1.7% lower with a payout of 0.3 and 2.1% higher with 0.8. So read such a result as "about as before".
- **Homes worth less** make their owners spend less only if research finds a `housing_wealth_effect`. Until then this link is off.
- **Sales by kind of business**: final demand (households, state, investment, exports), less what is imported, passed on through what businesses buy from each other at home (`sector_inputs`, without imported goods). Imports are taken out once, from the total: the table only decides which businesses feel a loss, not how large it is. Sales are estimated as value added / (1 - inputs), which is a little too low for factories that buy much abroad. When households spend less, every business that sells to them loses the same share of those sales. For real estate that is too much: in 20 of 21 European countries with figures, 47 to 96% of what households spend there is rent that owners are only counted as paying themselves, which nobody saves in a crisis. The total loss doesn't depend on this, but real estate takes a part of it that other businesses, with far more jobs, should feel. Measured on 2026-12-29 by leaving out 70% of it everywhere (our assumption), with 20% of all jobs lost over ten years: GDP falls by 0.11 points more in the United States and by 0.1 or less in Germany, Spain, India and Brazil, but the jobs lost as a result of others are 5 to 9% more. So the model shows slightly too few of those.
- **What companies can produce** falls by (1 - output kept) x the share of the jobs lost to the shock, weighted by pay. With 0% kept, a lost job takes all that was made there with it, also what machines and buildings added, because they make nothing without people. So if every job goes and 0% is kept, nothing is made. New jobs add to it by the same rule and by what they pay: a job at the usual pay makes up for a lost one, a job at half the pay for half of one. If companies sell more than at the start and hire for it, these people add to it too. People hired because pay fell don't: they stand in for machines. Output is the smaller of what can be produced and what is asked for, in each kind of business.
- **Investment** follows sales (`investment_response`) and bank lending: once bad loans have risen by `credit_threshold`, each further point cuts it by `credit_tightening`. Both compound: each step takes a share of what is left, so investment never falls to nothing. It didn't in reality either: among 159 countries since 1970, the worst fall within ten years was 36% in the median, 66% in Greece, and 80% to 95% only in war or when a state fell apart (World Bank NE.GDI.FTOT.KD, read on 2026-12-29, our calculation).
- **GDP** is the value added of all kinds of business at their output, minus the damage from unrest.
- **Profits** are GDP minus labour income, so they include taxes on products and the wear of machines.
- **It adds up twice.** GDP = pay + profits, and GDP = spending of households + investment + state + exports - imports. If companies can't produce what is asked for, or unrest destroys some of it, all buyers get less, in proportion to what they still want. The steps under GDP follow the second sum, so spending and investment there are the numbers shown for themselves. Part of what people and companies buy comes from other countries. If they buy less, less is imported, and that part of the fall isn't GDP: it stands as a step of its own that pushes the other way. Household saving is what is left of income after tax and spending. It can be negative, because the measured drops in spending are smaller than the drops in income: people use savings, borrow and get help.

## The state
Tax on pay follows labour income, on spending follows spending, on profit follows profits, on property follows house prices. Lower pay lowers income tax more than in proportion (`tax_elasticity`), because people pay a lower rate. Fewer people at work lower it only in proportion. The state keeps buying and employing as before. It pays more benefits and support, and saves those of people who were out of work before the shock and take one of the new jobs. It pays more for health care (`illness_cost` for each person too ill to work), police and prisons, and interest on what it borrows.

## Debt and property
All of these follow the share of people without work.
- **Home loans**: `mortgage_arrears_without_work` of the home loans of those without work fail. If homes lose value, that chance grows: a fall by `mortgage_default_unemployment` doubles it, and smaller falls add less in proportion. Of borrowers who still have work, `price_fall_alone` react to the fall as well. In the United States that is all of them, because in many states a bank can't ask for more than the home, so people can walk away. Everywhere else we take a tenth: borrowers there still owe the rest, and a study of five European countries finds that a home worth less than the loan adds little by itself, and most for those who are also out of work. How little is our judgement, so the range is wide, up to the 77% that a comparison of US states gives. The study behind the size of the fall measures what the owner really owns, which falls faster than the price, so we are on the low side here. We don't know how much of their homes people own in most countries.
- **Other loans** fail by `loan_default_unemployment`.
- **House prices** fall by `house_price_unemployment`, over `house_price_adjust_months`.
- **Offices** empty as office jobs go (`office_vacancy_jobs`), and loans on them fail (`office_loan_default_vacancy`).
- **Bank losses** are failed loans x `bank_loss_given_default`.

## Society
- **Crime** as a whole follows the share of people without work: theft by `crime_property_unemployment`, violence by `crime_violent_unemployment`. The model doesn't count crimes. It moves today's costs of each country: those of companies and insurers with theft, those of police and prisons with both (`violence_in_policing` is the weight of violence).
- **Inequality**: we compute the Gini coefficient of the incomes in the model at the start and now, and add the change to the published one. The model knows single workers, the published figure is about households, who share pay, pensions and support. So only `household_sharing` of a change in pay or jobs counts. Of a change in what owners get from profits, only `profits_in_inequality` counts, spread among `owners_share` of the workforce. We think that published figures, which often rest on surveys, see little of profits, but we haven't opened a source for that yet. The shares of the five fifths follow the same rules.
- **Resentment** is an index of our own from 0 to 1. It starts at the share who don't trust their government and moves with people without work (`resentment_without_work`), inequality (`resentment_inequality`) and lost pay (`resentment_pay`).
- **Unrest** is a chance within a year. It starts at `unrest_base`, the same for every country, because we found no open record of past protests, and rises with `unrest_unemployment` and `unrest_inequality`. The model uses the expected damage, chance x `unrest_output`, so the same drawing always gives the same money. The periods of unrest on screen, two months each, are drawn with the seed from the rise of the chance above its start. They show what the shock may add, so without a shock there are none. They are examples of when it could happen and change no other number. Beside the chance stands its range: each of the three rules at the end that makes unrest least likely, and at the end that makes it most likely.
- **Religion** is shown in Tables, as the share of people in each of seven groups (Pew, 2020, modelled). It isn't simulated and nothing depends on it. We found one strong study: in Indonesia's crisis of 1998 people who were hit became more religious, and religious groups acted as insurance (Chen 2010). Nothing we read shows that this holds elsewhere. How often people attend and how far they trust each other aren't shown, because those surveys need an account (`docs/research/effects.md`).

## Why a big shock is more than a big small shock
Ten times the losses do more than ten times the harm, through these links and no others:
- **Queues.** More people compete for the same openings, so each waits longer, more lose their benefits, use up their savings, give up or fall ill.
- **Banks.** Lending tightens once bad loans pass the level at which the evidence shows it (`credit_tightening`), which cuts investment and jobs.
- **Homes.** Falling prices leave more owners owing more than the home is worth, which adds defaults.
- **Unrest.** Its chance rises along a curve (logistic), and damages output.
The test measures GDP lost, bad loans and the chance of unrest.

## Each effect has one job
- `fiscal_multiplier` and `job_multiplier` are results of the loop, so we never put them in. The app shows what studies found, and nobody has compared the model with them yet.
- `crime_entry` moves people into crime. `crime_property_unemployment` and `crime_violent_unemployment` only size the costs.
- `mortality_after_job_loss` moves people into diedEarly, from all causes. The effects on suicide, alcohol and overdoses are evidence for the reader and are never added. We don't work out which part of the deaths they are.
- `consumption_drop_no_income` and `consumption_drop_per_replacement` are for people without a job, `mpc_by_band` for those with a job and lower pay, and for owners.

## Causes
Every series is built as its start plus a sum of parts, each part named after what pushed it. The parts always add up to the change. Where a limit cuts the total, all parts are cut in proportion. Demand passes through the business network in a straight line, so each source's share of GDP is exact.

## Our own rules
They are rows in `data/effects/model.csv` with a low and a high like all others and confidence low, and the app marks them as ours. A sourced effect with the same ID replaces ours in the next build. There are two kinds: rules that no study can give, such as how fast firms react or the weights of our resentment index, and judgements that wait for a study.

A few choices are only in the code and have no range, because they shape the calculation more than they claim something about the world: the chance of a job falls evenly over the first 8 months, at most 20% of a group's people out of work fall ill or die in one month, those who come back from illness or prison look for work like someone who has been out for 12 months, and offices empty over about 12 months.

Which effects matter most, ours or not, found by moving each from its low to its high for the United States, which loses 10% of its jobs in two years with output kept. GDP after five years is 6.3% lower with all defaults. Measured on 2026-12-29 with no invented facts left. Read the order, not the sizes:

| Effect | Ours | GDP lost at its low and high |
| --- | --- | --- |
| `credit_tightening` | yes | 3.3% to 10.3% |
| `mortgage_arrears_without_work` | yes | 3.6% to 10.1% |
| `house_price_unemployment` | yes | 4.1% to 9.4% |
| `investment_response` | yes | 5.3% to 9.2% |
| `price_fall_alone` | no | 3.5% to 6.3% |
| `profit_payout` | yes | 7.2% to 4.5% |
| `mortgage_default_unemployment` | no | 7.5% to 5.1% |
| `mpc_by_band` | no | 5.4% to 7.5% |
| `labour_demand_elasticity` | no | 7.2% to 5.3% |

The chance of unrest is the least certain result. Each rule alone moves it, in the same run: `unrest_base` from 1.3% to 11.8%, `unrest_unemployment` from 2.7% to 9.8%, `labour_demand_elasticity` from 5.8% to 4.2%. Never show it without its range.

## What could be done
One of six answers can be added to a scenario (`Scenario.policy`, listed in `src/contract/policies.ts`). It is always compared with the same scenario without it, in which today's benefits and support are paid as well. The order of the list means nothing, and none is the right one: each moves some numbers for the better and others for the worse, and the studies disagree about all of them.

All follow the same rules, so that they can be compared:
- **Size.** At most 1% of GDP a year (`policy_budget`), and less where fewer people need it. That, the 60%, the half of average pay and the half of the rise in profits are choices of ours, not findings.
- **Start.** Nothing happens before the first job is lost.
- **Money.** What is paid out is `policyCost`. It goes into the balance and the debt of the state like all else. Taxes that come back and benefits that are saved show there too. No tax is raised and nothing is cut for it, except for the tax on profits.

| Answer | What the model does | Evidence |
| --- | --- | --- |
| Longer, higher benefits | A floor of 60% of former pay after tax for all who lost a job and look for another. First for those without unemployment benefits, then as a higher rate for the others. It comes on top of the dial. Who gets basic support goes on getting it from there, and the answer pays only what is missing to the floor. With it people look less hard, so that they are out of work for longer by `benefit_duration_search` and `benefit_level_search`. That only matters where jobs are open | good for rich countries |
| Help into other work | A place for all in their first year out of work. Of those trained, 2, 6 and 9 in 100 more have work in the first, second and third year. `almp_displacement` is the part who only take a job that someone else without work would have got. It is half at 9.6% unemployment (`almp_displacement_rate`), none at 8.2% and all at 11%, a straight line that we drew between the two kinds of market in the French study | good for those trained, poor for everyone together |
| Share the work | Of those who would be laid off, `stw_jobs_saved` stay for up to a year on shorter hours. If customers return they work as before, otherwise the job ends then. Most of the money goes to people whose job wasn't in danger, and that is in the price | two studies that disagree |
| The state hires people | A job at half of average pay for about a year, for those who look for work without unemployment benefits or took informal work. Companies refill fewer places because of it (`public_jobs_crowding_out`), but lay nobody off. The jobs are counted in care, health and teaching, and left out of the pay shown there | poor, from none to 3 private jobs for every 2 |
| Tax profits, pay everyone | Half of what profits have risen after tax. A quarter is never collected (`profit_tax_collected`), the rest goes to everyone in equal parts. Companies invest less (`profit_tax_investment`). Where profits don't rise it does nothing | poor for the size |
| Cheaper hiring | For each new hire in the kinds of work that pay less than average, the state pays 2.75% of what a worker costs the company in a year, social contributions included (`policy_hiring_credit`, which we calculated from the French study for November 2009; for all of 2009 it comes to about 1.9%), and the company keeps it. The French credit lasted one year and came as a surprise. For 100 hires paid for it brought 11 jobs (`hiring_credit_jobs`). Ours never ends, and then only about a quarter as many come for the same money (`hiring_credit_lasting`), 3 for 100 hires. That was measured in a slump. In normal times it is less by `hiring_credit_slump`: how far a country is from a slump follows how many more look for work or fell back on informal work than at the start, and 2.8 points more is a full slump, as wide as the step in `almp_displacement_rate`. Informal hires get nothing, since no charges are paid on them | one good study of small firms in France, a calculation by its authors for a credit that stays, nothing for poorer countries |

What comes out in the opening story, at the end of 2045, as the difference from the run without the answer. In brackets the range in which 9 of 10 runs lie, where both runs get the same strong and weak effects (`Simulator.rangeOfDifference`). Measured on 2026-12-29:

| | Out of work, points of the workforce | State debt, points of GDP | GDP, % |
| --- | --- | --- | --- |
| United States: benefits | −0.7 [−1.3, −0.4] | +8.8 [5.8, 10.0] | +1.7 [1.2, 2.5] |
| training | −0.3 [−0.6, −0.2] | +7.7 [5.0, 10.5] | +0.2 [0.1, 0.4] |
| shorter hours | 0.0 [−0.4, 0.1] | −0.2 [−4.6, 2.8] | 0.0 [0.0, 0.5] |
| state jobs | −2.0 [−3.0, 0.5] | +6.1 [−2.7, 27.1] | +2.3 [0.5, 3.4] |
| tax on profits | −0.2 [−0.2, 0.2] | −1.9 [−2.5, 1.3] | +0.4 [−0.7, 0.5] |
| cheaper hiring | −0.2 [−0.4, −0.1] | +0.1 [−1.9, 0.5] | +0.1 [0.1, 0.3] |
| Germany: benefits | −0.4 [−0.7, −0.2] | +6.1 [4.1, 6.6] | +1.1 [0.6, 1.5] |
| training | −0.4 [−0.6, −0.2] | +3.5 [1.5, 5.1] | +0.1 [0.0, 0.2] |
| shorter hours | 0.0 [0.0, 0.1] | +0.2 [−3.2, 3.4] | 0.0 [0.0, 0.1] |
| state jobs | −1.4 [−2.2, 0.5] | +5.2 [−1.2, 21.0] | +1.3 [0.8, 2.0] |
| tax on profits | −0.1 [−0.1, 0.2] | −1.2 [−2.2, 1.7] | +0.2 [−0.4, 0.3] |
| cheaper hiring | −0.1 [−0.1, 0.0] | 0.0 [−1.1, 0.2] | 0.0 [0.0, 0.1] |

How to read it, and what is weak:
- **What an answer costs in the end** is what it paid, less what comes back in taxes and saved benefits, health care and police, plus the interest. Over the whole run that is exactly how much more the state owes. Month by month it isn't, since the debt adds up. In Germany longer benefits pay $449bn until 2045, $204bn come back as taxes and $29bn as saved spending, and with $16bn of interest the state owes $232bn more.
- **Why a number moves** is said in one sentence for each answer (`why` in `POLICIES`), and only for the way it went, because that differs between countries: in the stories "Software takes the desk work" and "Two hard years" longer benefits leave more people at work at the end in 157 of 362 runs and fewer in 203.
- **Crime that comes later isn't more crime.** Shorter hours put layoffs off by a year, so the number in one month can be higher than without them. Over the whole run of the opening story it is higher in no country (`more-work.test.ts`).
- **Shorter hours end where the run without them ends**, because in that story the work never comes back. Halfway through, 0.7 points fewer are out of work in the United States and 0.5 in Germany.
- **State spending does too much for GDP here.** In the first year after one bad year, a dollar spent on state jobs raises GDP by $1.54 in the United States, $1.01 in Germany and $1.66 in India. Most studies find $0.60 to $1 (`fiscal_multiplier`). Work for the state counts in GDP at what it costs, as in national accounts, so a dollar gives at least a dollar unless companies hire less (in France it is $1.01). The model's own loop of sales, bad loans and investment adds the rest. So the answers that spend look better in GDP than they should, and nobody raises taxes later to pay the debt back.
- **Cheaper hiring brings few jobs here, and costs the state about nothing in rich countries.** At first it looked far better: the state owed 2.8 points less in the United States. The cause was that we took what a surprise credit for one year had brought in France and let it go on for ever. The authors work out that one more job then costs 97% of its pay a year instead of 25%, because the money also goes to all the hires that would come every year anyway. That now divides its effect by four. Their "net cost of about zero" isn't our sum: it sets the credit against saved benefits only and leaves taxes out, and it is for one year. Still too hopeful: the study covered hires at low pay in firms with fewer than 10 people, in a slump and with a high minimum wage, and we use it for all firms and all work that pays less than average. The model's loop of sales adds to it. The high end is what the authors expect if only additional jobs were paid for, so the range covers more than one way to do it. In India the state owes 0.5 points more. In Sweden jobs were still there three years after a cut in charges ended (`hiring_credit_after`). Here the money never ends, so that isn't used.
- **Early deaths and illness** follow layoffs, because the studies do. Only an answer that prevents layoffs moves them much. That is a gap in the evidence, not a finding that the others save nobody.
- **Where most work is informal**, people on longer benefits don't have to take informal work, so more of them are counted as out of work (India +0.9 points).
- **The answers don't cost the same.** We wanted that, but fewer people need some of them. In the opening story shorter hours cost at most 0.3% of GDP a year in the United States, training 0.9% and cheaper hiring 0.06%, the others up to 1%. So compare what each gives together with what it adds to the debt.
- **The tax on profits costs little growth here.** Until 2026-12-29 the model took a study of the whole tax reform of 2017 in the United States, where companies could also write off what they invest at once. The rate alone moved investment half as much (`profit_tax_investment`). What people spend in addition now weighs more than what companies invest less in almost all countries, but the range goes both ways.
- Trained people don't move to better paid kinds of work more often than others, since we found no number for it.

## The whole world at once
All countries run together, month by month. What a country buys less from abroad in one month is missing in the sales of the others in the next.

- **What a country buys less:** part of every drop in spending and investment falls on imports, and so does part of every lost export, because what is sold abroad contains imported parts.
- **Who loses the sale:** the 15 largest buyers of each country's goods are known (`exports_to`). Everything else, services and smaller partners, is about half of exports in a typical country. We spread it over what the others import beyond the known part. That is an assumption.
- **It adds up.** Every dollar not bought is a dollar not sold by someone. The order of the countries doesn't matter.
- **What it looks like.** If all groups in the United States lose 3% of their jobs a year for ten years and nobody else does, GDP after ten years is 15% lower there, 5.6% in Mexico, 5.3% in Vietnam, 5.2% in Cambodia, 3.9% in Canada and 1.5% in Germany. If only Germany does, Czechia is hit most (1.5%), then Hungary (1.1%). No new jobs, pay unchanged, output kept in full, 2027 to 2036. Measured on 2026-12-29. We haven't compared these sizes with a study yet. If every country loses as many, the hardest hit are those where investment is a large part of the economy or that sell much abroad: Taiwan, Qatar and China (about 22% lower each). That comes from our own rule for investment, so don't read the order of countries as a finding. Turkmenistan would come first in that run (34% lower) and fifth when only the United States is hit, but only with the UN's figures (exports 74% of GDP, investment 50%). With the World Bank's (14% and 17%, and household spending set by us to 60%) it falls to 23rd and 149th place. Guyana's figures are of 2005, before its oil. So lists of the hardest hit should leave both out (`HARD_TO_RANK` in `src/contract/ranking.ts`).
- **Why one country is hit harder than another.** `Simulator.contrast` runs each country again with one group of facts of the other: kinds of work, benefits, informal work, finding work, home loans and savings, taxes, exports, investment, spending at home, the share of pay, kinds of business. The mean of what that changes in both directions is the part of the gap that the group explains. Imports take what is left, but never less than the smaller imports of the two. Facts work together, so the parts don't add up exactly: in 87% of the 172 gaps of half a point or more that we tried with random pairs they come within a third. Where they miss it by more than half, the app gives no reason. These are reasons inside our model, not findings about the countries.
- **Left out:** exchange rates, prices on world markets, money sent home by migrants, and companies that move production.
- Where a publisher gives 0 for something no country lacks (household spending in Venezuela), we treat it as missing.

## Compared with real crises
We start the model from the real workforce and unemployment of the first year and draw the losses so that the number of jobs follows what really happened. Then we compare what the model wasn't told. Jobs are fitted, so this says nothing about how many jobs are lost as a result of others.

| Crisis | Jobs | Unemployment, real | Unemployment, model | Miss |
| --- | --- | --- | --- | --- |
| Greece 2008 to 2013 | -23.6% | 27.7% | 27.5% | -0.2 points, fitted |
| Spain 2007 to 2013 | -16.4% | 26.1% | 21.8% | -4.3 points |
| United States 2007 to 2010 | -3.9% | 9.6% | 7.9% | -1.7 points |

How many of those out of work have been so for a year or longer? Nothing was fitted to this:

| Crisis | Before | Then, real | Then, model |
| --- | --- | --- | --- |
| Greece 2013 | 50.4% | 68.9% | 67.5% |
| Spain 2013 | 21.0% | 48.4% | 47.5% |
| United States 2010 | 9.9% | 29.0% | 16.9% |

- **Long unemployment** is close in Greece and Spain. It is far too low in the United States, where the model uses today's chance to find work, 24.5% a month against 9.7% in Spain. In the slump it was probably lower, which the model can't know.
- **Greece moved on 2026-12-29 at 09:51, because its taxes were corrected.** The OECD's figures for 2025 don't split its income taxes yet, and we had read that as no tax on income. Now all its taxes are those of 2024. Tax now falls by 7.9 points (5.7 before, 5.5 really) and debt rises by 19.2 (14.8 before, 20.9 really). Debt is closer, tax no longer fits, so 8 of the 25 figures that can be compared fit instead of 9, three of them because we set them.
- **What this can't show.** With the jobs fitted and the workforce held still, unemployment follows almost by arithmetic. The first table mostly tests how many people give up, the second how fast people find work.
- **Greece isn't an independent test.** We set `return_to_workforce` so that it fits. Before that, with a guess of 5% a month, the model had 11% of the workforce give up and unemployment of only 20%.
- **Spain and the United States come out too low** at the peak and in every other year. Their workforces grew by 3.8% and 1.5%, and those newcomers found no jobs. The model holds the population still, so it can't show that. It explains most of the miss, but not all. In the United States the count of jobs matters too: from 2007 to 2009 they fall by 3.6% in the ILO figure that we give the model, but by 4.2% in the American count (Bureau of Labor Statistics). So the model may have been given too small a loss.
- **Compared by participation**, which leaves out how the population grew: in Greece it fell by 1.5% of its level by 2013 and by 2.1% by 2015. The model has 2.5% and 2.4% giving up.
- **After the peak** the model lets unemployment fall too fast in the United States (4.2% in 2013, really 7.4%), for the same reason.
- **Theft** moves the right way but not at the right time. Greece, from 2008: really 44% more recorded thefts in 2011, but only 15% more in 2013. The model has 16% and 33%, because it follows the number of people without work. Spain by 2013: really 12% more, 22% in the model.
- **Violent crime** rises a little in the model. Really the homicide rate fell by 39% in Spain from 2007 to 2013 and by 21% in the United States. It rose in Greece until 2011, then fell. The study behind this link is barely significant. It only touches the cost of police and prisons.

### Money
In percent of GDP in the first year, or in points: what really happened, the model when a lost job takes its output with it, and the model when output is kept. The jobs follow the real ones in both.

| Real / model / model with output kept | Greece 2008 to 2013 | Spain 2007 to 2013 | United States 2007 to 2009 |
| --- | --- | --- | --- |
| GDP, change | -27 / -20.1 / -7.2 | -7.7 / -14 / -3.9 | -2.5 / -3.2 / -1.2 |
| Spending of households, change | -15.1 / -11.2 / -4.5 | -3.2 / -5.9 / -1.5 | -0.7 / -1.8 / -0.9 |
| Investment, change | -14.9 / -9.5 / -4.7 | -13.6 / -8.7 / -3.7 | -4 / -1.4 / -0.5 |
| Taxes and social contributions, change | -5.5 / -7.9 / -5.9 | -5.9 / -7 / -5.4 | -4.4 / -1.3 / -1.1 |
| Public debt, change | 20.9 / 19.2 / 14.8 | 56.6 / 30.1 / 25 | 20 / 0.8 / 0.7 |
| Inequality (Gini), change | 2.5 / 2.2 / 3.2, fitted | 2 / 1.3 / 2.2, fitted | -0.2 / 0.4 / 0.4 |
| Loans not paid back, change | 25.3 / 6.8 / 6.8 | no record / 4.6 / 4.6 | no record / 1.4 / 1.4 |

- **What we expected for GDP, written before we saw the real series:** a lost job takes only its pay out of what can be produced, so the model should lose clearly less GDP than jobs, about 13% in Greece. If the real loss was larger, that is a miss to report, not a number to tune away.
- **The rule changed after we had seen the series.** The model had 13.2% for Greece, a miss. On 2026-12-29 we changed the rule, for another reason: at 0% output kept, companies without a single worker still made 45% of GDP. Now a lost job takes with it all that was made there. That brings the model closer to Greece, and because we knew the real numbers by then, it is no proof that the model is right.
- **GDP against unemployment.** In a one-off loss of 10% of jobs, GDP falls for each point of unemployment after five years by 1.04% to 1.17% in the United States, Germany, Japan, Greece, Spain and Brazil if nothing of the output is kept, by 0.59% to 0.69% if half is kept, and by 0.27% to 0.68% at our preset of 80%. Studies find 0.61% to 1.02%. So usual slumps look like half of the output kept or a little less, and at our preset the model is far on the low side in Germany, Greece and Spain, and a little in Japan and Brazil. The studies look at usual slumps, not at companies that go on producing without people. Where most work is informal, as in China, India and Nigeria, this says nothing: people take informal work, so unemployment hardly moves while GDP falls.
- **When output kept matters.** Only while people would buy more than companies can make. In the United States, with 10% of jobs lost in 2027, GDP ends 6.2% lower however much is kept, as long as it is half or more, because people buy that much less anyway. If nothing is kept it ends 10% lower. In the first year every step counts: 3.7% lower at 80% kept, 5% at half, 10% at nothing. In Germany benefits and support hold spending up, so there it matters until about 90% is kept: 1.2% lower with everything kept, 5% with half, 10% with nothing.
- **More than 100%.** The dial goes to 200%, where companies make twice of what the lost workers made. That raises what they can produce, not what they sell, because the model has no prices: in reality part of it would make things cheaper, and people could buy more. So from about 80% on GDP hardly moves in most countries. With "Software takes the desk work" it ends 5.8% lower in the United States and 1.1% lower in Germany, at 80% as at 200% (measured on 2026-12-29).
- **What is left of the miss.** With nothing of the output kept, Greece still lost a third more than the model says. In Spain and the United States the real loss lies between the model's two numbers, which are far apart. Investment is too low in all three. Bad loans in Greece rose almost four times as much as here. They fitted better (10.9 points) while falling home prices alone made people outside the United States stop paying, but a study of five European countries doesn't support that, so we follow the study and keep the miss. Part of it may be loans to companies, which the model leaves out except for those on offices.
- **Why.** In 2008 a financial crash and falling sales destroyed the jobs. Here it is the other way round: jobs go because companies need fewer people. So profits rise in the model if companies keep up their output, while really they fell by 13% of old GDP in Greece and stood still in Spain. **The model doesn't show a slump like 2008.** It shows job losses that companies choose.
- **Public debt** rose far more, because states rescued banks, spent against the crisis and had deficits before. The model leaves that out.
- **Tax** falls too much in Greece (7.9 points instead of 5.5) and somewhat too much in Spain, but less than a third as much as it really did in the United States. We haven't found out why.
- **Inequality** was far too strong at first (+19 points for Greece), because the model compared single workers and not households, and counted every dollar of profits. `household_sharing` and `profits_in_inequality` are chosen between Greece and Spain, so those two prove nothing. For Greece the target itself is unsure: inequality rose by 2.5 points at the World Bank, which divides a household's income by its members, but by only 1.4 at Eurostat, which takes into account that people who live together need less each. Both use the same survey. Eurostat names it after the year of the interviews, which ask for the income of the year before, so its 2009 to 2014 is compared with the World Bank's 2008 to 2013. The World Bank's handbook says that its year is the year of the income, and only then do the two move together from year to year. By the years as they are printed, Eurostat's rise is 1.0. In Spain the two are close (2.0 and 2.3). Measured by Eurostat's figure, the model makes inequality in Greece rise too much. No single `household_sharing` fits both countries then, so it stays at 0.15. In the United States, to which nothing was fitted, the model has a small rise where there was a small fall. Counting profits in full had another fault: when profits fell with GDP, the gap between rich and poor closed while many were still out of work. In Greece all income that isn't pay, profits among it, fell between 2008 and 2013 by 13% of the GDP of 2008 (ours, from `labour_share` and `gdp`), and published inequality still rose. One weakness: the rule was chosen in crises in which this income fell, and it also makes the gap smaller where profits rise, as in Germany.
- **Not compared:** homes, home loans and benefits, for which records are missing. The first year's figures are used where there are some, all others are of today.

The app calculates the same figures itself for "How it works" (`src/engine/compare.ts`), from the data in use. Repeat them here with `node scripts/build-data/compare-episodes.mjs`. Measured on 2026-12-29 at 09:51, with general government tax and spending and after the corrections of that morning.

## What we simplified, and what is lost
| Simplification | What is lost |
| --- | --- |
| Flat baseline | real growth, which would soften or hide the losses |
| One firm for each kind of business | who goes bankrupt, regional and small-firm effects |
| The state doesn't react by itself (no cuts, no rescue), only through one of the six answers | the choice that decides many real crises |
| Prices don't fall except pay and homes | cheaper goods, which would help those with income |
| Exchange rates, interest rates and central banks are left out | their cushion, or for poor countries their added shock |
| New state debt costs today's interest (`interest_rate_debt`), and the model has no inflation | in Turkey (16%), Egypt (11%) and Brazil (10%) a large part of the interest only makes up for rising prices, so new debt grows too fast there |
| What a country imports is worked out as what is left when the parts of its GDP are added up, not read from its trade figures | in countries where the published parts don't add up to 100%. In 7 of the 180 countries that can be simulated they miss by more than 10 points, most in Mauritania and Iran, and there the loss is too large or too small |
| Taxes on profits fall and rise with profits, also where they are really taxes on oil | Nigeria is the only country where a large loss of jobs lowers the state's debt: 44% of its taxes are on profits, which rise when wages fall away |
| Couples aren't modelled, only the measured drop in spending, which includes a partner's pay | who is hit twice |
| Where a country has no evidence of its own, the effect comes from others, mostly rich countries | how work, family and informal jobs cushion a loss in poor countries |
| Half of any extra profit reaches the owners (`profit_payout`), and they spend half of that | how much really reaches them. Our own judgement, from 30 to 80%. Where households spend about as much as before the shock, it decides whether that is a little more or a little less |
| Drawn jobs fill no faster than people there usually find work, and stay open when almost nobody is left without work | companies that pay more to find people, and people who come from abroad |
| Jobs come back only if you draw them, or if customers or lower pay bring them back | the recovery most countries see. The unemployment line stays high longer than it would |
| Nobody drifts out of the workforce for good because they were out of work for long. In Greece and Spain participation doesn't show it, in the United States it fell, partly because people got older | people who give up for good in some countries |
| `lasting_pay_loss` cuts pay at once for everyone who finds a job. The studies measure it 3 to 6 years later, for people with long service, and it includes time out of work | pay falls somewhat too much |
| The drops in spending come from studies of food | other spending may fall more |
| We don't know how strongly people with informal work hold pay down (`informal_still_looking`) | a lot where most work is informal. In the opening story the GDP of Nigeria ends 2.3% lower if they don't, 4.4% if half of them do, which is our default, and 5.4% if all do |
| Early deaths, illness and crime use studies of mostly long-serving workers in mass layoffs | people with short or informal jobs may be hit less or more |
| After a layoff people move down a little more often than up, and nobody at work changes the kind of work | The first is measured, the second isn't true: people at work move up the ladder. So those out of work still gather a little where pay is low. With as many new jobs as lost ones this lifts average pay by less than 1% in every country (`more-work.test.ts`). Average pay still ends 2.3% higher in the United States and 1.4% in Sweden in that story, for another reason: with that many new jobs fewer people look for one than at the start, so pay rises. Until 2026-12-29 it was 3% in the United States and 3.7% in Sweden, because by a rule of ours hardly anyone moved up |
| Places other than work are empty at the start | comparison with those already ill or in prison |

## Where the model ends
The studies behind the model looked at normal times and at real crises. The worst that we compare it with is Greece: from 2008 to 2013 jobs worth 21.8% of its workforce disappeared (`data/episodes/labour.csv`). Once more jobs than that are missing in a run, whether people fell back on informal work or not, `Run.beyond` says from which month on, and the app has to say so. The numbers still add up there, but nobody has ever measured whether people, banks or states act that way.

## How sure we are: the range
`src/engine/range.ts` runs the same scenario 200 times. Each time every effect gets a strength between its low and its high, mostly near our best guess (a triangular distribution), independent of the others. The rows of an effect for several income bands move together. The draws depend on the country and the effect, not on the curves, so the band doesn't flicker while someone changes them. In every month 9 of 10 runs lie inside the band. The main line is always inside, because the band is widened where it isn't.

Then each effect is moved alone to its low and its high. The three that move a line most, on average over all months, are its drivers.

- The band is lopsided. In the opening story, GDP of the United States ends 5.8% lower, and the band goes from 1.6% to 12.2% lower. Bad loans, less lending and less investment feed each other, so strong effects add up to more than weak ones take away. The band is widest where investment is a large part of the economy: China 2.5% to 24%.
- It isn't a probability. Most ends are our own judgement, effects are drawn as if they had nothing to do with each other, facts are taken as exact, and what the model leaves out is missing.
- Evidence borrowed from richer countries reaches down to no effect in poorer ones. An equivalence keeps its range, because zero would make it the strongest effect of all.
- The whole world has no band. 200 world runs would take minutes.
- The chance of unrest keeps the range of its own.

## Checks
People conserved every month and place. No shock is flat and nobody moves. Fewer jobs never improve debt, homes, inequality or unrest. Pay and profits add up to GDP. Causes add up. Tax, support and balance add up. Output kept at 100% leaves capacity unchanged while demand falls. 10% loss is more than ten times as bad as 1%. Same input, same run. Every effect that moves a run is named by a cause and in this document. Under 50 ms for a country. In the built app in Chromium on a busy Mac, a country took about 8 ms and the whole world 1.7 to 1.8 s, 2.6 s the first time (2026-12-29). Unemployment is compared with three real crises, see above.
