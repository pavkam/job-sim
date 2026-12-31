# How to add a country as code

## In plain words

Most countries in the model run by the same rules, with their own facts: how many people work in each kind of job, how long benefits last, how much the state taxes. Some countries really work differently. In Singapore most people live in public flats paid from a savings fund, and foreign workers leave when they lose their job. In Ghana most work is informal, families carry people who lose their work, and the state spends less in a slump. For such a country a person writes a **definition**: for each part of the economy, which way of working it uses and why. A definition holds no numbers. It points to facts, which carry their source, and every choice names its own source or says that it is our judgement.

## What a definition chooses

Each part of the economy, a **block**, has several ways of working, its **implementations**. The first one is the standard: the model as it is for every other country. A country without a definition gets the standard everywhere ([`fromFacts`](../../src/engine/model/define.ts)), so adding definitions changes nobody else.

| Block | Implementations | Runs today |
| --- | --- | --- |
| housing | mortgage_market, public_lease_fund, family_self_built | mortgage_market |
| support | state_insurance, savings_fund_and_transfer, family_informal | state_insurance |
| stateIncome | tax, fund_returns, commodity | tax |
| stateSpending | steady, procyclical | steady |
| money | a currency object with the rule of its bank: `ownCurrency`, `sharedCurrency`, `followingCurrency`, `stillMoney` | all of them, by the country's `monetary_regime` fact; `stillMoney` where that is missing ([`moneyOf`](../../src/engine/model/define.ts), [currency.ts](../../src/engine/model/currency.ts)) |
| taxation | an object with the rule of the taxes: `normalTaxation` | the same for all ([taxation.ts](../../src/engine/model/taxation.ts)) |
| foreignWorkers | stay, leave_on_job_loss | stay |
| industry, by kind of business | standard, largeScale, byHand | standard |

A block can be a **mix**: town and village, or formal and informal workers, may live by different rules. Each part of a mix has a share, which is a fact of the country, and at most one part takes the rest. Until a block can run parts side by side, housing and support have one part that takes all.

The types, in [`define.ts`](../../src/engine/model/define.ts):

- [`CountryDefinition`](../../src/engine/model/define.ts): one country, block by block.
- [`Use`](../../src/engine/model/define.ts): one implementation and its `why`. [`Mix`](../../src/engine/model/define.ts): several, each with a share.
- [`Why`](../../src/engine/model/define.ts): a source and the exact place in it, or a judgement in words. The app shows it in the (i), and a judgement is marked as ours.
- [`FactRef`](../../src/engine/model/define.ts): a share or number taken from the country's facts, never written into the definition.

## Steps

1. **Research first.** Find what really differs, in sources you opened, and add them to `model/sources.ts` with the place in them. Facts the definition needs, such as the share of people in public flats, go to `model/` with their provenance, like every other number (see the data rules in `AGENTS.md`).
2. **Write the definition** and add it to the `WRITTEN` map in [`define.ts`](../../src/engine/model/define.ts). Every choice gets a `why`.
3. **Run the tests.** [`define.test.ts`](../../src/engine/model/define.test.ts) checks that every source named exists in `model/sources.ts` and has a place in it. [`definitionOf`](../../src/engine/model/define.ts) refuses a definition that asks for an implementation the engine can't run yet, or a mix with two parts that take the rest. It fails at once rather than quietly running the standard.
4. **Look at the run.** The engine picks each block from the definition at the start of a run, in [`beginRun`](../../src/engine/model/run.ts): housing in [`beginHousing`](../../src/engine/model/housing.ts), money in [`beginMoney`](../../src/engine/model/money.ts), the kinds of business in [`industriesOf`](../../src/engine/model/industries.ts). The order of a month doesn't change ([`runMonth`](../../src/engine/model/month.ts)).

## Singapore and Ghana

Neither can be written yet: both ask for implementations that don't run (public_lease_fund, family_self_built, byHand and others), and `definitionOf` refuses them on purpose. What they will say is sketched, with the sources of the country research, in [ARCHITECTURE.md](../ARCHITECTURE.md#3-countries-industries-and-cohorts-as-code). In short:

| Block | Singapore | Ghana |
| --- | --- | --- |
| housing | public flats paid from a savings fund, the rest by mortgage | built by families |
| support | a savings fund and a transfer | family and informal help; severance only |
| stateIncome | tax, and returns of the state's funds | tax, and gold, oil and cocoa |
| stateSpending | standard | spends less in a slump |
| money | managed against a basket of currencies | an inflation target |
| foreignWorkers | leave when they lose their job | standard |
| industries | all standard | mining partly by hand |

Today both run by the standard rules with their own facts. In Ghana that already means no unemployment benefits and most people falling back on informal work (see [Follow one job loss](../README.md#follow-one-job-loss)).

## What it leaves out

- Kinds of worker, such as software developers, get their own definitions once the labour market runs them (see [What comes next](../model/next.md)).
- The app doesn't yet say under a country's name that it is defined in code.

## In the code

- Definitions: [`definitionOf`](../../src/engine/model/define.ts), [`fromFacts`](../../src/engine/model/define.ts), [`IMPLEMENTATIONS`](../../src/engine/model/define.ts), [`RUNNABLE`](../../src/engine/model/define.ts), [`checkRunnable`](../../src/engine/model/define.ts).
- Tests: [`define.test.ts`](../../src/engine/model/define.test.ts).

## Countries as code

All 180 countries that can be simulated stand in `model/` as typed objects ([the decision](../decisions/world-as-code.md)). They are the only place of a fact: `npm run data` reads every record there, checks it and writes the files that the app loads (`model/rows.ts`, `scripts/build-data`). Only the lists of places, groups and kinds of work stand elsewhere, in `data/taxonomy/`.

56 more places are only on the map, because nobody counted who works there, so they can't be simulated: Monaco, Greenland, Heard Island. They stand in `model/places/`, with what was published of them and what we worked out from it. An estimate that only says what similar countries are like isn't known of the place, so it stays out.

| Where | What |
| --- | --- |
| `model/countries/brazil.ts` | the whole country in one file, from top to bottom: who lives there, work and pay, the state, money, trade, companies, homes, crime |
| `model/places/monaco.ts` | a place that is only on the map, in the same form. What nobody knows is left out |
| `model/world.ts` | the world as a whole: sums and means of all countries, and what is only known of all together |
| `model/series/` | what a publisher's list says of all its numbers: whose it is, where it stands, in which unit, how far off it may be. A country then says `by.work.unemployed.of(0.05832, 2025)` |
| `model/tables/` | large tables of one publisher, one file each, with a line for each country |
| `model/estimates/` | what our methods gave for each country. A country names the method, `estimatedBy(method.gapMedianPeers)`, and an editor shows the number over the name of the fact |
| `model/checks/` | who looked at each number after it was entered, and what came out. A check that covers many numbers is said once, with its countries. `every(28)` means all 28 numbers of the table: when one is added later, it wasn't looked at, and the test stops |
| `model/effects/` | what studies found and what we judge, with the range and the sources: one file for each topic, `ties.ts` for effects that are drawn together, `spans.ts` for how far a study saw |
| `model/past/` | what happened in past crises, year by year, with the checks. It only tests the engine: no country reads it |
| `model/money/`, `model/taxation/` | currencies with their bank and taxes, each with its rule. A currency that several countries share or hold on to is an object of its own |
| `model/sources.ts`, `model/methods.ts`, `model/notes.ts` | every source, method and shared note, once |
| `model/kit/` | the types |
| `model/simulation.ts` | the only door: `simulation({ countries: [brazil], scenario })` |

**To change a number**, change it in the country, with its year. If its place in the source or the note differs from the list, say so there: `.of(0.302406, 2025, { at: '…', note: '…' })`. A number that no list has names its source itself: `measured(months(5), from.brazilLaw7998.at('…', 2015))`. A number without a source, in the wrong unit, or an estimate that nobody has worked out doesn't compile: `npx tsc -p tsconfig.model.json` says where. `model/mistakes.test.ts` lists what must never compile. **To change a rule**, give the country another object, such as `taxation: { ...normalTaxation.adjusted({ brings }), rule: yourRule }`.

Objects carry functions, and those can't travel to the worker of the app. So `model/pack.ts` makes the same flat facts of a country that the app loads today, and the engine makes the objects again from them.

**To bring many numbers at once**, let a script do it. It says which rows are its own, reads what others know and puts its rows in their place:

```js
import { keep, records } from '../world/records.mjs';

const mine = row => row.method_id === 'm_capital_cost_fill';
const known = await records('facts', { without: mine });
// … work out the rows, with the cells that AGENTS.md lists
await keep({ by: 'researcher-1', mine, facts, checks, sources, methods });
```

**How far off a number may be** goes with it as `errors`. A publisher's own range has `covers` and its source, and stands in a country as `.within({ low, high, covers }, from.source.at('…', year))`. A range that we give to an estimate of ours has neither, and its `locator` says in plain words where the two ends come from: `.between({ low: 0.79, high: 0.98 }, 'Nine in ten of the known countries lie this close')`. The build refuses one in the place of the other, so ours is never shown as a publisher's. The app writes "We think that it lies between …" and gives the reason. It is no measured error, so what is worked out from the number still says that nobody stated one, and no run draws from it yet. `mine` sees the cells of the number too, such as its `method_id`. When the number goes, or a published one takes its place, our range goes as well.

Effects are given by topic, all of it at once: `keep({ topic: 'housing', effects })` writes `model/effects/housing.ts`. `keep` changes only the lines whose numbers changed. What a person wrote beside them stays, and where both changed the same line it writes nothing and shows the two. An estimate never takes the place of a published number. Afterwards it names the checks that were made of a number that is no longer the same. The older scripts say `readTable('data/facts/economy.csv')`: `scripts/data/lib/tables.mjs` answers with the same records from `model/`, and `await save()` puts back what they wrote. No such file exists.

A branch from before 2026-12-30 still has tables. `git switch -c NEW main`, then `node scripts/world/take.mjs OLD` brings it over with its scripts and puts only what it changed into `model/`.

**Whose look it is.** A check counts as somebody else's only where we know who entered the number and it was another person. For what came from the old tables, `scripts/data/lib/entered.mjs` says who wrote each, from the script or the commit that did it. For later numbers it is whoever put them in with `keep` and signed for them. Where nobody knows, the check counts as the enterer's own. After a change to that list, `node scripts/world/own.mjs --write` marks the checks.

`node scripts/world/again.mjs` says whether `model/` is laid out as a script would write it, and `--write` puts it so. Run it after a larger change by hand.
