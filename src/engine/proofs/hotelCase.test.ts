/** The World Bank's hotel: docs/model/hotel-case.md. */
import { readFileSync } from 'node:fs';
import { describe, expect, it } from 'vitest';
import { hotelCases, type BankRow } from '../../../scripts/data/lib/hotelCases.mjs';
import { hotelCaseOf, mostBack, type HotelPlace } from '../model/hotelCase';
import { openProofs } from './cases';

const { places } = JSON.parse(readFileSync('model/hotelCase.json', 'utf8')) as {
  places: Record<string, HotelPlace>;
};
const { places: simulated } = openProofs(path =>
  Promise.resolve(JSON.parse(readFileSync(`public/data/${path}`, 'utf8')) as unknown),
);
const middle = (values: readonly number[]) => {
  const sorted = values.toSorted((a, b) => a - b);
  const half = Math.floor(sorted.length / 2);
  return sorted.length % 2 ? sorted[half]! : (sorted[half - 1]! + sorted[half]!) / 2;
};

describe('the case of the hotel', () => {
  it('describes 157 of our countries, and both endings as the research note has them', async () => {
    const here = (await simulated()).flatMap(iso3 => {
      const place = places[iso3];
      return place?.practice ? [place] : [];
    });
    expect(here).toHaveLength(157);
    for (const [goesOn, count, cents, years] of [
      [false, 110, 30.1, 2.65],
      [true, 47, 74.8, 1.5],
    ] as const) {
      const some = here.filter(place => place.goesOn === goesOn);
      expect(some).toHaveLength(count);
      expect(middle(some.map(place => place.recovery))).toBeCloseTo(cents, 1);
      expect(middle(some.map(place => place.years))).toBeCloseTo(years, 2);
    }
  });

  it('keeps a true zero, no practice and no report apart', async () => {
    expect(hotelCaseOf(places, 'TCD')).toEqual({
      is: 'described',
      lost: 1,
      years: 4,
      goesOn: false,
    });
    expect(hotelCaseOf(places, 'CAF')).toMatchObject({ is: 'described', lost: 1, years: 4.8 });
    expect(await simulated()).not.toContain('CAF');
    for (const iso3 of 'AGO BTN COD COM CPV GNB HTI IRQ LAO LBY MRT PSE SAU SOM STP TLS VCT'.split(
      ' ',
    )) {
      expect(hotelCaseOf(places, iso3), iso3).toEqual({ is: 'no practice' });
    }
    for (const iso3 of 'CUB GUM MAC NCL PYF TKM'.split(' ')) {
      expect(hotelCaseOf(places, iso3), iso3).toEqual({ is: 'not in the report' });
    }
  });

  // Accounting: no more can come back than the rules of the case leave.
  it('never gives back more than the hotel is worth after the costs', () => {
    for (const [iso3, place] of Object.entries(places)) {
      if (place.practice) {
        expect(place.recovery, iso3).toBeLessThanOrEqual(mostBack(place) + 0.05);
      }
    }
  });

  it('drops cities, and stops at a country that stands there twice', () => {
    const row = (name: string, value: number): BankRow => ({
      country: { id: 'JP', value: name },
      countryiso3code: 'JPN',
      date: '2019',
      value,
    });
    const all = (rows: BankRow[]) => ({ recovery: rows, years: rows, cost: rows, outcome: rows });
    expect(hotelCases(all([row('Japan', 1), row('Tokyo', 2)]), '2019')).toEqual({
      JPN: { practice: true, recovery: 1, years: 1, cost: 1, goesOn: true },
    });
    expect(() => hotelCases(all([row('Japan', 1), row('Nagoya', 2)]), '2019')).toThrow('JPN');
  });
});
