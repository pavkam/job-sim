# Compared with real crises

## In plain words

To see whether the model behaves like a real economy, we give it seven real crises: Greece from 2008 to 2013, Spain from 2007 to 2013, the United States from 2007 to 2009, Germany from 2008 to 2009, Brazil from 2014 to 2016, Thailand from 1997 to 1998 and Saudi Arabia from 2016 to 2018. Nigeria from 2015 to 2017 is left out: its records have jobs growing every year, so there is no loss of jobs for the model to follow. We start each country as it was in the year before, and draw the job losses so that the number of jobs follows what really happened, year by year. Then we look at everything the model wasn't told: unemployment, how long people stay out of work, GDP, spending, investment, taxes, debt, inequality and bad loans. Where the model misses, we say so and don't tune it away.

The crises of 2008 were caused by banks and falling sales. The model is about companies that choose to need fewer people. So these comparisons test parts of the model, not the whole story it tells.

## How the comparison is made

1. **The country as it was.** Workforce, jobs, unemployment, GDP, household spending, investment, exports, the share of pay, taxes, state spending and debt, inequality, bad loans and the rules for benefits and support are taken from the first year, where there are records. Everything else is of today, and the app lists which of these facts those are. Two parts of GDP are always of today and are not in that list: what the state buys (`government_consumption`), and imports, which the model works out as what is left when the other parts are added up, so the first year's record of imports isn't used.
2. **Jobs that follow reality.** The same share of jobs is lost (or created, if it is below zero) in every group in each year. For each year in turn, the model looks for the share $x$ that makes jobs at the end of that year match the real count:

$$
g(x) = \frac{E_{\text{model}}(x)}{E^{\text{model}}_0} - \frac{E_{\text{real}}}{E^{\text{real}}_0} = 0
$$

   - $E^{\text{real}}_0$: real jobs in the year before. $E^{\text{model}}_0$: jobs in the model at its start, the workforce less those out of work. $E_{\text{model}}(x)$: jobs in the model at the end of the year, with the shares of the earlier years already found. So the model follows the real change in jobs, not their count.
   - It is solved between −15% and +30% by straight lines between two guesses, halving at every step the weight of the guess that stays (a simpler cousin of the "Illinois" form of regula falsi), to within 0.001% of the jobs, in at most 20 tries after the two ends, so 22 runs a year.
3. **Two runs.** Once with nothing of the output kept, so a lost job takes all that was made there with it, and once with all of it kept. Real slumps should lie between the two.
4. **What is compared.** Levels at the end (unemployment, the share out of work for a year or longer) and changes from the first year to the last, in points of the first year's GDP (spending, investment, taxes, debt) or on their own scale (inequality, bad loans).

**What was fitted.** Three of our own rules were chosen so that the model fits: `return_to_workforce` fits unemployment in Greece, and `household_sharing` and `profits_in_inequality` fit inequality in Greece and Spain. Those numbers prove nothing, and the app marks them. Two more numbers were chosen with other records in view, prices and a central bank's rate, see [the whole list](bench/fitted.md). All were set before the rule of 2026-12-30 that crises only test the model ([why](../decisions/theory-first.md)). They stay until theory or a study gives something better, and none is set this way any more.

## What came out

Today <!-- n:crises-fit -->6 of 46 numbers fit, and 2 of those were used to set the model<!-- /n -->. A number fits when the real one lies between the two runs, as exactly as the app shows it, so some that miss are close. As fitted links are replaced by theory, the misses may grow for a while.

<!-- example:crises-jobs -->
| Crisis | Jobs | Unemployment, real | Unemployment, model | Miss |
| --- | --- | --- | --- | --- |
| Greece 2008 to 2013 | −23.6% | 27.7% | 27.6% | −0.1 points, fitted |
| Spain 2007 to 2013 | −16.4% | 26.1% | 21.8% | −4.2 points |
| United States 2007 to 2009 | −3.6% | 9.3% | 7.6% | −1.7 points |
| Germany 2008 to 2009 | −0.3% | 7.9% | 7.8% | −0.1 points |
| Brazil 2014 to 2016 | −2.3% | 11.6% | 8.7% | −2.9 points |
| Thailand 1997 to 1998 | −1.8% | 3.4% | 2.4% | −1.0 points |
| Saudi Arabia 2016 to 2018 | −0.7% | 6.0% | 6.2% | 0.2 points |
<!-- /example -->

How many of those out of work have been so for a year or longer? Nothing was fitted to this. The four newer crises have no record of it:

<!-- example:crises-long -->
| Crisis | Before | Then, real | Then, model |
| --- | --- | --- | --- |
| Greece 2013 | 50.4% | 68.9% | 67.0% |
| Spain 2013 | 21.0% | 48.4% | 47.4% |
| United States 2009 | 9.9% | 16.3% | 6.9% |
<!-- /example -->

- **Long unemployment** is close in Greece and Spain. It is far too low in the United States, where the model uses today's chance to find work, 24.5% a month against 9.7% in Spain. In the slump it was probably lower, which the model can't know.
- **Greece moved on 2026-12-29 at 09:51, because its taxes were corrected.** The OECD's figures for 2025 don't split its income taxes yet, and we had read that as no tax on income. Now all its taxes are those of 2024. Tax now falls by 7.9 points (5.7 before, 5.5 really) and debt rises by 19.2 (14.8 before, 20.9 really). Debt is closer, tax no longer fits, so 8 of the 25 figures that can be compared fit instead of 9, three of them because we set them. Since new state debt costs interest after inflation (also 2026-12-29), debt rises by 18.5 in Greece and 28.7 in Spain, slightly less than before. Debt fitted in none of the three crises before that, so the count stayed at 8 that day. The model has moved much since.
- **What this can't show.** With the jobs fitted and the workforce held still, unemployment follows almost by arithmetic. The first table mostly tests how many people give up, the second how fast people find work.
- **Greece isn't an independent test.** We set `return_to_workforce` so that it fits. Before that, with a guess of 5% a month, the model had 11% of the workforce give up and unemployment of only 20%.
- **Spain and the United States come out too low** at the peak and in every other year. Their workforces grew by 3.8% and 1.5%, and those newcomers found no jobs. The model holds the population still, so it can't show that. It explains most of the miss, but not all. In the United States the count of jobs matters too: from 2007 to 2009 they fall by 3.6% in the ILO figure that we give the model, but by 4.2% in the American count (Bureau of Labor Statistics). So the model may have been given too small a loss.
- **Compared by participation**, which leaves out how the population grew: in Greece it fell by 1.5% of its level by 2013 and by 2.1% by 2015. The model had 2.5% and 2.4% giving up when this comparison was first written, early on 2026-12-29; this longer run is not repeated by the examples script, so the model's numbers here are older than the tables above.
- **After the peak** the model let unemployment fall too fast in the United States (4.2% in 2013, really 7.4%), for the same reason. Measured early on 2026-12-29 and not repeated since, like the line above.
- **Theft** moves the right way but not at the right time. Greece, from 2008: really 44% more recorded thefts in 2011, but only 15% more in 2013. The model has 16% and 33%, because it follows the number of people without work. Spain by 2013: really 12% more, 22% in the model.
- **Violent crime** rises a little in the model. Really the homicide rate fell by 39% in Spain from 2007 to 2013 and by 21% in the United States. It rose in Greece until 2011, then fell. The study behind this link is barely significant. It only touches the cost of police and prisons.

### Money
In percent of GDP in the first year, or in points: what really happened, the model when a lost job takes its output with it, and the model when output is kept. The jobs follow the real ones in both.

<!-- example:crises-money -->
| Real / model / model with output kept | Greece 2008 to 2013 | Spain 2007 to 2013 | United States 2007 to 2009 | Germany 2008 to 2009 | Brazil 2014 to 2016 | Thailand 1997 to 1998 | Saudi Arabia 2016 to 2018 |
| --- | --- | --- | --- | --- | --- | --- | --- |
| GDP, change | −27.0 / −21.9 / −10.0 | −7.7 / −15.5 / −5.7 | −2.5 / −3.6 / −2.0 | −5.6 / −0.3 / −0.1 | −6.7 / −2.4 / −1.5 | −7.6 / −2.3 / −0.8 | 4.4 / −0.8 / −0.5 |
| Spending of households, change | −15.1 / −13.3 / −6.7 | −3.2 / −7.2 / −3.1 | −0.7 / −2.4 / −1.6 | −0.9 / −0.2 / −0.1 | −3.0 / −1.7 / −1.3 | −5.3 / −1.3 / −0.9 | −2.3 / −0.4 / −0.3 |
| Investment, change | −14.9 / −8.0 / −3.8 | −13.6 / −9.0 / −3.7 | −4.0 / −1.3 / −0.7 | no record / −0.1 / −0.1 | no record / −0.8 / −0.4 | no record / −0.8 / −0.1 | no record / −0.4 / −0.3 |
| Taxes and social contributions, change | −5.5 / −8.3 / −6.1 | −5.9 / −7.0 / −5.3 | −4.4 / −1.4 / −1.2 | −1.2 / −0.1 / −0.1 | −1.6 / −0.8 / −0.6 | no record / −0.4 / −0.2 | no record / 0.0 / 0.0 |
| Public debt, change | 20.9 / 23.9 / 23.6 | 56.6 / 31.1 / 27.7 | 20.0 / 1.0 / 1.1 | 3.2 / 0.1 / 0.1 | 10.6 / 0.7 / 0.7 | 5.6 / 0.4 / 0.3 | 5.3 / 0.1 / 0.1 |
| Inequality (Gini), change | 2.5 / 1.9 / 2.7, fitted | 2.0 / 0.9 / 1.7, fitted | −0.2 / 0.3 / 0.4 | no record / 0.0 / 0.0 | no record / 0.2 / 0.2 | no record / 0.1 / 0.1 | no record / 0.0 / 0.1 |
| Loans not paid back, change | 25.3 / 6.5 / 6.6 | no record / 3.4 / 3.5 | no record / 1.3 / 1.4 | 0.4 / 0.0 / 0.0 | 0.8 / 0.4 / 0.4 | no record / 0.3 / 0.3 | 0.6 / 0.2 / 0.2 |
<!-- /example -->

- **What we expected for GDP, written before we saw the real series:** a lost job takes only its pay out of what can be produced, so the model should lose clearly less GDP than jobs, about 13% in Greece. If the real loss was larger, that is a miss to report, not a number to tune away.
- **The rule changed after we had seen the series.** The model had 13.2% for Greece, a miss. On 2026-12-29 we changed the rule, for another reason: at 0% output kept, companies without a single worker still made 45% of GDP. Now a lost job takes with it all that was made there. That brings the model closer to Greece, and because we knew the real numbers by then, it is no proof that the model is right.
- **GDP against unemployment.** In a one-off loss of 10% of jobs, <!-- n:okun -->GDP falls for each point of unemployment after five years by 1.16% to 2.10% in the United States, Germany, Japan, Greece, Spain and Brazil if nothing of the output is kept, by 0.75% to 0.95% if half is kept, and by 0.16% to 0.66% at our preset of 80%. Studies find 0.61% to 1.02%. At our preset the model is below that in Germany, Greece, Spain and Brazil.<!-- /n --> The studies look at usual slumps, not at companies that go on producing without people. Where most work is informal, as in China, India and Nigeria, this says nothing: people take informal work, so unemployment hardly moves while GDP falls.
- **When output kept matters.** Only while people would buy more than companies can make. <!-- n:kept-usa -->In the United States, with 10% of jobs lost in 2027, GDP ends 5.0% lower if 80% is kept (4.8% with all of it), 6.2% at half and 10.3% if nothing is kept. In the first year: 6.1% lower at 80% kept, 7.0% at half, 10.9% at nothing.<!-- /n --> Above the total, health and care keep most of what people buy from them, because households cut extras first, so they run short of people sooner than the rest. In Germany, where benefits and support hold spending up: <!-- n:kept-deu -->2.9% lower with everything kept, 3.4% at 80%, 5.8% with half, 10.2% with nothing<!-- /n -->.
- **More than 100%.** The dial goes to 200%, where companies make twice of what the lost workers made. That raises what they can produce, and lowers what a thing costs to make. Where the country's money is known, most of the saving reaches prices within some years, so the same pay buys more ([What gets cheaper](money.md#what-gets-cheaper)). But no kind of goods gets cheaper than the others, and what nobody buys is simply not made. So beyond 80% GDP moves much less than below it. <!-- n:kept-above -->With "Software takes the desk work" it ends 2.3% lower in the United States at 80% and 0.9% at 200% and 2.0% lower in Germany at 80% and 1.2% at 200%<!-- /n -->.
- **Worry about jobs** came in on 2026-12-30: people in work save more while unemployment rises ([Spending](spending.md)). Nothing was fitted to these crises. With nothing of the output kept, <!-- n:worry-crises -->household spending now falls by 13.3 points in Greece (12.9 without this saving, 15.1 really), 1.7 in Brazil (1.4 without, 3.0 really) and 1.3 in Thailand (0.9 without, 5.3 really), all closer. In Spain it falls by 7.2 (6.8 without, 3.2 really) and in the United States by 2.4 (2.1 without, 0.7 really), further away. In Germany and Saudi Arabia it makes no difference.<!-- /n -->
- **What is left of the miss.** With nothing of the output kept, Greece still lost a third more than the model says. In Spain and the United States the real loss lies between the model's two numbers, which are far apart. Investment is too low in all three. Bad loans in Greece rose almost four times as much as here. They fitted better (10.9 points) while falling home prices alone made people outside the United States stop paying, but a study of five European countries doesn't support that, so we follow the study and keep the miss. Part of it may be loans to companies, which the model leaves out except for those on offices.
- **Why.** In 2008 a financial crash and falling sales destroyed the jobs. Here it is the other way round: jobs go because companies need fewer people. So profits rise in the model if companies keep up their output, while really they fell by 13% of old GDP in Greece and stood still in Spain. **The model doesn't show a slump like 2008.** It shows job losses that companies choose.
- **Public debt** rose far more in Spain and the United States, because states rescued banks, spent against the crisis and had deficits before. The model rescues banks too since 2026-12-30 ([The state](state.md#rescuing-banks)). With nothing of the output kept, debt rises with that <!-- n:rescue-debt -->by 23.9 points instead of 22.3 in Greece (20.9 really) and by 31.1 points instead of 30.9 in Spain (56.6 really)<!-- /n -->. In the other five too few loans go bad.
- **The rescues are far too small, and Greece's debt is too high for other reasons.** Rescuing the banks really cost 28.7% of a year of GDP in Greece and 5.4% in Spain, before anything came back (Laeven and Valencia 2018, Table 2, PDF p. 36 and 38). In the model they add <!-- n:rescue-adds -->1.6 and 0.2 points<!-- /n --> to the debt, because too few loans go bad: almost 10% of all loans in Greece, while really it was 27.8%. Before falling prices made debts heavier in the model, its debt was closer to the real one, but only because two misses made up for each other.
- **Tax** falls too much in Greece (7.9 points instead of 5.5) and somewhat too much in Spain, but less than a third as much as it really did in the United States. We haven't found out why.
- **Inequality** was far too strong at first (+19 points for Greece), because the model compared single workers and not households, and counted every dollar of profits. `household_sharing` and `profits_in_inequality` are chosen between Greece and Spain, so those two prove nothing. For Greece the target itself is unsure: inequality rose by 2.5 points at the World Bank, which divides a household's income by its members, but by only 1.4 at Eurostat, which takes into account that people who live together need less each. Both use the same survey. Eurostat names it after the year of the interviews, which ask for the income of the year before, so its 2009 to 2014 is compared with the World Bank's 2008 to 2013. The World Bank's handbook says that its year is the year of the income, and only then do the two move together from year to year. By the years as they are printed, Eurostat's rise is 1.0. In Spain the two are close (2.0 and 2.3). Measured by Eurostat's figure, the model makes inequality in Greece rise too much. No single `household_sharing` fits both countries then, so it stays at 0.15. In the United States, to which nothing was fitted, the model has a small rise where there was a small fall. Counting profits in full had another fault: when profits fell with GDP, the gap between rich and poor closed while many were still out of work. In Greece all income that isn't pay, profits among it, fell between 2008 and 2013 by 13% of the GDP of 2008 (ours, from `labour_share` and `gdp`), and published inequality still rose. One weakness: the rule was chosen in crises in which this income fell, and it also makes the gap smaller where profits rise, as in Germany.
- **The four newer crises fit nowhere, and say little about the job rules.** None of their 18 numbers that can be compared fits. Germany lost 0.3% of its jobs and Saudi Arabia 0.7%, so the model, which moves the economy through lost jobs, has almost nothing to work with there; its misses are the channels it lacks (hours in Germany, the exchange rate in Thailand, oil in Saudi Arabia), not tests of how jobs follow sales. Brazil and Thailand, with 2.3% and 1.8% of jobs lost, say a little more: GDP fell about three to four times as much as the model gives.
- **What is cut first can't be tested here.** Households cut restaurants, hotels and cars more than food and the doctor ([What is cut first](spending.md#what-is-cut-first)). The records of these crises have no sales or jobs by kind of business, so the only test is the slumps that the rule was read from, and that would be circular. The totals hardly move with the rule, because the jobs are made to follow the real ones.
- **Not compared:** homes, home loans and benefits, for which records are missing. The first year's figures are used where there are some, all others are of today.

The app calculates the same figures itself for "How it works" (`src/engine/compare.ts`), from the data in use. Repeat them here with `node scripts/build-data/compare-episodes.mjs`. The tables were measured again on 2026-12-30, with worry about jobs, with general government tax and spending; the notes say when each other figure was measured.

## In the code

- The crises and what was fitted: [`CRISES`](../../src/engine/compare.ts).
- The country in the first year: [`countryIn`](../../src/engine/compare.ts).
- Jobs that follow reality: [`followJobs`](../../src/engine/compare.ts), solved by [`findZero`](../../src/engine/compare.ts).
- The figures compared: [`compareCrisis`](../../src/engine/compare.ts), and the share out of work for long, [`longShare`](../../src/engine/compare.ts).
- The numbers on this page are measured again with [`compare-episodes.mjs`](../../scripts/build-data/compare-episodes.mjs).
