# The whole world at once

## In plain words

When you choose the world, every country that can be simulated runs at the same time, month by month. Each goes through its own month as in a run alone. In addition, when a country buys less from abroad, the countries that sell to it sell less, a month later. And when its companies make more or less profit, so do their owners in other countries. So a shock in one country reaches its trading partners, and from them their partners.

Choosing a single country can also run inside the world: then only that country is shocked, and the others feel it only through trade.

## How it is done

**Who is shocked.** With the world chosen, every country gets the same curves. With one country chosen in a world run, the others get no shock and only the same benefits dial.

**What a country buys less.** Part of every change in what is asked for at home is bought abroad. The model takes that part as the share of imports in all that is bought:

$$
k_c = \frac{Y_c}{Y_c + M_c}, \qquad m_c = -\frac{\Delta D_c\,(1 - k_c)}{M_c}
$$

- $k_c$: part of what country $c$ buys that is made at home (`kept`). $Y_c$: its GDP. $M_c$: its imports at the start.
- $\Delta D_c$: the change in what it wants: household spending, investment, and lost exports, because what is sold abroad contains imported parts too.
- $m_c$: share of its imports it no longer buys (`importsLost`).

**Who loses the sale.** A table $T_{s,b}$ says how much seller $s$ sells to buyer $b$. The 15 largest buyers of each country's goods are known (`exports_to`, a share of the seller's GDP). If they add up to more than its exports, because goods pass through, they are scaled down to its exports. The rest of its exports, services and smaller partners, about half in a typical country, is spread over the others in proportion to what each imports beyond the part that is already known. That spreading is our assumption. Then each buyer's loss is shared out by who sells to it:

$$
x_s = \frac{1}{X_s}\sum_b T_{s,b}\;\frac{m_b\,M_b}{\sum_{s'} T_{s',b}}
$$

- $x_s$: share of its exports that seller $s$ can no longer sell (`exportsLost`). $X_s$: its exports at the start.

Sellers and buyers never report quite the same trade, so a buyer's loss is divided by what the table says it buys, not by its own count of imports. That way every dollar not bought is a dollar not sold by someone.

**A month later.** What countries buy less in month $m$ is missing from the sales of the others in month $m+1$. In that month each seller's exports fall by $x_s$, and that falls on its kinds of business by how much they sell abroad (see [Spending and the loop to jobs](spending.md)). Because of the lag the order of the countries doesn't matter: all of them finish month $m$ before any trade passes on.

**Profits of owners abroad.** A part of the profits in country $c$ belongs to owners abroad, and a part of that is paid out to them. What they get more or less than at the start arrives in the other countries a month later:

$$
S_c = f_c\,q\,P_c, \qquad A_j = w_j \sum_{c \ne j} \frac{S_c}{\sum_{i \ne c} w_i}, \qquad w_j = Y_j\,r_j\,(1 - f_j)
$$

- $f_c$: `profit_owned_abroad`. $q$: `profit_abroad_payout_share`. $P_c$: the change in profits after tax that owners have got so far (see [Spending and the loop to jobs](spending.md)). The rest of what belongs to them stays in the companies and does nothing, as other profits that are kept.
- $w_j$: who gets it, by GDP $Y_j$ times `profit_received_abroad` $r_j$, the profits that owners there get from abroad today, as a share of GDP: 3.4% in the United States, 0.25% in India. $1 - f_j$ leaves out what would only pass through, as in a financial centre.
- What arrives goes to owners, who spend a part of it, and never into the profits of companies there. Every dollar that leaves arrives once, a month later, also when profits fall and less is sent. Only what leaves in the last month is still on its way at the end. In a run of one country alone nothing comes back, because the others aren't run. In the sum of the world, owners abroad are owners like all others, so what leaves and what arrives is counted with them and has no line of its own.
- In an ordinary run profits go to all who receive any, in the same proportions, even where one neighbour owns most of the companies.

**Trying one step through a holding company.** A linked world can already separate direct investment from portfolio shares. To try the [ownership estimate](../research/last_owners.md), call `estimateOwners` on all the country files, including places without a simulation. Pass the same `estimates` map as `payments.oneStep` to every country using `profits: 'by owner and shares'`. The trial leaves portfolio payments, interest and every recorded distribution unchanged. It supplies direct owners only for the 66 additional hosts with at least seven named investors. Another 74 have too few, and places with no positive inward position are listed separately.

The [calculation](../../src/engine/lastOwners.ts) collects positive named positions by host. When an investor is one of 20 intermediaries, its part goes to its own investors once. Shares returning to the host go into the unassigned part. Unassigned money and the part outside a smaller world are shown separately before redistribution. The payer receives none of its own payment. The route labels these shares as estimates, with dates and ranges for each owner. The 30.2 percentage point allowance comes from [37 comparisons](../../src/engine/proofs/lastOwners.test.ts). It describes past errors. It cannot give a probability for a new country.

**Central banks.** Each country runs its own money, as in a run alone. A country of the euro moves the euro rate only by its part of the GDP of the euro area. A country whose money is tied to the dollar or the euro keeps its rate, also when the US rate moves in the same world run.

**Adding up.** People, flows between places and money in dollars are added over all countries. The world's unemployment is that of all its people: everyone looking for work in any country, out of all who work or look. Other rates are averaged: by workforce for those about people, such as the share of the five fifths, by GDP for those about money, such as public debt in points of GDP. Pay in a group is averaged over the people who work in it. A country opened from a world run is run again alone with the exports it lost and the profits its owners got in the world, and gives the same numbers, which a test checks.

**Why this way.** Trade is the largest channel by which a slump abroad reaches a country, and the one the data covers for all countries. A lag of one month is the simplest rule that keeps the result independent of the order and lets each country keep its own month.

- **What a country buys less:** part of every drop in spending and investment falls on imports, and so does part of every lost export, because what is sold abroad contains imported parts.
- **Who loses the sale:** the 15 largest buyers of each country's goods are known (`exports_to`). Everything else, services and smaller partners, is about half of exports in a typical country. We spread it over what the others import beyond the known part. That is an assumption.
- **It adds up.** Every dollar not bought is a dollar not sold by someone. The order of the countries doesn't matter.
<!-- example:world -->
- **What it looks like.** If all groups in the United States lose 3% of their jobs a year for ten years and nobody else does, GDP after ten years is 13.4% lower there, 4.1% in Saint Lucia, 3.9% in Maldives, 3.7% in Vietnam, 3.5% in Cambodia, and 0.7% in Germany. If only Germany does, Macao is hit most (1.3%), then Maldives (1.0%). No new jobs, pay unchanged, output kept in full, 2027 to 2036. We haven't compared these sizes with a study yet. If every country loses as many, the hardest hit are Belarus (26.8%), Taiwan (26.2%), Republic of Korea (24.8%), leaving out the countries whose figures can't be ranked (`HARD_TO_RANK` in `src/contract/ranking.ts`). Our own rule for investment shapes this order, so don't read it as a finding.
<!-- /example -->
- **Countries with doubtful figures** (measured on 2026-12-29): Turkmenistan would come first in that run (34% lower) and fifth when only the United States is hit, but only with the UN's figures (exports 74% of GDP, investment 50%). With the World Bank's (14% and 17%, and household spending set by us to 60%) it falls to 23rd and 149th place. Guyana's figures are of 2005, before its oil. So lists of the hardest hit should leave both out (`HARD_TO_RANK` in `src/contract/ranking.ts`).
- **Why one country is hit harder than another.** `Simulator.contrast` runs each country again with one group of facts of the other: kinds of work, benefits, informal work, finding work, debts and savings, taxes and what the state owes, exports, investment, spending, pay and profits, kinds of business, and money (who sets the rate, the rate at the start, inflation and what people expect of it). Every fact that a run reads is in one of them, except the size of a country and what the shock does to people's lives (`FACTS` and `OF_NO_GROUP` in `src/engine/contrast.ts`; a test reads along with real runs). With all groups of the other at once, and its law on home loans, a country does as the other does: in 95 pairs of countries GDP and jobs ended at most 0.01 points apart. Each sentence about a fact is tested too: with that fact alone swapped, the model has to do what the sentence says. The mean of what that changes in both directions is the part of the gap that the group explains. Imports take what is left, but never less than the smaller imports of the two. Facts work together, so the parts don't add up exactly: in 93% of the 152 gaps of half a point or more that we tried with random pairs they come within a third. Where they miss it by more than half, the app gives no reason. These are reasons inside our model, not findings about the countries.
- **What each country's money is worth** moves against all others, and with it what its goods cost abroad ([What a country's money is worth](exchange-rates.md)).
- **Left out:** prices on world markets, money sent home by migrants, and companies that move production.
- Where a publisher gives 0 for something no country lacks (household spending in Venezuela), we treat it as missing.

## In the code

- The world run: [`runWorld`](../../src/engine/world.ts), and who gets which shock: [`scenarioIn`](../../src/engine/world.ts).
- Who sells to whom: [`linkTrade`](../../src/engine/trade.ts).
- Whom the companies belong to: [`linkOwners`](../../src/engine/owners.ts).
- What a country buys less: `importsMoved` in [`beginState`](../../src/engine/model/state.ts), and the lost exports in [`beginOutput`](../../src/engine/model/output.ts).
- What comes next for the world (tourists, holdings of shares and bonds abroad, money sent home): [ARCHITECTURE.md](../ARCHITECTURE.md#4-where-the-new-things-plug-in).
