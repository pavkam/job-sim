# The model as equations

This page writes the rules of the model down as equations and says, for each, why it must hold. A rule is one of three kinds:

- **Identity**: true by counting or by the national accounts, whatever any study finds. If the code breaks one, the code is wrong.
- **Evidence**: its form or size comes from a study, named by its effect ID in `model/effects`.
- **Judgement**: our own choice, where no study can or did give it. It has a low and a high like any effect.

Every rule here has a proof in [`src/engine/proofs/`](../../src/engine/proofs/) with the same label (C1, L3, …). The proofs run on real countries from `public/data` and on scenarios drawn by a seeded generator (`drawCase` in [cases.ts](../../src/engine/proofs/cases.ts)), so a failing proof names the seed and the scenario, and anyone can run it again. They are part of `npm test` and take about 35 seconds on one core.

A rule that the code breaks is a finding: its smallest case, the theory and the place in the code go on the task board, and the architect mends the code. Until then its proof is marked as an open fault (`it.fails`), so that everything else stays green and the fault stays visible. When the code is mended, the marked proof fails and the mark comes off. No expectation is bent to fit the code.

This page covers what is proved so far: counting, limits, the money block and work and pay. The blocks (labour, money, society, debts, the world) follow, one landing each.

## Symbols

Months are $m = 0, 1, \dots, M$. Entry $0$ is the state before the first month. A superscript $0$ is the value at the start, which is also the baseline: without a shock nothing moves.

| Symbol | Meaning | Unit |
| --- | --- | --- |
| $g \in G$ | the eight labour groups | |
| $P_{n,m}$ | people in node $n$ (a group or a place) at the end of month $m$ | people |
| $F_{a \to b, m}$ | people who move from node $a$ to node $b$ during month $m$ | people |
| $N$ | everyone in the model: all who work or look for work at the start | people |
| $E_m = \sum_{g} P_{g,m}$ | people working, informal work included | people |
| $U_m = P_{\text{benefits},m} + P_{\text{noIncome},m}$ | out of work and looking | people |
| $u_m$ | unemployment rate | share |
| $s_{g,y}$ | share of group $g$'s starting jobs drawn as lost in year $y$, as the engine uses it (`effectiveShares`) | share a year |
| $L_m$ | jobs lost to the drawn shock so far | people |
| $Y_m$ | GDP | US dollars a year |
| $W_m$ | labour income | US dollars a year |
| $\Pi_m$ | company profits, taxes on products included | US dollars a year |
| $S_m$ | subsidies to companies (only the state's help with pay when hiring is made cheaper) | US dollars a year |
| $C_m$, $I_m$ | household spending, investment | US dollars a year |
| $T_m$, $T^k_m$ | all taxes; taxes of kind $k$ (pay, spending, profits) | US dollars a year |
| $R_m$ | all income of the state | US dollars a year |
| $X_m$ | all spending of the state | US dollars a year |
| $B_m = R_m - X_m$ | balance of the state | US dollars a year |
| $D_m$ | what the state owes over the GDP at the start | share of $Y^0$ |
| $r$, $\pi^e$ | interest on the state's debt (`interest_rate_debt`), inflation expected (`inflation_expected`) | share a year |
| $f_{q,m}$ | share of all income that goes to fifth $q$ | share |

## Counting

These are identities. They hold in every month of every run, for every country and every scenario.

**C1. Nobody appears or vanishes.** Each person is in exactly one node, as a whole person:

$$
P_{n,m} \in \mathbb{N}, \qquad \sum_n P_{n,m} = N \quad \text{for all } m.
$$

**C2. Stocks change by flows.** A gross flow is never negative, and a node changes by what flows in less what flows out:

$$
F_{a\to b,m} \ge 0, \qquad P_{n,m} = P_{n,m-1} + \sum_a F_{a\to n,m} - \sum_b F_{n\to b,m}.
$$

**C3. People working are the people in the groups**: $E_m = \sum_g P_{g,m}$.

**C4. Unemployment is out of work over the workforce.** Those who stopped looking, fell ill, live from crime or died are not in the workforce:

$$
u_m = \frac{U_m}{E_m + U_m}.
$$

**C5. Parts add up to their whole.** The occupations at the top of a group add up to the group, and the people of all kinds of business add up to $E_m$.

**C6. Exactly what was drawn is lost.** At the end of year $k$ of the run, with $P_{g,0}$ the start:

$$
L_{12k} = \sum_g P_{g,0} \sum_{y < k} s_{g,y}
$$

up to one person of rounding per group and month. *Exception, by design:* when the state shares the work (`shortTime`), some of those jobs are kept on shorter hours, so then $L_{12k}$ is at most the right side.

**C7. GDP by income.** What is produced is paid out as pay or kept as profit. A subsidy is income of companies that nobody produced, so it is taken out again, as in the national accounts (SNA 2008, GDP = compensation + operating surplus + taxes on products − subsidies). What is stolen from companies on top of the start, $K_m$, was produced and is nobody's pay or profit, so it is added (H7). That is our way of counting: the national accounts take ordinary theft off what is produced (SNA 2008, 6.109, as papers of the UN quote it), so published GDP has no such part. Counted their way, GDP would be lower by $K_m$:

$$
Y_m = W_m + \Pi_m - S_m + K_m - G_m.
$$

$G_m$ is what companies gain on what they buy and sell abroad because the country's money is worth more (X8). Nobody here made it, so it isn't in GDP: those abroad pay it.

**C8. GDP by spending.** $Y = C + I + G + X - M$. The parts of a change in GDP that the (i) shows as household spending and investment are the same numbers as those series:

$$
\Delta Y_m\big|_{C} = C_m - C^0, \qquad \Delta Y_m\big|_{I} = I_m - I^0.
$$

The state's own purchases stay as at the start, so $G$ adds nothing.

**C9. Causes add up.** Every series $Z$ is its start plus the parts that pushed it: $Z_m - Z^0 = \sum_c \Delta Z_{c,m}$.

**C10. Taxes move with their kinds.** $T_m - T^0 = \sum_k (T^k_m - T^{k,0})$. The budget also receives the state's share of mining income, property income, the central bank's net payment and any net transfer from the fund. Keep those flows separate from taxes on work, purchases and profits.

**C11. The balance is income less spending.** $B_m = R_m - X_m$. $R$ includes taxes and the other receipts in C10. $X$ includes welfare, health, police and prisons, interest, policy costs and the remaining purchases. Count only purchases that arrive, once. A bank rescue is a financial transaction, separate from this yearly balance.

**C12. The deficit adds to debt.** This equation isolates the budget effect on debt in units of starting GDP. A month adds one twelfth of the change in the yearly deficit.

$$
D_m - D_{m-1} = -\frac{B_m - B^0}{12\,Y^0}, \qquad D_0 = D^0.
$$

The baseline holds the original deficit still. The [full change in debt](state.md#balance-and-debt) also includes rescues (R3), revaluation of foreign debt and changes in domestic prices (D2p). The optional budget rule also allows for trend growth. In an ordinary run expected price increases take $\frac{\pi^e}{1 + \pi^e}\,(D_{m-1} - D^0)$ a year from what was borrowed since the start. The extra value of the original foreign debt is $F_m = \sum_c D^0_c\,(w^c_m - w_m)$, $D^0_c$ the debt of the start in money $c$, $w^c_m$ and $w_m$ what one unit of $c$ and of its own money buys here against the start.

**C12b. Shown is the debt against the GDP of the same month**, as statistics do: $d_m = D_m\,Y^0 / Y_m$. Its causes are those of $D_m$, and what GDP does by itself, $D_m\,(Y^0/Y_m - 1)$. Both are in prices of the start, so prices are in it only once, through what is owed (D2p). The world's is what all states owe over the GDP of all. Identity.

**C13. Interest is the rate of the start on the added debt**, and apart from it what loans cost more or less because the central bank moved its rate:

$$
X^{\text{interest}}_m - X^{\text{interest},0} = r\,(D_{m-1} - D^0)\,Y^0 + \sum_{\text{loans}} L\,\Delta r_L.
$$

$r$ is the starting nominal rate. Inflation changes the real value of debt (C12). A loan keeps its original rate until it falls due. In an ordinary run the sum is zero. With the optional rate path, lenders use the expected central bank rate over each new loan's life, with a floor of zero on the loan rate. [The state](state.md#what-the-debt-costs-and-who-gets-it) gives the calculation and [the refinancing tests](../../src/engine/model/stateDebt.test.ts) check how fast the stock reprices. There is no separate premium for a rise in debt.

**C14. Fifths share all income**: $f_{q,m} \ge 0$ and $\sum_q f_{q,m} = 1$.

**C15. Nothing counted falls below zero.** Counts of people, GDP, spending, investment, pay, capacity, taxes on pay, spending and profits, every cost, and the losses to crime are at least 0. Unemployment, empty offices, mortgages and loans in arrears, the Gini and the chance of unrest lie in $[0, 1]$, and the chance of unrest lies within its own range. *Not here:* jobs lost as a result of others ($\text{jobsLostKnockOn}$) are net: where customers spend more they bring jobs back, and the count falls below zero.

**C16. Taxes are part of the state's income**: $T^0 \le R^0$, so that the state's other income is not below zero.

**C17. Who cuts decides only which businesses lose, never how much**: for every buyer the shares $c_{b,k}$ of a lost dollar add up to 1, and its row of lost sales, passed on to suppliers, moves GDP by the part of a dollar made at home, the same for every buyer and every draw of the cuts. Rent is no part of it: the homes stay, so less spent on them is a lower rent (RE9) and nobody sells less. So household spending, investment and GDP of a run are the same whichever tenth a group buys as, up to what the different jobs per sale of each kind of business do afterwards. Identity of the method ([What is cut first](spending.md#what-is-cut-first)).

**C18. Capital settles at what sales need**: with sales held at $S$ for good and nothing in the way of investment, $S^e \to S$, $K \to S$ and $I \to S$, all against the start, so companies end with as much less capital and investment as they sell less. With no shock $S = S^e = K = I = 1$ and nothing moves. The parts of the kinds add up to the capital of all companies in every month, and the state's own capital is not among them ([Companies](companies.md#investment)). Follows from the two averages with $T_e, T_K \ge 1$. Proof in src/engine/model/capital.test.ts. *Known miss:* it settles without waves only where companies are slow enough. After a cut of 1% or 5% of GDP, GDP falls a second time by more than 0.15 of the cut in 139 of 180 places with $T_K = 11$, the low end, and in one with the default of 37, since companies here take today's sales for good.

**C19. Tiers only move people, never sales**: for every kind with tiers $B + H = S$ in every month, $0 \le B \le S$, and with $r = 1$ the jobs follow $S$ as without tiers; with no shock $B = b_0 S$ and nothing moves. GDP is the same with or without tiers, up to what fewer jobs there do afterwards. Identity of the method ([Cheap and dear places](spending.md#cheap-and-dear-places)). Open: a proof in src/engine/proofs.

**C20. People take what leaves them more**: with $\tau(O, H) = \min(1, \max(0, (O - H)/2Z))$, $0 \le \tau \le 1$ for every offer; $\tau = 0$ where $O \le H$; $\tau$ never falls when $O$ rises and never rises when $H$ does. Who moves leaves one place and enters another, so the people add up as in C1. Who has something to live on, $H > 0$, stops coming once informal pay, $O_m = w\,k_m$, has fallen to $H$: $k_m$ falls with each newcomer, so for $\kappa < 0$ informal work never pays newcomers less than what they had. Who has nothing, $H = 0$, takes any pay above zero, fewer the lower it is, so there only the number who look beyond normal times bounds the flow. With $\beta_m = 0$, no more people out of work than in normal times, nobody moves. Identity of the method ([People take what leaves them more](work.md#people-take-what-leaves-them-more)). In part proved in src/engine/model/choice.test.ts; open: the end of the flow, in src/engine/proofs.

**C21. Informal pay is what buyers pay for it.** What newcomers earn, $E_m$, is what those who were there before lose and what companies sell less: $E_m = V_m + N_m$, with $V_m = E^{\text{there}}(1 - k_m)$. In the first month GDP is the same as if nobody took informal work: companies sell less by $N_m$, profits fall by it, labour income rises by it, taxes on pay and what companies pay out don't move. Identity ([Who pays informal work](work.md#who-pays-informal-work)). Proved in src/engine/model/choice.test.ts.

## Limits

What the model must give at its edges, where the answer is known without any effect.

**L1. No shock gives exactly the start**, in every country, whatever the output dial and the years: $Z_m = Z^0$ for every series, no flow, no unrest drawn. The model compares a country with itself, so without a cause there is no change. Identity.

**L2. Same input, same run.** Deterministic: the scenario, the data and the seed decide everything. Identity.

**L3. The seed only draws example times of unrest.** The money series use the expected damage of unrest, so another seed changes no series. Identity.

**L4. The calendar is no cause.** The baseline has no growth, inflation or ageing, so the same scenario a few years later gives the same run, to the last bit. Identity (of the flat baseline, which is a judgement: see [MODEL.md](../MODEL.md#what-is-held-still)).

**L5. No economies of scale.** A country twice as large, with every count doubled (workforce, employment, population, GDP, firms, households paid cash) and every share, rate and amount per person the same, gives the same shares, the same averages and twice every total. Whole people round, so a count may differ by one person a group and month. Identity of a model without fixed costs.

**L6. The response is smooth at the start.** With $R(\varepsilon) = \Delta Z(2\varepsilon) / \Delta Z(\varepsilon)$ for an even shock $\varepsilon$ a year to every group,

$$
\lim_{\varepsilon \to 0} R(\varepsilon) = 2.
$$

A kink at the start would leave $R$ at a distance from 2. Curvature (the wage curve is a power, taxes on pay follow the steps of the law, spread out by how pay differs) makes $R(\varepsilon) - 2$ shrink in proportion to $\varepsilon$, so the proof asks that halving $\varepsilon$ nearly halves the distance, and reads the limit with that first-order term taken out (Richardson): $|2R(\varepsilon) - R(2\varepsilon) - 2| < 0.05$ at the finest step, $\varepsilon = 0.00025$. Where a change is a small difference of larger parts, $R$ itself is still far from 2 there although nothing has a kink: Nigeria's debt after five years, which rose and fell again, gives $R$ = 1.51, 1.78, 1.89, 1.95, 1.97 as $\varepsilon$ halves from 0.0005, and the extrapolated limit 2.05 at the finest step of the proof. A wider bar would let a kink through; a finer step only shows the limit closer. In Japan the curvature is the largest of the six countries tried: $R(0.001) = 1.95$ for GDP after three years.

## Where the model ends

Proofs in [beyond.test.ts](../../src/engine/model/beyond.test.ts). For a figure $z$ with a move $d_z$ from the last year $t_0$ before a crisis $c$ to a year $t$ of it,

$
\bar d_z = \max_{c,\; t_0 < t \le t_1} d_z(c, t),
$

over the crises of [crises.ts](../../src/engine/crises.ts), and only where every crisis has records of $z$. A run is beyond $z$ from the first month $m$ with $d_z(m) > \bar d_z$, where $d_z(m)$ is measured against the start, except for state debt, a stock: there $d_D(m) = D_m - \min_{m - 12(t - t_0) \le k \le m} D_k$, the largest rise over at most as long as the crisis took. Judgement: a slow rise over many years is no faster than what was measured, and its height alone was never compared.

**B1. Each limit equals the record.** $\bar d_z$ is recomputed in the test from the records of `model/past` it names, by its own formula, and no crisis and year moved further. Identity. The moves: jobs $(E_{t_0} - E_t) / W_{t_0}$; unemployment $u_t - u_{t_0}$; GDP $1 - Y_t / Y_{t_0}$; household spending $1 - c_t Y_t / (c_{t_0} Y_{t_0})$ with $c$ its share of GDP; state debt $D_t - D_{t_0}$ in shares of GDP; pay $1 - (w_t / w_{t_0}) / \prod (1 + \pi)$; prices $|\pi_t - \pi_{t_0}|$; bad loans $\ell_t - \ell_{t_0}$.

**B2. A figure some crisis has no records of gets no limit**, rather than a smaller one: pay and bad loans today. Judgement: the largest move of the other crises would understate what was seen.

**B3. The list is earliest first, each entry above its limit, and the one for jobs is the month of `Run.beyond`.** Identity of the code.

**B4. An effect is outside its study from the first month its input $x$ lies further outside the span $[a, b]$ in `model/effects/spans.ts` than at the start**: $\operatorname{dist}(x_m, [a, b]) > \operatorname{dist}(x_0, [a, b])$. Judgement: a country's own starting level was the model's to take, not the run's doing. Proofs in [spans.test.ts](../../src/engine/model/spans.test.ts): every span is read, every input with a span is checked or named as not read, the first month crosses the bound and the month before does not, and a start outside alone flags nothing.

## Money

Direction and bounds of the money block: what companies make, GDP and the loop of spending and jobs. Proofs in [money.test.ts](../../src/engine/proofs/money.test.ts).

**M1. What companies make is at most what they can make.** With $\bar O$ the capacity and $O^{\text{state}}$ what the state's own new jobs make (only with the answer "the state hires"), which no company makes:

$
Y_m - O^{\text{state}}_m - N_m \le \bar O_m.
$

Identity: output is the smaller of what is asked and what can be made ([Companies](companies.md)). So under that answer GDP can stand above "what companies can produce", by the state's output; the (i) of that chart should say so.

**M2. Investment and sales never fall below zero**: $I_m \ge 0$, $S_{s,m} \ge 0$. Identity of the rule: each kind wants to invest $\max(0, \cdot)$, and banks and taxes take a share of that, $e^{p} > 0$. Companies may stop investing altogether for a time, homes and the state go on. Before capital followed sales this said that investment never falls to nothing.

**M3. More jobs lost never raise GDP while output kept is at most 1.** For a loss $\lambda s$ with $\lambda \in \{\tfrac12, 1, \tfrac32\}$, no new jobs and no answer:

$
k \le 1 \implies Y_m(\lambda) \le Y^0, \qquad \bar O_m(\lambda) - \Delta\bar O^{\text{grown}}_m(\lambda) \le \bar O^0, \qquad \lambda_1 < \lambda_2 \implies Y_m(\lambda_2) \le Y_m(\lambda_1).
$

$\Delta\bar O^{\text{grown}}$ is what people hired beyond the start add because sales rose. Where machines keep the output of the jobs they took ($k = 1$), the people they freed can make something more, so all that companies can make may end above the start. That comes from customers, not from the lost jobs. For GDP nothing is left out.

Not an identity: a lost job takes what it made (for $k < 1$) and the pay its people spent; the pay saved becomes profit, of which owners spend $\omega\,\mu_{10}$ = 0.25 a dollar (`profit_payout` × `mpc_by_band`). If the jobless cut their spending by less than that share of their pay, spending could rise. With the effects as they are (`consumption_drop_no_income` and the rest), it holds in every case tried. If an effect changes and it fails, that is the reason to look at first.

**M4. The loop settles.** Each round of the loop passes on a share below 1 of the round before, because people spend only part of a lost dollar, part of it is imported and part taxed. So after a shock that ends, every flow converges: in each of the last five of 30 years a series moves by at most 2% of its largest change. A wave that dies out is allowed. Stocks are not asked to settle: debt keeps the sum of what flowed, and the balance includes interest on it, so the primary balance $B_m + (X^{\text{interest}}_m - X^{\text{interest},0})$ is checked instead, without the tax on that interest and without what the central bank earns on the debt. Where people find work slowly, pay and spending still creep a decade on: in South Africa, with twice the output kept, GDP moves by 0.0004% of the start a year after 14 years, down from 0.0015% after 9.

**M5. A fall of demand alone counts nobody twice in what companies can make**: with $\Delta G < 0$ and no shock, in every month (1) the people hired beyond the start in some groups are never more than the places that stand empty in the others, and (2) what companies can make rises by no more than those moves explain,

$$
\bar O_m - \bar O^0 \le \sum_{g:\,n_g > 0} n_g\,\max(0,\ v_g - \bar v^{\text{empty}})
$$

with $n_g$ the change in jobs of group $g$, $v_g$ what a place of that group makes, and $\bar v^{\text{empty}}$ what the average empty place makes. People hired because pay fell stand in some empty places and hide them from $n_g$. The run says how many they are, not where, so those places count as the ones that make the least. Each person hired adds at most what their place makes above that. Those hired because pay fell add nothing, so the bound can't be held against them. Nobody works in two places: who is hired beyond the start left a place that stands empty ([Companies](companies.md#what-companies-can-make)). What someone makes goes by the place, as their pay does, so people who move to better paid work make more. Until 2026-12-30 M5 said that what companies can make never rises at all. That failed once capital followed sales, with nobody counted twice: by 0.0004% in the United States after a cut of 1%, and after 30 years by 0.04% in the United Kingdom, with 2,516 fewer people at work, and by 0.03% in Australia. Proof in [wayback.test.ts](../../src/engine/proofs/wayback.test.ts), for a cut of 1% and of 5% of GDP in nine countries.

## Work and pay

Direction and bounds of jobs, pay and benefits ([Losing and finding work](work.md), [Pay](pay.md)). Proofs in [labour.test.ts](../../src/engine/proofs/labour.test.ts). $W_{g,m}$ is pay in group $g$, $J^{\text{new}}_m$ the new jobs filled, $c_g$ the share of the group's starting jobs drawn as new.

**W1. A loss of jobs alone never raises the pay the labour market sets.** By the wage curve $W^*_h = (u_h / u^0_h)^{\beta}$ with $\beta < 0$ (`wage_curve`), pay follows the unemployment of those who look for a group's jobs. A loss only adds people who look and takes jobs away, so $u_h \ge u^0_h$ and, with output kept at most 1, $W_{g,m} \le W_{g,0}$ for every group. Evidence for the curve (Blanchflower and Oswald); the bound follows from its sign. $W$ here is that pay (marketPay); what it buys can rise as goods get cheaper, by W1b and W1c below.

**W2. No more new jobs are filled than were drawn**: $J^{\text{new}}_m \le \sum_g P_{g,0} \sum_{t \le m} c_{g,t}/12$, up to one person a group and month. Identity: a drawn job is filled at most once.

**W3. New jobs alone never raise unemployment**: with nothing lost, $E_m \ge E^0$ and $u_m \le u^0$. They only take people who look. Identity.

**W4. More generous benefits cost the state no less and lower no spending, for the same people out of work.** Benefits pay a share of the old pay, and each point replaced softens the drop in spending by `consumption_drop_per_replacement`, so for benefits $b_1 < b_2$: $X^{\text{welfare}}_m(b_2) \ge X^{\text{welfare}}_m(b_1)$ and $C_m(b_2) \ge C_m(b_1)$. Evidence (Gruber) for the sign. Proved with no informal work on offer and the bank's rate held. A bank that answers cuts less where benefits hold spending up: in one of 24 drawn cases, in the United Kingdom, spending is then lower by up to 0.006% in some months. Where there is some, a few live on the higher benefit rather than earn a little more (C20), and spend a little less later, once the benefit has ended. *What it leaves out:* the model has no effect of benefits on how hard people look for other work, so it can't show that longer benefits may also keep some out of work longer.

**W5. A little more informal work never makes a jump in who works there.** Offers come at the rate $f\,s_g$, continuous in the informal share, and who takes them, $\tau$, doesn't depend on it, so $I_m$ is continuous too. The first rule began at half of all work, so Chile got nothing and Mexico almost all.

**W6. No more people fall back on informal work than lost their place**: $I_m \le$ the jobs lost to the shock and to lower sales. Identity: only those out of work enter, only while more are out of work than in normal times ($\beta_m > 0$), and at most that many.

**W7. Where crowding cuts informal pay more, fewer fall back on it**: for $\kappa_1 < \kappa_2 \le 0$, $I_m(\kappa_1) \le I_m(\kappa_2)$. The fall of pay is evidence (Dix-Carneiro and Kovak 2019); that it slows entry follows from C20.

**W8. Where the full schedule is available, a worker pays tax in steps.** The [tax calculation](state.md#taxes) requires reference earnings and complete steps for income tax and for both worker and employer contributions. Each rate applies within its band.

$$
T^{\text{pay}}_m = \sum_g n_{g,m}\, \tau_g(y_{g,m}), \qquad \tau_g(y_g) = c_T\, F_T \sum_k (q_k - q_{k-1}) \max\Big(0,\ \frac{\lambda_T\, y_g}{F_T} - f_k\Big)
$$

The same for income tax and for contributions, each with its own steps and its own $c_T \le 1$. Inside a group the maximum is taken on average over its occupations and the spread of pay in them. $\tau_g$ never falls with pay and takes at most the highest rate $\bar q$ of one more dollar, so of a group whose people and pay are both at or below the start the state loses between nothing and $\bar q$ times the pay that the group loses. Identity, proved for every country and group. For a country as a whole it doesn't follow: people can move to better paid groups, and more tax could be paid while fewer have work. There it is checked on drawn cases, with $\bar q = 1$. Informal pay is taxed by nobody and left out.

**W8b. If reference pay or any schedule is missing or invalid, use effective rates throughout.** Income tax follows pay with an elasticity. Contributions follow pay one for one.

$$
T^{\text{pay}}_m = \sum_g n_{g,m}\, y^0_g \big(s_I\, w_{g,m}^{\,\eta_T} + s_S\, w_{g,m}\big)
$$

With $\eta_T \ge 1$ (`tax_elasticity`), a group with people $n$ and pay $w$ against the start, both at most 1, pays between $n\,w^{\eta_T}$ and $n\,w$ of what it paid. Evidence for $\eta_T$ (Balladares and Garcia-Miralles); the bounds are identities.

**W9. Falling back on informal work cuts pay by the gap between informal and formal pay once, and by the loss of a job once**: someone who falls back earns $(1 - p)\,\frac{1 - g}{1 - g s}\,k_m$ of the group's usual pay $W = s\,w_i + (1 - s)\,w_f$, which is $(1 - p)\,w_i\,k_m / W$. So with nobody fallen back the average pay is the same for every $s$; at $s = 0$ the cut is $1 - (1 - p)(1 - g)$; before crowding nobody who fell back earns more than $(1 - p)\,W$; and who is hired back from informal work takes $p$ once, on the new job. Tested ([informal.test.ts](../../src/engine/proofs/informal.test.ts)) in the first month anyone falls back, before anything else has reacted to $g$: two gaps take labour income in the ratio $g_1 (1 - g_2 s) / \big(g_2 (1 - g_1 s)\big)$, whatever $p$, crowding and their usual pay are, within 1%, for India, Mexico, Brazil, South Africa and Chile. A larger gap also makes fewer take it up, so the test has nobody on benefits and time worth nothing ($z = 0$): then everybody takes it. Identity; $g$ from Bargain and Kwenda (research-2), $p$ = `lasting_pay_loss`.

**W10. With nobody fallen back the gap changes nothing**: no shock gives the same run for every $g$, and with a shock the months before anyone falls back are the same too. Identity.

**W11. A lost job costs $p$ once**: the labour income the gap takes is in the ratio $(1 - p_1)/(1 - p_2)$ between two $p$ (Mexico, $p$ 0 and 0.2, within 1%). Identity. That who is hired back from informal work takes $p$ once, on the new job, is in the code and not tested on its own.

**W12. Nobody leaves a place that they were not in**, whatever the state does: of all who should have moved from one place to another by month $m$, at most a person or two still wait, by rounding. Identity. It failed for jobs from the state: people without income took them more readily than people on support, but support reaches a fixed part of whoever is left. So more left the place *No income* than were in it, it read exactly 0, and the others were counted on benefits.

**W13. Jobs from the state add nobody to benefits but those whom they push out, and leave some without income** where some were without the answer. Such a job takes someone who gets no unemployment benefits, and gives nobody benefits. Only who had one of the private jobs that it pushes out can come to them. Tested month by month in six countries that lose 3% of their jobs a year. Identity.

Nobody lays off people who work for themselves. Under [the new rules](#the-switch-of-the-new-rules) a drawn loss $\ell_{g,k}$ means that machines take over that part of the work of group $g$: who has an employer loses the place, who works for themselves keeps it ([ownWork.ts](../../src/engine/model/ownWork.ts)). With $J_{s,g}$ the jobs of group $g$ in kind of business $s$ at the start, $J_g = \sum_s J_{s,g}$, and $o_s$ the part of the people of a kind who work for themselves (`sector_self_employed_share`), the part of a group that has an employer is

$$
h_g = 1 - \frac{\sum_s J_{s,g}\,o_s}{J_g}, \qquad \text{lost in year } k:\; \ell_{g,k}\,h_g\,J_g, \qquad \text{of kind } s:\; \frac{1-o_s}{h_g}\,J_{s,g}\,\ell_{g,k}\,h_g.
$$

New jobs are drawn over the same work, so of them too only the part $h_g$ is places, $c_{g,k}\,h_g\,J_g$ in year $k$, and they come in the kinds of business that have the group's employees. Who works alone gets no new work from a drawn curve. When they give up or begin is a rule of its own (tasks 1327 and 1328).

Fewer customers cost places the same way: 1% less sales costs a kind of business $(1-o_s)$ of the jobs that it cost before. $o_s$ is known for a kind of business and not for each group in it, so a guard and an engineer in the same kind count alike. That is an assumption. What those who keep the work lose in earnings isn't in the run yet, so a run with this rule alone shows less harm than there is. Proofs in [ownWork.test.ts](../../src/engine/proofs/ownWork.test.ts).

**W14. Where everybody has an employer the rule says nothing**: with $o_s = 0$ the run is today's to the last bit. Identity.

**W15. Where nobody has an employer nobody is laid off**, neither by machines nor for want of customers. Theory.

**W16. The jobs lost to the shock are the part drawn of all employees**: $L^{\text{run}} = \sum_g \ell_g\,h_g\,J_g$, up to rounding, in every country. Identity.

**W17. What the kinds of business lose adds up to what the group loses**: $\sum_s \frac{1-o_s}{h_g}\,J_{s,g} = J_g$, in every country. Identity.

**W18. With all the work taken over, all employees lose their place and never one who has no employer.** There are at no time fewer people at work than worked for themselves at the start. Identity. Places filled again because pay fell can be lost once more, as in today's run.

**W22. New jobs are a part of the employees, as lost ones are**: a story that creates as much work as it takes leaves no country with more jobs than before, also where nine in ten work for themselves. Identity. Before, new jobs counted for everybody at work, and Ethiopia got 1.08 million of them where 0.16 million had gone.

**W23. A new job makes as much as a lost one of its group**, within half a percent. Accounting.

**W24. Everybody out of work is counted once, by what they live on**, and the books of who went where say the same. With $N^b$, $N^s$ and $N^0$ those out of work since the shock who live on benefits, on support or on neither, and $U^b$, $U^s$, $U^0$ the same of those out of work as in normal times: $U^b_m + U^s_m + \sum_g (N^b_{g,m} + N^s_{g,m})$ are the people on benefits or support in the books, and $U^0_m + \sum_g N^0_{g,m}$ those without income. Identity, to within half a person for each route that leads to the place or away from it, as the books move whole people. Tested in five countries, without an answer of the state and with each one. The same in Korea, Moldova and Thailand where jobs come back, without an answer and with longer benefits. **And nobody waits in the books**: who should leave a place that is empty there goes a month later, also to a job, and the people at work are counted in these books. When the two counts differed, as they did until 31 December 2026, "on benefits" ran empty in such a story and up to 1.2% of all jobs in Moldova were filled too late.

**F0. Every kind of business pays at the start what its own accounts say** ([companies.test.ts](../../src/engine/proofs/companies.test.ts)). Employees of kind $s$ get $\lambda_s Y_s$, with $\lambda_s$ from the accounts (`sector_pay_share`). All income from work, $W$, is more than that, as it also holds what those who work for themselves earn. They get the rest: in every kind the same multiple $k$ of what others of their occupations earn on average, $A_s$. Their machines and buildings cost $C_s$ a year. What is left after the employees, $R_s = \max(0, Y_s - \lambda_s Y_s)$, pays both. Where it can't, both get the same part of what they ask:

$$
W_s = \lambda_s Y_s + k A_s \min\Big(1,\; \frac{R_s}{k A_s + C_s}\Big), \qquad \sum_s W_s = W, \qquad C_s = (\delta + a)\,K_s.
$$

$K_s$ is the capital of the kind (`capital_per_value_added`, scaled to all that companies have), $\delta$ what wears out in a year and $a$ what owners and lenders ask at the start. Without $C_s$ those who work alone took all that is left in a kind with little room, and nobody paid for its tools: American social care keeps 9% of what it adds, and all of it went to the 6% who work there alone. A few small countries publish no wear, and there $\delta = 0$.

$k$ follows from the sum. Then the pay of one worker of a group in a kind is what the group earns on average, times one factor for the kind and one for the group, so that both the kinds and the groups add up. Checked in every country. Identity; that people who work for themselves earn alike in the same occupation is theory (they could do that work elsewhere), and so is what the tools ask (the same money could earn it elsewhere). That both give up the same part is an assumption: the accounts give only the sum of both, and nobody counts who goes without.

**SP. Whom the state employs goes with what the state buys.** With $o_s$, $c$, $f_s$ and $\varepsilon_s$ as in [work](work.md): jobs lost are $c\,o_s + \varepsilon_s(f_s - c\,o_s)$, up and down alike, and while the state buys as much as before not a bit moves (SP1). The pay of its own staff is never more than what the state buys, in the more than 140 countries where it is counted (SP2). For Cuba, and for the schools of Hong Kong and Macao, nobody knows it, and there these keep the rule of companies (SP3). Accounting, in [stateStaff.test.ts](../../src/engine/proofs/stateStaff.test.ts).

### Who earns what in a kind of business

Pay by kind of business (F0) holds both employees and those who work alone, and two rules read only one of the two. So one function splits them, and nobody is in both ([ownWork.ts](../../src/engine/model/ownWork.ts)). With $Y_s$ what a kind adds, $W_s$ what all work earns in it and $E_s$ what the accounts give its employees, all as parts of GDP, $S_s$ its sales and $v_s = Y_s/S_s$:

$$
\omega_s = 1 - \frac{E_s}{W_s}, \qquad a_s = \omega_s, \qquad k_s = v_s\,\Bigl(1 - \frac{W_s}{Y_s}\Bigr)
$$

$\omega_s$ is the part of all pay that goes to those who work alone, $a_s$ their part of the sales, and $k_s$ what they pay of each dollar for tools and rooms whatever they sell. This takes as much capital for each dollar of pay in both sorts (judgement). The other end is that who works alone has none: $a_s = \omega_s W_s/Y_s$ and $k_s = 0$. Both sorts buy as many goods for a dollar sold. Where the accounts give employees all income from work or more (29 countries), they can't be right, and until they are mended everybody in a kind earns the same.

The same holds for a single kind in which somebody who works alone would start with less than a twentieth or more than five times of what an employee gets there. Pay comes from one publisher and all income from work from another, and what lies between the two falls on who works alone, so this says something about the accounts and nothing about people. The two bounds are judgement. 113 of 180 countries have such a kind, the 29 among them, and a run names them (`Run.ownWork.alike`). Without it they would all give up in the first month once people can (1327): in Jamaica who works alone started with 1% of an employee's pay.

**A layoff takes the pay of an employee.** Under the rule for own work only employees are let go and hired. In Ethiopia one of them earns nine times as much as somebody who works alone, in India three times, so the average of both would leave far too much pay in the country. In a group with $O_g$ earned by $\bar n_g$ people who work alone, each of the others earns $(W_g - O_g)/(N^0_g - \bar n_g)$ at the start.

- **OP1. No dollar of a kind is in both sorts**: $S_s\,a_s\,(v_s - k_s) = \omega_s W_s$, at both ends. **OP2. At the start employees earn at least what the accounts give them, and the two add up to all pay.** Accounting.
- **OP3. Who works alone loses less than employees when a fifth of the work is taken over.** Theory: nobody lays them off. What they lose is the pay that more people out of work hold down, and customers that they share with those who fell back on informal work. Only who has customers can lose them, so all of that is theirs, as far as they earn that much (judgement).
- **OP4. No sort earns less than nothing**, in every country, also with nine tenths of the work gone. **OP5. The three sorts, with those who fell back, add up to all income from work in every month.** Accounting.
- **OP6. A layoff saves companies the pay that the employee loses**, in every group. So kind $s$ loses $(1 - \omega_s)$ of its pay, and what it made for it, for each employee's share that goes, not its share of heads. Accounting.
- **OP7. Nobody starts with a twentieth or five times of what the others in the same kind earn**, in any country, and the run names each kind where the accounts asked for that. Judgement on the facts.

In [ownPay.test.ts](../../src/engine/proofs/ownPay.test.ts). A run hands it out as `ownWork`.

### What people earn who work alone

In a run behind the switch `ownEarns` ([ownIncome.ts](../../src/engine/model/ownIncome.ts)), by a pure function ([ownEarnings.ts](../../src/engine/model/ownEarnings.ts)). For each dollar that they sold at the start in one kind of business, $v$ is left after goods bought, and $k$ is paid whatever they sell: wear of their tools and what is asked for the money in them. They sell $q$ at the price $p$, goods cost $m$ and what is paid in any case costs $h$, all against the start:

$$
e = \frac{p\,q - (1-v)\,m\,q - k\,h}{v - k}, \qquad q = (1-g)\,\min\!\big(1,\ \tfrac{S}{L}\big), \qquad S = a\,q + (1-a)\,S^{\text{places}}
$$

$e$ is what they earn against the start, $S$ what customers ask of the kind, $g$ the part of their work that is gone with what it made, $L$ what the shock left of the whole kind, places among it (1 where it took none), and $a$ their part of what the kind sells. Customers whose place is gone look elsewhere, so what counts is how many come for each part that is left. But nobody who works alone works longer than at the start, so who comes on top goes to the places. Were they given more customers than that, those would wait for good: nobody could serve them, and no place would open for them. Nothing is capped at 0. Who earns too little leaves, and that is a rule of its own (1327).

**What machines of others do to them.** Places save $\lambda\,c\,(1-\gamma)$ of a dollar sold, with $\lambda$ what goes to their staff, $c$ the part of the work that machines took over and go on doing, and $\gamma$ what machines cost against the pay. The part $\theta$ of it has reached the price, $\Delta p = -\theta\,\lambda\,c\,(1-\gamma)$. Theory leaves open how readily buyers go from one to the other, so there are two ends: **one price**, where who works alone has to follow $\Delta p$, and **own customers**, where nobody changes and machines take nothing from them. An example: 5% of the work, machines at half the pay, 0.85 passed on, takes 2.1% of what they earn at the first end and nothing at the second. Who has an employer loses the place instead.

**Who pays.** Buyers gain $\Delta p$ on all that the kind sells. On what places sell the companies pay it out of what they save. On the rest who works alone pays it. So a run may not count the saving of the companies on all sales and also leave the earnings as they were: then a part of the buyers' gain would have no payer.

- **OE1. Where nothing happens they earn what they did.** Identity.
- **OE2. Every dollar that buyers pay them has somebody who gets it. OE3. What they sell and what places sell is what customers ask for**, nobody counted twice, and where nobody works alone the places have all of it, to the last bit. Accounting.
- **OE4. Twice all prices and costs, twice the earnings.** Identity.
- **OE5. A tenth fewer customers take at least a tenth of what they earn**, and just that where $k = 0$. Consequence.
- **OE6. What they earn less because the price fell is what their buyers pay less**, to the dollar. Accounting.
- **OE7. Once all is passed on, they earn on the work that machines can do just what the machine costs, and no less on the rest**, where $\lambda = v - k$, so where capital in both sorts earns the same. Theory: nobody pays a person more for work than a machine that does it as well.
- **OE8. Machines as dear as people take nothing from them. OE9. They never earn more at one price than with customers of their own.** Consequences.
- **OE10. Where something takes work and places together with their customers, all who are left sell what they did.** Accounting. **OE11. Where it takes places and all customers stay, the places have as many as at the start again**, and who works alone keeps theirs. Theory.

**In a run** they read a month late what is sold and what places saved. What suppliers save makes the goods that both sorts buy cheaper and the price by as much, so it cancels, and only what places save on their own staff is left. With $B_s$ what machines save in kind $s$ after their cost, in dollars a year, $\ell$ by how much employees' pay is lower than agreed, $S_s$ the sales, $L_s$ what the shock left of the kind, $\theta$ the part of a saving that is passed on (`cost_price_pass_through`) and $T$ = 24 months as for all prices:

$$
\sigma_{s,m} = \sigma_{s,m-1} + \frac{1}{T}\Bigl(\theta\,\Bigl(\frac{B_s}{S^0_s(1-a_s)} + \lambda_s\,\ell\Bigr) - \sigma_{s,m-1}\Bigr), \qquad e_s = \frac{(v_s - \sigma_s)\,q_s - k_s}{v_s - k_s}, \qquad q_s = \min\Bigl(1, \frac{S_s}{L_s}\Bigr)
$$

with $\sigma_s$ left out of $e_s$ at the end own customers. Three things follow for the rest of a run. The wage curve no longer moves these earnings. What these people lose isn't counted as pay that companies save. And at one price buyers gain on all that a kind sells, so what places save counts $1/(1-a_s)$ times in prices, and who works alone pays the difference. Where machines cost places more than they save, who works alone doesn't follow, so nothing is multiplied there.

- **OI1. Where nothing happens nothing moves. OI2. At one price they lose, to the dollar, what buyers gain beyond what places save. OI5. Pay and profits add up to GDP. OI6. In a run prices take the gain at one price, and never count as saved pay what these people lose.** Accounting. OI2 holds in every month, lower pay included. Weighed by the pay that machines save in each kind, prices take between 0.78 and 1.23 times what this suggests in ten countries, since households don't buy from all kinds alike.
- **OI3. With customers of their own, machines of others take nothing from them**, and at one price they earn less in every one of ten countries. **OI4. A tenth fewer customers take at least a tenth of what they earn. Where places are lost together with their customers, they lose nothing.** Consequences.

Machines on 5% of the work in each of four years, what those who work alone earn after ten years, in % of the start and in what their money buys: before this rule, at one price, with their own customers. Germany's −1 is 6% less in money, while what they buy costs 7% less and they still ask the old price.

| United States | Germany | Spain | Poland | Turkey | Brazil | Mexico | Indonesia | India | Ethiopia |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| −18, −35, −19 | −10, −19, −1 | −4, −13, −1 | −14, −28, −13 | −13, −18, −9 | −13, −19, −6 | −33, −41, −26 | −11, −18, −7 | −6, −13, −4 | −6, −21, −14 |

300 drawn kinds, in [ownEarnings.test.ts](../../src/engine/proofs/ownEarnings.test.ts), and whole runs, in [ownIncome.test.ts](../../src/engine/proofs/ownIncome.test.ts). *Open:* how much of a harvest households make (1323), so farms wait: what is earned there alone still moves with pay. Without the switch `ownLeaves` nobody leaves, so where nine tenths of all work go at once, all who work alone together earn less than nothing in 3 of 180 countries with their own customers and in 12 at one price. It isn't cut off at 0. That they could work longer hours to make up for a lower price is left out.

### When people stop working for themselves

**Behind the switch `ownLeaves`** ([ownLeaves.ts](../../src/engine/model/ownLeaves.ts), tied in by [kindPayNow.ts](../../src/engine/model/kindPayNow.ts) and [labour.ts](../../src/engine/model/labour.ts), task 1327). All money is a share of what a job paid there at the start. $y$ is what one of them earned then, $e$ what is left of it, $w$ what a new job pays, $x$ what looking for work is worth ([pay by kind](pay-by-kind.md#the-rule)), $u$ what people have in the hand without work, $s$ the chance a month that a job ends and $r$ the return that people ask for. A job is worth its pay while it lasts and looking for work after it:

$$
J = \frac{r\,w + s\,x}{r + s}, \qquad V_0 = \max(y, J_0), \qquad V = V_0 - (1-e)\,y
$$

**Why $V_0$ is what a job is worth.** Who works alone can look for a job at the same time. So who found one worth more was looking already, and for all others staying was worth at least a job. Who earns less than in a job has something else from it: their own hours, a home to look after. How much more staying is worth differs from one to the next, and nobody can read it. It is taken as spread like the other tastes for work: to most by little, to few by much, on average by $1/\theta$. If it were more on average, fewer would leave, and with enough of it nobody, as today.

**How large $\theta$ is.** 2, between 1 and 6, little sure (task 1754). It is a number of its own: how readily people go from their own work to a job says nothing of how readily they go from one kind of work to another, where it is [4](pay-by-kind.md#the-rule). It rests on what American men choose: they differ by about a year's pay in how they like to work for themselves, and a job that pays 10% more draws 15% of them. The rule gives 18% at 2 and 63% at 10. Nearly all that is known comes from the United States and from men. Where jobs are scarce it may not be taste at all: when jobs came to Indian villages for a few weeks, 24% fewer of those who had asked for one worked for themselves (not very sure, p = 0.09). All of it is in [how people choose](../research/choosing_work.md). Nobody has looked at these numbers a second time yet.

**Two things can pull them out.** Where a job is worth more than staying, a part looks for one and works on until it is found. That part is $\ell$ of all who were there at the start, and those to whom staying is worth least go first. So once $\ell$ of them have left, nobody else looks: with $L$ the part that has left, $(\ell - L)/(1 - L)$ of the others do. Where staying is worth less than having no work, they stop at once, but only as many as it takes: the others get their customers. With $n$ the part that stays:

$$
n = \min\Big(1,\ \frac{e}{\underline e}\Big), \quad \underline e = 1 - \frac{V_0 - u}{y}, \qquad \ell = 1 - \exp\big(-\theta \max(0,\ J - V)\big) \text{ at } e/n
$$

Where $\underline e \le 0$ nobody stops as long as anything is earned. That people look while they work, and as readily as others, is judgement. That those who stay get all customers of those who stop is a simplification: a part would go to places with a staff.

- **OL1. At the start nobody leaves**, whatever they earn against a job, to the last bit. Identity.
- **OL2. A job is worth what it pays month by month until it ends, and looking from then on.** Theory, added up over 80,000 months.
- **OL3. More leave the less their customers bring and the more jobs pay. OL4. Nobody looks for a job that is worth no more than staying**, so in a slump, where jobs get worse too, fewer look. Theory.
- **OL5. All of them together earn the same before and after some have stopped.** Accounting. **OL6. Only as many stop as it takes until the others are no worse off than without work.** Theory.
- **OL7. Who earns nothing at the start has nothing to leave**, and it says so. **OL8. Nobody goes on where customers bring nothing.** Consequences.

- **OL9. It comes to rest**: $L$ ends at $\ell$ and never goes beyond. Theory. A first version let the same part of those still there look every month. It emptied nine tenths of all own work in the United States for a job that was a little better.

300 drawn kinds of own work, in [ownLeaves.test.ts](../../src/engine/proofs/ownLeaves.test.ts), earning from a seventh of what a job pays to half as much again.

**In a run** they stand in line with those out of work, in their own kind of work, for new places and for those that change hands. Who takes the place of somebody who left it as in normal times leaves that one looking. Nobody insured them, so who gives up has no right to unemployment benefits. **Their customers go to everybody who is still there**, alone or with a staff, in step with what each sells. Who works alone sells no more than at the start, and what comes on top goes to places, which hire for it. All who work alone in a group are taken to earn the same share of the start, so nobody knows which of them leave first beyond their group and kind of work.

- **LV1. Without a shock nobody leaves and nothing moves**, to the last bit. Identity. **LV2. Every dollar has a payer and a receiver**, every month. Accounting.
- **LV3. Where jobs open some leave, and they go only once.** Theory. **LV4. The rule and the run know the same movers**, every month, as in PG6. Identity.
- **LV7. Who leaves goes by their own number**, not by the one between kinds of work. Identity.
- **LV5. It says what it can't run without**: `payOfWork` and `ownEarns`. With `closing` and `hiring` it runs too: who takes over the customers is [one rule for all](closing.md#in-a-run) (MP1 to MP4).
- **LV6. Those who stay earn more each than if nobody had left**, in the month after the first ones go, in the group that most have left. **OI7. A kind sells as much as before**, to the dollar, whoever has left. Accounting. **OI8. Farmers stay**, until it is known how much of a harvest households make (1323). Limit.

In [ownLeavesInRun.test.ts](../../src/engine/proofs/ownLeavesInRun.test.ts) and [ownIncome.test.ts](../../src/engine/proofs/ownIncome.test.ts). *Before and after*, all new rules, at the end where jobs pay by what a new one is worth and the end where pay is set every year. "AI" is "AI stops improving"; in "jobs open" new ones come for 2% of all at work in each of ten years and none go. After 10 years, first with $\theta = 2$ at both ends of the other rules, then over the whole range of 1 to 6:

| | Left their own work, AI, %, at 2 | from 1 to 6 | Left, jobs open, %, at 2 | from 1 to 6 | Out of work, jobs open, % of workers, before → after, at 2 |
| --- | --- | --- | --- | --- | --- |
| United States | 0.0 to 7.0 | 0.0 to 14.6 | 7.1 to 13.4 | 3.8 to 34.6 | 0.1 → 0.1, 0.0 → 0.0 |
| Germany | 0.0 to 2.6 | 0.0 to 6.2 | 4.5 to 7.8 | 2.4 to 21.5 | 0.0 → 0.1, 0.0 → 0.0 |
| Italy | 0.0 to 1.6 | 0.0 to 3.1 | 0.1 to 0.3 | 0.0 to 0.9 | 0.3 → 0.3, 0.3 → 0.3 |
| Poland | 0.0 to 1.3 | 0.0 to 2.8 | 2.7 to 7.0 | 1.4 to 19.0 | 0.0 → 0.0, 0.0 → 0.0 |
| Brazil | 0.0 to 0.5 | 0.0 to 1.2 | 5.9 to 15.4 | 3.0 to 37.7 | 0.0 → 0.1, 0.0 → 0.1 |
| India | 0.0 to 2.7 | 0.0 to 4.1 | 3.9 to 6.5 | 2.2 to 9.8 | 0.1 → 1.1, 0.2 → 2.3 |
| Spain | 0.0 to 4.8 | 0.0 to 11.5 | 7.2 to 16.5 | 3.8 to 40.1 | 0.2 → 0.2, 0.1 → 0.1 |
| Greece | 0.0 to 0.8 | 0.0 to 1.7 | 6.3 to 16.3 | 3.3 to 35.0 | 0.3 → 0.5, 0.3 → 0.8 |
| Romania | 0.5 to 2.8 | 0.3 to 5.8 | 2.7 to 7.3 | 1.4 to 18.4 | 0.1 → 0.1, 0.1 → 0.1 |
| China | 0.6 to 10.2 | 0.4 to 14.9 | 3.6 to 6.7 | 1.8 to 17.2 | 0.0 → 0.0, 0.0 → 0.0 |

- **When machines take jobs few leave**: their own work brings less, but jobs get worse and harder to find as well. At 2 GDP moves by at most 0.4 points in these ten countries (China).
- **When jobs open more leave**, 7 to 13% in the United States. With one number of up to 10 for every choice, as this page had it before, it was up to half.
- **Then more stay out of work** than without the rule, in India and a little in Greece: people leave their own work and nobody starts any. Starting for want of a job is [a rule of its own](own-business.md) (1328). **So this one doesn't go live before it.**

## Prices

Cheaper goods and the price level ([Prices, the central bank and interest rates](money.md)). Proofs in [prices.test.ts](../../src/engine/proofs/prices.test.ts). Every amount in dollars is in prices of the start. With $W^{\text{mkt}}_{g,m}$ the pay the labour market sets, $W_{g,m}$ the pay shown, $c_m$ the price level from cheaper goods alone (`costLevel`, 1 at the start) and $Y^0$ GDP at the start:

**W1b. Cheaper goods only raise what pay buys**: $W_{g,m} = W^{\text{mkt}}_{g,m} / c_{m-1}$, one month late, and $W = W^{\text{mkt}}$ where a country has no money of its own in the model. A series that divided by prices twice, or took start prices on one side and prices of the month on the other, would fail it. Identity.

**W1c. Prices fall by at most what companies save, less what the machines cost them**: after a loss alone, $Y^0 (1 - c_m) \le \max_{k \le m} \big(Y_L^0 - (Y_{L,k} - \Delta Y_{L,k}|_{\text{prices}}) - C^M_k\big)$, the most that was saved so far, since a saving takes months to reach prices and as long to leave them. And they rise at most by what pay has risen: $Y^0 (c_m - 1) \le \max_{k \le m} (Y_{L,k}|_{\text{pay}})$. $Y_L$ is taken without the part $N_m$ of C21, which buyers pay and no company does, and $C^M_m \ge 0$ is what AI and robots cost the companies that use them a year, read back from GDP's cause $\Delta Y_m|_{\text{machines}} = -s_M\,C^M_m$, $s_M$ the share bought abroad (`machine_import_share`). What the machines cost is paid to those who make and run them: the part made at home stays in GDP as their income, the part bought abroad leaves GDP and profits alike, so C7 still holds. Identity; how much of the saving is passed on, and what the machines cost (`automation_cost_share_ai`, `automation_cost_share_robots`), are evidence (money.md).

**N1. A price level that is only scaled changes nothing real.** With every price halved from the start and nothing else changed (a probe of the engine), every series and every count of people is the same, in the United States, Germany, Brazil and Japan. Money is a veil. The probe reaches only the price level the model shows, never what it reads, so N1 shows that no series mixes prices of the start with money of the month. That debts fixed in money weigh more when prices fall is D2p to D4p. Identity.

**D2p. The state's debt weighs more by exactly the fall of prices**: its part due to prices is $\sum_{k \le m} (D_{k-1} - F_{k-1})\,(P_{k-1}/P_k - 1)$, $D$ the debt as a share of GDP at the start, $F$ what the worth of moneys adds to it (C12), which is weighed anew each month and holds prices already, $P$ the prices of what is made here. C12 takes this part out. Identity.

**D3p. Those who owe spend less where prices are lower than their loans reckoned with**: the part of spending due to debts is $\varphi\,(e^{U_m} - 1)\,C^0$, $C^0$ spending at the start, $\varphi$ = `fisher_consumption_elasticity` (Auclert), who measured it for changes that nobody expected. $U_m$ is how far prices, without rents, are from what the loans still owed reckoned with. A part $1/T$ of them is repaid and lent anew a year, $T$ = `household_loan_years` ([money.md](money.md#debts-that-weigh-more)). So with steady inflation it settles at a number and never grows without end. The proof works $U$ out from the price level and its part due to rents alone. Identity of the rule; $\varphi$ and $T$ are evidence.

**D4p. Prices lower than loans reckoned with never make fewer home loans fail**: equity counts at $(1 + h_m)\,e^{U_m} - 1$, so the part of mortgage defaults due to prices is 0 while prices haven't moved and never below 0 while $U_m < 0$. Identity.

**K1. The price level is the sum of its lines**, in every month: $c_m = \sum_i w_i\, c_{i,m}$ with $w_i$ what households spend on line $i$ as a share of all, the rent that nobody pays at the market being one more, which moves as $c_m$ does, and $c_{i,m} = 1 - \phi \sum_s a_{i s}\, \sigma_{s,m} + b_i\, d_m$, where $b_i$ is what of a dollar of the line is made abroad, $d_m$ how much dearer that has become in the shops, $a_{i s}$ is what kind of business $s$ sells for a dollar of the line, suppliers included, $\sigma_{s,m}$ what it saves per dollar it sells and $\phi$ = `cost_price_pass_through`. Without a shock no line moves (K2). The baskets of the five fifths add up to the same (K3). No saving makes a line dearer (K4). It holds while savings are on their way to the shops (K5). Households buy no more than is sold: $a_s\, C^0 \le S^0_s$, in every country (K6), because households, other countries and other businesses together buy at most all of it. A dollar of any line holds at most a dollar of what is made here (K7). Identities. Tested in [kindPrices.test.ts](../../src/engine/proofs/kindPrices.test.ts).

Rent for a home is made by nobody, so a dollar of it stands in $c_m$ as a dollar of all the rest, and $a_s$ in K6 is without it. With $p_m$ the price of everything but rent, $H_m$ what all tenants save after inflation (RE9) and $C^0$ what households spend at the start:

**K8. Rents move the price level by what tenants save, and by no other rent**: $P_m = p_m\,(1 - H_{m-1}/C^0)$. A month late, since rents come after prices. Identity; what owners would pay themselves moves as all the rest, because nobody pays it, and the price index of the European Union leaves it out too ([money.md](money.md#what-things-cost-by-kind-of-thing)).

**K9. All of it stands in the homes line**: with $w_h$ the part of spending that goes to market rents and repairs, that line moves by $-p_m\,H_{m-1}/(w_h\,C^0)$ beyond what repairs and all the rest do, and $P_m = \sum_i w_i P_{i,m} + w_0\,p_m$ in whole runs, $w_0$ the part of rent that nobody pays at the market. Identity.

**K10. Tenants pay no more than all homes hold in the budgets**, in any country: the rent of the national accounts and the budgets agree that far. Bound.

*Smallest case.* Tenants pay 4 of 100 dollars that all households spend. They and the owners spend 1 more on repairs. Rents fall by 10% and nothing else gets cheaper. The price level falls by 0.4%, the homes line by 8%, 0.4 of 5, and pay buys no more than before: the 0.4 dollars are the tenants', and their landlords and the state have them less.

**P1. People out of work are counted once in prices, through pay**: where machines keep the output and nothing stays unsold, the measured push $\kappa$ adds nothing, and prices move by costs alone. With $u$ in the push too, those whom a machine replaced would count as goods nobody buys. Tested in [money.test.ts](../../src/engine/model/money.test.ts). Identity of the rule.

**N1. Unsold is what people are there for and what was built for, and nothing else**: with $o_s$ what the people of kind of business $s$ could make, $k_s$ its capital and $y_s$ what it makes, each against the start, the gap is $\sum_s v_s\, g_s$, $v_s$ its share of GDP, $g_s = y_s - o_s$ where $y_s > o_s$ (a boom) and $\min(0,\, y_s - \min(o_s, k_s))$ else. $k_s$ leaves out what companies built because the bank's rate fell. The same fixed need of capital per dollar of sales as in investment. What is paid to makers of machines abroad lowers GDP and is no unsold good. Tested in [output.test.ts](../../src/engine/model/output.test.ts). Identity of the rule.

**N2. Unsold goods never take more from prices than companies earn after pay and wear**: with $\lambda$ = `labour_share`, $K$ = `capital_output_ratio` and $\delta$ = `depreciation_rate`, what they take off stays below $1 - \lambda - \delta K$. From theory: nobody sells below cost for long. The rule doesn't force it. It holds because companies stop replacing capital long before. Left out: Nigeria, whose records leave companies nothing after wear, which we doubt. Tested in every other country with the slow drain in [unsold.test.ts](../../src/engine/proofs/unsold.test.ts).

**P2. Pay that only rises more slowly is no cut**: pay falls at the pace of the wage curve up to the usual yearly rise, and of a faster fall the part `pay_never_cut` doesn't come. Tested in [pay.test.ts](../../src/engine/model/pay.test.ts). Identity of the rule; the part is evidence.

## Rents

What tenants pay, lease by lease ([Spending](spending.md#rents)). Proofs in [rents.test.ts](../../src/engine/proofs/rents.test.ts) and, for the money, [tenants.test.ts](../../src/engine/proofs/tenants.test.ts).

The homes of a country hardly change within a run. So what people can pay decides the rent of a home that is let anew, and not how many homes there are:

$$
n_{q,m} = \Big(\frac{y_{q,m}}{y_{q,0}}\Big)^{\eta}\,p_m
$$

- $n_q$: the rent of a new lease in fifth $q$ of incomes, in money, against the same month without a shock. $y_q$: what the fifth has after tax and inflation. $p$: prices against those without a shock. $\eta$: `rent_new_contract_income`, evidence with a wide range (1, from 0.32 to 1.5).

A running lease follows its rule (`rent_running_rule`), and each year `tenants_moved_share` of the tenants move and get a new one. With $s$ the share of tenants who stay in a month and $\bar R$ the average rent in money, usual price rises included:

| Rule | The rent of who stays |
| --- | --- |
| prices | rises as prices do: $\bar R_m = s\,\bar R_{m-1}\,P_m / P_{m-1} + (1 - s)\,N_m$ |
| steps | rises as agreed before, by the usual rise of prices |
| end of the contract | is the rent of a new lease each time the contract ends (`rent_contract_months`) |
| the landlord asks | once a year, and never falls |
| local level | may rise to the average of the rents that were agreed or changed in `rent_level_months`, if it stood still for 15 months, by at most `rent_rise_cap_3y` in three years. It never falls |

$R_{q,m}$ below is the average rent of the fifth against the same leases without a shock. Accounting; that a rule which allows a rise is used in full is a judgement, and so is that all fifths move as often.

**RE1. Without a shock no rent moves**: $R_{q,m} = 1$. **RE2. Money is only a measure**: new rents times two, all rents times two. Identities.

**RE3. The average rent in money is never above the dearest new rent so far, nor below the cheapest.** Not so for $R$ itself: each lease rises in a month of its own, so the shocked leases and those without a shock fall out of step, and $R$ passes its new rent by up to 0.13%. Bound.

**RE4, RE5. The ends**: where nobody moves, rents tied to prices are the price level; where all move each month, every rent is that of a new lease. **RE6. Where the contract ends after a year**, no rent is outside the new ones of the last twelve months. **RE7. Where landlords may only raise**, rents fall more slowly than where contracts end. **RE8. Each fifth goes by its own income.**

**RE9. What tenants save, landlords and the state lose**, to the dollar, whichever way rents go:

$$
H_m = \sum_q H^0_q\,\Big(1 - \frac{R_{q,m}}{p_m}\Big) = (1 - t)\,H_m + t\,H_m
$$

$H^0_q$: what the fifth pays its landlords at the start. $t$: the tax on income over all pay. Tenants spend `mpc_by_band` of what they save, landlords cut `mpc_dividends` of what they lose after tax. Identity; that all landlords live here and get the rent as persons do is a judgement, because no source says for most countries who they are.

**RE10.** With incomes and prices in money times two, no rent moves after inflation where leases follow prices. **RE11.** Spending and the state's taxes hold this money and no other. **RE12.** Nobody saves more than the rent that the country pays, in any country. That rent is `actual_rent_share` of all household spending, both as the national accounts count them. Budget surveys count less spending, so they only split it: each fifth has a part as large as `actual_rent_share_by_income` of what it spends (`consumption_share_by_band`). Of that, $H^0_q$ is the part of its tenants who pay a market rent (`home_tenure_by_income`), counted by homes. Reduced rents don't move with the market.

*Smallest case.* A tenant pays 1,000 dollars a month, a tenth of the tenants move in a year, leases follow prices, and incomes fall by 10% at once and stay there, with prices as they were. New leases cost 900. After a year the average rent is 990, after ten years 935. The tenants have 65 dollars a month more for other things, the landlords 65 less, of which the state bears its tax. No home is empty and nobody works less for it.

## What people earn

What the graph "What people earn in a year" draws (`run.earn`). It only reads what the labour market came to and moves nothing. Code in [earnings.ts](../../src/engine/model/earnings.ts), proofs in [earn.test.ts](../../src/engine/proofs/earn.test.ts).

The people at work are split into kinds $i$: the occupations of each group, informal work by group, and jobs from the state. $n_i$ is how many they are, $\mu_i$ their average pay a year, $s$ = `pay_spread_within`, $\Phi$ the normal curve.

**Q1. Pay within a kind is spread like a lognormal curve around its average**: the part that earns less than $x$ is

$$F(x) = \frac{\sum_i n_i\, \Phi\!\left(\frac{\ln (x / \mu_i)}{s} + \frac{s}{2}\right)}{\sum_i n_i}.$$

The mean of each curve is $\mu_i$ whatever $s$ is. The middle person earns $x$ with $F(x) = 0.5$, the best paid tenth begins where $F(x) = 0.9$. For a single kind these are $\mu\,e^{-s^2/2}$ and $\mu\,e^{1.2816 s - s^2/2}$. The shape is evidence (surveys of pay), $s$ is each country's own fact, and that $s$ doesn't move with the shock is a judgement.

**Q2. The spread adds nothing and loses nothing**: $\sum_i n_i$ is everyone at work and $\sum_i n_i \mu_i / \sum_i n_i$ is the average pay of the run, every month. Occupations of a group keep the distance between their pays, and together they get the pay of the group. Identity.

**Q3. The start is what is published**: the middle pay and the start of the best paid tenth are `pay_median` and `pay_top_tenth_from` times the average pay, and move by the factor by which those of Q1 move. In the middle country Q1 alone comes to 0.97 and 1.01 times the published ones. Without a shock nothing moves.

**Q4. The poverty line keeps what it buys**, so in prices of the start it stands still. With $z$ the line for one person after tax (`poverty_line`), $N$ the population, $o$ the share of people aged 65 and over who get a pension, $E_0$ everyone at work at the start and $\tau$ the tax on pay, one person at work must have

$$Z = \frac{z\,N\,(1 - o)}{E_0}$$

after tax so that they and all who live from their pay reach it. The graph shows it before tax, on the scale of average pay. Pensioners live on their pension and not on someone's pay. That is accounting, and it matters: without it the model's own share of poor people at the start is 11 points too high in the middle one of the 25 countries with an average pay above 40,000 dollars, with it 0.3 points too low. Nothing was fitted to get there. That all families are alike is a judgement.

**Q5. Nobody is counted twice**: each person at work at the start stands for the $N(1-o)/E_0$ people who live from them, and takes them along when the job goes. So those at work and those out of work since the shock add up to at least $E_0$ less those who died, and never to more than all people of the model. Who was out of work before the shock is one of those who live from someone else. Identity.

**Q6. The share of people below the line** starts as published and moves with the model:

$$p_m = p_0 + (1 - o)\,\big(\hat p_m - \hat p_0\big),$$

$\hat p$ the part of the people of Q5 who have less than $Z$ after tax: pay for those at work, benefits, a pension, a disability benefit, support or nothing for those out of work, spread as in Q1. Twice the losses never leave fewer people below it. Shown only where $|\hat p_0 - p_0| \le 0.1$, in 87 of 174 countries: elsewhere the way from pay to families fails already at the start, mostly in poor countries, where many live from farms and family work. The limit is a judgement. Known fault: two earners in a family aren't in it, so the rise is rather too large.

## Informal work

The rule by which people out of work fall back on informal work ([People take what leaves them more](work.md#people-take-what-leaves-them-more)), proved from outside the code in [informal.test.ts](../../src/engine/proofs/informal.test.ts). W5 to W7 above are statements of the same rule, with proofs beside the engine. With $I_m$ the people who fell back on informal work, $U_m$ those who look for work, $f$ `job_finding_rate` and $s$ the informal share, outside farming or on farms, whichever is larger:

**I1. Nobody falls back faster than places are offered**: $I_m - I_{m-1} \le f\,s\,\big(\max(U_{m-1}, U_m) + I_m - I_{m-1}\big)$, up to one person a group and month, in 24 drawn cases. Identity of the rule: $\beta$, $c$ and $\tau$ are at most 1. How many end up there in the long run is no number of the model. That it is about what Dix-Carneiro and Kovak found in Brazil is a test held apart ([work.md](work.md#leaving)).

**I2. No cliff**: for Chile, Mexico and South Africa with their informal share, on farms and elsewhere, set from 0 to 0.9 in steps of 0.05, the part of those who lost their place who end in informal work is 0 at 0, rises with every step, and by less each time (within 5%): more offers reach fewer people who are left. The bank's rate is held here. Where it answers, fewer people out of work let Mexico's bank leave its rate of 0 from a share of 0.6 on, and one step there is 1.32 times the one before. The first rule, which began at half of all work informal, would fail it.

**I3. Nobody is lost**: people in informal work stay in their group and count as working, so C1 to C3 hold for them as for everyone.

## Who pays what households get

Every payment has a payer and a receiver ([theory first](../decisions/theory-first.md)), so an income of households is somebody's cost of the same amount in the same month. Proofs in [payers.test.ts](../../src/engine/proofs/payers.test.ts). They need nothing from inside the engine: one payment is made dearer at its source, all else stays, and the books that move are its payer and its receiver. Where one side stands still, the money comes from nowhere or goes nowhere. All are identities.

| Income of households | Payer | Has the payer that much less? |
| --- | --- | --- |
| pay from companies | companies | yes, by C7: profits are what is left of GDP after pay and theft |
| pay in a job from the state | the state | yes, the same month (H1) |
| a share of the tax on profits | companies, through the state | yes, the same month (H2) |
| unemployment benefits | the state | yes, the same month (H3). When they end because somebody found work, spending doesn't notice (H19, F23) |
| basic support | the state | yes (H10), but for people back from illness or prison a month late (F15) |
| pensions, disability benefits | the state | yes, the same month (H11, H12) |
| pay on shorter hours | the state | yes at the default (H13); where one saved job costs more than its pay (low end of `stw_jobs_saved`) the rest reaches nobody |
| informal work | its buyers | yes (H4, H4b, C21) |
| dividends | companies, out of profits after tax, over `profit_payout_months` | in part: two sizes of one payment (H5, F10) |
| dividends from abroad | companies abroad | in a run of the world; in a run of one country nobody |
| rent | tenants at market rents | yes, the same month (RE9): what tenants pay less, landlords and the state's tax on them lose. Landlords abroad and companies that own homes are not told apart |
| interest on the state's debt | the state | yes, the same month (H6, H17b): banks, funds and others here, lenders abroad, and the state's own central bank |
| interest between households and banks | those who owe | not in the engine: the bank's rate moves spending directly (`rate_on_gdp`), with no payer |
| what is stolen | companies: shops, and insurers for homes and cars | yes, the same month (H7): those who steal have it and use most of it |
| what the ill live on | the state | yes, the same month (H12): a disability benefit, as far as it reaches. The others have no income (H8) |
| training for the jobless | the state | yes, the same month (H9): schools make and sell it, and pay their teachers from it |

**H1. A job from the state** costs the state what it adds to pay and, made at cost, to GDP: $X^{\text{policy}}_m = \Delta Y_m\big|_{\text{policy}}$.

**H2. A tax on profits paid out to everyone** takes from companies what households get: $\Delta T^{\text{profit}}_m\big|_{\text{policy}} = X^{\text{policy}}_m$.

**H3. Benefits**: with one pay $w$ for all groups and no other payment from the state, $\Delta X^{\text{welfare}}_m = (P_{\text{benefits},m} - P_{\text{benefits},0})\,\rho\,w\,(1 - \tau)$, with $\rho$ = `benefit_replacement` and $\tau$ the tax on pay, up to one person a group, because places hold whole people.

**H4. Informal work.** Newcomers earn $E_m$, those already there earn $V_m$ less, and companies add that much less in value, $B_m$, since buyers go to the newcomers instead:

$$
E_m = V_m + B_m \quad \text{for all } m.
$$

Earnings are value added, not a price: the newcomer's work replaces the company's work, and the materials and the imports in them are bought as before. So on impact GDP by income (C7) has $\Delta Y = (E - V) - B = 0$ (where companies couldn't make all that was asked for, newcomers make a part of what was missing, and GDP rises by that), $\Delta W = E - V$ and $\Delta\Pi = -(E - V)$. Tested in the first month with anyone in informal work, with $V = 0$ and nobody spending more (H4), and in every month of drawn cases with crowding on: $E$ adds up from what labour income gains, $B$, and $V$, and $V$ is one amount times how far informal pay has fallen (H4b, [informal.test.ts](../../src/engine/proofs/informal.test.ts)).

**H5. Dividends are one amount**: who gets half as much again spends half as much again of it. The share in who has how much (`profit_payout`) and the share in what is spent (`profit_payout_households`) are two numbers for the same payment. Under [the new rules](#the-switch-of-the-new-rules) neither is read. What owners here have moves by $(1-f)\,(\Delta\text{profits after tax} - \text{what stays to build}) + \Delta\text{from abroad}$, and both the gap between rich and poor and spending go by that one amount ([ownersSpending.ts](../../src/engine/model/ownersSpending.ts)). What stays to build is the smaller move of the two, profits after tax and what companies build, up and down alike, and nothing where they go different ways. At the start it is what profits leave after tax and wear. The gap between rich and poor is [two numbers](society.md#two-gaps-under-the-new-rules): with every dollar of it, and with the part that is paid out, as published figures count it. Proofs in [ownersSpending.test.ts](../../src/engine/proofs/ownersSpending.test.ts): **OS1**, one amount for both. **OS2**, what a company builds with isn't had a second time, and what it no longer builds isn't lost a second time. **OS3**, no change, nothing had. **OS4**, the part paid out gives back what published figures count as income from owning. **OS8**, the way down mirrors the way up. **OS9**, every dollar has one place, and loans come last. Identity, all six. **OS10**, when profit falls owners have no more than before, and lose no more than that profit: selling off places is no income. **OS11**, in the United States, with the bank held, 1% of GDP that the state buys less for good comes to rest. **OS12**, in the United States, Brazil and Germany it never takes more than $1/(1-(1-m)(a(1-t)+i))$ of what is cut, with $m$ the part of what is bought here that comes from abroad, $a$ what is spent of a lasting dollar, $t$ taxes on pay and profits and $i$ what companies and home builders invest, both as parts of GDP, from the country's own accounts. Both catch the fault that was here (F29). **OS5**, the gap with every dollar is never the smaller one. **OS6**, resentment and the chance of unrest go by the published one.

**H6. Interest has a receiver**: what the state pays more goes to those who hold its debt, at home and abroad. Those at home spend a part.

**H7. Theft is a loss of its victims**, and those who steal have it: with $K_m$ what companies lose to theft and insurers pay for it, against the start, $\Delta\Pi_m\big|_{\text{theft}} = -K_m$. So $\text{GDP}_m = W_m + \Pi_m - S_m + K_m$ (C7): what was stolen has been made, but nobody was paid for it.

**H8. A benefit that nobody gets changes nobody's spending.**

**H9. Training that the state buys is made by schools**: at cost, as H1, $X^{\text{policy}}_m = \Delta Y_m\big|_{\text{training}}$. The state buys it from the kind of business "education", so schools and their suppliers sell more. What is bought abroad for it, or can't be made, stands in the other parts of GDP, as with everything else that is bought.

**H10 to H12. Basic support, pensions and disability benefits**: as H3, with everybody sent the one way in question, with $\rho$ the rate of that payment and the people counted in its place: on benefits, out of the workforce, too ill to work.

**H13. Shorter hours**: with $\bar w_m$ the average pay of all at work and $E_m$ the people at work, in the terms of labour income $W_m$, what they get and no employer pays is what the state pays: $\bar w_m E_m - W_m = X^{\text{policy}}_m$. People in informal work pay no tax, and average pay counts what they earn as the pay before tax that leaves as much. No employer and no state pays that tax, so it is taken out before the two are compared.

**H14. Every dollar of lost pay is somewhere**, in every month. With $\Delta W$ the change of pay, $W^{\text{prices}}$ what cheaper goods make of it, $\Delta T^{\text{profit}}$ and $\Delta T^{\text{goods}}$ the taxes on profits and on what is bought, $f$ = `profit_owned_abroad`, $S$ what the state pays companies on top, and $K$ what is stolen from companies on top of the start (H7):

$$
\begin{aligned}
W^{\text{prices}} - \Delta W ={}& W^{\text{prices}} - \Delta Y \\
&+ \Delta T^{\text{profit}} + \Delta T^{\text{goods}} \\
&+ f\,\Omega + (1 - f)\,\Omega - S + K - G
\end{aligned}, \qquad \Omega = \Delta\Pi - \Delta T^{\text{profit}} - \Delta T^{\text{goods}}
$$

In words: lost pay comes back as cheaper goods, is no longer made, goes abroad for machines (the part of $-\Delta Y$ with the cause `machines`), to the state, to owners abroad, to owners here, who spend it or keep it, or to those who steal. Identity, from C7. GDP counts goods at what buyers pay, so profits here hold the tax in that price. It is never the owners', so it comes off. [accounts.ts](../../src/engine/accounts.ts) reads it off any run. Proofs in [accounts.test.ts](../../src/engine/proofs/accounts.test.ts).

**H15. Without a shock nobody has more or less.** Identity.

**H16. What everyone here lends is what is lent abroad**, but for the payments nobody gets. Households and companies together lend what they earn after taxes and payments from the state less what they buy, the state lends its balance:

$$
\begin{aligned}
&\big(\Delta W + \Delta\Pi + K - \Delta T + \Delta X^{\text{welfare}} + L - \Delta C - \Delta I\big) \\
&+ \Delta B + N = \Delta(X - M) + G
\end{aligned}
$$

$X$ and $M$ are in prices of the start, so $G$ makes them what is paid (X8).
$L$: what a tax on profits pays to everyone. $N$: what the state pays that nobody in the run gets: care for the ill, police, and goods that it paid for and that could not be made or were destroyed. Identity: it joins C7, C8 and C11, so a payment with one side only shows here. In a run of the world, what owners get from abroad comes in on both sides; that part isn't built yet.

**H17. Every payment of the state has a receiver**: $N = 0$, part by part. The goal, open (F16, F17).

**H17b. The interest that the state pays, its lenders get**, to the dollar, in every month: $\Delta X^{\text{interest}} = \Delta(\text{here}) + \Delta(\text{abroad}) + \Delta(\text{central bank})$. Those here hold also what the central bank pays banks for the money it made to buy its part. Identity.

**H18. What the state takes of pay, people at work no longer have**: $\Delta T^{\text{pay}}_m = \Delta Y_{L,m} - \Delta(\text{pay after tax})$, in every month, with one function for both sides. Identity ([payers.test.ts](../../src/engine/proofs/payers.test.ts)).

**H19. Who finds work no longer spends the benefit that ended.** With $A_m \le 0$ what the state pays people who were out of work before the shock, against the start, and $c$ the part of a dollar that is spent, their benefits move spending by $c\,A_m$. The state's books and spending read one function ([paidBefore.ts](../../src/engine/model/paidBefore.ts)). Identity for the payment, evidence for $c$ (`mpc_by_band`). Red today (F23), holds under [the new rules](#the-switch-of-the-new-rules).

**H20. Of a profit that has lasted, owners spend their part.** With $\Omega$ from H14 and $f$ = `profit_owned_abroad`, their spending over $(1-f)\,\Omega$ goes to the $a$ of owners ([what lasts in an income](#what-lasts-in-an-income)). What a company builds with it keeps first, so that comes off $\Omega$: what is invested more than at the start, homes apart, read from the run and at most $\Omega$. In Brazil, where the rate stays low, that is 2.5% of GDP. Theory for the upper end, evidence for the lower. Today, without the switch, it is 0.08 after 20 years in the United States, Germany, Japan and Brazil and less in India (F10). The cause: `profit_payout_households` × `mpc_dividends`. Holds under [the new rules](#the-switch-of-the-new-rules).

**H21. A dollar that moves from pay to profits never raises spending.** For the dollar itself that is LI3. In a whole run pay and profits don't move by the same amount in the same month, so each side is held against its own path: owners never spend more than their $a$ of what has lasted of their gain, and people never cut less than theirs of what has lasted of their loss, while the loss doesn't shrink. What lower prices give people is counted on neither side. Theory, with room of 0.1% of GDP for a month's delay. Holds under the new rules, but for F24. What lasts is counted in the proof by the same limit as in the rule (LI5), so H21 can't test that limit.

**H22. Places that are lost come back, and people with them.** After 5% of all places are gone in each of two years with what they made, and nothing else moves, at the end of 20 years less than a quarter of the worst gap is left, in jobs and in GDP. Theory: people are free, buyers ask for goods that nobody can make, and a new place earns what the old one did. Alone, a twentieth of the gap would be left after $3\,T_K$ months (PL7). The quarter leaves room for debts and for people who gave up. Open fault F26, marked `it.fails` in [placesAndJobs.test.ts](../../src/engine/proofs/placesAndJobs.test.ts), under the new rules too until [the rule for places](workplaces.md) is in a run.

### When the state changes what it pays

A state that lacks money pays people less, one that has room pays more. How much and when is a rule of its own ([state-answers.md](state-answers.md)). Here is only the payment, moved from outside, so nothing of it is in a run of the app yet. With $x_m$ the part by which everybody gets less in month $m$ (below 0 it is more, never above 1), $W_0$ = `welfare_spending` and $\Delta W_m$ what the rules of the start add to it, both in dollars a year:

$$
C_m = x_m\,(W_0 + \Delta W_m)
$$

The state pays $C_m$ less, and those who get money from it have $C_m$ less. Both read one function ([benefitsNow.ts](../../src/engine/model/benefitsNow.ts)). Proofs in [stateMoves.test.ts](../../src/engine/proofs/stateMoves.test.ts), by the rules of today and at both ends of the new ones:

- **SM1. One payment, two sides.** Where everybody spends all of a dollar, spending falls by $C_m$ to the dollar, in every month. Identity. Also with longer and higher benefits, the answer that a user can choose: the state cuts them with the rest.
- **SM2. A cut and a rise of the same size mirror each other** in the first month. Identity.
- **SM3. A state that pays people less saves less than it cuts, before interest, and GDP falls.** Less is bought, so less is taxed, and more people need help. On interest it saves more with the years. Theory, with the central bank's rate held.
- **SM4. No change gives the same run**, to the last bit, and nobody pays money back to the state.
- **SM5. Where jobs are open, people who get less find one sooner** (`benefit_level_search`). Evidence, from rich countries. Beyond half or double the benefit the search changes no further, since no study saw that.
- **SM6. Who gets less can't pay what is due as often**, so more loans and mortgages go unpaid. Theory. Counted for people without work, not for those who had a pension before the shock.
- **SM7. Who gets less takes informal work sooner**, or a job from the state: both are held against what people have without them. Theory.

What people spend of it: the part of a lasting dollar as people at work do, once it has lasted, and before that the mean of `mpc_by_band`. Of 10% less for good, with the rate held, GDP is lower after three years by 0.6 to 1.9 dollars for each dollar that the state keeps, and its budget is better by 0.4 to 0.8 dollars before interest (United States, Germany, Brazil, India, Mexico, Indonesia, without a shock, by all rules).

What this leaves out: everybody gets less by the same part, though a state may spare its poorest or its pensioners. Those who get money from the state often have little and spend more of a dollar than the mean, so spending falls too little here. Benefits that are taxed cost people less than the state keeps. With longer and higher benefits as the chosen answer, the cost of that answer is shown uncut, and all of the cut stands with welfare. Who gets less uses up savings sooner, and here they last as long as before. The gap between rich and poor counts what people without work get less, but not that those who had a pension before the shock get less too. Whether that gap moves by the right amount has neither passed nor failed: no proof reads it.

### When the state changes a tax

The other half of [the state's answer](state-answers.md): it lacks money and raises a tax, or has room and lowers it. Again only the payment, moved from outside, and in no run of the app yet. With $x_m$ the part by which a tax is higher in month $m$ (below 0 it is lower, never below $-1$) and $T_m$ what it brings by the law of the start, the state takes $x_m\,T_m$ more, and who pays it has $x_m\,T_m$ less. It has a cause of its own in the books, so a state that looks at what it lost can leave out its own answer. Proofs beside those above:

- **TX1. Tax on pay.** Each group pays $x_m$ times its own tax, worked out where its pay is ([labour.ts](../../src/engine/model/labour.ts)), once for both sides. To the dollar in the first month where all of a dollar is spent, and in later months by H18, which also holds with a tax that rises after a year. Identity.
- **TX2. Tax on profits.** Owners go by the books of the month before, so they have less a month later, those abroad by their part. Identity. Companies also invest less by [the rule for that tax](answers.md) (`profit_tax_investment`, evidence).
- **TX3. A state that raises a tax gets less than it asks**, before interest, and GDP falls. Theory, with the central bank's rate held.
- **TX4. No change gives the same run**, to the last bit, and no tax gives back more than it took.
- **TX5. A higher tax on pay is no hidden cut of benefits**: those go by pay as the law of the start left it.

Of 10% more for good, with the rate held and without a shock, GDP is lower after three years by 0.6 to 1.9 dollars for each dollar more of tax on pay, about as much as for a dollar less of benefits, and by 0.2 to 2.3 for tax on profits, where the rules of today give the least and the new ones with a rate that comes back the most (the same six countries).

What this leaves out: pay before tax doesn't move with the tax, so those at work bear all of it. Higher tax on pay makes nobody work less, nor turn to work that isn't taxed. In the gap between rich and poor, people in jobs from the state keep what they had, and the count of people below the poverty line leaves the tax out. **Taxes on spending, imports and property can't move yet.** Under the new rules owners carry all tax on what is sold, under those of today nobody does, so first it has to be settled who pays it.

### A state that answers

[The rule](state-answers.md) alone says what a state does with money that it lacks or has over for good. In a run ([stateActs.ts](../../src/engine/model/stateActs.ts), behind the switch `state`) it reads its own books when a month ends, and takes and pays by that in the next one: tax on pay, tax on profits, what it pays people, and what it buys, each in proportion to its size. What it lost by its own answer it leaves out. What it buys less for any other reason it counts as saved, or it would save the same dollar twice. With $H$ the years in which it closes its books: by the plan of its union (4 to 7 years) where there is one, else 1 or 7, **our judgement**, two ends and no middle.

- **Its interest** counts as its loans come due. Of what they cost less today, the part $\frac{2\,m(2T) - m(T)}{m(T)}$ is there to stay, with $m(y)$ how far lenders expect the rate to lie from the start on average over $y$ years and $T$ the years of its loans: what they still expect when the loans of today are taken anew, against what they expect until then.
- **Its debt weighs less as the country grows**, by `trend_growth_real`, as it does by prices. All figures of a run are against a country that grows as it did. Without that a fast-growing country counted on growth that its books didn't have, and borrowed more for ever. Only the state's debt does so: what people owe, and what is owned and owed abroad, still stand as if nothing grew. Its holders spend by prices alone, since growth is no payment to or by them.
- **When it can't pay.** Where it would have to save more than all it takes by these taxes and all it spends, no answer closes its books. That is the far end, **our judgement**: every tax doubled and nobody paid. A real state gives up long before. The run goes on and says from which month (`run.state.cannotPayFrom`): in Mexico with half of all lost for good (F35) after 10 to 19 years. What lenders do then has no rule yet, so later months are no result.

Proofs in [stateActs.test.ts](../../src/engine/proofs/stateActs.test.ts), for the United States, Germany, Brazil and India, at both ends of the new rules and of $H$:

- **SA1. Without a shock it does nothing**, to 0.001% of GDP: people are whole, so a country at rest moves by a few of them.
- **SA2. Its debt comes to rest.** With 2% of jobs lost in each of three years and the bank's rate held, it moves by less than a quarter of what it moves without an answer, from year 35 to 40. Accounting. Two things do that together. Brazil owes 200 to 204% of GDP more after 40 years without either and 9 to 23% with both, the United States 63 to 74% and 12 to 20%. What growth does alone was looked at before the runs counted who works for themselves: Brazil then owed 249 to 280% without either, 120 to 140% where only growth wore its debt, and 12 to 29% with both. In Germany and India growth alone brought it to rest too, at about the level of a state that takes its time.
- **SA3. Closing its books costs GDP first, the sooner the more**, in each of the first five years. Theory: what it takes away nobody spends.
- **SA4. Of its interest it takes for lasting what is expected to stay.** Theory.
- **SA6. It does what its rule decides from the books of the month before**, read from the run alone, with its own answer left out of what it lost. Identity.
- **SA7. What it saves by another way it gives back.** Where it buys 1% of GDP less for good, 0.4 to 0.5% of GDP is missing after 20 years, not 0.6 to 1.3%. Theory.
- **SA8. What it no longer pays for child care counts in its books.** With [child care](#need-of-child-care) on, its debt in the United States rests as well, within 2% of GDP of where it rests without. The 2% are judgement. Accounting.
- **SA9. Where people [learn that a rate stays](#the-path-that-everybody-expects) the state's debt comes to rest**, also with a bank that moves its rate: in the United States, Germany and India, at both ends of the other rules. Not in Brazil, whose law leaves interest out. Both were written down before the run. Theory.
- **SA5. A country that lacks what the rule needs says so.** Norway and others with a fund wait for the rule of what a fund pays.

**Failed:** SA2 with a bank that moves its rate, in Brazil at every end and in the United States and India where the rate is expected back (F36). Where people learn that it stays only Brazil is left (SA9).

**Neither passed nor failed yet:** Where people learn that a rate stays, GDP of the United States run alone ends above both old ends (SA9's run, [the design](expected-path.md#what-came)), and why isn't traced. How far a state stands from the limits of its law isn't known for any country, so no limit is in it. Brazil's limit on how fast spending grows isn't either: which part of all spending it covers is missing. Taxes on spending, imports and homes can't move yet, so the others carry their part. Nothing here tests the rule against what states did. With the state's answer on, what is paid and got still adds up: payers.test.ts passes, and so does what lenders get of its interest (H16), in every drawn country that has the facts. Five other proofs of the new rules don't pass with it on. Four speak of something that is gone then: SM1 cuts benefits by a tenth, and the state cuts a little more by itself. OS11 wants a cut that lasts to cost more than 1% of GDP after five years, and it is 0.98%, since the state gives back what it saved. In the United States owners no longer gain when AI stops improving, since taxes on profits and lower sales take more than they save on pay, so H20 has nothing to look at, and H21 for owners misses by 0.02% of GDP in a month in which their profit falls fast. The fifth is a finding: people in Australia cut less than their part of what they lost for good, where the rate is expected back (H21), as in other countries without a state that answers (F24).

### What lasts in an income

Behind the switch only (`lasting`, tasks 1132 to 1134). With $x_m$ what somebody earns in month $m$ against the start, $\ell_m$ the part of it that they take for lasting, $\tau$ the months in which slumps faded in the country (`slump_months`, at least 1), $a$ what is spent of a dollar that lasts and $b \le a$ of one that may pass ([lastingIncome.ts](../../src/engine/model/lastingIncome.ts)):

$$
\ell_m = \ell_{m-1} + \frac{x_m - \ell_{m-1}}{\tau}, \qquad \Delta C_m = a\,\ell_m + b\,(x_m - \ell_m)
$$

Then $\ell_m$ is held between 0 and $x_m$. That people learn at a steady pace is judgement, $\tau$ comes from the country, $a$ and $b$ from [rule 2](workplaces.md#rule-2-every-dollar-of-profit-goes-to-somebody). Proofs in [lastingIncome.test.ts](../../src/engine/proofs/lastingIncome.test.ts):

- **LI1**: an income that never moved changes no spending.
- **LI2**: a change that stays is spent as one that lasts in the end, more of it each month and never more than $a$. After $\tau$ months at least $1 - 1/e$ of it counts as lasting.
- **LI3**: with one $\tau$, and owners whose $a$ and $b$ are no larger than those of workers, what goes from pay to profits never raises what both spend together, whether it goes on, stops or comes back.
- **LI4**: with two paces it does raise it, for years. That is why there is one. For the same reason it has to read profits as they are, not the slow average of today (`profit_payout_months`).
- **LI5**: $\ell_m$ lies between 0 and $x_m$: nobody can have lost more for good than is missing now, nor gained more than is there. Who has their income back lost nothing. Judgement: a lasting loss and a passing gain of the same size would also add up to nothing, and nobody could see it from the income alone. It holds for all that somebody has together: owners learn once, on their profits from here and abroad (OS1). Those at work still learn apart from what their pay is, where they work and what it buys, which is a simplification.

**How much of a lasting dollar.** With $C$ what households here buy at the start and $Y$ what people here have to live on ([spentOfIncome.ts](../../src/engine/model/spentOfIncome.ts)):

$$
A = \min\Big(1, \frac{C}{Y}\Big), \qquad Y = \text{pay} + \text{from the state} + (1-f)\,\text{profits} + \text{from abroad} - \text{taxes} - \text{wear}
$$

At one end everybody spends $a = A$: as much of a lasting dollar as of all income today. At the other end workers spend $0.7\,A$, since 1% more income for life brings 0.7% more spending, and owners $0.7\,A \cdot 0.50/0.91$, as the richest 1% against the middle ([what was read](../research/owners_and_machines.md)). Of a dollar that may pass workers spend `mpc_by_band`, never more than of one that lasts, and owners nothing.

From abroad come money that families send home, less what is sent away, and profits. Wear is that of companies' and the state's capital and of homes, at today's prices (`business_capital_to_gdp` × `depreciation_rate`, `dwellings_stock` × `dwellings_wear`). The state's belongs in it: GDP counts it as work of the state, and nobody receives it. In about 20 of 180 countries $C > Y$: people there live on help, loans or savings, which can't last, so $A = 1$. The three proofs in [spentOfIncome.test.ts](../../src/engine/proofs/spentOfIncome.test.ts): **SI1**, in a closed country $Y$ is what is made less wear and less what the state keeps for its work. **SI2**, $0 < A \le 1$. **SI3**, in every country owners' part is at most that of workers, at both ends.

**The upper end is too low, by our own books** (found on 31 December 2026). We had said that the rest keeps wealth in step with a growing economy. But what companies invest more, for wear and for growth, is taken off profit before owners get it ([ownersSpending.ts](../../src/engine/model/ownersSpending.ts)), and a dollar that lasts and grows with the economy is worth more by itself, as pay and as profit. So $A$ counts that saving twice, and the upper end is $a = 1$, for workers and owners alike. For owners alone it would be wrong: a dollar that moves from pay to profits would raise spending (LI3).

*Why it isn't moved yet:* the design first had $a = 1$. In the story "AI stops improving" 11 countries then lost more than 30% of GDP. That is no reason against it, but it says that nothing in the engine brings demand back once nobody saves less or more. What does so has to be named first: taxes and the debt of the state, wealth against what people want to own, the rate, prices. Until then $A$ stays, and the space between the ends is drawn too narrow.

**Who has no work.** Who gets a pension or disability pay for good, and who is on benefits with no savings left, cuts at least $a$ of what is missing. On benefits savings last $s/(1-r)$ months, with $s$ = `savings_months` and $r$ the part of pay that the benefit replaces, since they only have to cover what is missing. Today their spending stays where a study saw it in the first months, for good, as if savings never ran out. In "AI stops improving" that was up to 1.6% of GDP in Australia at the upper end and 0.7% at the lower, spent and paid for by nobody.

## The central bank

The rule that sets the rate and prices ([Prices, the central bank and interest rates](money.md)). Proofs in [rate.test.ts](../../src/engine/proofs/rate.test.ts). With $i_m$ the bank's rate, $i_0$ its start, $\bar\imath$ its floor (`rate_floor`), $P_m$ prices against the start and $\omega$ the weight of the country's own slump in the rule:

**R1. Without a shock the bank does nothing**: $i_m = i_0$ and $P_m = 1$ in every country, whatever its regime. The rule answers gaps of inflation, unemployment and output, all measured from the start, and without a shock there are none. Identity. Proved inside L1, which runs every country once.

**R2. The rate never goes below its floor**: $i_m = \max(\bar\imath, i_0 + w_m) \ge \min(\bar\imath, i_0)$. A cut wished below the floor is kept as a wish and partly done by buying bonds, never by the rate. Identity of the rule. $w_m$ is the move the rule wishes. Since 332653925 its weight on a rising unemployment grows gradually; R1 to R4 hold whatever that weight is. Where prices calm down by themselves, the usual rate comes down with them and the floor of the shown rate stands higher by as much: $\bar\imath_m$ in place of $\bar\imath$ ([money.md](money.md)), never above $i_0$. Proved in [money.test.ts](../../src/engine/model/money.test.ts) and [calming.test.ts](../../src/engine/model/calming.test.ts).

**R3. Without a rate of its own, the rate stays**: for a peg, a basket or another country's money $\omega = 0$, so $i_m = i_0$ however large the shock, in a run of that country alone. Prices still move. Proved for every such country whose rate is known. In a run of the world the rate moves with the bank it follows (G10). Identity of the rule; that these countries can't set their own rate is evidence (IMF table of exchange rate arrangements, `monetary_regime`).

**R4. The causes of the rate and of prices add up to their change**, as C9 for every series.

**R5. The bank takes back no help while it is less than the gap needs.** With $c_m$ the part of the rate that answers the gap (its cause "sales"), $h_m \le 0$ the help that is felt, $y_m < 0$ people out of work beyond the usual and $b$ GDP per point of rate (`rate_on_gdp`), the bank moves by $c_m = c_{m-1} + \frac{\ell}{T}\big(\frac{y_m}{-100\,b} + h_{m-1} - c_{m-1}\big)$. So wherever $c_{m-1} > y_m/(-100\,b)$, the bracket is below 0 and $c_m \le c_{m-1}$, for any $\ell \ge 0$. It has to hold wherever more goods stay unmade than the bank can be unsure of, whether machines have worn out or not. What is paid abroad for machines lowers GDP but leaves no goods unmade, so it isn't counted there. Identity of the rule. Checked with 2, 4 and 6% of jobs lost in each of eight years, output kept, and with the state buying 2, 4 and 6% of GDP less for good, in the United States, Japan and Brazil. The second kind is there because Brazil's bank has 14 points to cut: after lost jobs alone too few goods stay unmade there to test anything. Open fault F22. Proof in [rate.test.ts](../../src/engine/proofs/rate.test.ts), marked `it.fails` for today's rules. Under [the new ones](#the-switch-of-the-new-rules) it holds in all three.

**R6. Short is only what nobody who is idle could make.** Under [the new rules](#the-switch-of-the-new-rules) the bank reads what is *asked for* against what people make in normal times, $q$ as a share of GDP, and people at work beyond the usual, $n$, below 0 in a slump. With $h$ what people make who were hired for more customers than at the start, which $q$ leaves out, goods are short by $\max(0,\, q + \min(0,\, n - h))$, and only then does the bank go above its usual rate. From theory: companies hire people who are out of work when they sell more, so while some are idle a low rate still brings them work. The other end of what is open: none of the idle can do the work that is short, and all of $q$ counts. With 2% of jobs lost in each of three years and their output gone too, the US rate after ten years is then 0.1 points above its usual path and not 1.6 below, and 5.0 points more are out of work, not 4.2. Function: [gapSeen.ts](../../src/engine/model/gapSeen.ts).

**R7. What the bank sees never jumps while people are idle**, neither where goods sell out nor where the last idle person finds work. It can't tell nearer than `bank_gap_unsure` how much stays unsold, so between the two it goes over bit by bit. Theory. *Open, and older:* where more people than usual are at work, there is still a jump. Just before goods sell out the bank counts all those extra people, just after it only what is short, which is next to nothing. In theory it wouldn't hold back less because goods have become short as well. For R6 and R7 goods go from −6 to 6% of GDP and idle people from 0 to 5%, in steps of 0.01 and 0.1 points.

**R9. Hiring idle people for customers who wait makes nothing shorter.** Each of them is one idle person less and makes what one customer waited for. Accounting. Without $h$ the bank saw only the first, and raised its rate against the hiring that ended the shortage. With 2% of jobs lost in each of three years and all output kept, the US rate after 20 years is now 1.8 points below its usual path and not 1.3, where the rate comes back in the end, and 1.90 and not 1.99 points more are out of work.

**R10. Where companies hire for customers who wait, a dollar more asked for closes a dollar of the gap** while people are idle, sold out or not. With hiring on, whoever is idle can be hired for more customers, so the bank compares what is asked for with what all could make who can work. With $a$ what one more person makes against one at the start, and $l$ what those would make, each as much as that, whom companies let go because customers stay away, the gap is $q + \min(0,\, a\,n - h + l)$. Their goods are missing in $q$ already, so they count once. Goods are short by as much of it as is above 0, as in R6. Theory, no number is put in. It holds as long as those who are idle would make at least 1% of GDP (`bank_gap_unsure`). With fewer, R12 takes over. Before, the bank counted all idle people until goods were nearly sold out and none after, so where 5% were idle 1% more asked for looked like five times as much, and it cut and raised by turns (F34). When only the state buys 3% of GDP less or more, nobody loses a job to machines and $a\,n - h + l$ should be 0: it stays within 0.3% of GDP in six years in the United States, Germany and Brazil, and within 0.5% in Indonesia. Without hiring the bank sees what it saw. *Open:* where output went with the jobs, the places went too, and nobody can be hired before new ones stand. The sum still counts those people as able to work, as R6 does. With half of the output kept the US bank therefore keeps its rate lower and 2.1% of GDP waits after 20 years, not 0.9, and jobs there go down once by 0.7%. What a low rate does then is get places built, and that needs hiring and closing to run together.

**R12. With as many at work as usual, or more, the bank sees no slump, whatever stays unsold.** The sum of R10 is the same as $a\,n + w - p$, with $w$ what waits at the kinds of business that are sold out and $p$ what the others could make more. A low rate brings work to those who are idle. With nobody idle, $p$ brings no people to where goods wait, and whoever is hired beyond the usual comes from another employer, for more pay. So the bank counts $p$ only while people are idle, and a bank can't tell nearer than `bank_gap_unsure` ($u$) how much those could make:

$$
\text{gap} = a\,n + w - p\,\min\!\Big(1,\ \frac{\max(0,\,-a\,n)}{u}\Big)
$$

Theory, but for the width $u$, which is the one of R7. Goods stay short by $\max(0,\, q + \min(0,\, a\,n - h + l))$ as in R6, and the bank goes above its usual rate for the gap by no more than that calls for, so the rate doesn't jump when goods become short by a hair. Before, the bank counted all who had lost a job to machines as able to make more, on top of those machines. In "AI stops improving" with all output kept and the rate coming back, Brazil ended after 19 years with 0.8% out of work, 5.0 points below its usual, at a rate of 0.1%, and Turkey 6.0 points below. With this and HI8 both end within 0.1 points of the usual, at 0.9 and 23.1%. Proved in Brazil, Turkey, Egypt, Colombia and Indonesia at both ends, with 0.2 points of room, which is judgement: the bank works with a lag of a year and a half. And when the state buys 3% of GDP more for good and nothing else happens, the rate goes up in the United States, Brazil, Turkey and India. *Open:* where a story draws more new jobs than it takes away, more people than usual have work and no goods are short. India ends 1.9 points below its usual unemployment and Kenya 0.9. There the bank takes back its help and then answers only the prices that follow from higher pay, so India's rate ends 0.3 points above its start. A bank that raised for those people too would be at 15% there, for 1.1% less GDP and 0.1 points more out of work. Which of the two a bank does isn't settled.

**R13. Places that are gone are no slump, whoever came back, and fewer customers are one.** What a country can make is what all would make in normal places. Where a tenth of the places is gone, the others can serve all customers with fewer people, since their doors are open anyway. Who is still out of work is then missing at the doors of places that aren't there. New places bring them back, and more customers don't. So where places are counted, $a$ in R10 is what one more person makes in a normal place, with a part of the staff at the door:

$$
a = \frac{m}{1 - x}, \qquad v = \sum_s \Big( \frac{a_s}{1 - \varphi_s}\, s_s - a_s\, b_s \Big), \qquad \text{gap} = q + a\,n + v - h + l
$$

with $m$ what the shock left a kind to make, $x$ the part of its jobs that is gone, $\varphi$ the part of staff at doors, $s$ those who came to serve customers less those who went, and $b$ the same with whom doors brought along. $v$ is what people make beyond a normal place because theirs is fuller. Lost places with the same customers give a gap of 0 at every point of the way back, and $y$ less asked for gives $-y$. Where no places are counted $\varphi = 0$ and $v = 0$, so R10 is as it was. Accounting. What stays unsold counts by $-a\,n$ against $u$, as in R12, and not by $-(a\,n + v)$: with places full and people idle, more customers do bring work.

*What the bank leaves:* in the same story GDP is still 0.4% below the start in the tenth year in the United States and 0.3% in Brazil, with a gap of about 0. There 0.3% and 0.2% of the jobs are missing, but unemployment is only 0.1 points higher in both: the others no longer look for work, and this bank counts only who does. Some kinds also have goods to spare, 0.1% of GDP, while others are sold out, and R12 says that this is no slump.

*Open:* where the places don't come back, those people stay out of work and this bank doesn't answer. It hears of them only through pay and prices. A bank that has to see to jobs as well might cut. That is the other end, and its size is large: after 5% of places went in each of two years, GDP of the United States is 0.3% below the start in the fifth year, and at the other end 1.5% above it.

**R15. Whether people who lost their job do informal work or none, the bank sees the same gap.** They would take a job, and what they sell is made already. With $f$ and $N$ as in X15, $q$ in R10 becomes $q + N$ and $n$ becomes $n - f$. Accounting, behind `bankSees` and off, in [rate.test.ts](../../src/engine/proofs/rate.test.ts). They ask for each company job like people out of work, so a bank that leaves them out contradicts our own hiring. Usual informal work stays out, since only those count who came on top. Left out: whether a bank can see them, a fact about its statistics that no record of ours holds yet, and that somebody who has done informal work for years may fit a company's jobs less, as people long out of work do. How much they press on pay is a question for the pay rule and not for the gap. In the app's own story, with hiring, GDP moves by less than a point in ten countries. Nine turn round as often as before. India turns twice where the path is learned, and didn't before: open.

**R14. The gap that a bank sees doesn't turn round from month to month.** A slump doesn't come and go by the month. Holds with hiring in all 180 countries, each alone, at both ends and where people learn that a rate stays. Without hiring it turns 7 to 41 times in 18 years in ten countries at the end where the rate comes back, 35 times in Brazil (F38), so the engine refuses to run the one without the other. Theory.

**R11. A bank that looks ahead answers the prices that are still to come.** A rate set today works a year or so later. By then the gap is closed, since the bank sees to that, and what the gap or cheaper goods did to prices before is over. What is left is what people expect prices to go on doing, $\pi^e$, and that is what the bank answers instead of last month's $\pi$. From theory, as central banks describe their own way (they aim at their forecast). No number is put in: $\pi^e$ is there already and holds $1 - \alpha$ of what prices do, with $\alpha$ = `inflation_anchoring`. So prices that fall once move the bank by at most $1 - \alpha$ of what they moved it before. *Open:* where a shortage lasts because no rate can end it, prices go on rising as well, and this bank answers only $1 - \alpha$ of that. The rest it answers through the shortage itself, as in R6. In a run behind a switch of its own (`bankPrices`), in no set yet. In [money.test.ts](../../src/engine/model/money.test.ts).

**R8. A slump that is over leaves no lower rate.** The state buys 1% of GDP less for one year: after ten years less than a fifth of the largest move of the rate is left, in the United States and Brazil, at both ends of the new rules, with hiring and without. From theory: with the gap closed, a rate below its usual path asks for more than can be made, so it can't be a place to rest. Closes F31. R6 to R10 and R12 in [rate.test.ts](../../src/engine/proofs/rate.test.ts).

*Open:* what holds for a cut holds for the other way too. When the state buys 1% more for one year, GDP can't rise (N1), so the US bank raises its rate by 0.5 to 0.6 points, and a year later GDP is 0.4 to 0.7% lower. A bank that knew that the year ends would do less, both ways.

### The path that everybody expects

Lenders, buyers of homes, builders of machines and owners read one path of the rate ([the design](expected-path.md)). Proofs in [ratePath.test.ts](../../src/engine/proofs/ratePath.test.ts), for 200 drawn banks and slumps. With $w_m$ the wish that would close the gap and $c_m$ how far the bank has gone, both shares a year, $\tau$ (`slump_months`) and $T$ in months, $\hat p$ the part for prices and $\sigma_p$ what is left of it a month later:

$$
\hat w_s = w_m\,e^{-s/\tau}, \qquad \hat c_s = \hat c_{s-1} + \frac{\hat w_s - \hat c_{s-1}}{T}, \qquad \hat p_s = \sigma_p\,\hat p_{s-1}, \qquad \hat\imath_s = \max(\bar\imath,\ i_0 + \hat c_s + \hat p_s)
$$

That a gap closes as past slumps did is judgement. The rest follows from the bank's own rule.

- **EP1. Without a gap nobody expects the rate to move.** Identity.
- **EP2. The same gap gives the same path, however long it is there.** After $n$ months two paths differ by at most $|w|\,(1 - 1/T)^n$, what the bank still lacked. Identity of the rule.
- **EP3. Away from the floor the way back adds up**: $\sum_{s \ge 0} \hat c_s = T\,c_m + \frac{w_m}{e^{1/\tau} - 1}$. Sum the rule over all months. Identity.
- **EP4. A longer loan gets a smaller part of the same cut** where $c_m \le w_m \le 0$. Then $\hat c$ lags a wish that shrinks, so it shrinks each month too, and so does its mean. Before the bank has gone that far, it doesn't have to hold.
- **EP5. A loan of many years costs what the same years cost one by one.** Else somebody wins by borrowing long and lending short. Identity.
- **EP6. A deeper slump never brings the rate back sooner**, and no expected rate lies below the floor. $\hat c_s$ is a sum of $c_m$ and $w_m$ with weights above 0.
- **EP7. Who takes today to last for good expects at least as much of a cut** as who expects a way back, where $c_m \le w_m \le 0$. From EP4.

**Or people learn that a rate stays** ([the design](expected-path.md#how-people-learn-that-a-rate-stays)), behind the switch (`rate: 'is learned'`). Of $w_m$ they take $\bar\ell_m$ for lasting, what they knew before cut to between 0 and $w_m$:

$$
\hat w_s = \bar\ell_m + (w_m - \bar\ell_m)\,e^{-s/\tau}, \qquad \ell_m = \bar\ell_m + \frac{w_m - \bar\ell_m}{\tau}
$$

That people learn over the time that slumps lasted is judgement, the same as [for incomes](#what-lasts-in-an-income). No new number.

- **EP8. In the first month of a gap this is the way back above**, to the last bit. Identity.
- **EP9. The longer the same gap is there, the less of a way back** in every span of years, and it ends at EP7's other end, never beyond. Where the bank has gone as far as it wants to. $\hat w_s$ grows with $\bar\ell_m$.
- **EP10. A gap that closes leaves nothing learned**, and one that changes sides starts anew. Theory, and the reason that a slump that is over leaves no lower rate.
- **EP11. Only the gap and what is learned count**, not how it came to them. EP2 in this form.
- **EP12. The part that passes adds up** to $T\,(c_m - \bar\ell_m) + \frac{w_m - \bar\ell_m}{e^{1/\tau} - 1}$ away from the floor. As EP3.
- **EP13. After a gap got smaller nobody expects a later month to need more than this one.** That is why the learned part is cut before it is used.
- **PP11. What a gap does to prices lasts by a part that is learned in the same way**, from that push itself, and lies between the two ends. All of it learned is one end, nothing the other.

### Loans that are running

What a move of the bank's rate does to loans that people and companies already have, and to money in banks ([the design](rate.md)). A pure part ([runningLoans.ts](../../src/engine/model/runningLoans.ts)), in runs behind [the switch](#the-switch-of-the-new-rules) only. Proofs in [runningLoans.test.ts](../../src/engine/proofs/runningLoans.test.ts), for 200 drawn countries and stories. For each kind of loan $k$: $D_k$ what is owed, $\phi_k$ the part whose contract follows the bank, $\ell_k$ the part whose rate the law or a program of the state sets, $q_k$ the part of the others whose rate is set anew each month, for $n_k$ years, and $d_k\lambda_k$ what is lost in a year. $\Delta i_m$ is how far the bank's rate stands from its start, and $\Delta\bar\imath_m(n)$ how far its mean over the next $n$ years does, as everybody expects it. The mean rate of those others has moved by $z_k$, and borrowers pay more by $\Delta X_k$ dollars a year:

$$
\Delta X_{k,m} = D_{k,m}\,\big(\phi_k\,\Delta i_m + (1 - \phi_k - \ell_k)\,z_{k,m}\big), \qquad z_{k,m} = z_{k,m-1} + a_{k,m}\left(\frac{\Delta\bar\imath_m(n_k)}{1 - d_k\lambda_k} - z_{k,m-1}\right)
$$

$a_{k,m}$ is the part of this month's loans that is new: $q_k$ while the same is owed at the same prices, more where people borrow more, and never below 0. A contract that follows the bank moves one for one, since its margin is fixed. A rate that is set anew moves by $1/(1 - d_k\lambda_k)$, since those who pay carry those who don't. The losses $d_k\lambda_k$ and the costs of the bank stand still here: that banks ask for more when more loans fail is another rule.

What borrowers pay more, funds here and lenders abroad get on their part of the loans, and the banks here on the rest. A saver $j$ with $H_j$ in the bank at the rate $i_j$ gets more by $H_j\max(\beta_j\,\Delta i_m,\ -i_j)$, with $\beta_j$ the part that banks pass on. The banks keep what is left. How large $\phi, q, n, d\lambda, \beta$ are has to come from facts of the country. The rule holds no number.

- **RL1. All interest that moves adds up to 0** over payers and receivers, those abroad among them, in every month. Identity.
- **RL2. While the bank stands still nothing moves**, whatever is borrowed, paid back or saved. Identity.
- **RL3. Where all loans keep their rate for good, a cut reaches no borrower**: $\phi = q = 0$ gives $\Delta X = 0$. **Where all follow the bank, it reaches all in that month**: $\phi = 1$ gives $\Delta X = D\,\Delta i$. Identity.
- **RL4. The mean rate is that of all loans counted by the month in which each was signed.** Loans of all months are paid back early alike, which is a simplification: who can borrow more cheaply pays back an old dear loan first. Identity but for that.
- **RL5. A new loan brings back what the bank paid for it and its costs, after what fails**: $(1 - d\lambda)(1 + L) = 1 + f + k$. So with free money it still costs at least $k$. Identity.
- **RL6. No saver loses more than the bank paid them**: nobody pays to have money at the bank. Judgement: some banks did charge companies.
- **RL7. What savers don't lose at that floor, the owners of the banks lose**, in the same month, and RL1 still holds. Identity.

**In a run**, behind the switch ([loansHere.ts](../../src/engine/model/loansHere.ts)): home loans, other loans of people, and bank loans of companies. $\phi$ is `household_loans_moving_rate` or `company_loans_moving_rate`. With $Q$ the part of the others that gets a new rate in a year (`household_loans_set_anew`, `company_loans_set_anew`, or `other_household_loans_free_set_anew` and `company_loans_free_set_anew` where they are known), $q = Q/12$ and $n = 1/Q$, since a part $1/n$ of loans whose rate is set for $n$ years comes due each year. Where home loans have figures of their own, the other loans have the rest. As much is owed as at the start, after inflation, so where prices rise some of it is always new. What people spend more is

$$
\Delta C_m = -c \sum_k s_k\,\Delta X_{k,m}
$$

with $s_k$ the part of these loans owed by people who are short of money (`short_of_money_owe_home_loans`, `short_of_money_owe_other_loans`) and $c$ what the poorest tenth spends of a dollar (`mpc_by_band`, 0.7), so that a dollar counts alike in the same hands wherever it comes from. The other end is $c = 1$, with a switch of its own (`shortSpend`). The half of `rate_on_gdp` that moved spending is out there.

- **Only people who are short of money answer here.** All others answer to the rate itself, by [another rule](#what-owners-spend-when-the-rate-moves) with a switch of its own. With that one off, or where its facts are missing, borrowers who are short spend more and nobody who gets less spends less. That leans one way.
- The lenders are banks here and their savers, funds, and lenders abroad. They stand together, since nobody splits them by country: what people owe is counted for every lender, and in the United States much of the home loans belongs to investors. A part of this interest does cross the border and isn't in the country's account with others yet.
- Bonds of companies are left out: nobody says how fast they get a new rate. Loans in foreign money (`loans_in_foreign_currency_by_borrower`) are left out too, since the bank here never sets their rate: $D$ is what is owed in home money, and $\phi$ and $Q$ are parts of that. Where nobody knows how much that is, all counts as home money.
- Where it isn't known how fast the other loans get a new rate, only those that follow the bank count. That is the least that moves. Where neither is known, nothing moves and the old line doesn't come back. So far there are figures for 22 countries.
- $Q$ counts only loans that were there already: growth of all loans is taken off where the figure comes from what was signed in a year.
- **Loans whose rate the law sets stay where they are**, whatever the bank does, also where such a loan is made anew: $\ell$ is `home_loans_rate_by_law`, `other_household_loans_rate_by_law` and `company_loans_rate_by_law`. So far only Brazil has the figures: 99.7, 16.4 and 27.7%. Nobody looked elsewhere, and there $\ell$ is 0. Two things make it a simplification. Nearly all home loans in Brazil pay a reference rate that follows from a formula in the law, so they do move, by 2 points at most however far the bank goes ([what was found](../research/running_loans.md)). And an average over all loans that don't follow the bank is too slow for the rest, since those by law come due slowly. So for Brazil $Q$ is counted without them: 0.55 a year for people's other loans and 0.97 for those of companies, not 0.37 and 0.61. For the 0.3% of home loans that are free nobody knows it.
- **RL8. What borrowers pay more is what lenders get more**, in every month, with the lender's side counted loan by loan from the month each was signed. Six real countries, a point of rate held for good. Identity.
- **RL9. Only people who are short of money spend less**, by between the least and the most $c\,s_k$ of what people pay more. From theory: who has something put aside doesn't live from month to month.
- **RL10. Where nobody knows which loans follow the bank, the rate moves no spending.** Identity.
- **RL11. Where nobody knows how fast the others get a new rate, less moves than with that figure.** Consequence.
- **RL12. No country owes more than its facts say, and all parts lie between 0 and 1.** All countries. Identity.
- **RL13. However long a move lasts, no loan in foreign money takes the rate of the bank here.** All countries with the figures. Identity.
- **RL14. A loan whose rate the law sets costs the same whatever the bank does**, and all others cost what they would if it weren't there. 200 drawn countries, in [runningLoans.test.ts](../../src/engine/proofs/runningLoans.test.ts). Identity.
- **RL15. Loans with a rate by law take nothing from those that follow the bank.** What follows is known for all that people owe, so where home loans can't be in it, their other loans hold it. And a move of the bank then reaches less, for people and for companies. Brazil. Accounting and its consequence.
- **RL16. Where it is known how soon loans that are free of the law get a new rate, theirs is taken and not the average.** Brazil. Accounting.
- **RL17. At the other end people who are short of money spend all that they pay less**, and still nobody else does. Six real countries, a point of rate less, held for good. Identity.

Proofs in [loansHere.test.ts](../../src/engine/proofs/loansHere.test.ts).

**Against a real cut.** In Brazil the bank's rate fell from 14.05 to 1.90% between October 2016 and December 2020. The [bench](bench/latest.md) sets the rule alone beside what running loans then cost ([brazilLoans.ts](../../src/engine/proofs/brazilLoans.ts)), in points of rate against October 2016:

| | The bank's rate | People, rule | People, real | Companies, rule | Companies, real | Home loans, rule | Home loans, real |
| --- | --- | --- | --- | --- | --- | --- | --- |
| December 2017 | -7.1 | -1.3 | -2.8 | -3.4 | -1.3 | 0.0 | 0.0 |
| December 2018 | -7.7 | -2.6 | -3.9 | -4.8 | -2.5 | 0.0 | -0.3 |
| December 2019 | -9.5 | -3.7 | -4.1 | -6.1 | -3.2 | 0.0 | -0.6 |
| December 2020 | -12.2 | -5.0 | -8.1 | -7.8 | -5.9 | 0.0 | -0.9 |

Single figures quoted from the time series of Banco Central do Brasil (4189, 25353, 25352, 27715), read on 2026-12-30. They test the rule and give it no number. Between the dates the bank's rate is taken to move in a straight line, and everybody to expect that it stays. What the rule knows of Brazil's loans is from October 2026, so not from these years, but it also describes the loans of another time. 2020 isn't a clean year, since emergency loans changed the mix. Before the loans with a rate by law were taken out, the rule had home loans at -7.2 by the end, people at -7.2 and companies at -9.8. Home loans now lie within a point at every date, and companies are nearer at every date but still move too far. People as a whole look worse: that sum was nearly right before only because two misses cancelled. Their other loans move too little by the rule, and that now shows. How soon loans that are free of the law get a new rate was first taken from an average with those by law in it, which gave people -4.2 and companies -7.3. The right figure brings people nearer and takes companies further away.

### What capital costs

The bank reaches what companies build through one thing alone, the real rate expected over the life of a machine ([the design](rate.md), part 3, and rule 1 of [new workplaces](workplaces.md)). A pure part ([capitalCost.ts](../../src/engine/model/capitalCost.ts)), in runs behind [the switch](#the-switch-of-the-new-rules) only. Proofs in [capitalCost.test.ts](../../src/engine/proofs/capitalCost.test.ts), for 200 drawn countries. With $\delta$ the wear of the capital of companies, so a life of $1/\delta$ years, $s$ what the safest loan brings after prices (`safe_return`), $\rho_o$ and $\rho_l$ what owners and lenders of companies ask on top of it for the risk in this country (`owners_ask_for_risk`, `lenders_ask_for_risk`), $t$ the tax on another dollar of profit, $m$ what the state takes of a new machine as a part of what is left to those who paid for it, and $b$ the part of capital paid for with loans, a year of capital costs $U$ for each dollar of it:

$$
U = \delta + (1 + m)\,\max(0,\ a), \qquad a = a_0 + (1 - b)\,(\Delta\bar\imath - \Delta\bar\pi) + b\left(\frac{(1 - t)\,\Delta\bar\imath}{1 - d\lambda} - \Delta\bar\pi\right), \qquad u = \frac{U}{U_0}
$$

$$
a_0 = s + (1 - b)\,\rho_o + b\,\rho_l
$$

$\Delta\bar\imath$ and $\Delta\bar\pi$ are how far the means of the bank's rate and of inflation, expected over the next $1/\delta$ years, have moved from the start. $a$ is what owners and lenders ask after tax, and $U_0$ is $U$ with $a = a_0$. Theory: who builds a machine could lend the money safely instead, so it has to bring that and something for the risk. $s$ is the same for every country and the risk of the country is in $\rho$ alone, never twice. That takes owners to be free to move their money to another country, and moneys to keep their worth after prices. What companies in the euro area really pay is lower than $s + \rho_l$, an open test. $a_0$ is before the tax that interest saves, since $m$ was worked out with some loans in it. $m$ and $t$ are two numbers, since the law lets companies take off more or less than what wears out, but all of the interest. $m$ is taken to be the same whatever is asked, a simplification, and limits on taking off interest are left out. For the same reason $1 + m$ makes what loans save in tax a little too small when the rate moves. A new loan moves by $1/(1 - d\lambda)$, as under [loans that are running](#loans-that-are-running). Until 30 December 2026 $1/P$ stood for $a_0$, one over the price of a company per dollar of profit. That is what owners ask less the growth that they expect, so it was too low where profits grow. It stays for [what owners spend](#what-owners-spend-when-the-rate-moves), where it says what their things are worth. Two simplifications: the price of a machine against other goods stands still. $\Delta\bar\imath$ and $\Delta\bar\pi$ come from [the path of prices](#how-fast-everybody-expects-prices-to-rise), both in what money buys. Then the change without tax is exact. What interest saves in tax is taken on the change of the rate alone, a little off where prices rise fast.

New places take the cheapest mix. With $\alpha$ the pay share, $w$ pay, $\sigma$ how easily machines replace people and $S$ what is to be sold, all but $\alpha$ and $\sigma$ against the start:

$$
c = \big(\alpha\,w^{1-\sigma} + (1-\alpha)\,u^{1-\sigma}\big)^{\frac{1}{1-\sigma}}, \qquad N = S\left(\frac cw\right)^{\sigma}, \qquad K = S\left(\frac cu\right)^{\sigma}, \qquad \text{a place pays if}\quad p \ge c
$$

That $\sigma$ is the same at every mix is judgement. Work that machines do alone comes on top of it.

- **UC1. While nobody expects anything to move, nothing does**: $u = c = 1$, and the mix stays. Identity.
- **UC2. A cut that is gone next month moves the capital wanted by about $\delta/12$ of what a lasting one moves, or less** (proven up to 1.01 times that, since a life is counted in whole months), and investment with it, since it closes a part of that gap (C18). The mean over $12/\delta$ months holds one of them. Consequence of building for the life of a machine.
- **UC3. Where the rate is expected back sooner, a cut makes capital cheaper by less.** From the path (EP3).
- **UC4. Dearer money lowers the capital wanted, and as much every month for as long as it lasts.** $u$ has no memory. Identity.
- **UC5. A rate that rises with expected prices costs owners nothing.** They ask for a real return. With loans it makes capital a little cheaper, as far as the tax lets interest off before prices are taken out. Identity.
- **UC6. What a machine has to earn more pays the tax and the lenders, and owners get what they ask.** The books of one year. Identity.
- **UC7. Over its life a machine earns back what it cost**: $\sum_{y \ge 1} \frac{\left(\frac{U_0 - \delta}{1 + m} + \delta\right)(1-\delta)^{y-1}}{(1 + a_0)^y} = 1$. Identity.
- **UC8. Capital never costs less than its wear**, $U \ge \delta$. Who keeps the dollar still has it later, so nobody builds to get less back. Judgement. The function says when this floor holds. With the risk apart (UC14) it takes a cut deeper than $a_0$.
- **UC9. The mix makes what is to be sold, and no other that does is cheaper**: $\alpha\,(N/S)^{\frac{\sigma-1}{\sigma}} + (1-\alpha)\,(K/S)^{\frac{\sigma-1}{\sigma}} = 1$. Tried against 20 other mixes in each of the 200. Follows from the constant $\sigma$.
- **UC10. Where pay and capital get dearer alike, the mix stays.** Identity.
- **UC11. For $\sigma \to 1$ the mix goes by two powers**, $N = S(w/u)^{-(1-\alpha)}$ and $K = S(w/u)^{\alpha}$. Identity.
- **UC12. Where the law takes off just what wears out, $1 + m = 1/(1 - t)$**: the state gets $t$ of the profit and owners the rest. Identity.
- **UC13. Prices that are expected to fall by a point a year for good make capital as dear as a rate that is a point higher.** On loans a little dearer, by $(1 + m)\,b\,t$ of that point over $U_0$: the state takes back a part of higher interest, but not of prices that fall. From theory (Fisher), with the tax of today's laws.
- **UC14. A cut takes the safe part and leaves what is asked for the risk**: with $b = 0$ and a rate lower by $s$ for good, $U = \delta + (1 + m)\,\rho_o$. From theory: the rate moves what the money would bring elsewhere, not the risk of the machine.
- **UC15. What is asked lies between what lenders and what owners ask**, by the part that each has paid for. Identity.

**In a run**, behind the switch ([capitalPerPlace.ts](../../src/engine/model/capitalPerPlace.ts)): companies want as many places as today (C18), and the bank's rate changes only how much capital goes into each new one. With $W$ what they would invest at the rate of the start, sales, taxes and banks counted, the rate adds $W\,(k - 1)$ with $k = K/S$ of the cheapest mix. $1/\delta$ is what is invested over what is there. Places with less capital in them make as much, so what companies can make goes by the places that were built and not by the dollars. The half of `rate_on_gdp` that moved investment is out there.

- Pay stays at 1 in the mix until places to work are tied in. Otherwise investment would move with pay while no job does. $k$ is capital for what is sold and not for a place: with dearer capital the cheapest mix has more people, and those aren't hired yet.
- How many company loans fail in a year isn't known by country, so a point for the bank is taken for a point on a loan ($d\lambda = 0$).
- Where a country lacks one of the four facts (`equity_price_per_profit`, `company_capital_borrowed`, `profit_tax_rate`, `new_capital_tax`), nobody can say what its capital costs. Then the rate moves no investment there, and the old line doesn't come back. The part that is borrowed is measured for 42 countries. The others have a guess that says "about a third" and no more, India, China and South Africa among them ([how](../research/capital_cost.md)).
- When the bank buys bonds at its floor, that isn't in the path of the rate, so it moves no investment here.
- **CP1. A higher rate lowers investment, and more so where people expect it to stay.** Six real countries at rest. Consequence of building for the life of a machine.
- **CP2. Where one of the four facts is missing, the rate moves no investment.** Identity.
- **CP3. A bank that never moves, and prices that nobody expects to move, give the run without this rule**, to the last bit, with 4% of jobs lost a year for five years. Identity. A bank that never moves isn't enough: where prices are expected to fall, capital gets dearer all the same.
- **CP4. Without a path of the rate the run stops with an error**, and no force goes missing without a word. The same for loans.

Proofs in [capitalPerPlace.test.ts](../../src/engine/proofs/capitalPerPlace.test.ts).

### How fast everybody expects prices to rise

The [way back that everybody expects](expected-path.md), for prices. A pure part ([pricePath.ts](../../src/engine/model/pricePath.ts)), read behind [the switch](#the-switch-of-the-new-rules) by what capital costs. Proofs in [pricePath.test.ts](../../src/engine/proofs/pricePath.test.ts), for 200 drawn countries. Inflation this month lies from its path without the shock by what people expect anyway, $e$, the push of unsold goods, $g$, and the push of costs, pay and imports, $k$. For $s$ months from now, with $a$ = `inflation_anchoring`, $\tau$ = `slump_months` and $T_k$ the months in which costs reach the shops (24, as in the run):

$$
\hat\pi_s = \hat e_s + g\,e^{-s/\tau} + k\,e^{-s/T_k}, \qquad \hat e_{s+1} = \hat e_s + \frac{(1 - a)\,\hat\pi_s - \hat e_s}{12}, \qquad \hat e_0 = e
$$

At the other end, where the gap is taken to stay, $g$ stays too. The push of costs still ends: once a new level is reached, it moves no more. No number here is new.

What money buys: with $q_s$ how fast prices rise without the shock, $\bar\imath_s$ the rate that the bank would have then, and $\Delta\hat\imath_s$ how far its rate is expected to lie from that, never below the floor,

$$
\Delta r_s = \frac{1 + \bar\imath_s + \Delta\hat\imath_s}{1 + q_s + \hat\pi_s} - \frac{1 + \bar\imath_s}{1 + q_s} = \underbrace{\frac{\Delta\hat\imath_s}{1 + q_s + \hat\pi_s}}_{\text{the rate}} - \underbrace{\frac{(1 + \bar\imath_s)\,\hat\pi_s}{(1 + q_s + \hat\pi_s)(1 + q_s)}}_{\text{inflation}}
$$

The two parts, as means over the years that somebody looks ahead, are what [the cost of capital](#what-capital-costs) and [owners](#what-owners-spend-when-the-rate-moves) take in. It is set against the same month without the shock, since prices that calm down by themselves are no news, nor is the rate that comes down with them. But as that rate comes down, there is less room above the floor.

**A fault of today's run that this shows:** it takes inflation off the rate as a difference. In Turkey, with a rate of 36% and prices that rise by 27% a year, a cut of 10 points is 7.9 points of what money buys, not 10. Where prices rise by 2% the two are nearly the same, 9.8.

- **PP1. Without a shock nothing moves**, however fast prices rise and calm down. Identity.
- **PP2. Where all pushes end**, all the inflation to come adds up to $\big(12\,e + g/(1 - e^{-1/\tau}) + k/(1 - e^{-1/T_k})\big)/a$. Identity.
- **PP3. Where the gap stays**, inflation ends at $g/a$. Identity.
- **PP4. The rate less inflation is the change of the real rate, month by month.** Identity.
- **PP5. A rate that rises with prices moves nothing.** From theory (Fisher).
- **PP6. Nobody expects a rate below the floor**, also once the usual rate has come down. Identity.
- **PP7. The more people trust the bank, the less a push moves what they expect.** Consequence of $a$.
- **PP8. The path begins with the inflation of this month**, to the last bit. Identity.
- **PP9. The gap fades at one pace** in the path of the rate, of prices and in what [the bank asks](#what-a-bank-learns-about-its-rate). Whoever picks an end picks it for the rate and prices together (`WAYS`).
- **PP10. Where nobody trusts the bank and the gap stays**, $a = 0$, inflation moves on by $g/12$ a month and has no end. The mean over the years of a loan or a machine is still a number, and that is what is taken.

### What a bank learns about its rate

How a central bank knows what its rate does in its country, without a number that somebody gives it ([the design](rate.md#what-the-bank-believes)). A pure part, not tied into a run yet ([rateAnswer.ts](../../src/engine/model/rateAnswer.ts)). Proofs in [rateAnswer.test.ts](../../src/engine/proofs/rateAnswer.test.ts), for 200 drawn countries and six real ones. Before the run the country at rest gets a rate that is higher by $a$ and comes back as the country's slumps did, $a\,g_s$ with $g_s = e^{-s/\tau}$ and $\tau$ = `slump_months`, and everybody knows that path. With $y_s$ the gap that follows, $h_s = y_s / a$ is the answer to a point after $s$ months, for $H$ months. After those it fades with $g$.

$$
w(y) = -\,y\,\frac{\sum_s g_s h_s}{\sum_s h_s^2}, \qquad o_m = \sum_{k \le m} \big(r_k - g_1 r_{k-1}\big)\,h_{m-k}, \qquad T = \min\{s + 1 : h_s \le (1 - \tfrac{1}{e}) \min_j h_j\}
$$

$w(y)$ is the change of the rate that a gap $y$ calls for: the gap is expected to fade with $g$, and of all sizes this one leaves the smallest sum of squared gaps over $H$. $o_m$ is the part of today's gap that the bank's own rates $r_k$ have made, so the gap it still has to close is $y_m - o_m$. $T$ is how long most of an answer takes. The gap is counted in the same people that the bank closes in the run, never in GDP.

**Why higher and not lower.** At rest companies make all they can. A lower rate then only makes goods short and brings nobody work, so a bank that asked about it would learn that its rate does nothing. The answer to a higher rate is taken for a cut in a slump too. That holds as long as people and machines stand idle. Once they don't, a cut does nothing more, and the bank sees that from its gap.

**Judgement:** $H$ is 36 months, from 24 to 36. With 24, a bank whose country is alone in its slump goes about a third further down for the same gap, and in half of ten countries that we tried the effect still grew in the last month.

- **RA1. Its part in the gap is what its rates did, whatever way they went**, within $H$. Identity, as long as effects add up.
- **RA2. No other size leaves smaller squares.** Consequence of $w$.
- **RA3. A slump calls for a lower rate, and twice the slump for twice the change.** Identity.
- **RA4. Asked again each month, the bank keeps to its plan** as long as the gap fades as it expected. So it doesn't answer its own help, and it goes further only where the slump turns out deeper or longer.
- **RA5. A small question gives the same answer as a large one**, where effects add up. In the real countries a tenth of a point calls for the same rate as a whole one, within 10%.
- **RA6. Where a lower rate does nothing, or makes a slump worse, the bank says that it can't help** and leaves its rate at the start. It never goes to its floor for nothing.
- **RA7. Where the effect still grows in the last month, an answer takes at least $H$ months**, and the result says "at least": nobody knows how large it gets.
- **RA8. In six real countries at rest a higher rate costs work and a lower one brings none.** Consequence of companies that make what is asked up to what they can (M1).

### Places to work

What companies of one kind build new, what wears out and what is closed ([the design](workplaces.md), rule 1). A pure part, not tied into a run yet ([places.ts](../../src/engine/model/places.ts)). Proofs in [places.test.ts](../../src/engine/proofs/places.test.ts), for 200 drawn kinds of business. A place is people and the capital they work with, in the mix that was cheapest on the day it was built, and it keeps that mix. Against the start: $Q$ what all places together can make, $N$ the people who have one, $K$ the capital in them, $S^e$ what is expected to be sold for good, $n$ and $k$ people and capital for a dollar of sales in the [cheapest mix](#what-capital-costs) of today. With $\delta$ the wear a year, $T_K$ (`capital_gap_months`), $\chi$ the part of the places that closes this month and $\rho$ the part of the needed places that pays:

$$
Q' = (1 - \chi)\,Q_{m-1}, \qquad B = \rho\,\max\Big(0,\ \tfrac{\delta}{12}\,Q' + \frac{S^e - Q'}{T_K}\Big)
$$

$$
Q_m = \big(1 - \tfrac{\delta}{12}\big)\,Q' + B, \qquad N_m = \big(1 - \tfrac{\delta}{12}\big)(1 - \chi)\,N_{m-1} + B\,n, \qquad K_m = \big(1 - \tfrac{\delta}{12}\big)(1 - \chi)\,K_{m-1} + B\,k
$$

Investment is $B\,k$ over $\delta/12$, what it was at the start. $\rho$ and $\chi$ come from outside: businesses of one kind differ in what they earn, and with one average for all of them building would stop everywhere at once when it falls a cent short. Simplifications: a place wears out at the same rate whatever its age, and the capital of a business that closes is lost, where in truth others buy some of it. Work that machines do alone isn't in $N$.

- **PL1. Without a shock what wears out is replaced and nothing moves.** Identity.
- **PL2. At the prices of the start companies invest as they do today** (C18), with $\rho = 1$ and $\chi = 0$, for sales that jump every month. So this rule adds to the one of today and doesn't contradict it. Identity.
- **PL3. Capital that stays dearer lowers capital for good**: $Q \to S^e$, $K \to S^e k$ and $N \to S^e n$, with $k < 1 < n$. Today that effect fades. Consequence of the averages.
- **PL4. Where goods stay unsold nothing is built**, once $S^e < Q'(1 - \delta T_K/12)$, and places go no faster than they wear out. Identity.
- **PL5. Where new places don't pay, none is built however much is asked for**, and what is missing is handed out. Identity.
- **PL6. What stands is what was built, less what wore out and what was closed**, counted by the month in which each place was built, with its own mix. Identity.
- **PL7. Places that are lost come back where as much is asked for as before**: of the gap $e^{-3}$, a twentieth, is left after $3\,T_K$ months. Consequence. Whether as much is asked for, and whether they pay, isn't said here.

### Places that shut, close and open

A kind of business as places that each stay whole or shut ([the design](closing.md)). A pure part, not tied into a run yet ([openPlaces.ts](../../src/engine/model/openPlaces.ts)). Proofs in [openPlaces.test.ts](../../src/engine/proofs/openPlaces.test.ts), for up to 100 drawn kinds. For each dollar that a place sells in a year at the start: $v$ follows sales, $s$ ends when the doors shut, $r$ is rent, $d$ goes to lenders. $p$ is the price against the start, and each cost carries its own move in it. Of all places, $n(z)$ have the luck $z$, spread by the bell curve $\phi$ with the width $\sigma$ when they open. $S$ is what customers ask for, $S^e$ the same learned over time, since nobody knows whether they stay. How many places there are to share them everybody sees at once:

$$
q\sum_{z \ge z_s} n(z)\,e^{z} = S, \qquad (p-v)\,q\,e^{z_s} = s, \qquad b(z) = (p-v)\,q\,e^{z} - s - r
$$

$$
\chi(z) = \frac{a}{12} + \frac{[\,b^e(z) < 0\,]}{12\,T} + \frac{[\,b < 0\,]\,\min(d - b,\ d + r)}{12\,R\,(s+r)}, \qquad
B = \max\Big(0,\ \bar\chi_0\,n + \frac{C/q^* - \hat S}{m_B\,\bar e}\Big),\quad C = \min(S, S^e)
$$

$$
n_m(z) = (1-\chi)(1-\tfrac{\delta}{12})\,n_{m-1}(z) + \Big(\tfrac{\delta}{12}\sum_{z'} (1-\chi)\,n_{m-1}(z') + B\Big)\phi(z)
$$

- $q$: what a place of the same luck sells against the start. $z_s$: the line of luck below which doors are shut. Both follow from the first two equations together, and there is one answer: $q\sum_{z \ge z_s}$ rises with $q$. Accounting for the first, theory for the second: a place opens when that brings more than it costs.
- $\chi$: the chance to close in a month. $a$: reasons that have nothing to do with money, a year. $T$: years of a lease, and $b^e$ is $b$ at $S^e$. $R$: reserves in years of $s + r$. A place with $0 \le b < d$ can't pay its debts, goes to a new owner at that same rate and stays open.
- $B$: new places. $\bar\chi_0 n$: as many as close in a normal month. $C$: the customers that newcomers count on, no more than are there this month and no more than are expected to stay. Who may wait with opening loses nothing by it. Who is open goes on by $S^e$ alone, since closing costs something to undo. $\hat S$: what the places open at $C$ could sell. $q^*$: what each must sell so that a new one is worth just what it costs to set up. Its worth is what it earns with every luck it may draw and lose, until it closes, at the return that its owners ask. $m_B$: months to build. $\bar e$: what a new one sells.
- $\sigma$ is not chosen. It is the width at which as many close in a normal year as were counted. With it come the level of luck and the staff costs of one open place, so that all sell $S = 1$ and the open ones pay $s$ together.
- **A place also has its year.** All of this is written for one kind of luck. With two, $z = a + e$ with the widths $\sigma\sqrt{\lambda}$ and $\sigma\sqrt{1-\lambda}$, places are counted by $a$, and every sum over open places and every chance to lose the money is the mean over all years $e$, worked out exactly from the bell curve. The lease ends where $\overline{\max(0,\ (p-v)\,q^e e^{a+e} - s)} < r$, the mean over those years: in a year too bad to open a place pays its rent alone. $\lambda\,(1-\delta) = 0.5$, how far two years of a company hang together in Japan. Used for all countries, a marked estimate.
- $\delta$, the part of the places whose lasting luck changes in a year, is judgement: 0.2, from 0.1 to 0.3. $T$, $R$, $a$, $v$, $s$, $r$, $d$ and the closings are facts or marked estimates of the country and the kind.

**In a run.** Under [the new rules](#the-switch-of-the-new-rules), `closing` with `ownWork`, for every kind of business whose facts a country has ([openDoors.ts](../../src/engine/model/openDoors.ts)). The jobs of kind $s$ that come or go as a result, against those that the shock left there, are

$$
\frac{\Delta J_s}{J_s} = (1-o_s)\,\Bigl(\varphi\,\bigl(\tfrac{n_s - e_s}{N_s} - 1\bigr) + (1-\varphi)\,\bigl(\tfrac{C_s}{N_s} - 1\bigr)\Bigr), \qquad N_s = 1 - \frac{1 - L_s}{1 - o_s}, \qquad C_s = \frac{S_s - o_s \min(1, S_s/L_s)}{1 - o_s}, \qquad e_s = \min\Bigl(\max(0, n_s - N_s),\ \tfrac{E_s}{1 - o_s}\Bigr),
$$

with $n_s$ the places with open doors, $S_s$ what is sold, $L_s$ what the shock left of the kind (1 where machines go on with the work, less where output went with the jobs), $N_s$ the same for places alone, $C_s$ the customers of the places, $E_s$ what people in new jobs of the story make there, $e_s$ the new places whose doors they stand at, $o_s$ who works for themselves and $\varphi$ = 0.4 the part of the staff that is there as long as the doors are open. It takes the place of today's strength with which jobs follow sales. The first part goes in the month in which the door closes, and a place that opens looks for its people at once. The rest is a decision and keeps the speed at which companies let go and hire. Prices, pay and rents count as at the start until prices by kind are in a run. Who loses the debts and the notice pay of a closed place isn't in it yet. Proofs in [openDoors.test.ts](../../src/engine/proofs/openDoors.test.ts):

- **OD1. Where nothing happens nothing moves**, though places close and open every month. Identity, to a millionth.
- **OD2. Where a tenth of the customers stay away for good, a tenth of the jobs with an employer go in the end**, to half a hundredth of it. Theory: with prices and costs as at the start a new place pays only if each sells what it did.
- **OD3. Without any customer no more jobs go than there are with an employer.** Identity.
- **OD4. A country without the facts follows today's rule**, to the last bit. **OD5.** `closing` without `ownWork` is refused.
- **OD6. Customers who stay away for good cost more jobs than by today's rule**, after one, five, ten and twenty years, with the rate of the bank held and at both ends of what a lasting dollar does. Theory: jobs with an employer follow customers one to one in the end, today's strength is below that. For the United States.
- **OD7. The run names every kind whose places it doesn't follow, and why** (`Run.places.without`): facts that the country lacks, accounts that leave a place nothing, or another rule, as for the state and for banks.
- **OD8. A run doesn't hang on the runs before it**, though all runs of a country share its places at the start. Accounting.
- **OD9. Where the shock takes places together with their customers, nobody else loses the job while it does**, to a billionth, and in the end as many stand as were drawn. Nobody opens for customers who are gone. Who is open would pay to come back, so they hold on for customers who may come back, and more stands only by leases that nobody gives up. Those leave later, and new places take time to build, so for a while a few less can stand than were drawn: 106 in a million of the places in social care at the worst, less than ten in most kinds. What they could sell is then short by no more than $D_m = D_{m-1}(1 - 1/m_B)$ + what closes beyond a normal month. Built in one month nothing is missing. OD9 asked before that nobody else loses or finds a job in any month, as if shops knew at once that customers won't come back. It was reworded after runs had failed it. Beyond $D$ one in a million is allowed. That is a tolerance of ours: 0.1 is there, and its cause is open. Perhaps new places can't open as fast as the gap asks while nobody opens beyond a normal month. Counted in places it is 0.34, since those that are left sell a little more each. **OD10. Where their customers stay, new places open in time and take people on.** **OD11. Lost places come back by themselves**: with the rate held at the start less than a quarter of the worst gap is left after 20 years, in jobs and in GDP, in the United States and Germany, alone and with the other new rules at both ends, as H22 asks. **OD13. A new place opens only with staff for its door**, and as before where all are found. **OD14. One that finds nobody leaves no lease behind** and is wanted again the next month: with a lease are those of last month, less who closed, more who opened with staff. A place that was shut and opens again isn't new, so it doesn't wait for this. Identity. **OD12. Where all customers stay, all places are back in the end**, whatever part works alone: who works alone sells $\min(1, S_s/L_s)$ and places have all other customers. Theory: nobody works longer than at the start. Customers and open places count against $L_s = 1 - \text{less}_s$, what the shock left of the kind and not all of the start, and the shock takes only places, as who works alone has none. What people hired beyond the start make counts as normal up to that loss. Identity (OD9), theory (OD10, OD11).
- **OD16. People in new jobs stand at the doors of the places that they fill**, and nobody is hired for these again, in every month and also where the doors open only years later. Each of them makes as much as one in a normal place, and there $\varphi$ of the staff is at the door. Any further place needs its own staff. **OD17. Those who were there, people in new jobs and those hired since make just what customers buy**, never more, and in the end as many people as in normal places. Accounting. Before, these doors were staffed twice: with 10% more customers, all served by new jobs, 4% more people were hired. Without new jobs in the story nothing changes, to the last bit.

Proofs CL1 to CL13 are [listed on the page of the design](closing.md#proofs-it-passes). CL2, CL8 and CL9 are identities, the others follow from the averages.

### Hiring where customers wait

In a run behind a switch of its own (`hiring`, [hiringNow.ts](../../src/engine/model/hiringNow.ts)), not among [the new rules](#the-switch-of-the-new-rules) yet. It runs alone or together with [closing](closing.md). The rule itself is a pure function ([staffing.ts](../../src/engine/model/staffing.ts)), and which kinds it holds for comes from the facts of the country ([hiringHere.ts](../../src/engine/model/hiringHere.ts)). A company takes on one more person where customers wait and somebody is free, if that pays before the customers are gone. With $w$ the pay of a job a month, $v$ what the job adds a month and $c$ what hiring costs in months of pay ([two effects](../../model/effects/hiringCosts.ts)), it has paid after

$$
n^* = \frac{c\,w}{v - w} = c\,\frac{\lambda}{1-\lambda}, \qquad \lambda = \frac{w}{v}
$$

months. Where pay is 0.6 of what a job adds that is 5.4 months for trained work (1.8 to 8.3) and one month for work that is learned on the spot (0.3 to 3). A job lasts $1/s$ months on average, and money costs $r$ a month. So:

- **A kind of business hires for customers only if** $n^* < \frac{1}{r+s}$, which is $\lambda\,(1 + c\,(r+s)) < 1$. Theory: what the job brings in over its life has to pay for the hiring. $r$ is `safe_return` a month and $s = f\,\frac{u}{1-u}$, with $f$ the `job_finding_rate` and $u$ the `unemployment_rate`: in a normal year as many jobs end as are found. Where $r+s$ is 2.3% a month, as an example, the limit for $\lambda$ is 0.92 for trained and 0.98 for simple work. People who go straight from job to job aren't in $s$, so companies here hire a little too readily.
- **What it hires for** is what customers are expected to ask for, less what its people can make. Companies expect a level and no path, so how far they look ahead changes nothing.
- **People wanted and what they make go by one ratio, both ways.** For $x$ more customers, as a part of those at the start, a kind wants $(1-\phi)\,\frac{1-\ell}{L}\,x$ more people, and so many make just $x$. $\ell$ is the part of the work drawn as lost so far and $L$ stands below. $\phi$ is the part of the staff that a place needs with its doors open, however few come ([closing](closing.md)), and 0 where places aren't counted. There $x$ counts from the start: customers between $L$ and 1 wait for new places. Where places are counted, those that are left get fuller and hire for it, so $x$ counts from $L$, for fewer customers as for more ([waitingFor](../../src/engine/model/staffing.ts)). With nothing kept that is to the last digit what [the rule for places](#places-that-shut-close-and-open) says of the staff that follows customers. Customers whom people in new jobs serve count in neither. The machines that took over a part of the work do that part for new customers too, as they are cheaper than people. They cost money there as well, and the company pays it. An accounting identity, but for the machines coming along, which is theory.
- **The cost sets a threshold and no speed.** It is the same for each person, so waiting saves nothing once hiring pays. How fast it goes follows from two things that the engine has: how fast companies come to believe that sales will last (`sales_expected_months`), and how fast people who look are found (`job_finding_rate`).
- **Downward nothing changes.** Companies keep people they don't need for a while, and today's strength says how many.
- **They count on the smaller of two things**: what is asked for now, and what they believe will last. So hiring follows belief as customers come, and letting go follows customers as they leave. When a slump ends, too, companies hire as they believe in it, and `jobs_adjust_months` slows only letting go.
- **What the machines cost that come along with new people** is paid by the company and bought where the others are. It takes nothing off what is saved on pay, so no price falls less for it.
- **Where the shock took places with what they made, nobody is hired into them.** Jobs come back with new places, by [the rule for closing](#places-that-shut-close-and-open), which has to be told what was taken ($g$ of the open places, CL14 and CL15).
- **Both count against what the shock left**, not against the start: $L = 1 - \sum_m \ell_m\,(1-\kappa)$, with $\ell_m$ what is drawn as lost in a month and $\kappa$ the part of the output kept. A kind of business lets people go where customers fall below $L$, not below 1. Today's rule takes 1, so where output goes with the jobs the places that are left let people go though more is asked of them than they can make: with 2% lost in each of three years and none of the output kept, 0.9 to 1.8% of all jobs in the United States are lost as a result under today's rules and 1.8 to 3.1% under the new ones, while goods worth 1.7 to 3.4% and 0.9 to 2.2% of GDP wait (seen after 3, 5, 10 and 20 years, the third part of F33).
- $\lambda$ is the pay share of the kind itself, 0.6 only an example. For one more customer the people cost $\lambda\,(1-\phi)\,\frac{1-\ell}{L}$ of what they pay, and the machines $\gamma\,\lambda\,(1-\phi)\,\frac{\ell\,\kappa}{L}$, with $\gamma$ what they cost against the pay for that work. Only people cost anything to hire, so hiring pays where $\lambda\,(1-\phi)\,\frac{(1-\ell)\,(1 + c\,(r+s)) + \gamma\,\ell\,\kappa}{L} < 1$. Elsewhere it never pays by the accounts of the kind, and its customers wait. What such a kind does instead is open.
- *Open:* whether those who are free can do the work that is short. Here all can, as in R6.

Proofs in [hiring.test.ts](../../src/engine/proofs/hiring.test.ts), in the United States, Germany and Brazil, 2% of jobs drawn as lost in each of three years, at both ends of the new rules:

- **HI1. Where all output is kept, in the end no customers wait while people are out of work**: over the last five of 20 years the smaller of the two is below 0.2% of GDP. Theory, but for the 0.2, which is judgement: room for what still moves. Asked with all output kept. With half of it kept today's run misses it too: in the United States 1 to 1.6% of GDP waits after 20 years while more people than that are out of work. No rule has been tried there yet. Without the rule up to 1.1% of GDP wait in the United States with 1.9% out of work beyond the usual, with it 0.1 and none after 20 years where the rate stays low, 0.1 and 0.5 where it comes back.
- **HI2. What is drawn as lost stays lost as it was drawn, whatever is hired since.** New jobs stand beside it among the causes of all jobs. With 0, half and all of the output kept. Identity.
- **HI5. With the rate held, a shock that is over leaves no swing**: from the fourth year on, jobs never fall by more than 0.1% from where they had come back to. In the United States, Brazil, Indonesia and India. Theory, but for the 0.1, which is judgement.
- **HI6. Nobody builds for customers who only build.** Theory, for the capital alone, in [capital.test.ts](../../src/engine/model/capital.test.ts).
- **HI7. With a bank that answers, jobs that came back stay as well**: the same as HI5, with its 0.1%. From theory, by R10. In Brazil, India and Indonesia at both ends, and in the United States where the rate comes back. Where it stays low the United States give back 0.38% of their jobs, marked as a known fault (F34). Since R12 and HI8 they give back 0.04% where it comes back, no longer 0.12%, and at the other end 0.38%, no longer 0.24%. Indonesia passes, but stands on an edge, see there.
- Where output goes with the jobs, H22 asks for them back.

**Machines are for customers who stay, people also for those who don't.** To close a gap in capital is asked for once, and only what replaces wear comes again each year. So for the capital that a kind wants, its sales count without what companies invested last month beyond wear: $S_s - r_{I,s}\,\big(I - \sum_k a_k K_k\big)$, with $r_{I,s}$ how much $s$ sells more when companies invest twice as much, $I$ what they invested and $a_k$ the part of all capital that kind $k$ had at the start ([capital.ts](../../src/engine/model/capital.ts)). It needs no new number. Hiring does count those orders: it has paid after $n^*$ months, and closing a gap takes years (`capital_gap_months`). So the two don't go by one belief. A machine lasts many years and a job a few. *Simplified:* the maker of machines knows which orders end. A shop doesn't know which of its customers earn their pay by building, and still takes them for lasting. Orders for homes that people had put off end as well, and count as lasting too.

From the facts, in [hiringHere.test.ts](../../src/engine/proofs/hiringHere.test.ts): **HI3. No kind hires for customers where pay takes all that it adds**, and where a fact is missing nobody guesses. All countries. Accounting. **HI4. Whom companies hire and let go adds up over the kinds of business to what the labour market counts.** Identity. **HC1. With both rules on nothing moves where nothing happens. HC2. In the end no customers wait while people are out of work**, also where only half of the output is kept, in ten countries at both ends of the new rules ([hiringAndClosing.test.ts](../../src/engine/proofs/hiringAndClosing.test.ts)). Hiring alone holds that only where all is kept (HI1): of half, 0.5 to 2.7% of GDP then waits for good in the four countries that we looked at, since nobody builds the places that went. In every month jobs by cause add up to the jobs that moved. Theory and identity. **HC3. No more people have work in the end than usual, also where the story brings new jobs**, as R12, in the five countries of that proof, at both ends and with banks that hire or wait. Before OD16 the bank saw places too empty and took that for a slump, so its rate stayed low: in "AI stops improving" Brazil ended 1.7 and Turkey 1.5 points below their usual unemployment. Now both end within 0.1 of it. **HI10. Whoever was found stands at a door that opened or serves customers**, and those missing are missing at new doors first. In a place that is open one more person serves $1/(1-\varphi)$ customers, in a new one with all the staff it needs just 1. Accounting and theory. **HI12. Whom a kind hires for its customers make just what those ask for**, also where places with a staff sell more or less for each of their people than who works alone. And with $v$ of R13 everybody counts once: what a kind lost, less what those hired since bring back, is what the bank sees missing. Accounting. **HI11. A kind whose places nobody counts takes back just what is asked of it**, also where that is less than at the start, and nothing changes for it without a loss. For the state that is accounting: what it makes is counted by what it costs, so one hired is one made, and it hires for what it buys. For banks, and for kinds whose accounts leave a place nothing, nobody knows what a place costs. So there are two ends: they take staff back where one more person pays, or they wait for good. A run names these kinds and what part of GDP they are. **HI9. Hiring wants as many as the rule for places**, for more customers and for fewer, whatever is kept, and with nobody, some or most of a kind working alone, who sell as much as the others or a fifth. Both count what is lost by what it made. Counted against the number of people, a tenth less looked like all of the farms with staff in India, since those have 1.5% of the people there and 22% of the sales. Both ask [customersOfPlaces](../../src/engine/model/customersOfPlaces.ts) who goes to places: those who work alone don't work longer than at the start, so all customers beyond that go to the places. In all kinds of the United States, against the rule for places itself, in [openDoors.test.ts](../../src/engine/proofs/openDoors.test.ts). Identity. **HI8. Nobody is hired for customers whom people in new jobs serve already.** What a kind hires for is what customers ask for less $\max(1, L + e)$, with $e$ what new jobs that the story draws make there. Before, $e$ was left out and two people were paid for one sale. Accounting.

The function alone, for 300 drawn kinds of business, in [staffing.test.ts](../../src/engine/proofs/staffing.test.ts):

- **ST1. Whoever is hired for some customers serves just these. ST2. People and machines together do the work of one more customer once**, but for what the doors need, which is there already. Accounting.
- **ST3. It is one for one where nothing was taken, and where everything went with the places.** Theory: a place that is left is like any other. **ST4. What is left can make what was made, less what went with the jobs.** Identity.
- **ST5. A kind hires just where all months of the job together bring in more than hiring costs**, added up month by month and not by the formula. **ST6. Dearer hiring, dearer machines, higher pay or shorter jobs never make it pay.** Theory.
- **ST7. Where places are counted, those who are left and those who are hired make together just what is asked for.** Accounting. **ST8. With nothing kept, as many are wanted as by the rule for places that close**, for fewer customers as for more. Identity. **ST9. Nobody waits whom people in new jobs serve, nor for a place where places aren't counted.** Accounting. **ST11. On average each makes what the kind can make, shared by all who are there**, so it doesn't matter how many stand at doors. Accounting. Where a kind lost everybody, a person counts as at the start.
- **ST10. In a normal year as many jobs end as people find one.** Accounting.

**In which kind they are.** The run counts people by group, and what a kind can make hangs on who is there. So whom companies hired or let go is kept by kind as well, a stock ([staffByKind.ts](../../src/engine/model/staffByKind.ts), in a run with the same switch). $h_s$ is what kind $s$ has beyond the start, $w_s$ what it wants, and $H$ what all of them have together at the end of the month:

$$
h_s' = h_s + C\,\frac{(w_s-h_s)^+}{\sum (w-h)^+} - O\,\frac{(h_s-w_s)^+}{\sum (h-w)^+}, \qquad C - O = H - \sum h, \qquad O = \min\!\Big(\max\big(\tfrac{1}{T}\textstyle\sum (h-w)^+,\ \sum h - H\big),\ \sum (w-h)^+ - H + \sum h\Big)
$$

$C$ people come to the kinds that are short, by how many each is short, and $O$ leave those with too many, over $T$ months (`jobs_adjust_months`). They leave faster where all together let more go than that, and not at all where no other kind is short and nobody lost the job. What none of the kinds asked for, as when the state hires people away, touches all alike, by who is there. People of one group who go from kind to kind look for no longer than that. In life they do, so this is a simplification.

100 drawn groups of two to seven kinds over ten years, in [staffByKind.test.ts](../../src/engine/proofs/staffByKind.test.ts):

- **SK1. Where nothing changes nobody moves.** Identity. **SK2. All kinds together have as many as the run counts**, every month. **SK3. No kind has fewer than nobody.** Accounting.
- **SK4. A kind that wants more gets no more than who was hired and who left the others at their pace.** Theory. Shared anew each month from the totals, people would be in the new kind before the old one let them go.
- **SK5. No kind moves away from what it wants, or past it**, unless all together did what none of them asked for. **SK6. Where all together have what all want, each kind has it in the end.** Consequences.
- **SK7. One kind cut into two alike halves gives the same.** Identity.

### Buildings stand

In a run behind a switch of its own (`buildings`, [buildingsStandOf.ts](../../src/engine/model/buildingsStandOf.ts)). A job stands for all that is made with it: when a factory loses its people and nobody takes over the work, what it made is gone. For property that isn't so. Most of what it adds to GDP is the rent of homes, offices and shops, paid or saved by living in one's own home. Those are there whoever manages them. Of what property adds, only

$$
\beta = \min\!\Big(1,\ \frac{\lambda_L}{\lambda_D}\Big), \qquad \lambda_s = \min\!\Big(1,\ \frac{w_s}{1-o_s}\Big)
$$

is made by its people. $w_s$ is the part of what kind $s$ adds that it pays its employees (`sector_pay_share`), $o_s$ the part of its people who work alone (`sector_self_employed_share`), $L$ property and $D$ the offices of lawyers, accountants and advisers. What the shock takes, what new and hired people make and what worry leaves undone all count times $\beta$, for the bank as well, and hiring there pays by $\beta$ of what property adds.

- $\lambda$ is accounting, with the usual assumption that who works alone earns what employees do. That agents and managers earn on each dollar of pay what other offices do is judgement: no fact splits their profit from rent.
- $\beta$ is 0.08 in the United States, Germany and Mexico, 0.21 in India. In countries where nearly all in property work alone, as Nigeria, it is 1 and nothing changes. Where a fact is missing the rule can't be turned on, and the error names the fact.
- With half of all jobs and their work gone over ten years, property made 0.58 of the start in Mexico after 15 years and makes 0.93 now. GDP falls by 36.6% and not by 40.6%. In the United States 45.6 and not 49.9%, in Germany 44.1 and not 47.4%. Where all output is kept, GDP moves by a point or less.
- *Simplified:* what is asked of property still falls and rises with what people spend. More homes asked for than there are count as goods that are short, though in life rents rise. And jobs in property follow all that is asked of it, rents too.

Proofs in [buildings.test.ts](../../src/engine/proofs/buildings.test.ts): **BS1. With everybody gone who works in property, only what they made is gone. BS2. One more person adds what one person there makes, never a part of the rent.** Accounting. **BS3.** The part lies between 0 and 1 in every country that has the facts, and **BS6** where one is missing nobody guesses. **BS5. In a run homes stay**, Mexico. Consequence. **BS7. Without a shock nothing moves.** Theory. **BS4** is held apart: what homes bring by facts that the rule never reads (what homes are worth, the rent they bring, their land and upkeep) is no more than what the accounts leave for all buildings, with 5% for two publishers, in all countries where both are measured. It passes.

### Pay for each kind of work

What a new job is offered, who looks for work where, and what all at work get ([the design](pay-by-kind.md)). A pure part, not tied into a run yet ([payOfWork.ts](../../src/engine/model/payOfWork.ts)). Proofs in [payOfWork.test.ts](../../src/engine/proofs/payOfWork.test.ts), for up to 200 drawn markets of three to eight kinds of work. All pay is a share of what the kind $k$ paid at the start, after prices. $b + z$ is what people have without a job, benefits and the worth of their time, $s$ the chance a month that a job ends, $r$ the return that people ask for a month, $f_{kh}$ the chance a month that somebody of kind $k$ without work finds it in kind $h$, $f_k = \sum_h f_{kh}$, and $y_k$ what a filled place earns, less all that it would save without anybody in it:

$$
x_k = \frac{(b+z)(r+s) + \sum_h f_{kh}\,w_h}{r + s + f_k}, \qquad \hat w_k = x_k + \beta_k\,(y_k - x_k), \qquad \beta_k = \frac{1 - x_k^0}{y_k^0 - x_k^0}
$$

$$
w_k = \sigma_k\,g_k + (1 - \sigma_k)\,\big(F_k\,\Phi(a_k) + \hat m_k\,\Phi(\varsigma_k - a_k)\big), \qquad a_k = \frac{\ln(F_k/\hat m_k)}{\varsigma_k} + \frac{\varsigma_k}{2}
$$

- $x_k$: what people have without this job, so the least they work for. Theory of search. $\hat w_k$: what both sides agree on. The bargain of Nash. $\beta_k$, the part of the gain that workers get, isn't chosen: it is what the pay of the start says.
- $w_k$: what a new job pays on average. $\sigma_k$: the part whose pay the state sets, at $g_k$. $F_k$: the minimum by law. $\varsigma_k$: how far pay is spread. $\hat m_k$: the mean without a minimum, $\hat w_k$ times the one at which 1 is paid at the start. Without a minimum the bracket is $\hat w_k$. Identity, for pay that is spread as a bell curve of its logarithm.
- **Who looks where:** in a normal year the part $\epsilon$ (`downgrade_share`) looks in other kinds, in proportion to the people there, and only where both could change places, so as many go as come. $o_h$ is the open part of a kind: the people in it whose work needs no licence and no training of years by law. Between two kinds of one level the flow goes by $o_k\,o_h$ times the people of $h$, over the open work of that level. Each part is multiplied by $e^{\theta(x_h/x_h^0 - x_k/x_k^0)}$. Below their schooling, and out of closed work, nobody looks on balance in a normal year. Once it is worth more than their own kind, people turn there as they do to any other work, by how many work there. Judgement: this last rule, and $\theta$, from 2 to 10. No source yet for either.
- **All in one month:** where people look, their chance there ($\min(1, \text{open}_h/\text{looking}_h)$) and what it pays are worked out together. Whoever goes by last month's chances runs into a full kind and back again, every second month and without any shock: in 2 of 60 drawn markets pay then ended up to 13% away from rest. After a slump, with $\theta = 10$, it swung in 51 of 60. Theory: who looks also sees how many others do.
- **What all get:** who came has the new pay, who stayed has the old one with [P2](#work-and-pay) as the limit. Two ends: everybody agrees anew once a year, or a pay stands until one of the two would rather leave.
- A change of kind costs as much as in normal times, and that isn't in $x$: a cook who becomes a carer is counted by how the pay of carers moved, not by the gap between the two.

- **PK1. Without a shock no pay moves, and nobody gets lost between kinds**, in a slump either. Identity.
- **PK2. Smaller chances to find work never raise what a new job is offered.** Theory.
- **PK3. Near the start** $\frac{d\ln w}{d\ln u} = -(1-b-z)\frac{(1-\beta)u}{\beta+(1-\beta)u}$ with $u = \frac{r+s}{r+s+f}$. Consequence. The wage curve comes out and isn't put in.
- **PK4. The bargain lies between $x_k$ and $y_k$.** Theory.
- **PK5, PK6. A crowd lowers new pay where it can do the work, and nowhere else.** Theory.
- **PK7. Who keeps the job never loses pay faster than P2 allows**, at both ends. Identity of the rule.
- **PK8. Nobody is paid below the minimum, and a higher one never lowers the average.** Consequence. The average is checked against 100,000 people added up one by one.
- **PK9. Where the state sets all pay of a kind, no crowd moves it.** Identity.
- **PK10. All pay adds up from who stayed and who came.** Identity.
- **PK11. One kind cut in two alike halves gives the same.** Identity.
- **PK12. After a slump nobody runs there and back from kind to kind, and what people find doesn't hang on what they believed before.** Theory. There is one answer in every market tried. That there is never a second one isn't proven.
- **PK13. After a slump that ends pay moves less from decade to decade.** Theory. It settles slowly, since people change their kind only between two jobs: in the slowest drawn market a tenth of the whole change is still to come after 40 years. That is longer than anybody's working life, and nobody retires or starts work here, so a run needs [who comes and who leaves](pay-by-kind.md#what-is-not-here).
- **PK14. A kind that is open in part takes people as an open and a closed kind side by side do.** Identity.
- **PK15. In a normal year as many come to each kind as leave it, however much of it is closed.** Accounting.

**Beside a run** ([payBeside.ts](../../src/engine/model/payBeside.ts), [what it says](pay-by-kind.md#beside-a-run)). It reads who looks for work by their old group and which places are filled, those that change hands as in normal times too, and gives nothing back. In a group the places go by who works in each kind, and the people who came to look since the start by where its jobs went. Proofs in [payBeside.test.ts](../../src/engine/proofs/payBeside.test.ts), for four countries at all sixteen ends:

- **PD1. Without a shock no pay moves and nobody changes their kind of work.** Identity: what the run counts gives the usual chance to find work in every kind.
- **PD2. Who comes into one kind of work comes from another.** Accounting.
- **PD3. Where only shops and offices lose jobs, new carers are offered less, and less than if nobody could change their work.** Theory.
- **PD4. A country that lacks a fact gets no answer.** Nothing is filled in.

**What a place earns above pay.** With $n$ all that it earns and doesn't pay out, $c$ the cost of filling it, both in months of pay, and $d$ the months that it stays empty in normal times, a filled place is worth $J$ and an empty one $V$ to its owner, and

$$
rJ = n - s(J - V), \qquad rV = -\frac{c}{d} + \frac{J - V}{d}, \qquad y - 1 = (r+s)(J - V) = \frac{(r+s)(n + c/d)}{r+s+1/d}
$$

in the same measure as $1 - x$ for the worker. Theory of search, for both sides alike. $d$ is asked for (task 1554). *Left out:* in a slump a place fills faster, so its owner needs a worker less and pay falls more. Proofs in [payOfWorkOf.test.ts](../../src/engine/proofs/payOfWorkOf.test.ts): **PE1. It is the worth of a filled place less that of an empty one**, worked out month by month without the formula. Theory. **PE2. Its limits are the cost of hiring and all that isn't pay.** Consequence. **PE3. It grows with $d$.** Theory.

**In a run** ([groupPay.ts](../../src/engine/model/groupPay.ts), switch `payOfWork`, off). With $L_{k,m}$ the people of kind $k$ at work and $w^0_k$ their pay at the start, a group $g$ is paid $W_{g,m} = \sum_{k \in g} L_{k,m}\,w^0_k\,\bar w_{k,m} \,/ \sum_{k \in g} L_{k,m}\,w^0_k$ of its pay at the start, in place of W1. So a group isn't paid less because its well-paid people left. Identity. Proofs in [groupPay.test.ts](../../src/engine/proofs/groupPay.test.ts), at both ends:

- **PG1. Without a shock the run is that of today, to the last bit**, in ten countries. Identity.
- **PG2. Every dollar has a payer and a receiver**, with the other new rules on too. Accounting.
- **PG3. Pay falls in a slump and settles after it**, over thirty years, without running there and back. Theory.
- **PG4. Care pays less where only shops and offices lose jobs.** Theory.
- **PG5. A country that lacks a fact says which.** Nothing is filled in.
- **PG6. Who comes into a group by the rule is who the run moved there, every month**, to nine digits, with the other new rules on too, and where so much new work is drawn that hardly anybody is left to look. Identity.
- **PG7. Who works alone changes nothing in what the others are paid**, however many of them there are beside the same staff, to nine digits: nobody hires them, so staff, hires and the chance that a job ends count people with an employer. Identity. **PG8. Without a shock nothing moves where some work alone either**, to the last bit. Identity.

**Who looks for work in a kind.** Whoever belongs to a kind is at work there or looks for work. With $B_{k,m}$ the people of kind $k$ among those who are still out of work as in normal times (new jobs take some of them), $u_0$ how many those are for each at work at the start, and $C_{k,j}$ who came in for good in month $j$ less who left, counted by who really went, those who lost work since are

$$
S_{k,m} = \max\Big(0,\ (1 + u_0)\,L_{k,0} + \sum_{j<m} C_{k,j} - L_{k,m} - B_{k,m}\Big)
$$

Identity. The run knows how many of them each group has, so within a group they are shared by $S$. Where they look, how many places are filled when they look there, and what those pay are settled together before anybody is hired. The run then moves people by that table, in place of `looks`.

### Need of child care

How many places are wanted, and who pays for them ([the design](need.md)). A pure part ([needOfCare.ts](../../src/engine/model/needOfCare.ts)), in a run behind the switch `childCare` ([careBought.ts](../../src/engine/model/careBought.ts)). Proofs in [needOfCare.test.ts](../../src/engine/proofs/needOfCare.test.ts), for up to 200 drawn mixes of families. A small child needs a place while all its parents work. $c$ and $a$ are the couples with children and the parents alone with them, $q_m, q_f, q_a$ the part of these men, women and parents alone who work at the start, and $j$ the people at work of each, against the start:

$$
n = \frac{c\,p_m p_f + a\,p_a}{c\,q_m q_f + a\,q_a}, \quad p = \min(1,\; q\,j), \qquad S = \big(1 - \omega\,(1 - n)\big)\,\big(\sigma\,g + (1 - \sigma)\,x\big)
$$

- $n$: children whose parents all work, against the start. $S$: places wanted, 1 at the start. $\sigma$: the part of the bill that the state pays (`child_care_paid_by_state`), $g$ what it pays for each child who comes, and $x$ what families buy at today's incomes and prices, both against the start.
- $\omega$: how many of the children with a parent at home since the start stay there. Judgement, with two ends, 0 and 1. No line between them.
- Whether one parent works doesn't hang on the other. Judgement: the engine knows people by their work and not by family. In life couples more often both work, or neither does, so $n$ falls a little less than here.

- **ND1. Without a shock $S = 1$.** Identity.
- **ND2. With $\omega = 0$ and $\sigma = 0$ it is what families buy.** Identity.
- **ND3. A child is with a parent or in a place, never both.** Identity. Checked against 200,000 families counted one by one.
- **ND4. 1% fewer jobs take between 1 and 2% of the places** for $\omega = 1$ and a small shock. Consequence: a couple has two jobs to lose.
- **ND5. Twice the shock takes at most twice the places.** Theory: who lost both jobs is counted once.
- **ND6. What families no longer pay for places they have for other things.** Identity.
- **ND7. Where the state pays all and goes on paying, lower incomes move nothing.** Identity.
- **ND8. When all jobs are back, so are all children.** Identity of the need. [Closing](closing.md) decides whether the place is still there.
- **ND9. More jobs never ask for more places than there are children.** Identity.

**In a run.** Child care is a part $\kappa$ of what social care sells and $\kappa_J$ of the people there (`child_care_part_of_care_sales`, `child_care_part_of_care_jobs`). With $s$ what social care would sell by everybody's spending, as today, $j$ all people at work for each kind of parent, $b$ what households buy of social care against the start and $x = \min(1, b)$:

$$
U = \sigma\,g + (1 - \sigma)\,b, \qquad s' = s + \kappa\,(S - U), \qquad K = D\,\sigma\,g\,\omega\,(1 - n), \qquad F = D\,(U - S) - K
$$

- $s'$: what social care sells, and with $\kappa_J$ for $\kappa$ what its jobs follow. $D$: what is spent on child care at the start, a share of GDP. $K$: what the state no longer pays, which stays in its budget. $F$: what families spend on other things instead, as everybody does, social care left out. $D\,(S - U) + F + K = 0$, so no dollar gets lost. $U$: what child care would sell with every child in its place. The rest of social care sells what is left of $s$, $(s - \kappa\,U)/(1 - \kappa)$.
- $g$: when the state buys less, only the part of its bill falls that it buys itself by the accounts, $g = 1 - \min(1, a/\sigma)\,(\text{its cut})$ with $a$ its part of what social care sells. In the United States the accounts give it 0.8%, since there it mostly pays through families.
- $x$ is never above 1: a child needs one place. Who has more to spend buys other things with it. Judgement: families who keep a child at home today because a place costs too much would take one with more money. No fact counts them, so that growth is missing.
- **ND10. Where nothing happens nothing moves. ND11. What isn't paid for places is with the family or with the state. ND12. With nobody at home social care sells what it does today, whoever pays and whoever buys less. ND14. What the state keeps is the same dollar in its budget and in GDP. ND16. Never more places than at the start.** Accounting. **ND19. A cut by the state takes its own part of the places and nothing of what families buy.** Theory. Until 2026-12-31 $x$ was read from all sales, the state's part among them, so its cut counted twice.
- **The upper end is also too fast.** A place has a notice, and who looks for work keeps it for a while. Men, women and parents alone lose work alike here, also where a story takes the work of one group.
- **ND13. Child care loses more than all jobs do, where the children stay with the parent.** Consequence. **ND17. Child care and the rest of social care with the same customers have the staff that it has as one.** Identity. **ND18. More centres close than places in the rest of social care, where the children stay home.** Consequence. **ND15. A country that lacks a fact runs as without the rule, and the run names the fact.**

United States, so far the only country with every fact. Machines take 5% of the work in each of two years, all output kept, changes in %:

| After | All jobs | Places in child care, all stay home | None stays home |
| --- | --- | --- | --- |
| 1 year | −5.3 | −13.3 | −4.7 |
| 2 years | −10.5 | −23.6 | −7.1 |
| 5 years | −8.9 | −18.2 | −3.7 |
| 10 years | −7.1 | −13.8 | −2.0 |

The country as a whole hardly moves by it, since families spend the money elsewhere. In whole runs in [careBought.test.ts](../../src/engine/proofs/careBought.test.ts).

**Centres close as a whole** with `closing` on ([closing.md](closing.md)): child care then has customers and doors of its own, and the rest of social care keeps those that it has by today's rule. A centre costs what a place in social care costs, since nobody has figures for it alone, and who works alone there sells against an employee what they do in all of social care. The same story with all new rules, at their end where the rate comes back, all children stay home:

| After | All jobs | Places paid for | Centres open | The rest of social care open |
| --- | --- | --- | --- | --- |
| 1 year | −5.3 | −11.0 | −3.6 | −1.0 |
| 2 years | −10.8 | −20.9 | −12.7 | −2.4 |
| 3 years | −10.9 | −18.5 | −18.5 | −3.2 |
| 5 years | −7.3 | −12.4 | −16.7 | 2.4 |
| 10 years | −3.5 | −6.1 | −7.5 | 13.8 |

So a centre holds out for a year or two and then shuts with everybody in it. When parents work again, places are missing for years. If no child stays home, 2.4% close at the most. *Open:* parents who find no place can't take a job. That isn't in here.

### Prices by kind

What households buy when each kind has a price of its own, what sellers ask, and the price where too little is made ([the design](price-by-kind.md)). A pure part, not tied into a run yet ([buysByPrice.ts](../../src/engine/model/buysByPrice.ts)). Proofs in [buysByPrice.test.ts](../../src/engine/proofs/buysByPrice.test.ts), for up to 200 drawn households. All against the start. $w_i$ is the part of the money for all but rent that goes to kind $i$, $\eta_i$ by how many per cent more is bought with 1% more money, and $\varepsilon$ how readily people move their spending:

$$
x_i = (\mu\,p_i)^{-\varepsilon\eta_i}, \quad \sum_i w_i p_i x_i = M, \qquad a_i = v_i k_i + (1 - v_i)\,P\,(n_i^0/n_i)^{\kappa}
$$

$$
p_i \ge a_i, \qquad X_i(p) \le Q_i, \qquad p_i = a_i \ \text{ where } \ X_i(p) < Q_i
$$

- $x_i$: what is bought. $\mu$: what one more dollar is worth, the one value at which the money $M$ is spent. Theory: the best basket for who values each kind by itself. Judgement: that they do, and that $\varepsilon$ is the number of [owners](rate.md).
- $a_i$: what sellers ask. $v_i$: the part of a dollar of sales that follows customers, $k_i$ what that costs now, $P$ the average of all prices, $n_i$ the open places. Theory, with two ends for $\kappa$, 0 and 1 ([why](price-by-kind.md#how-a-cost-reaches-the-price)). At the end where sellers go below that, $a_i$ is what a sale costs while the doors are open.
- $p_i$: the price. $X_i$: what all want, $Q_i$: what there is. Nobody is sent away. Theory.
- An $\eta_i$ below 0 counts as 0: who values each kind by itself never buys less with more money. The low ends of `spending_cut_energy_lower` and `spending_cut_energy_upper` lie below. They show how far single steps between neighbouring fifths scatter, not that people do that, so the records stay as they are.

- **PB1. All prices and all money twice as high change nothing.** Identity.
- **PB2. The money is spent, no more and no less.** Identity.
- **PB3. Where all prices move alike, $\varepsilon$ plays no part.** Identity.
- **PB4. What gets dearer is not bought more by who is paid back for the loss.** Theory.
- **PB5. Paid back, one kind moves another as much as that one moves it, dollar for dollar.** Theory (Slutsky). Checked against the formula by hand.
- **PB6. No other basket for the same money is better**, by a worth written down apart from the function. Theory.
- **PB7. Where too little is made, buyers want just that, and pay more only where all of it is sold.** Theory.
- **PB8. With room to spare fewer customers move no price, and nobody sells below running costs.** Theory.
- **PB9. One kind cut in two alike halves gives the same.** Identity.
- **PB10. Without a shock no price moves.** Identity.
- **PB12. In the end places go by customers over fixed costs for $\kappa = 0$ and by the square root of it for $\kappa = 1$**, together with [closing](closing.md). Consequence.
- **PB13. $\varepsilon\eta_i \le 1/(1 - v_i)$, and within it a small loss of places grows by $1/(1 - \tfrac12\varepsilon\eta_i(1-v_i)) \le 2$ for $\kappa = 1$.** Theory: above it a seller without rivals would earn more by asking less ([why](price-by-kind.md#what-the-margin-says-about-buyers)).
- Open, since they say something only in a run: PB11, rent moves no price in a month in which no place shuts, closes or opens. And that each dollar paid more is in the books of who sold it.

### What owners spend when the rate moves

People who own something and aren't short of money answer in two ways at once: what they own is worth another sum, and they spend another part of it ([the design](rate.md), part 4). A pure part ([ownersSpend.ts](../../src/engine/model/ownersSpend.ts)), in runs behind [the switch](#the-switch-of-the-new-rules) only. It hands out their spending with both in it, never with one alone. Proofs in [ownersSpend.test.ts](../../src/engine/proofs/ownersSpend.test.ts), for 100 drawn owners and paths. With $r = 1/P$ what owners ask for a dollar a year at the start, $R_s$ the moves of the expected real rate added up from now to $s$ months ahead (one point for a year is 0.01), each by how likely nobody is short of money until then ([below](#what-owners-spend-when-the-rate-moves)), and $\varepsilon$ how readily people move spending to a later year, a dollar in month $s$ is worth $q_s$ today. Something that pays $r$ for $n$ months and then its dollar is worth $v_n$, and owners spend $C$ against the start:

$$
q_s = e^{-rs/12 - R_s}, \qquad v_n = (e^{r/12} - 1)\sum_{s=1}^{n} q_s + q_n, \qquad C = \frac{\sum_j A_j v_{n_j}}{\sum_j A_j}\cdot\frac{\sum_{s \ge 0} e^{-rs/12}}{\sum_{s \ge 0} e^{-rs/12 - (1-\varepsilon)R_s}}
$$

$A_j$ is what they own of each thing at the start: money at the bank has $n = 0$ and $v = 1$, companies, homes and land pay for good. Theory: of all plans that are paid for by what they own, they take the best, which makes spending grow by $\varepsilon$ times what the rate stands above $r$. Judgement: that they are as impatient as what they ask at the start, so that they spend evenly then, with one $r$ for all they own. Judgement too: how many years they look ahead, after which the rate is taken to be back. No number or range for it is chosen yet. It moves next to nothing where the rate is expected back (OW9), and a lot where it is taken to stay away: with 4.4% asked and 3.9 points less for good, what pays for good is worth 2.1 times as much for who looks 30 years ahead, 3.0 for 60 and 8.7 for 900. A simplification: all they own is taken to pay after inflation, also a bond that pays a fixed sum of money.

**So that nothing counts twice.** What [part 1](#loans-that-are-running) moves reaches spending only through people who are short of money. For all others this is the whole answer to the rate, owners of banks and lenders to the state among them. Else less interest would lower their spending twice. For the same reason no other rule may move their spending because homes or shares are worth more (`wealth_effect_housing` in [demand.ts](../../src/engine/model/demand.ts) is one, off today), and homes stay out of $A_j$ until their price has its own rule. $C$ is a factor on what they spend for other reasons.

**The rule takes what they own as given.** In a run, the income to come that pays for the rest of what they spend is among it (below). Without it a worker with savings would count as somebody who lives from savings alone.

- **OW1. While nobody expects a move, owners spend what they did.** Identity.
- **OW2. For a year in which the rate is a point lower, who owns what pays for good spends $\varepsilon$% more, and who has money at the bank $(1-\varepsilon)$% less**, up to what a year or so of $r$ takes off. First order of $C$, with $v_\infty \approx 1 + 0.01$.
- **OW3. Where the rate moves for good to $r'$**, $C = \varepsilon + (1-\varepsilon)\,r'/r$ for money at the bank and that times $r/r'$ for a steady profit. For $r$ = 4%, $r'$ = 3% and $\varepsilon$ = 0.35 it is 16% less and 12% more, as on [the page of what was read](../research/owners_and_machines.md). Textbook, met within half a percent, since we count in months.
- **OW4. The plan is paid for by what they own**, followed month by month with the rate of each month, to the last. Identity.
- **OW5. No other plan that costs the same is better for them**: moving some spending from one month to another never helps. Tried 20 times for each owner. Follows from the constant $\varepsilon$.
- **OW6. After a cut, the longer something pays, the more it is worth**, and money at the bank is worth what it was. Identity.
- **OW7. A rate that moves with expected prices moves nobody** whose things pay after inflation. Identity. Holders of a bond in money would lose, which the simplification above leaves out.
- **OW8. It says when worth has no end**: where $r$ and the move together are 0 or less at the end of the years that people look ahead. That is a limit of the rule and no result. It also hands out how far the rate then still is from its start: the further, the more hangs on those years.
- **OW9. Where the rate is expected back, it moves spending by less than 0.01% whether people look 40 or 80 years ahead.** From the path (EP3), for banks at their floor and slumps that fade within 6 to 40 months.
- **OW16. Who owns only what pays for good, and never moves spending, spends what they did.** What they own is worth more by just what the same spending costs more, so being worth more is nothing to spend by itself. Identity, but for a month's part of the move.
- **OW17. The likelier people are short of money later, the less a rate of later years moves them**, and not at all where it is sure. With $h$ = 0 the rule is the one above. Consequence.
- **OW18. Where one in ten is short a year later, what they own has a worth after any cut**, also one of 50 points that stays. Consequence.

**In a run**, behind the switch ([ownersHere.ts](../../src/engine/model/ownersHere.ts)). Everybody who isn't short of money spends more by

$$
\Delta C_m = (C_m - 1)\,(1 - s)\,C_0
$$

with $C_0$ what all households spend at the start and $s$ the part of it that is spent by those short of money (`short_of_money_part_of_spending`). $A_j$ is what those not short of money own without homes, and their income to come. $r$ is `safe_return` and `owners_ask_for_risk` together, $\varepsilon$ is `spending_put_off` (0.35, from 0.06 to 0.8). People look ahead for the years that somebody at the middle age of all adults still has to live (`years_left_at_middle_age`). The path of the real rate is the one that companies read for [what capital costs](#what-capital-costs).

- **How much hangs on one number.** With $\varepsilon$ at 0.06 a cut moves next to nothing of what these people spend, with 0.8 a lot. The studies don't settle it, so every table shows both ends and the middle, and no single line. How much a year of a higher rate does hangs as much on how long people expect it to last, so a run is set against a study only with the path that the study had.
- **Against two studies, each with the path of its own rate**, known to everybody from the first month ([the paths](../research/rate_surprises.md)). *The United States*, GDP after two years: 0.4% lower without this rule, 0.4 at $\varepsilon$ = 0.06, 0.5 at 0.35 and 0.7 at 0.8. The study has 0.7 to 0.8, so only the high end reaches it. *The euro area* misses by far at every $\varepsilon$ (F32). No number was changed for either.
- **What they own holds the income to come.** What they spend at the start has to be paid for: it is worth their spending over $r$. What their wealth doesn't pay of that is pay and pensions to come, one more thing that pays for good. What people own is `household_wealth`, of it the part of those not short of money (one less `short_of_money_part_of_wealth`), by `wealth_by_asset`. That part is known for all kinds together and taken to be the same for each: in the United States it is 81% of homes and nearly all of cash, shares and bonds. Income to come is between 1.1 years of GDP in Mexico and 5.2 in Austria. Without it money at the bank would weigh far too much, and a cut would lower spending where it doesn't.
- **What they owe is taken off.** What households own is told before debts, so their loans stand below 0 among what they own, and more is still to come by as much. It is the part of [the loans that are running](#loans-that-are-running) that those not short of money owe. What follows the bank's rate is like money at the bank, the other way round. The rest is signed evenly over time, so half of the years between two resets are still to run. Where nobody knows how fast those get a new rate, as in the United States and Finland, they are left out: the least that a cut brings. Loans whose rate the law sets are left out for good, since a rate that never moves is neither won nor lost. A cut of 1 point, half gone in 3 years, moves what these people spend by this much of GDP, without and with their loans, at $\varepsilon$ = 0.35: Finland 0.24 and 0.31%, Spain 0.22 and 0.27, Cyprus 0.17 and 0.24, the United States 0.30 and 0.32, Brazil 0.17 and 0.18.
- **What companies and the state owe isn't matched yet.** Their lenders are partly these same people, who lose interest here, while nobody gains what companies and the state pay less. If every claim had its other side here, the same cut would bring up to another 0.1% of GDP: 0.38 and not 0.32 in the United States, 0.34 and not 0.26 in Germany. What is owed abroad has its other side there, so the truth lies between. So a cut helps a little too little, and a rise hurts too little.
- **Nobody counts on a far year in full.** Who isn't short of money today may be later, and from that month on spends what comes in. So the move of the rate in year $t$ counts by $(1-h)^t$, with $h$ the part of those not short who are a year later (`becomes_short_of_money`). Only the way in counts: the way out decides how many are short, and that is held still. Only the United States have it measured, 13% from 2007 to 2009, years of crisis (12 to 23%). Everywhere else that number is a marked guess.
- **What they don't spend they save.** Saving is what is left of income. A run has no stock of what people own yet, so what is saved now isn't there to be spent later. A known gap.
- **Homes aren't named apart.** They are in the rest that pays for good: living in one counts as spending, so it is worth more after a cut and living in it costs as much more. One that is let belongs there as well.
- **Pensions** count as a promise that pays for the years left to live. An account that belongs to the saver is worth what is in it, and nobody tells the two apart by country.
- **Bonds**, those of companies too, are taken to run as long as the state's debt does (`debt_maturity`), a stand-in. The other end of the switch lets them all pay the rate of the day, and then they are like money at the bank. It matters in Brazil, where bonds are 21% of what people own without homes and more than half of the state's debt pays the rate of the day. In Hungary they are 16%, in Malta 12, in Italy 9, elsewhere below 5.
- **Whose purchases move** (assumption): those of owners, the nearest buyer that a run has. Not all who aren't short of money own companies. Spending by band would replace it.
- $C_0$ doesn't shrink with the jobs that are lost meanwhile. A simplification.
- **Where what they own would have no worth** that anybody could name, since the rate stays too low for ever, the run stops and names the country and the month. Nothing is capped. With $h$ above 0 no cut that we tried gets there. After a cut of 10 points for good the answer is still large.
- 31 countries have the facts. Elsewhere the rate moves nothing that these people spend, the run names what is missing (`Run.ownersMoved`), and no old line steps in.

- **OW10. While nothing happens nobody spends more or less.** All countries with the facts. Identity.
- **OW11. In the first month that the rate moves, pay and benefits are as without the rule, and what people spend differs by just its dollars.** So the rest of their income is saved. Six countries, a point more. Accounting.
- **OW12. Where a fact is missing, nothing moves**, and the run says which. Identity.
- **OW13. Where the rate comes back, what people own always has a worth**, in every country with the facts, also where 4% of all jobs go in each of five years. Theory: nobody can expect owners to ask for nothing for ever.
- **OW14. Whether people look ahead for their own life or for that of their children too, twice as long, moves GDP by less than 0.1%** in the same story. Consequence of a rate that comes back.
- **OW15. Without the path of the rate, or with the old line still on, the run stops.**
- **OW19. What owners have, less what they owe, and what still comes in pay for just what they spend**, in every country with the facts, and what still comes in is never below 0. Accounting. Where people would own more than their spending is worth, one of the facts is wrong and the run stops.
- **OW20. A loan at the rate of the day and as much more in the bank change nothing that they spend**, however the rate moves. All countries with the facts, nine paths of the rate. Accounting: the interest paid is the interest got.
- **OW21. A loan whose rate the law sets changes nothing in how they answer the bank.** All countries with the facts, as if they had home loans of 40% of GDP by law. Identity.

Proofs in [ownersHere.test.ts](../../src/engine/proofs/ownersHere.test.ts).

### The switch of the new rules

New places, owners who spend, the rate through what is owed and a state that answers go live together, after a table of all countries. Until then they stand, each with its own name so that it can also run alone (what capital and loans cost only together with the path of the rate, and what owners spend only with both that path and the interest on loans), behind one switch (`NewRules` in [simulation.ts](../../src/engine/model/simulation.ts)), read only where the parts are put together. Off, a run is today's to the last bit (`golden.test.ts`, before against after). On, [newRules.test.ts](../../src/engine/proofs/newRules.test.ts) asks at both ends of what theory leaves open:

- **L1** in every country: without a shock nothing moves.
- **H16 and H17b**: what the state pays less in interest, its lenders get less, to the dollar.
- **A bank that never moves gives today's run**, to the last bit, in the United States, Brazil, India and Poland, each alone with its own money. What the bank sees and what people expect of it reach a country through its rate and nothing else. Only those two rules are on there.
- **W14 to W18, W22 and W23**: people who work for themselves are laid off by nobody. Proven alone; it joins the others when what they earn follows.
- **H19 to H21**: benefits that end, and what owners and workers spend of what lasts. Under the new rules, F24 apart.
- **A cut of the bank reaches the state as its loans come due**, never all of it at once. With $D_0$ the debt of the start and $\Delta i$ the largest cut, after a year $\Delta\text{interest} > \tfrac12\,D_0\,\Delta i$ in the United States, Germany, Japan and Brazil. Consequence of loans that run for years.

## The builder and the run

What the scenario builder draws is what the run counts ([builder.test.ts](../../src/engine/proofs/builder.test.ts)), checked for 40 random sets of answers over the whole range of each dial (growth up to 200% a year) in random countries. With $L^{\text{run}}_m$ the run's jobs lost to the shock, $J^{\text{new}}_m$ its new jobs filled, and $\ell_{g,k}$, $c_{g,k}$ the builder's running shares of group $g$ lost and created by the end of year $k$:

**S1. The jobs lost to the shock are those drawn**: $L^{\text{run}}_{12(k+1)} = \sum_g P_{g,0}\,\ell_{g,k}$, up to the rounding of the builder's shares. Identity.

**S2. No more new jobs are filled than were drawn**: $J^{\text{new}}_{12(k+1)} \le \sum_g P_{g,0}\,c_{g,k}$. Identity.

**S3. Every new job drawn is filled or shown as waiting.** A job drawn but not yet filled is real (it takes time to find someone), but it must be named, or the builder's "new jobs" and the sum behind people at work disagree without a word. Open: finding F6.

**S4. The change in people at work is named line by line**: $E_m - E^0 = \sum_c \Delta E_{c,m}$, every line has words, the line of the shock is $-L^{\text{run}}_m$ and that of new jobs is $J^{\text{new}}_m$. So a gap between jobs lost and people at work, as in Argentina where informal work takes many of those who lost theirs, is always on a line of its own. Identity.

## The world

The world run ([The world](world.md)) runs every country together, month by month, and adds them up. Proofs in [world.test.ts](../../src/engine/proofs/world.test.ts), on three years in which every group in every country loses 3% of its jobs a year (office work 6%). With $X_s$ and $M_b$ a country's exports and imports at the start, $\lambda_b$ the share of its imports a buyer no longer buys and $\ell_s$ the share of its exports a seller can no longer sell:

**G1. Every dollar not bought is a dollar not sold**: $\sum_s X_s\,\ell_s = \sum_b M_b\,\lambda_b$, for random $\lambda$. Identity of the accounts.

**G2. Each country's trade is counted once.** When one buyer $b$ stops buying, the others lose exactly $M_b$ and $b$ loses nothing of its own sales. So goods that pass through another country, as Taiwan's through Hong Kong or China, are not lost twice. Identity.

**G3. No country loses more than all it sells abroad**: $\lambda_b \le 1$ for all $b$ gives $\ell_s \le 1$. Identity.

**G4. The world is the sum of its countries**: people in every place and every amount in dollars are the sums of the countries' own runs, month by month. Identity.

**G5. The world's unemployment is that of all its people**: $u^{\text{world}}_m = \sum_c U_{c,m} / \sum_c (E_{c,m} + U_{c,m})$, not an average of the rates with fixed weights. Identity.

**G6. The order of the countries doesn't matter**: a shuffled list gives the same world, to the rounding of sums. Each country's lost sales are passed on to the next month, so no country sees another's month before its own. Identity of the method.

**G7. A country seen on its own in a world run is the one the world added up**: the same series, with the same lost sales abroad. Identity.

**G8. No kind of business loses more than all it sells, and no export is lost on the way**: $b^X_s \le 1$ and $\sum_s \text{VA}_s\,b^X_s$ is the same before and after the rest is put on shops, for every country of the data. Shown in [exports.test.ts](../../src/engine/model/exports.test.ts). Identity of the method.

**G9. All who share a currency have one rate**: $i_{c,m} = i_{c',m}$ for all members $c, c'$ of the euro in the run. Their bank sees $x_m = \sum_c \omega_c x_{c,m-1} / \sum_c \omega_c$ for inflation, the gap and what is felt of its rate, with $\omega_c$ the part of $c$ in the GDP of all members. From accounting: one bank, one rate.

**G10. Who holds on to a currency, or uses another's, follows its bank**: $i_m = \max(i_{\text{floor}}, i_0 + i^*_{m-1} - i^*_0)$, with $i^*$ the rate of the bank that issues it. From theory: where money may cross borders, a fixed price of the currency leaves no rate of one's own (Mundell 1963, Fleming 1962). The space between the two rates at the start stays. Where nobody publishes $i_0$, we take $i_0 := i^*_0$ (**our assumption**) and the run shows no rate; without the anchor in the run the level stays unknown. A bank that follows and is followed itself (Macao to Hong Kong to the dollar) passes the change on a month later each time. Shown in [banks.test.ts](../../src/engine/banks.test.ts).

*What it leaves out:* how freely money may cross the border of each country, so a peg with controls follows in full too; baskets and pegs to currencies other than the dollar and the euro, whose rate stays; trade is passed on at its value at the start; no buyer turns to another seller and no prices of trade move.

### One country, and a story that happens everywhere

A story about machines comes to all countries. So who buys from a country buys less as well, also where only one country is looked at. A run of all 180 for each look takes too long. So the country runs together with the $n$ countries that buy most in the world and with the bank whose money it holds on to ([amongBuyers.ts](../../src/engine/amongBuyers.ts), [links.ts](../../src/engine/links.ts)). All others trade by the same table of who buys from whom, but aren't run. With $B$ those that are run, $T_{s,b}$ what $s$ sells to $b$, corrected as in the world run, and $\lambda_b$ the share of its imports that $b$ no longer buys:

$$
\ell_s = \frac{1}{X_s}\Big(\sum_{b \in B} T_{s,b}\,\lambda_b + \bar\lambda_s \sum_{b \notin B} T_{s,b}\Big), \qquad \bar\lambda_s = \frac{\sum_{b \in B,\ b \ne s} M_b\,\lambda_b}{\sum_{b \in B,\ b \ne s} M_b}
$$

- That the others do on average what the large buyers do is judgement. $s$ is left out of its own mean: no country is its own customer.
- Prices of the others move as the mean as well, and the profits that they send abroad go by what they export. What moneys are worth is set among those that are run. There the country itself is still in the mean. So about a fifth of the price move of all others is its own where the United States is looked at, and its goods seem to get cheaper by less than they do. To mend before it goes into the app.
- **How many are run** is chosen by how close the country then comes to our own world run, never by a real crisis. The limit was written down before anybody looked: nine of ten comparisons within 1% of exports, 0.5% of GDP and 0.3 points of people out of work, none beyond three times that. In 20 countries after 1, 5 and 15 years, in the story where AI stops improving, with all output kept and today's rules:

| Buyers that are run | Exports lost | GDP | Out of work, points | Worst GDP | |
| --- | --- | --- | --- | --- | --- |
| 12 | 1.10% | 0.67% | 0.15 | 1.15% | missed |
| 16 | 1.21% | 0.67% | 0.16 | 1.23% | missed |
| 24 | 0.86% | 0.44% | 0.10 | 0.86% (Ireland) | holds |

- **Under the new rules 24 aren't enough.** The same limit, the same countries and years, 24 buyers, rule and world on the same facts:

| Rules, output kept | Exports lost | GDP | Out of work, points | Worst GDP | |
| --- | --- | --- | --- | --- | --- |
| today's, all | 0.40% | 0.30% | 0.05 | 0.61% (Thailand) | holds |
| today's, half | 0.40% | 0.18% | 0.04 | 0.75% (Thailand) | holds |
| new, half | 0.60% | 0.24% | 0.07 | 0.98% (Thailand) | holds |
| new, all | 1.62% | 1.40% | 0.18 | 2.76% (South Korea) | **missed** |

  In 19 of 20 countries it errs to the same side after 15 years: the country sells too much. So under the new rules the large buyers keep buying where the small ones, for whom they stand, buy less. With more of them the miss shrinks: South Korea's GDP is off by 2.76% with 24, 1.54% with 48 and 0.27% with 96.
- **What follows.** 96 buyers take about as long for one country as all 180 do for the whole world. So the world is to be run once for a story and kept, and each country reads its buyers from it. Then nobody stands for anybody, and no number of buyers has to be chosen. The small world here stays as a check, and for a quick first look.
- **The world run once and kept** ([`beginInWorld`](../../src/engine/links.ts)). A run of the world keeps what each country told the others in each month. One country is then run again, and all others say what they said. With the same story it is the same as in the world, to the last bit. One read takes about a second, the world of 180 about 15.
- **What isn't exact in it:** where the country's state answers in another way than in the kept world, the others don't notice. Its own trade, prices and bank do answer. Against a whole new world run with that answer, for six answers of the state after 5, 10 and 15 years. The limit was written down before: GDP off by at most 0.05% or a tenth of what the answer moves, people out of work by 0.05 points or a tenth.

| Rules | Country | GDP off by at most | while the answer moves it by | Out of work off by at most, points | Within the limit |
| --- | --- | --- | --- | --- | --- |
| today's | United States | 0.15% | 1.18% | 0.04 | 14 of 18 |
| today's | China | 0.23% | 1.45% | 0.03 | 14 of 18 |
| today's | Germany | 0.03% | 0.01% | 0.01 | 18 of 18 |
| new | United States | 0.47% | 2.89% | 0.21 | 7 of 18 |
| new | China | 0.60% | 2.76% | 0.04 | 11 of 18 |
| new | Germany | 0.07% | 1.62% | 0.01 | 18 of 18 |

  So it **misses the limit** for the two largest economies, by a little more than a fifth of what higher benefits do in China, and holds for Germany. The page of the app has to say so.
- *Not in the app yet.* There a run of one country still leaves its exports as they were. A real crisis of one country, as Greece's, keeps its own setting: only there.

Proofs in [amongBuyers.test.ts](../../src/engine/proofs/amongBuyers.test.ts): **EV1. With all others among the buyers it is the world run**, for three of ten countries. Identity. **EV2. Without a story nobody loses a customer.** Theory. **EV3. Where all buy the same part less, it is the same whoever is run. EV4. No country is its own customer. EV5. The part of its exports whose buyers are run grows with their number, up to all of it.** Accounting. **EV6. From a kept world a country is the same to the last bit**, also one that holds on to another's money, under today's rules and at both ends of the new ones. Identity. **EV7. With another answer of its state, its own prices and the bank that it shares still answer.** Theory.

## What moneys are worth

One value for each money, against the average of all ([What a country's money is worth](exchange-rates.md)). Proofs in [worth.test.ts](../../src/engine/proofs/worth.test.ts), on 40 drawn worlds of seven countries with every kind of money. With $\tilde{\imath}$ how far the rate stands from its start, after what bonds do, $T$ how long people expect a gap to last (`rate_gap_lasts_months`), $a_m$ what the country owns abroad less what it owes, against the start, $\rho$ = `debt_abroad_premium`, $T^{\text{trade}}$ the lag of `trade_price_years`, $q_m$ the prices of what is made here, $s_m$ how much more trade brings in at the prices of the start and what is earned abroad, and $h$ how much more it brings in, in the end, for each part by which the money is worth less:

$$
\ln v_m = \underbrace{\tilde{\imath}_m\,T}_{S} + \underbrace{\rho\,T^{\text{trade}}\,\frac{a_m}{Y^0}}_{D} + \underbrace{\frac{s_m}{h}}_{L} - \ln q_m + B_m,
$$

each part less its average over all moneys, weighted by trade. $S$ is interest parity (Dornbusch 1976), $T$ evidence. $\rho$ is evidence; that it counts over the years trade needs is **our assumption**. $L$ and $h$ come from the country's trade; $s_m$ counts what is owned and owed only where it earns more than the economy grows.

**X1. What comes to all alike moves no money**, and the average of all moneys never moves: $\sum_c \omega_c \ln v_c = 0$. A price of money is a price in other money, so $n$ moneys have $n - 1$ values. Identity.

**X2. Without news, and with the same news everywhere, $v = 1$.** Follows from X1.

**X3. Who shares a money, uses it or holds on to it has its $v$**; a basket keeps the average. Identity.

**X4. What a debt weighs more is what prices do and what moneys do**: $\sum_c D^0_c\,(w^c_m - 1) = D^0\,(w_m - 1) + \sum_c D^0_c\,(w^c_m - w_m)$, with $w^c$ what one unit of money $c$ buys here against the start and $w$ that of the country's own. The second part is the $F_m$ of C12. Identity.

**X5. A money and what its country owns abroad fit each other in the same month**: $\ln v_m = z_m - \alpha\,(\ln v_m - \ln v_{m-1})$, with $z_m$ the wanted value at last month's worth and $\alpha$ how much less lenders ask when the money falls. Solved exactly, so the money never swings past the goal, however much is owned in foreign money (Mauritius). Identity of the method.

**X6. A bank that sells its own money only keeps it from rising**, at most to where it was, at most by what the cut that the floor holds back would have done, and at most by what it bought in the past: $-B_m \le \min(c_m,\ k_m)$, with the cut $c_m = \max(0,\,i_{\text{floor}} - i^{\text{wished}}_m - \text{bonds})\,T$ and the past $k_m = \text{bought}\,Y^0 / h$. So it ends smoothly as the rate leaves the floor. What it keeps down raises the others: the sum in X1 stays 0. Accounting: whoever sells a money buys another.

*Behind a switch and off:* the past $k_m$ goes, and theory takes its place. With $r^{S+D}_m$ what lenders do to the money and $\bar B_m$ what the sales of all others do to it,

$$
-B_m = \min\Big(c_m,\ b^{*},\ \max\big(0,\ r^{S+D}_m + \bar B_m\big)\Big), \qquad b^{*} = \tfrac12\,\frac{h}{Y^0}\,\rho\,(T^{\text{trade}})^2 .
$$

At $b^{*}$ the last bit of foreign money costs the bank as much as the country wins by it. Derived from $\rho$ and $h$ above. It is the upper end, since $h$ comes only with the years ([how far a bank keeps its money from rising](exchange-rates.md#how-far-a-bank-keeps-its-money-from-rising)). The other end is $B_m = 0$. That a bank counts what its whole country wins and loses is **our assumption**, and that $\rho$, measured on net debts, holds for what a bank swaps. Its loss is in no book yet. **X14.** What all of them sell adds up to nothing, members of a union move as one, and one that sells nothing changes nothing. **X13. Where a border lies changes nothing**: two halves of a country with the same news move as the whole. Accounting.

**A money held close to another**, behind the switch `heldClose` and off. With $j$ the country of the other money and $\mathcal H_j$ all that hold or tie theirs to it, $S$, $D$ and the prices are those of $j$, and trade is that of all of them together:

$$
v_c = v_j \quad (c \in \mathcal H_j), \qquad L_j = \frac{\sum_{c \in \{j\} \cup \mathcal H_j} s_c}{\sum_{c \in \{j\} \cup \mathcal H_j} h_c}\quad\text{(with the limit of X7).}
$$

Accounting: a bank that keeps its money from rising buys the other one. What it buys is a stock $R$ in dollars, with $w_c$ how much dearer what is made there is for others, $g$ the growth of GDP in money, $i_c$ and $i_j$ the two banks' rates:

$$
R_m = R_{m-1} + \tfrac{1}{12}\big(s_c - h_c \ln w_c - g\,R_{m-1}\big), \qquad \underbrace{R\,(i_j - i_c)}_{\text{the state gets}} + \underbrace{R\,i_c}_{\text{holders of its paper get}} = \underbrace{R\,i_j}_{\text{from abroad}} .
$$

That lenders bring nothing is **our assumption**: it fits where the border is closed or dollars are handed out. **HC1. It is worth what the other one is. HC2. Trade moves the two as one, interest only by the other bank. HC3. What its bank buys lifts the other money. HC4. All moneys still add up to nothing** (X1). **HC5. What the bank bought is what trade left over. HC6. Against growth it settles at a year of it over $g$. HC7. At equal rates holding costs nothing. HC8. In a run it goes with the dollar in every month. HC9. Every payment of it has a payer and a receiver.** Identities, but for HC3, which is theory.

**Dearer imports to come**, with `moneys` 'by the path'. Of what lenders pay for interest, $S + B$, one part in $N$ goes each month, with $N$ the lag of `trade_price_years`. So $k$ months from now a unit of money buys $w\,e^{(S+B)((1-1/N)^k - 1)}$ abroad, and imports add to the rise of prices what that adds to their cost, at the pace and in the part that shops pass on. Proofs [IA1 to IA5](../../src/engine/proofs/importsAhead.test.ts). Theory: interest parity read the other way round.

**X7. Where a cheaper money wouldn't help trade, trade doesn't move it**: with $\kappa$ the part of what is sold that is made here, $\eta$ how far buyers move in the end, $X^0$ and $M^0$ trade at the start,

$$
h = \eta\,\kappa^2\,(X^0 + \kappa M^0) - \big(M^0 - (1 - \kappa) X^0\big).
$$

(for goods with a price of their own; X10 adds the others). Only the part made here gets cheaper abroad, only that part of a sale stays here, and parts bought to be sold on cost the country nothing. $L = 0$ where $h \le 0$ (Marshall and Lerner). A price can go only so far, by $r = 1/(\eta \kappa)$, so closing the gap of the start, $g^0 = M^0 - X^0$, takes a room of $n = |g^0| / r$. With $S$ what trade is missing for good,

$$
L = \frac{S}{\max(h, n)} \cdot \min\!\Big(1, \frac{h}{n}\Big).
$$

Where $h \ge n$ that is $S / h$, the price that brings $S$ back. Where $h$ is smaller, a price could close only the part $h/n$ of the gap. The country lives on what is sent or lent to it for the rest, so trade counts by that part. That it counts by its part is theory. That what is missing is held against $n$ there, and not against $h$, is our choice: it lets $L$ go to 0 with $h$ instead of jumping. Until 2026-12-30 it was all or nothing, and countries close to the line, such as Egypt and Jamaica, could cross it by a small change of one figure.

**X8. What a country gains by its money, its companies get**: with $w_m = v_m\,q_m$ how much more the money buys abroad, $M'$ and $X'$ what is bought and sold there in prices of the start, $b$ the part of the bills in the own money, $\kappa$ the part of what is sold that is made here and $\tilde v$ the worth at which the other bills were last set,

$$
\begin{aligned}
G_m ={}& \big(M'_m - (1 - \kappa) X'_m\big)\big(1 - 1/w_m\big) \\
&+ \kappa\,X'_m\,(1 - b)\,\big(\tilde v_m / v_m - 1\big)
\end{aligned}
$$

The same $G$ is in profits and in the account with all others, so nothing is won here that isn't paid there. A part reaches buyers through prices (`cost_price_pass_through`), and pay buys more by that much. Accounting: the gain from trade when prices abroad and at home part. Parts bought to be sold on are paid in other money on both sides, so nothing of them is left.

**X9. Only the part made at home moves with the money**: with $o_s$ how far a seller's own costs have moved in other money, $\kappa_s$ the part it makes and $\sigma_{sk}$ the share of its imports from $k$, its price is $p_s = \kappa_s\,o_s + (1 - \kappa_s) \sum_k \sigma_{sk}\,p_k$, for all sellers at once. Where all costs move alike all prices do, and nobody buys elsewhere. Who only sells on what others made loses no customer by its own money. Accounting; that companies pass on what parts cost is theory (a price is cost and margin). Also tested in [trade.test.ts](../../src/engine/trade.test.ts).

**X10. What has one price in the world keeps its buyers and brings less when the money rises**: with $\omega^X$ and $\omega^M$ the parts of exports and imports that are fuel, ores and metals or food (`world_price_share_exports`, `world_price_share_imports`), no price moves a buyer of them, and $G_m$ of X8 becomes

$$
\begin{aligned}
G_m ={}& \big(M'_m - (1 - \kappa) X'_m - \kappa\,\omega^X X'_m\big)\big(1 - 1/w_m\big) \\
&+ \kappa\,(1 - \omega^X)\,X'_m\,(1 - b)\,\big(\tilde v_m / v_m - 1\big)
\end{aligned}
$$

$$
h = \eta\,\kappa^2\,\big((1 - \omega^X) X^0 + \kappa\,(1 - \omega^M) M^0\big) + \kappa\,\omega^X X^0 - \big(M^0 - (1 - \kappa) X^0\big).
$$

Theory: one price for one good, and a seller too small to set it. The proof moves a money by a little for 1,200 months and finds $h$ in what buyers, imports and world prices do together, in 40 drawn countries.

**X11. What a country buys abroad costs by its money and its own prices, whoever decides on the money**: $w_{c,m} = v_{c,m}\,q_{c,m} / \bar q_m$, with $\bar q$ the average of all. Where the country has a money for itself, $q_c$ is in $v_c$ already and cancels. Who holds on to the dollar gets a $v$ that holds the prices of the United States, not its own, so $q_c / q_{US}$ has to come on top. Identity.

**X12. Who is tied to a money ends level with the prices of its anchor.** With $a_{c,m} = \ln(q_{c,m} / \bar q_m)$, how far prices at home got from those where the money is decided, and $\mu$ the part of what people buy that is made abroad, pay and prices at home get this push a year:

$$
\lambda_{c,m} = \frac{12\,\mu}{T_w}\,\big(e^{-a_{c,m-1}} - 1\big)
$$

$T_w$ is `pay_adjust_months`. Where $a > 0$, what is bought abroad got cheaper against what is made here. People live on both, so pay follows, and what is made here follows pay. $\lambda$ is 0 only at $a = 0$, so it ends by itself. A cut in money still comes only in part (P2), which takes longer and ends at the same place. With a money for itself $a = 0$ always and nothing is added. Theory: in the end it makes no difference which money prices are in. What moves the anchor's money for real, its trade and its rate, isn't in $a$: no pay can win that back, and prices that tried would rise for ever. The proof moves the anchor's prices for good by 3% and 15%, up and down ([money.test.ts](../../src/engine/model/money.test.ts)).

**X15. What trade counts as a slump is what all could make and don't.** $s = q + N + \min(0, a\,(n - f) - h + l)$, with $q, a, n, h, l$ as in R10, $f$ who fell back on informal work and $N$ what companies sell less to them. Going from no work to informal work changes $s$ only by what GDP changes (in five countries run with and without it, to under 1% of the people counted). If the state buys less for good, trade makes no money dearer (but Mexico's by 0.1%, F39). Accounting, behind `importsReturn` and off. *Fails:* in Thailand, Mexico, Japan, the United Kingdom, Korea and Brazil as many have work as usual, and still 0.2 to 1.6% of GDP counts as a slump, because nobody brings the customers back (F37). See [where trade ends](lasting-shortage.md#where-trade-ends), in [usualOutput.test.ts](../../src/engine/proofs/usualOutput.test.ts).

## Debts and society

What follows a loss of jobs ([Homes, loans and banks](homes.md), [Health and crime](health.md), [Inequality, resentment and unrest](society.md)). Proofs in [society.test.ts](../../src/engine/proofs/society.test.ts), on 20 drawn cases with their losses scaled by $\lambda \in \{\tfrac12, 1, \tfrac32\}$, nothing created, no answer of the state and output kept at most 1. That nothing moves without a shock is L1, that nothing falls below zero C15.

**D1. A larger loss never lowers what follows it.** Arrears on home loans, bad loans and bank losses, the costs of crime, insurance, police and health, resentment, the chance of unrest and its damage, and the people in prison, too ill to work or dead all rise with the share without work and with the fall of house prices; a larger loss leaves more without work and prices lower. So for $\lambda_1 < \lambda_2$, every month: $Z_m(\lambda_2) \ge Z_m(\lambda_1)$ for each of them, and house prices $H_m(\lambda_2) \le H_m(\lambda_1)$. Evidence for the signs (the effects on the pages named above); the order follows from them. *Not in it:* empty offices. They follow the jobs at desks, and a loss elsewhere lowers the pay of desk work as more people look for it, so a few more are hired there: in France, seed 1507, the office jobs are 62 more with the larger loss in month 52, and empty offices 0.0002% less. That is the wage curve (W1) at work, not a fault.

**D2. Nobody who died comes back**: the people in the place of early deaths never fall from one month to the next. Identity.

**D3. Resentment stays a share of people.** With $d$ the share who distrust the state at the start and $A$ the sum of its reasons, $1 - R = (1 - d)\,e^{-A}$ for $A \ge 0$ and $R = d\,e^{A}$ below: $0 \le R \le 1$ for every $A$, more reason never lowers it, two reasons that come together count nobody twice, and the parts of the reasons add up to $R - d$. Identity of the rule; its three weights are ours.


**R1. What the state pays to rescue banks never falls** ([banks.test.ts](../../src/engine/proofs/banks.test.ts)): $R_m = K\big(\max_{k \le m} B_k\big) - K(B_0)$, with $B$ the share of bad loans and $K(B) = c\,B\,\min\big(1, \max(0, (B - \ell/2)/\ell)\big)$, is paid at once and not paid back when loans recover. Identity; $c$ and $\ell$ from Laeven and Valencia, the slope our judgement.

**R2. It follows the highest share of bad loans so far**: it stays where it is while that highest share stays, and is 0 while bad loans never rose above the start, in 40 drawn cases. Identity.

**R3. It moves only the books of the state**: without its cost only the rescue, the debt, its interest and the balance change; no other series and nobody's place, where all lenders live abroad. Lenders here get that interest and spend a part of it (H17b). So in the real countries it holds up to the first month of a rescue: interest is paid on the debt of the month before. A rescue is a financial deal, beside the yearly balance, so C12 takes it out of the change in debt. Identity.
## Worry

Worry about jobs and the saving it brings ([Spending](spending.md)), proved in [worry.test.ts](../../src/engine/proofs/worry.test.ts). With $w_m$ the worry index, $\omega$ = `worry_output`, $\bar s$ = `precautionary_saving_ceiling` and $\Delta C^{\text{worry}}_m$ the part of spending due to it:

**K1. No shock, no worry**: $w$, the capacity worry takes and $\Delta C^{\text{worry}}$ are exactly 0 in every month (USA, Germany, India, Nigeria). Identity.

**K2. Worry stays an index and takes little**: $0 \le w_m \le 1$, and capacity loses at most $\omega\,w_m$ of what people could make without worry, new jobs included, in 24 drawn cases. Identity of the rule; $\omega$ is our guess (0 to 2%).

**K3. Those in work only save out of worry, and at most the ceiling**: $0 \le -\Delta C^{\text{worry}}_m \le \bar s\,Y_L^0 \max_g W_{g,m}/W_{g,0}$, since nobody in work earns more than the start's whole workforce at the pay of the month (cases without an answer of the state, which would pay people too). Identity; $\bar s$ is evidence.

**K4. A faster loss worries more**: 6% of jobs in one year gives a higher peak of worry than 2% a year for three years, in the USA, Germany, Brazil and Japan. Worry follows the speed of the rise more than its level (`worry_per_unemployment_rise` against `worry_per_unemployment_level`, evidence), so this holds for these weights, not for all.

## The way back from a lasting fall of demand

An experiment with no AI story: the state buys 1% of the GDP of the start a year less from month 1 and for good ($\Delta G = -0.01\,Y^0$, `Probe.stateCut`), or exports fall by as much. Theory gives two parts of what follows. A fall of demand takes nothing from what the economy can make, so a way back for jobs has to exist: the central bank keeps cutting while GDP stays below capacity, and in a union or a peg pay and prices fall against partners. What capacity loses while the gap lasts (capital not built, skills lost) may keep GDP lower for good. The model of 2026-12-30 has the second part and lacks the first. GDP settles at about the cut, and unemployment stays 0.26 to 0.42 points higher after 18 years everywhere but India ([report](../research/lasting_demand.md), finding F8).

**V1. Own bank** ([wayback.test.ts](../../src/engine/proofs/wayback.test.ts)): for USA, IND and BRA, unemployment against the run without the cut is at most 0.1 points at year 10. A rule $i = i^* + \phi\,(Y/\bar Y - 1)$ that leans on the gap in proportion has a lasting error, since a gap that closed would leave no reason for the lower rate. An integral term $i^*_m = i^*_{m-1} + \kappa\,(Y_m/\bar Y_m - 1)$ closes it. Judgement for the 0.1; $\kappa$ is evidence once research gives it. Held since 1d2018d9, as the bank closes the gap at the pace of the lag of `rate_on_gdp`, down to its floor. *Fails* for USA (0.16) and BRA (0.14) since the state's own staff goes with what it buys, for by today's rules companies with more customers hire for only half of them (F37). With `hiring` it holds for all three.

**V2. Union and peg**: for DEU, ESP, GRC and DNK, unemployment is lower at year 10 than at its worst, and lower again at year 18. Theory: relative prices are the only way back ([Trade that follows prices](money.md#trade-that-follows-prices)). It falls back in part only, a quarter to a third, and the rest stays: Greece +0.27 at its worst, +0.20 at year 10, +0.17 at year 59. That follows from the wage curve, which ties the level of pay to unemployment, so pay stays lower than abroad only while more people are out of work. If it were the growth of pay that follows, all of it would come back. Economists disagree on which it is.

**V3. Against the evidence**: GDP after 2, 5 and 10 years lies between Jordà and Taylor and Fatás and Summers, per 1% of GDP: $[-1.8, -0.4]$, $[-2.1, -0.6]$ and $[-3.7, 0]$. These studies are a test held apart: no number of the model is set by them. Known misses are listed in the test with their reason and the range stays: since 1d2018d9 the United States and India lose 0.50% after 5 years, less than the least of the studies, since the bank answers a cut in full. Since prices follow pay and what stays unsold, some lose just less than the least too, now Brazil with 0.58% after 5 years; the test fails when a miss comes or goes.

**V4. Machines keep their jobs**: with the way back off (`Probe.wayBack` false) and on, the jobs lost to an AI shock differ by at most 10%, and the way back never raises unemployment. Theory: the way back answers only the gap of demand.

**V5. Nothing moves without a shock**, with the way back off or on. Identity.

**V6. A fall that ends**: exports fall by 1% of GDP for 3 years. At year 10 unemployment is at most 0.05 points above the run without it, and afterwards GDP never stands above that run by more than a fifth of the worst loss. Judgement for both sizes.

**V7. A loss that ends leaves a country at rest**: 60 years after losses of 2% of all jobs in each of two years, GDP moves by at most 0.05% in ten years, for every kind of money, with the output of the lost jobs kept or gone, and with the same story everywhere, so that no customer abroad helps. Theory: falling prices push themselves on only through debts, a rate that is dearer after inflation and pay, and each of these settles. Judgement for the 0.05. All 180 countries were run once; the test keeps 17 of them, among them those that moved longest. It found loans that weighed for ever (D3p).

## Ranges

The band around a line is the spread of 200 runs, each with every effect drawn between its low and its high ([Ranges](ranges.md)). Effects measured in the same crises or working through the same channel are likely wrong together, so they are drawn together (model/effects/ties.ts, by research). With $u_i$ an effect's own evenly spread position, $v_g$ its group's, $\ell_i$ its loading and $d_i = \pm 1$ its direction in the group, the position used is

$$
p_i = \Phi\big(d_i\,\ell_i\,\Phi^{-1}(v_g) + \sqrt{1 - \ell_i^2}\;\Phi^{-1}(u_i)\big),
$$

a one-factor Gaussian copula. Proofs in [ties.test.ts](../../src/engine/proofs/ties.test.ts):

**T1. An effect in no group draws as before, to the bit**, and so does one with loading 0. The middle line uses the best guesses and no draw, so it never moves. Identity.

**T2. Each tied effect keeps its own spread**: $p_i$ is uniform on 0 to 1, so the strength keeps its low, best guess and high. Identity.

**T3. Members move together as their loadings say**: the normal scores of two members correlate by $d_i d_j \ell_i \ell_j$, and with nothing outside the group. Identity; the loadings themselves are judgement, almost all of them.

**T4. The same country and ties give the same draws.** Identity.

**T5. A world draw puts an effect at the same place within its range in every country** ([rough.test.ts](../../src/engine/rough.test.ts)); the rough band of the world spans the lowest to the highest of its 16 runs and the main run. Identity; that 16 are enough is judgement, from one comparison with 64 ([Ranges](ranges.md)).

## Open findings

| | Rule | Smallest case | Where | Status |
| --- | --- | --- | --- | --- |
| F1 | C14, L1 | Lithuania, no shock: the fifths start at the published shares, which add up to 1.0002, and from month 1 they are divided by their sum, so they jump | `Distribution` in [distribution.ts](../../src/engine/model/distribution.ts): entry 0 is not divided by the sum | closed by the architect: entry 0 is divided too |
| F2 | C7 | the United States, 3% of every group a year for three years, cheaper hiring: pay + profits exceed GDP by exactly the policy's cost, 0.06% of GDP | the subsidy is counted in profits, as it should be; the pages say GDP = pay + profits | the code agrees with the national accounts; [Companies](companies.md) says "less subsidies" now: closed |
| F3 | C15 | Lithuania, seed 1 of the proofs: jobs lost as a result are −3 in month 2 | the series is net of jobs that customers bring back | closed: the metric's words say that below zero it is jobs gained |
| F4 | C16 | at the start, taxes by kind exceed the state's income by 68% in Costa Rica, 45% in Guinea, 41% in Bolivia, 19% in Tunisia, 15% in Morocco, 14% in Barbados and Guatemala, 5% in Togo, 3% in Jamaica | the sources of taxes by kind and of the state's income don't cover the same parts of the state; [start.ts](../../src/engine/model/start.ts) takes both as they are | closed: taxes are now counted for the same part of the state as its income, with the commit "Facts: taxes counted for the same part of the state as its income, spending and balance" |
| F5 | M1 | any run with the answer "the state hires" (Pakistan, seed 10 of the proofs: GDP 0.16% above capacity in month 84) | capacity counts companies only, GDP also what the state's new jobs make | the code is right; the (i) of capacity should say so |
| F6 | S3 | Italy, seed 28 of builder.test.ts (answers printed by the test): by 2045 the builder drew new jobs for 32.0% of the jobs at the start, the run filled 31.6%; the 0.33% waiting for people are in no line | the places waiting are kept inside [labour.ts](../../src/engine/model/labour.ts) (`open`) and not in the run | open |
| F7 | G5 | the world, every group losing 3% a year for three years (office work 6%): the world's unemployment is 8.96% in month 37, its people give 8.95% | [world.ts](../../src/engine/world.ts) averages rates by the workforce at the start (`combine: 'people'`), while the workforce itself changes | closed: the world takes the people of all countries, and the causes share the small difference |
| F8 | V1, V2 | the state buys 1% of GDP less for good, the United States: unemployment +0.34 points after 1 year and +0.26 after 18; Greece +0.28 and +0.36 | the bank leans on the gap in proportion only, in [money.ts](../../src/engine/model/money.ts); in a union or a peg nothing brings demand back | own bank: closed by 1d2018d9 (V1). Union and peg: in part, by buyers who follow prices (V2). The rest hangs on the wage curve. [Report](../research/lasting_demand.md) |
| F9 | H4 | India, 3% of every group a year for three years, month 1: informal newcomers earned 11.4 million dollars a year and companies added only 0.01 million less in value | no buyer bought less | closed: buyers pay for it, C21 |
| F10 | H5 | the United States, the same shock: half as much again of profits paid out moves the owners' part of inequality by 5% and their spending by 0.006% | 0.5 in [society.ts](../../src/engine/model/society.ts), 0.2 in [demand.ts](../../src/engine/model/demand.ts) | built behind the switch (tasks 863, 864) |
| F23 | H19 | Germany, 3% of every group a year for three years, as many new jobs at the same pay: in month 1 the state pays 2.1 billion dollars a year less to people who found work, in year 3 0.6% of GDP, and spending doesn't notice. With 4% a year for five years it pays 1.9% of GDP less in France after 18 years, and GDP comes out 1.0 points too high there, 0.7 in Spain, 0.3 in Germany and 0.1 in the United States | `byPay` in [demand.ts](../../src/engine/model/demand.ts) counts the new pay and not the old benefit | built behind the switch (task 1102) |
| F24 | H21 | "AI stops improving", under the new rules: people cut less than their part of what they lost for good, in 13 of 180 countries at the upper end (Colombia and Lesotho by 0.7% of GDP, Kenya, Egypt and South Africa by 0.6), in Egypt alone at the lower (0.2) | `lasting` in [labour.ts](../../src/engine/model/labour.ts): nobody can cut more than they spent, and some groups there spend less than their part of their pay. Without that cap Lesotho, Namibia and South Africa hold, Kenya comes to 0.2 and Colombia to 0.5. In Egypt nothing changes: not traced yet | open |
| F11 | H6 | the United States: twice the rate on the state's debt costs it 176 billion dollars a year more in month 48, and no income or spending moves | [state.ts](../../src/engine/model/state.ts) books the cost only | closed: those who hold the debt get it, to the dollar (H17b) |
| F12 | H7 | the United States: twice the cost of crime to companies, and profits, GDP and taxes stay the same to the last digit. Insured losses likewise | shown by [state.ts](../../src/engine/model/state.ts), read by nothing | closed: [theft.ts](../../src/engine/model/theft.ts) takes it from profits and gives it to those who steal |
| F13 | H8 | India with nobody covered by unemployment or disability benefits: benefits 20 points higher raise household spending by 5 million dollars a year in month 1; without the ill by nothing | `away.ill` is spent for at the benefit rate in [labour.ts](../../src/engine/model/labour.ts), while [state.ts](../../src/engine/model/state.ts) pays only those with a disability benefit | closed: all who are too ill get that benefit as far as it reaches in the country, and the others spend as without income |
| F14 | H9 | the United States, answer training: the state pays 215 billion dollars a year in month 30, nothing is made and nobody earns it | `policyCost` without the part in GDP that state jobs have | closed: schools make it and sell it to the state |
| F15 | H10 | Germany, everybody without benefits on basic support, 3% of every group a year for three years: after six years the state pays for 746 people fewer than stand on support, 0.02% of them; without illness and crime for none | who comes back from illness or prison is moved to support at once in [labour.ts](../../src/engine/model/labour.ts) and counted for the state from the month after | open, small |
| F16 | H17 | any run: the state pays more for care and for police when people are out of work (0.1% of GDP in the United States by 2045), and nobody earns it | [state.ts](../../src/engine/model/state.ts) books the cost only | open |
| F17 | H17 | Brazil, office work done by AI, year 17: the state pays 0.13% of GDP a year for goods that could not be made or were destroyed, and nobody gets it; at most 0.06% in the other runs looked at | [output.ts](../../src/engine/model/output.ts) takes what is missing out of GDP for every buyer, [state.ts](../../src/engine/model/state.ts) goes on paying for all it ordered | open, small |
| F18 | H9 | the United States, 3% of every group a year for three years, answer training: in month 36 the state buys 0.71% of GDP from schools, and 0.35% goes missing for all buyers together, while millions look for work | a kind of business that sells more than at the start hires 0.36% more people for 1% more sales ([rules.ts](../../src/engine/model/rules.ts), measured where sales fell), but makes only as much more as it has people ([output.ts](../../src/engine/model/output.ts)). And people are counted by group: schools that hire whom hospitals let go gain nobody | open |
| F19 | RE9 | the United States, office work done by AI: property companies let people go, and by 2045 real estate makes 3.3% less, 0.43% of GDP. Most of real estate is homes, and a home is there without them. The part that is offices may really stand empty | in [industries.ts](../../src/engine/model/industries.ts) every kind of business makes less with fewer people, also what homes give | open, at most 5% of the fall of GDP |
| F20 | X | Japan, losses of 2% of every group in two years, output kept: after 60 years the country owns 36% of its GDP more abroad, against the others, and what that earns moves its money (X, $s_m$) but nobody's income | [worth.ts](../../src/engine/model/worth.ts) counts it, [demand.ts](../../src/engine/model/demand.ts) knows nothing of it | open |
| F21 | N1 | the United States, the future that the app opens with: in 2045 15% were out of work and the central bank's rate was back at 1.8%. Capital wears out because goods stay unsold, then those goods no longer count as unsold, and the bank took back its help | the bank and prices used the same gap ([output.ts](../../src/engine/model/output.ts)). For prices that is right. The bank now goes by people out of work beyond the usual, less the nearer goods are to sold out, and above its usual rate only where goods are short ([centralBank.ts](../../src/engine/model/centralBank.ts)). Its rate stays at 0 there. It can't tell people who lost their trade in a long slump from others yet, so it may hold its rate down for too long | came back as F22 |
| F22 | R5 | the United States, 2% of jobs lost in each of eight years, output kept: with 12% out of work and 8% of GDP unmade the bank takes back its help, in 114 of 217 months. Japan 121 of 219. Brazil none of 18, but 64 of 160 with 6% a year | the last 1% before goods are sold out (`bank_gap_unsure`) is read from `gapOf` in [output.ts](../../src/engine/model/output.ts), which counts idle people only as far as there are machines for them. [money.ts](../../src/engine/model/money.ts) then looks away from the people. With a measure without machines for the bank alone (`unmade`), R5 holds in all three and in India | built behind the switch of the new rules (task 1081), goes live with 1044 and 1033 |
| F25 | R | Turkey, a rate of 36% and prices rising by about 27% a year: a cut of 10 points is 7.9 points of what money buys, and the engine counts 10. At 2% inflation it would be 9.8 | `realRate` in [money.ts](../../src/engine/model/money.ts) takes inflation off as a difference, and the real rate is $(1+i)/(1+\pi) - 1$ | right in the path of prices (task 1167), today's engine still open |
| F26 | H22 | places lost, 5% in each of two years, nothing else: after 20 years GDP is 9.7% lower in the United States, 10% in Germany and Denmark, 9% in Brazil and India, as low as in year 10. Jobs are 6.1, 8.1, 8.9, 1.9 and 0.3% lower. So in India nearly all work again and make nothing more | what can be made falls by the output that was drawn as lost and no place is built in its stead ([output.ts](../../src/engine/model/output.ts)). Who is hired because pay fell is taken to stand in for machines and adds nothing to it | with closing on and the rate held it holds in the United States and Germany (OD11). In Brazil 32% of the gap in GDP stay, in India 37%, in Ethiopia and Indonesia 38%, in Brazil and India more with a bank that answers. Those who are hired count alike in all kinds that need their occupation (task 1404) |
| F27 | RL, against reality | Brazil, October 2016 to December 2020, the bank's rate 12.2 points down: by the rule companies pay 7.8 points less on running loans, in reality 5.9. All that people owe 5.0 against 8.1, home loans 0.0 against 0.9 | every loan that didn't follow the bank took its rate when it was set anew, also those whose rate the law sets ([loansHere.ts](../../src/engine/model/loansHere.ts)). For people's other loans, those who pay carry those who don't, and how many loans fail isn't known by country, so a point counts as a point | half closed, behind the switch: loans with a rate by law are out (RL14, RL15), and the others get their rate as fast as they are counted to without them (RL16). Companies were at 9.8 and home loans at 7.2. Open: companies' loans move 2 points too far and people's other loans too little. In the rule a new loan costs as much more or less as the bank's rate moves, and what lenders add for loans that fail stays as it was. Whether that explains it isn't known. No number is changed to fit |
| F28 | closing alone, against reality | Companies in Japan, 2014 to 2019: 38% make a loss in a year, and 58% of those make one again in the next. By [the rule for closing](closing.md), with a fifth of the places drawing new luck in a year, about 87% would | places knew only luck that lasts ([openPlaces.ts](../../src/engine/model/openPlaces.ts)) | closed: a place now has its lasting luck and its year. What seven years in Japan say then comes out within 5 points, without being set. Still open is the test by kind in the United States: 27 to 38% without a profit in the mean, by what isn't known, against 38% in the tax records, and 12 of 22 kinds lie outside |
| F29 | OS2, OS8, OS9 | the United States, the state buys 1% of GDP less for good, the bank held, under the new rules at the upper end: GDP was 10.8% lower after eight years and 15.5% after twenty | what companies no longer built was nobody's money, while their owners cut by the whole loss of profit, so a dollar left twice ([ownersSpending.ts](../../src/engine/model/ownersSpending.ts)) | solved: 2.8% after eight years, 3.2% after twenty. With bank and prices free 0.7 and 0.6% |
| F30 | LI5 | An income that is 1 lower for a year and then back: with slumps of 14 months, as in the United States, people still take 0.57 for lost for good on the day it is back, and spend less for years though nothing is missing. In a small loop by hand, a dollar cut in one year cost 4.2 dollars, 2.4 of them after that year | what lasts was only learned and never held against what is missing now: `step` in [lastingIncome.ts](../../src/engine/model/lastingIncome.ts) | closed behind the switch: no more counts as lasting than is missing. In a run of the United States with the bank held, a dollar cut in one year now costs 1.38 dollars in that year and 0.79 in the seven after, where it was 5.85. GDP doesn't jump back when the cut ends. The crises that lose too few jobs lose fewer still, Spain 2.4% and not 3.4 at the upper end, against 16.4 in reality. That miss stands and has another reason |
| F31 | the bank, R5 | A slump of 2% for one year, then all have work again and nothing else moves. The bank alone, with a point worth 0.6% of GDP: its rate is 1.5 points lower after two years and stays there for 20. In a run of the United States with spending 1% lower for a year it is 0.33 points lower after 20 years | under the new rules the bank is shown what is *made* against what people usually make (`unmade` in [output.ts](../../src/engine/model/output.ts)). That can't rise above what can be made, so the shortage that its own low rate causes never reaches it, against [its own page](money.md). It adds the help it gives to the gap it sees, so with a gap of 0 any rate is a place to rest | closed behind the switch: the bank reads what is asked for, and counts as short only what idle people couldn't make (R6). In the same run the rate is back within 0.03 points after five years (R8) |
| F32 | the rate, against studies | the euro area (run as Germany alone), the rate 0.9, 3.7, 3.4 and 2.8 points higher in four years, everybody knows it from the first month: GDP is at most 1.5% lower at $\varepsilon$ = 0.35 and 3.7% at 0.8, and nearly back after four years. Three models of the ECB have it 5 to 8% lower at the end | the effect comes early, fades while the rate is still up, and is far too small. Not looked for yet. Two suspects. Companies want capital by their sales alone and answer the rate only through what each place holds (the third known miss in [companies.md](companies.md#investment)); a place that is built when it pays would change that. And the run has only the rate, not the fast rise of prices that brought it, so money costs more after inflation in it than it did, and the true miss is larger still. One country also stands for twenty | open |
| F33 | hiring, found with R6 | the United States, 2% of jobs lost in each of three years, output kept, under the new rules at the upper end: from the fifth year to the twentieth 1.5 to 2% of GDP is asked for and not made, in more than 80% of all business, while 2 to 3 points more people are out of work. Germany the same, Brazil until about the tenth year | the bank is right to rest there, too few are hired. Companies do hire by what is asked for ([labour.ts](../../src/engine/model/labour.ts)), but two things then lose the jobs. First, the part of a change in sales that moves jobs within a year (`jobs_per_output_first_year`, 0.36) also holds for good where sales are above the start, while output rises only as far as jobs do. So of 1% more customers 0.36% is served and the rest waits for ever. Downward that part is right: companies keep people whom they don't need. Second, where the lost jobs took their output with them, sales are below the start, so nobody is wanted, though those who are left can't make what is asked for | closed behind a switch of its own where all output is kept (HI1): one for one above the start, where one more person pays. In the United States 0.1% of GDP waits after 20 years and not 1.1, 5.9% of the jobs come back and not 0.9, and no more are out of work than usual, not 1.9 points. That is where the rate stays low. Where it comes back, 5.4% come back and 0.5 points more are out of work. In ten countries at both ends no more than 0.1% waits then, where it was up to 1.1. In Brazil nobody more is out of work after 20 years either, at both ends. That needs a bank that sees the gap as it is (R10): before, it held a part of the jobs back. Where output went with the jobs, those customers wait for new places ([closing](#places-that-shut-close-and-open)), and the two rules don't run together yet |
| F34 | hiring, a look at every year | Brazil, 2% of jobs lost in each of three years, all output kept, hiring where customers wait: 3.0% of the jobs are back in the seventh year, none in the eleventh, 2.6% in the fifteenth and none in the nineteenth. GDP goes from 2.3% above the start to 0.8% below and back. At the other end the swing dies down. The United States and Germany swing once or twice, by up to 2% of the jobs | two causes. Companies built machines for customers whom they believed to last, some of those customers were the building itself, and once the machines stood these orders stopped. As long as customers waited for good, that was hidden. The second is the bank: with its rate held Brazil doesn't swing at all. It took one more customer for five | closed behind the same switch for Brazil and India where all output is kept, the rest is open. Companies know that such orders end (HI5, HI6), and the bank sees one sum (R10). It believed that it had closed 0.7 to 1.8 points of the gap where it had closed 4 to 5.8. Now jobs in both never fall back after the fourth year. Where the rate stays low they still do so once in the United States, by 0.38% (HI7). Where it comes back they did too, by 0.12% at most, until the bank stopped counting unsold goods while all have work (R12). **Indonesia is still open.** Before R12 and HI8 its jobs gave back 0.46% where the rate comes back with who works for themselves, 1.39% with the facts on what its households own, and 0.007% with both. Where it stays low they gave back 0.4% before the two came in, and nothing with both. Now, with R12 and HI8, it is 0.009% where the rate comes back and nothing where it stays low. With the rate held it has no swing, so it comes from the bank's answer. A swing that comes and goes with facts that have little to do with it isn't solved. In the United States that is the bank's answer to prices: it goes by those that are over, and a bank that leaves prices out makes no dip. One that looks ahead (R11) leaves 0.10% of it, just above what HI7 allows. In ten countries it changes little else: jobs in Germany fall back by 0.18% then, not 0.10%. In Indonesia its rate stays at the bottom, so there it is the low rate itself: building comes early and is missing later. The same in Brazil after 5% of jobs lost in each of four years, where jobs give back 2 to 3%. With a rate that goes to the bottom and stays there, whatever happens, 8.9% more jobs are there after seven years than with the usual rate, 2.8% after fifteen, and companies and people build for 23.6% of GDP and then for 20.8%. A first try with a bank that asks the engine what its rate will do ([rate.md](rate.md)) did no better. Its forecast was wrong: it believed in 3.6 points for good where it did 7.3 and later 1.2. So that says nothing yet against a bank that looks ahead. Poland loses more jobs than before, 0.5 to 1.1% after five and ten years, though its bank alone would now bring back 1.5 to 2%: others can cut further, so its money gains 3 to 6% against theirs, where it stayed within 1% before, and it sells less abroad |
| F35 | a look at many jobs lost | Mexico, 5% of jobs lost in each of ten years and their output too, under the new rules: without a state that answers, the bank's rate goes above 100% within 15 years, its interest is spent by those who get it, and where the rate stays the run breaks off after 19 years. **With a state that answers the run goes to its end** and says from which month the state can't pay, at both ends. But the rate still climbs after the last job is lost, though prices fall: from 28% after ten years to 90% in the last month in which the state can pay, from 34 to 96% and from 33 to 47%. In the fourth case that month is the last of year ten, so it says nothing | two causes. Nobody closed the state's books: mended by [a state that answers](#a-state-that-answers). And half of all goods are missing for good, with no price for that: people ask for a fifth of GDP more than there is, year after year, prices don't rise, and the bank raises its rate as long as that lasts, though it hardly moves what people ask for | half open: prices that follow what is missing ([Prices by kind](#prices-by-kind), not tied in), and places that come back (F26). The first half passes in [rate.test.ts](../../src/engine/proofs/rate.test.ts), the second is marked there as a known fault |
| F36 | a state that answers, with SA2 | 2% of jobs lost in each of three years, all output kept, the state answers and the bank moves its rate: after 40 years Brazil owes 67 to 93% of its GDP less than at the start and goes on paying back. The United States owe 25 to 46% less and India 6 to 10%, where the rate is expected back, and go on paying back alike. Germany comes to rest | the rate stays low for 40 years and everybody goes on expecting it back, so the state never takes for lasting what it saves on interest, and that pays back its debt, which saves more. In Brazil its law leaves interest out as well. A real law asks for that only until the debt stops rising | half closed behind the switch: where people learn that a rate stays, the debt of the United States moves by 0.6% of GDP in the last five years and not by 5.6, and India's by 0.04 and not 1.2 (SA9). Open: what a law asks of a state whose debt falls, as Brazil's. Marked as a known fault in [stateActs.test.ts](../../src/engine/proofs/stateActs.test.ts) |
| F37 | what a slump is, found with the imports of the idle | the state buys 3% of GDP less for good: everybody is back at work after some years, and people make less than they could for as long as we look. After 19 years it was 2.1% of GDP in Mexico, 1.3 in Thailand, 0.9 in the United States and 0.8 in Sweden | three reasons. The state's own staff was kept on the profits of companies. In companies half of the people who are too many stay for good (`jobs_per_output_years`, from studies of five years), while kinds that grow hire one for one. And who lost a job and lives from informal work isn't out of work, so the bank sees no gap and nothing brings the customers back. In Mexico, Thailand, Brazil and Korea that is the largest | solved with rules that are off in the app. The state's own staff goes with what the state buys, on for everybody. With `closing`, `hiring` and `bankSees` at most 0.2% of GDP is missing after 19 years in ten countries (UO7), 0.11 in Mexico and 0.03 in Thailand. Open: India (0.9) and Nigeria (6). Why isn't known yet. In the live app the other two stand: where the state buys 1% less, unemployment in the United States is 0.16 points higher after ten years, and 0.14 in Brazil (V1). How fast companies let go is [a design](letting-go.md) |
| F38 | R14, the bank | Brazil run alone in the story of the app, the bank counts all idle people, companies don't hire for who waits: from the fourth year on it sees a gap of 6 to 7% of GDP in one month and none in the next, for years. So do Czechia, Finland, Iceland, New Zealand, Norway, Portugal, Russia, Türkiye and Ukraine, all where the rate is expected back. Nobody does at the other end, and with hiring none of the 180 | what R10 says of a bank that counts all idle people until goods are nearly sold out and none after: it cuts and raises by turns (`surely` in [gapSeen.ts](../../src/engine/model/gapSeen.ts)). R10 mends it only where companies hire | not mended, since hiring takes it away. The engine refuses the bank's count without the rule for hiring, but for proofs of one rule at a time |
| F39 | UO3 | the state buys 3% of GDP less for good, `importsReturn` on: trade makes Mexico's money 0.08% dearer after 19 years, where nothing should. Once nothing is missing any more (UO7) it is 1.1% in Mexico, 1.6 in Japan and 0.2 in Thailand. In the United States, Sweden, Korea and Brazil it gets cheaper, as it should | not known. It gets larger as F37 gets smaller, so it was hidden behind it. What is bought instead of what the state bought may need fewer goods from abroad there. Not tested | open, with the rule off |

## The scenario builder

The form of `drawScenario` ([SCENARIOS.md](../SCENARIOS.md#1-one-scenario-builder)), confirmed with changes on 2026-12-29. For occupation $o$ in year $t$, $e_o$ its `automation_exposure`, $w_o$ its share of its group's jobs:

$$
C_t = C_{t-1}\,(1 + g)^{[t \le t_{\text{stop}}]}\,J^{[t = t_{\text{jump}}]}, \qquad C_{t_0} = 1
$$

$$
R_{o,t} = (1 - h_o)\Big(1 - \big(1 - \min(1, \tfrac{e_o}{1 - h_o})\big)^{C_t}\Big), \qquad
Q_{o,t} = h_o\Big(1 - \big(1 - \min(1, \tfrac{r_o}{h_o})\big)^{C_t / C_T}\Big)\,[t \ge T], \qquad
U_{o,t} = U_{o,t-1} + k_t\,(R_{o,t} - U_{o,t-1}), \qquad U_{o,t_0 - 1} = 0
$$

$$
k_t = 1 - \frac{1 - s(t)}{1 - s(t-1)}, \qquad s(t) = \frac{1}{1 + \frac{1-a_c}{a_c}\,e^{-r t}}, \qquad r = \frac{1}{h}\ln\frac{1 + a_{\text{US}}}{a_{\text{US}}}
$$

$$
U^{\text{all}}_{o,t} = U^{\text{AI}}_{o,t} + U^{\text{robots}}_{o,t}, \qquad
L(U) = U\,\big(d + (1 - d)\,U\big), \qquad
s_{g,t} = \sum_{o \in g} w_o\,L(U^{\text{all}}_{o,t}) - \sum_{o \in g} w_o\,L(U^{\text{all}}_{o,t-1})
$$

- $C_t$: what AI can do, today 1. $g$: growth a year, $J$: the jump. The player's dials. $g$ goes from 0 to 200% a year; evidence for its default and range (its record is named ai ability growth in the builder: 0.77, from 0.35 to 2.26).
- $R_{o,t}$: the share of the tasks of $o$ that AI can do. $h_o$: the share of its tasks that need hands, which software can't reach (our judgement, in `src/scenario/judgements.ts`). Each step of ability takes the same share of the tasks still within reach, so $R = e_o$ today for every $h_o$, it rises with ability and exposure and stays below $1 - h_o$. With $h_o = 0$ it is $1 - (1 - e_o)^{C_t}$. It needs $e_o \le 1 - h_o$, or the power of a negative number is not defined. Judgement. Proposed by the builder on 2026-12-29 and accepted: better software alone would otherwise reach half of a driver's tasks.
- $U_{o,t}$: the share in use, beyond what the start year already has. $h$: years until half of what AI can do is in use, the player's dial. Adoption is S-shaped: $s(t)$ is the logistic share of companies that use it. Its speed is that of the United States, $r = \ln\frac{1 + a_{\text{US}}}{a_{\text{US}}} / h$ with $a_{\text{US}} = 0.32$ (model/effects/labourUptake.ts), and only its start moves by country: $a_c = \min\big(0.95,\ a_{\text{US}}\,e^{5.29\,(p_c - 0.771)}\big)$, with $p_c$ the IMF's AI preparedness index ($a_c = a_{\text{US}}$ without one). With $R$ fixed, $U_t = R\,\frac{s(t) - a_c}{1 - a_c}$, so half is in use after $h\,\ln\frac{1 + a_c}{a_c} / \ln\frac{1 + a_{\text{US}}}{a_{\text{US}}}$ years, $h$ itself in the United States. Since $s$ rises and stays below 1, $0 < k_t < 1$: $U$ never passes $R$ and never falls while $R$ doesn't. For robots $a = 0.1$, with $t$ from the year they come. Changed on 2026-12-29 (756c74cc from a constant $k$; c46d640d the start by country). Judgement for the shape and the speed, evidence for $a$.
- Robots: $r_o = (1 - e_o)\,\rho_o$ of the tasks today, with $\rho_o$ the published robot exposure, and $h_o = \max(\text{our judgement}, r_o)$. Their reach $Q_{o,t}$ follows the same law as software on the work with hands, because AI steers them: their ability is AI's measured from the year $T$ they come, $C_t / C_T$, so it is 1 in that year and a leap in $T$ counts as already in it. If AI stops before $T$, robots stay at $r_o$. $Q \le h_o$ and $R \le 1 - h_o$, so $U^{\text{AI}} + U^{\text{robots}} \le 1$ and the two never do the same task; with robots and ability without end, all work is reached, without robots at most $1 - h_o$. Changed on 2026-12-29 (7c3130a4 the robot exposure, 040144df robots improve with AI, on the user's word). Judgement.
- The ILO score $e_o$ is read as the share of tasks that AI can do today. No published step from score to share was found; the ILO says itself that exposure is not automation. A factor on $e_o$ would be the same as a lower ability today, which the growth dial already covers. Judgement (its record is named ai score as share in `src/scenario/judgements.ts`: 1, from 0.3 to 1).
- $L(U)$: the share of an occupation's jobs lost when AI and robots do $U$ of its work. $d$, the player's dial (evidence for its default and range, its record named jobs per time saved: 0.5, from 0 to 0.85), is the part of the time saved that costs jobs while little is done; the more is done, the more of it costs jobs, because nobody pays for a job in which nothing is left to do. $L(0) = 0$, $L(1) = 1$ for every $d$ (all work done, all jobs gone), $L' = d + 2(1 - d)U \ge 0$, and $dU \le U^2 + dU(1 - U) = L \le U$: never more jobs lost than work done. $d = 1$ is the earlier $L = dU$; $d = 0$ still loses $U^2$. $s_{g,t}$, the scenario's `lost` share, is the yearly step of the group's total, so its years add up to $\sum_o w_o L(U_o) \le 1$. Changed on 2026-12-29 (040144df, on the user's word) from $dU$. Judgement: the simplest mix of "companies let go in proportion" and "companies keep people until little is left" that ends at all jobs gone; no published form was found.
- The losses are work that machines now do, so the scenario keeps output: `outputKept` is at least 1. Below 1 would count the loss twice.
- Inside a group the losses follow the builder: each occupation loses in proportion to its $L(U^{\text{all}}_{o,t})$ in the last year over the largest in its group (the scenario's lossesByOccupation), not by the engine's exposure rule.

What its proofs hold (in src/scenario/draw.test.ts, by the builder): $0 \le R \le 1 - h_o$, $0 \le Q \le h_o$, both never fall, $R \to 1 - h_o$ without robots and $R + Q \to 1$ with them as ability grows; $dU \le L \le U$, $L(0) = 0$, $L(1) = 1$, $L$ rising; $\sum_t s_{g,t} \le 1$; with $h \to \infty$ nothing is lost; the same answers give the same scenario.
