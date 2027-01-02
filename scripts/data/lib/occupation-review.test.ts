import { describe, expect, it } from 'vitest';
import { records } from '../../world/records.mjs';
import { payAgainstAverage, placed } from './occupation-review.ts';

const kinds = (result: Map<string, Map<string, number>>) =>
  Object.fromEntries([...result].map(([kind, groups]) => [kind, Object.fromEntries(groups)]));

describe('what a group earns against the average', () => {
  const pieces = [
    { group: 'office', people: 1, pay: 100 },
    { group: 'office', people: 3, pay: 200 },
    { group: 'trades', people: 4, pay: 25 },
  ];

  it('weighs pieces by people, and gives the average back', () => {
    const own = payAgainstAverage(pieces);
    expect([own.get('office'), own.get('trades')]).toEqual([1.75, 0.25]);
    expect(0.5 * own.get('office')! + 0.5 * own.get('trades')!).toBe(1);
  });

  it('counts all who are in a group where a survey misses some of its jobs', () => {
    const own = payAgainstAverage(
      pieces,
      new Map([
        ['office', 0.2],
        ['trades', 0.8],
      ]),
    );
    expect(own.get('office')! / own.get('trades')!).toBeCloseTo(7, 12);
    expect(0.2 * own.get('office')! + 0.8 * own.get('trades')!).toBeCloseTo(1, 12);
  });
});

describe('placing a major group in kinds of business', () => {
  const byKind = new Map([
    ['health', 10],
    ['retail', 30],
    ['mining', 60],
  ]);

  it('fills the own kinds first and spreads the rest', () => {
    const parts = new Map([
      ['care', 1],
      ['services', 3],
    ]);
    // 25 carers, and room for 10 of them in health. The other 15 and the 75 in services share the other 90.
    const result = placed(byKind, parts, [
      ['care', ['health']],
      ['services', ['retail']],
    ]);
    expect(result.get('health')!.get('care')).toBe(10);
    expect(result.get('health')!.has('services')).toBe(false);
    expect(result.get('retail')!.get('services')).toBe(30);
    expect(result.get('mining')!.get('care')).toBeCloseTo(15, 12);
    expect(result.get('mining')!.get('services')).toBeCloseTo(45, 12);
  });

  it('keeps everybody, by kind and by part', () => {
    const parts = new Map([
      ['a', 2],
      ['b', 5],
      ['c', 1],
    ]);
    const result = placed(byKind, parts, [['a', ['mining', 'retail']]]);
    for (const [kind, people] of byKind) {
      expect([...result.get(kind)!.values()].reduce((x, y) => x + y, 0)).toBeCloseTo(people, 10);
    }
    for (const [group, part] of parts) {
      const all = [...result.values()].reduce((x, there) => x + (there.get(group) ?? 0), 0);
      expect(all).toBeCloseTo((100 * part) / 8, 10);
    }
  });

  it('spreads a single part as it stands', () => {
    expect(kinds(placed(byKind, new Map([['office', 7]]), []))).toEqual({
      health: { office: 10 },
      retail: { office: 30 },
      mining: { office: 60 },
    });
  });
});

it('has a second look at 239, and leaves Korea and farm work in Taiwan open', async () => {
  const mine = (await records('checks')).filter(
    (r: Record<string, string>) =>
      r.checked_by === 'job-shock-dev' &&
      r.check === 'recalculated' &&
      /^(pay_by_group|group_by_sector|pay_by_occupation|employment_by_occupation)$/.test(
        r.indicator!,
      ),
  );
  const by = (indicator: string) =>
    mine.filter((r: Record<string, string>) => r.indicator === indicator).length;
  expect([by('pay_by_group'), by('group_by_sector'), by('pay_by_occupation')]).toEqual([
    95, 122, 20,
  ]);
  expect(by('employment_by_occupation')).toBe(2);
  expect(mine.every((r: Record<string, string>) => r.own === 'no')).toBe(true);
  const pay = mine.filter((r: Record<string, string>) => r.indicator === 'pay_by_group');
  expect(pay.some((r: Record<string, string>) => r.iso3 === 'KOR')).toBe(false);
  expect(
    pay.some((r: Record<string, string>) => r.iso3 === 'TWN' && r.category === 'farming'),
  ).toBe(false);
});
