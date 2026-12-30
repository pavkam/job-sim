import { expect, test } from 'vitest';
import type { WorldRun } from '../contract';
import { mixColour } from '../map/scene';
import { stepLabels } from './legend';
import { behindList } from './listSheet';
import {
  ABROAD_FACT,
  inForm,
  unrestAt,
  mostAt,
  paintsAt,
  stepOf,
  rounded,
  stepsFor,
  WORLD_FACTS,
  quarterBreaks,
  type Form,
} from './facts';

/** Two countries over two months: A loses 100 jobs, B none. */
function tiny(): WorldRun {
  const months = 2;
  const series = (a: number[], b: number[]) => new Float32Array([...a, ...b]);
  return {
    total: { months } as WorldRun['total'],
    countries: ['AAA', 'BBB'],
    unrest: [[{ from: 2, to: 2 }], []],
    beyond: [],
    exportsOversold: [undefined, undefined],
    series: {
      employed: series([2_000_000, 1_999_950, 1_999_900], [500, 500, 500]),
      unemploymentRate: series([0.05, 0.08, 0.1], [0.04, 0.04, 0.04]),
      gdp: series([10, 9.8, 9.5], [5, 5, 5]),
      averagePay: series([1, 1, 0.99], [1, 1, 1]),
      taxRevenue: series([1, 1, 1], [1, 1, 1]),
      budgetBalance: series([0, 0, 0], [0, 0, 0]),
      housePrices: series([1, 1, 1], [1, 1, 1]),
      gini: series([0.3, 0.3, 0.3], [0.3, 0.3, 0.3]),
      resentment: series([0.2, 0.3, 0.4], [0.2, 0.2, 0.2]),
      unrestChance: series([0, 0, 0], [0, 0, 0]),
    },
    informal: series([0, 0, 0], [0, 0, 0]),
  };
}

const shareGone = WORLD_FACTS.find(({ id }) => id === 'shareGone')!;
const jobsGone = inForm(shareGone, 'number');

test("the map opens on jobs gone since the start, counted from each country's own start", () => {
  expect(WORLD_FACTS[0]).toBe(shareGone);
  expect(jobsGone.id).toBe('jobsGone');
  const world = tiny();
  expect(jobsGone.value(world, 0, 2)).toBe(100);
  expect(jobsGone.value(world, 1, 2)).toBe(0);
});

test('colour steps span the whole run, so the same colour means the same in every month', () => {
  const world = tiny();
  const steps = stepsFor(world, jobsGone);
  expect(steps.lowest).toBe(0);
  expect(steps.highest).toBe(100);
  expect(stepOf(0, steps)).toBe(0);
  expect(stepOf(100, steps)).toBe(4);
  const start = paintsAt(world, jobsGone, steps, 0);
  expect(start.get('AAA')!.colour).toBe(start.get('BBB')!.colour);
  const end = paintsAt(world, jobsGone, steps, 2);
  expect(end.get('AAA')!.colour).not.toBe(end.get('BBB')!.colour);
});

test('the list holds only large countries that lost something, most first', () => {
  const world = tiny();
  expect(mostAt(world, jobsGone, 0)).toEqual([]);
  expect(mostAt(world, jobsGone, 2)).toEqual([{ iso3: 'AAA', value: 100 }]);
});

test('colours fade through the colours between them', () => {
  expect(mixColour('#000000', '#ffffff', 0)).toBe('#000000');
  expect(mixColour('#000000', '#ffffff', 0.5)).toBe('#808080');
  expect(mixColour('#35707a', '#e6f1ee', 1)).toBe('#e6f1ee');
});

test('a country is outlined only while its unrest lasts', () => {
  expect([...unrestAt(tiny(), 1)]).toEqual([]);
  expect([...unrestAt(tiny(), 2)]).toEqual(['AAA']);
});

test('the shocked country stands outside the scale and the list of those hit elsewhere', () => {
  const world = tiny();
  expect(ABROAD_FACT.format(0.044)).toBe('4.4% lower');
  expect(ABROAD_FACT.value(world, 0, 2)).toBeCloseTo(0.05, 6);
  expect(mostAt(world, ABROAD_FACT, 2, 5, 'AAA')).toEqual([]);
  // A small effect looks small: the scale never ends below 1% lower.
  expect(stepsFor(world, ABROAD_FACT, 'AAA').highest).toBe(0.01);
});

test('countries that hardly moved stay off the list', () => {
  const world = tiny();
  expect(mostAt(world, ABROAD_FACT, 1).map(({ iso3 }) => iso3)).toEqual(['AAA']);
  expect(mostAt(world, { ...ABROAD_FACT, isListed: () => false }, 1)).toEqual([]);
});

test('the (i) of the list tells the numbers of the list, and what each was made from', () => {
  const told = behindList({
    world: tiny(),
    topic: ABROAD_FACT,
    form: 'share',
    countries: ['AAA'],
    entry: 2,
    when: 'March 2027',
    nameOf: iso3 => `Land ${iso3}`,
  });
  expect(told.what).toContain('in March 2027');
  expect(told.steps).toEqual([
    { text: 'Land AAA: 5.0% lower, $0.5 lower', formula: 'GDP: $10 at the start, $9.5 now' },
  ]);
});

/** Countries over two months, each losing a share of its workers by month 2. */
function many(countries: readonly { iso3: string; workers: number; lost: number }[]): WorldRun {
  const months = 2;
  const base = tiny();
  const series = (each: (one: (typeof countries)[number]) => number[]) =>
    new Float32Array(countries.flatMap(each));
  return {
    ...base,
    total: { months } as WorldRun['total'],
    countries: countries.map(({ iso3 }) => iso3),
    unrest: countries.map(() => []),
    series: {
      ...base.series,
      employed: series(({ workers, lost }) => [
        workers,
        workers * (1 - lost / 2),
        workers * (1 - lost),
      ]),
      ...Object.fromEntries(
        Object.entries(base.series)
          .filter(([id]) => id !== 'employed')
          .map(([id]) => [id, series(() => [1, 1, 1])]),
      ),
    },
  };
}

test('about a quarter of the countries has each of the last four colours of jobs gone', () => {
  // As measured in a run in which every country loses between 34 and 54%.
  expect(quarterBreaks([0.414, 0.446, 0.489])).toEqual([0.2, 0.41, 0.45, 0.49]);
  expect(quarterBreaks([0.112, 0.143, 0.178])).toEqual([0.06, 0.11, 0.14, 0.18]);
  // Countries that are nearly alike aren't torn apart, and no two limits show the same number.
  expect(quarterBreaks([0.17, 0.176, 0.18])).toEqual([0.09, 0.17, 0.18, 0.19]);
  expect(quarterBreaks([0.0531, 0.0542, 0.0549])).toEqual([0.03, 0.051, 0.054, 0.057]);
  expect(quarterBreaks([0, 0, 0])).toEqual([0.001, 0.002, 0.004, 0.005]);
  // Who lost nothing doesn't pull the limits down.
  const world = many([
    ...['AAA', 'BBB', 'CCC'].map(iso3 => ({ iso3, workers: 5e6, lost: 0 })),
    { iso3: 'IND', workers: 4e8, lost: 0.1 },
    { iso3: 'BRA', workers: 9e7, lost: 0.12 },
    { iso3: 'USA', workers: 1.6e8, lost: 0.14 },
    { iso3: 'DEU', workers: 4e7, lost: 0.16 },
  ]);
  const steps = stepsFor(world, shareGone);
  expect(steps.breaks).toEqual([0.06, 0.12, 0.14, 0.16]);
  expect(steps.lowest).toBe(0);
});

test('places whose rank hangs on which publisher we believe stay off the lists, not off the map', () => {
  const world = many([
    { iso3: 'TKM', workers: 3e6, lost: 0.2 },
    { iso3: 'DEU', workers: 4e7, lost: 0.05 },
  ]);
  expect(mostAt(world, shareGone, 2).map(({ iso3 }) => iso3)).toEqual(['DEU']);
  expect(paintsAt(world, shareGone, stepsFor(world, shareGone), 2).has('TKM')).toBe(true);
});

test('a large country leads the number of jobs gone, a small one the share, and a switch goes from one to the other', () => {
  const world = many([
    { iso3: 'TWN', workers: 1.2e7, lost: 0.2 },
    { iso3: 'USA', workers: 1.6e8, lost: 0.15 },
  ]);
  const names = (form: Form) => mostAt(world, inForm(shareGone, form), 2).map(({ iso3 }) => iso3);
  expect(names('share')).toEqual(['TWN', 'USA']);
  expect(names('number')).toEqual(['USA', 'TWN']);
  expect(shareGone.listName).toBe('Largest share of jobs gone');
  expect(jobsGone.listName).toBe('Most jobs gone');
});

test('the order fits the numbers of the same month, also when one country overtakes another during the year', () => {
  const world = many([
    { iso3: 'SGP', workers: 1e7, lost: 0.092 },
    { iso3: 'TWN', workers: 1e7, lost: 0.093 },
  ]);
  // Singapore was ahead a month before.
  world.series.employed[1] = 1e7 * (1 - 0.09);
  expect(mostAt(world, shareGone, 1).map(({ iso3 }) => iso3)).toEqual(['SGP', 'TWN']);
  expect(mostAt(world, shareGone, 2).map(({ iso3 }) => iso3)).toEqual(['TWN', 'SGP']);
});

test('people out of work follow from the rate, which is of everyone who works or looks for work', () => {
  const world = many([{ iso3: 'DEU', workers: 9e6, lost: 0 }]);
  world.series.unemploymentRate.fill(0.1);
  const people = inForm(
    WORLD_FACTS.find(({ id }) => id === 'unemployment')!,
    'number',
  );
  expect(people.value(world, 0, 0)! / 1e6).toBeCloseTo(1, 5);
});

test('GDP lost in dollars says its sign, and abroad the same countries are listed in both forms', () => {
  const world = tiny();
  const dollars = inForm(
    WORLD_FACTS.find(({ id }) => id === 'gdp')!,
    'number',
  );
  expect(dollars.format(dollars.value(world, 0, 2)!)).toBe('−$0.5');
  expect(dollars.format(-2e9)).toBe('+$2 billion');
  expect(
    stepLabels(dollars.onScale!, { lowest: 0, breaks: [1e9, 3e9, 1e10, 5e10], highest: 4.03e12 }),
  ).toEqual(['0', '−1bn', '−3bn', '−10bn', '−50bn', '−4tn']);
  const abroad = inForm(ABROAD_FACT, 'number');
  expect(mostAt(world, abroad, 2).map(({ iso3 }) => iso3)).toEqual(['AAA']);
  // As for the share, a small effect looks small: 1% of the largest economy among the others.
  expect(stepsFor(world, abroad, 'AAA').highest).toBeCloseTo(0.05, 6);
});

test('who fell back on informal work lost their job too: on the map, in the list, in the hint and in the (i)', () => {
  const world = many([
    { iso3: 'IND', workers: 6e8, lost: 0.04 },
    { iso3: 'USA', workers: 1.7e8, lost: 0.14 },
  ]);
  // Of the people of India who lost their job, as many do informal work now as are still without any.
  const turned = { ...world, informal: new Float32Array([0, 12e6, 24e6, 0, 0, 0]) };
  expect(shareGone.value(turned, 0, 2)).toBeCloseTo(0.08, 6);
  expect(shareGone.value(turned, 1, 2)).toBeCloseTo(0.14, 6);
  expect(jobsGone.value(turned, 0, 2)! / 1e6).toBeCloseTo(48, 3);
  // By number India now stands before the United States.
  expect(mostAt(turned, jobsGone, 2).map(({ iso3 }) => iso3)).toEqual(['IND', 'USA']);
  expect(mostAt({ ...world, informal: new Float32Array(6) }, jobsGone, 2)[0]?.iso3).toBe('IND');
  expect(shareGone.note!(turned, 0, 2)).toBe('Of these people, 50% now do informal work');
  expect(shareGone.note!(turned, 1, 2)).toBeUndefined();
  const { steps, what } = behindList({
    world: turned,
    topic: shareGone,
    form: 'number',
    countries: ['IND', 'USA'],
    entry: 2,
    when: 'March 2027',
    nameOf: iso3 => iso3,
  });
  expect(what).toContain('Jobs lost, minus new jobs.');
  expect(what).toContain('now do informal work count too');
  // What it says there leads to the number: 600 - 552 = 48.
  expect(steps[0]).toEqual({
    text: 'IND: 48 million, 8%. Of these people, 50% now do informal work',
    formula:
      '600 million worked at the start. Now 552 million do, without the 24 million who turned to informal work',
  });
  expect(steps[1]!.formula).toBe('170 million worked at the start. Now 146 million do');
});

test('the limits between the colours are round, with as few digits as keep them apart', () => {
  expect(rounded([149_000, 515_000, 1_010_000, 3_000_000], 0, 133e6)).toEqual([
    100_000, 500_000, 1_000_000, 3_000_000,
  ]);
  expect(rounded([0.0212, 0.0471, 0.0711, 0.0774], 0, 0.099)).toEqual([0.02, 0.05, 0.07, 0.08]);
  expect(rounded([0.0612, 0.1242, 0.1312, 0.1377], 0, 0.16)).toEqual([0.061, 0.12, 0.13, 0.14]);
  expect(rounded([5, 5, 5, 5], 0, 5)).toEqual([5, 5, 5, 5]);
});
