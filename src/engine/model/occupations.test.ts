import { describe, expect, it } from 'vitest';
import {
  emptyScenario,
  factOf,
  GROUP_IDS,
  occupationPay,
  shareOut,
  type Run,
  type Scenario,
} from '../../contract';
import { exampleCountry, exampleRun } from '../example';
import { TAXONOMY } from '../taxonomy';
import { follow } from './occupations';

const EXPOSURE = { clerks_gen: 0.6, clerks_cust: 0.3, clerks_num: 0.5, clerks_other: 0.4 };
const country = exampleCountry('USA', {
  ...Object.fromEntries(
    Object.entries(EXPOSURE).map(([id, value]) => [`automation_exposure:${id}`, value]),
  ),
  'pay_by_occupation:clerks_gen': 0.7,
  'pay_by_occupation:clerks_cust': 0.6,
  'pay_by_occupation:clerks_num': 0.8,
  'pay_by_occupation:clerks_other': 0.5,
});

function losing(
  yearly: number,
  lossesWithin?: Scenario['lossesWithin'],
  lossesByOccupation?: Scenario['lossesByOccupation'],
): Run {
  const quiet = emptyScenario('USA', 2027, 2031);
  const lost = quiet.groups.office.lost.map(() => yearly);
  return exampleRun(country, {
    ...quiet,
    groups: { ...quiet.groups, office: { ...quiet.groups.office, lost } },
    ...(lossesWithin && { lossesWithin }),
    ...(lossesByOccupation && { lossesByOccupation }),
  });
}

const peopleOf = (run: Run, id: string): Float64Array =>
  run.occupations.find(one => one.id === id)!.people;
const keptOf = (run: Run, id: string, m = run.months): number =>
  peopleOf(run, id)[m]! / peopleOf(run, id)[0]!;

describe('the losses of a group, shared by exposure', () => {
  const evenly = losing(0.08, 'evenly');
  const byExposure = losing(0.08, 'exposure');

  it('are the same for the group and everything else, only the occupations differ', () => {
    expect(byExposure.people).toEqual(evenly.people);
    expect(byExposure.metrics).toEqual(evenly.metrics);
    expect(peopleOf(byExposure, 'clerks_gen')).not.toEqual(peopleOf(evenly, 'clerks_gen'));
  });

  it('are evenly shared when nothing is said', () => {
    expect(losing(0.08).occupations).toEqual(evenly.occupations);
    expect(keptOf(evenly, 'clerks_gen')).toBeCloseTo(keptOf(evenly, 'clerks_cust'), 3);
  });

  it('are larger where more of the work can be done by AI', () => {
    const kept = ['clerks_gen', 'clerks_num', 'clerks_other', 'clerks_cust'].map(id =>
      keptOf(byExposure, id),
    );
    expect(kept).toEqual([...kept].sort((a, b) => a - b));
    expect(kept[0]!).toBeLessThan(kept[3]! - 0.05);
  });

  it('never send single people back and forth between occupations', () => {
    const office = GROUP_IDS.indexOf('office');
    const tops = TAXONOMY.occupations.filter(
      one => one.group === 'office' && one.parent === undefined,
    );
    for (let m = 1; m <= evenly.months; m++) {
      const group = Math.sign(evenly.people[office]![m]! - evenly.people[office]![m - 1]!);
      for (const { id } of tops) {
        const own = Math.sign(peopleOf(evenly, id)[m]! - peopleOf(evenly, id)[m - 1]!);
        expect([0, group]).toContain(own);
      }
    }
  });

  it('never take someone from an occupation while the group grows, as plain rounding can', () => {
    const weights = [6, 6, 2];
    expect(shareOut(weights, 10)).toEqual([4, 4, 2]);
    expect(shareOut(weights, 11)).toEqual([5, 5, 1]);
    expect(follow([4, 4, 2], weights, 11)).toEqual([5, 4, 2]);
    expect(follow([5, 4, 2], weights, 10)).toEqual([4, 4, 2]);
  });

  it('end also when nothing is known about the occupations', () => {
    const people = follow([5, 5], [0, 0], 7);
    expect(people.reduce((a, b) => a + b, 0)).toBe(7);
  });

  it('stay within a person of the exact share, from month to month', () => {
    const weights = [5, 3, 1, 1];
    let people = [50, 30, 10, 10];
    for (let count = 100; count >= 0; count -= 7) {
      const old = people;
      people = follow(people, weights, count);
      expect(people.reduce((a, b) => a + b, 0)).toBe(count);
      people.forEach((value, k) => {
        expect(Math.abs(value - (weights[k]! / 10) * count)).toBeLessThanOrEqual(1);
        expect(value).toBeGreaterThanOrEqual(0);
        expect(value).toBeLessThanOrEqual(old[k]!);
      });
    }
  });

  it.each([0.08, 0.2, 0.5])('leave whole people who add up, at %s a year', yearly => {
    const run = losing(yearly, 'exposure');
    const tops = TAXONOMY.occupations.filter(({ parent }) => parent === undefined);
    for (let m = 0; m <= run.months; m++) {
      GROUP_IDS.forEach((group, g) => {
        const counts = tops
          .filter(one => one.group === group)
          .map(({ id }) => peopleOf(run, id)[m]!);
        expect(counts.every(count => Number.isInteger(count) && count >= 0)).toBe(true);
        expect(counts.reduce((a, b) => a + b, 0)).toBe(run.people[g]![m]);
      });
      for (const { id, parent } of TAXONOMY.occupations) {
        if (parent !== undefined) {
          expect(peopleOf(run, id)[m]!).toBeLessThanOrEqual(peopleOf(run, parent)[m]!);
        }
      }
    }
  });
});

it('gives occupations a pay that averages to the pay of their group', () => {
  const run = losing(0.08);
  const ids = Object.keys(EXPOSURE);
  const size = (id: string): number => factOf(country, 'employment_by_occupation', id)!.value;
  const people = ids.reduce((all, id) => all + size(id), 0);
  for (const m of [0, 30, run.months]) {
    const paid = ids.reduce(
      (all, id) => all + size(id) * occupationPay(TAXONOMY, country, run, id)![m]!,
      0,
    );
    expect(paid / people).toBeCloseTo(run.groups.office.pay[m]!, 4);
  }
  expect(occupationPay(TAXONOMY, country, run, 'nobody')).toBeUndefined();
});

describe('the losses of a group, shared by weights for its occupations', () => {
  const evenly = losing(0.08, 'evenly');
  const weighed = losing(0.08, 'evenly', { clerks_gen: 1, clerks_num: 0.5 });

  it('are the same for the group and everything else, only the occupations differ', () => {
    expect(weighed.people).toEqual(evenly.people);
    expect(weighed.metrics).toEqual(evenly.metrics);
    expect(peopleOf(weighed, 'clerks_gen')).not.toEqual(peopleOf(evenly, 'clerks_gen'));
  });

  it('are larger where the weight is larger, and an occupation not named keeps the most', () => {
    const kept = ['clerks_gen', 'clerks_num', 'clerks_cust'].map(id => keptOf(weighed, id));
    expect(kept).toEqual([...kept].sort((a, b) => a - b));
    expect(kept[0]!).toBeLessThan(kept[1]! - 0.05);
    expect(keptOf(weighed, 'clerks_cust')).toBeCloseTo(keptOf(weighed, 'clerks_other'), 2);
  });

  it('follow lossesWithin in a group of which no occupation is named', () => {
    const exposure = losing(0.08, 'exposure');
    const elsewhere = losing(0.08, 'exposure', { farm_market: 1 });
    expect(peopleOf(elsewhere, 'clerks_gen')).toEqual(peopleOf(exposure, 'clerks_gen'));
    expect(losing(0.08, 'exposure', { clerks_gen: 0 }).occupations).toEqual(exposure.occupations);
  });

  it('leave whole people who add up, and details no larger than their occupation', () => {
    const run = losing(0.5, 'evenly', { clerks_gen: 3, clerks_cust: 1 });
    const tops = TAXONOMY.occupations.filter(({ parent }) => parent === undefined);
    for (let m = 0; m <= run.months; m++) {
      GROUP_IDS.forEach((group, g) => {
        const counts = tops
          .filter(one => one.group === group)
          .map(({ id }) => peopleOf(run, id)[m]!);
        expect(counts.every(count => Number.isInteger(count) && count >= 0)).toBe(true);
        expect(counts.reduce((a, b) => a + b, 0)).toBe(run.people[g]![m]);
      });
      for (const { id, parent } of TAXONOMY.occupations) {
        if (parent !== undefined) {
          expect(peopleOf(run, id)[m]!).toBeLessThanOrEqual(peopleOf(run, parent)[m]!);
        }
      }
    }
  });
});
