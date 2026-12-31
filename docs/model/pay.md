# Pay

## In plain words

Pay depends on how many people compete for the jobs of a kind. When many people who lost their job look for office work, employers can pay a little less, and over a year or so pay in office work falls. People who crowd in from other kinds of work count too. Lower pay makes hiring cheaper, so companies take on a few more people. When the crowd thins out, pay rises again.

## Pay at the start

All labour income of the country, `labour_share` × GDP, is shared among the eight groups by their relative pay, `pay_by_group`:

$$
y_g = \frac{r_g}{\bar r}\cdot\frac{\texttt{labour\_share}\cdot \text{GDP}}{J^0}, \qquad \bar r = \frac{1}{J^0}\sum_g J^0_g\, r_g
$$

- $y_g$: yearly labour income of one worker in group $g$, as national accounts count it (`income`).
- $r_g$: pay of the group compared with the average (`pay_by_group`), $\bar r$ its average over all workers.

Farmers are held to what farming makes: their relative pay is at most what a person in farming adds to GDP, compared with everyone's. Published pay is that of employees, but most farmers work for themselves. Without this cap, in 47 countries farmers earned more than farming makes, and losing them cost too much.

The pay shown in the app is pay before tax as people see it on their payslip, which is smaller than labour income in national accounts (it leaves out what employers pay on top). The model works with $y_g$ and multiplies by `average_pay` / average labour income for the screen (`payPart`).

## The wage curve

For each group, the model compares the unemployment rate among those who look for its jobs with the rate at the start:

$$
u_h = \max\Big(\underline u,\ \frac{N_h}{N_h + J_h}\Big), \qquad u^0_h = \max\Big(\underline u,\ \frac{N^0_h}{N^0_h + J^0_h}\Big)
$$

$$
N_h = A_h + \phi\, I_h + U^{\text{before}}\,\frac{J^0_h}{J^0}, \qquad N^0_h = U^0\,\frac{J^0_h}{J^0}
$$

Pay heads toward a level set by the wage curve and closes a part of the gap each month:

$$
W^{*}_h = \Big(\frac{u_h}{u^0_h}\Big)^{\beta}, \qquad W_{h,m} = W_{h,m-1} + \frac{W^{*}_h - W_{h,m-1}}{T_P}
$$

- $W_h$: pay in group $h$ compared with the start (`wage`). It multiplies the pay of everyone who works there.
- $\beta$: `wage_curve`, the elasticity of pay to the unemployment rate.
- $N_h$: people who look for work in group $h$: applicants $A_h$ who lost their job in the shock, from any group (see [Losing and finding work](work.md)), the part $\phi$ = `informal_still_looking` of those in informal work $I_h$, and a share of those out of work before the shock.
- $J_h$: jobs in the group now. $\underline u$: `unemployment_floor`.
- $T_P$: `pay_adjust_months`.

**Why this formula.** Across more than 40 countries, pay is lower where local unemployment is higher, with an elasticity of about −0.1 (Blanchflower and Oswald, 2005). A meta-analysis of 208 estimates finds about −0.07 after correcting for publication bias (Nijkamp and Poot, 2005), which is our low; −0.2 is our judgement for the high. The curve works on the rate itself, not on points: doubling unemployment from 5% to 10% lowers pay by $1 - 2^{-0.1}$, about 7%. Because it reacts to relative change, a rate close to zero would make pay jump at the smallest change, so rates below `unemployment_floor` (2%) count as 2%. That floor, and the twelve months it takes pay to close most of the gap, are our rules: contracts are renewed about once a year.

## Jobs that open because pay fell

Cheaper work makes companies hire a few more people, in place of machines or of work they would have left undone:

$$
H^{*}_h = -\,\eta\,\ln W_h \cdot R_h, \qquad H_{h,m} = H_{h,m-1} + \frac{H^{*}_h - H_{h,m-1}}{T_P}
$$

- $H_h$: jobs opened because pay fell (`gainedByPay`), $H^*_h$ where it heads. The step is the number of places opened that month (`cheaperGap`). $H$ grows only as they are filled, by the part that isn't a job coming back (`hire`). The step uses last month's $W_h$, because jobs are counted before pay moves.
- $\eta$: `labour_demand_elasticity`, per cent more jobs for each per cent lower pay.
- $R_h$: jobs still there, plus the jobs waiting for customers to come back, less those opened because pay fell and those filled by one of the answers (`remaining`).

If pay rises again, the same rule closes jobs: first those that were opened this way. After that companies only leave places unfilled, until as many people are out of work as before the shock, never more (`shrink`). See [Losing and finding work](work.md#jobs-that-end).

**Why.** $\eta$ = 0.246 is the preferred estimate of a meta-analysis of 942 estimates from 105 studies, corrected for publication bias (Lichter, Peichl and Siegloch, 2014). It holds output constant: the effect of lower pay on what people can buy is left to the rest of the model, so it isn't counted twice. The people hired this way don't add to what companies can produce, because they stand in for machines.

## Pay of each person

- Everyone at work in a group gets the group's pay $W_h$ × their own agreed pay.
- Someone who finds a job again agreed at most their old pay less `lasting_pay_loss` (see [Losing and finding work](work.md#finding-work)). From then on their pay moves with $W_h$.
- A new job drawn pays the group's starting pay × the factor you drew for it. From then on its pay moves with $W_h$ too.
- Who fell back on informal work earns $(1 - p)\,\frac{1 - g}{1 - g\,s}\,k_m$ of the group's starting pay (see [Losing and finding work](work.md#leaving)). The wage curve doesn't move it, crowding does. In average pay, what they lost counts under new jobs at other pay.

Average pay in the app is split into four causes: crowding everywhere, crowding in a particular kind of work, new jobs at other pay, and the mix of jobs that remain. *Crowding everywhere* is what pay would do if everyone looking competed for all jobs of the country: the same wage curve for the whole country, $W^{\text{all}}$ (`wageOverall`), applied to all pay, $\sum_h \text{pay}_h\,(W^{\text{all}} - 1)$. It changes nobody's pay and only splits the cause. *Crowding in a particular kind of work* is the change from the groups' own curves less that part. When low-paid jobs go, average pay rises, though nobody earns more.

## Example

<!-- example:pay -->
Done by hand: if the unemployment rate among people who look for office work doubles, pay in office work heads for $2^{-0.1} = 0.933$, 6.7% lower. With $T_P$ = 12, after a year it has closed $1 - (11/12)^{12} = 65\%$ of that gap, so it is 4.3% lower.

From the engine: The United States, 10% of office jobs drawn as lost in 2027, spread evenly over the year, 80% of output kept.

| Month | Office pay a year | Average pay a year | Of that, crowding |
| --- | --- | --- | --- |
| 0 | $53,080 | $75,280 | 0 |
| 12 | $51,540 | $75,100 | −$487 |
| 24 | $50,890 | $74,750 | −$928 |
| 60 | $51,850 | $74,930 | −$808 |

Office pay falls by 2.9% in the first year and 4.1% by the second. Average pay falls by 0.5% in five years: crowding lowers it by $808, while the mix of jobs left raises it by $164, because the office jobs that went paid less than the average.
<!-- /example -->

## What it leaves out

- Prices that move pay. Where a country's money is modelled, prices move (see [Money](money.md)), but pay doesn't follow them: it stays in money of the start, which is what it buys at the start.
- Who can do which work. Doctors and carers are one group here. [Pay for each kind of work](pay-by-kind.md) is the design that would replace this page.
- Minimum wages, unions and contracts that stop pay from falling. The twelve months of $T_P$ stand in for all of them.
- Differences by age and training: the wage curve is stronger for young people and graduates (Brücker and Jahn, 2008), but there are no reliable numbers by group yet.
- Nobody at work changes the kind of work to earn more. People at work move up the ladder in reality.

## In the code

- Pay at the start: [`prepare`](../../src/engine/model/start.ts).
- The wage curve: [`wageFor`](../../src/engine/model/labour.ts) and [`movePay`](../../src/engine/model/labour.ts).
- Jobs opened by lower pay: `cheaperGap` in [`loseJobs`](../../src/engine/model/labour.ts), and [`shrink`](../../src/engine/model/labour.ts) when pay rises.
- Pay of those hired: [`hire`](../../src/engine/model/labour.ts) and [`takeNewJobs`](../../src/engine/model/labour.ts).
- Average pay and its causes: [`countWork`](../../src/engine/model/labour.ts).
