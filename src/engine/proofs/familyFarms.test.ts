/** Farms that use only the family's hands: docs/model/family-farms.md. */
import { readFileSync } from 'node:fs';
import { describe, expect, it } from 'vitest';
import {
  familyFarmsOf,
  farmScenarios,
  farmViews,
  shareOf,
  type FamilyFarmRow,
} from '../model/familyFarms';
import { farmMix } from '../model/farmMix';
import { readFacts } from '../model/readFacts';
import { openProofs } from './cases';

const { rows } = JSON.parse(readFileSync('model/familyFarmOutput.json', 'utf8')) as {
  rows: FamilyFarmRow[];
};
const { library } = openProofs(path =>
  Promise.resolve(JSON.parse(readFileSync(`public/data/${path}`, 'utf8')) as unknown),
);
const codes = [...new Set(rows.map(({ iso3 }) => iso3))];
const use = (wanted: string) =>
  codes.filter(iso3 => familyFarmsOf(rows, iso3).use === wanted).toSorted();
const shares = (iso3: string) =>
  familyFarmsOf(rows, iso3).years.flatMap(one =>
    one.is === 'matched' ? [[one.year, Math.round(one.share * 1000) / 10]] : [],
  );

describe('farms that use only the family’s hands', () => {
  it('holds in 24 countries for 2023, and keeps the others out', () => {
    expect(use('scenario')).toHaveLength(24);
    expect(use('unresolved')).toEqual(['ESP', 'IRL', 'SWE']);
    expect(use('other year')).toEqual(['CYP', 'ISL', 'LUX']);
    expect(familyFarmsOf(rows, 'ETH')).toEqual({ years: [], use: 'not in the survey' });
    for (const iso3 of ['ESP', 'IRL', 'SWE', 'CYP', 'ISL', 'LUX', 'ETH']) {
      expect(farmScenarios(familyFarmsOf(rows, iso3)), iso3).toBeUndefined();
    }
  });

  it('has the shares of the research note, two years where both hold and one where not', () => {
    expect(shares('ITA')).toEqual([
      [2020, 25.6],
      [2023, 47.7],
    ]);
    expect(shares('AUT')).toEqual([
      [2020, 30],
      [2023, 17.6],
    ]);
    expect(shares('DEU')).toEqual([[2023, 9.3]]);
    expect(shares('CYP')).toEqual([[2020, 12.9]]);
    expect(use('scenario').filter(iso3 => shares(iso3).length === 2)).toHaveLength(15);
  });

  it('never works out a hidden cell, and holds a table back that doesn’t add up', () => {
    const row = rows.find(({ iso3, year }) => iso3 === 'FRA' && year === 2023)!;
    const hidden = { ...row, byLabour: { ...row.byLabour, none: { value: null, flag: 'C' } } };
    expect(shareOf(hidden)).toEqual({ year: 2023, is: 'hidden' });
    const off = {
      ...row,
      byLabour: { ...row.byLabour, none: { value: row.byLabour.none.value! + 1000 } },
    };
    expect(shareOf(off).is).toBe('unresolved');
    expect(shareOf(rows.find(({ iso3, year }) => iso3 === 'IRL' && year === 2023)!)).toMatchObject({
      is: 'unresolved',
      apart: expect.closeTo(0.2042, 4) as number,
    });
  });

  it('can be tried in the farm rule, marked as an estimate, and changes no default', async () => {
    const greece = await library.country('GRC');
    const before = farmMix(readFacts(greece), 'same output per worker');
    const scenarios = farmScenarios(familyFarmsOf(rows, 'GRC'))!;
    expect(scenarios.map(({ year, estimated }) => [year, estimated])).toEqual([
      [2020, true],
      [2023, true],
    ]);
    const tried = farmMix(readFacts(greece), scenarios[1]!.farms);
    expect(tried).toMatchObject({ basis: 'scenario', households: before.households });
    expect(tried.householdOutput).toBeCloseTo(0.1342, 4);
    expect(before.householdOutput).toBe(before.households);
  });

  it('keeps heads, equal output and ownership apart', async () => {
    const ethiopia = farmViews(await library.country('ETH'), rows);
    expect(ethiopia.people).toBeCloseTo(0.982, 4);
    expect(ethiopia.equalOutput).toBe(ethiopia.people);
    expect(ethiopia.familyOnly.use).toBe('not in the survey');
    // What each of the others would produce against one of them, if they made 74% of it all.
    expect(0.74 / (1 - 0.982) / (0.26 / 0.982)).toBeCloseTo(155, 0);
    const france = farmViews(await library.country('FRA'), rows);
    expect(france.familyOwned).toBeCloseTo(0.446, 3);
    const newest = france.familyOnly.years.find(({ year }) => year === 2023)!;
    expect(newest.is === 'matched' && newest.share).toBeCloseTo(0.0345, 4);
    expect(farmViews(await library.country('POL'), rows).people).toBeUndefined();
  });
});
