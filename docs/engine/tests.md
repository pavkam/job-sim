# Determinism and tests

## Same input, same run

A run depends only on the country's data, the effects, the scenario and its seed. The engine has one source of chance, a seeded generator (mulberry32), started from a hash (FNV-1a) of a text:

- The months of unrest shown on screen are drawn from the country and the seed of the scenario.
- The strengths in the 200 runs of a band are drawn from the country and the effect. Effects that are likely wrong together, the groups in `model/effects/ties.ts`, also share a draw of their group, so they are high or low together; each keeps its own range. Nothing else goes in, so the band doesn't flicker when you change a curve.

Nothing reads the clock or `Math.random`. A scenario with the same seed gives exactly the same run.

**Floats.** The same code can give slightly different numbers on another computer, with another JavaScript engine or another `Math.exp`. So the strongest proof, the golden results, compares before and after on one computer.

## What the tests check

| Test | What it proves |
| --- | --- |
| Model | People are conserved in every month and place. Without a shock nothing moves. Fewer jobs never make debt, homes, inequality or unrest better. Pay, profits and what is stolen add up to GDP, less subsidies. Causes add up to the change. Taxes, support and the balance add up. Output kept at 100% leaves what can be produced unchanged while demand falls. A loss of 10% is more than ten times as bad as 1%. Same input, same run. Every effect that moves a run is named by a cause and in the pages of the model. |
| Start | Nobody of a group is put into a kind of business where the survey found none of them. Farmers earn no more than farming makes. |
| Policies | Each answer changes nothing as long as nobody loses a job, costs no more than its budget, loses nobody, and brings no more than its studies say. |
| More work | New jobs alone harm nobody, and the claims of the pages about pay and crime with new jobs hold. |
| Occupations | Sharing a group among its occupations keeps the group's total, never sends single people back and forth, and gives occupations a pay that averages to the group's. |
| Range | The main line is inside its band in every month. The draws stay between the ends, are spread evenly and are the same each time. A driver shows exactly where the model goes with only that effect at its end. |
| Trade | As many dollars of sales are lost as of purchases. Nothing moves when no country loses jobs. The order of countries doesn't matter. A country runs alone as it ran in the world. |
| Exports | No kind of business loses more than all its sales when nothing goes abroad. The rest of the exports falls on shops, no export is lost, and the run names where the sources disagree (`exportsOversold`). |
| Ties | An effect in no group draws as without ties. Each tied effect keeps its own spread. Members move together as their loadings say. The same country gives the same draws. |
| Compare | A crisis that the model made up is found back from its jobs alone. |
| Beyond | The run lists every figure it takes further than any of the real crises recorded (jobs, unemployment, GDP, household spending, state debt), from which month on, with the limit and where it was measured, also where people fall back on informal work. State debt counts by how fast it rose. The run also names each effect it uses further out than its study saw. |
| Golden | Results of many countries, scenarios and answers, every number hashed as raw 64-bit floats, are the same to the last bit before and after a change that only moves code. Run by hand: `GOLDEN=save` on the commit before, `GOLDEN=check` on the commit after. |
| Documentation | Every link in these pages reaches a file that still has the function it names. |

## Repeating a check

Run these from the root of a checkout with the dependencies installed. After an input changes, run `npm run data` before invoking Vitest or the example script directly. The generated inputs belong to that checkout.

| Question | Command | What to look for |
| --- | --- | --- |
| Can a click reproduce this month? | `npx vitest run --project logic src/engine/proofs/recording.test.ts` | Actual operands, starting records, two versions of a story and a country in a world. Each click keeps its own month. |
| Does incomplete tax data choose the right rule? | `npx vitest run --project logic src/engine/model/payTax.test.ts src/engine/proofs/missingFacts.test.ts` | Values around thresholds and consistent sources, limits and effects after removing a schedule. |
| Do partial results reach the same final month? | `npx vitest run --project logic src/engine/parts.test.ts` | The first part of the world remains the same once the rest arrives. |
| Can a visitor use the monthly figures? | `npm run e2e -- tests/e2e/firstLook.spec.ts tests/e2e/routes.spec.ts` | Playwright opens the built app. The Watch route covers each place in one of six groups per browser. The work-split layout uses injected example arrays while the corresponding engine options are off. |
| Are the worked examples current? | `node scripts/docs/examples.mjs --check` | A stale example fails the check. Run the same command without `--check` to rewrite the marked blocks and review the surrounding claims. |

For a historical comparison, `npm run bench` writes [the current results](../model/bench/latest.md) and appends to the history. `BENCH_DRAWS=1 npm run bench:score` also computes the [crisis ranges](../model/bench/crises.md). These are checks against observations. A large miss stays visible. Passing an accounting test does not imply a close historical fit.

## In the code

- Chance: [`random`](../../src/engine/random.ts) and [`hash`](../../src/engine/random.ts).
- Proofs of the rules, one file for each block: [`src/engine/proofs`](../../src/engine/proofs).
- The model's tests: [`run.test.ts`](../../src/engine/model/run.test.ts), [`policies.test.ts`](../../src/engine/model/policies.test.ts), [`more-work.test.ts`](../../src/engine/model/more-work.test.ts).
- Golden results: [`hashOf`](../../src/engine/golden.test.ts).
- The documentation: [`links.test.ts`](../../scripts/docs/links.test.ts).
