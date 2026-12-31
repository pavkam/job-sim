/**
 * Whole runs in which companies hire where customers wait and places close and open as a whole, both at once. Each rule alone is proved in
 * hiring.test.ts and openDoors.test.ts, what they ask of each other there and in hiringHere.test.ts. Equations: docs/model/equations.md.
 */
import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { describe, expect, it } from 'vitest';
import { emptyScenario, type Run, type Scenario } from '../../contract';
import { scenarioFor } from '../../curves/useScenario';
import { readyIn } from '../../scenario/useBuilder';
import { hiringLacks } from '../model/hiringHere';
import type { NewRules } from '../model/simulation';
import { TAXONOMY } from '../taxonomy';
import { byGroup, NEW_RULES, openProofs } from './cases';
import { cannotBe } from './tableChecks';

const ROOT = join(import.meta.dirname, '../../..');
const { library, runOf } = openProofs(path =>
  Promise.resolve(JSON.parse(readFileSync(join(ROOT, 'public/data', path), 'utf8')) as unknown),
);
/** Large and small, rich and poor, with banks that hold their own rate and without. */
const TEN = ['USA', 'DEU', 'FRA', 'GBR', 'JPN', 'BRA', 'MEX', 'TUR', 'IND', 'IDN'] as const;
const YEARS = 20;

/** A part of the work of every group goes in each of three years, and of what those people made `kept` is still made. */
function losing(where: string, kept: number): Scenario {
  const quiet = emptyScenario(where, 2027, 2026 + YEARS);
  return {
    ...quiet,
    outputKept: kept,
    groups: byGroup(id => ({
      ...quiet.groups[id],
      lost: quiet.groups[id].lost.map((_, year) => (year < 3 ? 0.02 : 0)),
    })),
  };
}
const BOTH = NEW_RULES.flatMap(others =>
  ([undefined, 'take staff back'] as const).map((uncounted): NewRules => ({
    ...others,
    closing: 'whole places',
    hiring: 'where customers wait',
    uncounted,
  })),
);
/** Goods that people and companies ask for and nobody makes, a share of GDP at the start. */
const waiting = ({ metrics: { consumption, investment, gdp } }: Run, month: number): number =>
  -[consumption, investment].reduce(
    (sum, { causes }) => sum + causes.find(({ id }) => id === 'shortage')!.values[month]!,
    0,
  ) / gdp.baseline;

describe.each(BOTH)(
  'hiring and closing in one run, the rate $rate, banks: $uncounted',
  newRules => {
    // Identity.
    it('HC1 where nothing happens nothing moves', async () => {
      for (const where of ['USA', 'IND']) {
        const run = await runOf(emptyScenario(where, 2027, 2036), undefined, newRules);
        for (const { values, baseline } of [run.metrics.employed, run.metrics.gdp]) {
          for (const value of values) {
            expect(Math.abs(value / baseline - 1), where).toBeLessThan(1e-6);
          }
        }
      }
    });

    // Theory, as R12 in rate.test.ts, for a story that brings new jobs too: a low rate brings back the usual number of jobs and no more. The
    // two tenths of a point are the judgement made there. Before, the doors of places that people in new jobs fill took their staff twice,
    // the bank saw those places too empty, and Brazil and Turkey ended 1.7 and 1.5 points below their usual (OD16).
    it.each(['BRA', 'TUR', 'EGY', 'COL', 'IDN'])(
      'HC3 no more people have work in the end than usual, though the story brings new jobs: %s',
      async where => {
        const country = await library.country(where);
        const { draft } = readyIn(country, TAXONOMY).find(({ id }) => id === 'stops')!;
        const story = scenarioFor(where, { draft, outputKept: 1, benefits: 1 });
        const { unemploymentRate: out } = (await runOf(story, undefined, newRules)).metrics;
        expect(Math.min(...out.values) - out.baseline).toBeGreaterThan(-0.002);
      },
    );

    // Theory, as HI1: while customers wait and somebody is free, one more person pays, so in the end one of the two runs out. Hiring alone holds
    // it only where all output is kept, since nobody builds the places that went with the rest. With both rules it holds for half as well.
    // Beside it, whatever the rules: jobs by cause add up to those that moved, and nothing happens that can't be.
    it.each(TEN)(
      'HC2 in the end no customers wait while people are out of work, and all adds up: %s',
      async where => {
        expect(hiringLacks(await library.country(where))).toEqual([]);
        for (const kept of [0, 0.5, 1]) {
          const run = await runOf(losing(where, kept), undefined, newRules);
          const { employed, gdp, capacity, unemploymentRate: out } = run.metrics;
          const { jobsLostShock, jobsCreated } = run.metrics;
          for (let month = 0; month <= 12 * YEARS; month++) {
            const byCause = employed.causes.reduce((sum, { values }) => sum + values[month]!, 0);
            const moved = employed.values[month]! - employed.baseline;
            const said = `${kept} kept, month ${month}`;
            expect(Math.abs(byCause - moved) / employed.baseline, said).toBeLessThan(1e-9);
            if (kept > 0 && month > 12 * (YEARS - 5)) {
              const idle = (out.values[month]! - out.baseline) / (1 - out.baseline);
              expect(Math.min(waiting(run, month), idle), said).toBeLessThan(0.002);
            }
          }
          const yearly = ({ values, baseline }: typeof gdp, against: number): number[] =>
            Array.from(
              { length: YEARS },
              (_, year) => (values[12 * (year + 1)]! - baseline) / against,
            );
          const wrong = cannotBe(
            {
              gdp: yearly(gdp, gdp.baseline),
              unemploymentRate: yearly(out, 1),
              employed: yearly(employed, employed.baseline),
              unemployed0: out.baseline,
              added: 0,
              canMake: (capacity.values.at(-1)! - capacity.baseline) / gdp.baseline,
              lost: jobsLostShock.values.at(-1)! / employed.baseline,
              created: jobsCreated.values.at(-1)! / employed.baseline,
            },
            { boomExplained: where === 'DEU' || where === 'FRA' },
          );
          expect(wrong, `${kept} kept`).toEqual([]);
        }
      },
    );
  },
);
