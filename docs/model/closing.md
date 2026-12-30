# How a business shuts, closes and opens

**A design, not built yet** (task 1156, one set with [new workplaces](workplaces.md), 1044, and with companies that fail, 874). It rests on [what was read](../research/closing.md). All runs here are [a trial apart from the engine](../../scripts/docs/closing_trial.mjs), for one kind of business with **invented numbers**. They show the shape, not a country.

## In plain words

A child care centre has rent to pay and can't run a group without a carer. If a tenth of the children stay away, it doesn't become a tenth smaller. It goes on, or it shuts and everybody in it loses their job. Today's engine makes every business a little smaller. Here we count **places**: some stay whole, some shut.

## What a place earns

A dollar of normal sales pays four things. All but one come from the accounts of that kind of business in that country:

- $v$, what follows customers: goods bought, and the part $1-\varphi$ of the staff
- $s$, what ends when the doors shut: the smallest staff, the part $\varphi$, and upkeep
- $r$, rent, which runs until the lease ends
- the rest, for lenders, tax and owners

Places differ by $z$, how well each does. Those that are open share the customers $S$:

$$
q = \frac{S}{\sum_{\text{open}} n(z)\,e^{z}}, \qquad b(z) = (1-v)\,q\,e^{z} - s - r
$$

The sum is over what each can sell, not over the number of places. Otherwise the sales of all places wouldn't add up to $S$.

## The rule

**1. Shut the doors.** Where $(1-v)\,q\,e^{z} < s$, opening costs more than it brings. The place shuts and all its staff go. Its rent runs on. If customers come back before the lease ends or the money is gone, it opens again. So a short stop isn't the same as the end.

**The least able shut first, and their customers go to the next.** The line is where the last one still open just pays its staff *after* that. There is one such line, since every place that shuts makes the next one better off. If all looked at the sales of the same morning, 30% fewer customers would shut half of the places at once (48%), and half as many customers all of them. In order it is 11% and 35%. By shutting, what open places can sell never falls by more than customers did.

**2. Close for good**, by whichever comes first:

- **The lease ends** and $b < 0$ at the sales that are *expected* ([what lasts](equations.md#what-lasts-in-an-income), the path that builders read too). Of leases of $T$ years, $1/(12\,T)$ end in a month.
- **The money is gone.** Who loses $-b$ a year, or the rent while shut, and has reserves $R$, closes at the rate $-b/(12\,R)$ a month.
- **For reasons of their own**, such as an owner who retires: the part $a$ a year, the same in good and bad times. It stays out of the spread.

**3. Open.** New places come as in [rule 1](workplaces.md#rule-1-a-place-is-built-when-it-is-needed-and-pays), at its pace, until a new one expects just what it costs to set up. At the start as many open as close, which sets that cost. When pay, rent or interest rise more than prices, fewer places can live from the same customers. This replaces the line $p \ge c$ there, which knows only an average place.

**4. Luck changes.** Each year a part $\delta$ of the places draws a new $z$.

**5. Jobs.** $J = \varphi\, n_{\text{open}} + (1-\varphi)\,S$, less the work that machines took over. The four fitted lines `jobs_per_output_*` go. How soon the second part is let go stays with 967.

**6. Debts read the same money.** One company has one $z$, so there is one spread, not one for closing and one for debts.

| It earns | What happens | Who loses |
| --- | --- | --- |
| more than its debts ask | it goes on | nobody |
| less than its debts ask, but $b \ge 0$ | when its money is gone it can't pay. A new owner runs it, and the staff stay | the owner, and the lender a part |
| $b < 0$ | rule 2 | the owner, the lender, the landlord until somebody else rents, the staff their notice and what the law gives them, if money is left |

So bad loans are a result. In 874 the spread is set so that today's bad loans come out. That number becomes a test.

## No spread is guessed

The width $\sigma$ of $z$ is the one at which as many places close for money in a normal year as really do. Then three things that nobody put in can be held against facts: how many places lose money in a normal year, what a new place costs to set up, and how many loans go bad.

**It hangs on $a$.** If all normal closures were about money, $\sigma$ would be 0.17. If half of them have other reasons, it is 0.12, and 10% fewer customers shut 0.4% of the places in the first month and not 1.5%. After a year the two are close, 5.3 and 5.9%. Until research has a source, half is our assumption, from none to three quarters, and marked.

## What the trial shows

Places open, % against the start. With $v$ 0.20, $s$ 0.55, $r$ 0.15, leases of 5 years, reserves of 15% of a year's fixed costs, 8% closing a year and half of them for other reasons, $\delta$ 0.2, news taken for lasting over 37 months. In a normal year 8% of the places then lose money.

| Customers | 1 month | 6 months | 1 year | 2 years | 5 years | In the end |
| --- | --- | --- | --- | --- | --- | --- |
| No change | 0 | 0 | 0 | 0 | 0 | 0 |
| −1% | 0 | −0.2 | −0.3 | −0.5 | −0.8 | −1 |
| −10% | −0.4 | −4 | −5 | −7 | −9 | −10 |
| −30% | −11 | −19 | −22 | −23 | −27 | −30 |
| −50% | −35 | −38 | −40 | −42 | −46 | −50 |
| −30% for six months | −11 | −19 | −12 | −5 | −1 | 0 |

- **Each place goes in one step, and at first a country isn't in proportion either.** Five times the fall shuts some 80 times as many places in the first month.
- **It comes back slowly.** Half a year after the customers are back, two thirds of the shut places are still missing: their leases or their money ended.
- **$\delta$ matters little.** From 0.1 to 0.3 the first two years move by less than a point.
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

## Proofs it must pass

1. Without a shock as many open as close, in every kind and country, to the last digit.
2. The sales of all open places add up to $S$.
3. By shutting, what open places can sell never falls by more than customers did, in any month. Only leases and money that end can take more.
4. $S$ held for good: the number of open places goes to $S$ and rests there.
5. A small shock twice as large does twice as much.
6. A country twice as large has twice the places, each as large as before.
7. Shut for a month and the customers back: the same places open again, less those whose lease or money ended.
8. Pay, rent and debts of a place that closes each have somebody who loses them, to the dollar.
9. All costs and all prices twice as high: nothing changes.

## What I expect

No run of this exists in the engine. Past crises then test it, and nothing is chosen by them.

- A shallow slump costs fewer jobs in its first months than one for one, a deep one nearly one for one.
- Jobs come back later than sales.
- The four crises in which we lose too few jobs lose more. If they don't, this isn't the missing piece.

## What we leave out

- **Waiting.** Who can't come back for free holds on longer. We close places too early.
- **Empty streets.** Where shops close, neighbours can lose customers too. Here they always gain.
- **Uneven shocks.** One that hits some towns hard shuts more places than an even one.

## Facts it needs

On main or on the way: rent and goods bought by kind, pay by kind, leases in 38 countries. Asked of research (1151): the smallest staff $\varphi$, reserves in months of costs, places closing and opening in a normal year. New here: **why places close** ($a$), and as tests how many lose money in a normal year and how many new ones are left after one and five years. A number that no source gives is our assumption, with a range and marked: $\delta$ is 0.2, from 0.1 to 0.3.
