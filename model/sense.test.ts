/**
 * Common sense about who works where and who makes what. Working the numbers out again doesn't find a fault that sits in the
 * survey or in the method: Bhutan's survey of 2025 had nearly everybody in the armed forces, and Korea's few managers made
 * a quarter of its GDP. These rules do.
 */
import { describe, expect, test } from 'vitest';
import { GROUP_IDS } from '../src/contract';
import { tablesOfModel } from './rows';

/** Country, then group, then the share. */
type Shares = Map<string, Map<string, number>>;

const { facts } = tablesOfModel();
function sharesOf(id: string): Shares {
  const found: Shares = new Map();
  for (const { cells } of facts) {
    const { iso3 = '', indicator, category = '', value } = cells;
    if (indicator === id && iso3 !== 'WLD') {
      found.set(iso3, (found.get(iso3) ?? new Map<string, number>()).set(category, Number(value)));
    }
  }
  return found;
}

const workers = sharesOf('employment_by_group');
const places = sharesOf('group_by_sector');
const makes = sharesOf('gdp_share_by_group');
const adds = sharesOf('sector_value_added');
const jobs = sharesOf('employment_by_sector');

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
  AFG: {
    groups: ['office', 'knowledge'],
    why: `${POOR} Banks and insurers add 1.5% of GDP in its own accounts with one worker in 1,500.`,
  },
  MLI: { groups: ['executive'], why: POOR },
  MWI: { groups: ['office'], why: POOR },
  TGO: { groups: ['knowledge'], why: POOR },
  TZA: {
    groups: ['office', 'knowledge', 'executive'],
    why: `${POOR} Banks and insurers add 4.3% of GDP in its own accounts with one worker in 230.`,
  },
  MDG: { groups: ['office', 'knowledge', 'executive'], why: POOR },
  MOZ: { groups: ['factory', 'office', 'knowledge', 'executive'], why: `${POOR} ${MINES}` },
  NER: { groups: ['knowledge', 'executive'], why: POOR },
  RWA: { groups: ['knowledge', 'executive'], why: POOR },
  SLE: { groups: ['executive'], why: POOR },
  UGA: { groups: ['knowledge', 'executive'], why: POOR },
  COD: { groups: ['factory', 'trades', 'office'], why: `${POOR} ${HELD} ${MINES}` },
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
  ZWE: {
    groups: ['office', 'knowledge', 'executive'],
    why: `${POOR} In 2025 banks and insurers added 6.31% with 0.40% of workers. All workers in banking are assigned to office or professional jobs.`,
  },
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

  /** Countries where these kinds of business together have less than `least` of all of them, or of `among`. */
  const tooFew = (
    shares: Shares,
    kinds: readonly string[],
    least: number,
    among?: readonly string[],
  ) =>
    [...shares].flatMap(([iso3, here]) => {
      const sum = (ids: Iterable<string>) =>
        [...ids].reduce((all, id) => all + (here.get(id) ?? 0), 0);
      return sum(kinds) < least * sum(among ?? here.keys()) ? [iso3] : [];
    });

  // The survey of DR Congo of 2012 had one worker in 150 in shops, since the codes of its traders were wrong.
  test('at least three in a hundred people work in shops and wholesale', () => {
    expect(jobs.size).toBeGreaterThan(170);
    expect(tooFew(jobs, ['retail', 'wholesale'], 0.03)).toEqual([]);
  });

  test('food factories add at least three hundredths of what all factories add', () => {
    const factories = ['mfg_food', 'mfg_light', 'mfg_process', 'mfg_metal', 'mfg_elec_veh'];
    expect(tooFew(adds, ['mfg_food'], 0.03, factories)).toEqual([]);
  });

  // Surveys leave out numbers that stand on few people. Read as nobody, one share in six was exactly 0, property in Ireland too.
  test('hardly any kind of business has nobody who works alone, and none has nobody else', () => {
    const counted = facts.filter(
      ({ cells }) =>
        cells.indicator === 'sector_self_employed_share' && cells.quality === 'measured',
    );
    const share = (value: number) =>
      counted.filter(({ cells }) => Number(cells.value) === value).length / counted.length;
    expect(counted.length).toBeGreaterThan(2000);
    expect(share(0)).toBeLessThan(0.1);
    expect(share(1)).toBe(0);
  });

  /** Published rates of 2025. The World Bank's number is what banks ask of customers that they trust, and it isn't defined alike everywhere. */
  const LENT_BELOW = {
    BGD: 'Loans at 8.6% in 2025, the central bank’s rate at 9.5%.',
    BLZ: 'Loans at 8.5% in 2025, the central bank’s rate at 11%.',
    BOL: 'Loans at 10.2% in 2025. The central bank’s rate of 14% is of November 2026.',
    MDA: 'Loans at 8.99% in 2025. The central bank’s rate of 9% is of October 2026.',
    NGA: 'Loans at 18.4% in 2025, the central bank’s rate at 27%.',
  };
  // Türkiye's companies borrowed at 9% when its central bank asked 36%: the middle of similar countries knows nothing of a high rate.
  test('companies never pay less for a loan than banks pay the central bank', () => {
    const central = sharesOf('policy_rate');
    const loans = [...sharesOf('lending_rate_companies')].filter(([iso3]) => central.has(iso3));
    const below = loans.filter(([iso3, rate]) => rate.get('')! < central.get(iso3)!.get('')!);
    expect(loans.length).toBeGreaterThan(150);
    expect(below.map(([iso3]) => iso3).sort()).toEqual(Object.keys(LENT_BELOW));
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
