/**
 * Debts and society: what follows a loss of jobs moves with it and never against it, and nobody who died comes back.
 * Equations and their marks: docs/model/equations.md, section "Debts and society".
 */
import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { beforeAll, describe, expect, it } from 'vitest';
import { NODE_IDS, type MetricId, type PlaceId, type Run, type Scenario } from '../../contract';
import { resentmentOf } from '../model/society';
import { byGroup, openProofs, told, type Case } from './cases';

const ROOT = join(import.meta.dirname, '../../..');
const { drawCases, runOf } = openProofs(path =>
  Promise.resolve(JSON.parse(readFileSync(join(ROOT, 'public/data', path), 'utf8')) as unknown),
);

/** The case's losses times lambda, with nothing created, no answer of the state and output kept at most 1. */
const scaled = (one: Case, lambda: number): Scenario => ({
  ...one.scenario,
  policy: undefined,
  outputKept: Math.min(1, one.scenario.outputKept),
  groups: byGroup(id => {
    const shock = one.scenario.groups[id];
    return {
      ...shock,
      lost: shock.lost.map(share => share * lambda),
      created: shock.created.map(() => 0),
    };
  }),
});

/** Floating point only. */
const WHOLE = 1e-9;

/**
 * Series that a larger loss of jobs never lowers. Not empty offices: they follow the jobs at desks, and a loss elsewhere lowers pay
 * for desk work as more people look for it, so a few more are hired there (France, seed 1507: 0.0930 against 0.0930 minus 2e-6).
 */
const RISE: readonly MetricId[] = [
  'unemploymentRate',
  'mortgageDefaults',
  'badLoans',
  'bankLosses',
  'crimeCost',
  'insuranceLosses',
  'policingCost',
  'healthCost',
  'resentment',
  'unrestChance',
  'unrestCost',
];
/** Places of people that a larger loss of jobs never empties. */
const MORE: readonly PlaceId[] = ['diedEarly', 'crime', 'ill'];

const place = (id: PlaceId): number => NODE_IDS.indexOf(id);

interface Triple {
  readonly one: Case;
  readonly runs: readonly Run[];
}
const triples: Triple[] = [];

beforeAll(async () => {
  for (const one of await drawCases(20, 1501)) {
    triples.push({
      one,
      runs: await Promise.all([0.5, 1, 1.5].map(lambda => runOf(scaled(one, lambda)))),
    });
  }
}, 60_000);

describe('debts and society', () => {
  // Theory: arrears, bad loans, empty offices, crime, illness, early deaths, resentment and unrest all rise with the share
  // without work and fall with house prices; a larger loss leaves more people without work and prices lower. So scaling the
  // losses up never lowers them and never raises house prices, in any month (D1).
  it('D1 a larger loss of jobs never lowers debts in arrears, crime, illness, deaths or unrest, nor raises house prices', () => {
    for (const { one, runs } of triples) {
      for (let k = 1; k < runs.length; k++) {
        const [less, more] = [runs[k - 1]!, runs[k]!];
        for (const id of RISE) {
          const a = less.metrics[id].values;
          const b = more.metrics[id].values;
          const m = a.findIndex(
            (value, m) => !(b[m]! >= value - WHOLE * Math.max(1, Math.abs(value))),
          );
          expect(
            m,
            told(
              { ...one, scenario: scaled(one, [0.5, 1, 1.5][k]!) },
              `${id} month ${m}: ${a[m]} -> ${b[m]}`,
            ),
          ).toBe(-1);
        }
        const prices = less.metrics.housePrices.values.findIndex(
          (value, m) => !(more.metrics.housePrices.values[m]! <= value * (1 + 1e-9)),
        );
        expect(prices, told(one, `house prices month ${prices}`)).toBe(-1);
        for (const id of MORE) {
          const a = less.people[place(id)]!;
          const b = more.people[place(id)]!;
          const m = a.findIndex((value, m) => !(b[m]! >= value - 2));
          expect(
            m,
            told(
              { ...one, scenario: scaled(one, [0.5, 1, 1.5][k]!) },
              `${id} month ${m}: ${a[m]} -> ${b[m]}`,
            ),
          ).toBe(-1);
        }
      }
    }
  });

  // Theory: death is the one place nobody leaves (D2).
  it('D2 nobody who died comes back', () => {
    for (const { one, runs } of triples) {
      for (const run of runs) {
        const died = run.people[place('diedEarly')]!;
        const m = died.findIndex((value, m) => m > 0 && value < died[m - 1]!);
        expect(m, told(one, `month ${m}: ${died[m - 1]} -> ${died[m]}`)).toBe(-1);
      }
    }
  });

  // Theory: a reason turns only those who still trust the state, and who is hit by two counts once (D3).
  it('D3 resentment stays a share of people, and its reasons add up', () => {
    const steps = [-5, -1, -0.1, -1e-12, 0, 1e-12, 0.1, 1, 5, 50];
    for (const distrust of [0, 0.2, 0.7, 1]) {
      let before = 0;
      for (const without of steps) {
        const [value, parts] = resentmentOf(distrust, { without, pay: 0 });
        expect(value).toBeGreaterThanOrEqual(before);
        expect(value).toBeLessThanOrEqual(1);
        expect(distrust + parts.without + parts.pay).toBeCloseTo(value, 12);
        before = value;
      }
      // Both together turn as many as the second does among those whom the first left.
      const [first] = resentmentOf(distrust, { without: 0.3, pay: 0 });
      const [both] = resentmentOf(distrust, { without: 0.3, pay: 0.2 });
      expect(both).toBeCloseTo(resentmentOf(first, { without: 0, pay: 0.2 })[0], 12);
    }
    for (const { one, runs } of triples) {
      for (const run of runs) {
        const { baseline, values, causes } = run.metrics.resentment;
        for (let m = 1; m <= run.months; m++) {
          const parts = causes.reduce((sum, cause) => sum + cause.values[m]!, 0);
          expect(values[m], told(one, `month ${m}`)).toBeLessThanOrEqual(1);
          expect(Math.abs(baseline + parts - values[m]!), told(one, `month ${m}`)).toBeLessThan(
            WHOLE,
          );
        }
      }
    }
  });
});
