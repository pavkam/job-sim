# Pay for each kind of work

**A design (task 1266). It stands [behind the switch](#in-a-run) of the new rules, off in the app.** It would replace the wage curve of [Pay](pay.md) behind the switch of the new rules. It rests on [what was read about care](../research/care_work.md) and on [supply and demand](../research/supply_demand.md). But for that section, all runs here are [a trial](../../scripts/docs/pay_by_kind_trial.mjs) with the people by occupation of the United States. Everything else in it is **invented**, so it shows the shape, not a country.

## In plain words

When shops close, people from shops look for other work. Many of them can look after old people within weeks. None of them can be a nurse soon. So more people ask for work as a carer. Carers keep their jobs, but a new carer is offered less, and over the years all of them earn less. Pay of nurses hardly moves.

Today doctors, nurses, teachers, carers, police and soldiers are one group with one pay. A crowd that looks for care work lowers the pay of doctors. That is wrong.

## Which kinds, and who can do them

The group *care* is split into four, by [the occupations](../../data/taxonomy/occupations.csv) that the tables already have for 180 countries, with people and pay:

| Kind | Occupations | Who can start |
| --- | --- | --- |
| **Carers and child care** | care workers and childcare | anybody with the same schooling or more, within months |
| **Nurses and teachers** | nurses and midwives, health technicians and assistants, teachers | only who was trained for it, some years |
| **Doctors** | medical doctors | only who was trained for it, many years |
| **Police and soldiers** | police, fire and security workers, armed forces | who the state takes in |

The other seven groups stay on the screen. Inside, a group is cut in two where it holds work of two levels of schooling: shop assistants and cleaners, builders and labourers, managers of a restaurant and of a bank. Two things say who can move where:

- **Schooling:** the four levels of the international list of occupations (ISCO-08). Down or level at once. Up only after the time that the training takes. The levels are coarse: by them a cleaner can't be a carer at once, though in life some can.
- *Where it lives:* a kind of work is a group and a level, worked out from the first digit of the ISCO code of [the occupations](../../data/taxonomy/occupations.csv). Facts by occupation add up to it. What is published only by group is shared out by the people in it. That makes [16 kinds](../../src/engine/model/kindsOfWork.ts) in place of 8 groups. Pay by occupation says only how the pay of a group is spread over its kinds, since it may come from another survey. They are used behind the switch only, and the time of a run is measured before anything is built on it (the architect's ruling).
- **A closed door:** some work needs a licence, whatever else somebody has learned. An engineer has the schooling of a nurse and may not nurse. Which occupations are closed, and for how many years, has to be a fact. The levels don't say it. Hardly any kind is closed as a whole: in Germany 97% of the people in teaching, nursing and medicine are in closed work, in France 32%, because France doesn't list its teachers. So a kind has an *open part*, and who comes from elsewhere can only start there. No threshold is needed.

## The rule

Everything is a share of the pay of that kind at the start, after prices. $k$ is a kind of work.

**1. What people have without this job.** Benefits $b$ by the law of the country, and the worth of their time $z$. $z$ is a part $\zeta$ of what a job pays beyond benefits, $z = \zeta\,(1-b)$: otherwise nobody would work where benefits are high, and they do. And the chance $f$ a month to find a job, with the pay $v$ that it brings. If a job ends with the chance $s$ a month and $r$ is the return people ask for a month, that is worth

$$
x_k = \frac{(b+z)(r+s) + f_k\,v_k}{r+s+f_k}
$$

$v_k$ is the pay in all the kinds where they look, by how many find work in each. So a carer whose neighbours could all go to shops loses when shops stop hiring.

**2. What a filled place earns more.** $y_k$ is what a place earns with somebody in it, less all that it would save without them. It lies above pay, or nobody would hire.

**3. They share the gain.** Both sides know what they have without each other, and split what is above it:

$$
w_k = x_k + \beta_k\,(y_k - x_k), \qquad \beta_k = \frac{1 - x_k^0}{y_k^0 - x_k^0}
$$

$\beta$ isn't a number that we choose. It is what the pay of the start says. (That is the bargain of Nash, as in the work on search by Diamond, Mortensen and Pissarides.)

**4. When it reaches people at work, and this has two ends.** A new job starts at $w_k$. Who has one already is asked for less only as far as [pay in money ever falls](money.md): up to the usual yearly rise nobody gets less money than before, and beyond it a part of the cuts never comes (`pay_never_cut`, 0.28).

- **At one end pay is agreed anew once a year** for everybody, within that limit.
- **At the other only who starts a new job gets the new pay.** Both sides keep to what they agreed for as long as neither would rather leave. Then the average follows as jobs change hands.

Both go on the table. Neither needs `pay_adjust_months`.

**5. Who looks where.** In a normal year as many go from one kind to another as come back (`downgrade_share`, 0.44 in the United States). When a kind becomes worth more than another, by its pay and by the chance to get in, more look there, by $e^{\theta\,(\text{worth}_h - \text{worth}_k)}$. $\theta$ is a number that theory leaves open: 4, between 2 and 9, fairly sure (task 1754). It rests on who moved between 120 occupations in Germany within five years (4.8 with a standard error of 1.3, and 4.0 with 2.5) and on American studies of pay (1.5 to 4), all in [how people choose](../research/choosing_work.md). About 7 is found only between employers, and that is another choice, as is [leaving one's own work](equations.md#when-people-stop-working-for-themselves). In a run pay in care moves by at most 0.2 points between 2 and 9 in the United States, Germany, Brazil and India. The trial had 2 to 10: there it moves the pay of new carers by half a point, and that of simple work without training by two and a half. Below their schooling people look only once it is worth more than their own kind, then as readily as elsewhere, by how many work there. Where people look and what they find there is worked out in one go: by last month's chances a crowd would run into a full kind and back, for ever.

**6. What stops pay.**

- **The law's minimum** ends the bargain for those below it, not for the average. Where it lies above what a place earns, nobody is hired there, and [the place goes](workplaces.md). With pay spread as in `pay_spread_within` ($\sigma$), a mean $w$ and a minimum $F$, the average that is paid is $F\,\Phi(a) + w\,\Phi(\sigma - a)$ with $a = \ln(F/w)/\sigma + \sigma/2$. **It counts for an hour and only for whom it reaches.** It is set for a full week, so it is held against pay over the hours that people work (`hours_by_occupation`, `full_time_hours`). Informal jobs pay what both agree on: with $\iota$ their part of the kind (`informal_employees_by_isco`) the average is $\iota\,w$ and $(1-\iota)$ of the average above. Where nobody has counted them it reaches all, so then it holds up pay by the most that it can. That who pays informally pays less than the minimum is our reading, the surveys don't say it.
- **The state** sets the pay of the people that it employs. There more hands don't lower pay. They fill empty places sooner. Where it only pays the bill, as public insurance does in the United States, the company sets the pay of its carers. A crowd lowers it there too, and the company keeps the difference until the state lowers its price. When the state must save, it does so by [its own rule](state-answers.md), with fewer places or lower pay.
- **Agreements** of unions and employers (`agreement_coverage`) are left out and named: we don't know how they answer.

**Who pays whom.** What new workers get less stays with the business that hires them, the same dollar. What it does with it, a lower price or a higher profit, is for [the price of each kind of business](#what-is-not-here).

## What the visitor sees

**A band between the two ends, and no line in it.** Both open points, what a place earns above pay and when new pay reaches people at work, are run at their ends. New carers earn 4 to 13% less in the trial. A line in the middle would look like something that we know. In words: "Carers keep their jobs, but new ones earn less. How much less, we can't say closer than this."

**Nurses, teachers, doctors and police get no zero.** Here nothing moves their pay only because the state's budget and [the need for them](#what-is-not-here) aren't in the rule yet. Until they are, the app writes "not worked out yet" beside them, never "stays the same".

## The wage curve becomes a test

From 1 and 3, with $u = (r+s)/(r+s+f)$, about the share out of work:

$$
\frac{d\ln w}{d\ln u} = -(1 - b - z)\,\frac{(1-\beta)\,u}{\beta + (1-\beta)\,u}
$$

It lies between 0 and $-(1-b-z)$, and the facts of the country say where. Today −0.1 is put in (`wage_curve`). Here it has to come out. With $b+z = 0.6$ and 6% out of work:

| What a place earns above pay | 5% | 15% | 40% | 67% |
| --- | --- | --- | --- | --- |
| Part of the gain that workers get | 37% | 16% | 7% | 4% |
| Slope by the formula | −0.04 | −0.11 | −0.20 | −0.25 |
| Slope in the trial, after ten years | −0.06 | −0.12 | −0.19 | −0.22 |

Studies find −0.07 to −0.2. So the last fails and the first is a little weak.

**What a place earns above pay hangs on how long it stays empty.** Machines and rooms are paid for. When somebody leaves they stand idle, but only until somebody new comes, just as who leaves is without work only until they find some. So what both sides share is what a filled place earns above what it brings its owner empty:

$$
y - 1 = \frac{(r+s)\,(n + c/d)}{r + s + 1/d}
$$

$n$ is all that a place earns and doesn't pay out, $c$ the cost of filling it, both as a part of a month's pay, and $d$ the months that it stays empty. Filled at once, only the cost of hiring is left to share. If nobody ever came, it would be all that isn't pay, 67% at a labour share of 60%. Until 2026-12-31 we ran those two as the ends. The second is no real place: with $d$ from one to three months a place earns 5 to 7% above pay in shops in the United States, not 64%. $d$ is a fact, open places over hires in a month, and research has been asked for it.

## What the trial shows

7% of all jobs outside care go within two years. No job in care goes, and nobody buys more because work got cheaper: that isn't in this rule. Pay after four years, in %. The yearly row is without the limit on cuts in money:

| | A place earns 5% above pay | 15% | 40% |
| --- | --- | --- | --- |
| New carers | −3.9 | −8.4 | −13.1 |
| All carers, only new jobs at the new pay | −2.1 | −4.6 | −7.3 |
| All carers, pay agreed anew once a year | −3.8 | −8.2 | −12.9 |
| New in shops and kitchens | −4.0 | −8.5 | −13.3 |
| Nurses, teachers, doctors, police | 0 | 0 | 0 |

- **Carers lose pay though no job of theirs is lost.** This is what the user expects. It comes from who can do the work, and nothing in the rule knows the word care.
- **It is the crowd that does it.** If only shops, offices, factories and trades lose 15%, new carers are offered 12.2% less at a gain of 15%. If nobody could change their kind of work, nothing.
- **Closed kinds don't move at all.** That is too clean. Their own reasons aren't in the trial: the state's budget, fewer patients who can pay, nurses who take other work.

## Tests held apart

The [American states from 2007 to 2011](../research/care_work.md#our-own-look-at-the-slump-of-2008): pay of the newly hired, for each 1% of other jobs lost. The trial at a gain of 5, 15 and 40%:

| Work | Records | Trial |
| --- | --- | --- |
| Care at home | 1.0 (0.1 to 2.0) | 0.6 / 1.2 / 1.9 |
| Child care | 0.5 (0.1 to 0.8) | the same as care at home |
| Shops, restaurants | 0.5 (0.1 to 0.9 and 0.8) | 0.6 / 1.2 / 1.9 |
| Hospitals, homes for the old | 0.1 (−0.3 to 0.6) | 0 |

The order is right: what one can start soon falls, what needs training doesn't. The size is **neither passed nor failed** before a run with the country's own facts. If the gain is 15% or more, shops, restaurants and child care fall too much. Nothing is tuned to these records.

**With the facts of the United States**, when 7% of all jobs outside care go within two years (month 48), by how long a place stays empty:

| Work | Records | At once | 1 month | 3 months | For ever |
| --- | --- | --- | --- | --- | --- |
| Care workers | 1.0 (0.1 to 2.0), child care 0.5 (0.1 to 0.8) | 0.50 to 0.61 | 0.55 to 0.66 | 0.63 to 0.77 | 1.6 to 3.2 |
| Shops, restaurants, trained on more than the spot | 0.5 (0.1 to 0.9 and 0.8) | 0.53 to 0.67 | 0.60 to 0.76 | 0.71 to 0.94 | 1.7 to 3.7 |

"For ever" fails. We saw that first and then found why in theory, so this slump is no untouched test of that point any more. What is left of the test: once $d$ is known from its own source, the numbers have to lie in the ranges. That jobs in care at home grew by 25% is no test of this rule: it needs [need by age](#what-is-not-here).

## What changes in the engine

| Today | With the switch on |
| --- | --- |
| `wage_curve` | goes, and becomes a test |
| `pay_adjust_months` | goes. Jobs that change hands set the pace |
| `labour_demand_elasticity` | not here. Companies answer pay by [their best mix](workplaces.md), 1044. Never both |
| `lasting_pay_loss` | stays. It is what a person loses with their place in normal times. The slump comes on top through $w$ |
| `downgrade_share` | stays, as who looks elsewhere in a normal year |
| `upward_moves` | goes. Schooling and closed doors say it |

## Facts it needs

| Fact | Do we have it |
| --- | --- |
| People and pay by occupation, benefits, months of benefits, chance to find a job, minimum pay, spread of pay | yes |
| The part of a kind that the state employs | only for all work together (`public_sector_share`), by kind it is asked for (1359) |
| Profit after the cost of capital, by kind of business | [capital cost](../research/capital_cost.md), to be worked out by kind of work |
| Which occupations are closed by law, and years of training | [read](../research/closed_work.md) for 34 countries (`training_years_by_law`). A course of less than a month closes nothing. Where somebody looked and found it open, `work_open_by_law` says so. That alone doesn't let a country use the rule: wherever anybody looked, the law closes the work of doctors, so a country without any closed work hasn't been looked at in full. What nobody has listed counts as open, so the open part is the most that it can be: teachers in France and the United States |
| Cost of hiring somebody, in months of pay | 3.6 for trained work, 0.7 for what is learned on the spot ([the two effects](../../model/effects/hiringCosts.ts)), both with [wide ranges](../research/closed_work.md) |
| What free time is worth to people out of work, $\zeta$ | open, a behaviour number with a range. From 0 to two thirds the slope goes from −0.12 to −0.09 |
| Hours by kind of work, and whom the minimum reaches | [read](../research/hours_and_minimum.md): hours in 139 countries, else a marked guess, and informal employees in 105 |

## Proofs it must pass

1. **PK1** Without a shock no pay moves, in any kind and month, and nobody gets lost between kinds.
2. **PK2** More people out of work never raise the pay of the newly hired in the kinds they can do.
3. **PK3** Near the start the slope is the one of the formula above.
4. **PK4** Pay lies between what people have without the job and what the place earns.
5. **PK5** If a kind loses jobs that nobody there can leave for care, nothing in care moves. If all can, new carers earn less.
6. **PK6** A crowd without the licence doesn't lower the pay of a closed kind.
7. **PK7** Pay of who keeps their job never falls faster than [pay in money can](equations.md), at both ends (P2).
8. **PK8** No one is paid below the law's minimum. A higher minimum never lowers the average. Where it reaches only a part, the others are paid what they agree on, as 200,000 people drawn one by one show, and it may be more than a whole kind earns on average.
9. **PK9** Where the state sets all pay of a kind, the crowd doesn't move it.
10. **PK10** What new workers get less is what their employers pay less, the same dollar.
11. **PK11** Two kinds that are alike in everything move alike, and one kind cut in two gives the same as before.
12. **PK12** After a slump nobody runs there and back from kind to kind, and what people find doesn't hang on what they believed before.
13. **PK13** After a slump that ends pay moves less from decade to decade.
14. **PK14** A kind that is open in part takes people as an open and a closed kind side by side do.
15. **PK15** In a normal year as many come to each kind as leave it, however much of it is closed.

All of them hold for the [function alone](../../src/engine/model/payOfWork.ts), in up to 200 drawn markets. It isn't tied into a run. The [trial](../../scripts/docs/pay_by_kind_trial.mjs) was written apart from it and goes by last month's chances. The two are within 0.13 points of each other in twelve cases.

## Beside a run

The first step reads a run and changes nothing in it ([payBeside.ts](../../src/engine/model/payBeside.ts)): who looks for work each month by their old group, and which places are filled. The rule says what each kind of work then pays. The story is *AI stops improving* with all output kept, under today's rules, in a country alone. Care workers, guards and police are one kind here. In %, over all ends of what is open:

| After 5 and 10 years | Jobs | New ones are paid, a place filled at once | Empty for 1 month | 3 months | All are paid, 0 to 3 months | Came in from other work, net, of those there at the start |
| --- | --- | --- | --- | --- | --- | --- |
| United States | −3, −1 | −5 to −6, −6 to −8 | −5 to −6, −6 to −9 | −6 to −7, −7 to −10 | −2 to −6, −4 to −10 | 13 to 19, 45 to 60 |
| Germany | −3, −1 | −1, −2 | −1, −2 | −1 to −2, −2 to −3 | 0 to −1, 0 to −2 | 6 to 8, 20 to 24 |
| Brazil | −2, +1 | −1, −1 to −2 | −1, −1 to −2 | −1, −1 to −2 | 0 to −1, 0 to −2 | 5 to 6, 21 to 23 |
| India | 0, +4 | −2, −2 to −3 | −2, −3 | −2 to −3, −3 to −4 | 0 to −2, −1 to −3 | 9 to 10, 31 to 35 |

- **Few jobs go and pay falls, because others come in.** If nobody changed their kind of work and places filled at once, new carers in the United States would be paid 2% less after five years and 1% less after ten, in Germany nothing.
- **In the United States it is most.** Jobs change hands three times as often there as in Germany, and many more are out of work than before.
- **What the law closes:** our records close no work of care workers in these four. In the United States the law asks some aides for training, by who hires them. Closed are doctors and nurses, in Germany teachers and electricians too. Of the work with a degree in care 31% is closed in the United States, 97% in Germany, 21% in Brazil and 17% in India. Over ten years more people leave that work than come in.
- **In India most of this kind are guards and police**, 1.1 of 1.4 in a hundred at work. So its row says little of care.

*What it can't say yet:* who employs whom, so the state sets no pay here and nothing is shown for teachers and nurses. Informal work isn't counted among what people have without this job, though in India and Brazil it is what they fall back on. The jobs of the run have answered today's wage curve already. And who changes work goes by this rule, not by the run's own.

## In a run

With `payOfWork` in the switch the kinds of work set the pay of the eight groups, month by month ([groupPay.ts](../../src/engine/model/groupPay.ts)), and the wage curve and `pay_adjust_months` are out. A group is paid what its kinds are, each by who works there now. The rest of the run is as before: what somebody is paid less their employer keeps, and how many companies hire because pay fell still follows `labour_demand_elasticity` until [companies choose their best mix](workplaces.md). The same story. Care here is the whole group of work, with nurses, doctors, teachers, police and care workers together, so the row says nothing of nurses alone. Its pay after 5, 10 and 15 years, and people out of work after 10, in %:

| | Pay in care, today's curve | By kind of work, moving least | Moving most | Out of work, today's curve | By kind of work |
| --- | --- | --- | --- | --- | --- |
| United States | −10, −14, −16 | −3, −8, −11 | −9, −14, −16 | 15.9 | 15.9 to 17.2 |
| Germany | −10, −14, −15 | −1, −3, −4 | −3, −6, −8 | 15.8 | 17.2 to 17.7 |
| Brazil | −8, −12, −14 | −2, −6, −9 | −4, −8, −11 | 12.0 | 12.7 to 12.9 |
| India | −11, −15, −16 | −6, −12, −14 | −9, −14, −15 | 5.7 | 5.8 to 5.9 |

*Moving least:* a place stays empty for 0.8 months, a pay stands until a new job begins, free time is worth two thirds of what a job pays beyond benefits, people turn by 2. *Moving most:* a place stays empty for three months, all pay is agreed anew each year, free time is worth nothing, people turn by 10. That was before $\theta$ was read (1754). Runs since then go from 2 to 9, which changes pay in care by 0.2 points at most. How long a place stays empty is a fact by now (task 1554), about 0.8 months in the United States and 2.3 in Germany, and the engine will read it. It matters little: from 0.8 to 3 months pay in care falls by at most 1.3 points more.
- **One curve for all countries gave Germany the pay cuts of the United States.** By its own facts pay there falls by a tenth to a half of that: 0.4% of jobs end in a month, in the United States 1.1%, and who has none gets 46% of their pay, there 14%. So more people stay out of work, and profits rise by less.
- **34 of 180 countries have every fact for it.** The others lack one, most often which work their law closes. **In 8 countries the minimum can't be right beside the pay**: whom it reaches would earn more than all people of a kind of work together. There the rule can't be set up and says so. Luxembourg is the one of them that has every fact. The others are Egypt, Honduras, Liberia, Montenegro, New Caledonia, New Zealand and Venezuela. Where it comes close to that, what people would agree on without a law comes out far too low: a quarter to a half of what is paid, in some work in Egypt, Lesotho, Montenegro, Trinidad and Tobago and Venezuela. None of them has every fact yet. Before they can use the rule, their minimum or their pay has to be looked at. Before pay counted by the hour and informal jobs apart it was 33, France, the United Kingdom, Mexico and Nigeria among them.

**One table says who moves where**, and both the run and the rule go by it. Whoever takes a place in another kind of work belongs there from then on. So who looks for work in a kind is who belonged there at the start and came in since, less who works there. Before, the rule moved people whom the run left where they were, twice as many out of farming in the United States as work there. That changed who pressed on care, but hardly how many: how many look for work was always the run's. So when it was mended pay in care fell by up to half a point more in three of the four countries, and by up to 1.2 points more in India.

**Only who has an employer is counted.** Nobody hires who works alone, and none of their jobs ends. So under the [rule for own work](equations.md) staff, hires and the chance that a job ends are all counted over people with an employer. Before, those who work alone counted as at work, so too few seemed to be hired and pay moved too slowly. "AI stops improving", all new rules with it, pay in care after 5, 10 and 15 years in %, before and after:

| | Moving least, before | After | Moving most, before | After |
| --- | --- | --- | --- | --- |
| United States | −4.7, −9.5, −11.7 | −5.0, −9.9, −12.1 | −14.0, −16.4, −16.9 | −14.4, −16.9, −17.4 |
| Germany | −1.2, −2.6, −3.6 | −1.3, −2.8, −3.8 | −5.4, −6.8, −7.1 | −5.6, −7.0, −7.4 |
| Italy | −1.2, −1.9, −2.5 | −1.2, −2.0, −2.7 | −2.3, −2.8, −3.2 | −2.5, −3.0, −3.5 |
| Poland | −1.7, −3.2, −4.4 | −1.8, −3.4, −4.6 | −5.2, −7.2, −8.0 | −5.5, −7.5, −8.4 |
| Brazil | −4.5, −8.1, −10.2 | −4.8, −8.8, −11.1 | −6.9, −10.0, −11.6 | −7.8, −11.0, −12.7 |
| India | −9.3, −11.1, −11.7 | −11.8, −14.5, −14.9 | −9.9, −10.9, −10.9 | −13.7, −15.1, −15.2 |

People out of work move by at most 0.1 points. GDP moves by at most 0.1 as well, but for India, where it is 0.7 to 1.2 points lower after five years and the same after ten.

**The minimum by the hour, and for whom it reaches.** Before and after, the same story, pay in services after 5, 10 and 15 years in %. In care it moves by at most 0.3 points, people out of work and GDP by at most 0.1. Italy, India, Greece, Romania and China move by at most 0.1 in services too.

| | Moving least, before | After | Moving most, before | After |
| --- | --- | --- | --- | --- |
| United States | −5.2, −9.3, −11.4 | −5.2, −9.5, −11.6 | −14.6, −16.6, −17.1 | −14.8, −16.8, −17.4 |
| Germany | −1.3, −2.7, −3.3 | −1.5, −3.0, −3.8 | −3.9, −4.7, −5.0 | −5.2, −6.2, −6.5 |
| Spain | −2.5, −4.1, −4.9 | −2.6, −4.4, −5.2 | −4.3, −4.4, −4.8 | −4.8, −4.9, −5.3 |
| Poland | −4.3, −5.8, −6.9 | −4.4, −5.9, −7.0 | −7.4, −9.5, −10.3 | −7.7, −9.9, −10.7 |
| Brazil | −5.2, −9.0, −10.9 | −5.3, −9.1, −11.0 | −5.3, −7.4, −9.3 | −5.6, −7.7, −9.6 |
| France | can't run | −3.2, −4.3, −4.9 | can't run | −5.5, −6.2, −6.4 |

Many in services work short weeks. So the minimum seemed to hold up their pay more than it does, most of all in Germany.

- **PG7. Who works alone changes nothing in what the others are paid**: three times as many of them beside the same staff and the same people without work, and pay is the same to nine digits. Identity. **PG8. Without a shock nothing moves** with own work on either, to the last bit. Identity. Both in [groupPay.test.ts](../../src/engine/proofs/groupPay.test.ts).

**One thing is open, so it stays off: how large the loss of a laid-off person is.** `lasting_pay_loss` is what they lose with their place in normal times, and a slump comes on top through what new jobs pay. That counts nothing twice. But it was measured over years with slumps in them, so a part of one may sit in the number.

## What is not here

- **What cheaper work does to prices and buyers** is task 1267. Until then $y$ stays as it is after prices. When a kind of business has to sell cheaper, $y$ falls and pay with it.
- **How many need care** is task 1268.
- **People who leave the workforce** follow the engine's own rule. In the trial nobody leaves, so its pay falls a little too much. The young who choose another kind of work, and the old who retire, aren't there either: without them pay takes decades to settle.
- **People at work who look for something better** don't move until their job ends. In a slump that matters little, in a boom it does.
- **Places in schools.** Who is trained comes only after years, and how many places there are isn't known yet.
