import { expect, test } from 'vitest';
import { donors, median, nearLevels } from './fill.mjs';

interface Donor {
  c: string;
  v: number;
}

const meta = new Map([
  ['AAA', { region: 'Africa', income: 'Low income' }],
  ['BBB', { region: 'Africa', income: 'Low income' }],
  ['CCC', { region: 'Africa', income: 'Low income' }],
  ['DDD', { region: 'Americas', income: 'Low income' }],
  ['EEE', { region: 'Americas', income: 'Lower-middle income' }],
  ['FFF', { region: 'Europe', income: 'High income' }],
  ['GGG', { region: 'Europe', income: 'High income' }],
  ['WLD', { region: '', income: '' }],
]);

test('median: odd takes the middle, even the mean of the two middle ones', () => {
  expect(median([3, 1, 2])).toBe(2);
  // Dev 2's example: the four donors of Aruba's farms
  expect(median([0.0937, 0.2193, 0.3213, 0.4331])).toBeCloseTo(0.2703, 4);
  expect(median([])).toBeUndefined();
});

test('donors: four steps, never the country itself, never the world', () => {
  const values = new Map([['AAA', 1], ['BBB', 2], ['CCC', 3], ['DDD', 4], ['EEE', 5], ['FFF', 9], ['WLD', 100]]);
  // Africa, low: only BBB, CCC besides itself; low income: BBB, CCC, DDD (3); low and lower-middle: 4
  const r = donors('AAA', values, meta);
  expect(r.level).toBe('income_near');
  expect(r.d.map((x: Donor) => x.c).sort()).toEqual(['BBB', 'CCC', 'DDD', 'EEE']);
  expect(median(r.d.map((x: Donor) => x.v))).toBe(3.5);
  // High income has no neighbour with four countries: all, without the world and itself
  const g = donors('GGG', values, meta);
  expect(g.level).toBe('all');
  expect(g.d.map((x: Donor) => x.c)).not.toContain('WLD');
  expect(g.d).toHaveLength(6);
});

test('donors: a filled country is left out by the caller, so it never counts', () => {
  const measured = new Map([['BBB', 2], ['CCC', 3], ['DDD', 4], ['EEE', 5]]);
  const r = donors('AAA', measured, meta);
  expect(r.d).toHaveLength(4);
  expect(nearLevels('High income')).toEqual(['Upper-middle income', 'High income']);
  expect(nearLevels('Lower-middle income')).toEqual(['Low income', 'Lower-middle income', 'Upper-middle income']);
});
