// Which care work the law closes, and how many people do it. Laws on children and laws on old and sick people differ, so the group of
// carers has two details: child_carers (ISCO 531) and health_carers (ISCO 532). A number goes in only where the law bars untrained
// people from most of that work itself. See docs/research/closed_work.md. Run: node scripts/data/carers.mjs
import { existsSync, mkdirSync } from 'node:fs';
import { keep, records } from '../world/records.mjs';
import { curl } from './lib/download.mjs';
import { readXlsx } from './lib/office.mjs';

const READ = '2026-12-31';
const WHO = 'researcher-1';
const RAW = 'data/raw/closed_work/';
const PEOPLE = 'employment_by_occupation';
const TRAINING = 'training_years_by_law';
const SPLIT = 'm_carers_split';
mkdirSync(RAW, { recursive: true });

/** The jobs of Japan's survey on pay in each detail, as in lib/jobs_of_japan.mjs. */
const JOBS = {
  child_carers: ['保育士'],
  health_carers: ['介護職員（医療・福祉施設等）', '訪問介護従事者', '看護助手', 'その他の保健医療サービス職業従事者'],
};
/** Full-time and part-time staff: the file, its number at e-Stat, and the column with how many tens of people a row stands for. */
const FILES = [
  { name: 'jpn_full.xlsx', id: '000040247854', column: 10 },
  { name: 'jpn_part.xlsx', id: '000040247973', column: 9 },
];

const plain = text => String(text ?? '').normalize('NFKC').replace(/\s+/g, '');
/** Tens of people in each detail, from the rows of both sexes together, which come before those of men. */
function counted({ name, id, column }) {
  if (!existsSync(RAW + name)) {
    curl(['-sS', '-L', '--fail', '--max-time', '300', '-o', RAW + name, 'https://www.e-stat.go.jp/stat-search/file-download?fileKind=4&statInfId=' + id]);
  }
  const people = new Map();
  for (const row of readXlsx(RAW + name)) {
    const job = plain(row[1]).replace(/^男女計/, '');
    if (/^男/.test(job)) {
      break;
    }
    if (Number(row[column]) > 0) {
      people.set(job, Number(row[column]));
    }
  }
  return Object.fromEntries(Object.entries(JOBS).map(([detail, jobs]) => [
    detail,
    jobs.reduce((all, job) => {
      if (!people.has(plain(job))) {
        throw new Error(name + ' has no row ' + job);
      }
      return all + people.get(plain(job));
    }, 0),
  ]));
}
const partOfChildren = list => {
  const of = detail => list.reduce((all, one) => all + one[detail], 0);
  return of('child_carers') / (of('child_carers') + of('health_carers'));
};
const surveys = FILES.map(counted);
const children = partOfChildren(surveys);
const [low, high] = surveys.map(one => partOfChildren([one])).sort((a, b) => a - b);

const carers = (await records('facts')).find(row => row.iso3 === 'JPN' && row.indicator === PEOPLE && row.category === 'care_personal');
if (carers === undefined) {
  throw new Error('Japan has no number of carers');
}
const round = value => Number(value.toFixed(6));
const share = (detail, part, ends) => ({
  fact: {
    iso3: 'JPN', indicator: PEOPLE, category: detail, value: round(Number(carers.value) * part), unit: carers.unit, year: carers.year,
    source_id: 'japan_wage_structure', locator: 'Table 1 by small occupation group, full-time (statInfId ' + FILES[0].id + ') and part-time (' + FILES[1].id + '), number of workers: ' + JOBS[detail].join(', '),
    quality: 'estimated', method_id: SPLIT, note: (100 * part).toFixed(1) + '% of all carers. The survey counts employees of firms from 10 workers',
  },
  error: {
    iso3: 'JPN', indicator: PEOPLE, category: detail, low: round(Number(carers.value) * ends[0]), high: round(Number(carers.value) * ends[1]), covers: '', source_id: '',
    locator: 'The same division with full-time staff alone and with part-time staff alone',
  },
});
const shares = [share('child_carers', children, [low, high]), share('health_carers', 1 - children, [1 - high, 1 - low])];
const closed = {
  iso3: 'JPN', indicator: TRAINING, category: 'child_carers', value: 0, unit: 'years', year: 2026, source_id: 'jpn_nursery_standards',
  locator: 'Articles 33 and 95 to 97: a nursery counts registered nursery carers, two thirds at least', quality: 'measured', method_id: 'm_training_by_law',
  note: 'Closed: a nursery carer is registered after a school of two years or an exam, which somebody can take after two or five years of work in a home for children (Child Welfare Act, Article 18-6; its rules, Articles 6-2-3 and 6-9). Helpers beside them need no paper',
};

const own = (category, indicator, note) => ({
  iso3: 'JPN', indicator, category, check: indicator === PEOPLE ? 'total' : 'source_reread', second_source_id: '', second_value: '', difference_pct: '', result: 'no_second_source', checked_by: WHO, checked_on: READ, note,
});
await keep({
  by: WHO,
  mine: row => ['child_carers', 'health_carers'].includes(row.category) && [PEOPLE, TRAINING].includes(row.indicator),
  facts: [...shares.map(one => one.fact), closed],
  errors: shares.map(one => one.error),
  checks: [
    ...shares.map(one => own(one.fact.category, PEOPLE, 'The two add up to all carers of the country')),
    own('child_carers', TRAINING, 'The law itself, read at the legal database of the state'),
  ],
  sources: [
    { source_id: 'jpn_nursery_standards', title: 'Standards for the equipment and running of child welfare institutions, in Japanese', publisher: 'Government of Japan, e-Gov', url: 'https://laws.e-gov.go.jp/api/1/lawdata/323M40000100063', accessed: READ, licence: 'quoted for single figures from a law or an official report' },
  ],
  methods: [
    {
      method_id: SPLIT,
      title: 'Carers of children and carers of old and sick people',
      explanation: 'Statistics count all carers together, but laws treat them differently. So we divide them as a second survey of the country does, one that asks companies for each job by name.\n\nWhat to keep in mind\nThe second survey leaves out small companies and families that hire somebody. Which job belongs to which kind of care is our judgement.',
      formula: 'people in one kind of care = all carers × (its workers in the survey of companies / carers in that survey)',
      inputs: PEOPLE,
    },
  ],
  formulas: [
    { method_id: SPLIT, formula_tex: String.raw`c = a\,\frac{s}{t}`, where: 'c: people in one kind of care | a: all carers [employment_by_occupation] | s: its workers in the survey of companies | t: carers in that survey', numbers_tex: '', values: '' },
  ],
});
console.log(shares.map(one => [one.fact.category, one.fact.value, one.error.low, one.error.high].join(' ')).join('\n'));
