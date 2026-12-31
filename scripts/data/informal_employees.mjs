// Which part of the employees in each kind of work has a job without protection (informal), which a minimum wage by law hardly reaches.
// ILO: employees by nature of the job and occupation (ISCO-08 major groups), from the labour force surveys of each country.
// Only what a survey says. Countries without one stay empty, nothing is filled.
// Run: node scripts/data/informal_employees.mjs (RESUME=1 reuses the download in data/raw/informal_employees, DRY=1 writes nothing)
import { existsSync, mkdirSync, readFileSync } from 'node:fs';
import { gunzipSync } from 'node:zlib';
import { keep } from '../world/records.mjs';
import { parseLine, readTable } from './lib/csv.mjs';
import { curl } from './lib/download.mjs';

const READ = '2026-12-31';
const WHO = 'researcher-2';
const RAW = 'data/raw/informal_employees/';
const INDICATOR = 'informal_employees_by_isco';
const TABLE = 'EES_TEES_SEX_IFL_OCU_NB_A';
const OLDEST = 2012;
mkdirSync(RAW, { recursive: true });
if (!(process.env.RESUME === '1' && existsSync(RAW + 'table.csv.gz'))) {
  curl(['-sS', '-L', '--fail', '--max-time', '300', '-o', RAW + 'table.csv.gz', 'https://rplumber.ilo.org/data/indicator/?id=' + TABLE + '&lang=en&type=code&format=.csv.gz&channel=ilostat']);
}
const [head, ...lines] = gunzipSync(readFileSync(RAW + 'table.csv.gz')).toString('utf8').split('\n').filter(Boolean);
const at = Object.fromEntries(parseLine(head).map((name, i) => [name, i]));
const surveys = new Map();
for (const line of lines) {
  const cells = parseLine(line);
  const [, nature] = cells[at.classif1].match(/^IFL_NATURE_(TOTAL|INFORMAL|FORMAL)$/) ?? [];
  const [, group] = cells[at.classif2].match(/^OCU_ISCO08_(TOTAL|[0-9X])$/) ?? [];
  if (cells[at.sex] !== 'SEX_T' || !nature || !group || cells[at.obs_value] === '' || Number(cells[at.time]) < OLDEST) {
    continue;
  }
  const id = [cells[at.ref_area], cells[at.time], cells[at.source]].join('|');
  const survey = surveys.get(id) ?? { iso3: cells[at.ref_area], year: Number(cells[at.time]), name: cells[at.source], people: {}, unsure: new Set() };
  survey.people[nature + group] = Number(cells[at.obs_value]);
  if (cells[at.obs_status] === 'U') {
    survey.unsure.add(group);
  }
  surveys.set(id, survey);
}
const newest = new Map();
for (const survey of surveys.values()) {
  if (survey.people.TOTALTOTAL > 0 && survey.people.INFORMALTOTAL >= 0 && survey.year > (newest.get(survey.iso3)?.year ?? 0)) {
    newest.set(survey.iso3, survey);
  }
}
const known = new Set(readTable('data/taxonomy/countries.csv').map((row) => row.iso3));
const facts = [];
const checks = [];
const odd = [];
const near = (a, b) => Math.abs(a / b - 1) <= 0.02;
for (const { iso3, year, name, people, unsure } of [...newest.values()].filter((s) => known.has(s.iso3)).sort((a, b) => a.iso3.localeCompare(b.iso3))) {
  const all = (nature) => [...'0123456789X'].reduce((sum, group) => sum + (people[nature + group] ?? 0), 0);
  const adds = near(all('TOTAL'), people.TOTALTOTAL) && near(people.INFORMALTOTAL + (people.FORMALTOTAL ?? 0), people.TOTALTOTAL);
  if (!adds) {
    odd.push(iso3 + ' ' + year);
    continue;
  }
  const groups = [...'0123456789'].filter((group) => people['TOTAL' + group] > 0 && people['INFORMAL' + group] !== undefined && !unsure.has(group));
  for (const group of groups) {
    facts.push({ iso3, indicator: INDICATOR, category: group, value: String(Number((people['INFORMAL' + group] / people['TOTAL' + group]).toFixed(4))), unit: 'share', year: String(year), source_id: 'ilostat_informal_employees', locator: TABLE + ', ' + iso3 + ', ' + name + ', both sexes, informal over all, ISCO-08 major groups', quality: 'measured', method_id: 'm_informal_employees', note: '' });
  }
  if (groups.length === 0) {
    continue;
  }
  const look = { iso3, indicator: INDICATOR, category: '', second_source_id: '', second_value: '', difference_pct: '', second_year: '', compared_value: '', checked_by: WHO, checked_on: READ };
  checks.push({ ...look, check: 'total', result: 'agrees', note: 'Informal and formal employees add up to all, and the groups too, within 2%. Informal in all: ' + (100 * people.INFORMALTOTAL / people.TOTALTOTAL).toFixed(0) + '%' });
  checks.push({ ...look, check: 'second_source', result: 'no_second_source', note: 'Only the ILO’s table was read' });
}
console.log(new Set(facts.map((f) => f.iso3)).size, 'countries,', facts.length, 'facts, does not add up:', odd.join(' ') || 'none');
const sources = [{ source_id: 'ilostat_informal_employees', title: 'Employees by formal or informal job and occupation, from national labour force surveys', publisher: 'International Labour Organization (ILOSTAT)', url: 'https://ilostat.ilo.org/data/', accessed: READ, licence: 'CC BY 4.0' }];
const methods = [{ method_id: 'm_informal_employees', title: 'Employees in informal jobs, by kind of work', explanation: 'The employees in this kind of work whose job is informal, over all employees in it. The survey of each country counts both. The newest one since ' + OLDEST + ' counts. Numbers that the ILO calls unreliable are left out.\n\nWhat informal means\nEach country decides. In 46 of 54 countries it is asked whether the employer pays into social insurance, often also whether there is a written contract, paid holidays and paid sick leave (ILO for the Statistical Commission of the UN, 2022).\n\nWhat it is for\nWhere the employer doesn’t register a job, nobody sees whether it pays the minimum by law. That is our reading, not a finding of the survey. So the minimum can lie above what such work pays on average.', formula: 'informal employees / all employees in this kind of work', inputs: INDICATOR }];
const formulas = [{ method_id: 'm_informal_employees', formula_tex: 'i_k = \\frac{E^{\\mathrm{informal}}_k}{E_k}', where: 'i_k: part of the employees in kind of work k whose job is informal; E_k: all employees in it', numbers_tex: '', values: '' }];
if (process.env.DRY !== '1') {
  await keep({ by: WHO, mine: (row) => row.indicator === INDICATOR, facts, checks, sources, methods, formulas });
}
