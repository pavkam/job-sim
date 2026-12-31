# Pay for each kind of work

**A design (task 1266), read [beside a run](#beside-a-run) so far, and in no run yet.** It would replace the wage curve of [Pay](pay.md) behind the switch of the new rules. It rests on [what was read about care](../research/care_work.md) and on [supply and demand](../research/supply_demand.md). But for that section, all runs here are [a trial](../../scripts/docs/pay_by_kind_trial.mjs) with the people by occupation of the United States. Everything else in it is **invented**, so it shows the shape, not a country.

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

**5. Who looks where.** In a normal year as many go from one kind to another as come back (`downgrade_share`, 0.44 in the United States). When a kind becomes worth more than another, by its pay and by the chance to get in, more look there, by $e^{\theta\,(\text{worth}_h - \text{worth}_k)}$. $\theta$ is a number that theory leaves open. Between 2 and 10 it moves the pay of new carers by half a point in the trial, and that of simple work without training by two and a half. Below their schooling people look only once it is worth more than their own kind, then as readily as elsewhere, by how many work there. Where people look and what they find there is worked out in one go: by last month's chances a crowd would run into a full kind and back, for ever.

**6. What stops pay.**

- **The law's minimum** ends the bargain for those below it, not for the average. Where it lies above what a place earns, nobody is hired there, and [the place goes](workplaces.md). With pay spread as in `pay_spread_within` ($\sigma$), a mean $w$ and a minimum $F$, the average that is paid is $F\,\Phi(a) + w\,\Phi(\sigma - a)$ with $a = \ln(F/w)/\sigma + \sigma/2$.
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

**What a place earns above pay is the open point, and it has two ends.** If the business can't use its machines and rooms for anything else, their whole cost is part of what is shared: that is the high end, up to all that isn't pay, 67% at a labour share of 60%. If it can let or sell them at once, only the profit after the cost of capital and the cost of hiring is shared: the low end. Both follow from facts of the country. Every table shows both and no line between them.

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

The order is right: what one can start soon falls, what needs training doesn't. The size is **neither passed nor failed** before a run with the country's own facts. If the gain is 15% or more, shops, restaurants and child care fall too much. Nothing is tuned to these records. That jobs in care at home grew by 25% is no test of this rule: it needs [need by age](#what-is-not-here).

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
| Which occupations are closed by law, and years of training | [read](../research/closed_work.md) for 34 countries (`training_years_by_law`). A course of less than a month closes nothing. What nobody has listed counts as open, so the open part is the most that it can be: teachers in France and the United States |
| Cost of hiring somebody, in months of pay | 3.6 for trained work, 0.7 for what is learned on the spot ([the two effects](../../model/effects/hiringCosts.ts)), both with [wide ranges](../research/closed_work.md) |
| What free time is worth to people out of work, $\zeta$ | open, a behaviour number with a range. From 0 to two thirds the slope goes from −0.12 to −0.09 |
| Hours by kind of work, and whom the minimum reaches | **no** (1360). The minimum is for a full week, pay by occupation for the hours people work. In 37 of the 117 countries with all other facts it lies above what a whole kind of work earns, so the rule [can't be set up](../../src/engine/model/payOfWorkOf.ts) there |

## Proofs it must pass

1. **PK1** Without a shock no pay moves, in any kind and month, and nobody gets lost between kinds.
2. **PK2** More people out of work never raise the pay of the newly hired in the kinds they can do.
3. **PK3** Near the start the slope is the one of the formula above.
4. **PK4** Pay lies between what people have without the job and what the place earns.
5. **PK5** If a kind loses jobs that nobody there can leave for care, nothing in care moves. If all can, new carers earn less.
6. **PK6** A crowd without the licence doesn't lower the pay of a closed kind.
7. **PK7** Pay of who keeps their job never falls faster than [pay in money can](equations.md), at both ends (P2).
8. **PK8** No one is paid below the law's minimum. A higher minimum never lowers the average.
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

| After 5 and 10 years | Jobs | New ones are paid | All are paid | New ones, if nobody changed their kind of work | Came in from other work, net, of those there at the start |
| --- | --- | --- | --- | --- | --- |
| United States | −3, −1 | −5 to −28, −6 to −34 | −2 to −25, −4 to −33 | −2 to −10, −1 to −5 | 13 to 19, 45 to 60 |
| Germany | −3, −1 | −1 to −8, −2 to −11 | 0 to −7, 0 to −11 | 0 to −2, 0 | 6 to 8, 20 to 24 |
| Brazil | −2, +1 | −1 to −7, −1 to −10 | 0 to −6, 0 to −10 | 0 to −1, 0 to +2 | 5 to 6, 21 to 23 |
| India | 0, +4 | −2 to −18, −2 to −23 | 0 to −17, −1 to −23 | 0 to +2, 0 to +2 | 9 to 10, 31 to 35 |

- **Few jobs go and pay falls, because others come in.** Without them it would fall by far less, or not at all.
- **What a place earns above pay makes the band so wide.** If only the cost of hiring is shared, new carers in the United States lose 6 to 8% after ten years. If all that isn't pay is shared, 14 to 34%. The first is weaker than what studies find of pay and unemployment, the second stronger. So the ends stand on both sides of them, and we don't know where between.
- **What the law closes:** no care worker needs more than two weeks of training by law in these four. Closed are doctors and nurses, in Germany teachers and electricians too. Of the work with a degree in care 31% is closed in the United States, 97% in Germany, 21% in Brazil and 17% in India. Over ten years more people leave that work than come in.
- **In India most of this kind are guards and police**, 1.1 of 1.4 in a hundred at work. So its row says little of care.

*What it can't say yet:* who employs whom, so the state sets no pay here and nothing is shown for teachers and nurses. Informal work isn't counted among what people have without this job, though in India and Brazil it is what they fall back on. The jobs of the run have answered today's wage curve already. And who changes work goes by this rule, not by the run's own.

## What is not here

- **What cheaper work does to prices and buyers** is task 1267. Until then $y$ stays as it is after prices. When a kind of business has to sell cheaper, $y$ falls and pay with it.
- **How many need care** is task 1268.
- **People who leave the workforce** follow the engine's own rule. In the trial nobody leaves, so its pay falls a little too much. The young who choose another kind of work, and the old who retire, aren't there either: without them pay takes decades to settle.
- **People at work who look for something better** don't move until their job ends. In a slump that matters little, in a boom it does.
- **Places in schools.** Who is trained comes only after years, and how many places there are isn't known yet.
