// Japan's workers in wholesale, insurance and law and accounting firms, which the survey behind employment_by_sector doesn't know:
// it puts all of trade into shops, all of finance into banks and all professional services into the rest. Japan's census of
// businesses tells them apart. The size of trade, of finance and of professional services stays, only the parts inside them change.
// Then the value added of these branches is split again by the rule of economy_sectors_un.mjs, with people in every kind.
// See docs/research/japan_kinds.md. Run: node scripts/data/labour_japan.mjs
import { existsSync, mkdirSync } from 'node:fs';
import { keep, records } from '../world/records.mjs';
import { curl } from './lib/download.mjs';
import { readXlsx } from './lib/office.mjs';
import { readTable } from './lib/tables.mjs';

/** The day the file was fetched. */
const FETCHED = '2026-12-31';
const ME = 'researcher-1';
const FILE = 'data/raw/japan_yearbook/census_9_2.xlsx';
const TABLE = 'https://www.e-stat.go.jp/en/stat-search/file-download?statInfId=000040067886&fileKind=0';
if (!existsSync(FILE)) {
  mkdirSync('data/raw/japan_yearbook', { recursive: true });
  curl(['-sS', '-f', '-L', '-m', '120', '-o', FILE, TABLE]);
}
const people = new Map();
for (const row of readXlsx(FILE)) {
  if (row?.[1] === '00000_Japan') {
    people.set(row[4].split('_')[0], Number(row[6]));
  }
}
const count = (...codes) =>
  codes.reduce((sum, code) => {
    const some = people.get(code);
    if (!some) {
      throw new Error(`the census no longer has a row ${code}`);
    }
    return sum + some;
  }, 0);

/** Each branch: the kind that the survey missed, the kind that got its people, and how many the census has in both. Codes are Japan's own. */
const BRANCHES = [
  {
    missed: 'wholesale',
    gave: 'retail',
    // The international list puts all trade in cars and their repair beside shops.
    part: count('I1') - count('542'),
    all: count('I') + count('89'),
    how: 'I1 wholesale without 542 motor vehicles, over I wholesale and retail with 89 automobile maintenance',
    section: 'G',
  },
  {
    missed: 'insurance',
    gave: 'banking',
    // Agents and brokers of insurance help finance in the international list, as brokers of shares do.
    part: count('671', '672', '673'),
    all: count('J'),
    how: '671 life insurance, 672 non-life insurance and 673 mutual aid, over J finance and insurance',
    section: 'K',
  },
  {
    missed: 'legal_account',
    gave: 'prof_other',
    part: count('721', '72J', '723', '724'),
    all: count('L'),
    how: '721 lawyers and patent attorneys, 72J notaries and judicial scriveners, 723 administrative scriveners and 724 accountants, over L research, professional and technical services',
    section: 'M',
  },
];
/**
 * Kinds of business whose value added Japan reports as one sum each. Professional and support services are a third one. It is left as it was:
 * what a worker of a law firm adds is too low in our figures of Europe, and has to be mended there first.
 */
const SUMS = [
  ['wholesale', 'retail', 'transport', 'logistics', 'hotels', 'food_service'],
  ['banking', 'insurance'],
];
/** Rich countries whose own survey tells the kinds of business apart. */
const rich = new Set(
  readTable('data/taxonomy/countries.csv')
    .filter(({ income_level: income }) => income === 'High income')
    .map(({ iso3 }) => iso3),
);

const all = await records('facts');
const jobs = all.filter(({ indicator }) => indicator === 'employment_by_sector');
const added = all.filter(({ indicator }) => indicator === 'sector_value_added');
const people0 = new Map(jobs.map(({ iso3, category, value }) => [`${iso3}|${category}`, Number(value)]));
const ofJapan = (rows, kind) => {
  const row = rows.find(({ iso3, category }) => iso3 === 'JPN' && category === kind);
  if (!row) {
    throw new Error(`no figure of Japan for ${kind}`);
  }
  return row;
};

const facts = [];
const checks = [];
const now = new Map(people0);
for (const { missed, gave, part, all: both, how, section } of BRANCHES) {
  const branch = Number(ofJapan(jobs, missed).value) + Number(ofJapan(jobs, gave).value);
  for (const [kind, share] of [
    [missed, part / both],
    [gave, 1 - part / both],
  ]) {
    const value = Number((branch * share).toFixed(6));
    now.set(`JPN|${kind}`, value);
    facts.push({
      iso3: 'JPN',
      indicator: 'employment_by_sector',
      category: kind,
      value: String(value),
      unit: 'share',
      year: '2021',
      source_id: 'japan_economic_census_2021',
      locator: `Table 9-2, Japan, persons engaged, total: ${how}: ${part} of ${both}. The size of ISIC section ${section}: EMP_2EMP_SEX_ECO_NB_A (ilostat_modelled_2026nov)`,
      quality: 'estimated',
      method_id: 'm_jobs_japan_split',
      note: `${(share * 100).toFixed(1)}% of the branch. The labour survey as the ILO has it doesn’t tell ${missed === 'wholesale' ? 'wholesale' : missed === 'insurance' ? 'insurance' : 'law and accounting firms'} apart`,
    });
    // Is that usual? The same part in rich countries whose own survey tells the two apart.
    const like = jobs
      .filter(
        ({ iso3, category, method_id: method, value: some }) =>
          category === missed && iso3 !== 'JPN' && rich.has(iso3) && method === 'm_sector_split_own' && Number(some) > 0,
      )
      .map(({ iso3, value: some }) => Number(some) / (Number(some) + (people0.get(`${iso3}|${gave}`) ?? NaN)))
      .filter(Number.isFinite)
      .sort((a, b) => a - b);
    const [low, high] = [0.1, 0.9].map(at => like[Math.round(at * (like.length - 1))]);
    const mine = part / both;
    checks.push({
      iso3: 'JPN',
      indicator: 'employment_by_sector',
      category: kind,
      check: 'range',
      result: 'no_second_source',
      checked_by: ME,
      checked_on: FETCHED,
      note: `${(mine * 100).toFixed(1)}% of the branch works in ${missed === 'wholesale' ? 'wholesale' : missed === 'insurance' ? 'insurance' : 'law and accounting'}. In ${like.length} rich countries with a survey that counts both, eight of ten have ${(low * 100).toFixed(0)}% to ${(high * 100).toFixed(0)}%${mine < low || mine > high ? ', so Japan is outside of that' : ''}`,
    });
  }
}

/** What a worker adds in each kind of business against the average of the country, in accounts that tell the kinds apart. */
const middle = numbers => {
  const line = [...numbers].sort((a, b) => a - b);
  return (line[Math.floor((line.length - 1) / 2)] + line[Math.ceil((line.length - 1) / 2)]) / 2;
};
const perWorker = kind => {
  const rows = added.filter(({ category, source_id: from }) => category === kind && (from === 'eurostat_nama' || from === 'oecd_nasu'));
  const measured = rows.filter(({ quality }) => quality === 'measured');
  return middle((measured.length > 0 ? measured : rows).map(({ iso3, value }) => Number(value) / (people0.get(`${iso3}|${kind}`) || NaN)).filter(one => Number.isFinite(one) && one > 0));
};
for (const kinds of SUMS) {
  const rows = kinds.map(kind => ofJapan(added, kind));
  const sum = rows.reduce((total, { value }) => total + Number(value), 0);
  const weights = kinds.map(kind => now.get(`JPN|${kind}`) * perWorker(kind));
  const total = weights.reduce((a, b) => a + b, 0);
  rows.forEach((row, k) => facts.push({ ...row, value: String(Number(((sum * weights[k]) / total).toPrecision(5))) }));
}

const written = new Set(facts.map(({ indicator, category }) => `${indicator}|${category}`));
const before = new Map(all.filter(({ iso3 }) => iso3 === 'JPN').map(({ indicator, category, value }) => [`${indicator}|${category}`, value]));
await keep({
  by: ME,
  mine: ({ iso3, indicator, category }) => iso3 === 'JPN' && written.has(`${indicator}|${category}`),
  facts,
  checks,
  sources: [
    {
      source_id: 'japan_economic_census_2021',
      title: '2021 Economic Census for Business Activity, Tabulation Across Industries, Table 9-2: persons engaged by industry groups',
      publisher: 'Statistics Bureau of Japan and Ministry of Economy, Trade and Industry',
      url: TABLE,
      accessed: FETCHED,
      licence: 'CC BY 4.0 (the terms of e-Stat are compatible with it, and its numerical data may be used freely)',
    },
  ],
  methods: [
    {
      method_id: 'm_jobs_japan_split',
      title: 'Workers in wholesale, insurance and law firms in Japan',
      explanation:
        'Japan’s labour survey reaches us through the ILO with all of trade counted as shops, all of finance as banks, and nobody in law and accounting firms.\n\nJapan’s census of businesses counts the people in every place of work in 2021 and tells these kinds apart. We keep the size of trade, of finance and of professional services from the ILO, and split each with the census.\n\nThe census sorts businesses by a list of its own. We moved what the international list has elsewhere: wholesale and repair of cars go with shops, and insurance agents go with finance.',
      formula: 'share of a kind = share of the branch (ILO) * people in the kind / people in the branch (census)',
      inputs: 'employment_by_sector',
    },
  ],
  formulas: [
    {
      method_id: 'm_jobs_japan_split',
      formula_tex: String.raw`s_k = S \cdot \dfrac{p_k}{\sum_j p_j}`,
      where: 's_k: share of all workers who are in this kind of business | S: share of all workers who are in its branch | p: people that the census counts in a kind',
      numbers_tex: '',
      values: '',
    },
  ],
});
for (const { indicator, category, value } of facts) {
  console.log(indicator, category, before.get(`${indicator}|${category}`), '->', value);
}
for (const { category, note } of checks) {
  console.log(category, note);
}
