import { describe, expect, it } from 'vitest';
import { emptyScenario, METRIC_IDS, type MetricId } from '../../contract';
import { exampleCountry, EXAMPLE_EFFECTS, exampleRun } from '../example';
import { Book } from './book';
import { readEffects } from './effects';
import { beginWorry } from './worry';

const GROUPS = 8;
const PAY = 50_000;
const WORKERS = 100;
const TAX = 0.2;
/** Points of their pay that people in work save more in a year in which unemployment rises by a point. */
const SAVING = EXAMPLE_EFFECTS.find(({ id }) => id === 'precautionary_saving')!.default;
const NOTHING = Object.fromEntries(METRIC_IDS.map(id => [id, 0])) as Record<MetricId, number>;

/** Worry over a given path of unemployment, with the effects of data/effects. */
function worryOver(unemployment: readonly number[], effects = EXAMPLE_EFFECTS) {
  const months = unemployment.length - 1;
  const book = new Book(NOTHING, months);
  const worry = beginWorry(readEffects(effects, exampleCountry('USA')), {
    groupPay: Array.from({ length: GROUPS }, () => new Float64Array(months + 1).fill(PAY)),
    payPart: 1,
    taxOnPay: TAX,
    statePay: 0,
    unemployment0: unemployment[0]!,
    months,
  });
  const nobody = new Float64Array(GROUPS);
  /** As many at work in every group, and as many looking as this share of unemployment asks for. */
  const people = (share: number) => ({
    atWork: new Float64Array(GROUPS).fill(WORKERS),
    hiredByState: nobody,
    stillLooking: nobody,
    before: { benefits: (WORKERS * GROUPS * share) / (1 - share), support: 0, noIncome: 0 },
  });
  const byMonth = unemployment.map((share, month) => {
    if (month > 0) {
      worry.step(month, people(share), book);
    }
    return {
      worry: book.series.worry.values[month]!,
      /** Part of their pay after tax that people in work put aside. */
      saved: worry.saved[0]! / (WORKERS * PAY * (1 - TAX)),
      lessDone: worry.lessDone(),
    };
  });
  return { byMonth, causes: book.series.worry.causes };
}

/** From one rate to another in a year, then as long again as it stays there. */
const rise = (from: number, to: number) =>
  Array.from({ length: 25 }, (_, m) => from + ((to - from) * Math.min(12, m)) / 12);

describe('worry about jobs', () => {
  it('follows the example of docs/model/spending.md: 10 points more in a year', () => {
    const { byMonth } = worryOver(rise(0.05, 0.15));
    expect(byMonth[12]!.worry).toBeCloseTo(0.837, 3);
    expect(byMonth[12]!.saved).toBeCloseTo(SAVING * 0.1, 6);
    // A year after the rise stops people are used to it, and save hardly more than at the start.
    expect(byMonth[24]!.worry).toBeCloseTo(0.07, 3);
    expect(byMonth[24]!.saved).toBeCloseTo((SAVING * 0.07) / 8.37, 6);
  });

  it('is nothing while unemployment stands still or falls', () => {
    for (const path of [rise(0.05, 0.05), rise(0.1, 0.05)]) {
      for (const { worry, saved, lessDone } of worryOver(path).byMonth) {
        expect([worry, saved, lessDone]).toEqual([0, 0, 0]);
      }
    }
  });

  it('never passes 100%, costs at most 1% of the work, and its causes still add up', () => {
    const { byMonth, causes } = worryOver(rise(0.05, 0.4));
    expect(byMonth[12]!.worry).toBe(1);
    expect(byMonth[12]!.saved).toBeCloseTo(SAVING / 8.37, 12);
    expect(byMonth[12]!.lessDone).toBe(0.01);
    expect(causes.reduce((sum, { values }) => sum + values[12]!, 0)).toBeCloseTo(1, 12);
  });

  it('saves at most the ceiling', () => {
    const strong = EXAMPLE_EFFECTS.map(one =>
      one.id === 'precautionary_saving' ? { ...one, default: 1.2 } : one,
    );
    expect(worryOver(rise(0.05, 0.4), strong).byMonth[12]!.saved).toBeCloseTo(0.05, 12);
  });

  it('lowers what people with work spend, and changes nothing without a shock', () => {
    const country = exampleCountry('USA');
    const quiet = emptyScenario('USA', 2027, 2032);
    const still = exampleRun(country, quiet).metrics;
    expect(still.worry.values.every(value => value === 0)).toBe(true);
    expect(still.consumption.values.every(value => value === still.consumption.baseline)).toBe(
      true,
    );
    const lost = [0.05, 0, 0, 0, 0, 0];
    const office = { ...quiet.groups.office, lost };
    const run = exampleRun(country, { ...quiet, groups: { ...quiet.groups, office } });
    const saved = run.metrics.consumption.causes.find(({ id }) => id === 'worry')!.values;
    expect(run.metrics.worry.values[12]).toBeGreaterThan(0);
    expect(saved[12]).toBeLessThan(0);
  });
});
