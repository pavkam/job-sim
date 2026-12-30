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
N = S^e\,(1 - \kappa L)\,(w/u)^{-(1-\alpha)\sigma}, \qquad K = S^e\,(w/u)^{\alpha\sigma}, \qquad \text{it pays if}\quad p \ge \alpha w + (1-\alpha)\,u
$$

- $\sigma$, how easily machines replace people, is the one number that theory leaves open. $(1-\alpha)\sigma$ has to come out between 0.07 and 0.45, what studies find for `labour_demand_elasticity`. That tests $\sigma$ and doesn't set it.
- **Work that machines do cheaper** gets no new place for a person. The machine has one price, `automation_cost_share_ai`. Somebody builds it and is paid (1040 where that is abroad). Today no investment stands for it.
- **Letting go** (967) reads the same path of sales, but its own time. A person is found much sooner than a place is built, so $T$ is there how long hiring takes in that country. It is decided for each kind of business: those who leave shops don't make up for idle builders. A person stays while that costs less than letting them go and finding somebody again. Leavers who aren't replaced and contracts that end cost nothing, and that is nearly all of the change today.
- **Who pays whom.** Owners and lenders pay builders and makers of machines. That is investment, counted once. The place pays its people, and what is left goes to the owners.
- **What goes:** the four lines `jobs_per_output_first_year`, `jobs_per_output_years`, `jobs_per_output_years_industry`, `jobs_per_output_years_building`, and with them `jobs_adjust_months` and `labour_demand_elasticity`.

## Rule 2: every dollar of profit goes to somebody

- **Whose it is.** After tax it belongs to owners here, funds, the state and owners abroad (`profit_owned_abroad`), paid out or kept. Today about 8 cents of a dollar are spent, and nobody is said to have the rest.
- **What they spend.** A company first keeps what it needs for the places and machines of rule 1, or that dollar would be spent twice. The rest is income of its owners. Owners whose wealth keeps in step with the economy spend all of it that lasts. So **a lasting dollar that isn't invested is spent in full**, whatever the return is. A dollar that comes once is saved, and only what it earns above growth is spent each year. That is less than $1/P$, with $P$ the price of a company for each dollar of its yearly profit (`equity_price_per_profit`), so less than 4 cents in the United States. No patience has to be chosen.
- **Who doesn't see the dollar.** What funds and pension funds earn reaches people only as a higher pension, often years later, and what the state earns follows its budget. We have no source yet for how much of it is spent when. Until then it is an assumption with a range from nothing to all.
- **What they don't spend** buys something: a machine, a home, a loan to the state, something abroad. What finds no use pushes the rate and prices down.
- **When the return falls,** saving pays less, so owners spend more now. But their wealth also brings in less, so they have to put more aside for later. Theory doesn't say which is stronger. Our proposal is that the two cancel, so they spend the same part of their wealth, with a range on both sides. How far the rate moves the wealth itself stays out at first: today `rate_on_gdp` holds it, so it comes with 1033 and the expected path of 973, or it would count twice.
- **Workers alike, and at the same pace.** Workers and owners learn over the same time that a change lasts, the learned part of rule 1. What is learned as lasting is spent in full on both sides, what may pass goes by `mpc_by_band` for workers. With two paces, a dollar that moves from pay to profits would raise spending until workers' savings are gone.
- **What lasts** is judged by the path of rule 1, by what the country makes with its people at work, never by today's income alone.

**Two ends, and the app shows both.** That a lasting dollar is spent in full rests on owners whose wealth keeps in step with the economy. The richest may let it grow faster. Theory doesn't settle that, so it is a range and no middle line.

| | Owners spend it all in the long run | Owners pile it up |
| --- | --- | --- |
| Buyers | come back, as far as workers' lost pay allows | stay short for as long as it goes on |
| Who has the money | those who sell to owners | whoever borrows it: the state, households, countries abroad. Companies need no new machines while goods stay unsold |
| Rate | no lasting push | down to its floor, since more is saved than anybody wants to borrow |
| At the floor | | GDP falls until people save no more than others borrow |
| Prices | fall only as far as making things gets cheaper | fall further, and every old debt weighs more |
| Debts | no lasting push | grow every year by what is piled up. It ends when borrowers can't pay, or when the state taxes it |

What is saved and not invested at home equals what the state borrows plus what goes abroad, in every month. For the whole world nothing goes abroad. Today's engine, with its 8 cents, is close to the second end: in "AI stops improving" the US state borrows 2.4 trillion dollars a year more after 18 years, 7.9% of GDP at the start.

**The trial of architect-2.** It spent patience times $P$ of a lasting dollar, at most all of it: in the United States 15 cents at the low end, 90 cents in the middle, a dollar at the top. This rule needs no such range. The rest of the swing from −8.7 to −1.8 isn't traced: workers' spending changed in the trial too. **Why 98 countries didn't settle** is inferred, not traced: once people spend all they get, spending no longer holds GDP anywhere. Only the rate and prices do, and 86 of the 98 have no bank of their own with a target. An illustration from today's engine: if all spend every dollar at once, India's GDP falls by 39% in ten years.

**How much hangs on it.** Between 8 cents and a dollar lie 9.4 points of US GDP, 8.9 in Germany, 11.1 in Japan, 6.4 in Brazil and 4.6 in India. Within the studies we use today it is 1.3 points in the United States.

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

## Decided

- Jobs that a story takes come back if the rule says so. The app shows lost and new places apart, and calls what is drawn "jobs that go".
- New work that a story draws, 16% of all jobs in "AI stops improving", is built only if somebody buys what it makes.

## Open

- The bank raises its rate while many are out of work, and it is a fault of its own (1081). In the bound five of 28 kinds of business are short after 18 years, by 0.17% of GDP. In the other 23 people are idle who could make about 10% of GDP. The bank counts those as nothing, since their capital has worn out, so it sees only the shortage and raises its rate a little more every month. It is mended before rule 2 is built.
- Who gets what funds, pension funds and the state earn, and when they spend it.
- To read: $\sigma$, and how people answer to a lasting change of the return.
