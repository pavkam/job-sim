# How fast a country takes up machines and AI

Facts: `scripts/data/workplaces.mjs`. Read on 30 December 2026. The second half is a proposal for the engine. It is not built.

## The gap

Today the shock differs between countries only in its start: a curve is moved by the IMF's index of preparedness, and by how much was drawn through old data (`ai_start_per_preparedness`). After that every country follows the curve of the United States. Nothing asks whether buying the machine pays.

## The facts

| Fact | For | What the rule below would do with it |
| --- | --- | --- |
| `people_by_workplace_size` | 114 countries | The price of setting up is shared by those who work together |
| `internet_use` | 207 countries | The most that software can reach |
| `electricity_access` | 213 countries | The most that any machine can reach |

**The sizes aren't fully comparable.** Eurostat and the OECD count the people in a whole company. The USA counts employees only, so people who work alone are missing and the small band is too low. Elsewhere workers told the size of the place where they work, so a branch of a large company can count as small. Compare countries within each source. Check the [missing workplace sizes](workplace_bands.md) before using these shares to explain adoption.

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

## What building an AI system costs

Svanberg and others (2024) price one system that sees, for one task in one company in the USA. Script: `scripts/data/ai_cost.mjs`. Effects: `ai_setup_cost`, `ai_upkeep_cost`, `ai_system_life`.

| | To set up | A year | All in all a year, over 5 years at 5% |
| --- | --- | --- | --- |
| Ready for daily work | $1,765,000 | $242,840 | $650,500 |
| Only a small team, data and computing free | $165,000 | $122,840 | $161,000 |

These costs hardly grow with the people it works for. So they give the smallest size from which it pays, in full years of work that the system takes over:

| | Average pay, $ | Ready for daily work | Small team |
| --- | --- | --- | --- |
| United States | 75,300 | 9 | 2 |
| Germany | 55,800 | 12 | 3 |
| Romania | 20,700 | 31 | 8 |
| China | 9,700 | 67 | 17 |
| Brazil | 7,300 | 89 | 22 |
| India | 3,100 | 213 | 53 |

Counted with average pay, without contributions. If the system does a tenth of a person's work, a company needs ten times as many people doing that work.

**What this leaves out.** The team is paid as in the USA, and an engineer in India costs less.

## The second road: subscribe

Script for this and the next two sections: `scripts/data/pace_costs.mjs`, effects in `data/effects/pace_costs.csv`.

Most companies build nothing. They pay for each person, and the person stays. So a seat pays when the time it saves is worth more than the seat:

$$ x\,w_g(1+\tau) \;\ge\; s\left(1 + m\,\frac{r}{1-(1+r)^{-L}}\right) $$

$s$: price of a seat for a year. $m$: dollars for learning and changing the work, once, for each dollar of seats in the first year. A company takes the cheaper road, or none.

- **A seat:** $246 a year, from four makers' price pages ($228 to $300). For heavy use $1,200 (`ai_seat_price`).
- **Learning and changing the work:** 3.9 times the software, 2.65 to 6.5 (`software_rollout_multiple`). From large company systems of the 1990s. **We found no such split for AI.** That a subscription follows it is our assumption.

With both, a seat costs $470 a year, for heavy use $2,293 (5% loan, 5 years). It pays from this share of a person's work:

| | Standard seat | Heavy use |
| --- | --- | --- |
| United States | 0.6% | 3% |
| Germany | 0.8% | 4% |
| Romania | 2.3% | 11% |
| China | 5% | 24% |
| Brazil | 6.5% | 32% |
| Philippines | 11% | 55% |
| India | 15% | 75% |
| Nigeria | 28% | never |

The table uses average pay. Office work is mostly paid better, so here with each country's own office pay, for 180 countries (pay is our estimate in 84 of them):

| A seat pays for office work if it saves | Standard seat | Heavy use |
| --- | --- | --- |
| up to a tenth of the work | 125 countries | 40 |
| up to a fifth | 150 | 58 |
| up to half, about what AI could do for clerks (`automation_exposure` 0.51) | 173 | 127 |

India needs 11% with a standard seat and 53% with heavy use. Ethiopia needs 48% and more than all.

## The result: what holds AI back, and what holds robots back

- **AI by subscription pays for office work nearly everywhere, India included.** Pay hardly limits it. Its limits are electricity, internet and which tasks it can do.
- **Pay matters for robots, and for systems built for one company.** They cost most at the start.
- **One case stays open.** If taking over a large part of a job needs heavy use, pay limits AI in poor countries too: in 53 of the 180 even half of the work would not be enough. Nobody has measured which seat a task needs.

## What a robot costs, ready for work

A welding robot in a US car plant cost $133,000 in 2014: the robot $33,000, safety and sensors $45,000, programming and installing $46,000, managing it $9,000 (`robot_system_cost`, $104,000 to $182,000). It works for 12 years, 5 to 15 (`robot_life`). At 5% and with $6,000 a year to run, that is **$21,000 a year**. The $90,000 behind the table further up is another robot from another source. Don't multiply it by four.

## How fast the prices fell

| | A year | Low to high |
| --- | --- | --- |
| Robot system (`robot_price_fall`) | 3.4% | 2.2% to 10% |
| Use of AI, equal quality (`ai_use_price_fall`) | 5 times cheaper | 1.7 to 31 times. Epoch AI: 9 to 900 |
| A seat | hardly | $25 a month in January 2024, $19 to $25 now |

Makers put the fall into better models, not into cheaper seats. A price for use must not be carried on for many years.

## The tests

Nothing was chosen or changed after we saw the results.

**AI and pay: passes.** In 32 European countries more companies use AI where pay is higher. The order agrees at 0.86 for small, 0.91 for middle and 0.92 for large companies (1 is the same order). But richer countries differ in more than pay.

**AI and size: the subscription road fails.** A seat has no size in it, so the rule expects the same use everywhere. In the EU 17% of small companies use AI, 30% of middle ones and 55% of large ones, and large ones lead in all 32 countries. Two reasons are likely. A company has costs that don't grow with its people: finding out what works, rules, data. And the question is whether *anyone* there uses AI, which is likelier among many people. **The rule needs a fixed cost for the first seat. We have no source for its size.**

**All robots together against pay: fails.** Pay in factories against the cost of a robot that does one person's work:

| | Robots per 10,000, 2025 | 1 shift | 2 shifts | 3 shifts |
| --- | --- | --- | --- | --- |
| South Korea | 1,066 | 0.7 | 1.4 | 2.1 |
| Singapore | 873 | 1.2 | 2.5 | 3.7 |
| Germany | 469 | 2.3 | 4.6 | 6.9 |
| Japan | 452 | 1.0 | 2.0 | 3.0 |
| United States | 323 | 2.9 | 5.8 | 8.8 |
| Canada | 242 | 1.7 | 3.5 | 5.2 |
| China | 193 | 0.5 | 0.9 | 1.4 |
| Mexico | 64 | 0.3 | 0.6 | 1.0 |

Above 1 the robot is cheaper. The order agrees at only 0.33, over eight countries. South Korea makes electronics and cars, where robots fit. So we looked by industry.

**Robots by industry: passes in most of manufacturing.** We added this test after the one above had failed. What the rule expects was written down before we saw the numbers. Share of companies with industrial robots, Eurostat 2022, against factory pay:

| | EU, % of companies | Order agrees with pay | Countries |
| --- | --- | --- | --- |
| All manufacturing | 16 | 0.81 | 32 |
| Food | 8 | 0.76 | 26 |
| Wood, paper, printing | 11 | 0.72 | 27 |
| Chemicals, plastics, glass | 19 | 0.67 | 29 |
| Textiles, clothes | 6 | 0.61 | 26 |
| Metal | 25 | 0.56 | 28 |
| Electrical goods, machinery | 21 | 0.53 | 25 |
| Furniture and other | 12 | 0.45 | 25 |
| Electronics | 18 | 0.20 | 25 |
| Cars and other vehicles | 36 | 0.07 | 23 |

- **By size it passes too.** 3% of small, 10% of middle and 22% of large companies have robots, and large ones lead in all 32 countries. The rule expects that, because setting up is paid once.
- **Cars and electronics don't follow pay.** A likely reason is that they are made by a few firms that build the same plant everywhere. We haven't tested that.
- **In transport, hotels and offices** there is no link with pay, and hardly any robots. There the limit is what robots can do.
- It is about whether a company has a robot, not how many. And only for Europe.

**China:** no at one shift, almost at two, yes at three. That is with American prices for the robot and for the engineers. We found no source for how many shifts Chinese factories work, and none is assumed.

## What we still need

1. **The fixed cost of starting with AI** in a company, and what learning costs for AI itself.
2. **Shifts by country,** and what a robot system costs in China.
3. **Robots by industry outside Europe.** The IFR sells that table.
4. **How the numbers are spread inside a size band.** Proposed: even steps in the logarithm.
5. **The countries without a size,** with China, India, Indonesia, Mexico and the Philippines among them. Proposed: the middle of similar countries, marked.

**Advice for the engine:** take the rule for *whether* it pays, by group and industry. Leave the speed among those for whom it pays to the curve of today, until the fixed cost has a source.

Sources of the tests: [Eurostat, use of AI by size](https://ec.europa.eu/eurostat/databrowser/view/isoc_eb_ai/default/table), [IFR, robot density 2025](https://ifr.org/ifr-press-releases/news/robot-density-highest-in-south-korea-singapore-and-germany). Pay: our own records.
