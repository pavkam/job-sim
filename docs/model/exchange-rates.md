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

- **Why it ends.** A gap that stays for good would move a money without end if nothing else happened. But a cheap money sells more abroad, the country comes to own more there, and lenders ask less of it until both rates bring them the same. That takes as long as trade needs. $D$ already counts what lenders ask over these same $N$ months. So a gap and a premium of the same size for good weigh the same, as they have to: to a lender they are the same dollar.
- **No new number.** $\hat r$ comes from the path, $N$ is in the engine. `rate_gap_lasts_months` is no longer read, and becomes a test.
- **That trade closes one part in $N$ of what is left each month** is our assumption, the same as in $D$.

**Limits, written before any code**

1. Without a gap nothing moves. Two countries with the same path see no move.
2. A gap for good counts $N$ months, the same as a premium for good in $D$. No path counts more than its largest gap for $N$ months.
3. A gap that fades counts less the nearer its end is, and nothing when it is over.
4. The longer a gap is believed to last, the more it counts: comes back, learned, stays, in this order once the bank has made its cut. Before that, who takes today's rate for the one of all years to come doesn't see the cut that is on its way.
5. Twice the gap counts twice, as long as no floor is in the way.
6. At the floor the rate stands still, but a deeper slump keeps it there longer. So the money moves by more, though the rate of the day is the same.
7. Off, every run is the same to the last bit.

**A test held apart.** By this rule a gap that has just opened counts 17 months in the United States, 21 in Germany and Sweden, 25 in Japan, 27 in Mexico, 32 in Brazil and Taiwan, with half a year for the bank to close a gap. What was measured since 2001 is 20, 15 to 64. The measurement went into nothing here. A gap that people have wholly come to take for lasting counts 102 months, more than was measured. That is the end to doubt.

**What I expect.** In the first years little changes. Later, where people have learned that a gap stays, moneys move further than today: cheaper where a bank has cut more than others, as in Brazil and Turkey, and dearer where a bank stands at its floor, as in Taiwan and Sweden. **So it won't mend moneys that end too dear. It may make them worse.** The cause of those is [imports that idle people don't buy](lasting-shortage.md#question-2-what-brings-a-money-back).

**What came.** All 180 countries, the makers of machines paid, what machines make is kept, and people learn that a gap stays. GDP in % after 18 years, and in brackets what the money is worth against the start, 100 times the logarithm. The first two columns are the upper end of what owners spend, the last two the lower end:

| | spend the whole, as now | by the path | pile up, as now | by the path |
| --- | --- | --- | --- | --- |
| World | +12.5 | +11.3 | +1.2 | +1.3 |
| United States | +26 (−21) | +26 (−27) | +5 (−4) | +6 (−7) |
| Germany | +14 (+4) | +12 (+10) | +3 (+2) | 0 (+7) |
| Brazil | +14 (−14) | +14 (−19) | +14 (−31) | +15 (−42) |
| Mexico | +9 (−3) | +12 (−13) | −1 (−3) | +11 (−34) |
| Korea | +14 (+17) | +19 (+6) | −1 (+19) | −2 (+20) |
| Japan | +11 (+13) | +2 (+29) | −1 (+12) | −8 (+27) |
| Sweden | +5 (+13) | −9 (+36) | −5 (+9) | −14 (+27) |
| Taiwan | +4 (+36) | −24 (+66) | −9 (+29) | −23 (+49) |
| Thailand | +5 (+15) | −29 (+68) | −10 (+19) | −28 (+53) |

The world hardly changes, but who gets what does. In the first three years little moves. With half of $N$, 51 months, Thailand ends at −7, Taiwan at −5, Sweden at −1 and Japan at +8 at the upper end. So much hangs on $N$.

**Why it hits those four.** Their banks stand near zero before the shock. Thailand's can cut by 1 point, that of the United States by 3.7 and Brazil's by 5. People learn that this stays, and lenders pay for all those years at once. Thailand sells less abroad, its prices fall, and falling prices make its money earn still more. After 10 years interest alone makes the baht dearer by 28, where today's rule has 4.

**What is missing: a bank can always keep its own money from rising.** It makes that money itself, so at a rate of zero it can sell as much of it as anybody wants. Here it can only where it did so before, and no more a year than it bought then. That is a line through old data and not theory. Thailand, Sweden and Korea are down as never having done it, for Taiwan nobody knows. As a trial, each bank at its floor sold as much as it took:

| GDP in %, by the path | spend the whole | sold without a limit | pile up | sold without a limit |
| --- | --- | --- | --- | --- |
| World | +11.3 | +11.5 | +1.3 | +1.1 |
| Japan | +2 | +18 | −8 | +6 |
| Sweden | −9 | +13 | −14 | +2 |
| Taiwan | −24 | +20 | −23 | +11 |
| Thailand | −29 | +8 | −28 | +2 |
| Germany | +12 | +10 | 0 | −1 |

That is no rule either: nobody asked what a bank risks with so much foreign money, or whether the countries whose money it lifts would stand by. The truth lies between the two columns, and it decides more than $N$ does. **Until that is settled this rule stays off.**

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

**A design, read by no run yet** (task 1748). Today a bank sells its own money only where it did so before, and no more a year than it bought then (X6 in [the equations](equations.md)). That is a line through old data.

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

**What is left out.** The gain counts in full only while people are idle, so $b^{*}$ is too high for a slump that is nearly over; there $c_m$ is small and holds it. The bank is taken to count what its whole country wins and loses. One that fears for its own books stops earlier. $\rho$ is little known, 0.25 to 1.9, and $b^{*}$ goes with it. The countries whose money is lifted don't answer.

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
