// The second look at four tables that come from the labour force surveys that the ILO collects, by somebody who did not enter them: who works in
// each kind of household, who has an informal job, whom the state employs, and who works on farms. Reads the tables anew, works every number out
// again from the survey that its record names, and holds it against the other surveys of the same country. How far apart is too far was set
// before anything was compared. Writes checks, no facts. Few-people counts and those that the ILO calls unreliable are marked too.
// Run: node scripts/data/check_ilo_surveys.mjs (RESUME=1 reuses the downloads in data/raw/check_ilo, DRY=1 writes nothing)
import { existsSync, mkdirSync, readFileSync } from 'node:fs';
import { gunzipSync } from 'node:zlib';
import { keep, records } from '../world/records.mjs';
import { parseLine } from './lib/csv.mjs';
import { curl } from './lib/download.mjs';
import { median } from './lib/fill.mjs';

const WHO = 'researcher-1';
const READ = '2026-12-31';
const RAW = 'data/raw/check_ilo';
/** The records have four digits. */
const ROUNDED = 0.00051;
/** All four are shares of people. */
const APART = 0.15;
const FEWEST = 2;
const FIRST = 2012;
/** Closed places kept people from work in that year. */
const CLOSED = 2020;
const HOUSEHOLD = { alone: 'O', couple: 'C', couple_children: 'K', parent_alone: 'L', wider: 'E' };
const STATUS = { employees: ['1'], employers: ['2'], alone: ['3', '4'], helping: ['5'] };

const over = (part, all) => (part === undefined || !(all > 0) ? undefined : part / all);
const LOOKS = [
  {
    fact: 'at_work_by_household_kind', source: 'ilo_household_work', table: 'GED_PEPR_SEX_HHT_CHL_RT_A',
    wants: ({ sex, classif1, classif2 }) => sex !== 'SEX_T' && classif1.startsWith('HHT_AGGREGATE_') && classif2 === 'CHL_AGET6_TOTAL',
    key: ({ sex, classif1 }) => sex.slice(4) + classif1.slice(14),
    survey: /, (\w{2}:\d+), SEX_/,
    of: (at, category) => {
      const [sex, kind] = category.split('|');
      const own = (sex === 'women' ? 'F' : 'M') + HOUSEHOLD[kind];
      return { keys: [own], value: over(at(own), 100) };
    },
  },
  {
    fact: 'informal_employees_by_isco', source: 'ilostat_informal_employees', table: 'EES_TEES_SEX_IFL_OCU_NB_A',
    wants: ({ sex, classif2 }) => sex === 'SEX_T' && classif2.startsWith('OCU_ISCO08_'),
    key: ({ classif1, classif2 }) => classif1.slice(11) + classif2.slice(11),
    survey: /, (\w{2}:\d+), both sexes/,
    of: (at, group) => ({ keys: ['INFORMAL' + group, 'TOTAL' + group], value: over(at('INFORMAL' + group), at('TOTAL' + group)) }),
  },
  {
    fact: 'state_employed_by_isic', source: 'ilostat_state_employs', table: 'EMP_TEMP_SEX_ECO_INS_NB_A',
    wants: ({ sex, classif1 }) => sex === 'SEX_T' && classif1.startsWith('ECO_ISIC4_'),
    key: ({ classif1, classif2 }) => classif2.slice(11) + classif1.slice(10),
    survey: /, (\w{2}:\d+), both sexes/,
    // Where nobody of a section works for the state, the table has no row for it.
    of: (at, section) => ({ keys: ['PUB' + section, 'TOTAL' + section], value: at('TOTAL' + section) === undefined ? undefined : over(at('PUB' + section) ?? 0, at('TOTAL' + section)) }),
  },
  {
    fact: 'farm_workers_by_status', source: 'ilo_farm_status', table: 'EMP_TEMP_SEX_STE_ECO_NB_A',
    wants: ({ sex, classif1, classif2 }) => sex === 'SEX_T' && classif1.startsWith('STE_ICSE93_') && classif2 === 'ECO_AGGREGATE_AGR',
    key: ({ classif1 }) => classif1.slice(11),
    survey: /, (\w{2}:\d+), ECO_/,
    of: (at, status) => {
      const sum = keys => keys.reduce((all, key) => all + (at(key) ?? 0), 0);
      const own = STATUS[status];
      return { keys: own, value: own.some(key => at(key) !== undefined) ? over(sum(own), sum(['1', '2', '3', '4', '5'])) : undefined };
    },
  },
];

mkdirSync(RAW, { recursive: true });
/** place|year|survey -> what the table has for it, only the rows that the look needs. */
function surveysOf({ table, wants, key }) {
  const path = `${RAW}/${table}.csv.gz`;
  if (process.env.RESUME !== '1' || !existsSync(path)) {
    curl(['-sS', '-L', '--fail', '-m', '280', '-o', path, `https://rplumber.ilo.org/data/indicator/?id=${table}&lang=en&type=code&format=.csv.gz&channel=ilostat&timefrom=2010`]);
  }
  const [head, ...lines] = gunzipSync(readFileSync(path)).toString('utf8').split('\n').filter(Boolean);
  const names = parseLine(head);
  const found = new Map();
  for (const line of lines) {
    const row = Object.fromEntries(parseLine(line).map((cell, place) => [names[place], cell]));
    if (row.obs_value === '' || !wants(row)) {
      continue;
    }
    const id = [row.ref_area === 'KOS' ? 'XKX' : row.ref_area, row.time, row.source].join('|');
    const survey = found.get(id) ?? { numbers: new Map(), unsure: new Set() };
    survey.numbers.set(key(row), Number(row.obs_value));
    if (row.obs_status === 'U') {
      survey.unsure.add(key(row));
    }
    found.set(id, survey);
  }
  return found;
}

const facts = Map.groupBy(await records('facts'), ({ indicator, source_id: source, quality }) => `${indicator}|${source}|${quality}`);
const checks = [];
for (const look of LOOKS) {
  const surveys = surveysOf(look);
  const ofPlace = Map.groupBy(surveys.keys(), id => id.slice(0, 3));
  const read = (id, category) => {
    const survey = surveys.get(id);
    const { keys, value } = survey ? look.of(key => survey.numbers.get(key), category) : { keys: [], value: undefined };
    return { value, unsure: keys.some(key => survey.unsure.has(key)) };
  };
  for (const { iso3, category, value, year, locator } of facts.get(`${look.fact}|${look.source}|measured`) ?? []) {
    const here = [iso3, year, look.survey.exec(locator)?.[1]].join('|');
    const again = read(here, category);
    const isSame = again.value !== undefined && Math.abs(again.value - Number(value)) <= ROUNDED;
    const base = { iso3, indicator: look.fact, category, second_source_id: '', second_value: '', difference_pct: '', checked_by: WHO, checked_on: READ };
    checks.push({
      ...base, check: 'recalculated', result: isSame ? 'agrees' : 'differs_open',
      note: isSame ? 'Read anew at the ILO and worked out again from the survey that the record names, with a script of its own' : `Read anew at the ILO, the survey that the record names gives ${again.value?.toFixed(4) ?? 'nothing'}`,
    });
    const others = ofPlace.get(iso3)?.filter(id => id !== here && Number(id.split('|')[1]) >= FIRST && Number(id.split('|')[1]) !== CLOSED).map(id => read(id, category)).filter(one => one.value !== undefined && !one.unsure).map(one => one.value) ?? [];
    const middle = others.length >= FEWEST ? median(others) : undefined;
    if (again.unsure) {
      checks.push({ ...base, check: 'range', result: 'differs_open', note: 'The ILO marks it as unreliable, since few people were asked' });
    } else if (middle !== undefined && Math.abs(Number(value) - middle) > APART) {
      checks.push({ ...base, check: 'range', result: 'differs_open', note: `The middle of the ${others.length} other surveys of this country since ${FIRST} is ${(100 * middle).toFixed(0)}%. So it may stand on few people, or something changed in the survey` });
    }
  }
}
console.log([...Map.groupBy(checks, one => `${one.indicator} ${one.check} ${one.result}`)].map(([kind, list]) => `${kind} ${list.length}`).join('\n'));
for (const [kind, list] of Map.groupBy(checks.filter(one => one.result !== 'agrees'), one => `${one.indicator} ${one.check}`)) {
  console.log(kind, [...Map.groupBy(list, one => one.iso3)].map(([iso3, own]) => `${iso3} ${own.map(one => one.category).join(' ')}`).join(', '));
}
if (process.env.DRY !== '1') {
  await keep({ by: WHO, mine: () => false, checks });
}
