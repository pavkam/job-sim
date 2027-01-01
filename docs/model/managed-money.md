# Banks without a goal for prices

**In the engine behind a switch, `plans`, for three countries** (task 1776, `src/engine/model/moneyPlan.ts`). Behind another, `heldClose`, a money that is held close to another goes with it: [what that does](#what-holding-the-money-does). 40 countries have a central bank that neither aims at a rise in prices nor ties its money to another. They make 19% of what the world makes, China alone 16.5%. Today their rate stands still whatever happens. Facts: [managed_money.md](../research/managed_money.md).

## Which of three things such a bank does

1. **It says itself that it aims at prices**, names a number and publishes a rate. Then it is a bank with a goal, whatever the IMF files it under, and the [rule for those](money.md#the-central-banks-rule) is its rule.
2. **It holds its money close to another, and money may cross the border.** Then the rate isn't its own. Were it lower than the other bank's, everybody would take their money there until the reserves are gone. Its rate moves as the other bank's does, like that of a [peg](exchange-rates.md#tied-to-the-dollar).
3. **It plans how much money there is.** Then the rate isn't a free choice either. It is what makes people want to hold just that much. This rule is new.

## The rate that goes with a planned amount of money

**How much money people hold.** Money on hand earns nothing, or less than the rest. Fetching it costs time. Who spends $Y$ in goods a year and fetches it in equal parts holds on average

$$
\frac{M}{P} = \sqrt{\frac{b\,Y}{2\,i}}
$$

with $b$ what one trip costs in goods and $i$ the rate that the money would earn elsewhere (Baumol 1952, Tobin 1956). A trip costs time, so $b$ moves with real pay $W$. Whose payments come by chance and not by plan keeps a reserve instead (Miller and Orr 1966), and the more, the more the payments jump about. If more output means larger payments, their spread grows with $Y^2$. If it means more payments of the same size, it grows with $Y$ alone. Growth is a bit of both, so $a$ lies between 1 and 2:

$$
\frac{M}{P} \propto \sqrt[3]{\frac{b\,Y^a}{i}}
$$

The first fits people, the second companies (Alvarez and Lippi 2007).

**What follows for the rate.** Let $P, Y, W$ be prices, output and real pay against the path without the shock, 1 where nothing happened, and $\mu$ the money there is against that path. The money that people want is the money there is only if

$$
\frac{i}{i_0} = \frac{P^2\,Y\,W}{\mu^2} \quad\text{(payments by plan)}, \qquad \frac{i}{i_0} = \frac{P^3\,Y^a\,W}{\mu^3} \quad\text{(payments by chance)}
$$

The powers 2 and 3 say how people behave. They come from two theories and not from old data, and the run shows how much hangs on them. We take the first, and hold the second against it.

## The plan, over many years

How the plan is made matters far more than the powers. A plan is made anew every year, for the output that is expected and for the rise in prices that the government or the bank names. Two ends:

- **The plan never follows.** $\mu = 1$. More output finds no more money, so either prices fall or the rate rises, for all 18 years. $P^2 Y W$ is GDP in money times pay in money: if people earn and spend as much money as before, this bank does nothing, also when AI makes goods cheaper.
- **The plan follows what is made, and holds on to prices.** Each January it adds the money that last year's change of output and pay calls for at an unchanged rate, and none for prices that left their goal:

$$
\mu_t^2 = (Y\,W)_{\text{at the last plan}} \quad\Rightarrow\quad \frac{i}{i_0} = P^2 \cdot \frac{Y\,W}{(Y\,W)_{\text{at the last plan}}}
$$

  So it answers prices for as long as they are off, and output only within the year. In a slump that lasts, it takes the lower output for normal and helps only by as much as prices fell.

Either way the rate moves in proportion to where it stands. If GDP falls by 10% and prices by 5% with pay unchanged, it falls within the first year by 19% of itself (23 to 31% with payments by chance): in China from 3% to 2.4, in Nigeria from 27% to 21.9. It never gets to zero, so no floor holds anything back.

## What the money is worth, and who pays for that

Today the money of all 40 floats with trade and debts, while the rate stands still. For those that hold it close to another (`currency_arrangement` stabilised, crawling or a peg) that is wrong: their money goes with that other one, and prices and pay at home follow as for [everybody tied to it](exchange-rates.md#tied-to-the-dollar).

Whoever holds the worth of its money and also sets a rate of its own has to buy or sell for it. If its rate is above the other one, money comes in: the bank pays its own rate on what it issues and gets the other rate on what it buys, and the difference is its loss, so the state's. If its rate is below, money goes out until the reserves are gone. So:

| | money may cross the border | it may not |
| --- | --- | --- |
| money held close to another | the other bank's rate, with nothing left to decide | its own rule, and the bank pays the difference on what it buys |
| money that floats | its own rule, and the money moves with the rate | its own rule, and the money moves with trade alone |

How open a border is by law, no fact says that we may take. What did cross it, we have: loans, bonds and shares owned abroad and owed to people abroad. So a country that holds its money close gets both columns as two ends, and beside them stands how much could leave against the reserves there are.

## China

China holds its money close to the dollar, steers by an amount and a rate, and the government approves both. What people abroad could take out (loans, bonds and shares) is 19% of GDP, and so are the reserves. Its law closes the border for most of the rest: 50,000 dollars for each person and year, capital only after examination, and stocks and bonds only through institutions that are allowed to. So the other bank's rate is no end for China, and it gets the right column with two rules of its own:

1. the planned amount, with the plan that follows what is made, since the government's plan for 2026 lets money "rise in step with projected economic growth and CPI levels" and names growth of 4.5 to 5% and a rise in prices of about 2%,
2. a bank that answers prices and work, as those with a goal do.

## What holding the money does

**The rule.** Such a money is worth what the other one is. Its bank buys the other money instead of letting its own rise, so what the country sells abroad beyond what it buys there pulls at both moneys together, as in a union. The same holds for whoever ties its money to another by a promise. Interest moves the two only by the other bank's rate, since lenders can't move what a bank holds. Proofs: [HC1 to HC7](../../src/engine/proofs/heldClose.test.ts), in whole runs [HC8 and HC9](../../src/engine/proofs/heldCloseHere.test.ts).

**It matters far more than the plan.** The app's own story "AI stops improving", everywhere at once, all 181 countries, all new rules, one end of what owners spend. GDP after 5, 10 and 19 years in %, banks at their floor selling as it takes:

| | money floats by trade, as today | held close | held close, and nobody else sells |
| --- | --- | --- | --- |
| China | −9.9, −21.5, −23.0 | −3.1, −6.4, −2.7 | −0.7, −1.5, −0.6 |
| Bangladesh | −5.6, −17.2, −22.4 | −0.9, −6.4, −6.6 | 0.4, −2.3, −4.6 |
| Algeria | −3.3, −11.8, −14.7 | −0.8, −4.6, −7.8 | 0.0, −3.2, −7.3 |
| Saudi Arabia (tied) | −2.1, −4.3, −1.9 | −3.3, −8.8, −9.0 | −2.3, −6.8, −7.6 |
| United States | 7.4, 11.9, 17.9 | 6.2, 7.3, 10.5 | 7.1, 10.0, 11.8 |
| India | −0.6, −5.2, −11.8 | −1.0, −9.8, −15.2 | −0.4, 0.1, −6.9 |
| Mexico | 0.2, −1.3, −1.7 | 0.1, −7.8, −6.9 | 0.3, 3.6, 3.0 |
| all | 0.2, −0.7, 1.8 | 0.9, −0.5, 1.7 | 0.5, −0.3, 2.0 |

Among 25 countries we held the money with the rate still, and then with the plan as well: no country moves by more than 0.1 points. Today China's money rises by 23% in ten years there, since prices fall, it buys less abroad, and nothing holds it. That was a fault of the model and not of China. The plan moves its rate by half a point.

**Others carry it, and here is the road.** All together gain next to nothing. We ran India and Mexico again by themselves, hearing the world in which China's money floats, and swapped in one thing at a time from the world in which it is held. GDP in year 10, 25 countries:

| | India | Mexico |
| --- | --- | --- |
| China's money floats | −3.4 | 0.4 |
| others buy less in all | −3.3 | −1.8 |
| China and the United States sell cheaper | −12.3 | −8.5 |
| what their own money buys | −2.4 | 2.9 |
| all of it | −10.2 | −8.0 |

So it is the price: buyers move to China and to the United States, whose money no longer falls alone. India sells 10% less abroad for that and not 4%. That is theory. **The size is not only that.** Their own banks have no cut left by then and can't answer. And India's boom, which ends in both worlds, ends two years earlier and goes 3.5 points deeper. Why it ends so suddenly is open (task 1845). Until that is settled we don't trust the size for India.

**What it costs China's bank** is in the run now ([reserves.ts](../../src/engine/model/reserves.ts)). It buys the dollars that trade leaves over, 2.2 to 3.4% of a year's GDP each year after ten years. After 19 years that has added 26 to 38% of GDP to the 19% that it holds today. It pays 2.6% on what it issues for that and gets the 0.2% of the American bank, a loss of 0.2 to 0.5% of GDP a year after ten years and 0.6 to 0.9% after 19. The two ends are other banks that sell their money, and other banks that don't. The state gets that much less, who holds the bank's paper here gets their interest, and what the other bank pays comes from abroad. It moves GDP by less than 0.1 points, since the state borrows it. Whether a country goes on for so long is its choice, and no theory tells us.

**Not in it:**

- On the 19% that it holds already, China's bank also earns less once the American rate falls. No country's income from abroad follows the rates there yet.
- Where nobody publishes the bank's own rate, the cost isn't known and nothing is booked.
- Where people may take their money out freely, the rate is the other bank's. Five countries by [research's record](../research/money_leaving.md), next step. Until then they are held with a rate of their own.

**Who else might be held and floats here?** Thailand no: its bank lets the money float and only calms wild days. Taiwan no: its bank speaks of a managed float "to contain sharp exchange rate fluctuations". And 15 banks with a goal for prices let theirs move so little that the IMF doesn't call it floating, India and Turkey among them. They say themselves that they have a goal, so they keep its rule. That is a judgement, and where it is wrong, their money moves too much here.

## Who has no rate

15 of the 40, among them Venezuela and Sudan: $i/i_0$ is known and $i_0$ isn't. They stay as they are, and the page of the country says so. Whoever says it watches several signs gets the second rule of China, as far as its law names prices and work.

## Before the first whole run

Written down first, so that nobody bends it afterwards:

- **What the bank sees** is last month's prices, output and pay. Pay is that for the same work: where mostly low-paid jobs go the average rises, and nobody's hour costs more.
- **Each January the plan is made anew, and the rate moves in one step.** That is the plan and no swing. A turn in any other month counts as one, by the measure of R14. Nothing is smoothed to stop it: if the rate swings between two Januaries, that is a finding.
- **Who gets this rule:** countries whose bank steers the amount of money and publishes a rate. Three of them let their money float: Nigeria, Belarus and Congo. For them it is the rule. Eleven hold it close to the dollar, China among them: they get two ends, this rule and the rate of the other bank, until a record says how open the border is by law. The list isn't in the engine: both come from the facts of the country.
- **Gambia and Tajikistan** steer the amount too, but their banks name a goal for prices. They get the rule of those with a goal, behind the same switch.
- **Open: what people expect.** The three ways to see what comes were made for a bank that closes a gap. Who knows this plan knows what January does. That is a step of its own.
- **Open: the words.** The app would say of such a rate that prices moved it, with the effects of a bank with a goal beside it. Before the app shows it, it needs its own.

## Proofs, written before any code

Of the rule by itself, which is algebra and only guards the code:

1. At the rate of the rule, people want the money there is, for drawn $P, Y, W, \mu$ and both powers.
2. Nothing happens, and the rate is the same to the last bit. Off means the same.
3. A plan that never follows, and as much GDP and pay in money as before: no move, however much cheaper goods get.

These hold (PM1 to PM5), and in the money block by itself the rate is the one of the rule, no floor ever holds it back, and which jobs are left doesn't move it (PM6 to PM8).

**In whole runs, for Nigeria, Belarus and Congo**, at both plans and all three ways of holding money: no other country moves (PM9), the rate doesn't turn between two Januaries, with and without the rule for hiring (PM10), prices and output end nearer to their start than with a rate that stands still (PM11), and after one change that lasts it comes to rest (PM12). The app's own story after 19 years, where it happens in that country alone:

| | rate at the start | plan never follows | follows what is made | GDP, rate stands still | never follows | follows what is made |
| --- | --- | --- | --- | --- | --- | --- |
| Nigeria | 27% | 22.3% | 24.0% | −8.8% | −3.3% | −5.5% |
| Belarus | 9.3% | 5.9% | 6.9% | −14.8% | −8.7% | −11.9% |
| Congo | 12.5% | 9.8% | 11.0% | −6.0% | −4.0% | −5.2% |

Most of that comes by the worth of the money. With a rate that stands still while prices fall, saving there pays more and more, and the money gets dearer. Through loans the rate does little: of a change, 40% reaches who borrows in Nigeria and 2% in Congo. Where the same happens everywhere, no money gets dearer against another, and GDP ends at most 0.6 points higher.

These runs have none of the other new rules but the path of the rate. What follows was the list before the code. Of it, 5 and 6 are done, 4 for the three countries and not in the world yet:

4. China and Nigeria alone and in the world come to rest, with both plans.
5. With a plan that holds on to prices, prices end nearer to their goal than with a rate that stands still.
6. The rate doesn't turn round from month to month (R14).
7. A bank that takes its rate from another moves only with that one. Money held close to the dollar moves with the dollar.
8. What a bank loses by holding its money, the state gets less, and somebody abroad or at home gets it.
9. **Test, never a source:** what the rates of such banks did in 2008 to 2010 and 2020: [below](#a-test-the-rates-of-2008-and-2020).

## A test: the rates of 2008 and 2020

The rule was written before research looked these up. Output and prices are held against going on as in the year before ([sources](../research/managed_money.md)), pay is left out, since we don't have it, and the plan never follows. Change of the rate as a part of itself, in %:

| | output | prices | by plan | by chance | what it did |
| --- | ---: | ---: | ---: | ---: | ---: |
| China, 2008 and 2009 | −8 | −4 | −16 | −19 to −26 | −29 |
| China, 2020 | −4 | 0 | −5 | −5 to −8 | −7 |
| Nigeria, 2020 | −8 | +2 | −5 | −4 to −12 | −15 |
| Argentina, 2020 | −8 | −8 | −22 | −28 to −34 | −35 |

Right in direction and order in all four, also in Nigeria, where prices rose faster and the rate fell all the same. Mostly too little: these banks went further than even the largest end, except China in 2020. Lower pay would close a part of that, and so would a government that plans more money in a slump. Four cases prove little. Argentina's bank watches several signs, so it doesn't get this rule at all. We don't choose an end by this table.

## What it leaves out

- **The theory is about cash and money on call. Most plans are about more than that**, savings at the bank among them. These earn interest, so holding them costs only what is missing to the best rate. If banks must keep a fixed part idle, that is a fixed part of $i$ and drops out of $i/i_0$. Whether it is one, we haven't looked.
- A government in a slump may plan more money than last year's output calls for. Then the rate falls further than both plans say.
- People get used to another rate only slowly. Until they do, the rate would have to move more than this.
- Limits on lending that a bank sets by order, as China's does.
- We haven't opened the three papers (Baumol 1952, Tobin 1956, Miller and Orr 1966): the one library that we tried refuses programs, and the terms of JSTOR forbid automatic downloads. Their powers were read in others who built on them: 1/2 for the first two (Benati, Lucas, Nicolini and Weber, Minneapolis Fed) and 1/3 for the third (Alvarez and Lippi, NBER 13416). A person has to open the originals.
