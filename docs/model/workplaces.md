# Who builds new workplaces, and who buys what they make

**A design, not built yet** (tasks 1044 with 967, and 863 with 864). The engine of today doesn't contain it. All runs are today's engine on 30 December 2026, against the start, after 18 years.

## What is missing

| GDP / what could be made / jobs, % | United States | Germany | Brazil |
| --- | --- | --- | --- |
| **5% of jobs gone in each of two years, output lost** | −9.8 / −10.1 / −6.4 | −10.0 / −10.0 / −8.2 | −9.1 / −10.0 / −2.2 |
| **"AI stops improving", output kept** | −7.1 / +14.4 / −12.9 | −5.9 / +14.3 / −14.9 | −4.3 / +10.7 / −7.4 |
| The same, if owners spent every dollar of profit at once (a bound, no proposal) | +2.3 / +16.3 / −9.9 | +3.0 / +16.7 / −11.6 | +2.1 / +12.3 / −5.9 |

In the first story places are short: buyers ask for goods worth 1.4, 3.6 and 3.1% of GDP that nobody can make. In the second buyers are short. One reason explains both: of a dollar of income more or less, people spend more or less by only a part. So when less can be made, more is asked for than there is, and when more can be made, less.

## Rule 1: a place is built when it is needed and pays

A company adds a place when what it expects to sell needs it **and** the place earns more than it costs. In the second story the first part fails, so nobody builds, and rightly.

- **Expected sales.** One path for all that a company decides, read from what is *asked for*, not from what was sold. News arrives over `sales_expected_months`, as today. A new gap is taken to pass, as slumps in that country did ($\tau$, `slump_months`): of it only $\theta = \tau / (\tau + T_K)$ counts, the part still there when the place is ready ($T_K$ = `capital_gap_months`). The longer the gap lasts, the more of it is taken for lasting, over $\tau$ too. In the end all of it counts, so C18 still holds. That $\theta$ is the part left assumes that a slump and a building time both end by chance, at a steady rate.
- **People and capital for it**, at the least cost, with $S^e$ those sales, $\kappa L$ the work that machines do, $w$ pay, $u$ the cost of capital (interest after inflation, wear, tax), all against the start, and $\alpha$ the pay share:

$$
c = \big(\alpha\,w^{1-\sigma} + (1-\alpha)\,u^{1-\sigma}\big)^{\frac{1}{1-\sigma}}, \qquad N = S^e\,(1 - \kappa L)\,(c/w)^{\sigma}, \qquad K = S^e\,(c/u)^{\sigma}, \qquad \text{it pays if}\quad p \ge c
$$

Here $c$ is what the best mix costs. Near the start $N$ moves as $(w/u)^{-(1-\alpha)\sigma}$ and $K$ as $(w/u)^{\alpha\sigma}$. An earlier version used those two powers everywhere, and asked whether a place pays at the cost of the old mix, which is always too dear. When [places shut and close one by one](closing.md) (1156), $p \ge c$ goes too: it knows only an average place.

- $\sigma$, how easily machines replace people, is the one number that theory leaves open: **0.5, from 0.3 to 0.9** ([what was read](../research/owners_and_machines.md)). In places that already stand it is about 0, so it acts only through new ones. $(1-\alpha)\sigma$ comes out at 0.11 to 0.41, inside the 0.07 to 0.45 that studies find for `labour_demand_elasticity`. That tests $\sigma$ and doesn't set it. Two studies are above 1 (1.25 between countries, 1.11 for factories in India), so a run with 1.2 is a test.
- **Work that machines do cheaper** gets no new place for a person. The machine has one price, `automation_cost_share_ai`. Somebody builds it and is paid (1040 where that is abroad). Today no investment stands for it.
- **Letting go** (967) reads the same path of sales, but its own time. A person is found much sooner than a place is built, so $T$ is there how long hiring takes in that country. It is decided for each kind of business: those who leave shops don't make up for idle builders. A person stays while that costs less than letting them go and finding somebody again. Leavers who aren't replaced and contracts that end cost nothing, and that is nearly all of the change today.
- **Who pays whom.** Owners and lenders pay builders and makers of machines. That is investment, counted once. The place pays its people, and what is left goes to the owners.
- **What goes:** the four lines `jobs_per_output_first_year`, `jobs_per_output_years`, `jobs_per_output_years_industry`, `jobs_per_output_years_building`, and with them `jobs_adjust_months` and `labour_demand_elasticity`.

## Rule 2: every dollar of profit goes to somebody

- **Whose it is.** After tax it belongs to owners here, funds, the state and owners abroad (`profit_owned_abroad`), paid out or kept. Today about 8 cents of a dollar are spent, and nobody is said to have the rest.
- **What they spend.** A company first keeps what it needs for the places and machines of rule 1, or that dollar would be spent twice. When it builds less, the same backwards: what it no longer puts into places first makes good for the profit that its owners lose, and the rest pays back loans. Its lenders then have money in place of a loan and are no richer. What is left of the profit is income of its owners, also what the company keeps beyond that and puts into bonds or shares, as many in the United States do. **Of a lasting dollar owners spend, at one end, what people in their country spend of all their income today**: that takes the rich to be like everybody else. In the United States that is 0.92 of it, in Germany 0.74, in China and Algeria about half. **At the other end 0.7 times that, and the richest a little more than half of what the middle does**, by studies of how spending rises with lifetime income ([what was read](../research/owners_and_machines.md)). Theory doesn't settle it, so there is no middle. [The formula](equations.md#what-lasts-in-an-income). Until 30 December the two ends were 1 and 0.35 everywhere, and 0.35 was a number of the United States. **The upper end is too low by our own books**: it should be 1, for workers too. [Why, and why it isn't moved yet](equations.md#what-lasts-in-an-income).
- **A dollar that comes once** is saved, and only what it earns above growth is spent each year: less than $1/P$, with $P$ the price of a company for each dollar of its yearly profit (`equity_price_per_profit`), so less than 4 cents in the United States.
- **Left out:** people also buy free time. US lottery winners took about half of their gain that way. Who works less because they own more isn't in this rule.
- **Who doesn't see the dollar.** What funds and pension funds earn reaches people only as a higher pension, often years later, and what the state earns follows its budget. We have no source yet for how much of it is spent when. Until then it is an assumption with a range from nothing to all.
- **What they don't spend** buys something: a machine, a home, a loan to the state, something abroad. What finds no use pushes the rate and prices down.
- **When the return falls**, two things move together, and never one without the other: which part of their wealth people spend, and what that wealth is worth. How readily they move spending to a later year is $\varepsilon$: 0.35, from 0.1 to 0.8. For each year in which the return is expected to be a point lower, the owner of a steady profit spends $\varepsilon$% more, and who only has money at the bank spends $(1-\varepsilon)$% less. Today `rate_on_gdp` holds all of it, so it comes with [the rule for the rate](rate.md) (1033) and [the path that everybody expects](expected-path.md) (973), or it would count twice.
- **Workers alike, and at the same pace.** Workers and owners learn over the same time that a change lasts, the learned part of rule 1. At the end where everybody is alike they spend the same part of it. At the other workers spend more of it than owners, so a dollar that moves from pay to profits lowers spending. What may pass goes by `mpc_by_band` for workers. With two paces, a dollar that moves from pay to profits would raise spending until workers' savings are gone.
- **What lasts** in somebody's own income is learned as in rule 1, never read from today's income alone. The rate goes by [another clock](expected-path.md#the-rule-one-way-back-and-everybody-reads-it).

**Proofs written before the rule** ([H19 to H21](equations.md#who-pays-what-households-get)): owners spend their part of a profit that has lasted (8 cents today), a dollar that moves to them never raises spending in any month, and who finds work no longer spends the benefit that ended. The last one is a fault of its own, up to 1 point of GDP in France, and is mended behind the switch.

**Two ends, and the app shows the band between them.** One middle line would hide that we don't know.

| | Owners spend all of a lasting dollar | They spend 35 cents and pile up the rest |
| --- | --- | --- |
| Buyers | come back, as far as workers' lost pay allows | stay short for as long as it goes on |
| Who has the money | those who sell to owners | whoever borrows it: the state, households, countries abroad. Companies need no new machines while goods stay unsold |
| Rate | no lasting push | down to its floor, since more is saved than anybody wants to borrow |
| At the floor | | GDP falls until people save no more than others borrow |
| Prices | fall only as far as making things gets cheaper | fall further, and every old debt weighs more |
| Debts | no lasting push | grow every year by what is piled up. It ends when borrowers can't pay, or when the state taxes it |

What is saved and not invested at home equals what the state borrows plus what goes abroad, in every month. For the whole world nothing goes abroad. Today's engine, with its 8 cents, lies beyond even the second end: in "AI stops improving" the US state borrows 2.4 trillion dollars a year more after 18 years, 7.9% of GDP at the start.

**The trial of architect-2.** It spent patience times $P$ of a lasting dollar, at most all of it: in the United States 15 cents at the low end, 90 cents in the middle, a dollar at the top. That range came from patience and a price together. Ours comes from what was read about lasting income. The rest of the swing from −8.7 to −1.8 isn't traced: workers' spending changed in the trial too. **Why 98 countries didn't settle** is inferred, not traced: once people spend all they get, spending no longer holds GDP anywhere. Only the rate and prices do, and 86 of the 98 have no bank of their own with a target. An illustration from today's engine: if all spend every dollar at once, India's GDP falls by 39% in ten years.

**How much hangs on it.** Measured with today's engine, GDP in "AI stops improving" after 18 years, if owners spend 35 cents of a dollar at once or all of it:

| | United States | Germany | Japan | Brazil | India |
| --- | --- | --- | --- | --- | --- |
| today, 8 cents | −7.1 | −5.9 | −8.7 | −4.3 | −5.2 |
| 35 cents | −4.9 | −4.0 | −7.3 | −4.0 | −3.8 |
| a dollar | +2.3 | +3.0 | +2.4 | +2.1 | −0.6 |

So between the two ends lie 3.2 to 9.7 points of GDP, and in all but India the sign. In the United States it is 7.2.

## What neither rule closes

In the bound 9.9% fewer still work in the United States. A part is the bank, whose rate rises to 6.2% while people are out of work. With its rate held still it is 8.7%, with GDP at +5.7 where +17.7 could be made. So buyers stay short, because workers lose more pay than owners gain, and part of the money for machines goes abroad (2.4% of GDP).

What pay does today: it falls by 8% (`wage_curve`), and companies hire for it (`labour_demand_elasticity`). That hiring is worth 2.7 points of jobs in 18 years in the United States, 3.0 in Germany, 4.4 in Japan and 0.9 in Brazil.

**When machines keep getting better**, a new place for a person pays as long as work is left that machines can't do. The question is what it pays. If all savings reach prices, capital costs what it did and machines cost the part $\gamma$ of the pay they replace, then by our simplification pay for the work that is left is $w = (1 - \gamma\kappa L)/(1 - \kappa L)$. For a third of all work and $\gamma$ = 0.5 that is 25% more, but it takes 49% more capital. That is a race. [Korinek and Suh (2024)](https://arxiv.org/abs/2403.12107), Proposition 7: if work is automated too fast for what is saved, pay falls to what a machine earns. If not, it keeps rising. Who then falls below what support or free time is worth doesn't take the work (C20).

## Does GDP come to rest?

If each dollar of demand moves GDP by $m$ dollars, sales and capital settle only below a limit. It follows from the two speeds and from the capital that companies own (1.24 years of GDP in the United States, 1.97 in Japan). Worked out for one kind of business, without a bank:

| Largest $m$ that settles | United States | Germany | Japan | Brazil |
| --- | --- | --- | --- | --- |
| Today's expectation, 37 months | 2.8 | 2.3 | 1.8 | 2.5 |
| Rule 1, 37 months | 3.5 | 3.1 | 2.5 | 3.8 |
| Rule 1, 11 months | 1.5 | 1.2 | 0.9 | 1.2 |

Jobs that follow sales one for one raise $m$. With them research saw the United States and Brazil swing, and Germany settle although its limit is lower. So the limits alone don't say who swings: $m$ differs too, and with 967 in nobody has measured it. The architect worked the limits out independently and got the same. In Japan $m$ is 1.4 to 2.0 today. So rule 1 gives room, but no guarantee, and at 11 months waves will stay. The proof has to be on the engine. Brazil's capital is our estimate, a median and the same as India's.

## Proofs it must pass

1. Without a shock nothing moves. Every place, machine and dollar of profit has a payer and a receiver (H5 turns green).
2. Output lost, nothing else moving: unemployment ends at its usual level. With output kept the same, once rule 2 is in.
3. V7 and M4 hold, and at 37 months GDP comes to rest. How strict that has to be is open: 0.07 points in years 15 to 30 is what research saw with capital that hardly moves. At 11 months the countries with waves are named.
4. A state that cuts 1% of GDP for good: GDP comes to rest in every country, also without a bank of its own. Where it rests is shown apart: a state that keeps the surplus takes a dollar out every year, so GDP may rest lower.
5. No place is built where goods stay unsold. A lasting rise of the cost of capital lowers capital for good (today it fades).
6. Rule 1 alone, rule 2 alone and both are run and shown apart, rule 2 at both of its ends. What is saved equals what is invested, borrowed by the state or sent abroad, in every month.
7. A dollar that moves for good from pay to profits never raises spending, in any country.
8. **Without belief:** the same runs where companies and people go by today's sales and income. The difference rests on people expecting a way back, and the app says so.

## What I expect

I knew today's numbers. No run of the new rules exists.

- **Output lost, rule 1 alone:** jobs and GDP come back to near the start in the United States and Brazil. After about ten years most of the gap is closed. Germany takes longer, since it shares its bank.
- **"AI stops improving", rule 1 alone:** almost nothing changes, in the United States or Brazil. If much does, I have misunderstood something.
- **Rule 2 alone:** nothing changes where output is lost. In "AI stops improving" GDP ends at most where the bound above has it. That bound was known when I wrote this.
- **"AI stops improving", both rules, owners spend it all:** GDP ends above the start in both and below what could be made. Fewer people work than at the start, and more than today.
- **The same, owners spend 35 cents:** GDP ends below the start in both. I knew the table above when I wrote this line.

## Decided

- Jobs that a story takes come back if the rule says so. The app shows lost and new places apart, and calls what is drawn "jobs that go".
- New work that a story draws, 16% of all jobs in "AI stops improving", is built only if somebody buys what it makes.

## Open

- The bank raises its rate while many are out of work, and it is a fault of its own (1081). In the bound five of 28 kinds of business are short after 18 years, by 0.17% of GDP. In the other 23 people are idle who could make about 10% of GDP. The bank counts those as nothing, since their capital has worn out, so it sees only the shortage and raises its rate a little more every month. It is mended together with this set, not before it.
- Who gets what funds, pension funds and the state earn, and when they spend it.