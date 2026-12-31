# Who gets the money that is paid abroad for machines

*Task 1040. In the engine behind a switch (`machines`), off, never in the app before the kinds of business follow. Who gets it: [makers.ts](../../src/engine/makers.ts). What crosses the border: [links.ts](../../src/engine/links.ts). What the buyer owes: [worth.ts](../../src/engine/model/worth.ts).*

## What is wrong today

When machines take over work, companies pay for them each year, a part of the pay that they replaced. What is made abroad leaves the country (`machine_import_share`). In the books of the country that buys, that is right. But **no other country sells them**. The money is gone.

Added up over all 180 countries, in a story where 4% of all jobs go in each of five years, in % of the world's GDP a year:

| | After 1 year | 3 years | 10 years | 18 years |
| --- | --- | --- | --- | --- |
| today's rules | 0.2 | 0.7 | 2.4 | 2.9 |
| the new rules, where the rate is learned | 0.2 | 0.6 | 2.1 | 2.7 |

So the world as a whole sells less than it buys. All countries can't do that at once.

**A second place misses it.** What a country owes abroad and what its money is worth are worked out from what it sells and buys there ([worth.ts](../../src/engine/model/worth.ts)). The machines aren't among what it buys. So a country that buys all its machines abroad sees its GDP fall and its money stay.

## The rule

With $P_c$ what country $c$ pays abroad for machines in a month and $e_k$ the part of all machines and software sold abroad that country $k$ makes (`machine_export_share`):

$$
G_{k,\,m+1} = \sum_{c \ne k} \frac{e_k}{1 - e_c}\, P_{c,m}
$$

- **Accounting:** every dollar paid arrives once, a month later as all trade does, and never in the country that paid it.
- **From facts:** $e_k$ comes from the tables of Eurostat and the OECD. It adds up to 1. No new number is needed.
- **It is a sale like any other abroad.** People and companies in $k$ make these machines, buy parts for them, pay taxes on what they earn, and what belongs to owners abroad goes there. So it enters where sales abroad enter, and no part of it is given to anybody by a rule of its own.
- **Whoever buys has paid for it**, also in what it owes abroad and in the worth of its money.

## What stays open

- **Who sells machines tomorrow.** We take the sellers of today. If a few companies make all of the new software, their countries get more. Nobody has measured that, so it is an assumption of ours, and the page of a run has to say so.
- **Which kinds of business make them.** As a first step the sale goes to the kinds that sell abroad today. Machines and software come from three kinds only, so a country that sells food would be shown farmers with more work. The kinds have to follow in the same task or the line is named in the app.
- **How many jobs a dollar makes.** A sale of machines makes as many jobs here as any export does. Software and chips make far fewer and leave more profit, much of it for owners elsewhere. So **the countries that make them get too many jobs and too little profit.** Only the kinds of business can mend that.
- **What a cheaper money does to the bill.** Machines from abroad cost more when a country's money falls, and the run leaves that out. So a country that buys them with a falling money looks a little better off than it would be, and the makers get a little less than they should.
- **One country alone.** It buys from a world that isn't run, so nothing of this comes back. In a run among those that buy most, the others count as buyers by the mean of those that are run, as for all trade.
- **Countries without the number**, 93 of 180 in the data that this was counted with. They sell little of it, and what they sell is counted with the others.

## Limits, written before any run

1. Without a shock nothing moves, to the last bit, and with the switch off neither.
2. In every month, what all countries together get is what all paid a month before.
3. What a country owes abroad moves by what it pays for machines and by what it gets for them.
4. A country that makes no machines for others sees no sale of them.
5. In the story above the sum over all countries of what is lent abroad comes closer to zero by just these payments. What is left is interest that states pay abroad, which reaches nobody either, and a gap in the statistics of trade.

**What I expect.** Countries that sell many machines gain most against their size: Ireland, Singapore, Taiwan and Vietnam, then South Korea and China. In Ireland much of it goes on to owners abroad. Countries that buy them and make few still lose, now with a cheaper money, which wins some buyers back. In the world as a whole demand is higher by more than the payments themselves, since makers spend what they earn. India and Mexico make machines too, so what people there own should fall less than now. If a run shows something else, the rule or my reasoning is wrong, and this page will say which.

## What came

**Limits 1 to 5 hold.** Proofs MK1 to MK9 ([makers.test.ts](../../src/engine/proofs/makers.test.ts)), in a world of six countries: what leaves the GDP of who buys is what is told, and what all pay in a month is what the makers get in the next, in every month. A country run again in a kept world stays the same to the last bit (EV6). With the switch off nothing moves. 

**The books of the world say the same.** What all 180 countries lend abroad has to add up to 0 when every dollar arrives. The sum is taken from the accounts of each run, not from the rule that shares the payments out. % of the world's GDP a year, all output kept, people spend the whole of a dollar that lasts:

| | After 1 year | 3 years | 10 years | 18 years |
| --- | --- | --- | --- | --- |
| paid abroad for machines | 0.17 | 0.61 | 2.19 | 2.80 |
| sum of what countries lend abroad, as now | −0.17 | −0.53 | −1.74 | −2.13 |
| the same, makers paid | −0.04 | −0.01 | +0.37 | +0.61 |
| of it interest of states | 0.01 | 0.12 | 0.41 | 0.54 |
| of it goods from abroad instead of those that are missing | −0.04 | −0.14 | −0.12 | −0.07 |
| of it what companies get less or more abroad as moneys move | −0.01 | −0.00 | +0.08 | +0.13 |
| not explained | +0.01 | +0.01 | −0.00 | +0.00 |

So the hole of the machines is closed, and three smaller ones are left that have names. Interest has a task. The goods and the moneys come with prices and with what trade does in the end.

**How much it changes.** GDP of the world against the start, in %, as the engine is and with the makers paid:

| | After 3 years | 10 years | 18 years |
| --- | --- | --- | --- |
| all output kept, people spend the whole of a dollar that lasts | −0.6 → +0.4 | −0.8 → +6.5 | +2.0 → +12.5 |
| all output kept, they pile a part up | −1.2 → −0.2 | −4.6 → −0.3 | −3.7 → +1.2 |
| all output kept, today's rules | −5.5 → −4.0 | −8.3 → −4.3 | −7.8 → −3.6 |
| half of the output kept, they spend the whole of it | −3.9 → −3.7 | −6.0 → −4.2 | −1.5 → +1.4 |
| half of the output kept, they pile a part up | −3.8 → −3.6 | −6.2 → −5.5 | −5.2 → −2.7 |
| half of the output kept, today's rules | −6.0 → −5.4 | −8.8 → −7.6 | −7.8 → −6.6 |

**Why more than the payments.** After ten years a dollar that arrives adds up to 3.3 dollars to the world's GDP. That is the upper end by the way it was made: there people spend all of a lasting dollar. Where they pile a part up it is 2.1, and by today's rules 1.7. With half of the output kept it is 1.7, 0.7 and 1.1. Whoever gets it spends it, somebody else gets that, and companies build for the sales. Where all is spent only taxes and what is owned abroad slow this down, so that end is the largest. **The +12.5% needs both: all of the output kept and everything spent.** Machines then still make what the people did whose jobs are gone. Where half of that is lost, goods run out sooner.

**Can that much be made?** Yes, in every month in all 180 countries, by the people and machines there. The United States has the largest gain, +26.4% after 18 years, and could make 30.8%. In a run of six countries it is 25.2 of 29.7% after 19 years: 13.7 from new jobs and 16.1 from people hired again, who are as many as 13.7% of all jobs. So the machines do the work of 31% of the jobs, and nearly all who had those jobs work again, with 4.7% out of work against 4.3% at the start. **This is the best that the story can bring, not what is to be expected.** What buildings it takes isn't in what can be made, only in what companies want to build.

**Who gets it, and what they do with it.** After ten years, all output kept, people spend the whole of it. In % of the country's own GDP a year. The last four columns are the change by the switch, with all that follows from it in the whole world, and not only the use of this money:

| | Gets | Pays | GDP | Pay | Profits | Household spending |
| --- | --- | --- | --- | --- | --- | --- |
| Ireland | 22.2 | 3.2 | +18.0 | +1.5 | +16.7 | +2.2 |
| Singapore | 16.3 | 3.3 | +16.3 | +2.0 | +14.9 | +3.3 |
| Taiwan | 14.7 | 3.5 | +17.9 | +4.5 | +16.4 | +8.1 |
| Vietnam | 14.4 | 1.9 | +11.6 | +6.1 | +6.5 | +3.7 |
| South Korea | 7.7 | 2.2 | +11.7 | +2.6 | +11.1 | +4.5 |
| Mexico | 4.5 | 3.1 | +8.6 | +2.0 | +6.7 | +3.0 |
| Germany | 3.4 | 2.6 | +8.0 | +2.1 | +5.8 | +2.6 |
| India | 3.4 | 1.5 | +5.5 | +5.5 | +1.4 | +3.0 |
| China | 3.2 | 0.7 | +6.2 | +2.7 | +4.5 | +2.8 |
| Japan | 2.5 | 1.8 | +7.9 | +1.1 | +7.1 | +2.5 |
| United States | 0.4 | 2.1 | +7.7 | +3.2 | +3.9 | +3.0 |

Most of it is profit, and in Ireland and Singapore households spend little of that, since much belongs to owners elsewhere (below). By whose facts: the tables of Eurostat, and of the OECD for those that Eurostat puts together as the rest of the world.

**GDP is not what the people there have.** 69% of the profits made in Ireland belong to owners abroad, 58% in Singapore. In the engine that part goes on to them. After 18 years Ireland sends 10.3% of its GDP more a year than at the start, without the makers paid 1.3%. Another 6% also belongs to owners abroad, but companies keep it, so it goes nowhere yet. Of all that leaves any country the United States gets 34%, by what its owners get from abroad today: 0.9% of its GDP after 18 years, against 0.4% without the makers paid. What is missing is **whose companies they are**: the engine shares out all profits alike and doesn't know that many companies in Ireland are American. So the United States probably gets too little here, and others too much. Passing profits on by who owns what in which country is the first point of [the design on claims](claims.md).

**What I expected, and what came.** Those that sell most against their size gain most, as expected. The United States gets little of the money and still gains nearly 8%. The others buy more from it and its money is cheaper, but how much each of the two does isn't taken apart.

**I was wrong on India and Mexico.** I took the leak for the reason why the shortage grows there with [what people want to own](lasting-shortage.md#what-came). With the makers paid their GDP is higher with that rule too, but the rule itself still lowers it, by 6 to 10% after 18 years:

| GDP, % | People spend the whole of a lasting dollar | What people want to own, profit by surveys / by who owns |
| --- | --- | --- |
| India, as now | −2.1 | −10.8 / −9.6 |
| India, makers paid | +5.0 | −5.4 / −0.5 |
| Mexico, as now | −6.5 | −13.8 / −12.2 |
| Mexico, makers paid | +9.4 | +1.3 / +3.2 |

These numbers caught a boom and a crash of the whole world, which was a fault of that rule: [what comes once](lasting-shortage.md#what-comes-once). Slower waves are left, most of all in India and Mexico, and their cause is named there.
