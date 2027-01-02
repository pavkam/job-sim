import { describe, expect, it } from 'vitest';
import { logOdds, peopleIn, pulledTo, shareOfGroup, skillOf, usualOdds } from './migrant-groups.ts';
import { middle } from './middle.ts';

describe('workers from abroad by kind of work', () => {
  it('finds the large group of an occupation, and refuses one without a group', () => {
    const people = peopleIn(
      new Map([
        ['71', 30],
        ['93', 10],
        ['61', 5],
      ]),
      new Map([
        ['71', 'trades'],
        ['93', 'trades'],
        ['61', 'farming'],
      ]),
    );
    expect(people.get('trades')).toEqual(
      new Map([
        ['7', 30],
        ['9', 10],
      ]),
    );
    expect(() => peopleIn(new Map([['99', 1]]), new Map())).toThrow('No group');
  });
  it('weighs the large groups by people', () => {
    const shares: Record<string, number> = { '7': 0.1, '9': 0.5 };
    expect(
      shareOfGroup(
        new Map([
          ['7', 30],
          ['9', 10],
        ]),
        major => shares[major]!,
        0.3,
      ),
    ).toBeCloseTo(0.2);
    expect(shareOfGroup(undefined, () => 1, 0.3)).toBe(0.3);
  });
  it('knows the level of skill that stands in', () => {
    expect(['0', '1', '5', '9'].map(skillOf)).toEqual([undefined, 'L34', 'L2', 'L1']);
  });
  it('gives back the whole and keeps the order of the groups', () => {
    const people = new Map([
      ['a', 50],
      ['b', 50],
    ]);
    const shares = pulledTo(
      0.3,
      new Map([
        ['a', logOdds(0.1)],
        ['b', logOdds(0.4)],
      ]),
      people,
    );
    expect((shares.get('a')! + shares.get('b')!) / 2).toBeCloseTo(0.3);
    expect(shares.get('a')!).toBeLessThan(shares.get('b')!);
  });
  it('takes the middle country for the usual odds', () => {
    const one = (share: number) => ({ all: 0.5, groups: new Map([['a', share]]) });
    expect(usualOdds([one(0.5), one(0.9), one(0.6)]).get('a')).toBeCloseTo(logOdds(0.6));
    expect(middle([4, 1, 3, 2])).toBe(2.5);
    expect(() => middle([])).toThrow();
  });
});
