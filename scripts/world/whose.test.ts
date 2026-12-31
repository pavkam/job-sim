import { expect, it } from 'vitest';
import { partOf, partsAfter } from './whose.mjs';

const row = (iso3: string, source_id: string, indicator = 'pay') => ({
  iso3,
  indicator,
  source_id,
});
const numberOf = ({ iso3, indicator }: { iso3?: string; indicator?: string }) =>
  `${iso3!} ${indicator!}`;

it('a new table takes nothing from another that had the whole indicator', () => {
  const [old, own] = [
    [row('BRA', 'ilo'), row('USA', 'ilo')],
    [row('EGY', 'cbe'), row('TUR', 'ilo')],
  ];
  const all = [...old, ...own, row('BRA', 'ilo', 'hours')];
  const after = partsAfter(
    { wages: { indicator: ['pay'] } },
    new Map([['single', own]]),
    all,
    numberOf,
  );
  expect(Object.keys(after)).toEqual(['single', 'wages']);
  expect(all.filter(partOf(after.wages))).toEqual(old);
  expect(all.filter(partOf(after.single))).toEqual(own);
});

it('a table that went leaves no name, and what it had can go to another', () => {
  const all = [row('BRA', 'ilo')];
  const tables = new Map([
    ['old', []],
    ['new', all],
  ]);
  const after = partsAfter({ old: { indicator: ['pay'] } }, tables, all, numberOf);
  expect(Object.keys(after)).toEqual(['new']);
  expect(all.filter(partOf(after.new))).toEqual(all);
});
