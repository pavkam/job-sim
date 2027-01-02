import { describe, expect, it } from 'vitest';
import file from './from80.json' with { type: 'json' };

const places: Readonly<Record<string, { all: number; from65: number; from80: number }>> =
  file.places;
const percent = (iso3: string): string[] => {
  const { all, from65, from80 } = places[iso3]!;
  return [((100 * from80) / all).toFixed(2), ((100 * from80) / from65).toFixed(1)];
};

describe('people aged 80 and over in 2025', () => {
  it('are counted in 237 places and the world, which stands apart', () => {
    expect(Object.keys(places)).toHaveLength(238);
    expect(places.WLD!.from80 / 1e6).toBeCloseTo(168.31, 2);
    for (const [iso3, { all, from65, from80 }] of Object.entries(places)) {
      expect(from80, iso3).toBeLessThan(from65);
      expect(from65, iso3).toBeLessThan(all);
    }
  });

  it('have the shares of the note, of everybody and of those from 65', () => {
    expect(
      Object.fromEntries(
        ['BRA', 'CHN', 'DEU', 'IND', 'JPN', 'USA'].map(iso3 => [iso3, percent(iso3)]),
      ),
    ).toEqual({
      BRA: ['2.05', '17.9'],
      CHN: ['2.61', '17.5'],
      DEU: ['7.49', '31.6'],
      IND: ['1.11', '15.0'],
      JPN: ['10.67', '35.6'],
      USA: ['4.20', '22.8'],
    });
  });

  it('cover every place that we have people for, 15 of them with another total', () => {
    expect(file.missing).toEqual([]);
    expect(file.apart).toHaveLength(15);
    expect(file.apart).toEqual(expect.arrayContaining(['VIR', 'MDA', 'CUW', 'ALB', 'TGO']));
  });

  it('differ by more than half a point from Eurostat in five of 40 places', () => {
    const apart = file.eurostat.map(
      ({ iso3, percent: theirs }) =>
        [iso3, Math.abs(theirs - (100 * places[iso3]!.from80) / places[iso3]!.all)] as const,
    );
    expect(apart).toHaveLength(40);
    expect(
      apart
        .filter(([, by]) => by > 0.5)
        .map(([iso3]) => iso3)
        .sort(),
    ).toEqual(['CYP', 'GRC', 'MCO', 'MLT', 'MNE']);
  });
});
