# How the model works

This is a teaching model. It shows how job losses travel through an economy and how strongly. It isn't a forecast.

**Theory and the country's own facts first, studies as a test.** The rules should come from economic theory and accounting, and their size from the facts of each country ([why](decisions/theory-first.md)). The model isn't there yet. It began with one measured effect for each link, and many of the strongest are still lines drawn through old data. [Where each number comes from](model/effects-by-kind.md) says what kind the strongest effects are, which lines go first and what replaces them.

Country figures and the effects shared across countries live in [the records](../model/). Some choices have no direct measurement. We give those assumptions alongside the rules that use them.

## Which rules am I seeing?

A run in the app uses the ordinary rules described below. The scenario and the choice of [customers abroad](engine/run.md#a-country-with-buyers-abroad) can change the result. The information button follows the chosen month and the inputs actually used, including the [tax steps or their fallback](model/state.md#taxes).

The engine can also run experiments. A test can pass `NewRules` in [simulation.ts](../src/engine/model/simulation.ts) to change a specific decision. For example, an experiment can let the self-employed lose earnings while they keep their work, let banks rebuild capital before lending again, or make governments refinance at a rate lenders expect. A rule left out keeps its ordinary behaviour. Some rules need others to work. A result from such an experiment depends on the named choices and the available country figures. [The December comparison](model/bench/new-rules.md) records one earlier set of choices.

## The idea in ten lines
1. Your scenario says how many jobs disappear and appear in each group of work, year by year. You answer a few questions or draw it yourself.
2. Those who lose a job get benefits for as long as their country pays them, then nothing.
3. They spend less, so companies sell less, buy less from each other and let more people go. Those who keep their job worry when unemployment rises fast, save more and buy less.
4. People look for other work, usually paid less. Where many crowd in, pay falls, and cheaper work makes companies hire a few more.
5. If companies keep up their output without the people, they save pay. Where the country's money is known, most of that reaches prices within some years, so pay buys more. The rest becomes profit, and owners spend less of an extra dollar than workers do.
6. The state collects less tax and pays more support. It borrows the difference.
7. Some people give up looking, fall ill, turn to crime or die earlier than they would have.
8. Loans fail, homes lose value, offices stand empty. Banks lend less, companies invest less.
9. Inequality and bitterness grow, and with them the chance of unrest, which damages business again.
10. All of it runs month by month, and each step feeds the next month.

## What is held still
The model compares a country with itself without the shock. Without a shock nothing moves: no growth, no change in inflation, no ageing, no change of policy. So every movement on screen is caused by what was drawn.

## People
How people lose work, get benefits or support, find work again, trade places, stop looking or take informal work is in [Losing and finding work](model/work.md), with how a group's people are shared among occupations. The order of a month is in [The month](model/month.md). Illness, crime and early deaths after a layoff, and why they are counted from the day of the layoff: [Illness, crime and early deaths](model/health.md).

## Pay
Pay at the start, the wage curve and the jobs that open because pay fell are in [Pay](model/pay.md).

## Spending, sales and output
How households spend is in [Spending and the loop to jobs](model/spending.md), what companies sell, make and invest and how GDP adds up in [Companies, output and GDP](model/companies.md).

## The state
Taxes, benefits, health care, police, interest and debt: [The state](model/state.md).

## Debt and property
House prices, home loans, other loans, offices and banks: [Homes, loans and banks](model/homes.md).

## Society
Inequality, resentment, unrest, the costs of crime and religion: [Inequality, resentment and unrest](model/society.md).

## Causes
Every series is its start plus parts named after what pushed them, which always add up: [The month](model/month.md#causes).

## Our own rules
They are rows in `model/effects/model.ts` with a low and a high like all others and confidence low, and the app marks them as ours. There are two kinds: rules that no study can give, such as how fast firms react or the weights of our resentment index, and judgements that wait for something better: a rule from theory with the country's own facts, or else a study. Whether a number is ours says who set it, not what kind it is: a line that somebody else drew through old data is not ours, and is to be replaced all the same.

Which effects matter most, the choices that are only in the code, and why a big shock is more than a big small shock: [Effects, our own rules and big shocks](model/effects.md).

## What could be done
The six answers, the rules they share, what each does and what came out: [What could be done](model/answers.md).

## The whole world at once
How all countries run together and pass on what they buy less, and what that looks like, is in [The whole world at once](model/world.md).

## Compared with real crises
Real crises and studies of whole economies are there to test the model, not to set its numbers. That has been the rule since 2026-12-30. Some numbers were chosen before that with a crisis in view and are still in use: [this list](model/bench/fitted.md) names them, and which crisis can't test each. [The test bench](model/bench/latest.md) holds the model against all of them.

How the model is run through seven real crises (Greece 2008 to 2013, Spain 2007 to 2013, the United States 2007 to 2009, Germany 2008 to 2009, Brazil 2014 to 2016, Thailand 1997 to 1998 and Saudi Arabia 2016 to 2018), and how close it comes, is in [Compared with real crises](model/crises.md).

## What we simplified, and what is lost
| Simplification | What is lost |
| --- | --- |
| Flat baseline | real growth, which would soften or hide the losses |
| One firm for each kind of business | who goes bankrupt, regional and small-firm effects |
| The state keeps buying and employing as planned, subject to what can be supplied. Benefits and taxes move with work and pay. The ordinary run adds the chosen policy and any bank rescue | how a government would choose new taxes or cuts. The optional `state` rule tests when it starts closing a budget gap |
| Where a country's money isn't known, what companies save in pay doesn't make their goods cheaper, and only pay and homes get cheaper | cheaper goods there, which would help those with income |
| [Exchange rates](model/exchange-rates.md) respond to trade, interest, prices and debts abroad. Where the engine lacks a monetary rule, [prices and rates](model/money.md) can stay fixed | sudden flight into another currency, breaks in a peg and the terms on which individual loans reset |
| The state normally refinances at its starting rate. The [optional rate path](model/state.md#what-the-debt-costs-and-who-gets-it) changes the price of new borrowing as loans fall due | the extra interest a particular lender might demand as debt rises |
| What a country imports is worked out as what is left when the parts of its GDP are added up, not read from its trade figures | in countries where the published parts don't add up to 100%. In 7 of the 180 countries that can be simulated they miss by more than 10 points, most in Mauritania and Iran, and there the loss is too large or too small |
| Receipts classed as profit tax normally move with profits | where oil and mineral receipts dominate, the same change in ordinary profits can have a very different effect on the budget |
| The ordinary rule uses a measured spending response that already includes family support | which partners lose work together. An optional rule pairs earnings and job losses within a household |
| Where a country has no evidence of its own, the effect comes from others, mostly rich countries | how work, family and informal jobs cushion a loss in poor countries |
| A share of extra profit reaches households (`profit_payout_households`) and they spend part of it (`mpc_dividends`). In the world run dividends cross borders. An isolated country gets no extra dividends from abroad | the final owners behind holding companies, changes in share prices and what firms do with retained earnings |
| New jobs can stay open when few people are looking, and normally fill at local rates | hiring at higher pay, moving to another town and crossing borders for work. Experiments with migration and towns depend on local evidence |
| Jobs come back only if your scenario has them, or if customers or lower pay bring them back | the recovery most countries see. The unemployment line stays high longer than it would |
| People can stop looking. The ordinary run assumes no permanent loss of attachment to work just because a search takes a long time | how long a spell out of work affects skills and future participation. An experiment lets skills decline |
| `lasting_pay_loss` cuts pay once, at once, for everyone who lost a job: on the next job, or in informal work for those who fall back on it. The studies measure it 3 to 6 years later, for people with long service, and it includes time out of work | pay falls somewhat too much |
| The drops in spending come from studies of food | other spending may fall more |
| How many of those who lost their place take informal work follows from what leaves them more: what it pays, against their benefit or support and what their time is worth (`nonwork_time_value`). Places come as fast as people there usually find work, times how much of all work is informal. Who falls back earns 7% less an hour (`informal_pay_gap`), counted only where the usual pay isn't mostly informal already. The more people crowd into informal work outside farming, the less it pays: 0.5% less for each 1% more workers (`informal_pay_crowding`), for as long as they are there. Their customers pay them and spend that much less at companies and with those who were there before ([Losing and finding work](model/work.md)). They count as working, and the world map counts their job as lost | labour inspection, which keeps informal work small in some countries; customers of informal work who have less to spend themselves; for poorer countries `job_finding_rate` is itself estimated |
| We don't know how strongly people with informal work hold pay down (`informal_still_looking`) | a lot where most work is informal. <!-- n:informal-looking -->In the story "Software takes the desk work" the GDP of Nigeria ends 4.4% lower if they don't, 5.2% if half of them do, which is our default, and 5.8% if all do<!-- /n --> |
| Early deaths, illness and crime use studies of mostly long-serving workers in mass layoffs | people with short or informal jobs may be hit less or more |
| After a layoff people move down a little more often than up, and nobody at work changes the kind of work | The first is measured, the second isn't true: people at work move up the ladder. So those out of work still gather a little where pay is low. With as many new jobs as lost ones this lifts average pay by less than 1% in every country (`more-work.test.ts`). <!-- n:pay-in-time -->Average pay still ends 3.3% higher in the United States and 2.5% higher in Sweden in the story "New jobs come in time"<!-- /n -->, for another reason: with that many new jobs fewer people look for one than at the start, so pay rises. Until 2026-12-29 it was 3% in the United States and 3.7% in Sweden, because by a rule of ours hardly anyone moved up |
| Places other than work are empty at the start | comparison with those already ill or in prison |
| People in work save more when unemployment has risen (`precautionary_saving_rise`, `precautionary_saving_rise_later`, at most 5 points of their pay), and get up to 1% less done at the highest worry (`worry_output`, our guess) | saving was measured in 31 European countries and worry in 27; elsewhere both are borrowed |
| A kind of business loses at most all its sales when nothing goes abroad. The rest of what is lost abroad falls on shops, and the run says so (`exportsOversold`) | where the sources disagree on what a country exports, some of the jobs lost abroad sit in the wrong kind of business |

## Where the model ends
The studies behind the model looked at normal times and at real crises. For each figure that the seven crises we compare it with all have records of, the largest move among them is a limit: how far it went in the worst year of any of them, against the last year before it. The limits aren't typed into the code. [limits.ts](../src/engine/model/limits.ts) reads them from `model/past` when the engine is built, so a new crisis or a corrected record moves them. Today they are:

| Figure | How it is measured | Limit | Where and when |
| --- | --- | --- | --- |
| Jobs | gone, as a share of all who worked or looked for work; who fell back on informal work counts as gone | 21.8% | Greece, 2008 to 2013 |
| Unemployment | rise, in percentage points | 20.0 points | Greece, 2008 to 2013 |
| GDP | fall, without price rises | 27.0% | Greece, 2008 to 2013 |
| Household spending | fall, without price rises | 23.1% | Greece, 2008 to 2013 |
| Prices | how far their yearly rise moved from the year before the crisis, either way, in percentage points | 5.1 points | Greece, 2008 to 2013 |
| State debt | rise, in points of GDP, over at most as many years as the crisis took: debt adds up what each year borrows, so what a crisis measured is how fast it rose | 69.6 points | Greece, 2008 to 2013 |

Two figures have no limit, because some crises have no records of them, and the largest move of the others alone would be smaller than what was seen: pay (Thailand lacks it) and bad loans (Spain, the United States and Thailand lack them). They get one as soon as the records come.

From the first month a figure of a run moves further than its limit, `Run.beyondAll` lists it with its value, its limit and where and when that was measured, earliest first, and the app has to say so. `Run.beyond` is the same for jobs alone, until the screen reads the list. The numbers still add up there, but nobody has ever measured whether people, banks or states act that way. The studies behind single effects also saw only a span of their inputs: most US studies saw unemployment between 3.4% and 10.8%. Those spans are recorded in `model/effects/spans.ts`, and [spans.ts](../src/engine/model/spans.ts) reads them when the engine is built. From the first month a run takes an input further outside the span than it was at the start, `Run.beyondStudies` names the effect, its input, the span and where the study saw it. A country that starts outside a span is not held to its own start: South Africa's unemployment of about 30% counts only once it rises further. This is a quieter statement than the one above. The run is not beyond all experience; one rule of it is used further out than it was measured. In the task's run for the United States the first three spending effects go outside in month 15 and most others by month 50. Inputs that no run has a series for yet are not checked, and `NOT_READ` in spans.ts says why for each: the change in output, until the rows say over how long; inflation, because a run's prices are counted against the same country without the shock; and the share of pay that benefits replace, because no span is stated.

## How sure we are: the range
How the band around each line is made from 200 runs, what drives it and what it isn't is in [Less sure: the range](model/ranges.md).

## Checks
What the tests prove, and why the same input always gives the same run, is in [Determinism and tests](engine/tests.md).
