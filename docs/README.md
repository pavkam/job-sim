# Job Shock documentation

Job Shock is a teaching app. You draw how many jobs disappear in a country, or in the whole world, and watch what follows month by month: who finds other work, who lives on benefits, how pay, spending, companies, the state, debts and society react. It is a model for learning how these things hang together. It is not a forecast.

These pages explain how the simulation works: what each step does, the formula behind it, why we chose that formula, and what it leaves out. They don't list data. Where the numbers come from is in [research](research/).

## Where to start

| Your question | Read |
| --- | --- |
| What happens in one month of the simulation, and in what order? | [The month](model/month.md) |
| How do people lose a job, find another one, or give up looking? | [Losing and finding work](model/work.md) |
| Why does pay fall when many people look for work? | [Pay](model/pay.md) |
| What do companies sell, make and invest, and how does GDP add up? | [Companies, output and GDP](model/companies.md) |
| What does the state collect and pay, and how does its debt grow? | [The state](model/state.md) |
| What happens to house prices, loans and banks? | [Homes, loans and banks](model/homes.md) |
| How many fall ill, turn to crime or die early after a layoff? | [Illness, crime and early deaths](model/health.md) |
| How do inequality, resentment and unrest move? | [Inequality, resentment and unrest](model/society.md) |
| Which effects matter most, and why does a big shock do more than a big small one? | [Effects, our own rules and big shocks](model/effects.md) |
| What could a country do, and what does each answer change? | [What could be done](model/answers.md) |
| How sure are the results, and what is the band around a line? | [Less sure: the range](model/ranges.md) |
| Does the model behave like real crises? | [Compared with real crises](model/crises.md) |
| How does a shock in one country reach the others? | [The whole world at once](model/world.md) |
| How does the app get a run, and why does it stay smooth? | [How a run is computed](engine/run.md) |
| Where do the texts of the (i) come from? | [How the (i) gets its explanation](engine/explain.md) |
| Why is a run always the same, and what do the tests prove? | [Determinism and tests](engine/tests.md) |
| How do the curves I draw become job losses? | [From curves to monthly losses](app/curves.md) |
| How many people is one figure, and when does it walk? | [People as figures](app/figures.md) |
| How does a link carry a whole run, and does the app work offline? | [Links, offline use and the way back](app/links.md) |
| How much less do people spend, and how does that cost more jobs? | [Spending and the loop to jobs](model/spending.md) |
| The whole model on one page | [MODEL.md](MODEL.md), the short overview |
| How the engine's code is cut, and where it is going | [ARCHITECTURE.md](ARCHITECTURE.md) |
| Prices, interest rates and central banks | [MONEY.md](MONEY.md) |
| Where every number comes from | [research](research/) |
| What we know is weak or missing | [LATER.md](LATER.md) |
| What isn't built yet | [What comes next](model/next.md) |
| Why a choice was made, and what else was considered | [Decisions](decisions/README.md) |
## How the pages are written

Each page of the model has the same parts:

1. **In plain words.** What happens, for someone who never studied economics.
2. **The formula**, with every symbol explained and its name in the code.
3. **Why this formula.** The study behind it, or the words "our judgement" where there is none.
4. **An example** with numbers that the engine computed. The script [`examples.mjs`](../scripts/docs/examples.mjs) writes each example into its page, between `<!-- example:… -->` and `<!-- /example -->`, so edit the script, not the page. After the data or the engine change, `node scripts/docs/examples.mjs --check` says which examples are old, and the same command without `--check` writes them again. Numbers in examples depend on the data of the day, so read them as sizes, not as facts about a country.
5. **What it leaves out.**
6. **Where it is in the code.** A test checks that every linked file exists and still contains the function named in the link.

## Words used everywhere

- **Group**: one of eight kinds of work, such as office and clerical work or shops, food and hospitality. Everyone at work is in exactly one.
- **Place**: where someone is when they are not at work: on benefits or basic support, without income, stopped looking, too ill to work, living from crime or in prison, or died early.
- **The shock**: the jobs you draw as lost. Everything else in a run follows from it.
- **Effect**: a strength found by research, such as how much pay falls when more people look for work. Each has a default, a low and a high. Those without a study behind them are marked as our own.
- **Fact**: a number about a country, such as its workforce or how long its benefits last.
