# How fast a country takes up machines and AI

Facts: `scripts/data/workplaces.mjs`. Read on 30 December 2026. The second half is a proposal for the engine. It is not built.

## The gap

Today the shock differs between countries only in its start: a curve is moved by the IMF's index of preparedness, and by how much was drawn through old data (`ai_start_per_preparedness`). After that every country follows the curve of the United States. Nothing asks whether buying the machine pays.

## The facts

| Fact | For | What the rule below would do with it |
| --- | --- | --- |
| `people_by_workplace_size` | 114 countries | The price of setting up is shared by those who work together. Without that price, which nobody has measured yet, this fact has no reader |
| `internet_use` | 207 countries | The most that software can reach |
| `electricity_access` | 213 countries | The most that any machine can reach |

**The sizes aren't fully comparable.** Eurostat and the OECD count the people in a whole company. The USA counts employees only, so people who work alone are missing and the small band is too low. Elsewhere workers told the size of the place where they work, so a branch of a large company can count as small. Compare countries of one source, not across.

Already there: pay by group (`average_pay`, `pay_by_group`), what a company pays on top (`company_contribution_rate`), the rate of its loans (`lending_rate_companies`), prices (`inflation_this_year`), and how much of each job AI and robots could do.

## The rule

A company buys the machine when a year with it costs less than the pay it saves.

- **What it saves in a year:** people × share of their work the machine does × pay with all contributions.
- **What it costs in a year:** the price of setting up, spread over its life at the rate the company pays for a loan, plus running costs for each person's work.

$$ n\,x\,w_g(1+\tau) \;\ge\; F\,\frac{r}{1-(1+r)^{-L}} + n\,x\,v $$

$n$: people doing this work in the company. $x$: share of it the machine can do. $w_g$: pay of the group. $\tau$: contributions. $F$: price to set up. $r$: loan rate less inflation, not below 0. $L$: years it lasts. $v$: running cost for a full year of one person's work.

So there is a smallest size from which it pays:

$$ n^* = \frac{F\,r / (1-(1+r)^{-L})}{x\,(w_g(1+\tau) - v)} \qquad \text{and never, if } w_g(1+\tau) \le v $$

The share of the group in places at least that large, and with electricity or internet, is **what is worth doing**. It takes the place of "all that AI can do" as the goal of the curve. The curve itself, how news and skill spread, stays.

**Why this is theory and not a fit.** It is the choice of a company that wants the lowest cost (David 1966 on the reaper, Zeira 1998, Acemoglu and Restrepo 2018). Machines are traded, so $F$ and $v$ have one price in dollars. Pay doesn't.

**What follows without any extra number**
- Low pay delays machines. As they get cheaper each year, poorer countries come later, by themselves.
- Within a country, well paid office work goes first, and large companies before small ones.
- A minimum wage or higher contributions make machines pay earlier. A high loan rate makes them pay later, and more so for robots, which cost most at the start.
- When pay falls in a slump, fewer machines pay. The shock slows itself.
- When the currency falls, machines get dearer at home.

## What it changes in the engine

- **It can't stand beside the shares of today.** `automation_cost_share_robots` and `automation_cost_share_ai` say that a machine costs a share of the *local* pay it replaces (rule W1c, `src/engine/model/run.ts`). So a robot in India would cost a tenth of what it costs in Germany. With this rule both become prices in dollars, and the share follows from each country's pay.
- **The curve** is in `src/scenario` and in the builder's part of `docs/model/equations.md`. The goal it runs to would change, and `ai_start_per_preparedness` could go.

## What pay alone gives, for robots

One robot doing one person's work in one shift: $90,000 over five years and $6,000 a year to run (the numbers behind `automation_cost_share_robots`). At a loan rate of 3% above inflation that is $25,700 a year. Setting it up comes on top and isn't in here, so company size plays no part in this table yet.

| | Average pay, $ | Pay ÷ robot |
| --- | --- | --- |
| United States | 75,300 | 2.9 |
| Germany | 55,800 | 2.2 |
| Poland | 27,600 | 1.1 |
| Romania | 20,700 | 0.8 |
| China | 9,700 | 0.4 |
| Brazil | 7,300 | 0.3 |
| Philippines | 4,200 | 0.2 |
| India | 3,100 | 0.1 |
| Nigeria | 1,700 | 0.07 |

**The loan rate** matters most where it is high: at 20% above inflation the same robot costs $36,100 a year. Our records of company loan rates aren't ready for this. Brazil's 45% includes loans to people, Turkey's is filled, and the one for the USA is from 2021.

**China is the hard case.** The rule says no at one shift, yet China buys many robots. Two or three shifts, a robot that does the work of more than one person and cheaper local robots each move the line. This must be tested before the rule is used.

## What we still need

1. **The price to set up,** for robots (building in, programming) and for AI. Without it the size of companies does nothing.
2. **The running price of AI** for a year of one person's work. Our 0.5 is a guess, said so in its record.
3. **How fast both prices fall.** Theory leaves it open.
4. **How the numbers are spread inside a size band.** Proposed: even steps in the logarithm.
5. **The countries without a size,** with China, India, Indonesia, Mexico and the Philippines among them. Proposed: the middle of similar countries, marked.

**Where these may come from.** We have found these studies but not read them, so no number from them stands here: a report for NIST of 2016 on the full cost of a robot system, Svanberg and others 2024 on the cost of building computer vision and its smallest size that pays, Epoch AI on the falling price of language models, Graetz and Michaels 2015 on the price of robots from 1990 to 2005.

## How to test it

Nothing here may be chosen so that a test fits better.
- Share of companies using AI by size, 33 countries, Eurostat: does use rise with size as $n^*$ says?
- The same between countries, against pay.
- Robots per worker by country.
