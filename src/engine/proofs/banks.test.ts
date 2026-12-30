/**
 * Bank rescues: what the state pays never falls, is nothing while bad loans never rose, and moves nothing but the state's
 * books. Equations: docs/model/equations.md, section "Debts and society".
 */
import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { describe, expect, it } from 'vitest';
import { METRICS, type Run } from '../../contract';
import { simulate } from '../model/run';
import { TAXONOMY } from '../taxonomy';
import { openProofs, told } from './cases';

const ROOT = join(import.meta.dirname, '../../..');
const { library, drawCases, runOf } = openProofs(path =>
  Promise.resolve(JSON.parse(readFileSync(join(ROOT, 'public/data', path), 'utf8')) as unknown),
);

/** The highest share of bad loans up to each month. */
const highestOf = (run: Run): number[] => {
  let highest = -Infinity;
  return Array.from(run.metrics.badLoans.values, value => (highest = Math.max(highest, value)));
};

describe('bank rescues', () => {
  // Theory: what was paid to rescue banks isn't paid back when loans recover, and it follows the highest share of bad loans
  // so far: R_m = K(max_(k<=m) B_k) - K(B_0). So R never falls, stays where it is while that highest share stays, and is 0 while
  // bad loans never rose above the start (R1, R2).
  it('R1, R2 never falls, and follows the highest share of bad loans so far', async () => {
    let rescued = 0;
    for (const one of await drawCases(40, 2201)) {
      const run = await runOf(one.scenario);
      const paid = run.metrics.bankRescue.values;
      const highest = highestOf(run);
      const start = run.metrics.badLoans.values[0]!;
      const r = Array.from(paid).findIndex((value, m) => {
        const before = m === 0 ? 0 : paid[m - 1]!;
        const same = m > 0 && highest[m] === highest[m - 1];
        return !(
          value >= before &&
          (!same || value === before) &&
          (highest[m]! > start || value === 0)
        );
      });
      expect(
        r,
        told(
          one,
          `month ${r}: paid ${paid[r]} after ${paid[r - 1]}, bad loans ${highest[r]} at most, ${start} at the start`,
        ),
      ).toBe(-1);
      if (paid[run.months]! > 0) {
        rescued++;
      }
    }
    expect(rescued, 'some cases rescue banks').toBeGreaterThan(0);
  });

  // Theory: a rescue is a financial deal: the state takes over loans and borrows for it. It moves its debt, the interest on it
  // and so the balance, and nothing that people or companies do. So without its cost, only those series change (R3). Who holds the
  // debt here gets that interest and spends a part of it (H17b), so all lenders live abroad in these cases.
  it('R3 moves only the books of the state', async () => {
    const effects = await library.effects();
    const free = effects.map(effect =>
      effect.id === 'bank_rescue_cost_per_bad_loans' ? { ...effect, default: 0 } : effect,
    );
    const books = new Set([
      'bankRescue',
      'debtOwed',
      'publicDebt',
      'interestCost',
      'interestAbroad',
      'budgetBalance',
    ]);
    let tried = 0;
    for (const one of await drawCases(40, 2201)) {
      const known = await library.country(one.scenario.where);
      const country = {
        ...known,
        facts: Object.fromEntries(
          Object.entries(known.facts).filter(([key]) => !key.startsWith('public_debt_held_by')),
        ),
      };
      const run = simulate(country, one.scenario, effects, TAXONOMY);
      if (!(run.metrics.bankRescue.values[run.months]! > 0)) {
        continue;
      }
      tried++;
      // In the real country too, up to the first month of a rescue: interest is paid on the debt of the month before.
      const real = simulate(known, one.scenario, effects, TAXONOMY);
      const realFree = simulate(known, one.scenario, free, TAXONOMY);
      const first = real.metrics.bankRescue.values.findIndex(value => value > 0);
      const early = METRICS.filter(
        ({ id }) =>
          !books.has(id) &&
          real.metrics[id].values
            .slice(0, first + 1)
            .some((value, m) => value !== realFree.metrics[id].values[m]),
      ).map(({ id }) => id);
      expect(early, told(one, `moved in the first month of the rescue`)).toEqual([]);
      const without = simulate(country, one.scenario, free, TAXONOMY);
      const moved = METRICS.filter(({ id }) =>
        run.metrics[id].values.some((value, m) => value !== without.metrics[id].values[m]),
      ).map(({ id }) => id);
      expect(
        moved.filter(id => !books.has(id)),
        told(one, `moved ${moved.join(', ')}`),
      ).toEqual([]);
      expect(without.people, told(one, 'people')).toEqual(run.people);
    }
    expect(tried, 'cases with a rescue').toBeGreaterThan(0);
  });
});
