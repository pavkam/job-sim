# Starting for oneself, and how long it lasts

**A design, and the rule for one kind of business as functions with proofs** ([trying.ts](../../src/engine/model/trying.ts) and [tryingNow.ts](../../src/engine/model/tryingNow.ts), task 1328), and in a run behind the switch `starting`, which is off. It is the other half of [people who stop working for themselves](equations.md#when-people-stop-working-for-themselves). The user expects that AI lets many people start a business, above all in software, and that most of them don't last. [What is known](../research/own_business.md) and [how long businesses live](../research/business_lives.md) stand on pages of their own.

Three things have to stay apart:

1. **Who starts because there is no job.** Looking for work is worth less than before.
2. **Who starts because it got cheap.** Starting costs less than before.
3. **How long they last.** That is a result. No rate of death goes in.

## The rule

People don't know how good they are at it. They find out only by trying. With $z$ how much one sells for each customer dollar that comes the average seller's way, $A$ what an average one earns a month, $x$ what a month is worth without the own business, less what it is worth to be one's own master, and $K$ what it costs to start:

- **Trying.** At first everybody takes themselves for average, $z = 1$. Each month they find out with the chance $\lambda$ how good they really are.
- **Giving up.** Who has found out stops where $z A < x$. Who hasn't goes on, since it may still turn out well.
- **Starting.** People start until a try is worth just what it costs, $V(A, x) = K$. If it were worth more, more would start, share the same customers, and $A$ would fall.
- **Customers.** More sellers bring no more customers. With $S$ what customers spend and $z_i$ of all who are there, $A = S / \sum_i z_i$.

This is known theory: people learn their own worth by trying ([Jovanovic 1982](https://econometricsociety.org/publications/econometrica/1982/05/01/selection-and-evolution-industry), of which only the abstract was read), and free entry. $x$ is what the run knows already: for who is out of work, what looking for a job is worth, and for who has one, what the job is worth ([pay by kind](pay-by-kind.md#the-rule)). The first is always less, so with the same tools who is out of work starts first.

## Smallest case

Invented numbers. A month without the business is worth 1, starting costs 6 such months, people differ by $\pm 0.5$ in $z$, it takes them two years on average to find out, and 3 of 100 stop each year for other reasons. Customers spend 1,000 a month. In the end, once all has settled:

| | Start in a year | Are there | Each earns | Left after 1 year | After 5 years | Close in a year |
| --- | --- | --- | --- | --- | --- | --- |
| before | 60 | 811 | 1.23 | 73% | 36% | 7.4% |
| starting costs a quarter | 78 | 858 | 1.17 | 69% | 30% | 9.1% |
| no job: $x$ is 0.7 | 77 | 1,128 | 0.89 | 74% | 39% | 6.8% |
| both | 107 | 1,215 | 0.82 | 70% | 31% | 8.8% |
| starting costs a quarter, and customers spend 30% more | 102 | 1,116 | 1.17 | 69% | 30% | 9.1% |

**One rule tells the three things apart:**

- **If starting gets cheap, more start, and hardly more are there in the end.** Many try who wouldn't have, and fewer of them last.
- **If jobs are missing, more start, many more are there, and each earns much less.** They last *longer*, because they have nothing better to go to. Short lives aren't a sign of need, and long ones no sign of success.
- **If customers spend more, there is room for more**, but each earns as much and lasts as long as without it. So the open question what people buy when software gets cheaper decides how many find room, not how long one lasts.

**What is sure in it, and what isn't.** The directions hold in 60 drawn cases. How many are there in the end, and what each earns, hardly depends on how people learn: with a start at a quarter of the cost 5 to 6% more sellers who each earn 5 to 6% less, with $x$ of 0.7 it is 39 to 40% more who each earn 28% less, whether people differ by 0.3 or 0.8 and find out in one year or in four. **How many try and give up does depend on it.** At a quarter of the cost 1.2 times as many start where it takes four years to find out, 1.5 times where it takes one. A first version let people learn bit by bit from each month's sales, with much more to compute. There it was 2.2 to 2.3 times, since many give up in the first months. So a run may say how many own businesses there are and what they bring, and has to give a wide range for how many were tried.

$$
V = \frac{A - x + \kappa\,\lambda\,V^+}{1 - \kappa\,(1-\lambda)}, \qquad V^+ = \frac{E\,\max(0,\ zA - x)}{1-\kappa}, \qquad \kappa = \frac{1-\delta}{1+r}
$$

with $r$ the return that people ask for a month and $\delta$ the chance to stop for other reasons.

### Proofs

In [trying.test.ts](../../src/engine/proofs/trying.test.ts), on 60 drawn kinds of business:

- **TR1. All sellers together earn what customers bring**, however many they are. Accounting. **TR6. Twice all money, the same people.** Identity.
- **TR2. A try is worth just what it costs**, added up month by month over 8,000 months. Theory: free entry.
- **TR3. Cheaper to start: more start, each earns less, fewer last, and the number there grows less than the starts. TR4. Worse jobs: more start, each earns less, and they last longer. TR5. More customers: more sellers, each earns and lasts the same.** Consequences.
- **TR7. 20,000 people drawn one by one last as long as the rule says**, after 3, 12 and 60 months, and are there and earn as much. The same by a road of its own.
- **TR8. It says where it has nothing to say**: where all are alike, or a start costs nothing. **TR9. The table above is what the rule gives.**

## Against what people earn

[A US survey](../research/self_employed_income.md) says how far apart earnings are, and how they move for the same people. It tests the rule. No number of the rule was chosen or changed by it. Earnings against the one in the middle, who work for themselves all year and at least 35 hours a week, 2023, and the smallest case above with other numbers for how far apart people are and how long it takes to find out:

| | Lowest tenth ends at | Highest tenth begins at | Nothing or a loss | Stays and earns over a quarter less a year later |
| --- | --- | --- | --- | --- |
| survey, 790 people | 0 | 5.21 | 17.85% | 45.9% of 268 by head count, 2022–23 |
| rule, 0.4 apart, one year | 0.86 | 1.26 | 0.05% | 0 |
| rule, 0.9 apart, three years | 0.58 | 1.48 | 2.7% | 0 |

The survey ratios use the $50,040 median among those working all year for at least 35 hours a week. The top tenth begins at $260,706. The last column follows people in the group in both years with positive earnings at the start. The longitudinal weights and replicate files needed to confirm population rates and their uncertainty are missing. The two sales spreads and learning times are examples. We did not fit them to the earnings survey.

**The rule misses both.** It speaks of one kind of business and the survey of all together, so part of the distance is between kinds. That can't explain who earns nothing, or that so many fall: in the rule somebody sells the same each month. What is missing is good and bad years, hours, money put in, and costs that run on. A wider spread of ability would hide that and not explain it. So the rule may say how many own businesses there are and what they bring together, as it says above, and not how far apart their owners are or how safe the income is. The survey can't tell ability from luck or learning either.

**What starting costs, by sector.** [Insee's survey of 2018](https://www.insee.fr/fr/statistiques/4770853), which leaves out people under the simple tax rules for the smallest (micro-entrepreneurs), finds at least €16,000 in 59% of starts in hotels and restaurants, 56% in industry and 36% in all. In the American facts that the rule has, businesses with a staff begin with most money in hotels and restaurants too ($81,900), and with more in factories ($38,700) than in most others. Only the order can be compared. For people who work alone, factories are in the middle there.

## The way there

[tryingNow.ts](../../src/engine/model/tryingNow.ts) takes the same kind of business month by month. It knows how many don't know yet how good they are, and how many know, in steps of a twentieth of the spread. All of it is counted as more or fewer than in a quiet run. People take this month for what lasts. What an average seller earns is where starting is just worth it, unless nobody starts, or all start who can: then it follows from the customers and who is there.

The small case again, with 5 who start in a quiet month and 811 there. How many start in the month, and how many are there:

| | Month 1 | Month 12 | Month 60 | Month 360 |
| --- | --- | --- | --- | --- |
| starting costs a quarter | 299, 955 | 11, 934 | 8, 885 | 7, 858 |
| no job: $x$ is 0.7 | 433, 1,240 | 11, 1,206 | 8, 1,139 | 6, 1,121 |
| the same, and at most 20 can start in a month | 20, 827 | 20, 982 | 9, 1,154 | 6, 1,121 |
| customers spend a fifth less | 0, 679 | 0, 634 | 4, 622 | 4, 638 |

- **Left alone, everybody who finds room starts in the first month.** Nobody in the rule needs time. So how fast it goes in a run is set by who can start: who is out of work, has thought of it and has the money. That has to come from the run, and it matters for the first years, not for the end.
- **More try at first than there is room for in the end.** Newcomers sell no more than the average, since they don't know yet. Once they find out, the better ones stay and serve more customers each, and so fewer are there.
- **If customers go, some give up at once** and nobody starts for a while. Those who are left earn as much again within a year.

**Proofs**, in [tryingNow.test.ts](../../src/engine/proofs/tryingNow.test.ts), on 12 drawn kinds of business: **TN1.** Where nothing moves all is exactly 0, over 240 months. Identity. **TN2.** Held still after each of four changes it ends where the rule above settles, which knows nothing of months. **TN3.** In every month all together earn what customers bring, no fewer than nobody start, and no more than can. Accounting. **TN4.** Where few can start, each who is there earns more until the others have come, and it ends at the same place. **TN5.** Where jobs come back, it ends as it began. **TN6.** Twice all money, the same people. TN2 found a mistake in the first draft: in the step where the line between staying and giving up falls, the same part left again every month.

## What comes from the country, and what stays open

| | From | |
| --- | --- | --- |
| $x$ | the pay rule: jobs, benefits, support, how fast people find work | there |
| $S$ | what a kind of business sells in the run | there |
| what each earns at the start | the accounts ([who earns what](equations.md#who-earns-what-in-a-kind-of-business)) | there |
| $K$ | what people say that they began with, by kind of business. Known for the USA, asked from research for others | a range |
| what it is worth to be one's own master | **follows**: it is what makes a try worth just $K$ at the start. Where own work brings less than a job, it has to be much, or a job is out of reach | nothing to choose |
| how much people differ in what they sell | open. How far apart the self-employed earn is [known for the United States](#against-what-people-earn), but it mixes ability with luck, hours and money | one value and a range, marked |
| how much people differ in how they like it | theory leaves it open: [a year's pay](../research/choosing_work.md) | one value and a range, marked |
| who has no choice | [a survey](../research/no_choice.md) in the USA, and an estimate for Germany | there, others lack it |
| how long until people know how good they are | theory leaves it open | one value and a range, marked |
| stopping for other reasons, $\delta$ | age, illness and moving: from how many retire and die | to be read |
| the return that people ask for, $r$ | the pay rule has it (`safe_return`) | there |
| how much cheaper AI makes a start | nobody has measured it | a control in the app that says so |
| how much more people buy when it gets cheaper | nobody has measured it | a control in the app that says so |

**The lives are a test and no input.** In the EU 81 of 100 new businesses are left after a year and 45 after five, in software 84 and 48. With two years to find out the invented case has 73 and 36, with four years 84 and 50. That is no reason to take four: how long it takes needs a reason of its own.

## How it goes into a run

- **It takes the place of the way into informal work for who is out of work** ([Leaving](work.md#leaving)), where the pay rule can run. Who falls back there today starts something small, and that is this rule. So `informal_pay_crowding`, a number from one study of Brazil, is no longer needed: customers who are shared say how far earnings fall. Both together would count the same people twice.
- **Only the difference from a quiet run is counted.** At rest some 7 of 100 close in a year and as many start. Those are in the turnover of normal times already. So a run holds how many more or fewer there are than at rest, and where nothing changes that is exactly 0.
- **It is kept by kind of business**: how many don't know yet, and how many know, by how good they are. Not by group of work, or cheaper software would bring more hairdressers too.
- **People leave by one rule, not by two** ([both ways](#who-was-there-before-and-who-gives-up)). Those go first who sell least and who like it least. The draft for [who stops](equations.md#when-people-stop-working-for-themselves) knows only the second. Together they would send the same people away twice, so a run takes one of them. The rest of that draft stays: who gives up waits in line for a job, and their customers go to who is still there.
- **Who starts sells to whose customers?** Two ends, as for prices: only those of others who work alone, or everybody's in that kind, places with a staff among them. At the second end places lose sales, and some lay off or close, so a job that comes from starting can cost another.
- **No more can start than there are.** Free entry says how many find room. In a run people have to come from somewhere: first who is out of work, since they have least to lose, and then who has a job.
- **Who has nothing left to live on can't wait** ([in the rule](#who-likes-it-and-who-has-no-choice) since 1754). Somebody with savings or benefits compares what both are worth over the years. Somebody without takes what brings something this month, also where looking for a job would be worth more. Today's rule for informal work compares like that for everybody.
- **Who lacks the money can't start** where tools cost a lot. `households_short_of_money` says how many that are.
- **Where a country lacks a fact of the pay rule**, today's way into informal work stays, and the run says so. That is most countries, and those where own work matters most are among them, until it is known which work their law closes (1653).

## The tie-in

The rule for all kinds of business at once is [startingOwn.ts](../../src/engine/model/startingOwn.ts), with proofs ST1 to ST14. [startingOwnOf.ts](../../src/engine/model/startingOwnOf.ts) reads a country's facts, and a run moves the people behind the switch `starting` ([labour.ts](../../src/engine/model/labour.ts)), with proofs SR1 to SR15. For each kind of business $s$ but farms, with $N_s$ people who work alone at the start and $e_s$ what each earns a month in dollars:

1. **What people earn is said once**, by the run (ownIncome.ts): what all who work alone in a kind earn together, after goods, price and what is paid in any case, against the start. This rule only shares that among more or fewer people. So where nobody comes or goes, each earns exactly what the run says.
2. **Set up from the facts.** $e_s$, $K_s$ and the spread are given. What a month is worth without the business, $x_s$, follows: the one at which a try is worth just $K_s$ and those who are there earn $e_s$. It holds what being one's own master is worth to the last one who chose it. *Two ends* for what becomes of that when jobs get worse: it stays the same in dollars, or the same part of what people have without the business.
3. **What moves $x_s$** is only what looking for a job is worth: $x_s + \sum_g n_{sg}\, w_g\, (U_{g,m} - U_{g,0})$ with $n_{sg}$ the part of them that is from group $g$, $w_g$ what a job pays and $U$ from the pay rule, which is right to twelve digits. Less than $10^{-10}$ counts as nothing. What all of a kind earn together never counts for less than a thousandth of the start: where costs that run on are more than customers bring, nobody starts, and no number below that changes it.
4. **Below zero.** At the first of these ends $x_s$ can fall below 0: having no job is then worth less than nothing to those who value being their own master least. Free entry has no end there, so all start who can, and nobody who has started gives up but who has costs above sales. The rule holds on both sides without a jump.
5. **Whose customers.** *Two ends:* newcomers sell only to customers of others who work alone, or to everybody's in the kind, places with a staff among them. What newcomers earn, others lose, to the dollar, and places lose it in the kind where the newcomer sells, none of it by those who work alone there ([who gets which customers](closing.md#in-a-run)). What a kind sells is counted with the newcomers in it before the others' earnings are worked out, or these would lose the same customers twice.
6. **Who can start, in this step:** who is out of work because of the shock. Who has a job has more to lose, and follows with cheaper starts. Each month a part of them has the thought and the money. That part is open. *Two ends:* as often as somebody finds a job in normal times, as today's way into informal work has it, or all at once. Who has less than a month of income in money and savings (`households_short_of_money`) can't, however long they wait: a start costs from two weeks of what one earns to three months. People look where others of their group work alone.
7. **Who gives up** goes back to looking for work in their group, and nobody insured them. Who hasn't found out yet doesn't. They know now what they sell, so they don't begin again until they had a job.
8. **In the books** newcomers stay where today's informal workers are, so worry, illness, crime and what companies lose go on as they do. Only three things are replaced: the way in, what each earns, and the way out. As there, what newcomers earn is paid in the hand and not taxed, and what others lose to them isn't taken off their tax.
9. **Those from before come and go by the same rule** ([below](#who-was-there-before-and-who-gives-up)). Fewer are left than there were where customers go or jobs get better, and more go on where jobs are missing. The run moves just these people between own work and the line for a job. What newcomers earn is what those from before and places lose together. Where some gave up, places may gain, since customers of who is gone look for somebody else.

**How near to zero, in numbers.** A story in which AI takes over work, the switch of the pay rule at its two ends, `x` against the start after five years, if a start costs what one earns in seven weeks:

| | Pay rule, least | Pay rule, most |
| --- | --- | --- |
| United States | 0.83–0.85 | 0.65–0.69 |
| Germany | 0.88–0.94 | 0.73–0.85 |
| Spain | 0.89–0.94 | 0.75–0.85 |
| Brazil | 0.80–0.90 | 0.53–0.77 |
| India | 0.76–0.90 | 0.54–0.80 |
| China | 0.77–0.88 | 0.48–0.73 |

That is for six kinds of business each. With what a start really costs there, and all kinds and months, the lowest in the United States is 0.45 of what they earn at one end and just below 0 at the other, in wholesale and mining. So the case below zero is no matter for poor countries only, and a run has to be able to go there.

**Where it can run.** What it costs to start is known by kind of business for the United States only, and how far apart earnings are only for the United States, where it is [a test](#against-what-people-earn) and no input. Nothing is filled in inside the engine: a country without both keeps today's way into informal work, and its run says so. The United States come first. Nobody starts there in a kind of business for which nobody knows what a start costs.

## Who likes it, and who has no choice

Until 1754 everybody without a job was taken to like own work as much as those who chose it, and at one end nearly all of them started. Studies say otherwise ([how people choose](../research/choosing_work.md)): at the same pay 15 of 100 men in the United States like it better, and people differ by about a year's pay. **Who likes it most works alone already.** So the next one likes it less, and the one after less again. The country says how far down that line it is, by how many work alone there.

With $a_g$ the part of a group that works alone, $\sigma$ how far apart people are as a part of what a job pays, and $\Phi$ the bell curve, own work may be worth $\ell$ less to somebody than to the last one who has it, and so many are no further away than that:

$$
p_g(\ell) = 1 - \frac{\Phi(z_g - \ell/\sigma)}{\Phi(z_g)}, \qquad 1 - \Phi(z_g) = a_g
$$

To all who come a month without the business is then worth $x_s + \ell w_s$. As many come as find room at that $\ell$: the more there are, the less the last one likes it. $\sigma$ is 1, between a third and 2. That is the 2 (1 to 6) of [leaving](equations.md#when-people-stop-working-for-themselves), said for the other way. Of those who want to, only the part comes in a month that has the thought.

**Who has no choice comes whatever they like**: neither benefits nor support reach them, nobody else at home earns, and the money is gone. In the United States that is 10 of 100 a month after the job went, 15 after three, 18 after six, 22 after twelve and 26 after 24 ([no choice](../research/no_choice.md)). Whoever has benefits begins to count when these end. It is a record by the schooling that the work asks for, so each group has its own ([cantWait.ts](../../src/engine/model/cantWait.ts)): after a month from 6 of 100 in knowledge work to 16 on farms. The other end is 32 of 100, all in whose home nobody else earns.

**Who has no money for a start stays out** for good, and not for a month. That is an assumption: what is short this month mostly still is next month, but nobody has followed the same people. Who has no choice is let in all the same, though most of them have no money either ([no choice](../research/no_choice.md)). So their number is an upper end.

**How long people with little else stay.** The experiment uses `inNeed` for the value of a month outside the business, relative to someone who can choose. The default of 1 gives both the same threshold for leaving. Zero would mean staying for any return. In the [US survey comparison](../research/need_lasts.md) some people stopped even when they had little else. The survey does not measure their reason for starting or the value of time outside the business. The tables use 0.23 as an alternative assumption. Those who need to start still get the first chance when a try is worth its cost.

**Everybody out of work is counted once**: on benefits, on support, on neither but able to wait, on neither and not, or begun. Three times this count was wrong before it had proofs of its own.

- **TA1. With $\sigma = 1$ it says what the study says**: a job that pays 10% more draws 15% of those alone, and 23% want own work once it is worth 30% more. Consequence: it shows that the curve is read as meant, and tests nothing else.
- **TA2. Nobody comes for nothing, more come the worse it is without. TA3. The more alike people are, the more come at once.** Theory.
- **TA4. As many come as there is room for**, wherever the search begins. **TA6. A part of those who want to comes each month.** Identity.
- **SR12. The five add up to the books of people each month**, with and without support, with short and with long benefits. **SR13. No more start by taste than have the money, and no more for want of a choice than have none**, in each group and month. **SR14. The months without money begin when benefits end.** Accounting. Each is red when its part of the count is broken on purpose.
- **NC1 to NC4. Who can't wait** is what the survey says in the months that it knows, never falls with the months, and stays below those in whose home nobody else earns. By their number the groups add up to all levels of schooling. Theory for the second and the third, else accounting. A country without the survey says so.
- **ST11. Fewer come the more people differ, and those who have no choice lie between that and all alike.** Theory. **TN7. Asking what a month would bring moves nothing.** Identity. **TN10. If a month without it were worth nothing to somebody, they would go on longer than another who is as good. TN11. They begin until a try is worth just its cost to them. TN12. The more a month without it is worth to them, the sooner they give up, and at 1 they do as all others.** Theory. **TN13. All together earn what customers spend**, whether nobody in need finds room, some or all. Accounting. It is red with the hole that a first version had: where nobody found room, all earned as if there were.

In [cantWait.test.ts](../../src/engine/proofs/cantWait.test.ts), [tastes.test.ts](../../src/engine/proofs/tastes.test.ts), [startingInRun.test.ts](../../src/engine/proofs/startingInRun.test.ts), [startingOwn.test.ts](../../src/engine/proofs/startingOwn.test.ts) and [tryingNow.test.ts](../../src/engine/proofs/tryingNow.test.ts).

## Who was there before, and who gives up

Until 31 December 2026 a run only moved those who came. Where the rule said that fewer are there than at the start, they were counted and stayed. Now it moves both, by one rule for all.

**Who worked alone already likes it more than the last one of them**, and by how much follows from the same bell. They are the part $a_g$ at its top. In five parts of equal size, the last ones first, it is worth to part $j$ on average

$$
e_{gj} = \sigma \left( \frac{\varphi(z_{gj}) - \varphi(z_{g,j+1})}{a_g / 5} - z_g \right)
$$

more than to the last one, as a part of what a job pays, with $\varphi$ the height of the bell and $z_{gj}$ where the part begins. So a month without the business is worth $x_s - e_{sj}$ to them, and each part goes by its own. $x_s$ is still the one at which a try is worth just $K_s$ to the last one, and all of them together earn $e_s$. How far apart those are who work alone may be another number than for those who don't (`ofThose`): nobody says that both are one. Until somebody measures it, it is the same.

**Every month as many stop as start** where nothing moves. What happens to those starts:

1. As long as somebody new finds room, all usual starts go on, and newcomers come on top.
2. Where a try isn't worth it to newcomers but still is to the last one from before, nobody new comes and the usual starts go on.
3. Where it isn't worth it to the last ones from before either, they stop starting, and who likes it least stops first: as many as it takes until a try is worth its cost to the next one.

**Whoever gives up has learned what they sell**, so they don't begin again. They look for a job, and once they found one the slate is clean.

Limits, written before the code:

- Off, and without a shock, nothing moves, to the last bit.
- Who likes it least goes first, and where all are alike it is the rule from before.
- There now is there at the start, less who left, with who stayed longer, with who came. Each counts once.
- Nobody begins twice without a job in between.
- In a month no more stay longer than would have stopped in it.
- What newcomers earn is what those from before and places lose, to the dollar.

Proofs: **TN8. The more people differ, the longer those from before put up with less.** Theory. It speaks of what they sell together and not of heads, since weaker ones go on longer too. **TN9. Never more stay longer in a month than would have stopped.** Accounting. **TA7. The parts together are the bell**, added up on another road. Identity. **ST12. Each one from before is there, gone or staying longer. ST14. Nobody begins twice.** Accounting. **ST13. Where jobs get better some go and nobody comes, and once that is over all are back.** Theory. **SR3. What newcomers earn others lose, and never do both others and places gain. SR15. Where jobs get better, people give up their own work, nobody begins, and more have work.** ST14 and TN10 go red when somebody may begin again, or when who has nothing else is held to be like others where the number says otherwise.

## What came in the United States

"AI stops improving". People find out within two years on average how good they are. "Least" and "most" are the two ends of the other new rules. How far apart people are in what they sell is 0.4, and as many think of starting as find a job in normal times. Newcomers sell to everybody's customers where nothing else is said.

| | Started and still there, millions, after 2 / 5 / 10 / 20 years | Those from before, millions more or fewer, after 2 / 5 / 10 / 20 years | Out of work, %, after 5 / 10 / 20 years | GDP against the start, %, after 5 / 10 / 20 years |
| --- | --- | --- | --- | --- |
| **Least**, today's way into informal work | 0.5 / 2.5 / 5.1 / 8.9 | not moved | 20.9 / 17.0 / 14.1 | −8.5 / −2.0 / −1.0 |
| by taste | 0.0 / 0.0 / 0.0 / 0.0 | −0.1 / −1.1 / −1.2 / −1.0 | 22.8 / 20.4 / 19.2 | −9.0 / −2.6 / −1.7 |
| by taste, with people three times as alike | 0.1 / 0.1 / 0.1 / 0.0 | −0.2 / −1.7 / −1.9 / −1.6 | 23.2 / 20.6 / 19.4 | −9.1 / −2.7 / −1.7 |
| **by taste, and who has no choice** | 0.9 / 1.7 / 2.0 / 1.5 | −0.1 / −1.1 / −1.2 / −1.0 | 22.0 / 19.4 / 18.4 | −8.9 / −2.3 / −1.5 |
| the same, with the lower value of time outside the business (0.23) | 1.2 / 4.8 / 4.7 / 4.3 | −0.2 / −1.2 / −1.4 / −1.2 | 20.5 / 18.0 / 17.1 | −8.6 / −1.9 / −1.1 |
| with no choice, and people three times as alike | 0.9 / 1.7 / 2.1 / 1.6 | −0.2 / −1.7 / −1.9 / −1.6 | 22.4 / 19.6 / 18.7 | −9.0 / −2.4 / −1.5 |
| with no choice, but only customers of others who work alone | 0.5 / 0.4 / 0.7 / 0.4 | −0.1 / −0.6 / −0.6 / −0.4 | 22.4 / 19.7 / 18.8 | −8.8 / −2.4 / −1.6 |
| no choice for all in whose home nobody else earns | 1.6 / 2.6 / 2.7 / 2.2 | −0.1 / −1.1 / −1.3 / −1.0 | 21.6 / 19.0 / 18.1 | −8.9 / −2.2 / −1.4 |
| everybody alike who has the money | 4.5 / 7.2 / 7.2 / 6.0 | −0.5 / −3.3 / −3.7 / −3.8 | 20.7 / 17.9 / 17.3 | −9.7 / −2.0 / −1.2 |
| **Most**, today's way into informal work | 0.5 / 2.2 / 4.7 / 8.4 | not moved | 19.4 / 16.0 / 13.5 | −8.7 / −3.1 / −1.5 |
| by taste | 0.0 / 0.2 / 0.2 / 0.2 | +0.1 / 0.0 / +0.5 / +1.6 | 20.5 / 18.2 / 17.2 | −8.9 / −3.4 / −1.8 |
| by taste, with people three times as alike | 0.2 / 0.8 / 0.7 / 0.7 | +0.1 / 0.0 / +0.9 / +2.7 | 20.2 / 17.8 / 16.4 | −8.9 / −3.3 / −1.6 |
| **by taste, and who has no choice** | 0.9 / 2.8 / 2.0 / 2.2 | +0.1 / 0.0 / +0.5 / +1.6 | 19.1 / 17.3 / 16.2 | −8.7 / −3.1 / −1.4 |
| the same, with the lower value of time outside the business (0.23) | 1.1 / 4.3 / 4.3 / 3.8 | +0.1 / −0.1 / +0.4 / +1.5 | 18.4 / 16.1 / 15.3 | −8.6 / −2.8 / −1.3 |
| with no choice, and people three times as alike | 1.0 / 3.4 / 2.6 / 2.6 | +0.1 / 0.0 / +0.9 / +2.7 | 18.8 / 16.8 / 15.5 | −8.7 / −2.9 / −1.2 |
| with no choice, but only customers of others who work alone | 0.8 / 2.5 / 2.0 / 2.1 | 0.0 / 0.0 / +0.3 / +0.9 | 19.2 / 17.3 / 16.4 | −8.7 / −3.3 / −1.9 |
| no choice for all in whose home nobody else earns | 1.6 / 4.3 / 2.9 / 3.1 | +0.1 / 0.0 / +0.5 / +1.6 | 18.4 / 16.9 / 15.7 | −8.7 / −3.0 / −1.3 |
| everybody alike who has the money | 4.4 / 11.3 / 9.1 / 9.3 | +0.1 / +0.1 / +1.6 / +4.2 | 14.9 / 13.2 / 11.5 | −8.3 / −1.9 / −0.5 |

- **A few million, and it hangs on who has no choice.** By taste hardly anybody starts for want of a job. With those who have no choice it is 1.5 to 2.2 million after 20 years, and 4 if they hold on as long as the count allows. If all count in whose home nobody else earns it is 2 to 3.
- **In the run fewer have no choice than in the survey**: at the end of the month 5 of 100 out of work after one year, 8 after two, 14 to 15 after five and 14 to 16 later. Many lost their job lately or have benefits, and who began is no longer among them.
- **Two things brought that down, and neither was chosen for it.** People differ in what they like, and who lacks the money lacks it next month too. The last row of each half shows the second alone.
- **So more are out of work** than when everybody was taken to like own work alike: 16 to 18% after 20 years, against 12 at the upper end.
- **By taste and no choice are the two ends. There is no middle.** That whoever has no choice starts something is not known. The survey says who can't wait, not what they do, and many would take any job.
- **Whose customers they win matters at "least"**, where hardly anybody finds room among others who work alone.
- **Some of those from before give up at "least" and more go on at "most".** At the first end customers are missing, at the second jobs are.

### With places that close and companies that hire

The same, but places close as a whole and companies hire where customers wait. The last column is how many places are open against the start, a plain average over the kinds of business:

| | Started and still there, millions, after 2 / 5 / 10 / 20 years | Those from before, millions more or fewer, after 2 / 5 / 10 / 20 years | Out of work, %, after 5 / 10 / 20 years | GDP against the start, %, after 5 / 10 / 20 years | Places open after 5 / 10 / 20 years |
| --- | --- | --- | --- | --- | --- |
| **Least**, today's way into informal work | 0.5 / 2.6 / 4.3 / 5.3 | not moved | 21.3 / 14.8 / 9.4 | −6.5 / +2.4 / +7.3 | 0.97 / 1.02 / 1.12 |
| by taste | 0.0 / 0.0 / 0.0 / 0.0 | 0.0 / −0.8 / −1.0 / −1.2 | 23.2 / 17.5 / 11.8 | −6.9 / +2.0 / +7.9 | 0.97 / 1.02 / 1.14 |
| by taste, with people three times as alike | 0.1 / 0.1 / 0.1 / 0.0 | −0.1 / −1.2 / −1.5 / −1.9 | 23.4 / 17.7 / 11.9 | −7.0 / +1.9 / +8.0 | 0.97 / 1.02 / 1.14 |
| **by taste, and who has no choice** | 0.9 / 2.3 / 1.0 / 0.3 | 0.0 / −0.7 / −1.0 / −1.2 | 22.1 / 17.1 / 11.7 | −6.7 / +2.0 / +7.9 | 0.97 / 1.02 / 1.14 |
| the same, with the lower value of time outside the business (0.23) | 1.2 / 5.0 / 3.9 / 2.0 | −0.1 / −0.8 / −1.1 / −1.3 | 20.8 / 15.9 / 11.1 | −6.5 / +2.3 / +7.9 | 0.96 / 1.02 / 1.13 |
| with no choice, and people three times as alike | 0.9 / 2.3 / 1.0 / 0.3 | −0.1 / −1.2 / −1.6 / −2.0 | 22.4 / 17.3 / 11.8 | −6.8 / +2.0 / +8.0 | 0.97 / 1.02 / 1.14 |
| with no choice, but only customers of others who work alone | 0.6 / 0.6 / 0.4 / 0.2 | 0.0 / −0.4 / −0.5 / −0.5 | 22.6 / 17.1 / 11.6 | −6.8 / +2.1 / +7.8 | 0.97 / 1.02 / 1.13 |
| no choice for all in whose home nobody else earns | 1.6 / 3.5 / 1.4 / 0.4 | 0.0 / −0.8 / −1.0 / −1.2 | 21.7 / 17.0 / 11.6 | −6.7 / +2.0 / +7.9 | 0.96 / 1.02 / 1.14 |
| everybody alike who has the money | 4.8 / 9.3 / 4.9 / 2.3 | −0.4 / −2.1 / −3.3 / −4.6 | 20.1 / 16.7 / 11.6 | −7.1 / +1.8 / +8.3 | 0.95 / 1.01 / 1.15 |
| **Most**, today's way into informal work | 0.4 / 2.3 / 4.8 / 7.7 | not moved | 21.0 / 16.9 / 12.9 | −8.9 / −3.3 / +0.1 | 0.96 / 0.96 / 1.02 |
| by taste | 0.0 / 0.2 / 0.2 / 0.2 | +0.1 / 0.0 / +0.6 / +1.6 | 22.1 / 19.2 / 16.2 | −9.0 / −3.6 / −0.1 | 0.95 / 0.96 / 1.02 |
| by taste, with people three times as alike | 0.2 / 1.0 / 0.7 / 0.6 | +0.1 / +0.1 / +1.0 / +2.7 | 21.8 / 18.8 / 15.7 | −9.0 / −3.5 / −0.1 | 0.95 / 0.96 / 1.02 |
| **by taste, and who has no choice** | 0.8 / 3.2 / 2.1 / 2.0 | +0.1 / +0.1 / +0.6 / +1.6 | 20.8 / 18.4 / 15.5 | −8.9 / −3.5 / 0.0 | 0.95 / 0.96 / 1.01 |
| the same, with the lower value of time outside the business (0.23) | 1.0 / 4.8 / 4.7 / 3.6 | +0.1 / 0.0 / +0.5 / +1.5 | 20.1 / 17.2 / 14.8 | −8.9 / −3.2 / 0.0 | 0.95 / 0.95 / 1.01 |
| with no choice, and people three times as alike | 0.9 / 4.0 / 2.7 / 2.5 | +0.1 / +0.1 / +1.1 / +2.7 | 20.4 / 18.0 / 15.0 | −8.9 / −3.4 / 0.0 | 0.95 / 0.95 / 1.01 |
| with no choice, but only customers of others who work alone | 0.8 / 2.8 / 2.0 / 1.9 | +0.1 / 0.0 / +0.3 / +0.8 | 20.6 / 18.1 / 15.4 | −8.8 / −3.4 / 0.0 | 0.96 / 0.96 / 1.02 |
| no choice for all in whose home nobody else earns | 1.5 / 4.9 / 3.0 / 3.0 | +0.1 / +0.1 / +0.6 / +1.6 | 20.0 / 18.0 / 15.1 | −8.8 / −3.3 / +0.1 | 0.95 / 0.95 / 1.01 |
| everybody alike who has the money | 4.6 / 13.2 / 10.1 / 9.1 | +0.2 / +0.5 / +2.0 / +4.3 | 16.2 / 14.2 / 11.6 | −8.6 / −2.6 / +0.4 | 0.94 / 0.94 / 1.00 |

- **Where companies hire, starting is a bridge.** At "least" 2.3 million who had no choice work for themselves after five years, and 0.3 after twenty: most have gone back to jobs.
- **So few newcomers close hardly any place.** The crowd in the last row closes 1 to 2 in 100 more.

**What is weak.** All who came are judged by how little the last one of them likes it. Those who worked alone before go by their own worth, since they like it most (CH6). **How soon somebody without a choice gives up decides how many are there**: at the low end of what was measured there are two to six times as many after twenty years. The count behind it is from normal times, and 43 of 100 people weren't found again a year later. The spread is from men in the United States, and nobody looked at it a second time. Somebody without a job may like own work more or less than somebody with one. A run with the switch on takes about five seconds instead of one, since each month and kind looks for how far down the line people come.

## Limits, written before the code

1. Without a shock nothing moves, to the last bit, and with the switch off neither.
2. A kind sells what customers ask for, whatever the number of sellers.
3. If starting gets cheaper, more start, each earns less and they last less long. The number there grows by less than the number who start.
4. If jobs get worse, more start, each earns less and they last longer.
5. If customers spend more and nothing else moves, in the end more are there, each earns the same and lasts as long.
6. Twice all money and prices, the same people.
7. Nobody goes on for less than they have without it, and nobody starts for less than it costs.
8. Who starts leaves the place where they were, and nobody is in two.
9. A run held still after a change ends where the pure rule says that it settles.
10. The rule and the run give the average seller the same, in every month in which nobody came or went.
11. No jump: a story that is a little harder never sends more than a little more people, below zero and above.

**Tests held apart:** how many of 100 are left after one, three and five years, by kind. That in slumps closures rise by one to three points while fewer companies open. The rule can go both ways there, since jobs are missing and customers too, and which is stronger is a result. That more of those who start in a slump come out of unemployment.

**What it leaves out.** That somebody who does well hires people. That some start beside a job, as most small ones do. That new sellers bring something new which people then want. That who gets benefits is slower to start than who gets nothing: both start alike here, and benefits count only in what looking for a job is worth to everybody of a kind of work. That nobody can sell less than nothing: people differ by a normal spread, so where it is wide a few of those who try only lose money until they find out. Farms wait for 1323.

## Steps

1. The pure rule for one kind of business: trying, giving up, starting. With limits 2 to 7. *Done.*
2. The way there, month by month, for one kind of business: limits 1 and 9. *Done.*
3. Who starts for want of a job, by group and for all kinds of business, with limits 2 and 8. *Done, read by no run.* Then in a run, in place of the way into informal work: the United States first, others as their facts come. Then 1327 and 1328 can go live together.
4. Starting gets cheaper, by kind of business, with the two controls: [the design](cheaper-start.md). The app gets its section "Working for yourself".
