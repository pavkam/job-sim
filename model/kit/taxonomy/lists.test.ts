import { readFileSync } from 'node:fs';
import { asText } from '../../../scripts/data/lib/csv.mjs';
import { expect, it } from 'vitest';
import { GROUP_IDS, GROUP_NAMES } from '../../../src/contract/ids';
import { INDUSTRIES, OCCUPATIONS } from '../names';
import { lists } from './index';

it('lists every group, sector and occupation once and uses the order of the model', () => {
  expect(lists.groups.map(row => row.id)).toEqual(GROUP_IDS);
  expect(lists.sectors.map(row => row.id)).toEqual(INDUSTRIES);
  expect(lists.occupations.map(row => row.id)).toEqual(OCCUPATIONS);
  for (const row of lists.groups) {
    expect(row.name).toBe(GROUP_NAMES[row.id]);
  }
  expect(new Set(lists.countries.map(row => row.iso3)).size).toBe(lists.countries.length);
});

it('each detailed job has a broader job in the same group, and each broad job belongs to one cohort', () => {
  for (const row of lists.occupations) {
    if (row.level === 3) {
      expect(lists.occupations.find(one => one.id === row.parent)).toMatchObject({
        group: row.group,
        level: 2,
      });
    }
  }
  // The surveys distinguish cashiers and the rest of sales. Other details stay with their parents.
  const counted = lists.occupations.filter(row => row.level === 2 || row.id === 'cashiers');
  const assigned = lists.cohorts.flatMap(cohort =>
    cohort.occupations.map(id => id + '|' + cohort.group),
  );
  expect(assigned.sort()).toEqual(counted.map(row => row.id + '|' + row.group).sort());
});
it('every industry division appears once and belongs to a named section', () => {
  const all = lists.isic4.filter(row => row.level === 'division').map(row => row.isic4_code);
  const assigned = lists.sectors.flatMap(sector => [...sector.isic4]);
  expect(assigned.sort()).toEqual(all.sort());
  for (const sector of lists.sectors) {
    expect(new Set(sector.isic4.map(code => code[0]))).toEqual(
      new Set<string>(sector.isic4_sections),
    );
  }
});
it('each split of a budget balances to the precision of the recorded shares', () => {
  for (const kind of new Set(lists.spending_kinds.map(row => row.kind))) {
    const parts = lists.spending_kinds.filter(row => row.kind === kind);
    expect(new Set(parts.map(row => row.sector)).size).toBe(parts.length);
    expect(Math.abs(parts.reduce((sum, row) => sum + row.share, 0) - 1)).toBeLessThanOrEqual(
      0.0005 * parts.length + 1e-14,
    );
  }
});

it('the public occupation download is an exact export of the typed list', () => {
  expect(
    readFileSync(new URL('../../../data/taxonomy/occupations.csv', import.meta.url), 'utf8'),
  ).toBe(asText('occupations'));
});
