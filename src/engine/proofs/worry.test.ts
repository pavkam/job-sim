/**
 * Worry about jobs: none without a shock, between 0 and 1, it takes at most worry_output of what can be made, those in work only
 * save out of it, at most the ceiling of their pay, and a faster loss worries more. Equations: docs/model/equations.md, "Worry".
 */
import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { describe, expect, it } from 'vitest';
import { emptyScenario, GROUP_IDS, type Run, type Scenario } from '../../contract';
import { byGroup, openProofs, told, type Case } from './cases';

const ROOT = join(import.meta.dirname, '../../..');
const { library, drawCases, runOf } = openProofs(path =>
  Promise.resolve(JSON.parse(readFileSync(join(ROOT, 'public/data', path), 'utf8')) as unknown),
);
const strength = async (id: string) =>
  (await library.effects()).find(effect => effect.id === id)!.default;
const causeOf = (run: Run, metric: 'consumption' | 'capacity', id: string) =>
  run.metrics[metric].causes.find(cause => cause.id === id)?.values;

/** Every group loses its share in each year given, from 2027, in a run of 6 years. */
const losing = (where: string, shares: readonly number[]): Scenario => {
  const quiet = emptyScenario(where, 2027, 2032);
  return {
    ...quiet,
    groups: byGroup(() => ({
      lost: quiet.groups.farming.lost.map((_, k) => shares[k] ?? 0),
      created: quiet.groups.farming.created.map(() => 0),
      pay: quiet.groups.farming.pay.map(() => 1),
    })),
  };
};

/** The case without an answer of the state, so that nobody is paid by it. */
const withoutPolicy = (one: Case): Scenario => ({ ...one.scenario, policy: undefined });

describe('worry about jobs', () => {
  // Theory: worry and the saving it brings are counted from the start, so without a shock they are exactly 0 (K1).
  it('K1 is none without a shock', async () => {
    for (const where of ['USA', 'DEU', 'IND', 'NGA']) {
      const run = await runOf(emptyScenario(where, 2027, 2032));
      expect(
        run.metrics.worry.values.every(value => value === 0),
        where,
      ).toBe(true);
      expect(
        causeOf(run, 'consumption', 'worry')?.every(value => value === 0),
        where,
      ).toBe(true);
      expect(
        causeOf(run, 'capacity', 'worry')?.every(value => value === 0),
        where,
      ).toBe(true);
    }
  });

  // Theory: worry is an index from 0 to 1. Those in work get at most worry_output less done at the highest worry, in
  // proportion below it, so capacity loses at most omega w_m of what people could make without worry, new jobs included (K2). They save, never spend, out of worry, and at most the
  // ceiling s_bar of the pay of those in work, which is at most what all of the start's workforce earn at the pay of the month:
  // 0 <= -C_worry <= s_bar Y_L0 max_g(W_g,m / W_g,0) (K3).
  it('K2, K3 stays within its bounds, every month', async () => {
    const [omega, ceiling] = await Promise.all([
      strength('worry_output'),
      strength('precautionary_saving_ceiling').then(points => points / 100),
    ]);
    let worried = 0;
    for (const one of await drawCases(24, 2101)) {
      const run = await runOf(withoutPolicy(one));
      const worry = run.metrics.worry.values;
      const undone = causeOf(run, 'capacity', 'worry')!;
      const saving = causeOf(run, 'consumption', 'worry')!;
      const gdp0 = run.metrics.gdp.baseline;
      const income0 = run.metrics.labourIncome.baseline;
      // What people could make before worry: the capacity of the month without its worry part.
      const capacity = run.metrics.capacity.values;
      const k2 = worry.findIndex((w, m) => {
        const before = capacity[m]! - undone[m]!;
        return !(
          w >= 0 &&
          w <= 1 &&
          undone[m]! <= 1e-9 * gdp0 &&
          -undone[m]! <= omega * w * before * (1 + 1e-9) + 1e-6
        );
      });
      expect(
        k2,
        told(one, `month ${k2}: worry ${worry[k2]}, capacity lost to it ${undone[k2]}`),
      ).toBe(-1);
      const k3 = saving.findIndex((c, m) => {
        const most = Math.max(
          ...GROUP_IDS.map(id => run.groups[id].pay[m]! / run.groups[id].pay[0]!),
        );
        return !(c <= 1e-9 * income0 && -c <= ceiling * income0 * most * (1 + 1e-9) + 1e-6);
      });
      expect(
        k3,
        told(
          one,
          `month ${k3}: saving out of worry ${saving[k3]}, labour income at the start ${income0}`,
        ),
      ).toBe(-1);
      if (worry.some(w => w > 0.05)) {
        worried++;
      }
    }
    expect(worried, 'some cases worry').toBeGreaterThan(5);
  }, 60_000);

  // Theory: worry follows the speed of the rise of unemployment more than its level, so the same loss in one year worries
  // more at its worst than spread over three (K4).
  it('K4 a faster loss of the same jobs worries more', async () => {
    for (const where of ['USA', 'DEU', 'BRA', 'JPN']) {
      const [fast, slow] = await Promise.all([
        runOf(losing(where, [0.06])),
        runOf(losing(where, [0.02, 0.02, 0.02])),
      ]);
      const peak = (run: Run) => Math.max(...run.metrics.worry.values);
      expect(peak(fast), `${where}: ${peak(fast)} against ${peak(slow)}`).toBeGreaterThan(
        peak(slow),
      );
    }
  }, 60_000);
});
