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
