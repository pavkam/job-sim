import { describe, expect, it } from 'vitest';
import file from './headings.json' with { type: 'json' };
import { type Headings, kindOf, worked } from './unassigned.ts';

const rows = file.rows as readonly Headings[];
const of = (iso3: string): Headings => rows.find(row => row.iso3 === iso3)!;
const named = (kind: string): string[] =>
  rows.filter(row => kindOf(row) === kind).map(({ iso3 }) => iso3);

describe('income tax without a known payer', () => {
  it('tells a part, a whole sum, a zero, a missing row and a correction apart', () => {
    expect(named('part')).toHaveLength(62);
    expect(named('whole sum')).toEqual(['BWA', 'NRU', 'PAK']);
    expect(named('no row')).toEqual(['COL', 'GIN', 'TUN', 'VUT']);
    expect(named('adjustment')).toEqual(['ROU']);
    // Cuba's record is from another table, which also has a zero.
    expect(named('zero')).toHaveLength(67);
    expect(named('zero')).not.toContain('CUB');
  });

  it('finds the 14 places where it is more than 5% of all taxes', () => {
    const large = named('part')
      .map(iso3 => [iso3, Number((100 * worked(of(iso3))!.ofAll).toFixed(2))] as const)
      .filter(([, part]) => part > 5)
      .sort(([, a], [, b]) => b - a);
    expect(Object.fromEntries(large)).toEqual({
      ECU: 12.24,
      ZMB: 10.71,
      SLB: 9.59,
      TLS: 9.2,
      KEN: 8.84,
      CRI: 7.97,
      PAN: 7.62,
      LBR: 7.25,
      NIC: 7.11,
      DOM: 6.46,
      CMR: 6.3,
      BRA: 6.24,
      KGZ: 6.2,
      SLV: 5.34,
    });
  });

  it('takes Ecuador from amounts in money, where its percentage is empty', () => {
    const { unassigned, income, money, sector, year } = of('ECU');
    expect({ unassigned, income, money, sector, year }).toEqual({
      unassigned: 3.309614943,
      income: 7.138939806,
      money: 'USD',
      sector: 'S13',
      year: 2024,
    });
    expect(100 * worked(of('ECU'))!.byPeople).toBeCloseTo(7.9, 1);
  });

  it('keeps the correction below zero in Chile, Ecuador and South Africa', () => {
    const below = rows.filter(({ rest = 0 }) => rest < 0).map(({ iso3 }) => iso3);
    expect(below).toEqual(expect.arrayContaining(['CHL', 'ECU', 'ZAF']));
    for (const iso3 of ['CHL', 'ECU']) {
      const { other, ofAll } = worked(of(iso3))!;
      expect(other).toBeLessThan(ofAll);
      expect(other).toBeGreaterThan(0);
    }
  });

  it('calculates nothing where there is no part to speak of', () => {
    for (const iso3 of ['PAK', 'COL', 'ROU', 'AGO']) {
      expect(worked(of(iso3))).toBeUndefined();
    }
  });
});
