/**
 * Whole runs with the new rules on: who is hired where customers wait and people are out of work. The rule isn't in a run yet, so what
 * fails today is marked with its finding. Rule and equations: docs/model/equations.md, "Hiring where customers wait".
 */
import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { describe, expect, it } from 'vitest';
import { emptyScenario, type Run, type Scenario } from '../../contract';
import { byGroup, NEW_RULES, openProofs } from './cases';

const ROOT = join(import.meta.dirname, '../../..');
const { runOf } = openProofs(path =>
  Promise.resolve(JSON.parse(readFileSync(join(ROOT, 'public/data', path), 'utf8')) as unknown),
);
const WHERE = ['USA', 'DEU', 'BRA'] as const;

/** Machines take 2% of the work of every group in each of three years. They go on making a part `kept` of what those people made. */
function machines(where: string, kept: number): Scenario {
  const quiet = emptyScenario(where, 2027, 2046);
  return {
    ...quiet,
    outputKept: kept,
    groups: byGroup(id => ({
      ...quiet.groups[id],
      lost: quiet.groups[id].lost.map((_, year) => (year < 3 ? 0.02 : 0)),
    })),
  };
}
/** Goods that people and companies ask for and nobody makes, a share of GDP at the start. */
const waiting = ({ metrics: { consumption, investment, gdp } }: Run, month: number): number =>
  -[consumption, investment].reduce(
    (sum, { causes }) => sum + causes.find(({ id }) => id === 'shortage')!.values[month]!,
    0,
  ) / gdp.baseline;
/** People out of work beyond the usual, a share of all who had work at the start. */
const idle = ({ metrics: { unemploymentRate: rate } }: Run, month: number): number =>
  (rate.values[month]! - rate.baseline) / (1 - rate.baseline);
/** The last five years of a run. */
const atTheEnd = (run: Run): number[] => Array.from({ length: 60 }, (_, k) => run.months - 59 + k);

describe.each(NEW_RULES)('hiring where customers wait, the rate $rate', newRules => {
  // Theory: one more person brings a company what customers pay for the work, and costs it the pay and the hiring. While customers wait
  // and somebody is free, that pays. So in the end one of the two runs out. Who hires looks some months ahead, twenty years are enough.
  // A fifth of a percent is room for what still moves then. Finding F33: today 0.36 people come for each one who is asked for, and the
  // rest of the customers wait for good.
  it.fails(
    'HI1 where all output is kept, in the end no customers wait while people are out of work',
    async () => {
      for (const where of WHERE) {
        const run = await runOf(machines(where, 1), undefined, newRules);
        for (const month of atTheEnd(run)) {
          const both = Math.min(waiting(run, month), idle(run, month));
          expect(both, `${where}, month ${month}`).toBeLessThan(0.002);
        }
      }
    },
  );

  // The lead, 31 December 2026: what somebody draws is what the shock takes, not how many jobs are gone in the end.
  it('HI2 what is drawn as lost stays lost as it was drawn, whatever is hired since, and new jobs stand beside it', async () => {
    for (const where of WHERE) {
      for (const kept of [0, 0.5, 1]) {
        const {
          metrics: { employed, jobsLostShock },
        } = await runOf(machines(where, kept), undefined, newRules);
        const parts = new Map(employed.causes.map(({ id, values }) => [id, values]));
        for (let month = 1; month <= 240; month++) {
          const seen = `${where}, ${kept} kept, month ${month}`;
          const drawn = (0.02 * Math.min(month, 36)) / 12;
          expect(jobsLostShock.values[month]! / employed.baseline, seen).toBeCloseTo(drawn, 6);
          expect(-parts.get('shock')![month]! / employed.baseline, seen).toBeCloseTo(drawn, 6);
        }
      }
    }
  });
});
