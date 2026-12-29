# The model as equations

This page writes the rules of the model down as equations and says, for each, why it must hold. A rule is one of three kinds:

- **Identity**: true by counting or by the national accounts, whatever any study finds. If the code breaks one, the code is wrong.
- **Evidence**: its form or size comes from a study, named by its effect ID in `data/effects`.
- **Judgement**: our own choice, where no study can or did give it. It has a low and a high like any effect.

Every rule here has a proof in [`src/engine/proofs/`](../../src/engine/proofs/) with the same label (C1, L3, …). The proofs run on real countries from `public/data` and on scenarios drawn by a seeded generator (`drawCase` in [cases.ts](../../src/engine/proofs/cases.ts)), so a failing proof names the seed and the scenario, and anyone can run it again. They are part of `npm test` and take about 35 seconds on one core.

A rule that the code breaks is a finding: its smallest case, the theory and the place in the code go on the task board, and the architect mends the code. Until then its proof is marked as an open fault (`it.fails`), so that everything else stays green and the fault stays visible. When the code is mended, the marked proof fails and the mark comes off. No expectation is bent to fit the code.

This page covers what is proved so far: counting, limits and the money block. The blocks (labour, money, society, debts, the world) follow, one landing each.

## Symbols

Months are $m = 0, 1, dots, M$. Entry $0$ is the state before the first month. A superscript $0$ is the value at the start, which is also the baseline: without a shock nothing moves.

| Symbol | Meaning | Unit |
| --- | --- | --- |
| $g in G$ | the eight labour groups | |
| $P_{n,m}$ | people in node $n$ (a group or a place) at the end of month $m$ | people |
| $F_{a 	o b, m}$ | people who move from node $a$ to node $b$ during month $m$ | people |
| $N$ | everyone in the model: all who work or look for work at the start | people |
| $E_m = sum_{g} P_{g,m}$ | people working, informal work included | people |
| $U_m = P_{	ext{benefits},m} + P_{	ext{noIncome},m}$ | out of work and looking | people |
| $u_m$ | unemployment rate | share |
| $s_{g,y}$ | share of group $g$'s starting jobs drawn as lost in year $y$, as the engine uses it (`effectiveShares`) | share a year |
| $L_m$ | jobs lost to the drawn shock so far | people |
| $Y_m$ | GDP | US dollars a year |
| $W_m$ | labour income | US dollars a year |
| $Pi_m$ | company profits, taxes on products included | US dollars a year |
| $S_m$ | subsidies to companies (only the state's help with pay when hiring is made cheaper) | US dollars a year |
| $C_m$, $I_m$ | household spending, investment | US dollars a year |
| $T_m$, $T^k_m$ | all taxes; taxes of kind $k$ (pay, spending, profits) | US dollars a year |
| $R_m$ | all income of the state | US dollars a year |
| $X_m$ | all spending of the state | US dollars a year |
| $B_m = R_m - X_m$ | balance of the state | US dollars a year |
| $D_m$ | public debt over the first year's GDP | share of $Y^0$ |
| $r$, $pi^e$ | interest on the state's debt (`interest_rate_debt`), inflation expected (`inflation_expected`) | share a year |
| $f_{q,m}$ | share of all income that goes to fifth $q$ | share |

## Counting

These are identities. They hold in every month of every run, for every country and every scenario.

**C1. Nobody appears or vanishes.** Each person is in exactly one node, as a whole person:

$$
P_{n,m} in mathbb{N}, qquad sum_n P_{n,m} = N quad 	ext{for all } m.
$$

**C2. Stocks change by flows.** A gross flow is never negative, and a node changes by what flows in less what flows out:

$$
F_{a	o b,m} ge 0, qquad P_{n,m} = P_{n,m-1} + sum_a F_{a	o n,m} - sum_b F_{n	o b,m}.
$$

**C3. People working are the people in the groups**: $E_m = sum_g P_{g,m}$.

**C4. Unemployment is out of work over the workforce.** Those who stopped looking, fell ill, live from crime or died are not in the workforce:

$$
u_m = rac{U_m}{E_m + U_m}.
$$

**C5. Parts add up to their whole.** The occupations at the top of a group add up to the group, and the people of all kinds of business add up to $E_m$.

**C6. Exactly what was drawn is lost.** At the end of year $k$ of the run, with $P_{g,0}$ the start:

$$
L_{12k} = sum_g P_{g,0} sum_{y < k} s_{g,y}
$$

up to one person of rounding per group and month. *Exception, by design:* when the state shares the work (`shortTime`), some of those jobs are kept on shorter hours, so then $L_{12k}$ is at most the right side.

**C7. GDP by income.** What is produced is paid out as pay or kept as profit. A subsidy is income of companies that nobody produced, so it is taken out again, as in the national accounts (SNA 2008, GDP = compensation + operating surplus + taxes on products − subsidies):

$$
Y_m = W_m + Pi_m - S_m.
$$

**C8. GDP by spending.** $Y = C + I + G + X - M$. The parts of a change in GDP that the (i) shows as household spending and investment are the same numbers as those series:

$$
Delta Y_mig|_{C} = C_m - C^0, qquad Delta Y_mig|_{I} = I_m - I^0.
$$

The state's own purchases stay as at the start, so $G$ adds nothing.

**C9. Causes add up.** Every series $Z$ is its start plus the parts that pushed it: $Z_m - Z^0 = sum_c Delta Z_{c,m}$.

**C10. Taxes move with their kinds**: $T_m - T^0 = sum_k (T^k_m - T^{k,0})$ + the change of other income.

**C11. The balance is income less spending**: $B_m = R_m - X_m$, with $X$ the sum of welfare, health, police and prisons, interest, the rest and the cost of a policy.

**C12. The deficit is the change in debt.** The balance is a yearly rate, so a month adds a twelfth of its change:

$$
D_m - D_{m-1} = -rac{B_m - B^0}{12,Y^0}, qquad D_0 = D^0.
$$

Only the change in the balance moves the debt: the baseline is held still, so a deficit at the start is part of the start.

**C13. Interest is the real rate on the new debt.** Debt at the start costs what it costs; new debt costs the real rate, because the model has no rising prices to make up for the rest of the interest:

$$
X^{	ext{interest}}_m - X^{	ext{interest},0} = r_{	ext{new}},(D_{m-1} - D^0),Y^0, qquad
r_{	ext{new}} = rac{1 + r}{1 + pi^e} - 1  	ext{ where } pi^e 	ext{ is known, else } r.
$$

The rule for $r_{	ext{new}}$ is a judgement (see [The state](state.md)); that interest follows from it is an identity.

**C14. Fifths share all income**: $f_{q,m} ge 0$ and $sum_q f_{q,m} = 1$.

**C15. Nothing counted falls below zero.** Counts of people, GDP, spending, investment, pay, capacity, taxes on pay, spending and profits, every cost, and the losses to crime are at least 0. Unemployment, empty offices, mortgages and loans in arrears, the Gini and the chance of unrest lie in $[0, 1]$, and the chance of unrest lies within its own range. *Not here:* jobs lost as a result of others ($	ext{jobsLostKnockOn}$) are net: where customers spend more they bring jobs back, and the count falls below zero.

**C16. Taxes are part of the state's income**: $T^0 le R^0$, so that the state's other income is not below zero.

## Limits

What the model must give at its edges, where the answer is known without any effect.

**L1. No shock gives exactly the start**, in every country, whatever the output dial and the years: $Z_m = Z^0$ for every series, no flow, no unrest drawn. The model compares a country with itself, so without a cause there is no change. Identity.

**L2. Same input, same run.** Deterministic: the scenario, the data and the seed decide everything. Identity.

**L3. The seed only draws example times of unrest.** The money series use the expected damage of unrest, so another seed changes no series. Identity.

**L4. The calendar is no cause.** The baseline has no growth, inflation or ageing, so the same scenario a few years later gives the same run, to the last bit. Identity (of the flat baseline, which is a judgement: see [MODEL.md](../MODEL.md#what-is-held-still)).

**L5. No economies of scale.** A country twice as large, with every count doubled (workforce, employment, population, GDP, firms, households paid cash) and every share, rate and amount per person the same, gives the same shares, the same averages and twice every total. Whole people round, so a count may differ by one person a group and month. Identity of a model without fixed costs.

**L6. The response is smooth at the start.** With $R(arepsilon) = Delta Z(2arepsilon) / Delta Z(arepsilon)$ for an even shock $arepsilon$ a year to every group,

$$
lim_{arepsilon 	o 0} R(arepsilon) = 2.
$$

A kink at the start would leave $R$ at a distance from 2. Curvature (the wage curve is a power, taxes on pay follow pay to the power `tax_elasticity`) makes $R(arepsilon) - 2$ shrink in proportion to $arepsilon$, so the proof asks that halving $arepsilon$ nearly halves the distance. In Japan the curvature is the largest of the six countries tried: $R(0.001) = 1.95$ for GDP after three years.

## Where the model ends

Proofs in [beyond.test.ts](../../src/engine/model/beyond.test.ts). For a figure $z$ with a move $d_z$ from the last year $t_0$ before a crisis $c$ to a year $t$ of it,

$
\bar d_z = \max_{c,\; t_0 < t \le t_1} d_z(c, t),
$

over the crises of [crises.ts](../../src/engine/crises.ts), and only where every crisis has records of $z$. A run is beyond $z$ from the first month $m$ with $d_z(m) > \bar d_z$, where $d_z(m)$ is measured against the start, except for state debt, a stock: there $d_D(m) = D_m - \min_{m - 12(t - t_0) \le k \le m} D_k$, the largest rise over at most as long as the crisis took. Judgement: a slow rise over many years is no faster than what was measured, and its height alone was never compared.

**B1. Each limit equals the record.** $\bar d_z$ is recomputed in the test from the rows of `data/episodes` it names, by its own formula, and no crisis and year moved further. Identity. The moves: jobs $(E_{t_0} - E_t) / W_{t_0}$; unemployment $u_t - u_{t_0}$; GDP $1 - Y_t / Y_{t_0}$; household spending $1 - c_t Y_t / (c_{t_0} Y_{t_0})$ with $c$ its share of GDP; state debt $D_t - D_{t_0}$ in shares of GDP; pay $1 - (w_t / w_{t_0}) / \prod (1 + \pi)$; prices $|\pi_t - \pi_{t_0}|$; bad loans $\ell_t - \ell_{t_0}$.

**B2. A figure some crisis has no records of gets no limit**, rather than a smaller one: pay, prices and bad loans today. Judgement: the largest move of the other crises would understate what was seen.

**B3. The list is earliest first, each entry above its limit, and the one for jobs is the month of `Run.beyond`.** Identity of the code.

## Money

Direction and bounds of the money block: what companies make, GDP and the loop of spending and jobs. Proofs in [money.test.ts](../../src/engine/proofs/money.test.ts).

**M1. What companies make is at most what they can make.** With $\bar O$ the capacity and $O^{\text{state}}$ what the state's own new jobs make (only with the answer "the state hires"), which no company makes:

$
Y_m - O^{\text{state}}_m \le \bar O_m.
$

Identity: output is the smaller of what is asked and what can be made ([Companies](companies.md)). So under that answer GDP can stand above "what companies can produce", by the state's output; the (i) of that chart should say so.

**M2. Investment never falls to nothing, sales never below zero**: $I_m > 0$, $S_{s,m} \ge 0$. Identity of the compounding rule $\Delta I = I^0(e^{p} - 1)$.

**M3. More jobs lost never raise GDP while output kept is at most 1.** For a loss $\lambda s$ with $\lambda \in \{\tfrac12, 1, \tfrac32\}$, no new jobs and no answer:

$
k \le 1 \implies Y_m(\lambda) \le Y^0, \qquad \bar O_m(\lambda) \le \bar O^0, \qquad \lambda_1 < \lambda_2 \implies Y_m(\lambda_2) \le Y_m(\lambda_1).
$

Not an identity: a lost job takes what it made (for $k < 1$) and the pay its people spent; the pay saved becomes profit, of which owners spend $\omega\,\mu_{10}$ = 0.25 a dollar (`profit_payout` × `mpc_by_band`). If the jobless cut their spending by less than that share of their pay, spending could rise. With the effects as they are (`consumption_drop_no_income` and the rest), it holds in every case tried. If an effect changes and it fails, that is the reason to look at first.

**M4. The loop settles.** Each round of the loop passes on a share below 1 of the round before, because people spend only part of a lost dollar, part of it is imported and part taxed. So after a shock that ends, every flow converges: in the last of 15 years a series moves by at most 2% of its largest change, or by less than it did five years before. Stocks are not asked to settle: debt keeps the sum of what flowed, and the balance includes interest on it, so the primary balance $B_m + (X^{	ext{interest}}_m - X^{	ext{interest},0})$ is checked instead. Where people find work slowly, pay and spending still creep a decade on: in South Africa, with twice the output kept, GDP moves by 0.0004% of the start a year after 14 years, down from 0.0015% after 9.

## Open findings

| | Rule | Smallest case | Where | Status |
| --- | --- | --- | --- | --- |
| F1 | C14, L1 | Lithuania, no shock: the fifths start at the published shares, which add up to 1.0002, and from month 1 they are divided by their sum, so they jump | `Distribution` in [distribution.ts](../../src/engine/model/distribution.ts): entry 0 is not divided by the sum | open |
| F2 | C7 | the United States, 3% of every group a year for three years, cheaper hiring: pay + profits exceed GDP by exactly the policy's cost, 0.06% of GDP | the subsidy is counted in profits, as it should be; the pages say GDP = pay + profits | the code agrees with the national accounts; [Companies](companies.md) should say "less subsidies" |
| F3 | C15 | Lithuania, seed 1 of the proofs: jobs lost as a result are −3 in month 2 | the series is net of jobs that customers bring back | the app should say "gained" below zero, or the series be split |
| F4 | C16 | at the start, taxes by kind exceed the state's income by 68% in Costa Rica, 45% in Guinea, 41% in Bolivia, 19% in Tunisia, 15% in Morocco, 14% in Barbados and Guatemala, 5% in Togo, 3% in Jamaica | the sources of taxes by kind and of the state's income don't cover the same parts of the state; [start.ts](../../src/engine/model/start.ts) takes both as they are | closed: taxes are now counted for the same part of the state as its income, in [countries_state_taxes.csv](../../data/facts/countries_state_taxes.csv), with the commit "Facts: taxes counted for the same part of the state as its income, spending and balance" |
| F5 | M1 | any run with the answer "the state hires" (Pakistan, seed 10 of the proofs: GDP 0.16% above capacity in month 84) | capacity counts companies only, GDP also what the state's new jobs make | the code is right; the (i) of capacity should say so |

## The scenario builder

The form of `drawScenario` ([SCENARIOS.md](../SCENARIOS.md#1-one-scenario-builder)), confirmed with changes on 2026-12-29. For occupation $o$ in year $t$, $e_o$ its `automation_exposure`, $w_o$ its share of its group's jobs:

$$
C_t = C_{t-1},(1 + g)^{[t le t_{	ext{stop}}]},J^{[t = t_{	ext{jump}}]}, qquad C_{t_0} = 1
$$

$$
R_{o,t} = 1 - (1 - e_o)^{C_t}, qquad
U_{o,t} = U_{o,t-1} + k,(R_{o,t} - U_{o,t-1}), qquad k = 1 - 2^{-1/h}, qquad U_{o,t_0 - 1} = 0
$$

$$
U^{	ext{all}}_{o,t} = 1 - (1 - U^{	ext{AI}}_{o,t})(1 - U^{	ext{robots}}_{o,t}), qquad
s_{g,t} = d sum_{o in g} w_o,ig(U^{	ext{all}}_{o,t} - U^{	ext{all}}_{o,t-1}ig)
$$

- $C_t$: what AI can do, today 1. $g$: growth a year, $J$: the jump. The player's dials.
- $R_{o,t}$: the share of the tasks of $o$ that AI can do. $h_o$: the share of its tasks that need hands, which software can't reach (our judgement, in `src/scenario/judgements.ts`). Each step of ability takes the same share of the tasks still within reach, so $R = e_o$ today for every $h_o$, it rises with ability and exposure and stays below $1 - h_o$. With $h_o = 0$ it is $1 - (1 - e_o)^{C_t}$. It needs $e_o \le 1 - h_o$, or the power of a negative number is not defined. Judgement. Proposed by the builder on 2026-12-29 and accepted: better software alone would otherwise reach half of a driver's tasks.
- $U_{o,t}$: the share in use, beyond what the start year already has. $h$: years until half of what AI can do is in use, the player's dial. Each year closes the share $k$ of the gap, so with $R$ fixed half is reached after $h$ years. Real adoption is S-shaped (slow, fast, slow); this form is fastest in the first year. Judgement, to be replaced by a diffusion form with the same dial if the research finds one.
- Software and robots never do the same task twice: robots reach only the tasks that need hands, at most $h_o$, so the two shares add up to at most 1.
- The ILO score $e_o$ is read as the share of tasks that AI can do today. No published step from score to share was found; the ILO says itself that exposure is not automation. A factor on $e_o$ would be the same as a lower ability today, which the growth dial already covers. Judgement (its record is named ai score as share in `src/scenario/judgements.ts`: 1, from 0.3 to 1).
- $d$: the part of the time saved that costs jobs, the player's dial. $s_{g,t}$ is the scenario's `lost` share.
- The losses are work that machines now do, so the scenario keeps output: `outputKept` is at least 1. Below 1 would count the loss twice.
- Inside a group the engine splits the losses by its own rule (`lossesWithin` set to exposure), not by $U_{o,t}$.

What its proofs will hold: $0 le U le R < 1$; $U$ and $R$ never fall; $sum_t s_{g,t} le d le 1$; with no growth after the start the losses still come but shrink every year; with $h 	o infty$ or $d = 0$ nothing is lost; the same answers give the same scenario.
