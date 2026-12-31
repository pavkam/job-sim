import { describe, expect, it } from 'vitest';
import * as countries from './countries';
import { check, checksIn, every } from './kit/check';
import type { Country, OnlyOnMap, World } from './kit/country';
import { checksOf } from './pack';
import * as places from './places';
import { wholeWorld } from './world';

const ALL_OF_THEM = 240_000;
const ALL: readonly (Country | OnlyOnMap | World)[] = [
  ...Object.values(countries),
  ...Object.values(places),
  wholeWorld,
];
describe('the checks of model/', () => {
  it('stand by a number that is there', { timeout: ALL_OF_THEM }, () => {
    for (const place of ALL) {
      expect(() => checksOf(place), place.name).not.toThrow();
    }
  });

  it('do not cover a number that came later', () => {
    const range = [
      check('range', 'agrees', 'reviewer-1', '2026-12-29', 'Between 0 and 1').of({
        'BRA IND': every(2),
      }),
    ];
    expect(checksIn(range, 'IND', ['d1', 'd2']).get('d2')).toHaveLength(1);
    expect(() => checksIn(range, 'IND', ['d1', 'd2', 'd3'])).toThrow('now there are 3');
  });

  it('put their numbers into the words, and stop at a number that is gone', () => {
    const second = [
      check('second_source', 'agrees', 'reviewer-1', '2026-12-29', 'The table says {a}%').with(
        ['value', 'off', 'a'],
        { BRA: { d1: [0.31, 2.4, '31.0'] }, IND: [0.2, 0, 20] },
      ),
    ];
    expect(checksIn(second, 'BRA', ['d1']).get('d1')).toEqual([
      expect.objectContaining({ note: 'The table says 31.0%', value: 0.31, off: 2.4 }),
    ]);
    expect(checksIn(second, 'IND', ['whole']).get('whole')).toHaveLength(1);
    expect(() => checksIn(second, 'BRA', ['d2'])).toThrow('no such number');
  });
});
