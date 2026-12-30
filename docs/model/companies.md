# Companies, output and GDP

## In plain words

The model doesn't simulate single firms. It groups companies into kinds of business, such as shops, building or banks. Each kind sells to households, to the state, to investors, abroad and to other businesses. When people spend less, every kind that sells to them sells less, and so do their suppliers. What companies make is the smaller of what customers ask for and what they can still make with the people left. GDP is what all of them make together.

Whether a lost job also loses what was made there depends on the dial "output kept". At 100%, companies make as much without the people they let go, and what they save in pay becomes profit, less the part that reaches prices ([What gets cheaper](money.md#what-gets-cheaper)). At 0%, a lost job takes with it everything that was made there, also what machines and buildings added, because they make nothing without people.

## Sales of each kind of business

At the start, each kind of business $s$ has its share of GDP, $\text{VA}_s$, and sells a known share to households (`sector_household_share`) and abroad (`sector_export_share`). It buys inputs from other kinds at home (`sector_inputs`); its sales are estimated as value added / (1 − inputs). What isn't sold to households, abroad or to other businesses goes to investment and the state. How much of it to which is our own estimate until the tables give it by kind of business: public offices, schools, health, care, hotels, restaurants and personal services sell nothing to investors, because by definition their work is no investment, so all that is left there is the state's. The other kinds share theirs in one proportion, so that investment gets its part of the whole. Where these kinds leave too little for that, investment gets all that is left of the others: in 90 of 181 countries, most of all in the Maldives, where investment is 43 points short of its part, and by 17 points in the United States (measured on 2026-12-30). That is most likely because machines are often imported and the work of the state hardly ever. What moves GDP is scaled to the full amount in any case.

A change in what households, investors or other countries want is passed on through what businesses buy from each other, round after round (60 rounds), and scaled so that GDP moves by exactly the part of that demand that is made at home. That gives a row for each buyer among households, $r_{b,s}$ (`byBuyer`), and sets of weights for the others, $b^I_s$ and $b^X_s$ (`byInvestment`, `byExports`), and `byState` for the state, which buys the same in every run so far. Each month:

$$
S_s = \max\Big(0,\ 1 + \sum_b \Delta C_b\,r_{b,s} + \frac{\Delta I}{I^0}\,b^I_s - x\,b^X_s\Big)
$$

- $S_s$: sales compared with the start (`sales`). $\Delta C_b$: what buyer $b$ spends less: each of the 8 groups, owners, and what everyone shares alike. Each buyer cuts extras first, so $r_{b,s}$ says how much the sales of $s$ move per dollar that buyer spends less, suppliers included (see [What is cut first](spending.md#what-is-cut-first)). $\Delta I$: change in what investors want, also by the central bank's rate (see below). $x$: share of exports that other countries no longer buy (`lostAbroad`, only in the world run).

Imports are taken out once, from the total: the table decides which businesses feel a loss, not how large it is. The state keeps buying as before.

No kind of business loses more than all its sales when nothing goes abroad: $b^X_s \le 1$. Where the weights say more, the mix of business in the data is too small for what the country exports, often because it is the median of similar countries (Taiwan's electronics are 2% of GDP with us and 23% in OECD TiVA). That kind loses all, and the rest falls on shops, the sales that are surely there, then on the others by their room. The sum $\sum_s \text{VA}_s\,b^X_s$ stays as it was, so GDP and the jobs lost abroad are the same in all; they sit partly in the wrong place. The run says so (`exportsOversold`: the share of exports moved and the kinds that lost all), and the app shows that the sources disagree, as for Turkmenistan and Guyana. In 35 of 180 countries more than 1% of exports is moved: Hong Kong 22%, Luxembourg 13%, Singapore 12%, Turkmenistan 6%, Taiwan 4%.

## What companies can make

Each kind of business employs people of every group, $J_{s,g}$, each worth their pay $y_g$. The shock takes a share of them:

$$
\text{less}_s = (1 - k)\,\frac{\sum_g J_{s,g}\,y_g\,L_g / J^0_g}{\sum_g J_{s,g}\,y_g}, \qquad
O_s = \min\big(S_s,\ \max(0,\ 1 - \text{less}_s + \text{more}_s + \text{grown}_s) - \text{undone}_s\big)
$$

- $k$: output kept, the dial (`scenario.outputKept`), 0 to 2. $L_g$: jobs of group $g$ lost to the shock so far (`shock`).
- $\text{more}_s$: new jobs drawn, by the same rule, weighted by what they pay: a job at the usual pay makes up for a lost one, a job at half the pay for half of one.
- $\text{grown}_s$: where companies sell more than at the start and hire for it, those people add too. People hired because pay fell don't: they stand in for machines.
- $\text{undone}_s$: what people leave undone because they fear for their jobs, at most 1% (`worry_output` times worry, see [Spending](spending.md)) of what people there make. Machines that took over a job don't worry.
- $O_s$: output compared with the start (`output`).

What all companies together can make ("What companies can produce") counts each person once. Some people whose place stands empty for lack of customers find work in a place that wasn't there at the start. They can't fill both:

$$
V = \min\Big(\sum_g E_g,\ \max\big(0,\ \sum_g (N_g + H_g) - \sum_g L_g\big)\Big), \qquad
\text{moved} = \min\Big(R,\ \frac{V}{\sum_g E_g} \sum_s \text{VA}_s\,\frac{\sum_g J_{s,g}\,y_g\,E_g / J^0_g}{\sum_g J_{s,g}\,y_g}\Big)
$$

- $E_g$: places of group $g$ that stand empty for lack of customers. $N_g$: people in new jobs drawn. $H_g$: people hired beyond the start because companies sell more. $V$: those of them whose old place still waits. As many as the shock put out of work ($\sum_g L_g$) are taken to come from there first.
- $R$: what companies could make beyond what they sell. Only places without customers stand empty, so $\text{moved}$ is taken from there and nothing that is sold goes missing. What worry leaves undone ($\text{undone}_s$) isn't counted for those places either. What is made, sold and earned doesn't change by it.

Above 100% kept, companies could make more than before. It then also costs less to make, and where the country's money is known most of that reaches prices ([What gets cheaper](money.md#what-gets-cheaper)). But the goods of one kind of business don't get cheaper than those of another, and what nobody buys is simply not made.

## Who works where

The survey's table of groups by kind of business is fitted to the published jobs of each group and of each kind of business. A group that a survey didn't find in a kind of business stays out of it. Only a kind of business the survey says nothing about gets the mix of the whole country.

## Investment

Companies invest by what they sell, and banks lend less once enough loans have gone bad:

$
x_t = \ln\!\big(\max(0.01,\ 1 + g)\big), \qquad \bar x_t = \bar x_{t-1} + \frac{x_t - \bar x_{t-1}}{T_I}, \qquad
p^{\text{sales}} = \varepsilon_I\, x_t + \omega_I\,(x_t - \bar x_t), \qquad
p^{\text{banks}} = -\,c \cdot 100 \cdot \max(0,\ B - \bar B), \qquad
\Delta I = I^0\,(e^{\,p} - 1)
$$

- $g$: change in GDP last month, as a share of GDP, without what the state's own new jobs make. $\varepsilon_I$: `investment_response_long`, the cut for good (1.20). $\omega_I$: `investment_response_wait`, what companies cut more while sales stand below their own slow average $\bar x$ (1.11), which follows them over $T_I$ = 48 months. Who waits invests later: after a fall the waiting part fades, and once sales recover it adds back.
- $B$: rise in the share of bad loans (see [Homes, loans and banks](homes.md)). $\bar B$: `credit_threshold` in points, divided by 100. $c$: `credit_tightening`.
- $p$: the sum of both pushes (and of a policy's tax on profits). $\Delta I$ is shared between them in proportion.
- The central bank's rate moves investment too, where a country has a central bank or follows another's (see [Money](money.md)). That part is added to $\Delta I$ on its own and doesn't compound with the others.

Both compound: each further step takes a share of what is left, so investment never falls to nothing. It didn't in reality either: among 159 countries since 1970, the worst fall within ten years was 36% in the median, 66% in Greece, and 80% to 95% only in war or when a state fell apart (World Bank, our calculation).

## Builders and their four buyers

What builders sell to final buyers, after households' own purchases, exports and other businesses, goes to four buyers by `construction_share_by_buyer`: new homes, repairs and improvements of homes, businesses, and the state. Only the businesses' part is in $I$ above, which is all investment less the other three. The other two that move are households':

$$
q \leftarrow q + \frac{\ln(1 + y) - q}{m}, \qquad
\bar q \leftarrow \bar q + \frac{q - \bar q}{w}, \qquad
\Delta H^{\text{new}} = H^{\text{new},0}\big(e^{\,\eta_N q + \eta_W (q - \bar q) + p^{\text{banks}}} - 1\big), \qquad
\Delta H^{\text{repair}} = H^{\text{repair},0}\big(e^{\,\eta_R q} - 1\big)
$$

- $y$: change in labour income last month, as a share of the start. $q$ follows it over $m$ months, the lag of `construction_cut_homes_new` (6).
- $\eta_N$: `construction_cut_homes_new` (1.03), the long run: homes in step with income. $\eta_W$: `construction_cut_homes_new_wait` (3.97), the part that waits: whoever puts off a home builds it later. It acts while income stands below $\bar q$, its slow average, which follows over $w$ months (`construction_homes_wait_months`, 84). All three come from 31 European countries, 1998-2024. In a crash of five years both parts together are about 4, as measured in Europe 2007-12.
- $\eta_R$: `construction_cut_homes_renovation` (0.91), from the same crash, checked against the United States and the United Kingdom. Repairs don't wait.
- Banks lend as much less for new homes as for businesses, by the same $p^{\text{banks}}$, so credit isn't counted twice. What they hold back from homes stands with credit in the (i), what households can't pay for with the step "homes".
- The state builds as before, because the model's state keeps its budget. `construction_cut_state` and `construction_cut_state_late` wait for a rule that cuts it, as `construction_cut_business` (2.26 per 1% of GDP) is evidence next to $\varepsilon_I$.

Each buyer's change reaches builders and, through what builders buy, makers of materials and the rest of their suppliers. New homes and repairs move GDP per dollar as investment does.

The crises of Spain and Ireland were a housing bubble bursting: building fell first and the job losses followed. A run starts from jobs that go, so it shows only a third of their fall in building (Spain 2007-13: construction jobs −23% in the run, −62% in reality; Ireland 2007-12: −19% and −65%). That would take a shock to building itself, not a stronger effect.

## GDP and profits

$$
\Delta \text{GDP} = \text{GDP}^0 \sum_s \text{VA}_s\,(S_s - 1) \;-\; \text{GDP}^0\sum_s \text{VA}_s\,(S_s - O_s) \;-\; \text{damage}
$$

The first part is what customers want less, the second what can't be made, the third what unrest destroys (see [Society](society.md)). What can't be made or is destroyed is missing for all buyers, in proportion to what they still want.

**It adds up twice.** GDP = pay + profits − subsidies, and GDP = spending of households + investment + state + exports − imports. Profits are GDP minus labour income, so they include taxes on products and the wear of machines. The only subsidy is the answer that pays a part of new hires: what the state pays there is in the profits, so pay and profits then come to more than GDP by exactly its cost, and the (i) of profits shows it as a step of its own. The steps under GDP in the (i) follow the second sum, so spending and investment there are the numbers shown for themselves. Part of what people and companies buy comes from other countries. If they buy less, less is imported, and that part of the fall isn't GDP: it stands as a step of its own that pushes the other way. What people in informal work make is part of GDP too. Their customers pay for it instead of buying at companies ([Who pays informal work](work.md#who-pays-informal-work)), so companies then sell less than all of GDP.

**Why.** The cut for good and the waiting part were measured within 37 European countries, 1998-2024, business investment on GDP and on GDP against its slow average, bad loans held apart so that credit isn't counted twice (`investment_response_long` 1.06 to 1.34, `investment_response_wait` 0.49 to 1.72, two standard errors). In the first year the two together are 2.3, above the 1.5 that was our judgement before (`investment_response`, now evidence only). Over seven real crises, investment misses by about 3.3 points instead of 4.0; GDP doesn't move. `credit_tightening` and `credit_threshold` are still our judgement, waiting for a study; they are among the effects that move results most (see [the range](ranges.md)). The rule for output was changed on 2026-12-29: before, a lost job took only its pay out of what could be produced, so companies without a single worker still made 45% of GDP. See [the decision](../decisions/output-kept.md).

## Example

<!-- example:companies -->
The United States, 10% of office jobs drawn as lost in 2027, spread evenly over the year, 80% of output kept, from the engine, in billions of dollars a year:

| | Month 12 | Month 60 |
| --- | --- | --- |
| What can be made | −54.8 | −36.7 |
| GDP | −177.6 (−0.58%) | −57.5 (−0.19%) |
| of that: households buy less | −114.8 | −22.6 |
| investment | −74.2 | −19.5 |
| less imported | +22.4 | +1.9 |
| Profits | +21.1 | +185.0 |
| of that: pay saved | +198.9 | +244.4 |
| sales lost | −177.9 | −59.4 |

With 80% kept, companies can still make more than customers want, so GDP falls only by what they don't buy. Profits rise, because companies save more in pay than they lose in sales. Bad loans rise by 0.5 points, below the threshold of 1 point, so banks don't lend less.
<!-- /example -->

## What it leaves out

- One firm for each kind of business: who goes bankrupt, and what happens in one town or region.
- Rent that owners are counted as paying themselves is cut like other spending, so real estate takes a part of the loss that other businesses, with far more jobs, should feel. Leaving out 70% of it everywhere (our assumption), with 20% of all jobs lost over ten years, GDP falls by 0.11 points more in the United States and by 0.1 or less in Germany, Spain, India and Brazil, but the jobs lost as a result of others are 5 to 9% more.
- Sales are estimated as value added / (1 − inputs), which is a little too low for factories that buy much abroad.
- Prices of single goods: prices move only as a whole ([Money](money.md)). They fall when companies save pay, but not more where more is saved, so buyers don't turn to what got cheapest.
- Loans to companies, except those on offices.

## In the code

- The tables of the kinds of business: [`prepareSectors`](../../src/engine/model/start.ts) and [`jobsBySector`](../../src/engine/model/start.ts).
- Investment: [`beginDemand`](../../src/engine/model/demand.ts).
- Sales, output, GDP and profits: [`beginOutput`](../../src/engine/model/output.ts), with the rule by which a kind of business makes what it sells in [`industriesOf`](../../src/engine/model/industries.ts) (the "standard" industry).
