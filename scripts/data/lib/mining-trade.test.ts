import { describe, expect, it } from 'vitest';
import { mineralFlows, pairedOutput, type NationalSeries } from './mining-trade.ts';
import { isMined, miningShare } from './mining-review.mjs';

describe('Mining goods and domestic output', () => {
  it('matches imports separately for each six-digit good without attributing origin', () => {
    const f = mineralFlows(['ARM', 'KGZ']);
    f.include('ARM', 'KGZ', '710812', 41, '1');
    f.include('ARM', 'B', '710812', 30, '2.5');
    f.include('A', 'ARM', '710812', 44, '12');
    f.include('A', 'ARM', '710813', 200, '9');
    f.include('KGZ', 'C', '710812', 11);
    const seller = f.summary('ARM'),
      buyer = f.summary('KGZ');
    expect(seller.sold).toBe(71);
    expect(seller.bought).toBe(244);
    expect(seller.overlap).toBe(44);
    expect(seller.remaining).toBe(27);
    expect(seller.leading).toMatchObject({
      code: '710812',
      tonnes: 3.5,
      to: ['KGZ', 41],
      from: ['A', 44],
    });
    expect(buyer.remaining).toBe(0);
    expect(buyer.leading.tonnes).toBeUndefined();
  });
  it('keeps the original headings, uncapped result and cap separate', () => {
    for (const code of [
      '710812',
      '710231',
      '260800',
      '260400',
      '251010',
      '270112',
      '271111',
      '270900',
    ]) {
      expect(isMined(code)).toBe(true);
    }
    for (const code of ['252310', '271019', '710239', '261800']) {
      expect(isMined(code)).toBe(false);
    }
    expect(miningShare(500, 1e6, 0.2, 0.2)).toEqual({
      raw: 2,
      limited: 0.95,
      result: 'differs_open',
    });
  });
  const input: NationalSeries = {
    year: 2024,
    calendar: 'Western calendar year',
    system: '2008',
    currency: 'example',
    series: 1000,
    added: 50,
    gdp: 500,
    output: 100,
    purchases: 50,
    industryAdded: 50,
  };
  it('keeps the newest value-added series apart from the matched production vintage', () => {
    const revised = { ...input, series: 1100, gdp: 640, added: 42 };
    const update: NationalSeries = {
      year: revised.year,
      calendar: revised.calendar,
      system: revised.system,
      currency: revised.currency,
      series: 1100,
      gdp: 640,
      added: 42,
    };
    const { added, direct } = pairedOutput(
      [input, update, { ...revised, year: 2025, series: 1200 }],
      2024,
    );
    expect(added).toBe(update);
    expect(direct).toBe(input);
    expect(pairedOutput([update], 2024).direct).toBeUndefined();
  });
  it('rejects broken accounts and missing counterparts', () => {
    expect(() => pairedOutput([{ ...input, purchases: 25 }], 2024)).toThrow(/balance/);
    expect(pairedOutput([{ ...input, calendar: 'Fiscal year' }], 2024).added).toBeUndefined();
    const f = mineralFlows(['A']);
    expect(() => f.include('A', 'B', '710812', -1)).toThrow();
    expect(() => f.summary('A')).toThrow(/exports/);
  });
});
