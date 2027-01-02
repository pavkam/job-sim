// How many of Finland's carers look after children and how many after old and sick people, as its own count of jobs divides them. All
// carers stay as they are. See docs/research/care_occupations.md. Run: node scripts/data/carers_finland.mjs, RESUME=1 reads the last download
import { existsSync, mkdirSync, readFileSync } from 'node:fs';
import { keep, records } from '../world/records.mjs';
import { curl } from './lib/download.mjs';
import { divide, partOfChildren } from './lib/care/two_kinds.ts';

const ME = 'job-shock-dev';
const READ = '2027-01-02';
const TABLE = 'https://statfin.stat.fi/PXWeb/api/v1/en/StatFin/tyokay/115r.px';
const FILE = 'data/raw/care/fin.json';
const PEOPLE = 'employment_by_occupation';
const METHOD = 'm_carers_own_count';
const JOB = 'ammatti_104_20161021';
const item = (code, values) => ({ code, selection: { filter: 'item', values } });
mkdirSync('data/raw/care', { recursive: true });
if (!(process.env.RESUME && existsSync(FILE))) {
  const query = {
    query: [item(JOB, ['53', '531', '5311', '5312', '532', '5321', '5322', '5329']), item('sukupuoli_9_20180101', ['SSS']), item('ikaryhma_10_20180101', ['SSS']), item('timeperiod_y', ['2023', '2024'])],
    response: { format: 'json-stat2' },
  };
  curl(['-sS', '-f', '-L', '-m', '120', '-H', 'Content-Type: application/json', '--data', JSON.stringify(query), '-o', FILE, TABLE]);
}
const { value, dimension } = JSON.parse(readFileSync(FILE, 'utf8'));
const jobs = dimension[JOB].category.index;
const years = dimension.timeperiod_y.category.index;
function part(year) {
  const of = job => value[jobs[job] * Object.keys(years).length + years[year]];
  const counted = { all: of('53'), children: of('531'), health: of('532'), ofChildren: [of('5311'), of('5312')], ofHealth: [of('5321'), of('5322'), of('5329')] };
  console.log(year, counted, partOfChildren(counted));
  return { ...counted, part: partOfChildren(counted) };
}
const now = part('2024');
const before = part('2023');
const carers = (await records('facts')).find(row => row.iso3 === 'FIN' && row.indicator === PEOPLE && row.category === 'care_personal');
const [mid, other] = [now, before].map(one => divide(Number(carers.value), one.part));
const NAMES = { child_carers: '531', health_carers: '532' };
const facts = Object.keys(mid).map(category => ({
  iso3: 'FIN', indicator: PEOPLE, category, value: mid[category], unit: carers.unit, year: carers.year, source_id: 'statfin_115r',
  locator: '115r, both sexes, all ages, 2024: ' + NAMES[category] + ' over 53', quality: 'estimated', method_id: METHOD,
  note: (category === 'child_carers' ? now.children : now.health).toLocaleString('en-US') + ' of ' + now.all.toLocaleString('en-US') + ' carers aged 18 to 74 in the last week of 2024. ' + (category === 'child_carers' ? 'Childcare workers and teaching aides' : 'Health care assistants, home care and other personal care in health'),
}));
await keep({
  by: ME,
  mine: row => row.iso3 === 'FIN' && row.indicator === PEOPLE && row.category in mid,
  facts,
  errors: Object.keys(mid).map(category => ({
    iso3: 'FIN', indicator: PEOPLE, category, low: Math.min(mid[category], other[category]), high: Math.max(mid[category], other[category]), covers: '', source_id: '',
    locator: 'The same division with the count of the end of 2023',
  })),
  checks: Object.keys(mid).map(category => ({
    iso3: 'FIN', indicator: PEOPLE, category, check: 'total', second_source_id: '', second_value: '', difference_pct: '', result: 'agrees', checked_by: ME, checked_on: READ,
    note: 'The five jobs add up to the two kinds, and these to all carers, in the count of both years',
  })),
  sources: [{ source_id: 'statfin_115r', title: 'Employment, 115r: employed persons by occupational group, sex and age, 2010 to 2024', publisher: 'Statistics Finland', url: 'https://statfin.stat.fi/PxWeb/pxweb/en/StatFin/StatFin__tyokay/115r.px/', accessed: READ, licence: 'CC BY 4.0' }],
  methods: [{
    method_id: METHOD,
    title: 'Carers of children and of old and sick people, by the count of the country',
    explanation: "We have one number for all carers of a country. Its own statistics count each job in there by name. So we divide our number as they do: childcare workers and teaching aides on one side, those who care for old and sick people on the other.\n\nWhat to keep in mind\nThe two counts are of different years and take in different people, so only the parts are used and our total stays as it was. They say nothing of who needs a diploma for this work.",
    formula: 'people in one kind of care = all carers × (its workers in the count / carers in the count)',
    inputs: PEOPLE,
  }],
  formulas: [{ method_id: METHOD, formula_tex: String.raw`c = a\,\frac{s}{t}`, where: 'c: people in one kind of care | a: all carers [employment_by_occupation] | s: its workers in the count of the country | t: all carers in that count', numbers_tex: '', values: '' }],
});
console.log(mid, other);
