/**
 * Whole runs with the new rules on: places to work that are lost and built again. The rule isn't in a run yet (task 1044), so what fails
 * today is marked. Rule and equations: docs/model/workplaces.md, docs/model/equations.md.
 */
import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { describe, expect, it } from 'vitest';
import { emptyScenario, yearCount, type Run, type Scenario } from '../../contract';
import { byGroup, NEW_RULES, openProofs } from './cases';

const ROOT = join(import.meta.dirname, '../../..');
const { runOf } = openProofs(path =>
  Promise.resolve(JSON.parse(readFileSync(join(ROOT, 'public/data', path), 'utf8')) as unknown),
);
/** Its own bank, a union, a peg, and two poorer countries. */
const WHERE = ['USA', 'DEU', 'DNK', 'BRA', 'IND'] as const;

/** 5% of all places to work are gone in each of two years, and what was made there with them, as after a flood. Then nothing more. */
function placesLost(where: string): Scenario {
  const quiet = emptyScenario(where, 2027, 2046);
  const lost = Array.from({ length: yearCount(quiet) }, (_, k) => (k < 2 ? 0.05 : 0));
  return { ...quiet, outputKept: 0, groups: byGroup(id => ({ ...quiet.groups[id], lost })) };
}
const change = (run: Run, id: 'employed' | 'gdp', month: number): number =>
  run.metrics[id].values[month]! / run.metrics[id].baseline - 1;

describe.each(NEW_RULES)('places to work that are lost, the rate $rate', newRules => {
  // In dollars, not in jobs: most people in India work alone, so no employer can let them go.
  it('is there to be looked at: more than one dollar in twenty isn’t made after two years', async () => {
    for (const where of WHERE) {
      const run = await runOf(placesLost(where), undefined, newRules);
      expect(change(run, 'gdp', 24), where).toBeLessThan(-0.05);
    }
  });

  // Theory: people are free, buyers ask for goods that nobody can make, and what a place earned before it earns again. So it pays to
  // build, and the country goes back to what it was. Of a gap, a twentieth is left after three building times of about three years
  // (PL7). Eighteen years leave room for debts and for people who gave up. So at least three quarters have to be back. Finding F26: today
  // GDP stays 9 to 10% lower for good in all five.
  it.fails(
    'H22 where places are lost and nothing else moves, people come back to work',
    async () => {
      for (const where of WHERE) {
        const run = await runOf(placesLost(where), undefined, newRules);
        for (const id of ['employed', 'gdp'] as const) {
          const months = Array.from({ length: run.months }, (_, k) => change(run, id, k + 1));
          const [worst, end] = [Math.min(...months), months.at(-1)!];
          expect(end, `${where}, ${id}: ${worst} at the worst`).toBeGreaterThan(worst / 4);
        }
      }
    },
  );
});
