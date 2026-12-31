import { describe, expect, it } from 'vitest';
import { agreementName } from '../scripts/data/lib/agreements.mjs';
import { AGREEMENTS } from './agreements';
import { tablesOfModel } from './rows';

const members = new Map<string, { readonly iso3: string; readonly year: number }[]>();
for (const { cells } of tablesOfModel().facts) {
  if (cells.indicator === 'in_trade_agreement') {
    const { category: name = '', iso3 = '', value } = cells;
    members.set(name, [...(members.get(name) ?? []), { iso3, year: Number(value) }]);
  }
}
/** The World Trade Organization's list has the day it joined before the day the agreement began. Which of the two counts is open. */
const JOINED_BEFORE = new Set(['GNB in waemu']);
const all = Object.entries(AGREEMENTS);
const inIt = (name: keyof typeof AGREEMENTS) => (members.get(name) ?? []).map(({ iso3 }) => iso3);

describe('agreements on trade in goods', () => {
  it('each has members, and nobody was in it before it began', () => {
    expect([...members.keys()].sort()).toEqual(all.map(([name]) => name).sort());
    const early = all.flatMap(([name, { since }]) =>
      members
        .get(name)!
        .filter(
          ({ iso3, year }) =>
            year < Number(since.slice(0, 4)) && !JOINED_BEFORE.has(`${iso3} in ${name}`),
        )
        .map(({ iso3, year }) => `${iso3} in ${name}: ${year}, but it began ${since}`),
    );
    expect(early).toEqual([]);
  });

  it('each goes by the name that its title gives', () => {
    expect(all.filter(([name, { name: title }]) => agreementName(title) !== name)).toEqual([]);
  });

  it('knows a customs union from free trade', () => {
    expect(AGREEMENTS.mercosur.kind).toBe('customs union');
    expect(AGREEMENTS.usmca.kind).toBe('free trade');
    expect(inIt('mercosur')).toEqual(expect.arrayContaining(['ARG', 'BRA', 'PRY', 'URY']));
    expect(inIt('usmca').sort()).toEqual(['CAN', 'MEX', 'USA']);
    expect(inIt('european_union')).toHaveLength(27);
  });
});
