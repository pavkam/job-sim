import { describe, expect, it } from 'vitest';
import { closest, hoursAgainstAll, weekAgainstAverage } from './hours-review.ts';

describe('the second look at hours', () => {
  it('weighs the parts of an occupation by people, and one part needs none', () => {
    expect(hoursAgainstAll([{ hours: 30, people: undefined }], 40)).toBe(0.75);
    const two = [
      { hours: 30, people: 1 },
      { hours: 50, people: 3 },
    ];
    expect(hoursAgainstAll(two, 40)).toBe(45 / 40);
    expect(hoursAgainstAll([two[0]!, { hours: 50, people: undefined }], 40)).toBeUndefined();
    expect(hoursAgainstAll([], 40)).toBeUndefined();
    expect(hoursAgainstAll(two, undefined)).toBeUndefined();
  });
  it('holds those with 35 hours and more against all, and needs every band', () => {
    const bands = new Map(
      ['H01-14', 'H15-29', 'H30-34', 'H35-39', 'H40-48', 'HGE49'].map(band => [band, 0]),
    );
    bands.set('H40-48', 10).set('H15-29', 10);
    expect(weekAgainstAverage(bands)).toBe(42 / 32);
    bands.delete('HGE49');
    expect(weekAgainstAverage(bands)).toBeUndefined();
  });
  it('goes from near to far until four countries are found', () => {
    const about = (iso3: string) => ({ region: iso3[0]!, income_level: iso3[1]! });
    const known = new Map([
      ['AH1', 1],
      ['AH2', 2],
      ['BH3', 3],
      ['BH4', 10],
      ['BL5', 50],
    ]);
    const near = new Map(['AH1', 'AH2', 'AH3', 'AH4'].map(iso3 => [iso3, 7]));
    expect(closest(known, about('AH'), about)).toEqual({ value: 2.5, countries: 4 });
    expect(closest(known, about('AL'), about)).toEqual({ value: 3, countries: 5 });
    expect(closest(new Map([...known, ...near]), about('AH'), about).countries).toBe(4);
    expect(() => closest(new Map(), about('AH'), about)).toThrow('Fewer than four');
  });
});
