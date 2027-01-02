import { describe, expect, it } from 'vitest';
import {
  employeesOfGroup,
  groupsFromMajors,
  hiddenFilled,
  MAJORS,
  middleByGroup,
  mixOfMajors,
  shareOfBranches,
} from './temporary-review.ts';

const cells = (row: Record<string, number>) => new Map(Object.entries(row));

describe('the second look at jobs with an end date', () => {
  it('leaves out soldiers and occupations without a group', () => {
    const mix = mixOfMajors(
      cells({ 71: 5, 72: 5, 93: 2, '01': 9, 44: 1 }),
      new Map([
        ['71', 'trades'],
        ['72', 'trades'],
        ['93', 'trades'],
        ['01', 'services'],
      ]),
    );
    expect(mix).toEqual(new Map([['trades', cells({ 7: 10, 9: 2 })]]));
  });
  it('spreads what is hidden by employees, after those without an answer', () => {
    const shown = Object.fromEntries(MAJORS.filter(m => m !== '1' && m !== '6').map(m => [m, 10]));
    const filled = hiddenFilled(cells({ TOTAL: 100, NRP: 6, ...shown }), cells({ 1: 3, 6: 1 }));
    expect([filled.get('1'), filled.get('6'), filled.get('2')]).toEqual([18, 6, 10]);
    const over = hiddenFilled(cells({ TOTAL: 60, ...shown }), cells({ 1: 3, 6: 1 }));
    expect(over.get('1')).toBe(0);
  });
  it('divides by all workers, and skips a large group without any', () => {
    const mix = new Map([['a', cells({ 1: 1, 2: 1 })]]);
    const shares = groupsFromMajors(mix, cells({ 1: 2, 2: 5 }), cells({ 1: 10 }), ['a', 'b']);
    expect(shares).toEqual(cells({ a: 0.2, b: 0 }));
  });
  it('takes the level of skill, or else everybody, where a large group has no number', () => {
    expect(
      employeesOfGroup(cells({ 9: 1, 2: 1 }), cells({ L1: 1, L2: 4 }), cells({ L1: 2, L2: 4 })),
    ).toBeCloseTo((0.5 + 5 / 6) / 2);
    expect(employeesOfGroup(undefined, cells({ 1: 1 }), cells({ 1: 4 }))).toBe(0.25);
  });
  it('weighs the branches by the people of the group in them', () => {
    const shares = shareOfBranches(
      ['a', 'b'],
      cells({ farm: 0.5, shop: 0.5 }),
      cells({ 'farm|a': 0.1, 'shop|a': 0.3 }),
      s => (s === 'farm' ? 0.8 : 0.4),
      0.2,
    );
    expect(shares.get('a')).toBeCloseTo(0.5);
    expect(shares.get('b')).toBe(0.2);
  });
  it('takes the middle of those with a number', () => {
    expect(middleByGroup(['a'], [() => 1, () => undefined, () => 3]).get('a')).toBe(2);
  });
});
