import { describe, expect, it } from 'vitest';
import { random } from '../../src/engine/random';
import { strengthAt } from '../../src/engine/range';
import { brazil } from '../countries/brazil';
import { ecuador } from '../countries/ecuador';
import { germany } from '../countries/germany';
import { india } from '../countries/india';
import { saudiArabia } from '../countries/saudiArabia';
import { usa } from '../countries/usa';
import { povertyIn } from '../figures/poverty';
import * as method from '../methods';
import * as from from '../sources';
import { factsOf } from '../pack';
import {
  assumption,
  definition,
  dollarsAYear,
  estimated,
  estimateFrom,
  ofGdp,
  joined,
  measured,
  monthsAYear,
  notStated,
  people,
  ratio,
  share,
  standardError,
  statistic,
  sum,
  years,
  type Known,
  type Single,
} from './number';
import { evaluate, stepsOf } from './trace';

const here = from.worldBank.at('A.CODE', 2025);
const COUNTRIES = [brazil, ecuador, germany, india, saudiArabia, usa] as const;
const DRAWS = 10_000;

const spreadOf = (values: readonly number[]): number => {
  const mean = values.reduce((a, b) => a + b, 0) / values.length;
  return Math.sqrt(values.reduce((all, one) => all + (one - mean) ** 2, 0) / values.length);
};
/** The spread of a result when each input is drawn from a bell curve around its value. */
function drawnSpread(result: Single, seed: number): number {
  const next = random(seed);
  const bell = (): number => Math.sqrt(-2 * Math.log(1 - next())) * Math.cos(2 * Math.PI * next());
  const values = Array.from({ length: DRAWS }, () =>
    evaluate(result, ({ value, said }) => {
      if (said === undefined || said === notStated) {
        throw new Error('This input states no error');
      }
      return value + bell() * standardError(value, said);
    }),
  );
  return spreadOf(values);
}
/** Four times what 10,000 draws can miss by chance: the spread of n draws is itself off by 1 / sqrt(2n). */
const CHANCE = 4 / Math.sqrt(2 * DRAWS);

const some = (value: number, error: number, name: string): Known<'share'> =>
  statistic(share(value), error, here, name);

describe('numbers that know where they come from', () => {
  it('units make units: what doesn’t fit doesn’t compile, and doesn’t run either', () => {
    const [crowd, pay] = [
      statistic(people(200), 10, here, 'Some people'),
      statistic(dollarsAYear(8000), 100, here, 'What they get together'),
    ];
    expect(pay.divide(crowd)).toMatchObject({ unit: 'dollars a year each', value: 40 });
    expect(pay.divide(crowd).multiply(crowd).unit).toBe('dollars a year');
    expect(crowd.divide(crowd).unit).toBe('share');
    const inAYear = definition(monthsAYear(12), 'Months in a year');
    const two = assumption(years(2), { low: 1, high: 3 }, 'How long people wait');
    expect(two.multiply(inAYear)).toMatchObject({ unit: 'months', value: 24 });
    const loose = (one: Single): Known<'people'> => one as Known<'people'>;
    expect(() => crowd.plus(loose(pay))).toThrow(/make no sense together/);
  });

  it('an input that is used twice counts once', () => {
    const [x, y] = [some(0.4, 0.02, 'The first'), some(0.5, 0.03, 'The second')];
    expect(x.minus(x).error().atLeast).toBe(0);
    expect(x.divide(x).error().atLeast).toBeLessThan(1e-15);
    expect(x.plus(x).error().atLeast).toBeCloseTo(0.04, 14);
    expect(x.multiply(y).divide(x).error().atLeast).toBeCloseTo(0.03, 14);
    expect(x.plus(y).error().atLeast).toBeCloseTo(Math.hypot(0.02, 0.03), 14);
    // Also by another name.
    expect(x.annotate('The first again').minus(x).error().atLeast).toBe(0);
  });

  it('what each input adds makes up the whole, the largest first', () => {
    const [x, y, z] = [
      some(0.4, 0.02, 'The first'),
      some(0.5, 0.03, 'The second'),
      some(0.2, 0.01, 'The third'),
    ];
    const { atLeast, adds } = x.multiply(y).plus(z).error();
    expect(adds).toHaveLength(3);
    expect(adds.reduce((all, { squared }) => all + squared, 0)).toBeCloseTo(atLeast ** 2, 15);
    expect(adds.map(({ squared }) => squared)).toEqual(
      adds.map(({ squared }) => squared).toSorted((a, b) => b - a),
    );
  });

  it('the error is the spread of 10,000 random draws, where inputs are off by little', () => {
    for (let seed = 1; seed <= 12; seed++) {
      const next = random(seed);
      const [a, b, c] = ['The first', 'The second', 'The third'].map(name => {
        const value = 0.2 + 0.6 * next();
        return some(value, value * (0.005 + 0.015 * next()), name);
      }) as [Known<'share'>, Known<'share'>, Known<'share'>];
      // The first stands above and below the line, as people do in a share of people.
      const results: Single[] = [
        a.multiply(b).divide(sum(a, c)),
        sum(a, b, c).minus(a.multiply(c)),
        a.divide(b).multiply(c),
      ];
      results.forEach((result, k) => {
        const off = drawnSpread(result, 100 * seed + k) / result.error().atLeast - 1;
        // Beyond chance, the bend of the formula adds about the square of the errors, here below 0.1%.
        expect(Math.abs(off), `seed ${seed}, formula ${k}`).toBeLessThan(CHANCE + 0.001);
      });
    }
  });

  it('the limit of that rule: divided by a number that may be off by a quarter, the true spread is wider', () => {
    const result = some(0.4, 0.004, 'What is shared').divide(some(0.3, 0.075, 'An unsure divisor'));
    expect(drawnSpread(result, 7) / result.error().atLeast).toBeGreaterThan(1.1);
  });

  it('a low and a high become the standard error of the triangle that the engine draws its ranges from', () => {
    for (const [low, value, high] of [
      [0.1, 0.2, 0.6],
      [0.3, 0.3, 0.9],
      [-1, 0.5, 1],
    ] as const) {
      const drawn = Array.from({ length: 100_000 }, (_, k) =>
        strengthAt({ low, high, default: value }, (k + 0.5) / 100_000),
      );
      expect(standardError(value, { low, high })).toBeCloseTo(spreadOf(drawn), 4);
    }
    // An interval that covers 95 of 100 is 1.96 standard errors to each side.
    expect(standardError(5, { low: 3.04, high: 6.96, covers: 0.95 })).toBeCloseTo(1, 12);
  });

  it('an error that nobody states is named in all that follows, never taken for 0', () => {
    const [known, silent] = [some(0.4, 0.02, 'With an error'), measured(share(0.5), here)];
    const { atLeast, notStated: without } = known.multiply(silent).error();
    expect(atLeast).toBeCloseTo(0.01, 14);
    expect(without).toEqual([silent]);
    // What cancels out can't make anything unsure.
    expect(known.multiply(silent).divide(silent).error().notStated).toEqual([]);
    expect(() => some(0.4, 0, 'No error at all')).toThrow(/above 0/);
    expect(() =>
      assumption(share(0.4), { low: 0.5, high: 0.6 }, 'A range beside its value'),
    ).toThrow(/around the value/);
    expect(() => assumption(share(0.4), 0.1, ' ')).toThrow(/needs words/);
  });

  it('an input of 0 is as unsure as any other, and a small one beside a large one too', () => {
    const [big, zero, silent] = [
      some(0.4, 0.02, 'A large one'),
      some(0, 0.01, 'A balance of nothing'),
      measured(share(0), here),
    ];
    expect(zero.error().atLeast).toBe(0.01);
    expect(big.plus(zero).error().atLeast).toBeCloseTo(Math.hypot(0.02, 0.01), 14);
    expect(silent.error().notStated).toEqual([silent]);
    expect(big.plus(silent).error().notStated).toEqual([silent]);
    const [people1, people2] = [
      statistic(people(8e9), 1e7, here, 'Everyone'),
      statistic(people(1e-6), 1e7, here, 'Hardly anyone, perhaps'),
    ];
    expect(people1.plus(people2).error().adds).toHaveLength(2);
    // Times 0, the other input really can't move the result.
    expect(
      big
        .multiply(zero)
        .error()
        .adds.map(({ input }) => input),
    ).toEqual([zero]);
  });

  it('a published error stays with its number, through tables, joints and calculations', () => {
    const there = from.censusHvs2025q4.at('Low and High', 2025);
    const table = joined(
      measured(share({ d1: 0.4, d2: 0.5 }), here).within(
        { d1: { low: 0.3355, high: 0.4645, covers: 0.95 } },
        there,
      ),
      measured(share({ d3: 0.1 }), here),
    );
    // Half of the width, over 1.96.
    expect(table.cell('d1').error().atLeast).toBeCloseTo(0.0645 / 1.96, 12);
    expect(table.cell('d1').parts[0]!.error!.from).toBe(there);
    expect(table.cell('d2').error().notStated).toEqual([table.cell('d2')]);
    const { atLeast, notStated: without } = sum(table.cell('d1'), table.cell('d2')).error();
    expect([atLeast, without.length]).toEqual([table.cell('d1').error().atLeast, 1]);
    expect(stepsOf(table.cell('d1'))[0]).toMatchObject({
      error: '± 3.291%',
      errorSource: { at: 'Low and High' },
    });

    const one = measured(share(0.4), here);
    expect(() => one.within({ low: 0.5, high: 0.6, covers: 0.9 }, there)).toThrow(
      /around the value/,
    );
    expect(() => one.within(0.01, there).within(0.02, there)).toThrow(/once/);
    expect(() => one.minus(one).within(0.01, there)).toThrow(/published number/);
    expect(() => one.within(0.01, from.teamModel.at('We think so', 2025))).toThrow(/is ours/);
  });

  it('a range of ours stays with its estimate, says why, and never counts as an error that somebody measured', () => {
    const { fillMedian } = method;
    const ours = from.teamModel.at('{country}', 2025);
    const guess = estimated(share({ d1: 0.4, d2: 0.5 }), fillMedian, ours).between(
      { d1: { low: 0.2, high: 0.7 } },
      'The furthest that this went wrong where the number is known',
    );
    const cell = joined(guess, measured(share({ d3: 0.1 }), here)).cell('d1');
    expect(cell.parts[0]!.range).toEqual({
      ends: { low: 0.2, high: 0.7 },
      why: 'The furthest that this went wrong where the number is known',
    });
    expect(guess.cell('d2').parts[0]!.range).toBeUndefined();
    expect(cell.error().notStated).toEqual([cell]);

    const one = estimated(share(0.4), fillMedian, ours);
    const why = 'We think so';
    expect(() => one.between({ low: 0.5, high: 0.6 }, why)).toThrow(/around the value/);
    expect(() => one.between({ low: 0.3, high: 0.6 }, ' ')).toThrow();
    expect(() =>
      one.between({ low: 0.3, high: 0.6 }, why).between({ low: 0.3, high: 0.6 }, why),
    ).toThrow(/once/);
    expect(() => measured(share(0.4), here).between({ low: 0.3, high: 0.6 }, why)).toThrow(
      /its publisher states/,
    );
  });

  it('a cell of a table is the same number each time it is asked for', () => {
    const groups = brazil.work.groups!;
    const farming = groups.cell('farming');
    expect(farming.value).toBe(groups.value.farming);
    expect(farming.minus(groups.cell('farming')).slopes().get(farming)).toBe(0);
    expect(farming.parts[0]!.value).toBe(farming.value);
  });

  it('works out the published unemployment rate again, with the workforce used twice', () => {
    for (const { name, work } of COUNTRIES) {
      const [force, employed, published] = [work.force!, work.employed!, work.unemployed!];
      const looking = force.minus(employed).annotate('People without work who look for some');
      const rate = looking.divide(force).annotate('Unemployment rate');
      // The record has five digits after the point.
      expect(Math.abs(rate.value - published.value), name).toBeLessThan(5.1e-6);
      expect(rate.error().notStated, name).toEqual([force, employed]);
      // The workforce stands above and below the line: together, 1% more of it moves the rate by 1% of the part that works.
      expect(rate.slopes().get(force)! * force.value).toBeCloseTo(employed.value / force.value, 12);
    }
  });
});

describe('a result reads back', () => {
  const poor = povertyIn([brazil, germany, usa]);

  it('going through it again gives the same to the last bit', () => {
    expect(evaluate(poor, ({ value }) => value)).toBe(poor.value);
    const twice = evaluate(poor, ({ unit, value }) => (unit === 'people' ? 2 * value : value));
    expect(twice).toBeCloseTo(poor.value, 14);
  });

  it('writes its formula, every step once, with its source', () => {
    const steps = stepsOf(poor);
    expect(steps.map(({ name }) => name)).toEqual([
      ...['Brazil', 'Germany', 'United States'].flatMap(name => [
        `Share below the poverty line in ${name}`,
        `People in ${name}`,
        `People below the poverty line in ${name}`,
      ]),
      'Share of people below the poverty line',
    ]);
    expect(steps.at(-1)).toMatchObject({
      kind: 'calculated',
      value: '21.24%',
      error: 'not stated: 6 inputs state no error',
      numbers: '(55,522,756 + 11,133,500 + 68,903,827) ÷ (212,812,405 + 83,522,129 + 341,784,857)',
    });
    expect(JSON.stringify(steps.at(-1)!.math!.numbers)).toMatch(
      /^\["math",\{\},\["mfrac",\{\},\["mrow"/,
    );
    for (const { kind, source, formula } of steps) {
      expect(kind === 'statistic' ? source?.url : formula).toBeTruthy();
    }
  });

  it('keeps brackets where they change the result', () => {
    const [a, b, c] = [
      some(0.6, 0.01, 'a one'),
      some(0.2, 0.01, 'b one'),
      some(0.1, 0.01, 'c one'),
    ];
    const said = (one: Single): string | undefined => stepsOf(one).at(-1)!.formula;
    expect(said(a.minus(b.plus(c)))).toBe('a one − (b one + c one)');
    expect(said(a.minus(b).minus(c))).toBe('a one − b one − c one');
    expect(said(a.divide(b.multiply(c)))).toBe('a one ÷ (b one × c one)');
    expect(said(a.multiply(b.plus(c)))).toBe('a one × (b one + c one)');
  });

  it('says what is assumed and what is so by definition', () => {
    const half = assumption(ratio(0.5), { low: 0.4, high: 0.6 }, 'Half of them, by our guess');
    const ten = definition(ratio(10), 'Tenths in a whole');
    expect(
      stepsOf(half.multiply(ten).annotate('Five')).map(({ kind, error }) => [kind, error]),
    ).toEqual([
      ['assumption', '± 0.0408'],
      ['definition', 'exact'],
      ['calculated', '± 0.408'],
    ]);
  });
});

it('an estimate carries its measured inputs, assumptions and arithmetic to the source record', () => {
  const total = statistic(ofGdp(0.25), 0.01, here, 'Investment before costs');
  const kept = assumption(ratio(0.8), 0.03, 'Share left after costs');
  const part = total.multiply(kept).annotate('After costs');
  const origin = from.ourFill.at('Calculation for this test', 2025);
  const investment = estimateFrom(part, method.fillMedian, origin);
  expect(investment.error()).toEqual(part.error());
  const fact = factsOf({ ...usa, economy: { ...usa.economy, investment } }).get('investment');
  expect(fact).toMatchObject({
    value: 0.2,
    year: 2025,
    quality: 'estimated',
    method: method.fillMedian,
    working: [
      { kind: 'statistic', source: { at: 'A.CODE' }, errorSource: { at: 'A.CODE' } },
      { kind: 'assumption', name: 'Share left after costs' },
      { kind: 'calculated', name: 'After costs' },
    ],
  });
  expect(fact?.working?.at(-1)?.formula).toBeTruthy();
  expect(fact?.working?.at(-1)?.numbers).toBeTruthy();
  expect(JSON.parse(JSON.stringify(fact?.working))).toEqual(fact?.working);
  expect(fact?.working?.some(step => 'of' in step)).toBe(false);
});
