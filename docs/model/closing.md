# How a business shuts, closes and opens

**Built as [one function](../../src/engine/model/openPlaces.ts) with [its proofs](../../src/engine/proofs/openPlaces.test.ts), and not tied into the run yet** (tasks 1156 and 1187, one set with [new workplaces](workplaces.md), 1044, and with companies that fail, 874). It rests on [what was read](../research/closing.md). All runs here are [a trial](../../scripts/docs/closing_trial.mjs) of that function, for one kind of business with **invented numbers**. They show the shape, not a country.

## In plain words

A child care centre has rent to pay and can't run a group without a carer. If a tenth of the children stay away, it doesn't become a tenth smaller. It goes on, or it shuts and everybody in it loses their job. Today's engine makes every business a little smaller. Here we count **places**: some stay whole, some shut.

## What a place earns

A dollar of normal sales pays four things. All but one come from the accounts of that kind of business in that country:

- $v$, what follows customers: goods bought, and the part $1-\varphi$ of the staff
- $s$, what ends when the doors shut: the smallest staff, the part $\varphi$, and upkeep. The accounts say what all open places pay together. In normal times a few are shut, so each open one pays a little more
- $r$, rent, which runs until the lease ends
- the rest, for lenders ($d$, interest and repayment), tax and owners

Places differ by $z$, how well each does. Those that are open share the customers $S$:

$$
q = \frac{S}{\sum_{\text{open}} n(z)\,e^{z}}, \qquad b(z) = (1-v)\,q\,e^{z} - s - r
$$

The sum is over what each can sell, not over the number of places. Otherwise the sales of all places wouldn't add up to $S$.

## The rule

**1. Shut the doors.** Where $(1-v)\,q\,e^{z} < s$, opening costs more than it brings. The place shuts and all its staff go. Its rent runs on. If customers come back before the lease ends or the money is gone, it opens again. So a short stop isn't the same as the end.

**The least able shut first, and their customers go to the next.** The line is where the last one still open just pays its staff *after* that. There is one such line, since every place that shuts makes the next one better off. If all looked at the sales of the same morning, too many would shut: each would count on the share it had while the others were open. By shutting, what open places can sell never falls by more than customers did.

**2. Close for good**, by whichever comes first:

- **The lease ends** and $b < 0$ at the sales that are *expected*: of all customers together it is learned over time whether they stay. How many places share them everybody sees at once ([what lasts](equations.md#what-lasts-in-an-income), the path that builders read too). Of leases of $T$ years, $1/(12\,T)$ end in a month.
- **The money is gone.** Debts are paid from the same money. Who has $b < 0$ and loses $d - b$ a year, or $r + d$ while shut, and has reserves for $R$ years of $s + r$, closes at the rate $(d - b)/(12\,R\,(s + r))$ a month.
- **For reasons of their own**, such as an owner who retires: the part $a$ a year, the same in good and bad times. It stays out of the spread.

**3. Open.** New places come as in [rule 1](workplaces.md#rule-1-a-place-is-built-when-it-is-needed-and-pays), at its pace, until a new one expects just what it costs to set up. Who opens counts no more customers than are there this month, and no more than are expected to stay: they may wait, and lose nothing by it. Who is open goes on by the expected ones alone, since closing costs something to undo. At the start as many open as close, which sets that cost. When pay, rent or interest rise more than prices, fewer places can live from the same customers. This replaces the line $p \ge c$ there, which knows only an average place.

**4. Two kinds of luck.** What a place sells differs for two reasons, and $z = a + e$:

- **$a$, how good it is:** its place, its owner, its name. It lasts. Each year a part $\delta$ of the places draws a new one.
- **$e$, the year it has:** a road is dug up, a large customer leaves. The next year has its own.

$a$ is the part $\lambda$ of all differences. Two years of one place hang together by $\lambda\,(1-\delta)$. In Japan that is 0.5 ([what was read](../research/losing_money.md)), so with $\delta = 0.2$ $\lambda$ is 0.62. It is the one number here that is taken from there.

Who decides by what: **the doors** shut by this year's sales, $a + e$. **The lease** is renewed by what the place earns on average over good and bad years, so by $a$ alone. **The money** goes in the bad years, so it is counted over $e$.

[Single places](../../scripts/docs/single_places_trial.mjs), 30,000 of them with a year of their own each, give the same as the function within a third of a point over two years. The function itself is exact there: 101 years in steps give the same within 0.002 of the shock. In a normal year 7.5% of them close where the function says 8: who has a bad year is gone before it ends, and the function doesn't see that. If each month drew its own luck, 8% would close there too.

**5. Jobs.** $J = \varphi\, n_{\text{open}} + (1-\varphi)\,S$, less the work that machines took over. The four fitted lines `jobs_per_output_*` go. How soon the second part is let go stays with 967.

**6. Debts read the same money.** One company has one $z$, so there is one spread, not one for closing and one for debts.

| It earns | What happens | Who loses |
| --- | --- | --- |
| more than its debts ask | it goes on | nobody |
| less than its debts ask this year, but enough over good and bad years | the owner puts money in or the lender waits, since the place is worth more than what is missing | nobody |
| less than its debts ask over good and bad years, but $b \ge 0$ | when its money is gone it can't pay. A new owner runs it, and the staff stay | the owner, and the lender what the place can't bear |
| $b < 0$ | rule 2 | the owner, the lender, the landlord until somebody else rents, the staff their notice and what the law gives them, if money is left |

The new owner owes what the place can bear, no more, until its luck changes. So a loan fails once, and what is written off is what the place doesn't earn. Who gets new luck borrows like the others again. That is an assumption.

Staff and landlords don't wait like that: their money buys the next month. So a place below that line closes when its money is gone, however good its other years.

So bad loans are a result. In 874 the spread is set so that today's bad loans come out. That number becomes a test.

## No spread is guessed

The width $\sigma$ of $z$ is the one at which as many places close for money in a normal year as really do. Then three things that nobody put in can be held against facts: how many places lose money in a normal year, what a new place costs to set up, and how many loans go bad.

**It hangs on $a$, a little.** Why owners in the United States stopped was asked twice, and they could name several reasons. [Research's estimate](../research/closing_reasons.md) from that is that 45% of closures are for money, from 21 to 64%, with large differences by kind: two thirds in restaurants, a quarter in health and care. It isn't a measurement. In the trial $\sigma$ is then 0.08, from 0.07 to 0.09, and 10% fewer customers shut next to no place in the first month. After a year the three are close: 9.2 to 9.6%.

**It hangs on $R$ in the first half year.** [Research takes](../research/keeping_open.md) about a month of all costs for an ordinary small company, from half a month to two. That is 0.11 of a year's $s + r$ in the trial, from 0.055 to 0.22. With 10% fewer customers 7.9% of the places are shut or gone after six months, from 6.7 to 8.8%. After two years it is 9.8 to 10.1%.

## What the trial shows

Places open, % against the start. With $v$ 0.20, $s$ 0.55, $r$ 0.15, $d$ 0.04, leases of 5 years, $R$ 0.11, 8% closing a year and 45% of them for money, $\delta$ 0.2, $\lambda$ 0.62, news taken for lasting over 37 months. In a normal year 4% of the places then lose money before their debts, and a new one costs half a year of sales.

| | 1 month | 6 months | 1 year | 2 years | 5 years | In the end |
| --- | --- | --- | --- | --- | --- | --- |
| No change | 0 | 0 | 0 | 0 | 0 | 0 |
| 1% fewer customers | 0 | −0.6 | −0.9 | −1.0 | −1.0 | −1.0 |
| 10% fewer | 0 | −7.9 | −9.5 | −10.0 | −10.0 | −10.0 |
| 30% fewer | −9.5 | −27.3 | −29.5 | −30.1 | −30.1 | −30.0 |
| 50% fewer | −32.7 | −46.5 | −49.5 | −50.2 | −50.1 | −50.0 |
| 30% fewer for six months | −9.5 | −27.3 | −18.1 | −6.1 | −0.7 | 0 |
| Staff 3% dearer, prices not | 0 | −1.5 | −2.0 | −2.2 | −2.2 | −2.2 |

- **Few open while customers are away.** Until 2026-12-31 newcomers opened for customers who had gone and might come back. So with 10% fewer customers 6.7% of the places were missing after a year, now it is 9.5%. The end is the same.
- **Each place goes in one step, and at first a country isn't in proportion either.** Three times the fall, 30% and not 10%, shuts far more than three times as many places in the first month: 9.5%, not next to none.
- **It comes back slowly.** Half a year after the customers are back, two thirds of the shut places are still missing: their leases or their money ended.
- **Which luck lasts matters little for how many close.** From $\delta$ 0.1 to 0.3 the first two years move by a tenth of a point. If all luck lasted, 9.9% would be gone after a year with 10% fewer customers, and not 9.5%.
- **Debts fail with the places.** In a normal year 4% of them, whatever $R$ is in its range, four fifths of that where the place closes. With 30% fewer customers 29% in the first year, all where places close. Until 2026-12-31 the first number was 6%: one bad year failed the loan, and the same place failed month after month. The first number is the test against bad loans, see [below](#who-loses-what-nobody-pays).
- **Who loses money, by kind: a test that nothing was set by.** [A trial](../../scripts/docs/losing_trial.mjs) takes the costs, the closings, their reasons and the cash of 22 kinds in the United States and asks how many should have no profit after interest and wear. The tax records say how many had none. Two things aren't known by kind, so both ends are run: how much staff a place can't do without, 14 or 63%, and whether the other costs follow sales or run on.

  | | If most costs follow sales | If most run on | Tax records |
  | --- | --- | --- | --- |
  | Mean of the 22 kinds | 38% | 27% | **38%** |
  | Shops | 40% | 30% | **38%** |
  | Restaurants | 33% | 25% | **38%** |
  | Building | 34% | 23% | **30%** |
  | Hotels | 36% | 27% | **48%** |
  | Doctors | 16% | 11% | **27%** |
  | Law and accounting | 14% | 11% | **27%** |

  Between kinds the rule and the records go together by 0.6. 10 of 22 lie between the ends, 2 below and 10 above. Most of those above are work of people whose owner works along: doctors, lawyers, schools, hairdressers. Many owners there take the profit out as their own pay, so the tax return shows none. That would explain it, and we haven't checked it. **Neither passed nor failed:** in the mean the records sit at the upper of the two ends, 11 points above the other, and 12 of the 22 kinds lie outside both. The smallest staff by kind would narrow it.
- **Who loses money again.** In Japan 38% of companies made a loss in a year too, and 58% of those did so again in the next. With one kind of luck, a fifth of it new each year, about 87% would. That is why there are two.
- **Why two, and not one that changes faster.** [A trial](../../scripts/docs/luck_trial.mjs) counts seven years of one place as the tax return does, where old losses are set off against new profits first, for nine years (our assumption). The last two columns are a test: nothing was set by them.

  | | Lose again a year later | Never without a profit in 7 years | Always |
  | --- | --- | --- | --- |
  | One kind, a fifth new each year | 87% | 31% | 35% |
  | One kind, 68% new each year | 58% | 7% | 26% |
  | Two kinds, $\delta$ 0.1 to 0.3 | 59 to 60% | 17 to 12% | 34 to 32% |
  | **Japan** | **58%** | **14%** | **37%** |
- **The sum over a whole kind of business is smooth.** A town with one child care centre sees the jump. The engine has no towns, so the app shows that as a worked example and gives closed places as a number.

## Who works for themselves

A kind of place of its own, with no staff. The owner stays while what is left, $(1-v)\,q\,e^{z} - r$, is more than what else they could get: pay in a job times the chance to find one, support, or informal work. Two things should follow without a new rule. No run covers them yet.

- **When jobs are lost, more people open something**, since the other choice got worse.
- **When starting gets cheap, as with software and AI, many open and most close.** This holds only if nobody knows how well they will do ($z$) before they have opened. That is an assumption, and the usual one. The customers don't grow with the number who try, so $q$ falls for all until the last one earns no more than elsewhere. We don't put in a rate at which they die. The rate comes out, and how many new businesses are left after five years tests it.

What people pay for software may grow when it gets cheaper. That belongs to what customers want ($S$), not here.

## Not for everybody

Schools, public hospitals and offices close by a decision on a budget, not by this rule. Farms own much of their land: for them $r$ is what the land would bring if let.

## What changes elsewhere

- **[places.ts](../../src/engine/model/places.ts)** knows only `closed`, which takes people and capital away together. *Shut* takes the people and leaves the capital and the lease. All places of a kind are of one size: they need the same smallest staff, and $z$ is how well one sells. So a place that closes takes along less of the sales than of the people. It leaves with the average mix of its kind, since we don't follow how old each is.
- **[Rule 1](workplaces.md#rule-1-a-place-is-built-when-it-is-needed-and-pays)**: opening until a new one just pays replaces $p \ge c$.
- **Companies that fail** (874): the spread that comes from bad loans turns from an input into a test.
- **[The map](map.md)**: let people go when sales fall, fail, pay rent when sales fall, found companies.

## Proofs it passes

CL1 to CL15, with drawn kinds of business, all but the sixth in [one file](../../src/engine/proofs/openPlaces.test.ts):

1. Without a shock as many open as close and nothing moves, in 20 years. As many close as was measured.
2. The sales of all open places add up to $S$.
3. By shutting, what open places can sell never falls by more than customers did, in any month. Only leases and money that end take more.
4. $S$ held for good: the number of open places goes to $S$ and rests there.
5. A small shock twice as large does twice as much. Finer steps of luck change no answer by more than a fiftieth of the shock. The good and bad years need no steps: they are worked out exactly.
6. A country twice as large has twice the places, each as large as before. This holds by the form: the function is given no size.
7. Shut for a month and the customers back: the same places open again, less those whose lease or money ended.
8. Every dollar has somebody who gets it, and unpaid rent somebody who loses it, until that lease ends. A normal month shows just the accounts that went in. After five years with no customer at all the places come back. Who loses the debts and the notice pay of a place that closes is proved [below](#who-loses-what-nobody-pays).
9. All costs and all prices twice as high: nothing changes.
10. Dearer staff, rent or building: fewer places for the same customers, and cheaper ones more.
11. Who earns staff and rent is never closed for debts.
12. Where nearly all luck lasts, the answer is that of one kind of luck.
13. For the same closings, more places lose money in a normal year if more of their luck is that of the year.
14. Where something takes a part of the places and their customers go with them, no other place closes.
15. Where something takes a part of the places and customers stay, the others sell more, fewer of them close, and new ones open until all are back: nine tenths within three building times.

Before the engine's function there was a simpler trial, written apart from it. With the same numbers and no debts the two differ by half a point at most, over five years.

**How exact it is.** Places stand on 100 steps of luck, a hundredth of a spread wide where a lease isn't renewed any more, and wider further off. With steps of one width a shock of 1% was a third too large after two years, since a wide step mixed who leaves with who stays, month after month.

**Where it stops.** Some facts can't be true together: with leases of 15 years and money for months, a quarter of the places can't close in a normal year. That is an error and not a guess. Of 300 kinds drawn well beyond what research found, fewer than 10 are refused, all where nearly half of the places would have to lose money in a normal year. Whoever ties this in checks every kind in every country.

## Who loses what nobody pays

A run tells, in dollars of the month, what places can't pay whose money is gone ([leftUnpaid.ts](../../src/engine/model/leftUnpaid.ts), `Run.places.unpaid`). Only the sums: they go nowhere yet. The bank's books get them with 874.

| To | What | From which facts |
| --- | --- | --- |
| lenders | all that a closed place owes, and all that a place owes which a new owner runs on, with the part of it that the place can't bear and lenders write off | `company_debt`, shared out by the interest that each kind pays, so at one rate for all |
| staff | pay through the notice and on top of it, for those who worked there when the money ended | `notice_months`, `severance_months` and how long people stay in a job, `job_tenure_years` |
| the landlord | the rent of leases that still run | `company_cost_rent` |

- **It is what was owed, not what is lost.** What the things of the place bring isn't taken off. Nobody has published by country what comes back, and who is paid first. So two orders are worked out side by side: staff first, or lenders first. The landlord comes last in both.
- **Whose lease ends, or who stops for reasons of their own, pays everybody.** That is an assumption.
- **Where a fact is missing that sum isn't there.** How long people stay in a job is known for 34 countries. It isn't asked for where the law gives everybody the same: in the United States nothing.
- **Left out:** pay for work already done, places that the shock itself takes, people without a contract, whom no law reaches.

**The test against bad loans fails.** In a normal year this much of what companies owe can't be paid:

| | Closed places | Run on by a new owner | Together | Bad loans of banks |
| --- | --- | --- | --- | --- |
| United States | 2.9% | 1.7% | 4.6% | 1.0% |
| Germany | 2.1% | 1.1% | 3.2% | 1.9% |
| France | 3.3% | 1.7% | 4.9% | 2.1% |
| United Kingdom | 3.7% | 1.6% | 5.3% | 0.9% |
| Japan | 3.1% | 1.5% | 4.5% | 1.2% |
| Brazil | 4.5% | 0.9% | 5.4% | 3.9% |
| India | 3.3% | 1.0% | 4.3% | 2.1% |

The two aren't the same thing. Bad loans are what stands in the books on one day, all borrowers together, and ours is what fails in a year. But up to six times as much isn't explained by that. What we think is missing: every place of a kind owes the same here for each dollar that it sells, and large companies probably owe most of it and close far less often. The [next part](#small-and-large-companies) takes the two apart. Until it is in a run nothing here goes into the bank's books, and no number is set so that the two agree.

**Proofs**, LU1 to LU8, LU14 and LU15 for [drawn kinds](../../src/engine/proofs/leftUnpaid.test.ts), LU9 to LU13 for [whole runs](../../src/engine/proofs/leftUnpaidHere.test.ts):

- What was owed is what the things bring and what staff, lenders and the landlord lose (LU1). Whoever comes later gets nothing while somebody before them loses (LU2).
- Without a shock every month leaves as much unpaid as the first (LU3), also in a whole run (LU9). With fewer customers more places close because their money is gone (LU5), and where machines take work lenders lose more (LU10). LU5 asked before that lenders always lose more with fewer customers, and was reworded after a run had failed it. In 3 of 40 drawn kinds they lose less in two years with 10% fewer customers: nobody opens for customers who are gone, and who hasn't opened can't fail. Whether the loans of places that stood at the start always fail more isn't checked.
- Only staff of a place that was open to the end are owed anything there (LU4), and nothing where the law gives nothing (LU6).
- All kinds together owe what companies owe (LU7), and child care apart owes with the rest what the whole kind owes (LU11).
- Months by law go through what the law gives after 1, 5 and 10 years (LU8). How long people stay counts only where that differs (LU13).
- A sum whose fact is missing isn't told, and nothing else changes (LU12).
- Who pays all debts over good and bad years fails no loan in a bad one (LU14). At rest no more loans fail than places open or change their luck (LU15).

### Small and large companies

**A function with proofs, not in a run yet** ([debtsBySize.ts](../../src/engine/model/debtsBySize.ts)). Small companies close often and owe little. Large ones hardly ever close and owe most ([what was found](../research/company_sizes.md)). So each kind of business is taken as two: both sell to the same customers and go through the same rule, each with its own debts for a dollar sold and its own closings.

**A company that closes and a place that closes are two facts.** A chain shuts a shop and lives on. So this says only whose debts fail. Which doors shut, and whose jobs go with them, stays as it is. How often places of large companies shut is asked for.

With $\sigma$ the part of sales that small companies make, $\beta$ the part of the debts that they owe and $d$ what the kind pays in interest for each dollar sold:

$$
d_{\text{small}} = \frac{\beta}{\sigma}\,d, \qquad d_{\text{large}} = \frac{1-\beta}{1-\sigma}\,d, \qquad \sigma = \frac{c - c_{\text{large}}}{c_{\text{small}} - c_{\text{large}}}
$$

$c$ is the part of staff that works in a company that closes in a year, for all, small and large ones. That is accounting: all staff in closing companies is that of the small and that of the large ones.

| | What we take | Why, and how sure |
| --- | --- | --- |
| $\sigma$ | 0.48, from the United States, for every country and kind | the only country that tells the three apart. Staff stands in for sales. By kind and country it is known now, see below |
| $\beta$, one end | small companies owe their part of the bank loans, and large ones all the rest | bonds are mostly of large ones |
| $\beta$, other end | they owe the same part of all debts | nobody has counted the rest by size |
| closings of large ones | 0.2% a year, and 0.6% | American staff and American companies, 500 people or more. A guess elsewhere |
| why large ones close | for money as often as the kind, and always | nobody has asked them |
| cash for bad times | as many months of all costs in both sizes, interest among them | the fact is one for all companies of a country |

**These ends were written down before any country was worked out.** What companies can't pay in a normal year, in % of what they owe, the least and the most of the eight ways to put them together:

| | One size, as before | Two sizes | Bad loans of banks |
| --- | --- | --- | --- |
| United States | 4.6 | 1.8 to 3.4 | 1.0 |
| Germany | 3.2 | 1.3 to 3.3 | 1.9 |
| France | 4.9 | 1.7 to 3.0 | 2.1 |
| United Kingdom | 5.3 | 1.9 to 3.2 | 0.9 |
| Japan | 4.5 | 1.5 to 4.3 | 1.2 |
| Italy | 3.8 | 1.3 to 2.4 | 2.5 |
| Spain | 4.3 | 1.4 to 2.5 | 2.6 |
| Poland | 6.2 | 1.4 to 4.7 | 1.6 |
| Turkey | 6.0 | 1.5 to 2.6 | 1.7 |
| Brazil | 5.4 | 1.2 to 3.0 | 3.9 |
| Mexico | 4.2 | 1.2 to 2.4 | 2.2 |
| Indonesia | 3.7 | 0.9 to 1.6 | 1.9 |
| South Korea | 4.6 | 2.4 to 5.2 | 0.3 |

- **Size carries much of the gap, not all of it.** Bad loans lie inside the band in five of thirteen countries, below it in four and above it in four. They aren't the same thing: they stand in the books on one day and hold the loans of people too.
- **It isn't closings any more, it is debts that are too large.** In the United States debts in closed places fall from 2.9% to between 0.2 and 1.0%. Most of what is left are large companies that go on with a new owner, because they owe more for each dollar sold.
- **Who owes the bonds matters most.** In Germany, Japan, Poland and South Korea small companies owe most of the bank loans. If they owed as much of everything else, two sizes would change little there, or make it worse.
- **India and Ethiopia have no number** for what small companies owe, and none is filled in. Nor does the engine take the American closings for others by itself: they have to stand in the records first, marked as an estimate.

**Proofs**, DS1 to DS8 in [debtsBySize.test.ts](../../src/engine/proofs/debtsBySize.test.ts):

- What the two sell, owe, pay their staff and pay in interest is that of the kind (DS1). Where both close as often and owe as much for each dollar, the same debts fail as without sizes, also in a slump (DS2). Accounting and identity.
- The less often large companies close, the less is owed by places that close (DS3). The more they owe, the more of them get a new owner (DS4). Theory.
- Who owes nothing fails nothing (DS5). The part of staff in small companies gives back how much staff works in closing ones (DS6). A kind of one size alone is one kind (DS7). Both hold cash for as many months of all that they pay (DS8). Accounting.

### Two sizes from the facts of a country

**Told by a run, and read by nothing yet** ([companySizes.ts](../../src/engine/model/companySizes.ts)). How much of the sales large companies make is known by kind of business in 35 European countries, and how much of the staff they have in the United States. What small companies owe is known only for a whole country. So it has to be shared out.

**The rule.** Small companies owe $k$ times as much for a dollar sold as large ones, the same in every kind of business. With $\sigma_s$ the part of the sales of kind $s$ that small ones make and $D_s$ all that the kind owes:

$$
\beta_s = \frac{k\,\sigma_s}{k\,\sigma_s + 1 - \sigma_s}, \qquad \sum_s \beta_s D_s = \beta \sum_s D_s
$$

The second equation finds $k$. That $k$ is the same everywhere is our assumption, and it is a strong one.

**Landlords stay of one size.** A company that lets a hundred flats needs two people and owes very much, so counting staff says nothing about its debts. Whose those debts are is open, so there are two ends: small companies owe the same part of them as of all others, or nothing.

**Nobody owes more than they can pay for.** Who has to pay more interest in a normal year than is left after all costs can't go on, and no lender gives that much. That sets a lowest and a highest $k$ for each kind. Where one of the ends lies beyond, the end is cut to what can be. Where nothing between the two ends can be, the country stays of one size. Where an industry has only small companies they owe all its debts even at the lowest ratio. The same holds for large companies at the other end. In Estonia, with landlords treated like all others, the industries with only small companies already exceed the 18.29% share of loans. No split then satisfies the totals. In Italy the interest limit for hotels rules out a split. The facts of Italy don't contradict each other: they contradict our assumption that $k$ is the same in every kind.

**No bad loans were looked at for any of this.** The first try had no limit and split landlords too. In Italy, Norway and Portugal 65 to 94% of all debts of companies then went unpaid in a normal year, at the end where large ones owe the bonds. That can't be, and it led to the two rules above.

What companies can't pay in a normal year, in % of what they owe:

| | One size | Two sizes, landlords' debts as all others | Two sizes, landlords' debts at large companies | Of the four ends for bonds and landlords, cut |
| --- | --- | --- | --- | --- |
| United States | 4.6 | 3.2 to 3.6 | 3.3 to 3.9 | 0 |
| Germany | 3.2 | 2.2 to 3.8 | 2.6 to 3.8 | 2 |
| France | 4.9 | 3.7 to 4.1 | 3.8 to 4.2 | 2 |
| Spain | 4.3 | 3.1 to 3.6 | 3.4 to 4.5 | 1 |
| Poland | 6.2 | 4.5 to 5.5 | 4.7 to 7.2 | 2 |
| Netherlands | 4.4 | 3.0 to 3.4 | 3.0 to 3.8 | 2 |
| Sweden | 5.2 | 3.5 to 4.1 | 3.7 to 4.6 | 0 |
| Norway | 6.9 | can’t be | 6.5 to 6.9 | 2 |

- **Size carries less than the first table above says.** There one part of sales stood for every kind, and landlords were split. In the United States 4.6 becomes 3.2 to 3.9, not 1.8 to 3.4.
- **It can go up.** In Poland and Spain more fails than with one size at some ends, because one of the two then owes much for each dollar sold.
- **25 countries have two sizes**, Greece and Norway only where large companies owe what landlords owe. Italy can't, and Estonia lacks the interest that each kind pays. All others lack what large companies sell or what small ones owe, and are named. Brazil and India are among them.
- **"Large" is three things:** 250 people or more in Europe, 500 in the United States, and for loans what each country calls it. In Italy that is probably why nothing fits, but we couldn't read the definitions.

**In a run** it is behind a switch of its own, `debtsBySize`, and only told: `unpaid.bySize` in what the run says of its places. Each size of a kind goes through the same months with the same customers, and only what lenders aren't paid is read from the two. Which doors shut, whose jobs go, what staff and landlords aren't paid stays with the kind as a whole.

**Proofs**, SH1 to SH8 in [companySizes.test.ts](../../src/engine/proofs/companySizes.test.ts), for all countries and all sixteen ends:

- The debts of small companies add up to their part in the country, and those of both sizes to all (SH1). Accounting.
- Where small companies owe the part that they sell, both owe as much for a dollar (SH2). The ratio gives back the one that the debts were made with (SH3). Identity.
- No size owes more interest than it has left (SH4). At the limit a hair more debt changes the ratio by a hair, so no country jumps (SH5). Theory.
- Every country has two sizes, or names what is missing or can't be (SH6), also when a fact is taken away (SH7). The closing rule refuses no size (SH8).

In whole runs, SH9 to SH13 in [debtsBySizeHere.test.ts](../../src/engine/proofs/debtsBySizeHere.test.ts):

- Everything but what lenders aren't paid is the same to the last bit (SH9). Without a shock every month leaves as much unpaid as a normal one (SH10).
- What large companies leave unpaid is a part of all, and after a shock more is unpaid (SH11). A country that lacks a fact is told as before and names it (SH12).
- Child care counted apart leaves together with the rest what the whole kind does (SH13).

## What I expect

No run of this exists in the engine. Past crises then test it, and nothing is chosen by them.

- A shallow slump costs fewer jobs in its first months than one for one, a deep one nearly one for one.
- Jobs come back later than sales.
- The four crises in which we lose too few jobs lose more. If they don't, this isn't the missing piece.

## What we leave out

- **Waiting.** Who can't come back for free holds on longer. We close places too early.
- **Unlike purses.** Some places have money for a week, others for a year. Here all of a kind have as much. So the first months close too few places and later ones too many.
- **Empty streets.** Where shops close, neighbours can lose customers too. Here they always gain.
- **Uneven shocks.** One that hits some towns hard shuts more places than an even one.

## Facts it needs

On main or on the way: rent and goods bought by kind, pay by kind, how long leases run by kind (Canada, lent to the others). Places closing and opening in a normal year, why they close ($a$, from `closings_for_money`) and how long their money lasts ($R$, from `cash_months`) are there by kind, from the United States, so for others they are estimates. The smallest staff $\varphi$ is our assumption: 0.4 of the staff, from 0.15 to 0.65 ([what was read](../research/keeping_open.md)). As tests: how many new ones are left after one and five years, and how many loans go bad. A number that no source gives is our assumption, with a range and marked: $\delta$ is 0.2, from 0.1 to 0.3. How far two years hang together, 0.5, is known from Japan only and is used for all.

## Read from the facts of a country

[closingOf.ts](../../src/engine/model/closingOf.ts) makes a place of each kind of business out of a country's accounts. A place belongs to a business **with employees**. Who works alone follows [another rule](equations.md#work-and-pay), so they are taken out on both sides: what they earn is no staff cost of a place, and what they sell is no sale of one. The accounts don't say how many of the machines and buildings are theirs. We take as many for each dollar of pay as places have (judgement). The other end, none at all, moves what a place costs by so little that no number of the two tables below changed by more than 0.1 points. A whole run can't be followed to that end yet: what goes unmade with a job would then have to follow what places sell and not what they pay. The state's offices and banks are left out: a budget closes the first, and a bank closes when its own money is gone.

Tried on 31 December 2026 in 180 countries, with the closings, reasons, reserves, rent and interest of others lent where a country has none:

- **4,571 of 4,594 pairs of country and kind are accepted.** In 84 more a fact is missing.
- **23 are refused by their accounts**: what a place costs in goods and staff alone takes all that it sells, or so much that even with the luckiest spread more would close than do. Most are in the Bahamas, Brunei, Lesotho and Mozambique.
- **A test it wasn't made for:** what a new place costs follows from the rule alone. In the middle that is twice the capital that a kind has by its accounts, from 0.5 in education to 5.6 in insurance. About two is what accounting expects: the accounts count capital after wear, which for things of all ages is about half of what they cost new, and a new place buys everything new. A stricter test compares with capital before wear, where a country publishes it.
- **By country it is still thin.** Goods, staff and what owners ask come from each country. The rest is mostly borrowed from the United States and Canada, and no poor country is among those who count closings.
- **CF1**: the staff of all places is paid what the accounts say. **CF2**: no kind with all facts is refused, but where its accounts leave places nothing. **CF3**: a missing fact is named, and the rule isn't used there. In [closingOf.test.ts](../../src/engine/proofs/closingOf.test.ts).

## In a run

Behind the switch, [openDoors.ts](../../src/engine/model/openDoors.ts). Which customers go to places and which to people who work alone says [customersOfPlaces.ts](../../src/engine/model/customersOfPlaces.ts). For every country, since a kind of business without a number of its own borrows the one of [the world's row](../research/closing_everywhere.md), marked as an estimate. The state and banks have rules of their own, and 23 of 4,594 kinds in 180 countries have accounts that leave a place nothing, none of them in the ten countries below. They follow today's rule, and the run names them. People in the story's new jobs work in normal places, some of them at the door, so new places for the customers whom they serve need nobody else there. The equation and the proofs OD1 to OD17 are [here](equations.md#places-that-shut-close-and-open).

**When people who work alone give up or begin** (1327, 1328), customers move between them and the places. Of what the kind sold at the start, places sold $p$ and those who worked alone $a = 1 - p$. Of the last, the part $q$ has given up since. The shock left $\ell$ of the kind. Asked for is $s$ now, and people who began since sell $n$ of it to customers of the places. Then all places together sell, against the start,

$$c = \frac{1}{p}\,\max\Big(0,\ s - n - a\,(1-q)\,\min\big(1, \tfrac{s}{\ell - a\,q}\big)\Big)$$

- **WG1. All together sell what is asked for.** Accounting. **WG2. Where nobody gave up or began, it is the rule as it was**, to the last bit. **WG3. While customers are short, those of who gave up go to everybody in step with what each sells.** Judgement, the same as in [what people earn who work alone](equations.md#what-people-earn-who-work-alone).
- **WG4. The more give up, the more customers places get, and the more begin, the fewer. WG5. No place is lost because somebody who worked alone gave up.** Consequences.
- **WG6. Where nobody counts places** and jobs follow what the whole kind sells, the same people move the same customers: each place gets $\big(c - c_{q=n=0}\big)/h$ on top of $s/\ell$, with $h$ the part of the places that the shock left. Accounting.

500 drawn kinds, in [customersOfPlaces.test.ts](../../src/engine/proofs/customersOfPlaces.test.ts). Closing, hiring, today's rule for jobs and [what who works alone earns](../../src/engine/model/ownIncome.ts) all ask this one function. In whole runs, with places and hiring on, in [ownMovesWithPlaces.test.ts](../../src/engine/proofs/ownMovesWithPlaces.test.ts):

- **MP1. Without a shock nobody leaves**, to the last bit, **and nobody begins**, but for rounding. Identity. **MP2. Every dollar has a payer and a receiver.** Accounting.
- **MP3. Every month places, who works alone and newcomers sell together what is asked for**, in every kind whose places are counted, and hiring counts the same customers as closing. Accounting.
- **MP4. Where newcomers share everybody's customers, places close and have fewer people** in the first years. Theory.

What came is on the page of [own work](own-business.md#with-places-that-close-and-companies-that-hire).

**In the United States** the state buys 1% of GDP less for good. Jobs in %, after so many years. In all rows nobody lays off who works for themselves, and no other new rule is on:

| | 1 | 2 | 5 | 10 |
| --- | --- | --- | --- | --- |
| Today's rule | −0.29 | −0.30 | −0.12 | −0.10 |
| Closing | −0.69 | −0.79 | −0.06 | −0.08 |
| Closing, smallest staff 0.15 of all | −0.78 | −0.89 | −0.07 | −0.08 |
| Closing, smallest staff 0.65 of all | −0.65 | −0.71 | −0.06 | −0.07 |
| Today's rule, the rate of the bank held | −0.30 | −0.38 | −0.45 | −0.34 |
| Closing, the rate held | −0.73 | −1.12 | −1.20 | −0.80 |

- **About twice as many jobs go in the first two years.** What was [expected before](#what-i-expect) holds in part: jobs come back later than sales. But a shallow slump doesn't cost few jobs at first.
- **That jobs are back after five years is the bank's doing.** A deeper hole makes it cut more, and its help comes late. With the rate held they stay away.
- **The smallest staff, which we assume, matters little.** It moves the first two years by a tenth, and the end by nothing much.

**In ten countries**, the same cut, and machines that take over 4% of the work in each of five years. Jobs in % without closing and with it, after two years and after ten:

| | Cut, 2 years | Cut, 10 years | Machines, 2 years | Machines, 10 years |
| --- | --- | --- | --- | --- |
| United States | −0.30, −0.79 | −0.10, −0.08 | −7.6, −9.1 | −14.8, −17.4 |
| Germany | −0.40, −0.99 | −0.25, −0.37 | −7.3, −8.2 | −14.8, −14.0 |
| Spain | −0.42, −1.05 | −0.33, −0.51 | −7.1, −7.9 | −15.0, −14.2 |
| Poland | −0.21, −0.44 | −0.11, −0.06 | −6.0, −6.4 | −12.5, −12.8 |
| Turkey | −0.37, −0.86 | −0.13, −0.23 | −5.4, −6.1 | −6.5, −6.6 |
| Brazil | −0.27, −0.75 | −0.09, −0.04 | −5.3, −6.4 | −6.4, −6.6 |
| Mexico | −0.07, −0.18 | −0.02, −0.05 | −2.7, −3.0 | −0.4, −0.7 |
| Indonesia | −0.28, −0.78 | −0.08, −0.07 | −3.4, −4.2 | −3.2, −3.3 |
| India | −0.06, −0.15 | −0.01, −0.02 | −1.3, −1.5 | −0.2, −0.4 |
| Ethiopia | −0.03, −0.08 | 0.00, −0.01 | −0.4, −0.5 | −0.1, −0.1 |

Measured again on 2026-12-31. That newcomers count only customers who are there moved no number of the table by more than 0.1 points. Under machines more moved, up to 3.6 points after ten years, and that came before with other changes to the engine and its facts, which we haven't taken apart.

**Where the shock takes places with what they made, as a flood does,** they are out of the count at once. Their customers look for others. Who works alone doesn't work longer for them, so they go to the places that are left, which let nobody go, and new ones open. What those make up to the loss is normal again and no boom, so the bank doesn't fight it. 5% of all places lost in each of two years, jobs and GDP in % without closing and with it, the rate of the bank held at the start, so that nothing here is its doing:

| | Jobs, 3 years | Jobs, 10 years | GDP, 3 years | GDP, 10 years |
| --- | --- | --- | --- | --- |
| United States | −10.4, −5.2 | −7.7, −0.5 | −10.7, −7.3 | −9.4, −1.1 |
| Germany | −9.6, −3.8 | −8.2, −0.8 | −9.7, −5.1 | −9.3, −1.1 |
| Spain | −9.5, −3.9 | −8.3, −0.6 | −9.1, −4.7 | −8.6, −0.7 |
| Poland | −7.7, −2.8 | −6.3, −0.6 | −9.1, −4.2 | −8.8, −1.0 |
| Turkey | −6.5, −2.8 | −3.1, −0.3 | −8.3, −4.4 | −7.6, −1.0 |
| Brazil | −6.6, −4.1 | −3.3, −0.5 | −8.4, −6.1 | −6.9, −1.1 |
| Mexico | −2.1, −1.0 | −0.2, −0.2 | −8.5, −5.5 | −7.7, −0.8 |
| Indonesia | −4.2, −3.3 | −1.5, −0.6 | −9.2, −7.8 | −6.6, −2.6 |
| India | −1.1, −0.8 | −0.1, −0.1 | −6.5, −5.1 | −5.2, −1.9 |
| Ethiopia | −0.2, −0.1 | 0.0, 0.0 | −4.9, −2.9 | −4.4, −1.2 |

Jobs come back in all ten. In the United States and Germany less than a quarter of the worst gap is left after 20 years, in jobs and in GDP, whatever other new rules are on (OD11). In Brazil, India, Indonesia and Ethiopia 32 to 38% of the gap in GDP stays, and more where the bank answers it, since goods stay short there and it raises its rate. One cause is known: the run counts those who are hired alike in all kinds that need their occupation, and not where they were hired (task 1404).

**Too few places run out of money.** The rule means interest and repayment by debts. The fact we have, `company_cost_interest`, is interest alone.
