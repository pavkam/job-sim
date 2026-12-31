# How the engine is built, and where it goes

Measured on 2026-12-29 at commit b1a7489, on a Linux computer with 4 cores. What the model does is in `docs/MODEL.md`; this is how the code is cut.

## 1. What is there now

```text
 app (30,480 lines, 163 files import contract, none imports engine)
   │ Simulator (src/contract/simulator.ts)
 main.tsx ──► engine/client ──postMessage──► worker ──► host
                                                     │
      ┌──────────────┬───────────┬──────────┬────────┼─────────┬──────────┐
   library        world        range     compare  contrast   explain
 (public/data)  (runWorld)   (200 runs)  (crises)  (2 places) (the (i))
      │            │  └► trade   │          │         │          │
      └────────────┴─────────────┴──────────┴─────────┘          ├► causes (CAUSES, PLACE_EFFECTS)
                         │                                       ├► effects (markBorrowed)
                  model/run.ts  beginRun · step · finish         └► moves
                         ├► start (prepare: jobs, pay, sectors, taxes)
                         ├► effects (readEffects)   ├► book (series + causes)
                         ├► ledger (people, flows)  ├► distribution (fifths, Gini)
                         └► occupations, beyond
```

- **Sizes at the start.** Contract 2,500 lines, engine 6,401 (and 2,842 of tests), app 30,480. `model/run.ts` was 1,874 lines, 29% of the engine, and 1,737 of them were one function, `beginRun`. Now it has 220 and only says who runs when.
- **The boundary holds.** The app reaches the engine only through `Simulator`. Nothing outside `src/engine` imports from it except `main.tsx`, which starts the worker. So everything below can change without touching the app, as long as `Run` keeps its shape.
- **Every service runs `simulate`.** Range, compare, contrast and the world call the same `beginRun`. So does explain, through the run it is handed. A change in the month changes all of them at once, which is good, and makes one golden test cover all of them.

**The parts today.** Each part begins itself in `model/parts/` and hands back its stages: `households`, `money`, `homes` (with the banks), `companies` (with their buyers) and `state`. People and work are `labour.ts`. All read the same `setting`. What a country has to do with all others is in `dealings.ts`. Whoever adds a rule changes its part, and `run.ts` only where a part needs something new from another. What crosses from part to part is in `model/month/`, one file for each writer, and a change there is announced.

**What was mixed in `beginRun` at the start.** It was a closure: 144 names declared at its top (14 of them `let`), shared by 31 inner functions. It holds five things that would each be a module:

| Part | Functions | Lines | Writes |
| --- | --- | --- | --- |
| Reading effects and facts | the `e` object, `fact()` | ~130 | 72 effect fields, read by all |
| Labour market and people | loseJobs, fillOpenings, findWork, leaveOrWait, place, movePay, countWork | ~600 | jobs, payMass, covered, others, informal, away, ledger |
| The state's answers (policies) | answer, payLonger, hireForState, train, payForHires | ~200 | hiredByState, onSupport, paidOut, levy, … |
| Money: demand, output, state | askFor, makeAndSell, keepTheBooks | ~230 | sales, output, book |
| Debts and society | moveDebts, moveSociety | ~120 | book, netPay |

The heart of the coupling is the people: `covered` and `others` (out of work, by group and months out) are written by 5 functions, `others` by 7, `jobs`, `payMass` and `agreedPay` by 5, `informal` by 5, `onSupport` by 5. Three of the five policy functions write labour state directly. Money and society are cleaner: they read one summary of the month (`Work`), last month's `sales` and the `book`, and write only the book. The month already has a fixed order and a one-month lag (jobs follow last month's sales). That lag is what makes the cut possible without changing a number.

**Two more couplings.** What a metric's (i) shows is kept by hand, one file for each part of the model in `model/series/`: what moves its series, which facts they start from, and which studies they are only held against. `causes.ts`, `explain.ts` and `effects.ts` put the parts together. A new indicator goes into the file of its part in `contract/indicators/`. The metric itself is in `contract/metrics.ts`. Adding a mechanism means touching its part. The world links countries by one channel only, `Abroad.exportsLost`, through `trade.ts`.

## 2. The target

The user, 2026-12-29: _"the core of my idea is that we can define each country as code"_, and the same for industries and cohorts. So the engine is made of **blocks**, each block has one or more **implementations** behind one interface, and a **definition** in code puts a country, an industry or a cohort together from them. One pattern for all three.

```ts
/** Why a choice was made. Shown in the (i). Without a source it is marked as our judgement. */
type Why = { readonly source: SourceId; readonly locator: string } | { readonly judgement: string };
/** Numbers never stand in code. A definition points to facts, which carry their provenance. */
type FactRef = { readonly fact: IndicatorId; readonly category?: string };
/** One implementation of a block, chosen. */
interface Use<V extends string> { readonly use: V; readonly why: Why }
/** Several implementations side by side, each with its share, as mining by hand and by large companies in Ghana. */
type Mix<V extends string> = readonly (Use<V> & { readonly share: FactRef | 'rest' })[];

interface Implementation<Config, State> {
  begin(start: Start, config: Config): State; // once a run, reads facts and effects
  step(month: number, state: State, now: Month): void; // writes only its own fields of Month
  readonly declares: Declared; // causes, facts and effects it uses: the (i) is built from these
}
interface Block<V extends string, Config = unknown> {
  readonly id: BlockId;
  readonly stage: Stage;
  readonly implementations: Readonly<Record<V, Implementation<Config, unknown>>>;
}
```

- **One owner for each piece of state.** `Month` is a typed record that the stages fill in a fixed order: `abroad in → money → answers → labour → support → housing → finance → markets → wealth → society → demand → industries → state → abroad out`. Each field has one writer. `money` holds a price level and an interest rate, for the block that will bring prices. Today both stay 1 and 0.
- **Demand is a sum by cause.** A block adds a term (`byJobless`, `byOwners`, `byTourists`, …) and a cause, and the others don't change.
- **No `if (iso3 === 'SGP')` inside a block.** A rule of its own is a named implementation with its own test, so a second country can use it.
- **A definition is data-like code**: typed, read by an economist, with no loop over months, checked with `satisfies`.
- **Every country has a definition.** Without a file of its own it gets `fromFacts(country)`, which picks `standard` everywhere: today's rules exactly. The app says which of the two it is.
- **Another implementation only where research shows another reaction** (sign, size or speed), not just other numbers. Otherwise 28 industries × 181 places can't be checked by anyone.

| Block | Implementations (first ones; `standard` = today) | Writes |
| --- | --- | --- |
| `labour` | runs cohorts through one interface | people, jobs, pay, `Month.work` |
| `support` | `state_insurance` (standard), `savings_fund_and_transfer`, `family_informal` | who gets money |
| `answers` | the six policies, through a labour API | — |
| `housing` | `mortgage_market` (standard), `public_lease_fund`, `family_self_built` | house prices, arrears, rent |
| `finance` | standard (loans, offices, banks) | bad loans, lending |
| `rescue` | standard | what the state pays to rescue banks |
| `markets`, `wealth` | new | prices of shares and bonds, owners' wealth |
| `society` | standard | inequality, resentment, unrest |
| `worry` | standard | worry about jobs, what people in work save because of it, and what they leave undone |
| `industries` | each sector: `standard`; mining also `largeScale`, `byHand` | sales, output, GDP |
| `state` | income: `tax` (standard), `fund_returns`, `commodity`; spending: `steady` (standard), `procyclical` | the books |
| `foreign_workers` | `leave_on_job_loss` | people who leave, money sent home |

**An industry** answers five questions: how many people it needs for its output, what stops when they go, who gets the income (pay, owners at home, owners abroad, the state through royalties), where it sells and who sets its price, and what its people do when the work is gone. `standard` is today's rule in `makeAndSell`. A country mixes implementations by share.

**A cohort** belongs to one of the 8 groups, which stay for the curves, the colours and the screen. A curve drawn for a group is shared among its cohorts. Attributes (pay, savings, debts, home, shares held, age, how much software can do) are facts for each country. Behaviours (finding work, where it goes, the pay it accepts, retraining, moving away, starting a business, informal work, giving up) come from an implementation, with ratios to today's values as effects. To start with, the 8 cohorts are the 8 groups, with identical numbers.

## 3. Countries, industries and cohorts as code

The first version of this section said that a kind of economy only names a country. The user corrected that, and the research agrees: some rules really differ. In a slump, state spending stays flat or rises in about 80% of rich countries and falls in more than 90% of developing ones. Informal work grows in slumps, but less where it is already large, which was the opposite of the first rule, which started at half of all work informal (docs/research/economies.md, main 36ce1a2). That threshold is gone: the part who fall back now grows with the informal share, and crowding lowers its pay. These two become implementations (`state.spending: procyclical`, a labour variant for informal work), not thresholds.

Sketches, with the sources of the country research. Housing and support are mixes like state income and industries: town and village, or formal and informal workers, may live by different rules (India, Nigeria, Ghana). Until a block can run parts side by side, a mix of housing or support has one part.

```ts
// src/engine/countries/SGP.ts
export const SGP = {
  iso3: 'SGP',
  housing: [
    { use: 'public_lease_fund', share: { fact: 'public_housing_share' }, why: { source: 'hdb_keystats_2026', locator: 'Key Statistics FY2025, Statistical Highlights, p. 7' } },
    { use: 'mortgage_market', share: 'rest', why: { source: 'hdb_keystats_2026', locator: 'Key Statistics FY2025, Statistical Highlights, p. 7' } },
  ],
  support: [{ use: 'savings_fund_and_transfer', share: 'rest', why: { source: 'mom_jobseeker_support_factsheet', locator: 'Annex A, pp. 1-2' } }],
  foreignWorkers: { use: 'leave_on_job_loss', why: { source: 'mom_labour_2h2020', locator: 'paras 4 and 6' } },
  stateIncome: [
    { use: 'tax', share: 'rest', why: { source: 'mof_fy2026_are', locator: 's. 1.6, p. 7' } },
    { use: 'fund_returns', share: { fact: 'fund_returns_share_revenue' }, why: { source: 'mof_fy2026_are', locator: 's. 1.6, p. 7' } },
  ],
  money: { currency: followingCurrency('basket', rate, decides), why: { source: 'imf_sgp_aiv_2025', locator: 'section Monetary policy and external reserves' } },
  industries: {}, // every sector standard
  cohorts: {}, // every cohort as in fromFacts
} as const satisfies CountryDefinition;

// src/engine/countries/GHA.ts
export const GHA = {
  iso3: 'GHA',
  housing: [{ use: 'family_self_built', share: 'rest', why: { source: 'gss_phc2021_vol3k', locator: 'Tables 5.6 and 5.7' } }],
  support: [{ use: 'family_informal', share: 'rest', why: { source: 'gha_labour_act_2003', locator: 's. 65' } }], // severance only; LEAP: mofep_leap_indexing_2023 p. 3
  stateIncome: [
    { use: 'tax', share: 'rest', why: { judgement: 'most of the state\'s income is taxes' } },
    { use: 'commodity', share: { fact: 'resource_share_revenue' }, why: { judgement: 'gold, oil and cocoa; the share is still to be found' } },
  ],
  stateSpending: { use: 'procyclical', why: { source: 'ilzetzki_vegh_2008', locator: 'Tables 1-4' } },
  money: { currency: ownCurrency(rate), why: { source: 'bog_ar_2025', locator: 'pp. 2, 9' } },
  industries: {
    mining: [
      { use: 'largeScale', share: 'rest', why: { source: 'eiti_gha_asm_2020', locator: 'p. 2' } },
      { use: 'byHand', share: { fact: 'artisanal_mining_labour_share' }, why: { source: 'eiti_gha_asm_2020', locator: 'p. 2' } },
    ],
  },
  cohorts: {},
} as const satisfies CountryDefinition;

// Canada, for contrast: mining is one implementation, no mix.
//   industries: { mining: [{ use: 'largeScale', share: 'rest', why: { judgement: 'nearly all mining is by large companies' } }] }

// src/engine/industries/mining.ts: the implementations. A test for each.
export const byHand: IndustryImplementation = {
  needs: 'people_per_output', // output falls one for one with the people: nothing is kept
  income: { pay: 'all' }, // no owners abroad, no royalties
  market: 'world_price', // gold sells at the world's price, not at home demand
  displaced: 'informal',
  ...declares({ facts: ['employment_by_sector', 'value_added_by_sector'], effects: [] }),
};

// src/engine/cohorts/software.ts
export const software = {
  id: 'software',
  group: 'knowledge',
  occupations: ['software'],
  attributes: { pay: { fact: 'pay_by_occupation', category: 'software' }, savings: { fact: 'liquid_savings_months', category: 'software' } },
  behaviour: { use: 'standard', why: { judgement: 'No study yet shows another reaction; ratios in model/effects/cohorts.ts' } },
} as const satisfies CohortDefinition;
```

**What the sketches show about the interface.** (1) A mix needs shares from facts, with at most one `'rest'`; shares above 1 fail the build. (2) `money` and `stateSpending` don't exist today; their `standard` must be today's behaviour, so leaving them out of `fromFacts` changes nothing. (3) Housing has to leave `finance`: `public_lease_fund` takes arrears from the savings fund before the bank, and `family_self_built` has almost no mortgages and rent paid ahead. (4) A choice the app shows needs a `why`; a test fails on a `source` that `model/sources.ts` lacks.

**What the user sees.** Under the country's name: _"Singapore: defined in code, 6 choices"_ or _"Made from its facts, with the standard rules"_. The (i) lists each choice: _"Housing works differently here: most people live in public flats paid from a savings fund (source, page)"_. In a result's (i), a cause names the implementation that moved it.

## 4. Where the new things plug in

- **Tourism.** Receipts are exports of services bought in the country, mostly from hotels, restaurants, transport and arts. A loss of tourists is a demand term on those sectors (`byTourists`). At home, people who earn less travel less abroad by `tourism_income_elasticity`, which is an import that falls.
- **Wealth of owners.** Owners hold listed shares, own businesses and bonds (`wealth_by_asset`, `equity_share_by_band`). The value of businesses follows profits by sector, that of shares the market. Owners spend a small part of a change in wealth (`wealth_effect_equity_by_band`), on top of the payout they spend now. Wealth fifths join inequality.
- **Shares and bonds, forced selling.** People out of work whose savings run out sell what they hold (`asset_sale_when_jobless`). Sales into a market move its price by `market_price_impact_flow` per dollar, profits by `equity_price_per_profit`. Bond yields follow the state's new debt, and flight to safety.
- **Holdings across borders.** Each country holds shares and bonds of others (`equity_holdings_abroad`, `public_debt_held_abroad`). A country that needs money for welfare or people who sell sell abroad too: a flow out of the other market.
- **Tourists between countries.** Like trade: outbound spending of each origin by destination (`tourism_spending_to`). Fewer tourists from the US means less in Thailand.

**What the world run must do in the same month that it can't now.** Today one channel, with a one-month lag. It needs four more, each a matrix origin × destination like `linkTrade`: tourists, sales of holdings abroad, money sent home by workers abroad, and one world price: a common part of share prices and the flight to the reserve money. `Abroad` becomes a record of channels; each country's step returns its outward flows. The lag of one month stays, so the order of countries still doesn't matter. A country run alone gets an empty `Abroad`, as now.

## 5. The way there

Steps that only move code must give **exactly the same numbers, to the last bit**. A country that gets a file of its own changes its numbers on purpose; everyone else must stay the same.

**Proof by golden results** (`src/engine/golden.test.ts`, landed with step 0). It runs both scenarios for 180 countries, the six answers in six countries, the world, runs in the world, the world hit from the US alone, the range of three countries, a difference, a contrast, the three crises and four (i)s: 411 results, every number hashed as raw 64-bit floats. `GOLDEN=save` on the commit before, `GOLDEN=check` on the commit after, on the same computer with the same data, because floats may differ between computers. It is not part of `npm test`. A second test proves that a fact no run reads changes no hash. A step that changes numbers on purpose is checked by the list of what differs: for SGP.ts it must be SGP, the world and runs in the world, nothing else.

| Step | What | Numbers |
| --- | --- | --- |
| 0 | Golden test | same (landed) |
| 1 | Types `Work`, `Wanted`, `Month`, and `model/month.ts` in today's order | same |
| — | The sketch above is agreed | |
| 2 | `Block`, `Implementation`, definitions, `fromFacts` = `standard` everywhere | same |
| 3 | `society`, `state`, `demand` as blocks | same |
| 4 | `housing` out of `finance` (`mortgage_market` = today) | same |
| 5 | `industries`: each sector through the industry interface, `standard` | same |
| 6 | `answers` and `support` behind a labour API | same |
| 7 | `labour` runs cohorts: 8 cohorts = the 8 groups | same |
| 8 | Causes, facts, effects declared by each part (`model/series/`, landed), then by each implementation | same |
| 9 | `Abroad` as channels, trade first | same |
| 10+ | New, one per landing: SGP.ts, GHA.ts, mining mix, more cohorts, tourism, markets and wealth, holdings abroad | new |

If step 7 gets ugly, it stops at a smaller cut and says so.

**Speed, measured** there in Node, 14 years, all groups shocked: a country 25 ms at the median (38 ms at most), the world 6.5 to 7.2 s; MODEL.md has 8 ms and 1.7 to 1.8 s in Chromium on the Mac. Of a run, labour takes 73%: `leaveOrWait` 47%, `findWork` 15%, the rest of labour 11%. Society 5%, books 3%, output 3%, finance 2%. **Cohorts** cost in proportion for most of labour, and `findWork` compares every cohort with every other. With 16 cohorts a country takes about 1.7 times today, with 24 about 2.5 times, or 3.4 times if the matching stays square. **Limits**: the moves cost at most 5% for a country and for the world, in Node and in Chromium. With 16 to 24 cohorts and the new blocks, at most 2 times today. That needs `leaveOrWait` made faster first (it walks 61 bins of months out for each group), and matching done by group, then within the group. The range runs a country about 400 times, so per-country cost counts most.

**What is weak.** The golden test pins today's faults as well; it proves sameness, not truth. Labour is one web of state and the hardest cut. Markets bring prices, and with them a loop (forced selling, lower prices, less wealth, less spending) that needs damping and an honest band. Country files can make the (i) longer than anyone reads: it shows choices, not the code.
