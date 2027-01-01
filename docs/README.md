# If AI Works: documentation

If AI Works is a teaching app. You draw how many jobs disappear in a country, or in the whole world, and watch what follows month by month: who finds other work, who lives on benefits, how pay, spending, companies, the state, debts and society react. It is a model for learning how these things hang together. It is not a forecast.

These pages explain how the simulation works: what each step does, the formula behind it, why we chose that formula, and what it leaves out. The aim is that each rule comes from economic theory or accounting and its size from the country's own facts, with studies and real crises only as tests ([why](decisions/theory-first.md)). Many of the strongest links aren't there yet, and [this page](model/effects-by-kind.md) says which. They don't list data. Where the numbers come from is in [research](research/).

## Reading a result

Start with the [ordinary run and optional rules](MODEL.md#which-rules-am-i-seeing). To check a figure, open its information button and [follow the month you selected](engine/explain.md). A [run with customers abroad](engine/run.md#a-country-with-buyers-abroad) can differ from one in which foreign orders stay the same.

For the limits of an answer, compare the [checks on the inputs](research/second_checks.md), [results for seven crises](model/bench/crises.md) and [open questions](LATER.md). A calculation can add up even when the evidence for one of its assumptions is weak.

## Follow one job loss

How a job loss becomes lower state income, step by step, with the page that explains each step.

<!-- example:ghana -->
Ghana, where 90% of work is informal. 10% of the jobs in shops, food and hotels end in 2027, spread over the year, 80% of output kept. After one year, from the engine:

1. **Jobs end.** 372,913 jobs are drawn as lost, and companies cut 48,634 more because they sell less. [Losing and finding work](model/work.md#jobs-that-end)
2. **Little to live on.** Nobody who loses a job has a right to unemployment benefits, and basic support replaces 7% of pay, too little to count as income. People without work and without benefits: 473,702 at the start, 786,318 now. [Benefits, support or nothing](model/work.md#benefits-support-or-nothing)
3. **Informal work.** Many fall back on informal work, at lower pay: 35,805 people after a year. So unemployment rises only from 3.2% to 5.4%. [Leaving](model/work.md#leaving)
4. **Pay falls.** All pay together changes by −$2,080 million a year: −$1,230 million because there are fewer jobs, −$909 million because pay is lower, in informal work and where people crowd in. [Pay](model/pay.md)
5. **Spending falls.** Household spending changes by −$1,742 million a year. [Spending and the loop to jobs](model/spending.md)
6. **The state collects less.** Its income changes by −$270 million a year: −$134 million in tax on pay, −$136 million in tax on spending and +$3 million in tax on profits, which rise when companies pay less. [The state](model/state.md#taxes)
<!-- /example -->

Each step happens every month, in the order on [The month](model/month.md), and each feeds the next month: less spending means fewer sales, which costs more jobs.

## Where to start

**The model**, in the order a month runs:

| Your question | Read |
| --- | --- |
| What happens in one month of the simulation, and in what order? | [The month](model/month.md) |
| How do people lose a job, find another one, or give up looking? | [Losing and finding work](model/work.md) |
| Why does pay fall when many people look for work? | [Pay](model/pay.md) |
| How do prices, the central bank and interest rates react? | [Money](model/money.md) |
| How much less do people spend, and how does that cost more jobs? | [Spending and the loop to jobs](model/spending.md) |
| What do companies sell, make and invest, and how does GDP add up? | [Companies, output and GDP](model/companies.md) |
| What does the state collect and pay, and how does its debt grow? | [The state](model/state.md) |
| What happens to house prices, loans and banks? | [Homes, loans and banks](model/homes.md) |
| How many fall ill, turn to crime or die early after a layoff? | [Illness, crime and early deaths](model/health.md) |
| How do inequality, resentment and unrest move? | [Inequality, resentment and unrest](model/society.md) |
| How does a shock in one country reach the others? | [The whole world at once](model/world.md) |
| What could a country do, and what does each answer change? | [What could be done](model/answers.md) |

**How far to trust it:**

| Your question | Read |
| --- | --- |
| Which effects matter most, and why does a big shock do more than a big small one? | [Effects, our own rules and big shocks](model/effects.md) |
| Who decides what, how sure is each rule, and what is worked on next? | [One map of the engine](model/map.md) |
| Which numbers come from theory and the country, and which are still fitted to old studies? | [Where each number comes from](model/effects-by-kind.md) |
| How sure are the results, and what is the band around a line? | [Less sure: the range](model/ranges.md) |
| Does the model behave like real crises? | [Compared with real crises](model/crises.md) |
| What we know is weak or missing | [LATER.md](LATER.md) |
| Why a choice was made, and what else was considered | [Decisions](decisions/README.md) |

**The code:**

| Your question | Read |
| --- | --- |
| How does the app get a run, and why does it stay smooth? | [How a run is computed](engine/run.md) |
| Where do the operands, records and causes for one month come from? | [How the (i) gets its explanation](engine/explain.md) |
| How do I reproduce a result and check the worked examples? | [Determinism and tests](engine/tests.md) |
| How do the curves I draw become job losses? | [From curves to monthly losses](app/curves.md) |
| How many people is one figure, and when does it walk? | [People as figures](app/figures.md) |
| How does a link carry a whole run, and does the app work offline? | [Links, offline use and the way back](app/links.md) |
| How do I add a country that works differently, such as Singapore or Ghana? | [How to add a country as code](engine/countries.md) |
| How do I add a kind of business that works by other rules? | [How to add an industry as code](engine/industries.md) |
| How the engine's code is cut, and where it is going | [ARCHITECTURE.md](ARCHITECTURE.md) |

**Everything else:**

| Your question | Read |
| --- | --- |
| The whole model on one page | [MODEL.md](MODEL.md), the short overview |
| Prices, interest rates and central banks | [MONEY.md](MONEY.md) |
| What isn't built yet | [What comes next](model/next.md) |
| Where every number comes from | [research](research/) |

For programmers: the engine is plain TypeScript in [src/engine](../src/engine), without the DOM. A country's run starts in [`beginRun`](../src/engine/model/run.ts), and [`runMonth`](../src/engine/model/month.ts) calls the stages of a month in order. Each page of the model ends with links to the functions it describes.

## Words used everywhere

- **Group**: one of eight kinds of work, such as office and clerical work or shops, food and hotels. Everyone at work is in exactly one.
- **Place**: where someone is when they are not at work: on benefits or basic support, without income, stopped looking, too ill to work, living from crime or in prison, or died early.
- **The shock**: the jobs you draw as lost. Everything else in a run follows from it.
- **Benefits and support**: unemployment benefits are paid for some months to those who paid in, as a share of their old pay. Basic support is the smaller help a country gives anyone who has too little.
- **Informal work**: work without a contract or taxes, such as selling in the street. In many poorer countries most work is informal.
- **GDP**: the value of everything a country makes in a year. It equals all pay plus all profits, and all that is bought: by households, companies that invest, the state and buyers abroad, less what comes from abroad.
- **Effect**: how strongly one thing moves another, such as how much pay falls when more people look for work. Each has a default, a low and a high. Those without a study behind them are marked as our own. What kind each is, from accounting to a line fitted to old data, is on [Where each number comes from](model/effects-by-kind.md).
- **Fact**: a number about a country, such as its workforce or how long its benefits last.

## How the pages are written

Each page of the model has the same parts:

1. **In plain words.** What happens, for someone who never studied economics.
2. **The formula**, with every symbol explained and its name in the code.
3. **Why this formula.** The study behind it, or the words "our judgement" where there is none.
4. **An example** with numbers that the engine computed. The script [`examples.mjs`](../scripts/docs/examples.mjs) writes each example into its page, between `<!-- example:… -->` and `<!-- /example -->`, so edit the script, not the page. After the data or the engine change, `node scripts/docs/examples.mjs --check` says which examples are old, and the same command without `--check` writes them again. Numbers in examples depend on the data of the day, so read them as sizes, not as facts about a country.
5. **What it leaves out.**
6. **Where it is in the code.** A test checks that every linked file exists and still contains the function named in the link.
