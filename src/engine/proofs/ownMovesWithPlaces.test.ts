/**
 * People who leave their own work or begin it, in runs in which places close and open and companies hire where customers wait. Who gets which
 * customers: customersOfPlaces.test.ts. Each rule alone: ownLeavesInRun.test.ts and startingInRun.test.ts. MP1 to MP4 in docs/model/closing.md.
 */
import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { describe, expect, it } from 'vitest';
import { emptyScenario, factOf, METRICS, yearCount, type Run } from '../../contract';
import { lendingOf } from '../accounts';
import { sumOf } from '../model/numbers';
import { beginRun } from '../model/run';
import type { NewRules } from '../model/simulation';
import type { StartingEnd } from '../model/startingOwnOf';
import { TAXONOMY } from '../taxonomy';
import { aiStory, apart, LEAVES_ENDS, NEW_RULES, openProofs, PAY_ENDS } from './cases';

const ROOT = join(import.meta.dirname, '../../..');
const { runOf, library } = openProofs(path =>
  Promise.resolve(JSON.parse(readFileSync(join(ROOT, 'public/data', path), 'utf8')) as unknown),
);
const STARTING: StartingEnd = {
  ...{ differ: 0.4, finds: 1 / 24, stops: 0.0025 },
  ...{ could: 'as jobs are found', shared: 'everybody', spread: 1, noChoice: 'as surveyed' },
};
/** Both ends of the new rules with places and hiring, each as it is, with people who leave and with people who begin. */
const RULES = NEW_RULES.map((rules, k) => {
  const off: NewRules = {
    ...rules,
    payOfWork: PAY_ENDS[k]!,
    closing: 'whole places',
    hiring: 'where customers wait',
    uncounted: 'take staff back',
  };
  return {
    off,
    leave: { ...off, ownLeaves: LEAVES_ENDS[k]! } satisfies NewRules,
    begin: { ...off, starting: STARTING } satisfies NewRules,
  };
});
/** Only the United States have what a start costs. */
const CASES: readonly {
  readonly where: string;
  readonly off: NewRules;
  readonly on: NewRules;
  readonly seen: string;
}[] = RULES.flatMap(({ off, leave, begin }, k) => [
  ...['USA', 'BRA', 'IND'].map(where => ({ where, off, on: leave, seen: `${where}, leave ${k}` })),
  { where: 'USA', off, on: begin, seen: `USA, begin ${k}` },
]);
const placesOpen = (run: Run, month: number): number => {
  const kinds = Object.values(run.places!.open);
  return sumOf(kinds.map(open => open[month]!)) / kinds.length;
};
/** Everybody at work but those who began for want of a job. */
const inJobs = ({ metrics: { employed } }: Run, month: number): number =>
  employed.values[month]! - employed.causes.find(({ id }) => id === 'informal')!.values[month]!;

describe('who leaves own work or begins it, where places close and companies hire', () => {
  // Identity. With places and hiring a quiet run drifts in its last digits by itself, and who begins follows even that.
  it('MP1 without a shock nobody leaves, to the last bit, and nobody begins, but for rounding', async () => {
    for (const { where, off, on, seen } of CASES) {
      const quiet = emptyScenario(where, 2027, 2032);
      const [a, b] = [await runOf(quiet, undefined, on), await runOf(quiet, undefined, off)];
      if (!on.starting) {
        for (const { id } of METRICS) {
          expect(a.metrics[id].values, `${seen}, ${id}`).toEqual(b.metrics[id].values);
        }
        continue;
      }
      const { gdp, employed, informalIncome } = b.metrics;
      for (let m = 1; m <= a.months; m++) {
        const moved = [
          apart(a.metrics.gdp.values[m]!, gdp.values[m]!, gdp.baseline),
          apart(a.metrics.employed.values[m]!, employed.values[m]!, employed.baseline),
          apart(a.metrics.informalIncome.values[m]!, informalIncome.values[m]!, gdp.baseline),
        ];
        expect(Math.max(...moved), `${seen}, month ${m}`).toBeLessThan(1e-12);
      }
    }
  });

  // Accounting.
  it('MP2 every dollar has a payer and a receiver', async () => {
    for (const { where, on, seen } of CASES) {
      const country = await library.country(where);
      const bought = {
        state: factOf(country, 'government_consumption')!.value,
        exports: factOf(country, 'exports')!.value,
      };
      const run = await runOf(aiStory(where), undefined, on);
      for (let m = 1; m <= run.months; m++) {
        const { households, state, abroad, nobodyGets } = lendingOf(run, m, bought);
        const gone = sumOf(Object.values(nobodyGets));
        expect(
          apart(households + state + gone, abroad, run.metrics.gdp.baseline),
          `${seen}, month ${m}`,
        ).toBeLessThan(1e-9);
      }
    }
  });

  // Accounting: WG1 in a run. Whoever is told too late, twice or not at all makes customers or loses them.
  it('MP3 every month places, who works alone and newcomers sell together what is asked for', async () => {
    const effects = await library.effects();
    let cases = 0;
    for (const { where, on, seen } of CASES) {
      const story = aiStory(where);
      const run = beginRun(await library.country(where), story, effects, TAXONOMY, undefined, {
        newRules: on,
      });
      let [moved, counted] = [0, 0];
      for (let month = 1; month <= yearCount(story) * 12; month++) {
        run.step(month);
        TAXONOMY.sectors.forEach(({ id }, s) => {
          const { sales, left, sellHere, gaveUp, started, doors, hiring } = run.whoSells(s)!;
          if (!doors || !(sellHere > 0) || !(doors.here > 0) || !(doors.each > 0)) {
            return;
          }
          const asked = sales + started;
          const alone = (1 - sellHere) * (1 - gaveUp);
          const byThem = alone * Math.min(1, asked / (left - (1 - sellHere) * gaveUp));
          const byPlaces = sellHere * doors.here * doors.each;
          expect(byPlaces + byThem + started, `${seen}, ${id}, ${month}`).toBeCloseTo(asked, 10);
          expect(sellHere * hiring!, `${seen}, ${id}, ${month}`).toBeCloseTo(byPlaces, 10);
          moved = Math.max(moved, gaveUp, Math.abs(started));
          counted++;
        });
      }
      expect(counted, seen).toBeGreaterThan(1000);
      cases += moved > 1e-4 ? 1 : 0;
    }
    // Where pay is set anew every year hardly anybody leaves in such a story, so there is nothing to see there.
    expect(cases).toBeGreaterThanOrEqual(5);
  });

  // Theory: a dollar spent with a newcomer isn't spent in a place. In the first years, before what they earn has gone round.
  it('MP4 where newcomers share everybody’s customers, places close and have fewer people', async () => {
    // It takes a crowd to see it, so everybody without a job likes it as much as those who work alone.
    const starting = { ...STARTING, spread: 0 };
    for (const { off, begin } of RULES) {
      const [on, none] = [
        await runOf(aiStory('USA'), undefined, { ...begin, starting }),
        await runOf(aiStory('USA'), undefined, off),
      ];
      expect(placesOpen(on, 36)).toBeLessThan(placesOpen(none, 36) - 0.005);
      expect(inJobs(on, 24)).toBeLessThan(inJobs(none, 24));
    }
  });
});
