import { describe, expect, it } from 'vitest';
import * as trade from './trade-updates.mjs';

describe('the largest buyers', () => {
  const sales = Array.from({ length: 17 }, (_, i): [string, number] => ['P' + i, 17 - i]);
  it('takes fifteen and leaves them whole below the limit', () => {
    const { shares, cut, next, last } = trade.buyers(sales, 1000, 200);
    expect(shares.size).toBe(15);
    expect(cut).toBe(1);
    expect(shares.get('P0')).toEqual({ rank: 1, uncut: 0.017, share: 0.017 });
    expect([last, next]).toEqual([3, 2]);
  });
  it('cuts all by the same part when together they pass all exports', () => {
    const { shares, cut } = trade.buyers(sales, 1000, 75);
    expect(cut).toBeCloseTo(0.5, 12);
    expect([...shares.values()].reduce((a, b) => a + b.share, 0)).toBeCloseTo(0.075, 12);
    expect((shares.get('P0')?.share ?? 0) / (shares.get('P14')?.share ?? 1)).toBeCloseTo(17 / 3, 12);
  });
  it('leaves out who bought nothing', () => {
    expect(trade.buyers([['A', 0], ['B', 1]], 10, 10).shares.size).toBe(1);
  });
});

describe('what comes out of the ground', () => {
  it('knows crude oil, ores, gold and rough gems, also without the leading nought', () => {
    expect(['270900', '260300', '710812', '710231', '250100'].every(trade.fromTheGround)).toBe(true);
  });
  it('leaves out cement, slag, refined fuel and cut gems', () => {
    expect(['252329', '252010', '261900', '271000', '710239', '090111'].some(trade.fromTheGround)).toBe(false);
  });
  it('sets exports against sales, not against what mining adds', () => {
    expect(trade.soldAbroad(30, 100, 0.3, 0.25)).toBeCloseTo(0.75, 12);
  });
});

describe('the table of American customs', () => {
  const page = String.raw`[{\"2025\":\"0.03\",\"Country\":\"Botswana\",\"Recent month\":\"1.9E-6\"},{\"2025\":\"0.0\",\"Country\":\"Holy See\",\"Recent month\":\"0.0\"},{\"2025\":\"0.01\",\"Country\":\"Nauru\",\"Recent month\":\"\"}]`;
  const rows = trade.ratesByPartner(page);
  it('reads powers of ten and keeps a reported nought apart from an empty cell', () => {
    expect(rows.get('Botswana')).toEqual({ month: 0.0000019, year: 0.03 });
    expect(rows.get('Holy See')?.month).toBe(0);
    expect(rows.get('Nauru')?.month).toBeUndefined();
  });
  it('refuses two rates for one partner', () => {
    expect(() => trade.ratesByPartner(page + page.replace('1.9E-6', '2.9E-6'))).toThrow('Botswana');
  });
});
