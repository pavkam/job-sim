# How the model works

This is a teaching model. It shows how job losses travel through an economy and how strongly. It isn't a forecast.

**Theory and the country's own facts first, studies as a test.** The rules should come from economic theory and accounting, and their size from the facts of each country ([why](decisions/theory-first.md)). The model isn't there yet. It began with one measured effect for each link, and many of the strongest are still lines drawn through old data. [Where each number comes from](model/effects-by-kind.md) says what kind the strongest effects are, which lines go first and what replaces them.

Every number in it is a fact from `data/facts` or an effect from `data/effects`. Rules without a source are listed under "Our own rules".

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
They are rows in `data/effects/model.csv` with a low and a high like all others and confidence low, and the app marks them as ours. There are two kinds: rules that no study can give, such as how fast firms react or the weights of our resentment index, and judgements that wait for something better: a rule from theory with the country's own facts, or else a study. Whether a number is ours says who set it, not what kind it is: a line that somebody else drew through old data is not ours, and is to be replaced all the same.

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
| Except for rescuing banks the state doesn't react by itself (no cuts, no stimulus), only through one of the six answers | the choice that decides many real crises |
| Where a country's money isn't known, what companies save in pay doesn't make their goods cheaper, and only pay and homes get cheaper | cheaper goods there, which would help those with income |
| What a money is worth moves with interest, debts abroad, trade and prices ([What a country's money is worth](model/exchange-rates.md)), but investors don't flee into the dollar and no peg ever breaks. The central bank's rate doesn't change what home loans cost. The bank itself is built: it moves its rate, and that moves what people and companies buy, in each country whose money is known, 128 of 180 on 2026-12-29. In the others prices and the rate stay as they were ([Money](model/money.md)) | the sudden fall of a money that made many crises worse, above all in poorer countries |
| New loans of a state cost what it pays on average at the start, whatever the central bank does and however much it owes. The inflation expected over the next six years (`inflation_expected`) takes its part of what was borrowed since the start ([The state](model/state.md#what-the-debt-costs-and-who-gets-it)) | what a state saves in interest when the central bank cuts, and what lenders ask more of a state that owes more |
| What a country imports is worked out as what is left when the parts of its GDP are added up, not read from its trade figures | in countries where the published parts don't add up to 100%. In 7 of the 180 countries that can be simulated they miss by more than 10 points, most in Mauritania and Iran, and there the loss is too large or too small |
| Taxes on profits fall and rise with profits, also where they are really taxes on oil | Nigeria is the only country where a large loss of jobs lowers the state's debt: 44% of its taxes are on profits, which rise when wages fall away |
| Couples aren't modelled, only the measured drop in spending, which includes a partner's pay | who is hit twice |
| Where a country has no evidence of its own, the effect comes from others, mostly rich countries | how work, family and informal jobs cushion a loss in poor countries |
| A fifth of any extra profit reaches households as dividends (`profit_payout_households`), and they spend 35% of that (`mpc_dividends`). What belongs to owners abroad (`profit_owned_abroad`) is spent there. What their companies put back into the country (39%) does nothing. In the world run, profits that leave a country arrive in the others, by how much their owners get from abroad today, and are spent there the same way. A country run alone gets nothing more from abroad | gains on shares, and what companies build with profits they keep. Where households spend about as much as before the shock, it decides whether that is a little more or a little less |
| Drawn jobs fill no faster than people there usually find work, and stay open when almost nobody is left without work | companies that pay more to find people, and people who come from abroad |
| Jobs come back only if your scenario has them, or if customers or lower pay bring them back | the recovery most countries see. The unemployment line stays high longer than it would |
| Nobody drifts out of the workforce for good because they were out of work for long. In Greece and Spain participation doesn't show it, in the United States it fell, partly because people got older | people who give up for good in some countries |
| `lasting_pay_loss` cuts pay once, at once, for everyone who lost a job: on the next job, or in informal work for those who fall back on it. The studies measure it 3 to 6 years later, for people with long service, and it includes time out of work | pay falls somewhat too much |
| The drops in spending come from studies of food | other spending may fall more |
| How many of those who lost their place take informal work follows from what leaves them more: what it pays, against their benefit or support and what their time is worth (`nonwork_time_value`). Places come as fast as people there usually find work, times how much of all work is informal. Who falls back earns 7% less an hour (`informal_pay_gap`), counted only where the usual pay isn't mostly informal already. The more people crowd into informal work outside farming, the less it pays: 0.5% less for each 1% more workers (`informal_pay_crowding`), for as long as they are there. Their customers pay them and spend that much less at companies and with those who were there before ([Losing and finding work](model/work.md)). They count as working, and the world map counts their job as lost | labour inspection, which keeps informal work small in some countries; customers of informal work who have less to spend themselves; for poorer countries `job_finding_rate` is itself estimated |
| We don't know how strongly people with informal work hold pay down (`informal_still_looking`) | a lot where most work is informal. <!-- n:informal-looking -->In the story "Software takes the desk work" the GDP of Nigeria ends 4.5% lower if they don't, 5.3% if half of them do, which is our default, and 5.8% if all do<!-- /n --> |
| Early deaths, illness and crime use studies of mostly long-serving workers in mass layoffs | people with short or informal jobs may be hit less or more |
| After a layoff people move down a little more often than up, and nobody at work changes the kind of work | The first is measured, the second isn't true: people at work move up the ladder. So those out of work still gather a little where pay is low. With as many new jobs as lost ones this lifts average pay by less than 1% in every country (`more-work.test.ts`). <!-- n:pay-in-time -->Average pay still ends 3.3% higher in the United States and 2.4% higher in Sweden in the story "New jobs come in time"<!-- /n -->, for another reason: with that many new jobs fewer people look for one than at the start, so pay rises. Until 2026-12-29 it was 3% in the United States and 3.7% in Sweden, because by a rule of ours hardly anyone moved up |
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
