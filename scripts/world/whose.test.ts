import { expect, it } from 'vitest';
import { ENTERED, NOBODY_NAMED } from '../data/lib/entered.mjs';
import { PARTS } from '../data/lib/parts.mjs';
import { enteredBy, ownLooks, partOf, partsAfter } from './whose.mjs';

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

it('a look is a second one only by somebody who entered nothing of what it covers', () => {
  const parts = {
    wages: { 'indicator source_id': ['pay|ilo'] },
    shared: { 'indicator source_id': ['pay|oecd'] },
    old: { 'indicator source_id': ['pay|cbe'] },
  };
  const entered = { ann: ['wages', 'shared'], bob: ['shared'] };
  const numbers = [
    ...[row('BRA', 'ilo'), row('USA', 'oecd'), row('EGY', 'cbe')],
    ...[row('IND', 'new'), row('CHN', 'new')],
  ];
  const look = (iso3: string, checked_by: string, own = 'no') => ({
    ...{ iso3, checked_by, own },
    indicator: 'pay',
  });
  const looks = [look('IND', 'ann', 'yes')];
  const isOwn = ownLooks({ numbers, looks, mayBeOf: enteredBy(parts, entered), numberOf });
  const secondBy = (iso3: string) => ['ann', 'bob', 'eve'].filter(who => !isOwn(look(iso3, who)));
  expect(secondBy('BRA')).toEqual(['bob', 'eve']);
  expect(secondBy('USA')).toEqual(['eve']);
  // Nobody is named for this table, and nobody signed for the last number.
  expect(secondBy('EGY')).toEqual([]);
  expect(secondBy('IND')).toEqual(['bob', 'eve']);
  expect(secondBy('CHN')).toEqual([]);
});

it('says of every old table who entered it, or that nobody is named', () => {
  for (const kind of ['facts', 'episodes'] as const) {
    const named = new Set([...Object.values(ENTERED[kind]).flat(), ...NOBODY_NAMED[kind]]);
    expect(Object.keys(PARTS[kind]!).filter(name => !named.has(name))).toEqual([]);
    expect(
      NOBODY_NAMED[kind].filter(name => Object.values(ENTERED[kind]).flat().includes(name)),
    ).toEqual([]);
  }
});
