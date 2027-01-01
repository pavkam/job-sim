# What a country's money is worth

Code: [worth.ts](../../src/engine/model/worth.ts) (why a money is worth more or less), [moneys.ts](../../src/engine/moneys.ts) (all moneys of the world against each other), [claims.ts](../../src/engine/model/claims.ts) (what is owned and owed, by money), [pull.ts](../../src/engine/model/pull.ts) (what prices do to trade). Equations and proofs: [The model as equations](equations.md).

## The rule

Every money has one number, $v$: what it is worth against the average of all others, 1 at the start, higher when it buys more. Everything is counted against the start, so what differs between countries today stays as it is. In logs, five parts add up:

$$\ln v = S + D + L - (p - p^*) + B$$

| Part | What it says | Where the size comes from |
| --- | --- | --- |
| $S$ interest | Where money earns more than elsewhere, lenders pay more for it at once, until nobody gains by moving. $S$ is the gap between the rates times the time that people expect it to last. | `rate_gap_lasts_months`: how fast such gaps have faded since 2001. 20 months, 15 to 64 |
| $D$ debts abroad | The more a country owes abroad, the more lenders ask for holding so much of one country, and they pay less for its money until it brings them that. | `debt_abroad_premium`: 1 point a year for 100% of GDP, 0.25 to 1.9 |
| $L$ trade | In the end what a country sells abroad pays for what it buys and owes there. $L$ is the worth at which it does. | from the country's own trade, and how far buyers move in the end (`trade_price_years`) |
| $p - p^*$ prices | Where prices rise faster than elsewhere, the money buys less. | from the run |
| $B$ the bank sells its own money | A few central banks have kept their money down when their rate was at zero. They buy foreign money, and that lifts the moneys of others. It stands in for the cut that they can't make: as much as that cut would have done, and no more. | `money_held_down`, and at most what they bought a year (`money_held_down_bought`) |

$D$ counts the premium over the years that trade needs to pay a debt back. That span is our assumption: the studies measured what lenders ask on state bonds, and nobody we found measured what it does to the worth of the money.

**What it moves.** The price of what a country sells is what its own work costs and what the parts cost that it buys abroad. Its money moves only the first. Djibouti makes 45 cents of each dollar that it sells, so when the dollar rises by 10% its goods get 4.5% dearer abroad, and the parts in them pass their own makers' prices on ([trade.ts](../../src/engine/trade.ts)). The share is the same that says how much a lost export takes from imports: GDP over GDP and imports. Each seller's price abroad goes by the money of the bill: at first only bills in its own money get cheaper when it falls (`exports_billed_in`), and within about a year the rest is set anew (our assumption: contracts and price lists run for about a year). What is bought abroad costs more when the money falls. Companies pay that first, and a part reaches the shops as any other cost does, which holds the central bank back. Bills in dollars bring exporters more at once. **Brazil** bills 96% of its exports in dollars: when the real falls, its exporters earn more in reais from the first month, but their goods get no cheaper for buyers abroad until those bills are set anew. What the country and its state owe in foreign money weighs more when their own money falls, and what they own there is worth more.

What is owned and owed abroad brings interest, and only what is left after the rise of prices counts. Abroad that is taken as 2% a year, what the banks of the dollar and the euro aim at (our assumption), at home it is the country's own.

## How long a gap between two rates counts

**In the engine behind a switch, `moneys: 'by the path'`, and off** (task 1472). The pure part is in [gapAhead.ts](../../src/engine/model/gapAhead.ts), its proofs in [gapAhead.test.ts](../../src/engine/proofs/gapAhead.test.ts), those of the runs in [moneyByPath.test.ts](../../src/engine/proofs/moneyByPath.test.ts).

**What is wrong today.** $S$ is the gap of the day times 20 months, in every month and whatever people expect. Under the new rules everybody expects [a path of the rate](expected-path.md): homes, machines and the state's loans go by it, only the money doesn't. A gap that everybody expects to end next year moves the money as much as one that is believed to stay.

**The rule.** With $\hat r_{m+s}$ how far the bank's rate less the rise of prices is expected to lie from its path without the shock, $s$ months from now, and $N$ the months that trade needs to answer prices (`trade_price_years`, 102):

$$S_m = \frac{1}{12} \sum_{s \ge 0} \hat r_{m+s} \left(1 - \frac1N\right)^{s}, \qquad\text{so}\qquad S_m - \left(1 - \frac1N\right) S_{m+1} = \frac{\hat r_m}{12}$$

and the money moves by $S$ less the mean $S$ of the others, by the same weights as $D$. The second equation says why it is this sum: on a path that comes true, who holds the money for a month gets the gap of that month and nothing more.

The rise of prices in $\hat r$ is the one that people expect on the same path, and not that of last month. Otherwise prices that rise once would move the money for years.

**What bonds do belongs to it.** In every month to come the floor holds back a part of what the bank wants, and by buying bonds it does as much of that as it can, at most 1.2 points. So $\hat r$ lies below the rate by $\min(1.2,\ \text{what is held back})$ in that month. At first the engine took all 1.2 points for every month in which the rate stood at its floor. Then a money jumped the day the rate got there, in Egypt and India by a tenth in one month. Now the largest move in a month is 3.7, in Egypt, and no money of the 180 swings. That no small change in what a bank wants moves a money by much is proved (GA9). A country run alone is compared with its twin from the first month, since everybody sees the two part long before they do.

- **Why it ends.** A gap that stays for good would move a money without end if nothing else happened. But a cheap money sells more abroad, the country comes to own more there, and lenders ask less of it until both rates bring them the same. That takes as long as trade needs. $D$ already counts what lenders ask over these same $N$ months. So a gap and a premium of the same size for good weigh the same, as they have to: to a lender they are the same dollar.
- **No new number.** $\hat r$ comes from the path, $N$ is in the engine. `rate_gap_lasts_months` is no longer read, and becomes a test.
- **That trade closes one part in $N$ of what is left each month** is our assumption, the same as in $D$.

**Limits, written before any code**

1. Without a gap nothing moves. Two countries with the same path see no move.
2. A gap for good counts $N$ months, the same as a premium for good in $D$. No path counts more than its largest gap for $N$ months.
3. A gap that fades counts less the nearer its end is, and nothing when it is over.
4. The longer a gap is believed to last, the more it counts: comes back, learned, stays, in this order. **Failed as written:** in Brazil after half a year the last counts least. Who takes today's rate for the one of all years to come doesn't see the cut that is on its way. It holds between the first two always, and for the third once the bank has made its cut.
5. Twice the gap counts twice, as long as no floor is in the way.
6. At the floor the rate stands still, but a deeper slump keeps it there longer. So the money moves by more, though the rate of the day is the same.
7. Off, every run is the same to the last bit.

**A test held apart.** By this rule a gap that has just opened counts 17 months in the United States, 21 in Germany and Sweden, 25 in Japan, 27 in Mexico, 32 in Brazil and Taiwan, with half a year for the bank to close a gap. What was measured since 2001 is 20, 15 to 64. The measurement went into nothing here. A gap that people have wholly come to take for lasting counts 102 months, more than was measured. That is the end to doubt.

**What I expect.** In the first years little changes. Later, where people have learned that a gap stays, moneys move further than today: cheaper where a bank has cut more than others, as in Brazil and Turkey, and dearer where a bank stands at its floor, as in Taiwan and Sweden. **So it won't mend moneys that end too dear. It may make them worse.** The cause of those is [imports that idle people don't buy](lasting-shortage.md#question-2-what-brings-a-money-back).

**What came.** All 180 countries, the makers of machines paid, what machines make is kept, and people learn that a gap stays. GDP in % after 18 years, and in brackets what the money is worth against the start, 100 times the logarithm. The first two columns are the upper end of what owners spend, the last two the lower end:

| | spend the whole, as now | by the path | pile up, as now | by the path |
| --- | --- | --- | --- | --- |
| World | +12.5 | +11.3 | +1.2 | +1.3 |
| United States | +26 (−21) | +26 (−26) | +5 (−4) | +6 (−6) |
| Germany | +14 (+4) | +12 (+10) | +3 (+2) | 0 (+7) |
| Brazil | +14 (−14) | +14 (−19) | +14 (−31) | +15 (−42) |
| Mexico | +9 (−3) | +12 (−13) | −1 (−3) | +12 (−35) |
| Korea | +14 (+17) | +19 (+6) | −1 (+19) | −2 (+20) |
| Japan | +11 (+13) | +2 (+29) | −1 (+12) | −8 (+27) |
| Sweden | +5 (+13) | −9 (+36) | −5 (+9) | −14 (+27) |
| Taiwan | +4 (+36) | −25 (+66) | −9 (+29) | −23 (+49) |
| Thailand | +5 (+15) | −29 (+68) | −10 (+19) | −28 (+53) |

The world hardly changes, but who gets what does. In the first three years little moves. With half of $N$, 51 months, Thailand ends at −7, Taiwan at −5, Sweden at −1 and Japan at +8 at the upper end (run with the bonds as they were at first, which moved no number of this table by more than a point). So much hangs on $N$.

**Why it hits those four.** Their banks stand near zero before the shock. Thailand's can cut by 1 point, that of the United States by 3.7 and Brazil's by 5. People learn that this stays, and lenders pay for all those years at once. Thailand sells less abroad, its prices fall, and falling prices make its money earn still more. After 10 years interest alone makes the baht dearer by 28, where today's rule has 4.

**Why Sweden and Japan fall so far, looked at once more** (task 1893). The app's own story "AI stops improving in 2027", the 24 largest economies and Sweden in one world, all new rules together at the upper end of what owners spend. GDP in % after 10 years, and at the end after 19:

| | Sweden | Japan |
| --- | --- | --- |
| All new rules | −15.8, −7.6 | −14.4, −2.9 |
| without the money by the path | −0.9, +0.8 | +1.2, +4.5 |
| people always expect the rate to come back | −4.1, −2.8 | −0.5, +1.0 |
| without the bank counting all idle people | −3.0, −2.3 | −2.8, −4.1 |
| a bump in prices that is still to come takes no room from the bank | −8.8, −4.2 | −14.9, −3.0 |
| that, and banks sell their money while it pays | +0.1, +1.1 | −22.4, −4.6 |

- **It is the money.** From about the fifth year most banks have no room left. What a money loses by it is all the room it had: Sweden's 1.3 points and 1.2 by bonds, over the 8.5 years that trade needs, make 21. The dollar loses more, since it had more room. That is why the krona and the yen get dearer.
- **More than the money itself does.** After prices the krona and the yen are about 12% dearer than without this rule. By the engine's trade that costs Japan about 3% of GDP and Sweden 5. The rest comes at home: prices fall faster, by 1.7 instead of 0.9% a year in Japan, no rate can follow them, and companies invest less.
- **That the gap between two banks stays for years unless something happens is what lenders say too.** The dollar's bank pays 2.6 points more than the yen's and 1.9 more than the krona's. On loans to the state for ten years it is 2.7 and 1.8. So this part of the rule isn't at fault. (The yields are of 2025, the rates of 2026.)
- **One part is a fault, and it is in the app today.** Sweden's rate is 2.0%, but the engine lets its bank cut by only 1.3 points. It takes it that the usual rate comes down as prices calm down, and counts from the 18th month. In Sweden the IMF expects prices to rise by 1.1% in 2026, 2.7% in 2028 and 2% after that. So nothing calms down there, prices only pass a bump. The same takes room from the banks of Poland and Czechia. Without it Sweden loses about half as much.
- **Selling its own money helps Sweden and not Japan.** Japan sells too little abroad for it to pay by our rule, and what the others sell lifts the yen. The rule counts only what the country sells more. Who earns that spends a part of it at home, and that is a gain too. A trial with half as much gain again leaves Japan at −14.2 after ten years, so that doesn't settle it.

**Dearer imports to come.** Lenders pay more for a money for years in which it comes down again, so people here expect what they buy abroad to get dearer. That is in the rule now ([importsAhead.ts](../../src/engine/model/importsAhead.ts), proofs [IA1 to IA5](../../src/engine/proofs/importsAhead.test.ts)). Of what lenders pay for interest, one part in $N$ goes each month. If shops passed everything on at once, imports would get dearer in each month by just what lenders earned in it. For a gap that is believed to pass sooner this is too slow, since a country doesn't hear the paths of all others. The other way round, lenders now set the rate against the prices of what is made here, without imports. Before, a dearer money made imports cheaper, that made its interest worth more, and the money dearer still. People see the interest of last month, so in the first month after a jump of the rate they don't see the way back yet. Among 25 countries, all this together takes Japan's year 10 from −14.9 to −13.6 and Sweden's from −8.8 to −7.4.

**What the banks can do about it, with all 181 countries.** The same story and rules, the bump mended, dearer imports expected. GDP in % after 10 and 19 years, and in the worst year:

| | left to rise | sold while it pays | sold as it takes |
| --- | --- | --- | --- |
| Japan | −14.5, −3.9, worst −14.5 | −21.3, −5.8, worst −21.3 | +0.1, +3.4, worst −3.1 |
| Sweden | −7.8, −4.9, worst −7.8 | −0.4, −0.1, worst −0.4 | +2.4, +4.0, worst −0.3 |
| Taiwan | −31.1, −23.6, worst −31.4 | −8.0, −7.7, worst −8.2 | −4.7, −2.2, worst −4.8 |
| Thailand | −28.5, −27.4, worst −30.3 | −25.3, −24.6, worst −27.6 | −13.5, −15.2, worst −16.5 |
| Germany | −2.7, −1.0, worst −2.7 | +2.5, +3.6, worst −0.6 | +3.3, +5.2, worst −0.6 |
| United States | +15.0, +21.1 | +12.5, +17.6 | +11.9, +17.9 |
| China | −16.0, −16.0, worst −17.0 | −18.5, −18.6, worst −19.6 | −21.5, −23.0, worst −23.8 |
| India | 0.0, −9.2, worst −9.2 | −2.0, −14.2, worst −14.2 | −5.2, −11.8, worst −13.2 |
| World | −0.8, +2.3 | −1.0, +1.6 | −0.7, +1.8 |

- **Why Japan does worst where banks sell only while it pays.** Two limits hold it. By that rule selling pays up to 10% of what the yen is worth, since Japan sells little abroad for its size. And what the other banks sell lifts the yen by about 6 again, so 4 are left. In the first column Japan's bank does what it did in the past, and that is 10, while hardly anybody else sells. In the last column it sells for 20.
- **Nothing is won from nowhere.** What banks sell lifts other moneys by as much, and each sale that a cheaper country wins another loses, in every month, also when all sell at once (BH1, BH5, GP8). The world as a whole gains nothing by it. The bill goes to who has room or doesn't sell: the United States, China and India.
- **The ends that we show:** left to rise, and sold as it takes for banks that decide on their own rate. A goal for prices gives a bank the reason, and since it makes the money itself, it can't run out. It never sells for more than the cut that its floor holds back. The years in which the yen went up and came down again stand beside them as a test and set no number.
- **Whether banks take this road.** Switzerland's did: from 2011 to 2015 it bought foreign money "in unlimited quantities" to keep a euro above 1.20 francs. Japan's took another. Its state sold yen for the last time in 2011, before the fall. In 2013 the bank doubled its goal for prices to 2% and bought far more bonds, and said that this "by no means intends to maneuver the exchange rate" ([its own releases](../research/beside_the_rate.md)). So for Japan the last column is a stand-in: it says how much room there is, not how the bank uses it. The road that Japan took is people who expect prices to rise faster. Here a goal that is only announced does nothing, and that is a mechanism we lack.
- **Still open:** how soon a bank does it.

**A test held apart: the krona and the yen from 2007 to 2016.** What the rule expects, written down on 2026-12-31 before we looked at any exchange rate. From nothing but the banks' own rates (BIS, middle and end of each year), a money gets dearer by the change of its gap to the other, in points, times the years that people expect it to last. That is 20 months if they take it for passing (1.67 years) and 102 once they have come to take it for lasting (8.5 years). Prices and the purchases of bonds are left out.

| | the gap moves by | expected if passing | if lasting |
| --- | --- | --- | --- |
| Yen in dollars, June 2007 to December 2009 | +4.7 | +8% | +40% |
| Yen in euros, June 2008 to December 2009 | +2.6 | +4% | +22% |
| Krona in euros, June 2008 to December 2009 | −1.0 | −2% | −9% |
| Krona in euros, December 2009 to June 2011 | +1.25 | +2% | +11% |
| Krona in euros, June 2011 to June 2015 | −0.8 | −1% | −7% |
| Yen in dollars, December 2009 to December 2012 | 0 | −8% | 0, or up to +32% if it is only learned now |
| Yen in dollars, December 2012 to December 2015 | −0.2 | 0 | −2% |

- **What would speak for the engine's way:** the yen goes on getting dearer from 2009 to 2012, though no rate moves, since people learn that the gap has gone for good.
- **What would speak against it:** a yen that gives back most of its rise in those years, or one that never rises by more than some 10 to 15%.
- What the last line leaves out may be large: what Japan's bank did beside its rate. The rule counts the purchase of bonds for 1.2 points at most, so for at most 10%.

**What came** ([krona and yen by month](../research/krona_yen.md), 100 times the logarithm):

| | passing to lasting | it was |
| --- | --- | --- |
| Yen in dollars, June 2007 to December 2009 | +8 to +40 | **+31** |
| Yen in euros, June 2008 to December 2009 | +4 to +22 | **+24** |
| Krona in euros, June 2008 to December 2009 | −2 to −9 | **−11** |
| Krona in euros, December 2009 to June 2011 | +2 to +11 | **+13** |
| Krona in euros, June 2011 to June 2015 | −1 to −7 | **−2** |
| Yen in dollars, December 2009 to December 2012 | −8, or 0 to +32 | **+7**, and +16 by October 2011 |
| Yen in dollars, December 2012 to December 2015 | 0 to −2 | **−38** |

- **For five years it is as the rule says, and rather its upper end.** All signs are right, and three of the first four moves are a little larger than the largest that we expected. The yen went on getting dearer while no rate moved. At its height, in October 2011, it was 47% above June 2007.
- **After that the rule fails.** The yen gave all of it back in three years, though the gap to the dollar's bank was still gone. In December 2015 it was worth in dollars what it was in June 2007. Our rule would have it a third dearer.
- **So a money doesn't stay dear for good because its bank has no room left.** In our runs the yen stays 17% dearer until the end, after ten years at the floor. That is the part that Japan's own history speaks against, and with it goes most of its loss.
- **What it can't tell.** Two moneys and one slump are few. What prices did at home and abroad isn't in it, so it doesn't say how much dearer the goods got. And a rate says nothing of fear, of trade or of what the bank did beside it. That needs its own sources.

**What is missing: a bank can always keep its own money from rising.** (The table below was run with the bonds as they were at first too.) It makes that money itself, so at a rate of zero it can sell as much of it as anybody wants. Here it can only where it did so before, and no more a year than it bought then. That is a line through old data and not theory. Thailand, Sweden and Korea are down as never having done it, for Taiwan nobody knows. As a trial, each bank at its floor sold as much as it took:

| GDP in %, by the path | spend the whole | sold without a limit | pile up | sold without a limit |
| --- | --- | --- | --- | --- |
| World | +11.3 | +11.5 | +1.3 | +1.1 |
| Japan | +2 | +18 | −8 | +6 |
| Sweden | −9 | +13 | −14 | +2 |
| Taiwan | −24 | +20 | −23 | +11 |
| Thailand | −29 | +8 | −28 | +2 |
| Germany | +12 | +10 | 0 | −1 |

That is no rule either: nobody asked what a bank risks with so much foreign money, or whether the countries whose money it lifts would stand by. The truth lies between the two columns, and it decides more than $N$ does. **Until that is settled this rule stays off.**

**Does it come to rest?** At a floor falling prices raise what the money earns after inflation, that makes it dearer, and prices fall more. The world was run for 59 years, with nothing new after the first 19. It stops, but not because anything heals:

- **The part of interest is held by two bounds.** Once nobody expects prices to fall any more, it is $T$ times the way down to the floor and the 1.2 points that buying bonds can do: 18.6 in Thailand, 27.1 in Taiwan, before the mean of the others. In Thailand it does most to the money after 10 years, 28, and 17 at the end.
- **Prices stop falling when nothing is left unsold,** in Sweden after 15 years, in Taiwan after 25 and in Thailand after 35 to 40. By then companies have fewer machines, not more customers. In Taiwan 17% are still out of work then, 3.5% at the start.
- **What goes on rising is the part of trade:** in Thailand from 5 after 10 years to 35 after 35, in Taiwan from 16 to 29 after 25. The country is poorer and buys less abroad: after 18 years Thais buy 11% of GDP less there for themselves. They could make a quarter more than they sell, and with that they would buy more again. But the rule sees only 5% of GDP of that quarter as a slump, so it takes 8 of the 11 for lost for good. What others would buy more at the prices of the start, 17% of GDP, hardly counts beside it: 12 of it are parts from abroad and 5 come back with slumps elsewhere.

GDP is lowest in Thailand after 35 years, at −34%, in Taiwan after 20, at −25, and in Sweden after about 10, at −16. After 55 years it is at −30, −8 and −1. **So in Thailand interest begins it, and trade keeps it there.** That is [question 2](lasting-shortage.md#question-2-what-brings-a-money-back): by theory a money ends where trade pays with as many at work as usual, each making what they can.

## Whose money moves

- **Its own central bank:** all five parts.
- **The euro:** one $v$ from all its members together.
- **Tied to another money, or using it:** the $v$ of that money. A tie never breaks here, and the reserves that it takes have no end. That is a limit of the model.
- **Held to a basket:** stays with the average of all.
- **China and Argentina:** only trade and prices move their money, because the state steers its worth. This is our assumption. The same goes for the places where nobody publishes how the bank decides.
- **21 places whose trade says nothing:** a cheaper money wouldn't help their trade, because they buy so much more abroad than they sell or, as Hong Kong, sell on what others made. For them $L = 0$: Afghanistan, Bhutan, Cuba, El Salvador, the Gambia, Guam, Haiti, Hong Kong, Kyrgyzstan, Lebanon, Lesotho, Moldova, Namibia, Palestine, Saint Vincent and the Grenadines, the Solomon Islands, Somalia, Tajikistan, Timor-Leste, Tonga and Yemen.
- **22 places whose trade counts in part:** a price could close only a part of the gap between what they buy and sell, and they live on what is sent or lent to them for the rest. Trade counts by that part (X7 in [the equations](equations.md)): nearly in full in French Polynesia, Bosnia and Herzegovina, Nicaragua and Rwanda, by about two thirds in Tunisia, the Philippines and Guinea-Bissau, by a third or less in Guatemala, Cabo Verde, Mozambique, New Caledonia, Vanuatu, Montenegro, São Tomé and Príncipe, Nepal, Malawi, Samoa, Liberia, Ukraine, Burundi, Honduras and the Comoros.

## One country or the whole world

In a run of the world each money stands against all others. In a run of one country the same losses come to the others too, so at first nothing moves between them. It changes when this country's bank reaches the floor of its rate and the others can go on cutting. From then on the country is held against a twin that has the mean rate of the others (`policy_rate_abroad`): in interest, trade, prices and debts. The twin doesn't feel what happens to this one country, since one is small among many.

## At a rate of zero

A bank that is at zero can't cut while others do. Its money then rises, its goods get dearer abroad, prices at home fall, and that lifts the money again. So **for years a country with its own money can lose more than the same country tied to the dollar.** It turns round by itself: what it sells less abroad becomes debt, lenders ask more for that, and its money falls.

This is known in theory. Cook and Devereux (*Exchange Rate Flexibility under the Zero Lower Bound*, Dallas Fed working paper 198, 2014, pages 2 and 3) find that at the floor "the exchange rate moves in the 'wrong direction'", and that a shared money can then do better, unless the bank can promise credibly to keep its rate low for long after the slump. Corsetti, Kuester and Müller (*Fixed on Flexible*, 2017, pages 1 to 3) agree where the slump comes from home. Where it comes from abroad and all banks are at the floor, they find that a floating money helps, but that it rises where "foreign rates are not at the ZLB". That is the case here: banks that begin at 5% have more room than one at 1%. A promise to stay low for long isn't in our model.

### How far a bank keeps its money from rising

**In the engine behind a switch, `ownMoney`, and off** (task 1748). The rule alone is in [holdsMoney.ts](../../src/engine/model/holdsMoney.ts), its proofs in [holdsMoney.test.ts](../../src/engine/proofs/holdsMoney.test.ts), X14 and GP6. Today a bank sells its own money only where it did so before, and no more a year than it bought then (X6 in [the equations](equations.md)). That is a line through old data.

**Theory.** A bank makes its own money, so it can sell any amount of it. It isn't so the other way round: a bank that has to stop a fall runs out of the money of others. What holds it back is what it stands to lose. By the engine's own rule for debts abroad ($D$), lenders ask $\rho$ a year for each part of its GDP that a country owes. A bank that buys foreign money for its own takes the other side of that. To keep its money cheaper by $b$ it has to hold

$$F = \frac{b}{\rho\,T}\,Y, \qquad\text{and that costs}\qquad \rho\,\frac{F^2}{Y} = \frac{b^2}{\rho\,T^2}\,Y \quad\text{a year},$$

because its money rises after all in the years to come and what it holds is worth less then. What it wins is what the country sells more, $h\,b$ a year, as long as people are idle who can make it. The cost grows with the square and the gain in a straight line. The two are furthest apart at

$$b^{*} = \tfrac12\,\frac{h}{Y}\,\rho\,T^2.$$

Nothing in it is new: $\rho$ is `debt_abroad_premium`, 1 point for debts of a whole GDP, $T$ is `trade_price_years`, 8.5 years, and $h$ comes from the country's trade.

| | $h/Y$ | $b^{*}$ | $F$ at $b^{*}$, share of GDP |
| --- | --- | --- | --- |
| Switzerland | 0.49 | 18% | 2.1 |
| Taiwan | 0.52 | 19% | 2.2 |
| Sweden | 0.39 | 14% | 1.6 |
| Thailand | 0.30 | 11% | 1.3 |
| Japan | 0.27 | 10% | 1.1 |
| United States | 0.19 | 7% | 0.8 |

**A test held apart.** Switzerland's bank bought 10.8% of its GDP a year for 13 years, 1.4 times its GDP in all. The rule lets it go to 2.1. So it isn't far from what a bank has done that said "in unlimited quantities".

**The rule.** In real terms a money moves by $S + D + L$. $L$ is what trade explains, and a bank doesn't stand against it. So it sells only against $S + D$, never more than the cut does that its floor holds back ($c_m$), and never more than pays:

$$-B = \min\big(c_m,\; b^{*},\; \max(0,\, S + D + \bar B)\big),$$

with $\bar B$ what the sales of all others do to its money. The ends that we show:

- **It lets its money rise.** $B = 0$ for all. A bank may have to by its law, or it doesn't want to take from others.
- **It sells as long as that pays.** The rule above.
- *As a trial only:* it sells whatever it takes, without $b^{*}$.

**Limits, written before any code**

1. Away from its floor no bank sells.
2. What all sales do to all moneys adds up to nothing, by the weights of trade. What one keeps from rising lifts another.
3. Two banks at zero in the same place that both sell get nothing by it: their moneys stay level with each other, and only those rise who don't sell.
4. If all sell, no money can fall below all others: the best they can reach is that none is worth more than another by $S + D$.
5. A bank never pushes its money below what trade explains.
6. A little more held back moves it a little more: no jump when a bank comes to its floor or leaves it.
7. Off, every run is the same to the last bit.

**What came.** All 180 countries, the money by the path, GDP in % after 18 years, and in brackets what the money is worth as above:

| | spend the whole: left to rise | sold while it pays | sold as it takes | pile up: left to rise | sold while it pays | sold as it takes |
| --- | --- | --- | --- | --- | --- | --- |
| World | +11.3 | +11.3 | +11.0 | +1.3 | +0.7 | +0.6 |
| Thailand | −26 (+63) | −7 (+35) | +7 (+11) | −27 (+51) | −21 (+41) | −1 (+6) |
| Taiwan | −20 (+61) | +15 (+20) | +16 (+18) | −22 (+49) | −1 (+24) | +6 (+16) |
| Japan | −13 (+51) | −6 (+43) | +9 (+20) | −15 (+41) | −13 (+37) | −2 (+17) |
| Switzerland | −9 (+34) | +6 (+15) | +12 (+4) | −20 (+31) | −10 (+18) | +5 (−1) |
| Sweden | −8 (+34) | +2 (+18) | +9 (+9) | −14 (+26) | −9 (+17) | −1 (+5) |
| Korea | +21 (+1) | +16 (+13) | +17 (+13) | −1 (+20) | +4 (+15) | +5 (+15) |
| Germany | +12 (+8) | +14 (+4) | +15 (+4) | +1 (+6) | +4 (+1) | +5 (0) |
| United Kingdom | +17 (−17) | +14 (−8) | +13 (−3) | +5 (−10) | +4 (−7) | +4 (−6) |
| United States | +26 (−27) | +26 (−23) | +26 (−25) | +6 (−8) | +5 (−5) | +5 (−4) |

The moneys add up to nothing, as they have to. GDP needn't, but it hardly moves either. What the countries with banks at zero win, others mostly lose: the United Kingdom, and Korea at the upper end. For Taiwan, $b^{*}$ is nearly as good as no limit. For Thailand and Japan it isn't: they sell too little abroad for it to pay, and their money still ends 35 to 43 dearer.

**What is still too much.** Between the two ends Thailand's GDP lies anywhere from −26 to −7%. We doubt that a bank would let its money get that much dearer for so long. Two things are open:

- **What trade explains is itself too much** for a country that got poorer, as above. A bank doesn't sell against that.
- **How many years count.** $T$ stands for 102 months in $S$, in $D$ and here, but the engine's own buyers close one part in 34 of what is left each month, a third of that. And taken strictly, theory asks for neither. Where lenders ask more for debts and a cheaper money brings trade, a gap for good counts $1/\sqrt{\rho h / Y}$ years: 14 in Taiwan and 18 in Thailand. So the years aren't too many by theory. But the path that lenders go by is worked out as if their own buying changed nothing here.

**What is left out.** $b^{*}$ is the upper end of what pays: $h$ is what trade brings in the end, and the bank pays from the first year. Over the $T$ years, with buyers as quick as the engine's, the gain is about a third less, and so is $b^{*}$: 12% for Switzerland and 8 for Thailand. **The books aren't closed.** Nobody pays the loss and what the bank buys stands in no account yet. $\rho$ was measured on what a whole country owes, less what it owns. That it holds for what a bank swaps is our assumption. The gain counts in full only while people are idle, so $b^{*}$ is too high for a slump that is nearly over; there $c_m$ is small and holds it. The bank is taken to count what its whole country wins and loses. One that fears for its own books stops earlier. $\rho$ is little known, 0.25 to 1.9, and $b^{*}$ goes with it. The countries whose money is lifted don't answer.

## Tied to the dollar

When the dollar rises, whoever is tied to it gets dearer with it. Prices at home fall then: in the world run of "Slow, then a leap" what is made at home costs 17% less after 20 years in the middle one of the 27 places tied to the dollar, and a little over 13% less in the middle one of all countries. Two things bring it down. Pay follows how many people look for work (the wage curve). And it follows what people live on: where prices at home got ahead of those of the United States, goods from abroad got cheaper for them, so pay and prices come down until both are level again (X12 in [the equations](equations.md)). That ends by itself. Until 2026-12-30 only the first was in the model, so whoever was tied to the dollar stayed too dear for good.

What moves the dollar for real, as its trade or its rate, isn't followed. No pay can win that back at home, only fewer sales can. The same rule holds among the members of the euro. Before, prices in Germany and Croatia ended 3% below those in France and Greece for good. Now they end level, so Germany and Croatia sell a little less to their partners: in "AI stops improving in 2027" Germany's GDP is 6.6% lower after 20 years instead of 5.6%, that of France 6.4% instead of 7.3%.

In a run of one country alone nothing is added, because there we assume that prices move the same everywhere. For a past crisis that hit one country, as Greece after 2008, that isn't so, and this rule is still missing there.

All goods and services follow prices alike. A port that nobody can go around, as Djibouti's for Ethiopia, keeps its customers more easily than the model says.

## What stays open

Every country was run for 60 years, alone and in the world, in the ready-made stories. Nothing runs away. These are the ones that we aren't content with:

- **Thailand** ends 4% of its GDP below what it would be on a peg, also after 60 years. Its bank begins at 1%, those abroad at about 5%, so its money rises when all cut. What it then owes is too little to turn that round. Malaysia and Albania end a little over 1% below.
- **Turkey, Uzbekistan, Egypt, Ghana, Kazakhstan, Russia, Ukraine and Romania** have prices that rose fast last year and are expected to calm down. Their banks wait until they do, then they cut, and their money gets cheaper. All of it hangs on the path that the IMF expects. If prices don't calm down, these banks can't help, and their GDP ends lower by 6 to 14% of what it is without the shock.
- **Belarus** loses by it, about 4% of GDP. It sells 14% of its GDP to Russia, whose money gets cheaper, while its own doesn't move in the model, because its bank follows none of the rules we know.
- **Those tied to the dollar** lose sales when it rises and win most of them back over some years (above). If the United States alone loses 3% of its jobs a year for ten years, the dollar first gets 3% cheaper, because its bank cuts. Then prices there fall behind those of others, and the dollar rises as much: after those ten years it is 14% dearer. In real terms it hardly moves, but whoever is tied to it gets its rise at once and its fall of prices only over years. GDP falls by 14.6% in the United States, 6.0% in Cambodia, 4.0% in Panama and 3.0% in Qatar. After 20 years most of it is back: 2.9%, 1.1% and 0.8%.
- **Macao, Saint Lucia, Turkmenistan and the Maldives** lose 11 to 12% of their GDP after those ten years, nearly as much as the United States, and after 20 years it is still 11%. We don't know yet why.
- **Japan** goes on losing a little each decade in the world run, because its money stays dear at a rate of zero.
- **Waves.** Until 2026-12-30 Brazil's bank cut and raised by turns, up to ten times in 30 years, because it changed within a month from people out of work to goods that are short. Now it goes over bit by bit, as far as a bank can tell how near to sold out companies are: 1% of GDP (`bank_gap_unsure` in [money.md](money.md)). In three ready-made stories, in the world and alone, no bank turns more than three times by half a point or more, and only Hungary's GDP turns four times by a point or more. How calm it is hangs on that number. At 0.5%, the low end of its range, the waves come back in Brazil, Hungary and Kenya. At 2.8%, the high end, they stay away.
- **Hungary and Iceland** lose most by that number. In the story "AI stops improving in 2027" Iceland's GDP is 9% lower after 20 years, where it would be 3% lower if the bank never minded how near to sold out companies are. At 2.8% it is 12% lower. For Hungary it is 6%, against 3% and 10%.
- **Costa Rica, Mexico, Israel, Brazil, Iceland and Hungary** still move after 60 years: Costa Rica by up to 9 points of GDP in the last decade, the others by up to 3. They did so before moneys moved, and also on a peg.

## What it leaves out

- **Flight into the dollar.** In a slump of the whole world investors buy dollars. Here the dollar gets no such rise, so the United States sells a little too much abroad and the others a little too little.
- **Money that can't cross borders freely.** Several countries limit it. Here everyone can move.
- **What is earned abroad.** A country that sells more than it buys ends up owning more abroad. What that earns moves its money, but it reaches nobody's income yet (finding F19 in [the equations](equations.md)).
- **Wealth.** People who own shares or homes abroad feel richer when their own money falls. That doesn't change what they buy here.
- **Companies and households with loans in foreign money** don't fail more often when their money falls. That hit many countries hard in past crises. Companies in Romania have 55% of their bank loans in foreign money, in Hungary 48% and in Turkey 36%. So where a money gets much cheaper here, as in Turkey, Egypt, Romania and Ghana, the country comes out too well. What the state owes in foreign money is counted.
- **Where a debt abroad doesn't press.** Where the economy outgrows what it pays abroad, a debt fades by itself and only the premium $D$ counts. By the income that is published this is so in 88 of 138 places, Brazil among them.
- **If buyers hardly move.** At the low end of how far buyers follow a price, a cheaper money can earn a country less instead of more. Then no worth would balance its trade, and $L$ is 0 there too.
