/** Who counts as a parent, and that no other count slips into the facts of child care. docs/research/household_comparison.md */
import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { describe, expect, it } from 'vitest';
import { factOf } from '../../contract';
import { familiesOf } from '../model/childCareOf';
import {
  ALL_MEMBERS,
  type Basis,
  isParent,
  MEANS,
  OURS,
  UNDER_18,
  unlike,
} from '../model/familyBasis';
import { openProofs } from './cases';

const ROOT = join(import.meta.dirname, '../../..');
const json = (path: string): unknown => JSON.parse(readFileSync(join(ROOT, path), 'utf8'));
const { library, places } = openProofs(path => Promise.resolve(json(join('public/data', path))));
interface Group {
  readonly people: number;
  readonly women: number;
  readonly womenAtWork: number;
}
const { rows } = json('scripts/data/lib/households/under18.json') as {
  rows: readonly { geo: string; year: number; all: number; couples: Group; alone: Group }[];
};

describe('who counts as a parent', () => {
  it('is the one who brings up the child, not the grown child', () => {
    const son = { age: 30, is: 'child', childAtHome: true } as const;
    expect(isParent(son)).toBe(false);
    // His mother at 54, whose child is 30, is one. A table of children under 18 would leave her out.
    expect(isParent({ age: 54, is: 'head', childAtHome: true })).toBe(true);
    expect(isParent({ age: 30, is: 'head', childAtHome: false })).toBe(false);
  });

  it('takes nothing that was counted another way', () => {
    expect(unlike(OURS)).toEqual([]);
    expect(unlike(UNDER_18)).toEqual(['children: under 18, not any age']);
    expect(unlike(ALL_MEMBERS)).toEqual(['people: everybody at home, not heads and partners']);
    const together: Basis = { ...OURS, sexes: 'together' };
    expect(unlike(together)).toEqual(['sexes: together, not apart']);
    expect(unlike({ ...OURS, found: 'other countries' })).toHaveLength(1);
  });

  it('says each of the five numbers in words', () => {
    expect(Object.keys(MEANS)).toEqual(['couples', 'alone', 'men', 'women', 'parentAlone']);
  });
});

describe('the facts of child care', () => {
  it('all come from the one series of the ILO, and never from a middle value', async () => {
    const all = await Promise.all((await places()).map(iso3 => library.country(iso3)));
    for (const country of all.filter(one => familiesOf(one) !== undefined)) {
      for (const [id, of] of [
        ['household_kind', 'couple_children'],
        ['household_kind', 'parent_alone'],
        ['at_work_by_household_kind', 'women|couple_children'],
        ['at_work_by_household_kind', 'women|parent_alone'],
      ] as const) {
        expect(factOf(country, id, of)!.quality, country.iso3).toBe('measured');
      }
    }
  });

  it('stay empty in Finland, Norway and Japan', async () => {
    for (const iso3 of ['FIN', 'NOR', 'JPN']) {
      expect(familiesOf(await library.country(iso3)), iso3).toBeUndefined();
    }
  });
});

describe('the four Nordic countries by Eurostat, children under 18', () => {
  const of = (geo: string, year: number) => rows.find(row => row.geo === geo && row.year === year)!;
  const percent = (part: number, all: number): number => Number(((100 * part) / all).toFixed(2));

  it('have the shares of the note, beside Germany', () => {
    const shares = ['DE', 'DK', 'FI', 'NO', 'SE'].map(geo => {
      const { all, couples, alone } = of(geo, 2024);
      return [percent(couples.people, all), percent(alone.people, all)];
    });
    expect(shares).toEqual([
      [33.42, 3.89],
      [31.37, 5.94],
      [33.56, 3.47],
      [35.39, 4.3],
      [41.73, 1.97],
    ]);
  });

  it('count far fewer parents than our groups do in Germany', async () => {
    const families = familiesOf(await library.country('DEU'))!;
    const { all, couples } = of('DE', 2024);
    expect(2 * families.couples - couples.people / all).toBeGreaterThan(0.1);
  });
});
