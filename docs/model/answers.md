# What could be done: the answers

## In plain words

A country can answer job losses in different ways: pay benefits for longer, train people for other work, share the work by shorter hours, hire people for the state, tax the profits that rise and pay everyone, or make hiring cheaper. The app lets you add one answer at a time to a run and compares it with the same run without it. None is the right one: each moves some numbers for the better and others for the worse, and the studies disagree about all of them. The model shows what the evidence says each answer does, not what a country should do.

## Rules that all answers share

One of six answers can be added to a scenario (`Scenario.policy`). It is always compared with the same scenario without it, in which today's benefits and support are paid as well. The order of the list means nothing, and none is the right one: each moves some numbers for the better and others for the worse, and the studies disagree about all of them.

All follow the same rules, so that they can be compared:
- **Size.** At most 1% of GDP a year (`policy_budget`), and less where fewer people need it. That, the 60%, the half of average pay and the half of the rise in profits are choices of ours, not findings.
- **Start.** Nothing happens before the first job is lost.
- **Money.** What is paid out is `policyCost`. It goes into the balance and the debt of the state like all else. Taxes that come back and benefits that are saved show there too. No tax is raised and nothing is cut for it, except for the tax on profits.


The budget is the same yearly amount for each answer:

$$
\text{budget} = b \cdot \text{GDP}^0
$$

- $b$: `policy_budget`, 1% of GDP a year. Each answer spends as much of it as it needs.

For the tax on profits, each month, from the books of the month before:

$$
\text{levy} = \min\big(\text{budget},\ \tfrac{1}{2}\, q\, \max(0,\ \Delta\Pi^{\text{after tax}})\big)
$$

- $\Delta\Pi^{\text{after tax}}$: how far profits after tax have risen since the start. $q$: `profit_tax_collected`, the part that is collected. The half is `policy_profit_share`.

## What each answer does

| Answer | What the model does | Evidence |
| --- | --- | --- |
| Longer, higher benefits | A floor of 60% of former pay after tax for all who lost a job and look for another. First for those without unemployment benefits, then as a higher rate for the others. It comes on top of the dial. Who gets basic support goes on getting it from there, and the answer pays only what is missing to the floor. With it people look less hard, so that they are out of work for longer by `benefit_duration_search` and `benefit_level_search`. That only matters where jobs are open | good for rich countries |
| Help into other work | A place for all in their first year out of work. The state buys it from schools, which take on people for it. Of those trained, 2, 6 and 9 percentage points more have work in the first, second and third year. `almp_displacement` is the part who only take a job that someone else without work would have got. It is half at 9.6% unemployment (`almp_displacement_rate`), none at 8.2% and all at 11%, a straight line that we drew between the two kinds of market in the French study | good for those trained, poor for everyone together |
| Share the work | Of those who would be laid off, `stw_jobs_saved` stay for up to a year on shorter hours. If customers return they work as before, otherwise the job ends then. Most of the money goes to people whose job wasn't in danger, and that is in the price | two studies that disagree |
| The state hires people | A job at half of average pay for about a year, for those who look for work without unemployment benefits or took informal work. Companies refill fewer places because of it (`public_jobs_crowding_out`), but lay nobody off. The jobs are counted in care, health and teaching, and left out of the pay shown there | poor, from none to 3 private jobs for every 2 |
| Tax profits, pay everyone | Half of what profits have risen after tax. A tenth is never collected (`profit_tax_collected`, 0.9 collected; 0.64 if all profits could move to tax havens like those of multinationals), the rest goes to everyone in equal parts. Companies invest less (`profit_tax_investment`), but in this model only for some years, which is too short ([Investment](companies.md#investment)). Where profits don't rise it does nothing | poor for the size |
| Cheaper hiring | For each new hire in the kinds of work that pay less than average, the state pays 2.75% of what a worker costs the company in a year, social contributions included (`policy_hiring_credit`, which we calculated from the French study for November 2009; for all of 2009 it comes to about 1.9%), and the company keeps it. The French credit lasted one year and came as a surprise. For 100 hires paid for it brought 11 jobs (`hiring_credit_jobs`). Ours never ends, and then only about a quarter as many come for the same money (`hiring_credit_lasting`), 3 for 100 hires. That was measured in a slump. In normal times it is less by `hiring_credit_slump`: how far a country is from a slump follows how many more look for work or fell back on informal work than at the start, and 2.8 points more is a full slump, as wide as the step in `almp_displacement_rate`. Informal hires get nothing, since no charges are paid on them | one good study of small firms in France, a calculation by its authors for a credit that stays, nothing for poorer countries |


## What came out

<!-- example:answers -->
What comes out in the opening story, at the end of 2045, as the difference from the run without the answer. In brackets the range in which 9 of 10 runs lie, where both runs get the same strong and weak effects (`Simulator.rangeOfDifference`):

| | Out of work, points of the workforce | State debt, points of GDP | GDP, % |
| --- | --- | --- | --- |
| United States: benefits | +0.2 [−0.3, 0.3] | +7.6 [2.5, 10.0] | +1.1 [0.9, 1.7] |
| training | −0.6 [−0.9, −0.4] | +1.9 [−3.4, 3.8] | +0.7 [0.5, 1.0] |
| shorter hours | +0.1 [0.0, 0.3] | −0.1 [−11.8, 1.4] | 0.0 [−0.2, 0.3] |
| state jobs | −1.1 [−2.4, 1.2] | +1.9 [−23.5, 36.9] | +1.5 [−0.3, 2.7] |
| tax on profits | −0.2 [−0.4, 0.0] | −4.4 [−8.0, −1.1] | +0.7 [0.0, 0.8] |
| cheaper hiring | −0.1 [−0.3, −0.1] | −0.3 [−4.1, 0.1] | +0.1 [0.1, 0.2] |
| Germany: benefits | −0.1 [−0.5, 0.0] | +4.0 [−0.8, 4.7] | +0.8 [0.6, 1.4] |
| training | −0.4 [−0.6, −0.3] | +1.3 [−2.4, 2.6] | +0.3 [0.2, 0.5] |
| shorter hours | 0.0 [0.0, 0.1] | −0.2 [−6.8, 2.1] | 0.0 [−0.1, 0.1] |
| state jobs | −1.2 [−2.0, 0.7] | +3.2 [−11.8, 23.3] | +0.9 [0.3, 1.4] |
| tax on profits | −0.2 [−0.3, −0.1] | −4.2 [−6.8, −2.4] | +0.4 [0.1, 0.5] |
| cheaper hiring | 0.0 [−0.1, 0.0] | −0.1 [−1.9, 0.1] | 0.0 [0.0, 0.0] |
<!-- /example -->

How to read it, and what is weak:
- **What an answer costs in the end** is what it paid, less what comes back in taxes and saved benefits, health care and police, plus the interest. Over the whole run that is exactly how much more the state owes. Month by month it isn't, since the debt adds up. In Germany longer benefits pay $449bn until 2045, $204bn come back as taxes and $29bn as saved spending, and with $16bn of interest the state owes $232bn more.
- **Why a number moves** is said in one sentence for each answer (`why` in `POLICIES`), and only for the way it went, because that differs between countries: in the stories "Software takes the desk work" and "Two hard years" longer benefits leave more people at work at the end in 157 of 362 runs and fewer in 203.
- **Crime that comes later isn't more crime.** Shorter hours put layoffs off by a year, so the number in one month can be higher than without them. Over the whole run of the opening story it is higher in no country (`more-work.test.ts`).
- **Shorter hours end where the run without them ends**, because in that story the work never comes back. Halfway through, 0.7 points fewer are out of work in the United States and 0.5 in Germany.
- **State spending does too much for GDP here.** In the first year after one bad year, a dollar spent on state jobs raises GDP by $1.54 in the United States, $1.01 in Germany and $1.66 in India. Most studies find $0.60 to $1 (`fiscal_multiplier`). Work for the state counts in GDP at what it costs, as in national accounts, so a dollar gives at least a dollar unless companies hire less (in France it is $1.01). The model's own loop of sales, bad loans and investment adds the rest. So the answers that spend look better in GDP than they should, and nobody raises taxes later to pay the debt back.
- **Cheaper hiring brings few jobs here, and costs the state about nothing in rich countries.** At first it looked far better: the state owed 2.8 points less in the United States. The cause was that we took what a surprise credit for one year had brought in France and let it go on for ever. The authors work out that one more job then costs 97% of its pay a year instead of 25%, because the money also goes to all the hires that would come every year anyway. That now divides its effect by four. Their "net cost of about zero" isn't our sum: it sets the credit against saved benefits only and leaves taxes out, and it is for one year. Still too hopeful: the study covered hires at low pay in firms with fewer than 10 people, in a slump and with a high minimum wage, and we use it for all firms and all work that pays less than average. The model's loop of sales adds to it. The high end is what the authors expect if only additional jobs were paid for, so the range covers more than one way to do it. In India the state owes 0.5 points more. In Sweden jobs were still there three years after a cut in charges ended (`hiring_credit_after`). Here the money never ends, so that isn't used.
- **Early deaths and illness** follow layoffs, because the studies do. Only an answer that prevents layoffs moves them much. That is a gap in the evidence, not a finding that the others save nobody.
- **Where most work is informal**, people on longer benefits don't have to take informal work, so more of them are counted as out of work (India +0.9 points).
- **The answers don't cost the same.** We wanted that, but fewer people need some of them. In the opening story shorter hours cost at most 0.3% of GDP a year in the United States, training 0.8% and cheaper hiring 0.06%, the others up to 1%. So compare what each gives together with what it adds to the debt.
- **The tax on profits costs little growth here.** Until 2026-12-29 the model took a study of the whole tax reform of 2017 in the United States, where companies could also write off what they invest at once. The rate alone moved investment half as much (`profit_tax_investment`). What people spend in addition now weighs more than what companies invest less in almost all countries, but the range goes both ways.
- **Schools can't give all the training they are asked for.** In the model a kind of business that sells more than at the start finds too few people, also while many look for work. So up to half of what the state spends on training goes missing for other buyers, and the answer looks weaker than it should (F18 in [the proofs](equations.md)).
- Trained people don't move to better paid kinds of work more often than others, since we found no number for it.

## In the code

- The list, with what each says and which effects set it: [`POLICIES`](../../src/contract/policies.ts).
- What the chosen answer does each month: [`answer`](../../src/engine/model/labour.ts) (tax on profits, state jobs ending), [`payLonger`](../../src/engine/model/labour.ts), [`hireForState`](../../src/engine/model/labour.ts), [`train`](../../src/engine/model/labour.ts), [`payForHires`](../../src/engine/model/labour.ts).
- What it costs: `policyCost` in [`beginState`](../../src/engine/model/state.ts). The comparison with the run without it: [`rangeOfDifference`](../../src/engine/client.ts).
