/** Two counts of closed firms: docs/model/closures-check.md. */
import { readFileSync } from 'node:fs';
import { describe, expect, it } from 'vitest';
import { gapOf, gapsOver, type PopulationYear } from './populationGap.mjs';

type Who = 'businesses' | 'employers';
const { cells, byForm, rows } = JSON.parse(readFileSync('model/businessPopulation.json', 'utf8')) as {
  cells: number;
  byForm: object;
  rows: Record<Who, (PopulationYear & { iso3: string })[]>;
};
const gapsIn = (who: Who, iso3: string) => gapsOver(rows[who].filter(row => row.iso3 === iso3));
const open = (who: Who) => [...new Set(rows[who].map(({ iso3 }) => iso3))].filter(iso3 => gapsIn(who, iso3)?.isOpen).toSorted();

describe('closed firms, recorded and by subtraction', () => {
  it('has all 791 totals, and the same by legal form', () => {
    expect(cells).toBe(791);
    expect(byForm).toEqual({ compared: 779, equal: 779, sums: 773, sumsEqual: 770, sumsOffByOne: 3 });
  });

  it('leaves five open, and Albania that we don’t use', () => {
    expect(open('businesses')).toEqual(['ALB', 'GRC']);
    expect(open('employers')).toEqual(['BEL', 'EST', 'GRC', 'ROU']);
  });

  it('leaves out a year with a break, marks a provisional one and keeps a gap below 0', () => {
    expect(gapsIn('businesses', 'GRC')!.broken).toEqual([2021]);
    expect(gapsIn('employers', 'ROU')!.years.map(({ gap }) => gap)).toEqual([-8728, 18_153, 46_025]);
    expect(gapsIn('businesses', 'ALB')!.years[1]!.provisional || gapsIn('businesses', 'ALB')!.years[0]!.provisional).toBe(true);
    expect(gapOf({ before: 10, opened: 1, after: 10, closed: 1, flags: 'b' })).toBeUndefined();
    expect(gapOf({ before: 10, opened: 1, after: 10, closed: Number.NaN })).toBeUndefined();
  });
});
