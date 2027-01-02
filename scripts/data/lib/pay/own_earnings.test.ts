import { describe, expect, it } from 'vitest';
import file from './own_earnings.json' with { type: 'json' };
import {
  errorFrom,
  fellBy,
  type Job,
  type Month,
  pairsOf,
  type Person,
  spreadOf,
  type Year,
  yearOf,
} from './own_earnings.ts';
import { FALLS_BY_RULE, spreadByRule } from './rule_earnings.ts';

const month = (k: number, rest: Partial<Month> = {}): Month => ({
  month: k,
  earned: 100,
  hours: 40,
  weeks: 4,
  age: 40,
  weight: 2,
  sex: 1,
  ...rest,
});
const whole = (rest: Partial<Month> = {}): Month[] =>
  Array.from({ length: 12 }, (_, k) => month(k + 1, rest));
const person = (jobs: Job[], months = whole()): Person => ({ id: 'a', jobs, months });
const job = (kind: number, from = 1, to = 12): Job => ({ from, to, kind });
const year = (id: string, earned: number, rest: Partial<Year> = {}): Year => ({
  id,
  group: 'own',
  earned,
  weight: 1,
  age: 40,
  sex: 1,
  full: true,
  ...rest,
});

describe('the year of one person in the US survey', () => {
  it('adds up all months, with losses and months without work', () => {
    const months = whole().map(one => (one.month > 6 ? { ...one, earned: -300 } : one));
    expect(yearOf(person([job(2)], months))).toMatchObject({
      group: 'own',
      earned: -1200,
      full: true,
    });
    const idle: Month = { month: 12, hours: 0, age: 40, weight: 2, sex: 1 };
    expect(yearOf(person([job(1, 1, 11)], [...whole().slice(0, 11), idle]))).toMatchObject({
      group: 'employee',
      earned: 1100,
      full: false,
    });
  });

  it('leaves out who does both, and who is not there all year', () => {
    expect(yearOf(person([job(1), job(2)]))).toBe('two kinds');
    expect(yearOf(person([job(1, 1, 5), job(2, 6, 12)]))).toBe('two kinds');
    expect(yearOf(person([job(1)], whole().slice(1)))).toBe('not a whole year');
    expect(yearOf(person([job(1)], whole({ weight: 0 })))).toBe('no weight');
    expect(yearOf(person([job(1)], whole({ age: 63 })))).toBe('age');
    expect(yearOf(person([]))).toBe('no work');
  });

  it('counts another arrangement with employees, and full time from 35 hours over the whole year', () => {
    expect(yearOf(person([job(3)]))).toMatchObject({ group: 'employee' });
    expect(yearOf(person([job(2)], whole({ hours: 34 })))).toMatchObject({ full: false });
  });
});

describe('many of them', () => {
  it('weighs people, and takes the first amount that reaches the part', () => {
    const { at, zero, loss } = spreadOf([
      year('a', -5),
      year('b', 0),
      year('c', 10, { weight: 2 }),
    ]);
    expect(at).toEqual([-5, -5, 0, 10, 10]);
    expect([zero, loss]).toEqual([0.25, 0.25]);
  });

  it('follows only who stays in the same kind of work, and asks for a weight of both years', () => {
    const before = [year('a', 100), year('b', 100), year('c', 0), year('d', 100)];
    const after = [
      year('a', -1),
      year('b', 75),
      year('c', 5),
      year('d', 10, { group: 'employee' }),
    ];
    const pairs = pairsOf(before, after, () => 1);
    expect(pairs.map(one => one.after.id)).toEqual(['a', 'b', 'c']);
    // A loss is a fall, exactly three quarters is none, and who began with nothing can't fall.
    expect(fellBy(pairs)).toEqual({ people: 2, part: 0.5 });
    expect(pairsOf(before, after, () => undefined)).toEqual([]);
  });

  it('takes the error from the 240 replicates by the rule of the survey', () => {
    expect(
      errorFrom(
        0.3,
        Array.from({ length: 240 }, (_, k) => 0.3 + (k % 2 ? 0.01 : -0.01)),
      ),
    ).toBeCloseTo(0.02, 12);
  });
});

describe('the four years of the survey', () => {
  it('has every number of the note', () => {
    const rows = Object.entries(file.tables).flatMap(([at, groups]) =>
      (['own', 'employee'] as const).map(group => {
        const { people, mean, at: amounts, zero, loss } = groups[group].all;
        return [at, group, people, mean, ...amounts, Number((100 * (zero + loss)).toFixed(2))];
      }),
    );
    expect(rows).toEqual([
      ['2020', 'own', 1988, 68381, -4970, 0, 20106, 64021, 168532, 28.47],
      ['2020', 'employee', 19613, 59632, 8500, 22900, 42000, 73602, 120660, 0.24],
      ['2021', 'own', 1489, 82442, 0, 103, 26867, 74760, 179496, 24.14],
      ['2021', 'employee', 14146, 64590, 10881, 25762, 45883, 79029, 128008, 0.12],
      ['2022', 'own', 1519, 85306, 0, 2004, 32088, 77213, 177202, 22.54],
      ['2022', 'employee', 13467, 69392, 12060, 28153, 49519, 84232, 137144, 0.13],
      ['2023', 'own', 1338, 79943, 0, 761, 30085, 83123, 196537, 23.85],
      ['2023', 'employee', 12737, 73264, 12831, 29508, 52147, 87817, 142206, 0.12],
    ]);
    expect([file.tables[2023].own.full.at[2], file.tables[2023].employee.full.at[2]]).toEqual([
      50040, 63677,
    ]);
  });

  it('finds the same people a year later, without the weights for two years', () => {
    const last = file.moves.at(-1)!;
    expect([
      last.own.stayed,
      last.employee.stayed,
      last.own.all.people,
      last.employee.all.people,
    ]).toEqual([590, 6385, 473, 6381]);
    for (const { own, employee } of file.moves) {
      for (const by of ['byHeads', 'byDecember'] as const) {
        expect(own.all[by]).toBeGreaterThan(2.5 * employee.all[by]);
        expect(own.full[by]).toBeGreaterThan(2.5 * employee.full[by]);
      }
    }
    expect(file.missing).toContain('lgtrw2024yr2_csv.zip');
  });

  it('holds sums only, no person', () => {
    expect(JSON.stringify(file)).not.toMatch(/SSUID|PNUM|"id"/);
  });
});

describe('the rule for starting on one’s own, beside the survey', () => {
  const now = { cost: 6, without: 1, customers: 1000 };
  const rule = (differ: number, months: number) =>
    spreadByRule({ differ, finds: 1 / months, stops: 0.0025, asked: 0.0075 }, now);

  it('puts people much closer together than they are, however far apart its proofs let them be', () => {
    const { at } = file.tables[2023].own.full;
    const seen = { low: at[0]! / at[2]!, high: at[4]! / at[2]! };
    expect([seen.low, Number(seen.high.toFixed(2))]).toEqual([0, 5.21]);
    for (const differ of [0.4, 0.5, 0.8, 0.9]) {
      for (const months of [12, 24, 36]) {
        const { against, nothing } = rule(differ, months);
        expect(against(0.1)).toBeGreaterThan(0.5);
        expect(against(0.9)).toBeLessThan(1.5);
        expect(nothing).toBeLessThan(0.03);
      }
    }
  });

  it('lets nobody who stays earn a quarter less in a quiet year, where four in ten do', () => {
    expect(FALLS_BY_RULE).toBe(0);
    expect(file.moves.every(({ own }) => own.all.byHeads > 0.4)).toBe(true);
  });
});
