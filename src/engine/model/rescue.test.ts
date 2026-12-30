import { describe, expect, it } from 'vitest';
import { emptyScenario, GROUP_IDS, METRIC_IDS, type MetricId } from '../../contract';
import { exampleCountry, EXAMPLE_EFFECTS, exampleRun } from '../example';
import { TAXONOMY } from '../taxonomy';
import { Book } from './book';
import { readEffects } from './effects';
import { beginRescue } from './rescue';
import { simulate } from './run';

const NOTHING = Object.fromEntries(METRIC_IDS.map(id => [id, 0])) as Record<MetricId, number>;
const effect = (id: string) =>
  EXAMPLE_EFFECTS.find(one => one.id === id && one.appliesTo === 'HIC')!.default;
const LINE = effect('bank_rescue_threshold');
const COST = effect('bank_rescue_cost_per_bad_loans');

/** What the state has paid after each month, for bad loans that take this path. */
function paidOver(badLoans: readonly number[]): number[] {
  const book = new Book({ ...NOTHING, badLoans: badLoans[0]! }, badLoans.length - 1);
  const rescue = beginRescue(readEffects(EXAMPLE_EFFECTS, exampleCountry('USA')), badLoans[0]!);
  badLoans.slice(1).forEach((share, k) => {
    book.series.badLoans.values[k + 1] = share;
    rescue.step(k + 1, book);
  });
  return Array.from(book.series.bankRescue.values);
}

describe('bank rescues', () => {
  it('cost nothing up to half the line, half of it at the line and all of it at one and a half times the line', () => {
    const paid = paidOver([0.01, LINE / 2, LINE, 1.5 * LINE, 2 * LINE]);
    [0, 0, LINE / 2, 1.5 * LINE, 2 * LINE].forEach((share, k) =>
      expect(paid[k]).toBeCloseTo(COST * share, 12),
    );
  });

  it('follow the highest share, without a jump, and are never paid back', () => {
    const [low, high] = [0.999, 1.001].map(part => paidOver([0.01, LINE * part])[1]!);
    expect(high! - low!).toBeLessThan(0.001);
    const paid = paidOver([0.01, LINE, 0.05, LINE]);
    expect(paid.slice(2)).toEqual([paid[1], paid[1]]);
  });

  it('count only what comes on top where many loans were bad before', () => {
    const start = 1.6 * LINE;
    const paid = paidOver([start, start, start - 0.01, start + 0.02]);
    expect(paid.slice(0, 3)).toEqual([0, 0, 0]);
    expect(paid[3]).toBeCloseTo(COST * 0.02, 12);
  });

  it('go into the debt of the state and not into its yearly balance, and loosen no lending', () => {
    const country = exampleCountry('USA');
    const quiet = emptyScenario('USA', 2027, 2036);
    const lost = [0.12, 0.12, 0.12, 0.12, 0.12, 0, 0, 0, 0, 0];
    const shocks = GROUP_IDS.map(id => [id, { ...quiet.groups[id], lost }] as const);
    const scenario = { ...quiet, groups: { ...quiet.groups, ...Object.fromEntries(shocks) } };
    const free = EXAMPLE_EFFECTS.map(one =>
      one.id === 'bank_rescue_cost_per_bad_loans' ? { ...one, default: 0 } : one,
    );
    const [run, without] = [EXAMPLE_EFFECTS, free].map(
      effects => simulate(country, scenario, effects, TAXONOMY).metrics,
    );
    const first = run!.bankRescue.values.findIndex(paid => paid > 0);
    expect(first).toBeGreaterThan(0);
    expect(run!.budgetBalance.values[first]).toBe(without!.budgetBalance.values[first]);
    const gdp0 = run!.gdp.baseline;
    const more = run!.debtOwed.values[first]! - without!.debtOwed.values[first]!;
    expect(more / gdp0).toBeCloseTo(run!.bankRescue.values[first]!, 12);
    expect(run!.investment.values[first]).toBe(without!.investment.values[first]);
    // The debt says exactly what was paid for banks, whatever interest does to the rest of it.
    const part = run!.debtOwed.causes.find(({ id }) => id === 'rescue')!.values;
    part.forEach((value, month) =>
      expect(value / gdp0).toBeCloseTo(run!.bankRescue.values[month]!, 12),
    );
    // From then on the state pays interest on it.
    expect(run!.interestCost.values[first + 1]).toBeGreaterThan(
      without!.interestCost.values[first + 1]!,
    );
    expect(exampleRun(country, quiet).metrics.bankRescue.values.every(paid => paid === 0)).toBe(
      true,
    );
  });
});
