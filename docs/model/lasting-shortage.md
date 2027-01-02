# When buyers stay short for good, and what that does to moneys

**A finding and a proposal, no code** (tasks 1472 and 1286). It began with moneys that end too dear or too cheap. Their cause turned out to be one step before: demand that stays short everywhere.

## What the runs show

"AI stops improving", the whole world, all output kept, the new rules at the end where the rate is expected back, no state that answers. After 18 years, against the start:

| | Can be made, % of GDP | GDP, % | More out of work, points | The bank's rate, points | The money, % |
| --- | --- | --- | --- | --- | --- |
| Brazil | +17.9 | +13.7 | 0.0 | −13.5 | −27 |
| Turkey | +20.0 | +15.7 | 0.1 | −15.4 | −31 |
| United States | +16.5 | +10.8 | 6.2 | −3.7 | −6 |
| Germany | +13.5 | +0.3 | 10.6 | −2.5 | +1 |
| Sweden | +14.5 | −10.8 | 12.7 | −1.3 | +10 |
| Taiwan | +13.6 | −21.3 | 14.4 | −2.0 | +24 |
| Thailand | +8.8 | −19.7 | 0.7 | −1.0 | +26 |

- **Everywhere more can be made than is bought.** Jobs that machines take over keep their output, and who lost one makes something else as well. Pay brings less, and who gets the rest doesn't spend all of it.
- **Banks want to go far below zero.** To sell what can be made the bank of the United States would go down by 28 points, and it has 3.7. Sweden's would need 66. No rate does that, so a rate isn't what ends this. After 18 years 45 of the 48 banks that decide for one country stand at their floor, and that of the euro too. The other three are Brazil, almost at zero, Ghana, which has left it, and Turkey.
- **Turkey is a case of its own.** Its rate goes from 36 to 21% and stays there with nobody idle, far from any floor. A low rate for good is what its economy needs by this story, and its money loses for as long as that is expected to pass.
- **So moneys move apart by how much room each bank had.** Brazil had 13.75 points, Taiwan 2. What a money brings is counted after inflation already: what people expect of prices moves by half a point in Brazil, so inflation isn't the reason.

Banks at zero and moneys that rise there are [known theory](exchange-rates.md#at-a-rate-of-zero). A shortage of 18 years is possible. It has to be a result, though, and not something that we left out.

## What ends such a shortage in theory, and what the engine has

| What ends it | In the engine |
| --- | --- |
| **Cheaper loans.** Who borrows spends more, who saves saves less | yes, down to the floor. A point brings about half a percent of GDP in Brazil |
| **Owners who are richer spend more** | in part. What they own is worth more when the rate falls. What people pile up is counted nowhere, so they never have enough. See below |
| **The state** borrows and spends, or taxes who saves | behind the switch, not in the table above. It makes things worse, see below |
| **A cheaper money** sells more abroad | yes, but only for one country. For the world it adds up to nothing |
| **Pay and prices that go on falling** | pay lies lower while more people look for work, and doesn't go on falling. Theory doesn't call it a sure way out: at a rate of zero, prices that people expect to fall make loans dearer, and every old debt weighs more. Only who holds money or bonds of the state gets richer |
| **Machines wear out** and aren't replaced until what can be made fits what is bought | yes. It ends the shortage of buyers for goods, not that of work |
| **People work less** because they own more, or give up looking | the first isn't in it, the second not looked at here |
| **Everybody learns** that the rate stays low, and builds, buys homes and spends by that | no. At one end all expect it back each year for 18 years, at the other nobody ever does ([a design](expected-path.md#how-people-learn-that-a-rate-stays), 1286, F36) |

**I expected the state to be the reason, and that was wrong.** Brazil's state ends with 15.3% of GDP a year more than at the start, 12.7 of it interest that it no longer pays. So I let every state close its books that has the facts for it, 154 of 180. Brazil's state still ends 11 to 13% better off, since its law leaves interest out and it takes the low rate for passing. Colombia, Egypt, Ghana and Turkey end higher as well, Mexico at one end. The other nine end lower or level, for their states save while buyers are short: the United States at +0.9% or −18.4% instead of +10.8%, by whether states take seven years or one.

## Question 1: of a lasting dollar, how much do people spend?

Today at the upper end as much as people here spend of all their income: 92 cents in the United States, 74 in Germany. The reason given was that wealth has to keep in step with an economy that grows, and that a whole dollar would be right only without growth.

**By our own books that is too low, for pay as well as for profit.** The architect and I agree on it. A company that earns a dollar more for good, a dollar that grows with the economy, is worth more from the day on which people believe it, and its worth grows with the dollar. What it needs to grow is taken off before its owner gets anything: `keptToBuild` takes off all that is invested beyond the start, wear and growth. A lasting dollar of pay grows by itself in the same way. So a part saved on top counts the same saving twice.
*Is it really taken off in a run?* Yes: all that companies build beyond the start, to grow as well as to replace, up to the profit that is more. Machine profits are in it, since profit is GDP less pay and theft. H20 in [newRules.test.ts](../../src/engine/proofs/newRules.test.ts) reads it from what is built in the run, not from the rule. But where companies build less than at the start, nothing is taken off. 4% of all jobs go in each of five years, all output kept, one country alone, the rate comes back, people spend alike, in % of GDP after 10 years:

| | More profit after tax | Built more | Taken off |
| --- | --- | --- | --- |
| United States | 9.4 | −1.3 | 0 |
| Germany | 11.7 | −0.3 | 0 |
| Brazil | 8.8 | 0.4 | 0.4 |
| India | 4.7 | 0.4 | 0.4 |

So in these runs nearly all of the new profit is free for owners to spend or to put aside. Building needs next to nothing of it.

*Smallest case.* A return of 6%, growth of 2%. Profit rises by 1 and goes on rising by 2% a year. The company is worth $1 / (0.06 - 0.02) = 25$ more. The owner spends all of it: next year the profit is 1.02 and the company worth 25.5. In step, with nothing saved. It needs a return above growth. Where the bank's floor pushes it to growth or below, the formula says nothing.

- It holds for both or for neither. If only owners spent the whole dollar, a dollar that moves from pay to profits would raise spending, by 8 cents in the United States and 26 in Germany.
- People who save for old age want to own more when they earn more. That is a reason for the lower end, which stays.

**It isn't changed yet.** With a whole dollar for both, 11 countries lost more than 30% of GDP in this story. That is no reason against it, but it says that something else is missing: what brings demand back once nobody saves a part of each dollar?

## What holds demand, once the rate is at zero

*Written by the architect and me together.*

If everybody spends all they get, a dollar not spent is a dollar less for somebody who then spends it less as well. Nothing in that says where it ends. Something has to hold it, and theory knows four things:

1. **The bank**, as long as it has room. Then it hardly matters how much of a dollar people spend.
2. **What people own against what they want to own.** They save until they have it. But what one owns another owes, so they only get there if somebody borrows: the state, companies that build, or another country.
3. **Taxes with spending that stays.** When income falls the state takes less and goes on buying, so it borrows, and that is the very thing that people want to own.
4. **Prices**, slowly, as money and the state's bonds buy more. At a rate of zero they also push the other way.

**The rule for the second.** People want to own so many years of their income. With $y$ what they have to live on, $W$ what they own, $w$ the years of income that they want to own and $k$ the part of what is missing that they save in a year:

$$
C = y + k\,(W - w\,y)
$$

**This answers question 1 by itself.** Of a new dollar somebody spends $1 - k\,w$ at first and all of it once they own what they want. So the part that is spent is no number that we choose. It follows from $w$, which each country's facts give at the start, and from $k$, which theory leaves open.

All three are counted against the start. In a growing economy people save at the start too, as much as keeps what they own in step with their income.

*Smallest case*, with invented numbers. No trade, nobody builds. Taxes and what the state buys are 35% of GDP, pay is 65% of all income. Workers want to own two years of income, owners eight, $k$ is 0.05. Then 5% of GDP moves from pay to profits. GDP, in %:

| | Year 1 | Year 10 | Year 30 | Year 100 |
| --- | --- | --- | --- | --- |
| what they pile up is counted nowhere, as today | −2.0 | −2.0 | −2.0 | −2.0 |
| it is counted, the state goes on buying and borrows | −2.0 | −1.4 | −0.7 | −0.1 |
| it is counted, and the state buys only what it takes | −6.8 | −6.8 | −6.8 | −6.8 |

- **What counts is who wants to own how much.** If workers and owners want the same years, nothing moves at all. That can be read by income group.
- **A state that closes its books takes away what people want to own.** Then income falls until they want no more than there is. That is why states that close their books make this shortage deeper.
- **A state that buys 1% of GDP less** for good costs 2.1% of GDP at first and 2.9% in the end, its cut over the part that it takes in taxes.

**What the engine has of it.** The first, down to the floor. The third while no state answers. **The second is there behind a switch** (`wants`, off, never in the app) and missing in today's rules. The flow was there before: what households lend more than at the start, each month, in the accounts of a run (`lendingOf`). Its running sum is the book, and `household_wealth` is its start.

### The rule, before any code

**No new number is needed.** In the formula $k$ is also what people spend in a year of one more dollar that they own. Studies measured that: 3.2 cents of a dollar in shares, 1 to 5, and 3 cents of a dollar in homes, 2.4 to 7.2 ([the records](../../model/effects/wealth.ts)). They are of rich countries, most of the United States.

**The rule now has enough inputs in 59 countries.** The original 48 have the asset breakdown. Eleven more have an estimated total with no breakdown. The results below describe the original group unless stated otherwise. The remaining countries stay on today's rule. For each tenth of the people, $w_b$ is what it owns after debts over its income after taxes. A dollar of pay goes to the tenths as pay does today, a dollar from the state as those do, a dollar of profit as profit does:

$$
w_{\text{pay}} = \sum_b s_b^{\text{pay}}\,w_b, \qquad w_{\text{profit}} = \sum_b s_b^{\text{profit}}\,w_b
$$

So all of it adds up to what households own today. **That people own at the start what they want to own is an assumption of ours.** Nobody can read a wish from an account. Who gets the profit has two ends: who says in surveys that they live on it, or who owns things, since most profit is never paid out and no survey sees it.

| Years of income after taxes | Of pay and own work | Of money from the state | Of profit, by surveys | Of profit, by who owns | Spent at first of a new dollar: pay / profit by surveys / by who owns, cents |
| --- | --- | --- | --- | --- | --- |
| United States | 6.6 | 5.2 | 9.2 | 14.0 | 79 / 71 / 55 |
| Taiwan | 9.4 | 6.1 | 9.7 | 12.7 | 70 / 69 / 59 |
| Japan | 7.3 | 4.2 | 7.6 | 10.9 | 77 / 76 / 65 |
| Germany | 6.7 | 3.8 | 6.8 | 10.3 | 79 / 78 / 67 |
| Sweden | 6.0 | 3.2 | 6.6 | 8.5 | 81 / 79 / 73 |
| India | 4.1 | 2.4 | 4.2 | 6.4 | 87 / 87 / 80 |
| Brazil | 4.0 | 3.1 | 4.0 | 4.3 | 87 / 87 / 86 |
| Turkey | 3.5 | 2.5 | 3.5 | 4.0 | 89 / 89 / 87 |

In the middle of the original 48 countries, the four figures are 4.8, 3.2, 4.6 and 6.5. The invented case above has 2 and 8, so **it makes too much of who gets the dollar and too little of how much everybody saves of a new one.**

*What is weak in it.* The tenths of wealth are ordered by wealth and those of income by income, so taking them for the same people makes the difference between them too large. Between the poorest four tenths and the richest the split of wealth is ours, and for countries without a survey all of it is. The sources of income of many countries are the middle of similar ones. The code is `wantsToOwn.ts`, its proofs WO1 to WO4.

**What people spend and what they own**, one book for pay and one for profit. $\ell$ is what they take for lasting of their income $y$ ([as today](equations.md#what-lasts-in-an-income)), and $p$ what those spend at once who are short of money:

$$
C = \ell + p\,(y - \ell) + k\,(W - w\,\ell), \qquad W_{m+1} = W_m + \tfrac{1}{12}(y - C)
$$

- **It takes the place of four things**, and nothing is counted twice: the two ends of a lasting dollar, what is left unspent of a passing one, which is now owned and spent later, and what companies keep to build. A company that keeps a dollar has saved it for its owners. Everything that reads an old end goes by the book then: pay, benefits, and who has no savings left.
- **What a larger stock of machines costs to keep is no income of its owners.** So $y$ of owners is profit after tax less what the extra capital needs each month to stay as it is. Only what is built beyond that is owned more. Otherwise owners would spend the wear.
- **Two things are spent already by rules of their own**, stay as they are and are paid out of the book: what owners spend because the rate moved (`ownersHere.ts`), and the savings that people live on who lost their job (`savings_months`).
- **Growth.** A run tells everything against a country that grows as before. There what was put aside once weighs less each year, by growth $g$, and so does a debt. The engine counts that for the state's debt only where the state answers what it owes. The book goes by the same $g$, and by none where the debt has none. If the two differed, what is owned and what is owed would drift apart by $g\,W$ a year. With growth people spend $1 - (k + g)\,w$ of a new dollar at first and $1 - g\,w$ in the end: the rest keeps what they own in step.

**Everything that somebody owns, somebody owes or it stands there.** In every month: what people own more = what companies and homes were built beyond wear + what the state owes more + what other countries owe more. Two things don't fit yet. `lendingOf` counts people and companies as one, so it checks the sum of both books and not each. And some of what the state pays is got by nobody (`nobodyGets`: health, police). That is a gap of its own, to be shown as a line with its size, not hidden in the sum.

**Open, with two ends:** whether people count a company that earns more as worth more. Where they do, it is a new price of what they own already. Nobody borrows for it, so it stands beside the book as a line of its own and never in the sum above.

### Limits, written before any run

1. Without a shock nothing moves, to the last bit, and with the switch off neither.
2. What is owned more and what is owed more or built agree every month, but for the named line of what nobody gets.
3. **Nobody spends less because they earn more**: $(k + g)\,w < 1$. It holds in all 59 countries at 0.032 and up to $k = 0.05$, with growth (WO3). At 0.072 it fails for profit by who owns: in the United States without growth, and with it in Australia, New Zealand, South Korea, Spain and Taiwan too. So the upper end of homes can't be used for all that people own. No cap is built in: a run where it fails stops and says so.
4. If pay and profit want the same years, moving a dollar between them moves no spending.
5. What was saved in a slump that is over is spent again, at $k$ a year.
6. A state that buys less for good lowers GDP in the end by its cut over the part of a dollar that it takes, where no bank answers.
7. Where the state goes on buying, a dollar that moves from pay to profit lowers spending first and not in the end.

**What I expect.** In the first years people spend *less* of a new dollar than today, 79 cents of pay and 55 to 71 of profit in the United States before growth, and later more. So a shortage starts deeper and then closes by itself where the state goes on buying, but slowly: $1/k$ is 30 years, so after 18 years it isn't over. Where states close their books it doesn't close. Moving pay to profit does little in most countries, more in the United States. If a run shows something else, the rule or my reasoning is wrong, and the page will say which.

### What comes once

**The world boomed and crashed with this rule, and it was a fault of the rule.** With the rate expected to stay and profit going as surveys say, GDP of the whole world rose for 15 years and then fell within four. So a number after 19 years caught a phase of a swing and no level. The smallest world that does it is the United States, Germany and Japan. India and Mexico aren't needed for it.

It takes two things together. Companies build for what they expect to sell, and owners spent the profit on what was built as if it stayed. So building brought customers and customers brought building, until the rates of all banks were at zero. Take away either and it is calm. With the banks held still it is worse. Tighter credit isn't the cause, and neither is how much of what they own people spend, at 1 or at 5 cents.

**An order that closes a gap comes once.** Companies know that and build nothing for such customers ([investment](companies.md#investment)). Who works or owns there can't believe the opposite about the same dollar. So nobody takes it for lasting. It is theirs, and what they don't spend they own.

$$
o = I - u, \qquad o_{\text{pay}} = (1 - t_w)\,o \sum_s \mu_s\,\alpha_s, \qquad o_{\text{profit}} = (1 - t_\pi)\,o \sum_s \mu_s\,(1 - \alpha_s)
$$

$I$ is what companies got delivered more than at the start, $u$ what the capital that they added needs each year to stay as it is, $\mu_s$ what kind of business $s$ adds here to a dollar of investment, its suppliers with it, $\alpha_s$ the part of that which is pay, and $t$ the part that the state takes at the start. Machines from abroad are in none of it. Of $o_{\text{profit}}$ owners spend nothing at once, of $o_{\text{pay}}$ workers spend what they spend of any dollar that may pass. No new number is needed. The code is [comesOnce.ts](../../src/engine/model/comesOnce.ts).

**Written down before the first run**, and what came:

1. *A country that settles ends the same with and without it, since at rest nothing is built beyond $u$.* Yes: with the bank still and a twentieth of the shock, for each 1 of the whole shock the United States end at +1.8 and +1.8, Germany at +0.7 and +0.6, Japan at −1.4 and −1.5, India at −4.2 and −4.1. Brazil settles in neither (CO3 for the rule alone).
2. *The book closes as before.* Yes, also where companies hire (OH2).
3. *Down as up.* Yes (CO1).
4. *What comes once lies between nothing and what was built beyond $u$.* Yes, in every country (CO1).
5. *A tiny shock gives the same path as a full one, scaled, while no bank is at zero.* Not tested: banks reach zero early, and with every bank still the paths run into the limit of what people can make.

GDP of the United States, Germany and Japan alone in a world, in %, over 40 years. "All of it" is a trial beside it: every dollar built beyond $u$ counts as profit that comes once.

| | Profit by surveys: highest, then lowest after it | At the end | Profit by who owns: highest, then lowest after it | At the end |
| --- | --- | --- | --- | --- |
| Before | +22.1, then −4.6 | +26.9 | +21.4, then −5.0 | +25.6 |
| **What comes once isn't planned on** | +21.7, then +15.7 | +17.0 | +18.2, then +10.3 | +12.3 |
| All of it | +20.9, then +18.1 | +18.1 | +15.6, then +13.0 | +13.0 |

**In a world of the 40 largest economies**, over 40 years, with the rule and with [the customers who leave too](#customers-who-leave-with-the-order), highest and then lowest after it:

| | Before | Orders come once | **Their customers too** |
| --- | --- | --- | --- |
| United States, profit by surveys | +22.9, then −1.3 | +19.6, then +13.3 | **+19.3, then +14.2** |
| Japan, profit by surveys | +22.3, then −1.3 | +17.8, then +12.0 | **+17.5, then +12.8** |
| All 40, profit by who owns | +7.5, then +5.2 | +7.3, then +6.1 | **+7.1, then +6.1** |
| All 40, rate comes back, profit by surveys | +9.8, then +6.4 | +8.8, then +7.2 | **+8.7, then +7.2** |

So the crash of the whole world was one of profit by surveys with a rate that stays. With profit by who owns, small worlds crash and the large one only dips. India still swings there, from +5.8 in year 21 to −3.7 in year 25.

#### Customers who leave with the order

The crash was gone with this, and slower waves were left. Workers spend a part of their pay on such an order at once. That brings companies sales, others earn on these and spend a part again. All of it ends with the order, but companies took those sales for customers who stay and built for them. Now they leave them out, and what is earned on them comes once as well:

$$
x_t = m\,(p_o\,o_{t-1} + p_x\,g_{t-1}\,x_{t-1}), \qquad x \to \frac{m\,p_o}{1 - m\,p_x}\,o
$$

$x$ is what people want to buy with that pay, $m$ what workers spend of a dollar that may pass (the plain average of the groups, as for all their pay that may pass. Weighted by who is paid for an order it would be 5% lower in the three countries here, 2% higher in India, and from 13% lower to 15% higher in all. With 5% less the first number below is 0.143 and not 0.138), $p_o$ and $p_x$ the pay after tax that comes with a dollar of orders and with a dollar that people spend, $g$ the part that they really got. Where goods are short, only what was sold is left out. No new number is needed. The rule was written down before the first run. Beside it ran a trial that stops after the first round. That each round takes a month, and that only what was sold is left out, came after the first run, for the sake of the books. It moved the first number below from 0.137 to 0.138. That companies then build as if neither the orders nor their customers were there is CO6, the sum of all rounds is CO5.

| | Taken for customers who stay | First round left out | **All rounds left out** |
| --- | --- | --- | --- |
| The three above, every bank still, small shock: moves in years 30 to 40 against years 0 to 20 (CO4, below 0.20) | 0.28 | 0.21 | **0.14** |
| The three above, banks as they are, profit by surveys: highest, lowest after it, end | +21.7, +15.7, +17.0 | +22.6, +15.0, +17.1 | **+22.7, +16.9, +17.6** |
| The same: points moved in years 30 to 40 | 4.6 | 4.2 | **2.1** |
| India and Mexico as a world of two: highest, lowest after it | +5.3, −14.3 | +5.4, −11.8 | **+5.6, −8.6** |

- *A country that settles ends the same.* Yes: with the bank still and a twentieth of the shock, scaled up to the whole shock. Each as the only country in its world ends at the same as in 1 above: the United States +1.8, Germany +0.7, Japan −1.4. With the rest of the world as at the start they end higher, with and without the rule: +15.2 and +15.1, +6.9 and +6.9, +10.5 and +10.5.
- *Waves die down.* Yes for the three (CO4), but slowly. A seventh is left after 30 years. The United States and Germany alone move as much as before. Without the whole wealth rule the three reach 0.37 by the same measure, so what is left isn't of its making alone.
- *India and Mexico don't swing any more.* No, as expected before the run.

#### What still turns, and what is weak

**India and Mexico still fall.** If companies there don't build for what they sell, no swing is left. What stays then is slow: from +2 in year 14 to −3 in year 40, with both rates at zero. Mexico's state owes 60% of GDP less by then and India's 26%, so people own less and spend less to get it back. That is what the wealth rule says, in runs where the state answers nothing. All of them count imports [at usual output](#question-2-what-brings-a-money-back).

**India by itself goes up and down for ever for another reason: its bank.** It does so without this whole rule too, between 0 and +7, while its rate goes from 0 to 6% and back in eight or nine years. Without the wealth rule and with the rate held still it comes to rest. If companies don't build for what they sell it doesn't. With the wealth rule it turns even with the rate held still, down to −9% in year 36, scaled up to the whole shock.

That its bank believes something wrong about its rate isn't the cause: [with the true answer it turns as well](rate.md#asked-in-a-slump-the-answer-is-another-one). What happens is this. A rate of 0 lifts GDP to +7%. Then nobody is idle, so the bank takes its help back within three years, though without it India rests at −2.5%. For a while nothing shows, since more is asked for than can be made. When nobody waits any more, GDP falls by 10 points in three years, and the bank begins again. A trial shows that there is one resting state and no trap: if the state buys 1% of GDP more for good, GDP ends at −0.7%, whether that begins before the fall or after it. Before the fall it only delays it by a year. In the engine nobody waits in line. Who finds no goods keeps the money, and a company earns as much less, since the good was never made. So all together have no more to spend later, and next month everybody asks anew by what they earn then. In life some would still want what they didn't get, and prices would rise more. Neither is in the engine yet.

**The facts aren't the reason, but India's are weak.** What people in Mexico own is published. For India the homes are a guess, and they are six tenths of all that people own there ([what was read](../research/wealth_large.md)). The three countries that turn have published numbers.

**What is weak here.** In a run the pay on such orders mostly comes to people who were out of work and are hired back, and they spend by a rule of their own. So what companies leave out needn't be just what such customers buy. How far the two lie apart isn't measured. The split into pay and profit is that of the start. While a company fills an order with people who have time to spare, nobody earns more pay on it, so workers then learn a loss that they never had, and owners a gain. Homes that are built to close a gap still count as if they went on. And what owners spend is split by reason in the parts of what they plan with: if these nearly cancel out, the parts could get large while their sum stays right.

### What came

*The rule is in the engine, switched off* ([ownHere.ts](../../src/engine/model/ownHere.ts)). Of the limits, 1 and 2 are proven in runs of six countries, at both ends of the bank's rate and of who gets the profit, with a state that answers what it owes and without (OH1 to OH4), limit 1 against the same run without the rule, 3 for all 59 countries as of 2 January 2027, 4 to 7 in the smallest economy, beside the engine (`ownBook.test.ts`). **4 to 7 are neither passed nor failed yet in a run.**

**One book, not two.** $k$ is the same for everybody, so two books always add up to one. What a new dollar of each kind sets aside at first still goes by who gets it.

**One country alone**, 2% of all jobs lost in each of three years, all output kept, the rate learned, no state that answers. After 40 years, against today's upper end:

| | GDP, today's rule | GDP, profit by surveys / by who owns | What people own more, % of GDP |
| --- | --- | --- | --- |
| United States | +0.38 | +0.29 / +0.21 | −4.1 / −4.6 |
| Germany | −0.05 | +0.07 / +0.07 | +24.0 / +32.9 |
| Brazil | −0.02 | −0.34 / −0.35 | −35.7 / −36.1 |
| India | −0.41 | −1.42 / −1.52 | −11.2 / −11.1 |

**The whole world**, 4% of all jobs lost in each of five years. GDP after 18 years, in %: today's upper end, then the rule with profit by surveys / by who owns:

| | As the engine is | If every country made its machines itself |
| --- | --- | --- |
| United States | +15.5, then +4.9 / +0.9 | +26.0, then +14.9 / +8.7 |
| Germany | +2.0, then +1.6 / −0.1 | +11.7, then +15.3 / +11.4 |
| Japan | +0.4, then +2.7 / −0.9 | +7.5, then +15.3 / +8.2 |
| Taiwan | −20.9, then −24.1 / −23.6 | −3.2, then −1.4 / −5.3 |
| India | −2.1, then −10.8 / −9.6 | −0.5, then +4.7 / +3.4 |
| Mexico | −6.5, then −13.8 / −12.2 | +12.1, then +9.1 / +9.4 |

**I expected a shortage that closes slowly. In the world as the engine is, it grows in India and Mexico.** One cause is known, and it was there before this rule. What a country pays abroad for machines reaches nobody: no other country sells them. Added up over all 180, that is 0.6% of the world's GDP a year after three years, 2.1% after ten and 2.7% after 18, and under today's rules 2.4% after ten. A book that adds up sees it, since people own less and nobody owns more.

The second column is a trial, no repair. It takes the leak away, but leaves the money with the buyer and not with those who make machines, so it also adds to what is bought at home. There GDP in India no longer falls by the rule, Mexico's is above the start, and in Germany and Japan the rule does what was expected.

**Not explained yet:** in the United States the rule lowers GDP in both columns, and people own less in both, 27% of GDP less with the leak and 7% without. Its state isn't the reason: it owes more than without the rule, not less, after 18 years 9.5% of GDP more than at the start against 22.7% less.

**Since then the makers are paid**, behind a switch of its own ([what came](machines-abroad.md#what-came)). GDP is higher in most countries, but in India and Mexico the rule still lowers it by 6 to 10% after 18 years, and in the United States by 13 to 15%. So the leak was a fault of its own and not the reason. The reason [is known now](#what-comes-once): those runs caught a boom and a crash of the whole world, so none of the numbers after 18 years on this part of the page is a level. **Until a table of all countries has been run again the rule stays out of the app.** In Germany and Japan the rule raises GDP there, but for Japan with profit by surveys, where it changes nothing.

**A second sum that isn't zero.** What states pay to lenders abroad for their debt moves in every country and arrives in none. After 18 years states pay 0.5% of the world's GDP a year less than at the start, under today's rules 0.8% more. [Who owns what](claims.md) asks for both to be passed on, in its point 6.

So **no table of all countries says anything about this rule before the money for machines arrives** (task 1040).

**What companies built is counted in dollars here, not in places.** The engine's own stock of capital (`capital.ts`) counts the places it equips, and those hold more or less in them as the bank's rate moves. With that stock the books missed each other by up to 0.2% of GDP a year. Now every dollar invested is in the book, less the part that has to be replaced in a year, which OH2 works out from the country's facts by itself. That part holds growth, so what stands in companies is always counted against a growing economy. Homes, debts and claims abroad are so only where the state answers what it owes. With an answer growth comes off everything once (OH4).

**A test held apart:** that the richest 1% spend 50 cents of a dollar for life in the United States (today's lower end). It isn't used here. For profit by who owns the rule gives 55 in the first year, before growth, and more later. That is another question than a dollar for life, so it agrees at most in kind.

## Question 2: what brings a money back

By theory a money is worth what it will be worth in the end, and what it brings more or less until then.

1. **In the end** it stands where trade pays for what is owed abroad, with as many at work as usual.
2. **Until then** it differs by the sum of the gap between the rates, after inflation, over the path that everybody expects. Today that is the gap of the day times 20 months, whatever people expect.

What follows:

- **At the end where the rate comes back** the sum is about $\tau + T$ months times the gap: 56 in Brazil and 32 in the United States, not 20. So the money falls *further* at first. It comes back only as cheaper goods find buyers abroad and the bank takes its cut back.
- **At the end where the rate stays** there is no sum: a gap that never closes has no price. There only 1 can say what the money is worth. A rule that gives a number there hides that.
- **Imports that idle people don't buy come back with their work.** Today they count as money saved for good, and that makes moneys dear.

**A first rule for these imports failed.** It counted all that idle people would make. Taiwan's money ends 12% dearer with it, not 21%, and Sweden's 2, not 10. But if the state buys 3% of GDP less for good, everybody in Mexico and Thailand is back at work, and the rule still waits for their imports after 19 years. Behind that stands something else: GDP there stays 3.6 and 1.8% lower with as many at work as before. Fewer customers make people sell less, not lose work, and the bank sees no gap. That is a finding of its own (F37).

### Where trade ends

**In the engine behind a switch, `importsReturn`, and off.** The measure is in [usualOutput.ts](../../src/engine/model/usualOutput.ts), its proofs in [usualOutput.test.ts](../../src/engine/proofs/usualOutput.test.ts).

**The question.** Trade counts what a country buys abroad less for good. What it buys less because of a slump comes back. So the rule has to know how much of the missing output is a slump. Today it takes the goods that stay unsold next to a machine, and that is too little in three ways:

- **Machines wore out** while customers stayed away. They can be bought again.
- **Who is out of work beyond that** would make more than at the start, since machines do a part of the old work.
- **Who fell back on informal work** isn't out of work in any count. In Thailand that is 8 of 100 workers after 18 years, in Korea 7.

**The rule.** What counts is how far GDP is from what all people would make in normal times, each as much as they can:

$$
s = q + N + \min\big(0,\; a\,(n - f) - h + l\big),
$$

$q$, $a$, $n$, $h$ and $l$ as in R10 of [the equations](equations.md): what is asked for against what people make in normal times, what one more person makes, who is at work beyond the usual, whom companies hired for more customers and whom they let go. $f$ are those who fell back on informal work, and $N$ what companies sell less to them. What $N$ buys is made, only not by a company, so it isn't missing. The imports that come back are $-s$ times what a dollar made here buys abroad, the part that was in the engine before.

A bank leaves out two of these. It cuts for the idle, and no rate brings customers to people who have work. Trade asks another question, so it counts them.

**No new number.** All of it is told by the run.

**What it does.** The world together stays nearly where it was. Countries whose money rose because they looked poor for good fall far less:

| GDP after 18 years, % against no AI | owners spend it, before | with the rule | and the bank sells its money | owners keep it, before | with the rule | and the bank sells its money |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| Thailand | −26 | −9 | −5 | −27 | −17 | −15 |
| Taiwan | −20 | −3 | 6 | −22 | −12 | −4 |
| Japan | −13 | 1 | 4 | −15 | −7 | −5 |
| Switzerland | −9 | 0 | 6 | −20 | −10 | −5 |
| Sweden | −8 | 4 | 8 | −14 | −4 | −1 |
| Korea | 21 | 11 | 12 | −1 | −1 | 2 |
| Mexico | 12 | 12 | 12 | 12 | 2 | 0 |
| India | 1 | −1 | 3 | 4 | −2 | −4 |
| Poland | 6 | 4 | 8 | −2 | −3 | 0 |
| Germany | 12 | 12 | 14 | 1 | 1 | 4 |
| United Kingdom | 17 | 20 | 16 | 5 | 6 | 5 |
| United States | 26 | 26 | 26 | 6 | 7 | 8 |
| Brazil | 14 | 14 | 14 | 15 | 15 | 15 |
| Türkiye | 16 | 16 | 16 | 17 | 17 | 17 |
| World | 11.3 | 11.2 | 11.3 | 1.3 | 1.0 | 0.9 |

"Before" lets the money rise at a bank that is at zero, as the first column with the rule does. Mexico and India lose at the end where owners keep what they gain. Our reading, not tested apart: the rule by itself makes their own money cheaper, but a money is a price against others. Once those of Japan and Thailand rise less, theirs falls less.

**Where it fails.** Limit 1 says that no import waits for the end of a slump once as many have work as usual. If the state buys 3% of GDP less for good, everybody is back at work after 19 years, and the rule still counts output as missing: 1.6% of GDP in Mexico and 0.8 in Thailand, 0.5 in Korea and Brazil, 0.3 in Japan and the United Kingdom. In the United States and Sweden it is at most 0.2. The measure is right that people could make that much more. They have too few customers: where customers leave, only about half of the people who are too many are let go, also after 19 years, while kinds of business that grow hire one for one. The half comes from studies of the first five years (`jobs_per_output_years`), and the engine keeps it for good. The state's own staff was kept by the same rule until it was mended ([work](work.md)), and with it the United States and Sweden missed 0.9 and 0.8%. In Mexico and Thailand something else is at work too: counting places one by one ([closing](closing.md)) hardly helps there. The bank looks for people out of work, finds none and does nothing, so the run never brings these customers back (F37). Until that is solved, a money counts on imports that don't come. It is an expected failure in the proofs, one for each country, and it keeps the rule out of the app.

**What it doesn't say.** Trade here goes by the goods of the start: who gets richer buys more of the same abroad. So a country whose usual output grows less than that of others gets a dearer money. In life, who makes more also makes new things and sells these abroad, and then a country that grows can keep its money where it was. The engine's trade itself knows no new goods, and a money that counted on them would wait for customers who never come here. It is open for both together.

Machines that wore out can be bought again, but the rule names nobody who pays for them, and many come from abroad.

Who gave up looking for work isn't counted, though some of them would come back. After 18 years at the upper end the workforce is 2% smaller in Sweden, Switzerland and Germany, 1% in the United States and 0.3% in Thailand, those who retired early among them. The proof that people in informal work are counted right looks at the first month only.

## Limits, written before any code

1. Where as many have work as usual, no import counts as missing for a slump. **It fails with the second rule**, see [where trade ends](#where-trade-ends).
2. What counts as missing is never more than what the idle would make, times the part of a dollar that is spent abroad. **Changed on 31 December, after a look at what is missing in Thailand:** what those at work could make on top counts too.
3. After a cut of demand that lasts, with everybody back at work, the money ends no dearer than at the start, before what prices do. It holds with the second rule in Mexico, Sweden, Thailand and the United States.
4. Two countries with the same room, the same shock and the same facts see no move.
5. The part from interest is the sum over the path, and it shrinks as the end comes nearer.
6. Each rule has a switch of its own, and off means the same to the last bit.

## The order

Agreed with the lead on 31 December 2026:

1. **What holds demand** (question 1): on paper first, no code.
2. **What people learn of a rate that stays low** (1286, with F36). It gives one path in place of two ends that are both wrong after 18 years. It doesn't hang on the first, so it begins now.
3. **The money by that path** and by where trade ends (1472).
4. **Imports of the idle**, after the finding on Mexico and Thailand (F37).

No number here is chosen so that a table looks better. If the shortage stays after all four, it is a result.
