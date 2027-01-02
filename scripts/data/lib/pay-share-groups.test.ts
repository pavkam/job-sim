import { describe, expect, it } from 'vitest';
import { records } from '../../world/records.mjs';
import { industriesIn, partsOf, payShare } from './pay-share-groups.ts';

const every = 'K64 K65 K66 M69 M70 M71 M72 M73 M74 M75 N77 N78 N79 N80 N81 N82 T97'.split(' ');

describe('which industries a published code holds', () => {
  it('reads sections, ranges and pairs as both publishers write them', () => {
    expect(industriesIn('K', every)).toEqual(['K64', 'K65', 'K66']);
    expect(industriesIn('N80-N82', every)).toEqual(['N80', 'N81', 'N82']);
    expect(industriesIn('N80T82', every)).toEqual(['N80', 'N81', 'N82']);
    expect(industriesIn('M69_M70', every)).toEqual(['M69', 'M70']);
    expect(industriesIn('M74_75', every)).toEqual(['M74', 'M75']);
    expect(industriesIn('M73', every)).toEqual(['M73']);
  });

  it('counts half of law and management together for other professional work', () => {
    const own = ['M70', 'M71', 'M72', 'M73', 'M74', 'M75'];
    expect(partsOf(own, ['M69_70', 'M71', 'M72', 'M73', 'M74_75'], every)).toEqual([
      0.5, 1, 1, 1, 1,
    ]);
  });

  it('refuses codes that leave out an industry or have it twice', () => {
    expect(() => partsOf(['K64', 'K66'], ['K64'], every)).toThrow('K66');
    expect(() => partsOf(['M70', 'M71'], ['M', 'M71'], every)).toThrow('M71');
    expect(() => partsOf(['K65'], ['K65', 'M'], every)).toThrow('nothing of this kind');
    // Households as employers are often left out of the accounts.
    expect(partsOf(['N77', 'T97'], ['N77'], every)).toEqual([1]);
  });
});

it('divides pay by value added, here other professional work in Bosnia in 2023', () => {
  const paid = { M69_M70: 285.6, M71: 306.7, M72: 36.4, M73: 115.6, M74_M75: 98.7 };
  const added = { M69_M70: 552.3, M71: 572.2, M72: 47.6, M73: 204.1, M74_M75: 172.6 };
  const codes = Object.keys(paid) as (keyof typeof paid)[];
  const share = payShare(
    codes,
    [0.5, 1, 1, 1, 1],
    (c: keyof typeof paid) => paid[c],
    (c: keyof typeof paid) => added[c],
  );
  expect(Number(share!.toPrecision(4))).toBe(0.5502);
  expect(
    payShare(
      ['K64'],
      [1],
      () => undefined,
      () => 1,
    ),
  ).toBeUndefined();
});

it('has a second look at all 140 that were left', async () => {
  const mine = (await records('checks')).filter(
    (r: Record<string, string>) =>
      r.checked_by === 'job-shock-dev' && r.indicator === 'sector_pay_share',
  );
  expect([mine.length, new Set(mine.map((r: Record<string, string>) => r.iso3)).size]).toEqual([
    140, 14,
  ]);
  expect(mine.every((r: Record<string, string>) => r.own === 'no' && r.result === 'agrees')).toBe(
    true,
  );
});
