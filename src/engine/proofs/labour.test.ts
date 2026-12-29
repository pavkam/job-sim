/**
 * The labour block: direction and bounds of jobs, pay and benefits.
 * Equations and their marks: docs/model/equations.md, section "Work and pay".
 */
import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { describe, expect, it } from 'vitest';
import { effectiveShares, GROUP_IDS, type Run, type Scenario } from '../../contract';
import { byGroup, openProofs, told, type Case } from './cases';

const ROOT = join(import.meta.dirname, '../../..');
const { drawCases, runOf } = openProofs(path =>
  Promise.resolve(JSON.parse(readFileSync(join(ROOT, 'public/data', path), 'utf8')) as unknown),
);

const SLACK = 1e-9;

/** The case with only its losses, or only its new jobs, without an answer of the state. */
function only(one: Case, which: 'lost' | 'created', kept = one.scenario.outputKept): Scenario {
  return {
    ...one.scenario,
    policy: undefined,
    outputKept: kept,
    groups: byGroup(id => {
      const shock = one.scenario.groups[id];
      return which === 'lost'
        ? { ...shock, created: shock.created.map(() => 0) }
        : { ...shock, lost: shock.lost.map(() => 0), pay: shock.pay.map(() => 1) };
    }),
  };
}

const firstMonth = (run: Run, holds: (m: number) => boolean): number => {
  for (let m = 0; m <= run.months; m++) {
    if (!holds(m)) {
      return m;
    }
  }
  return -1;
};

describe('pay', () => {
  // Theory: by the wage curve, pay in a group follows the unemployment of those who look for its jobs, to a negative power.
  // A loss of jobs only adds people who look and takes jobs away, so no group's pay rises above its start (W1).
  it('W1 a loss of jobs alone never raises the pay of any group', async () => {
    for (const one of await drawCases(30, 1101)) {
      const run = await runOf(only(one, 'lost', Math.min(1, one.scenario.outputKept)));
      for (const id of GROUP_IDS) {
        const { pay } = run.groups[id];
        const m = firstMonth(run, k => pay[k]! <= pay[0]! * (1 + SLACK));
        expect(m, told(one, `pay of ${id} ${pay[m]} in month ${m}, start ${pay[0]}`)).toBe(-1);
      }
    }
  }, 60_000);
});

describe('jobs', () => {
  // Theory: a drawn new job is filled at most once, so no more new jobs are filled than were drawn (W2).
  it('W2 no more new jobs are filled than were drawn', async () => {
    for (const one of await drawCases(30, 1201)) {
      const run = await runOf(one.scenario);
      const shares = GROUP_IDS.map(id => effectiveShares(one.scenario, id, 'created'));
      const m = firstMonth(run, k => {
        const drawn = GROUP_IDS.reduce((sum, _, g) => {
          const years = shares[g]!;
          const whole = Math.floor(k / 12);
          const part =
            years.slice(0, whole).reduce((a, b) => a + b, 0) +
            ((years[whole] ?? 0) * (k % 12)) / 12;
          return sum + run.people[g]![0]! * part;
        }, 0);
        return run.metrics.jobsCreated.values[k]! <= drawn + GROUP_IDS.length * (k + 1);
      });
      expect(m, told(one, `month ${m}: ${run.metrics.jobsCreated.values[m]} new jobs filled`)).toBe(
        -1,
      );
    }
  }, 60_000);

  // Theory: new jobs without any loss only take people who look for work, so fewer look and more work than at the start (W3).
  it('W3 new jobs alone never raise unemployment or lower employment', async () => {
    for (const one of await drawCases(30, 1301)) {
      const run = await runOf(only(one, 'created'));
      const { employed, unemploymentRate } = run.metrics;
      const m = firstMonth(
        run,
        k =>
          employed.values[k]! >= employed.baseline - GROUP_IDS.length &&
          unemploymentRate.values[k]! <= unemploymentRate.baseline + SLACK,
      );
      expect(
        m,
        told(
          one,
          `month ${m}: employed ${employed.values[m]} (start ${employed.baseline}), unemployment ${unemploymentRate.values[m]}`,
        ),
      ).toBe(-1);
    }
  }, 60_000);
});

describe('benefits', () => {
  // Theory: higher benefits pay more to the same people, and each point of pay replaced softens their drop in spending
  // (consumption_drop_per_replacement > 0). So with more generous benefits the state pays no less and households spend no
  // less, in every month (W4). Nothing in the model makes people look less for work when benefits are higher.
  it('W4 more generous benefits cost the state no less and lower no spending', async () => {
    for (const one of await drawCases(24, 1401)) {
      const base = only(one, 'lost');
      const [less, more] = await Promise.all([
        runOf({ ...base, benefits: 0.5 }),
        runOf({ ...base, benefits: 1.5 }),
      ]);
      const m = firstMonth(
        less,
        k =>
          more.metrics.welfareCost.values[k]! >=
            less.metrics.welfareCost.values[k]! * (1 - SLACK) &&
          more.metrics.consumption.values[k]! >= less.metrics.consumption.values[k]! * (1 - SLACK),
      );
      expect(
        m,
        told(
          { ...one, scenario: base },
          `month ${m}: welfare ${less.metrics.welfareCost.values[m]} -> ${more.metrics.welfareCost.values[m]}, spending ${less.metrics.consumption.values[m]} -> ${more.metrics.consumption.values[m]}`,
        ),
      ).toBe(-1);
    }
  }, 60_000);
});
