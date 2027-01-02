import { describe, expect, it } from 'vitest';
import { japan } from '../../../../model/countries/japan.ts';
import { republicOfKorea as korea } from '../../../../model/countries/republicOfKorea.ts';
import { fromHires, JAPAN, KOREA, meanMonths, type Month, monthsOf } from './open_places.ts';

describe('how long a place stays empty in Japan', () => {
  it('has the means of whole years through 2025', () => {
    expect(meanMonths(JAPAN.all)).toBeCloseTo(1.9721, 4);
    expect(meanMonths(JAPAN['health and care'])).toBeCloseTo(2.2064, 4);
    expect(monthsOf(JAPAN.all.at(-1)!)).toBeCloseTo(2.167, 3);
    expect(monthsOf(JAPAN['health and care'].at(-1)!)).toBeCloseTo(2.438, 3);
    expect(meanMonths(JAPAN.all.slice(0, -1))).toBeCloseTo(1.948, 3);
  });

  it('counts each year once, and no half year', () => {
    for (const years of [JAPAN.all, JAPAN['health and care']]) {
      expect(years.map(({ year }) => year)).toEqual(years.map((_, k) => years[0]!.year + k));
      expect(years.at(-1)!.year).toBe(2025);
    }
  });

  it('stands in all three records with the same year', () => {
    const all = JSON.stringify(japan.work.placeStaysEmpty);
    const care = JSON.stringify(japan.industries.placeStaysEmpty);
    expect(all).toContain('1.97');
    expect(care.match(/2\.21/g)!.length).toBeGreaterThanOrEqual(2);
    for (const one of [all, care]) {
      expect(one).toContain('to 2025');
    }
  });
});

describe('people hired from outside in Korea', () => {
  const year = (change: Partial<Month> = {}): Month[] =>
    Array.from({ length: 12 }, (_, k) => ({
      month: `2025-${String(k + 1).padStart(2, '0')}`,
      open: 200,
      hired: 800,
      otherwise: 100,
      series: 'made up',
      ...change,
    }));

  it('are divided into open places without those who moved or came back', () => {
    expect(fromHires(year())).toBeCloseTo(0.25, 12);
    expect(fromHires(year({ otherwise: 900 }))).toBeCloseTo(0.25, 12);
  });

  it('give nothing where a month, a count or the series differs', () => {
    expect(fromHires(year().slice(1))).toBeUndefined();
    expect(
      fromHires([...year().slice(1), { month: '2025-01', open: 200, series: 'made up' }]),
    ).toBeUndefined();
    expect(
      fromHires([...year(), { month: '2026-01', open: 1, hired: 1, series: 'revised' }]),
    ).toBeUndefined();
  });

  it('are not known, so Korea has no number', () => {
    expect(fromHires(KOREA.months)).toBeUndefined();
    expect(KOREA.active).toBe(false);
    expect(korea.work.placeStaysEmpty).toBeUndefined();
  });
});
