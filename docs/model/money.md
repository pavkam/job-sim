# Prices, the central bank and interest rates

## In plain words

When many people lose their work, they buy less, and prices rise more slowly than they would have. A central bank that sets its own rate sees both, and cuts its rate. Cheaper borrowing makes households and companies buy a little more again. That softens the slump, but slowly: it takes about a year and a half to be felt in full.

Not every country can do this. In a currency union like the euro, one bank sets the rate for all members, so a slump in one country moves it only by that country's part of the union. A country whose currency is tied to another's, like Saudi Arabia to the US dollar, or that uses another's money, like Ecuador, takes that country's rate, whatever happens at home. In a slump of its own no cut comes. Prices still fall there, so borrowing gets dearer after inflation just when it hurts. In a slump that the other country shares, its cut arrives too, a month later. And a country without a slump gets the low rate all the same, so its people borrow and buy more.

Every country whose kind of money is known uses this block. In a country without that record, or one that sets its own rate and doesn't publish it, prices move as everywhere, since they need no bank. Its rate is `unknown`: it stays where it was and the run shows none. Where a country follows another's bank and nobody publishes its own rate, the run shows no rate. **Our assumption:** in a run of the world its rate begins where that of the bank it follows does, with nothing added. In a run of that country alone the level isn't known and nothing reads it. Unions whose bank holds its currency to another, like the two CFA francs and the Eastern Caribbean dollar, take that rate as a peg does.

## Prices

Every number here is a change from the start. Without a shock nothing moves, and the model needs no guess of the neutral rate.

People out of work are no unsold goods. Where machines do their work, companies make as much as before. So unemployment moves prices in one way only, through pay, and it is counted once:

1. More people look for work, so pay is lower (`wage_curve`, over `pay_adjust_months`).
2. Then things cost less to make, and companies pass a part of that on.
3. Beside it, companies that can't sell all they could make ask less for it.
4. And where machines do the work for less, that saving reaches prices too.

$$
\pi_m = \pi^e_m + (1 - p\,\lambda)\,\kappa\,x_m + \Big(\frac{1 - C_m/Y_0}{1 - C_{m-1}/Y_0}\Big)^{12} - 1, \qquad \pi^e_m = \pi^e_{m-1} + \frac{(1 - a)\,\pi_{m-1} - \pi^e_{m-1}}{12}
$$

- $\pi_m$: yearly inflation in month $m$, compared with the start.
- $x_m = -y_m\,(1 - u_0)$: what stays unsold, with $y_m$ what companies made last month against what they could make with the people and the capital that they have (next paragraph). $u_0$ is unemployment at the start: it turns a share of GDP into the points of unemployment that $\kappa$ was measured in.
- $\kappa$: `phillips_slope`, −0.2 points of inflation per point.
- $1 - p\,\lambda$: in the studies behind $\kappa$ a slump also lowered pay. Here pay has its own way to prices, so its part is taken out: $p$ = `cost_price_pass_through`, $\lambda$ = `labour_share`.
- $\pi^e$: what people expect. $a$: `inflation_anchoring`, the part of a change that they leave out, because they trust the bank's target. They follow the rest within about a year.
- Prices against their path without the shock grow by $(1 + \pi_m)^{1/12}$ a month.

**Pay is seldom cut in money.** Where pay usually rises by 2% a year, a slump can take 2 points a year from it and nobody gets less money than before. Only a faster fall needs cuts, and a part of them never comes: `pay_never_cut`, 0.28 (0.04 in Ireland to 0.58 in Portugal), from Dickens and others (ECB Working Paper 697, p. 21), who find that 28% of the cuts that would have taken place are prevented. The usual rise is what people in the country expect of prices (`inflation_expected`), else its bank's target, else today's inflation. So the floor bites where prices hardly rise, as in Japan. The push of unsold goods stops there too: pay falls along with those prices, or companies would sell for less than things cost to make. Once prices would fall by more than pay usually rises, the same part of the fall never comes. *Not yet:* that pay usually rises with what people make, the legal minimum and agreements.

**What nobody built for isn't unsold.** Companies replace only the machines and buildings that their sales need ([companies.md](companies.md)). So in a long slump capital wears out until it fits what is sold, and by then nothing stands idle that could press on prices. For each kind of business, what it could make in normal times is what its people could make, at most what its capital was built for, each dollar of capital as at the start. Where it makes more than that, people run the same machines longer: that is neither unsold nor a boom. What companies build only because loans are cheap doesn't count either: a bank that took it for unsold goods would answer its own rate. And the gap counts goods, not GDP: what is paid to makers of machines abroad lowers GDP, but nothing stays unsold for it. Prices read this, and the bank only where goods are short. What is really made doesn't change by it. Without it, unsold goods pushed prices in the United States down for 18 years without end, 23 of 41 points by 2045 in the future that the app opens with. With it they take 1 of 14.

**Below cost nobody sells for long.** So unsold goods can take from a price the margin over pay and wear and no more. The rule doesn't hold prices there, because capital has worn out long before. A proof watches it in every country (N2 in [equations.md](equations.md)).

**No normal unemployment that follows, and no bend.** Until 2026-12-30 prices followed unemployment itself. Two numbers then kept them from falling too far: a bend after 5 points, which we had fitted to three crises, and a normal unemployment that crept after the real one. Neither is needed now, and by our own rule no number may be fitted to a crisis.

### What things cost, by kind of thing

Households' budgets give four lines: necessities (food at home, power, water), homes (rent, upkeep), goods (clothes, furniture, cars) and services (all else). [kindPrices.ts](../../src/engine/model/kindPrices.ts) follows each dollar to who makes it, all suppliers included (`sector_inputs`).

- **How much households buy from each kind of business here** is one number in the whole engine, that of the table of who sells to whom (`sector_household_share`). The budgets only split it by line and by fifth of income. So households never buy more than is sold, and a dollar holds at most a dollar made here.
- **What they spend beyond that** is made abroad or is tax on goods, and costs what it did. *Not yet:* a tax that is a share of the price falls with it.
- **What a line costs less** is what its makers save per dollar they sell: fewer people, less what the machines cost, and lower pay for those who stay. Of that `cost_price_pass_through` reaches the shops over two years.
- **The price level is the sum of the lines**, by what households spend on each. Nothing is scaled afterwards, so a line never gets dearer because another gets cheaper. What companies save on exports or on machines they sell to each other is in no household's prices.
- **Unsold goods and what people expect** move all lines alike. *Not yet:* each kind of business by its own unsold goods.
- **Rent isn't made.** The homes stand there, so what a property company saves with fewer people goes to its owner and to no price. A rent follows what tenants can pay and the law ([Rents](equations.md#rents)). So the engine reckons in the prices of everything but rent, $p$, and what tenants pay less in them, $H$, is counted as theirs. An owner pays no rent, so a lower price of all the rest is all that owners notice.
- **The price level that people and the central bank see holds the rents:** $P_m = p_m\,(1 - H_{m-1}/C_0)$, $C_0$ what households spend at the start. Rents are worked out after prices, so it is last month's. In the graph all of it stands in the homes line, which holds what is really paid: rents at the market, and repairs.
- **What owners would pay themselves is in the level but in no line.** Nobody pays it, so it moves as all the rest does, as do rents that are set by law. The European Union leaves it out of its price index for the same reason: that holds what households spend "in monetary transactions" ([Regulation (EU) 2016/792](https://eur-lex.europa.eu/legal-content/EN/TXT/?uri=CELEX:32016R0792), articles 2(20) and 3(3)), and Eurostat names imputed rentals as left out ([HICP methodology](https://ec.europa.eu/eurostat/statistics-explained/index.php/HICP_methodology)). Before, the engine counted it at what it costs to run a property company. That hardly moves and had held the level up.
- **Who reads which:** what pay buys, trade, the state's debt and the loans of households go by $p$, since a rent that falls makes no loan heavier for who doesn't pay it. The bank, a union's bank and what people expect go by $P$.
- *Known miss:* the United States count it by the rents of the market: "owners' equivalent rent" is 26.2% of their index, what tenants pay 7.8% (December 2025, [Bureau of Labor Statistics](https://www.bls.gov/cpi/factsheets/owners-equivalent-rent-and-rent.htm)). So where rents fall more than other prices, their published index would fall more than ours, and their bank sees more of it.
- Where nobody knows who rents or for how much, the level has no cause "rents" and the graph no homes line.

What it does, after ten years, with 4% of all jobs lost to AI in each of the first five and the output kept. Percent against no shock (30 December 2026):

| | Prices, before | without rent | and with what tenants pay | Goods | Homes | GDP, before | after |
| --- | --- | --- | --- | --- | --- | --- | --- |
| United States | −11.9 | −13.3 | −13.8 | −11.2 | −20.8 | −8.1 | −7.9 |
| Germany | −9.4 | −10.8 | −11.1 | −8.9 | −13.6 | −5.3 | −5.1 |
| Japan | −13.0 | −14.8 | −15.2 | −12.4 | −17.8 | −7.5 | −7.2 |
| India | −13.7 | −15.1 | −15.3 | −13.8 | −22.8 | −8.9 | −8.3 |
| Brazil | −6.5 | −8.3 | −8.5 | −6.7 | −3.2 | −0.9 | −1.0 |
| Switzerland | −9.4 | −10.9 | −11.6 | −6.1 | −17.5 | −7.8 | −7.6 |

- Pay buys more of what is really paid for, so households spend a little more. What tenants pay less adds nothing to GDP here: it was in the run before, and only the level didn't show it.
- Homes fall most, because a new rent follows the income of who lives there one to one (`rent_new_contract_income`, 0.32 to 1.5). Not in Brazil: tenants pay only 2% of what households spend there, so repairs are most of the line, and they hardly get cheaper.

### Debts that weigh more

A loan is owed in money. Its rate already holds the inflation that people expected on that day, so it weighs more only by what nobody expected. Each year one part in $T$ = `household_loan_years` (18, from the Bank for International Settlements) is repaid and lent anew, at the prices and hopes of the day:

$$
U_m = \Big(U_{m-1} + \tfrac{1}{12}\ln\frac{1 + \pi_m}{1 + \ell_{m-1}}\Big)\Big(1 - \tfrac{1}{12T}\Big), \qquad \ell_m = \ell_{m-1} + \frac{\pi^e_m - \ell_{m-1}}{12T}
$$

$\ell$ is the inflation that the loans still owed reckoned with, and $e^{U_m} - 1$ how far prices are from it. Those who owe spend less by `fisher_consumption_elasticity` of that, and more homes are worth less than their loan. Before, every loan weighed for ever by the prices of the start. Then falling prices cut spending, which cut prices, without an end: 60 years after a loss of two years GDP in the Comoros still fell, faster each year. The state's debt keeps all of it, since it isn't repaid.

### What gets cheaper

$$
C_m = C_{m-1} + \frac{p\,S_{m-1} - C_{m-1}}{24}, \qquad G_m = L_m\,\frac{C_m}{Y_0 - C_m}
$

- $S_m$: what companies save on pay a year, in two parts. One is the pay of the jobs lost to the shock whose work is still done (the output kept), less what the machines doing it cost. The other is what lower pay saves them on everyone who still works for them. It costs companies that much less to make what they sell. Where few people look for work, pay is higher and $S_m$ can fall below 0: then things get dearer.
- The machines cost a part of the pay they replace each year: `automation_cost_share_ai` 0.5 (0.1 to 0.9, our estimate, since no study gives it) for AI, `automation_cost_share_robots` 0.25 (0.1 to 0.72) for robots, from a robot's price over its life against the pay of factory work. The scenario says, by group and year, what share of the losses robots take (`robotShare`); without it all is AI. That money is income of the makers. The part bought abroad, `machine_import_share` (software, computers and machines, FIGARO; the import share of all that is bought where FIGARO has no row), leaves GDP and profits alike: GDP's cause "Companies pay for AI and robots. Part of that money goes to makers abroad". The part made at home stays in GDP as the makers' income, in profits. In a world run that money doesn't yet arrive in the countries that make the machines.
- $p$: `cost_price_pass_through`, 0.85 (0.55 to 1): the part of a saving in costs that reaches the prices buyers pay. Nordhaus (2008) finds at least 95% over decades; Ganapati, Shapiro and Walker (2020) 70% within a year or two; Amiti, Itskhoki and Konings (2019) 65%, large firms 55%. It comes over its lag of 24 months, the "some years" of the record. Sources in [costs_technology.md](../research/costs_technology.md).
- $C_m$: what companies give up by selling for less, dollars a year. Prices fall by $C_m/Y_0$ against what is made, and that fall is inflation like any other, for those who expect it and for the bank.
- $G_m$: pay holds in money terms, so the same pay $L_m$ buys $1/P - 1$ more where prices are $P$ of what they were. It is a part of labour income ("What companies make with fewer people costs less than it would, so the same pay buys more"), and households spend it as they spend pay. Profits are GDP less pay and what is stolen, so they are less by as much: what is made still adds up to what people and companies have.
- Not yet: benefits and pensions also buy more, the state pays less for what it buys, and buyers abroad get cheaper exports. Prices by kind of business, held by what they pay for land, energy and materials (`sector_scarce_cost_share`), are the next step.

**Why.** The slope is small and was small even in the early 1980s (Hazell, Herreño, Nakamura and Steinsson). What differs between countries is how firmly expectations are anchored, not the slope (IMF World Economic Outlook, April 2013, chapter 3). The sources and pages are in [MONEY.md](../MONEY.md), section 2.

### Tested on real crises

The unemployment that really happened goes in, and prices come out beside the real ones (World Bank, `SL.UEM.TOTL.NE.ZS` and `FP.CPI.TOTL.ZG`). Pay follows unemployment by the model's rule. Everybody who lost work counts as goods unsold, because nobody knows how much companies there could still make. Without the crisis prices would have gone on as in the five years before it. No number of the model is chosen for this table. `src/engine/priceCrises.ts` works it out, for the test and for *How it works*.

| Prices at the end, against the start | Unemployment rose by at most | Usual rise a year | Real | Model |
| --- | --- | --- | --- | --- |
| Greece 2008–2016 | 20 points | 3.3% | +5.9% | +8.2% |
| Spain 2008–2016 | 14.8 points | 3.4% | +7.9% | +13.6% |
| United States 2007–2012 | 5 points | 2.9% | +10.7% | +9.9% |
| Japan 1997–2012 | 2 points | 0.7% | −3.3% | +7.2% |

- In Greece and the United States the model comes within about 2 points. In Spain it lets prices fall too little, by almost 6.
- **Japan it misses by more than 10 points.** Its unemployment rose by 2 points at most. Prices fell because people came to expect them to, and the model holds what people expect near the bank's target.
- Greece raised its VAT and cut its minimum wage by law. Neither is in here.
- A long slump also takes away a part of what companies can make: people forget their trade, machines are never bought. The model counts the machines, but this test can't, because it only knows who lost work. So it counts too much as unsold where a slump was long.

## The central bank's rule

$$
p_m = s\,p_{m-1} + (1 - s)\,\omega\,\phi_\pi\,\pi_m, \qquad c_m = c_{m-1} + \frac{\ell}{T}\Big(\omega\,\Big(\frac{y_m}{-100\,b} + h_{m-1}\Big) - c_{m-1}\Big), \qquad i_m = \max\big(i_{\text{floor}},\ i_0 + p_m + c_m\big)
$$

- $i_0$: the bank's rate at the start (`policy_rate`). $p_m$: how far prices make it move the rate, $c_m$: how far the gap does.
- $\phi_\pi = 1.5$: `rate_rule_inflation`, the Fed's rule on prices.
- The answer to the gap is worked out, not taken from a rule of thumb. $y_m$ is people: the part of all who look for work that is out of work beyond the start, below 0 in a slump. People can be put to work again however many machines have worn out meanwhile, since machines can be bought again, and a low rate is what gets them bought. Prices go by something else, the [goods that nobody buys](#prices). Until 2026-12-30 the bank read those too. In a long slump capital wears out until nothing counts as unsold, so the bank took back its help with 15% of the people out of work.
- Where goods are short, more is asked for than can be made (N1 in [equations.md](equations.md)), $y_m$ is that shortage. Only then does the bank go above its usual rate for the gap. A bank knows only roughly how near to sold out companies are: a year later, published estimates of the gap have usually moved by 0.5 to 1% of GDP. So where fewer goods than `bank_gap_unsure` (1% of GDP, 0.5 to 2.8%) are unsold, $y_m$ is people times the part of that 1% which is unsold, and never less than the unsold goods themselves where that is still less than people. So it goes over from people to shortage bit by bit. Until 2026-12-30 it changed within a month, and Brazil's bank cut and raised by turns, ten times in 30 years. Where people have work again and nothing is short, it takes back its help and no more. In a run where companies hire for customers who wait, behind a switch, both are one sum, and that 1% says only from how many idle people on unsold goods count in full (R10 and R12 in [equations.md](equations.md)).
- $b$ is what a point of the bank's real rate does to GDP once it is felt in full, `rate_on_gdp` (−0.006 of GDP), and $T$ = 18 months is how long that takes, its lag. So a bank that sees a gap of 1% of GDP knows that it takes $1/0.6 \approx 1.7$ points of rate.
- $h_m$ is the part of the bank's help for the gap that is felt by now, bonds included. Today's GDP already holds it, so the gap without help is today's gap and that part. The bank moves to the rate that closes this over $T$. So it counts what it has ordered and nobody feels yet, goes on while the gap lasts, and comes back as the gap closes.
- In a union the gap is that of all members. For a slump of this country alone, it is the part $\omega$ of them, and the help reaches them all. So the bank doesn't cut until one member's gap is closed: that member keeps a part of it.
- Where the rate sits at its floor, $c_m$ is what the bank would do if it could. It never goes beyond the rate that would close the gap, so it doesn't grow with the time spent at the floor.
- The Fed's rule of thumb on the gap, `rate_rule_output_gap` ($\phi_y = 1$), is no longer in the rule. It is evidence the bank is held against: where a gap stays open, the rule of thumb holds the rate still, while the bank above goes on until the gap has closed or the floor is reached.
- What people expect of the rate over the coming $n$ years is the mean of a path: the bank's rate stays where it is away from the start while the gap lasts, as long as it took to close at last year's pace, then comes back to the start over $T$. Never below the floor. The state's interest is to read it.
- $s$: `rate_smoothing`, 0.85 a quarter, so $0.85^{1/3}$ a month: the Fed's inertial rule.
- $\omega$: how much this country's own slump moves the rule: 1 with its own bank (`target`), its part of the union's GDP in a union (`union_gdp_weight`), 0 with a peg.
- In a run of the world the bank of a union sees all its members in the run together, each by its $\omega$, as they were a month before, and all of them get the same rate. Every member has a copy of the same bank, and all copies see the same. Members that aren't in the run stay as they were.
- Who holds on to the dollar or the euro, or pays with it, gets the change of that bank's rate a month later, its bonds and what people expect of it included ([banks.ts](../../src/engine/banks.ts), proofs G9 and G10). In a run of that country alone nothing moves the rate.
- $i_{\text{floor}}$: `rate_floor`, 0. Below it both parts are kept as a wish, so the rate stays low for longer afterwards.
- Below the floor, buying bonds stands in for up to `qe_points` (1.2 points) of the cut, through long rates only.
- Where prices still rise faster than people expect for the years ahead, by $x_m = q_m - \bar q_m + \pi_m$, the bank cuts for the gap only at the pace $\ell = 1 - h^2(3 - 2h)$ with $h = \min(1, \max(0, (x_m - f)/f))$, $f$ = `rate_unemployment_fade`, 1 point: in full up to one point above, not at all from two (Brazil 2015 to 2017), smoothly between, so that a country near either end doesn't jump when prices move a little. The width, one point of inflation, is `rate_unemployment_fade` as fitted to Brazil 2015 to 2017 (0.5 to 2 points). It is narrow on purpose: a bank whose inflation is well above what people expect holds its rate, and cuts once a slump has brought inflation down. So in a country in between, as Brazil, a larger shock lowers inflation more and makes the bank cut more than in proportion: twice the shock is not twice the effect. This holds for cuts only. Raising its rate in a boom costs a bank none of its word, so there $\ell = 1$.
- $q_m$ is how fast prices rise without the shock: the yearly path that the IMF expects (`inflation_expected_by_year`), straight from the middle of one year to that of the next, and as in its last year after that. $\bar q_m$ is its mean over the six years from $m$ on, and $\pi_m$ what the shock changes. So a bank whose prices still calm down waits, and once they have it helps like any other. Until 2026-12-30 it went by last year's inflation for good, so Turkey's bank never cut. A run of a past crisis begins before that path and still goes by the inflation of its start.
- The usual rate comes down with prices, one for one, since what a lender earns after inflation stays the same (Fisher): $n_m = \min(0,\, q_{m+T} - \min(q_0, q_T))$, with $T$ the 18 months a bank looks ahead. Prices come down only from a height that was there: today's rate was set with today's prices in it, and how much of a height still to come is in it already nobody knows. That is the careful end of two, since a bank that looks far ahead may have a part of such a bump in its rate. Until 2026-12-31 it counted in full, and Sweden's bank had 1.3 points of room instead of 2. We show the rate against that path, as we show prices. So the lowest that the shown rate can go is $\bar\imath_m = \max(\bar\imath,\, \min(i_0,\, \bar\imath - n_m))$. For the United States that is 0.9% and not 0, for Turkey about 13%. Only for a bank of its own: the path of one member says nothing of the bank of a union.

## Prices of the start, or money of the month

Every amount of a run is in prices of the start, as GDP is: what it buys, not how many dollars it is. Only debts are fixed in money, and that is where falling prices weigh.

### Debts, owed in money

- **The state's debt** weighs more when prices fall: each month the debt of last month grows by $P_{m-1}/P_m - 1$, a cause of its own, "prices". The deficit alone is the cause "balance", so the deficit is still the change in debt less that part (proof C12).
- **Home loans** stay what they were in money while a home is worth its price of the day, $(1 + h_m)\,P_m$. A fall of prices sinks homes under their loans as a fall of their own price does, by `mortgage_default_unemployment` and `price_fall_alone`: the cause "prices" of unpaid home loans. Unpaid loans go on to bad loans and tighter credit as before.
- **Households that owe** pay more of what they have when prices end lower than they expected, and cut more than those owed to them spend more: consumption moves by `fisher_consumption_elasticity` 0.05 (0 to 0.12) per share of the price level, $0.05\,(P_m - 1)\,C_0$. Auclert (NBER w23451, Table 3) measures this whole effect in Italy (0.07) and the United States (0.02 and 0.11); in his words a 1% higher price level "raises consumption today by no more than 0.1%".
- Not yet: company debt (`company_debt_payment_rate`, `company_debt_service_ratio`), which weighs more against falling sales.

| Series | In | Why, and what its evidence measured | Where the code turns one into the other |
| --- | --- | --- | --- |
| GDP, capacity, household spending, investment | prices of the start | national accounts in constant prices; the crises compare constant-price GDP (`NY.GDP.MKTP.KD`) | nowhere: nothing in the model is in money of the day |
| Average pay, pay by group, labour income | prices of the start | the wage curve compares regions in the same year, so it moves real pay. The slack part of inflation moves money pay and prices alike and leaves it as it is. Where companies sell for less what they make with fewer people, pay holds in money and buys more: its part "prices" | `limits.ts` takes the rise of prices out of the pay that crises recorded in money, to compare like with like. Nothing divides the model's pay by prices |
| Profits | prices of the start | GDP less pay and what is stolen, so less by what pay gains from cheaper goods | none |
| Taxes, benefits, health, policing, other spending of the state | prices of the start | rates and shares of real bases; benefits replace a share of real pay. Benefits and pensions fixed in money would buy more when prices fall: not yet | none |
| Interest the state pays | money | each loan at the rate of its day; what inflation takes from added debt is a part of the debt, not of the interest | `stateDebt.ts` |
| The state's debt | share of GDP, from real balances | fixed in money: it weighs $1/P$ more when prices fall to $P$ | `state.ts`, its cause "prices" |
| Prices | against the same country without the shock | the Phillips curve and cheaper goods, above | `money.ts` |
| The central bank's rate | a share a year, in money | the bank sets it so | `money.ts`: the real rate is the rate less what people expect prices to do |

## What the rate does to demand

$$
r_m = i_m - b_m - i_0 - \pi^e_m, \qquad F_m = F_{m-1} + \frac{100\,r_m\,s_m - F_{m-1}}{6}, \qquad \text{push}_m = c\,\beta\,F_m\,Y_0
$$

$$
s_m = 1 - (1 - \sigma)\,\min\!\Big(1,\ \max\!\Big(0,\ \frac{u_m - u_{m-12}}{0.005}\Big)\Big)
$$

- $r_m$: the real rate against the start, after bond buying $b_m$. $F_m$: how much of it is felt, in points, within about six months.
- $\beta$: `rate_on_gdp`, −0.6% of GDP per point. $Y_0$: GDP at the start.
- $s_m$: in a slump money pushes less (Tenreyro and Thwaites 2016). $\sigma$ = `rate_on_gdp_slump`, 0.6, in full where unemployment rose by half a point or more over the past year, and gradually below that, so that a tiny rise doesn't start a cycle of its own.
- $c = 0.6$: what people buy less costs jobs, which cost spending again, so the first push is smaller than all that follows from it. Measured on the United States with a surprise of one point that fades as fast as the bank's own rule lets it (`rate_smoothing`), with the dollar free to move: GDP is lowest after about a year, at −0.53%, and back after three. Peersman and Smets find the lowest point after 3 to 5 quarters, Iacoviello and Navarro about −0.7% after two years. Without any $c$ it is −0.63%, so little hangs on it. Before 2026-12-30 it was measured with a rate held a point higher for good. That says little now: with a rate that never answers, prices and investment go on falling.
- The push is split between household spending (`byRate`) and investment (`byRateInvesting`), by their shares at the start. In the books it is the reason "Borrowing costs more after inflation, so people buy less" or "Borrowing is cheaper, so people buy more".

## Trade that follows prices

Where goods from here get cheaper than those of others, buyers at home and abroad move to them, some soon and more over the years. Each buyer moves away from a seller by how much dearer that seller got than all it buys from, itself included. So what one country wins another loses, and all moves of a buyer add up to nothing.

- How far: `trade_price_first_year` in the first year, `trade_price_years` in the end.
- Prices count as they are in the seller's money and by what that money is worth. A bill in the money of a third country is set anew only over time, so at first the worth of the money on the bill counts (`exports_billed_in`). Why a money is worth more or less: [What a country's money is worth](exchange-rates.md).
- **Fuel, ores and food have one price in the whole world.** Who sells them can't lose buyers by being dear, and wins none by being cheap. What they bring is paid in the world's money: when the country's own money rises by 10%, each barrel brings 10% less at home. How much of a country's trade that is comes from the World Bank (`world_price_share_exports`, `world_price_share_imports`): 69% of what Qatar sells, 11% of what Germany does. Food that a factory has worked on is in it too, though it has a price of its own, so countries that sell much of that move a little too little. The world price itself stands still here: that it falls when the world buys less is still missing.
- **In a run of one country a story happens everywhere.** The rest of the world gets the same machines, so prices abroad fall as at home and nobody has a reason to buy elsewhere, until the bank here can't cut any more and those abroad can. That is our assumption. Only what happens to one country alone, as a real crisis or a cut by its state, wins it customers. In a run of the world every country has prices of its own, and trade follows them.
- The same holds for a bank that several countries share. A slump of one country alone moves it by that country's part of the union, but a story that hits all members alike moves it in full.

## What it leaves out, for now

- **A known mistake: the bank forgets idle people where machines have worn out** (1081). How near companies are to sold out is read from the goods of [prices](#prices), and those count people only as far as there are machines for them. Once machines have worn out, nothing counts as unsold, and the part of the 1% by which the bank looks at people is 0. In "AI stops improving" the US bank sees no gap from the ninth year on, with 14% fewer people at work. It is also why a few short kinds of business can outweigh all idle ones: if owners spent every dollar of profit, five of 28 kinds would be short by 0.17% of GDP and 23 would have idle people worth 10%, and the bank would raise its rate to 6.2%. The first mend of 30 December took this out, `bank_gap_unsure` brought it back.
  - The mend is built behind the switch of the new rules, which the app never turns on: the bank compares what is asked for with what people make in normal times, over all kinds together, and counts as short only what idle people couldn't make (R6 to R8 in [equations.md](equations.md)). Prices keep their own measure, or US prices would fall by 36% instead of 15%.
  - GDP in that story after 18 years, today and with this mend and the [path of the rate](expected-path.md) alone: United States −7.1 and −6.8, Germany −5.9 and −5.4, Japan −8.7 and −6.8, India −5.2 and −5.3, Brazil −4.3 and +4.2. Brazil's bank would cut from 13.75% to almost 0. That jump is the work of `rate_on_gdp`, which moves every country the same, so both change together ([how the rate reaches people](rate.md), 1033).
- **Prices far out are less sure than the rest.** With jobs that never come back, prices fall below their path for many years. Against the year before, with the rise people expect, that is at worst about −0.3% a year in the United States in the robots story, and −0.8% in Germany. Japan had −0.28% a year from 1999 to 2012 and −1.35% in 2009 (World Bank `FP.CPI.TOTL.ZG`): no country has had it so long, and a bank or a government would probably act before. The (i) of prices says so.
- Shortages that raise prices (`shortage_inflation`) come later.
- **People who are long out of work forget their trade.** That takes away from what a country can make, and they press less on the pay of others. Without it pay falls too much in a long slump.
- A home loan taken today is still held against what homes were worth at the start, so homes that stay cheaper put too many new loans under water.
- A basket (`basket`) or another country's currency (`dollarised`) works like a peg: the rate comes from abroad, and a slump here doesn't move it. The bank followed is that of the dollar or the euro, or the one that the fact `anchor_currency` names (India, South Africa, Australia, Switzerland, Hong Kong). For a basket, and where no such fact is known, nobody says whose bank to follow, so the rate stays also in a run of the world.
- **The seven real crises don't test it.** With the jobs of each crisis given and two to six years, every figure was the same with money and without it, to three decimals, when this was measured before money was switched on. The rule is checked on Brazil's rate in 2015 to 2017 instead: run on the real inflation and unemployment it gives 13.6%, 13.8% and 6.2% at the end of each year, against the real 14.25%, 13.75% and 7%.
- **A point of rate moves every country the same.** Where few people and companies borrow from banks, a cut should help less. Mishra and Montiel (IMF WP 12/143, p. 6) say that link "is likely to be weak" when the formal financial sector is small, but give no size. Brandão-Marques and others (IMF WP 20/35, abstract) find that a modern framework "matters more for monetary transmission than financial development". Without a number, no country is scaled by its credit. This is open.

## In the code

`src/engine/model/money.ts`: `beginMoney`, `readMoneyRules`, `PUSH_PER_EFFECT`. The month calls it in `moveMoney`, after work is counted ([The month](month.md)). A currency is an object that brings its rule: `src/engine/model/currency.ts` has the kinds (own, shared, following, still), `src/engine/model/centralBank.ts` what their banks do (`leansAgainst`, `follows`, `holds`, `CLOSE_WITHIN`, `FELT_WITHIN`). Which one a country has is in its definition, `src/engine/model/define.ts`. Its fact, `monetary_regime`, comes from the IMF's table of exchange rate arrangements as of April 2026.
