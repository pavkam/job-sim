/**
 * Common sense about who works where and who makes what. Working the numbers out again doesn't find a fault that sits in the
 * survey or in the method: Bhutan's survey of 2025 had nearly everybody in the armed forces, and Korea's few managers made
 * a quarter of its GDP. These rules do.
 */
import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { describe, expect, test } from 'vitest';
import { GROUP_IDS } from '../../src/contract';
import { parseCsv } from '../../src/engine/csv';

/** Country, then group, then the share. */
type Shares = Map<string, Map<string, number>>;

function sharesOf(file: string, ...indicators: string[]): Shares[] {
  const found = new Map(indicators.map(id => [id, new Map() as Shares]));
  for (const { iso3, indicator, category, value } of parseCsv(
    readFileSync(join('data/facts', file), 'utf8'),
  )) {
    const shares = found.get(indicator ?? '');
    if (!shares || !iso3 || iso3 === 'WLD') {
      continue;
    }
    const own = shares.get(iso3) ?? new Map<string, number>();
    own.set(category ?? '', Number(value));
    shares.set(iso3, own);
  }
  return [...found.values()];
}

const [workers, places] = sharesOf('labour.csv', 'employment_by_group', 'group_by_sector') as [
  Shares,
  Shares,
];
const [makes] = sharesOf('labour_contribution.csv', 'gdp_share_by_group') as [Shares];
// Value added by kind of business: from the OECD trade tables or the branches of the UN where they replace our estimates, else ours.
const [adds] = sharesOf('economy_sectors.csv', 'sector_value_added') as [Shares];
for (const name of ['economy_sectors_tiva.csv', 'economy_sectors_un.csv']) {
  const [better] = sharesOf(name, 'sector_value_added') as [Shares];
  for (const [iso3, own] of better) {
    adds.set(iso3, new Map([...(adds.get(iso3) ?? []), ...own]));
  }
}

const POOR =
  'Most people work on farms that add little, so the few with another trade or a profession make many times their share.';
const HELD =
  'Far more people call themselves farmers than work in farming. They get no more than farming adds, and the few others share the rest: a rough number.';
const MINES =
  'Mines and wells add a large part of GDP with few workers: 26% in DR Congo (branches of the UN), 13% in Mozambique and 28% in Papua New Guinea (their own accounts).';
/** Shares of GDP that are far from the share of workers, and true as far as we can tell. */
const FAR_APART: Readonly<
  Record<string, { readonly groups: readonly string[]; readonly why: string }>
> = {
  BDI: { groups: ['factory', 'care', 'office', 'knowledge', 'executive'], why: POOR },
  BEN: { groups: ['knowledge', 'executive'], why: POOR },
  GIN: { groups: ['knowledge'], why: POOR },
  GNB: { groups: ['knowledge'], why: POOR },
  LSO: {
    groups: ['office', 'knowledge', 'executive'],
    why: `${POOR} Banks add 14% of GDP in its own accounts with one worker in 200.`,
  },
  AFG: { groups: ['knowledge'], why: POOR },
  MLI: { groups: ['executive'], why: POOR },
  MWI: { groups: ['office'], why: POOR },
  TGO: { groups: ['knowledge'], why: POOR },
  TZA: { groups: ['executive'], why: POOR },
  MDG: { groups: ['office', 'knowledge', 'executive'], why: POOR },
  MOZ: { groups: ['factory', 'office', 'knowledge', 'executive'], why: `${POOR} ${MINES}` },
  NER: { groups: ['knowledge', 'executive'], why: POOR },
  RWA: { groups: ['knowledge', 'executive'], why: POOR },
  SLE: { groups: ['executive'], why: POOR },
  UGA: { groups: ['knowledge', 'executive'], why: POOR },
  COD: { groups: ['factory', 'trades'], why: `${HELD} ${MINES}` },
  PNG: { groups: ['factory'], why: MINES },
  BOL: {
    groups: ['executive'],
    why: 'Homes earn rent with hardly any workers, and nearly half of the few who work with them are managers. So they get much of that rent.',
  },
  MAC: { groups: ['farming'], why: 'Macao has no farms that the UN counts.' },
  NGA: {
    groups: ['knowledge'],
    why: 'Homes, telephones and the internet add a fifth of GDP in its own accounts, with hardly any workers. Most of those have a profession.',
  },
  BGD: { groups: ['executive'], why: POOR },
  CIV: { groups: ['executive'], why: POOR },
  STP: { groups: ['executive'], why: POOR },
  SGP: {
    groups: ['farming'],
    why: 'Singapore has almost no farmland: farming adds under 0.1% of GDP in the OECD tables.',
  },
  BWA: {
    groups: ['farming'],
    why: 'One in four works on a farm, and farming adds 2% of GDP in the national accounts.',
  },
  ZWE: { groups: ['executive'], why: POOR },
  ZMB: {
    groups: ['farming', 'office', 'knowledge'],
    why: 'Six in ten work on farms, and farming adds 2% of GDP in the national accounts.',
  },
  CUB: {
    groups: ['farming'],
    why: 'One in six works on a farm, and farming adds 1% of GDP in the national accounts.',
  },
};

describe('common sense', () => {
  test('there is something to look at', () => {
    expect(workers.size).toBeGreaterThan(170);
    expect(places.size).toBe(workers.size);
    expect(makes.size).toBeGreaterThan(170);
    expect([...makes.keys()].filter(iso3 => !adds.get(iso3)?.has('agri'))).toEqual([]);
  });

  test('at least a quarter of the people in farming are farm workers', () => {
    const few = [...places].filter(([, shares]) => !((shares.get('agri|farming') ?? 0) >= 0.25));
    expect(few.map(([iso3]) => iso3)).toEqual([]);
  });

  test('no kind of work fills more than half of the kinds of business nearly alone', () => {
    const alone = [...places].filter(([, shares]) => {
      const businesses = new Set([...shares.keys()].map(key => key.split('|')[0]));
      return GROUP_IDS.some(
        group =>
          [...businesses].filter(id => (shares.get(`${id}|${group}`) ?? 0) > 0.9).length >
          businesses.size / 2,
      );
    });
    expect(alone.map(([iso3]) => iso3)).toEqual([]);
  });

  test('no kind of work makes over five times or under a tenth of its share of workers, unless we know why', () => {
    const odd = [...makes].flatMap(([iso3, shares]) =>
      GROUP_IDS.filter(group => {
        const people = workers.get(iso3)?.get(group) ?? 0;
        const times = (shares.get(group) ?? 0) / people;
        return people > 0 && (times > 5 || times < 0.1) && !FAR_APART[iso3]?.groups.includes(group);
      }).map(group => `${iso3} ${group}`),
    );
    expect(odd).toEqual([]);
  });

  test('farmers never make more of GDP than farming adds', () => {
    const over = [...makes].filter(([iso3, shares]) => {
      const all = [...(adds.get(iso3)?.values() ?? [])].reduce((a, b) => a + b, 0);
      const most = (adds.get(iso3)?.get('agri') ?? 0) / all;
      return (shares.get('farming') ?? 0) > most + 1e-5;
    });
    expect(over.map(([iso3]) => iso3)).toEqual([]);
  });
});
