// Whom the state employs, by section of the list of industries (ISIC rev. 4): teachers, nurses, the police.
// ILO: people at work by industry and by public or private employer, from the labour force surveys of each country.
// Only what a survey says. Countries without one stay empty, nothing is filled.
// A survey that has the state as the employer of most people in shops has mixed something up, and an older one is taken. So Montenegro's
// public_sector_share is mended here as well, Bhutan's guess gives way to its survey, and what is worked out from the two follows.
// Run: node scripts/data/state_employs.mjs (RESUME=1 reuses the download in data/raw/state_employs, DRY=1 writes nothing)
import { existsSync, mkdirSync, readFileSync } from 'node:fs';
import { gunzipSync } from 'node:zlib';
import { keep, records } from '../world/records.mjs';
import { parseLine, readTable } from './lib/csv.mjs';
import { curl } from './lib/download.mjs';
import { median } from './lib/fill.mjs';

const READ = '2026-12-31';
const WHO = 'researcher-2';
const RAW = 'data/raw/state_employs/';
const INDICATOR = 'state_employed_by_isic';
const ALL = 'public_sector_share';
const TABLE = 'EMP_TEMP_SEX_ECO_INS_NB_A';
const SHOPS = 0.4;
mkdirSync(RAW, { recursive: true });
if (!(process.env.RESUME === '1' && existsSync(RAW + 'table.csv.gz'))) {
  curl(['-sS', '-L', '--fail', '--max-time', '300', '-o', RAW + 'table.csv.gz', 'https://rplumber.ilo.org/data/indicator/?id=' + TABLE + '&lang=en&type=code&format=.csv.gz&channel=ilostat&timefrom=2012']);
}
const [head, ...lines] = gunzipSync(readFileSync(RAW + 'table.csv.gz')).toString('utf8').split('\n').filter(Boolean);
const at = Object.fromEntries(parseLine(head).map((name, i) => [name, i]));
const surveys = new Map();
for (const line of lines) {
  const cells = parseLine(line);
  const [, section] = cells[at.classif1].match(/^ECO_ISIC4_(TOTAL|[A-UX])$/) ?? [];
  const [, employer] = cells[at.classif2].match(/^INS_SECTOR_(TOTAL|PUB|PRI|X)$/) ?? [];
  if (cells[at.sex] !== 'SEX_T' || !section || !employer || cells[at.obs_value] === '') {
    continue;
  }
  const id = [cells[at.ref_area], cells[at.time], cells[at.source]].join('|');
  const survey = surveys.get(id) ?? { iso3: cells[at.ref_area], year: Number(cells[at.time]), name: cells[at.source], people: {}, unsure: new Set() };
  survey.people[employer + section] = Number(cells[at.obs_value]);
  if (cells[at.obs_status] === 'U' && ['TOTAL', 'PUB'].includes(employer)) {
    survey.unsure.add(section);
  }
  surveys.set(id, survey);
}
const part = ({ people }, section) => (people['TOTAL' + section] > 0 ? (people['PUB' + section] ?? 0) / people['TOTAL' + section] : undefined);
const near = (a, b, most) => Math.abs(a / b - 1) <= most;
/** X: nobody knows for whom they work. Sections with too few people are held back, so their sum may fall a little short. */
const adds = ({ people }) => near(['PUB', 'PRI', 'X'].reduce((sum, employer) => sum + (people[employer + 'TOTAL'] ?? 0), 0), people.TOTALTOTAL, 0.02) && near([...'ABCDEFGHIJKLMNOPQRSTUX'].reduce((sum, section) => sum + (people['PUB' + section] ?? 0), 0), people.PUBTOTAL, 0.06);
const known = new Set(readTable('data/taxonomy/countries.csv').map((row) => row.iso3));
/** Surveys of a country that are wrong in every year, by a second source. */
const WRONG = { AUT: 'the state pays most of all pay in education, and the survey has it employ hardly anybody there' };
const refused = Object.entries(WRONG).map(([iso3, why]) => iso3 + ': ' + why);
const chosen = new Map();
for (const survey of [...surveys.values()].sort((a, b) => b.year - a.year)) {
  if (!known.has(survey.iso3) || survey.iso3 in WRONG || chosen.has(survey.iso3) || !['O', 'P', 'Q'].every((s) => part(survey, s) !== undefined)) {
    continue;
  }
  const why = !(part(survey, 'O') >= 0.1) ? 'hardly anybody in public administration works for the state' : part(survey, 'G') > SHOPS ? 'the state employs ' + (100 * part(survey, 'G')).toFixed(0) + '% in shops' : adds(survey) ? '' : 'the parts don’t add up';
  if (why) {
    refused.push(survey.iso3 + ' ' + survey.year + ': ' + why);
    continue;
  }
  chosen.set(survey.iso3, survey);
}
const recorded = new Map((await records('facts')).filter((f) => f.indicator === ALL).map((f) => [f.iso3, f]));
const facts = [];
const checks = [];
const other = [];
for (const [iso3, survey] of [...chosen].sort(([a], [b]) => a.localeCompare(b))) {
  const look = { iso3, indicator: INDICATOR, category: '', second_source_id: '', second_value: '', difference_pct: '', second_year: '', compared_value: '', checked_by: WHO, checked_on: READ };
  const where = TABLE + ', ' + iso3 + ', ' + survey.name + ', both sexes, public over all, ISIC rev. 4 sections';
  for (const section of [...'ABCDEFGHIJKLMNOPQRSTU'].filter((s) => part(survey, s) !== undefined && !survey.unsure.has(s))) {
    facts.push({ iso3, indicator: INDICATOR, category: section, value: String(Number(part(survey, section).toFixed(4))), unit: 'share', year: String(survey.year), source_id: 'ilostat_state_employs', locator: where, quality: 'measured', method_id: 'm_state_employs', note: '' });
  }
  const all = survey.people.PUBTOTAL / survey.people.TOTALTOTAL;
  checks.push({ ...look, check: 'total', result: 'agrees', note: 'The sections add up to all whom the state employs, ' + (100 * all).toFixed(1) + '% of all at work, within 6%. Sections with too few people are held back' });
  const odd = part(survey, 'O') < 0.5 ? 'Only ' + (100 * part(survey, 'O')).toFixed(0) + '% of those in public administration' : '';
  checks.push({ ...look, check: 'range', result: odd ? 'differs_open' : 'agrees', note: odd ? odd + ' work for the state in this survey, far fewer than elsewhere. We did not find out how it asks' : 'Most people in public administration work for the state, and few of those in shops do' });
  checks.push({ ...look, check: 'second_source', result: 'no_second_source', note: 'Only the ILO’s table was read' });
  const ours = Number(recorded.get(iso3)?.value);
  if (Math.abs(ours - all) > 0.01) {
    other.push(iso3 + ' ' + survey.year + ' ' + (100 * all).toFixed(1) + ', ours ' + recorded.get(iso3).year + ' ' + (100 * ours).toFixed(1));
  }
}
// Austria in the accounts: what the state pays its own staff, over all pay, in education and in all. The survey can't be right beside it.
const YEAR = '2024';
function account(name, query) {
  const file = RAW + name + '.csv';
  if (!(process.env.RESUME === '1' && existsSync(file))) {
    curl(['-sS', '-L', '--fail', '--max-time', '120', '-o', file, 'https://ec.europa.eu/eurostat/api/dissemination/sdmx/2.1/data/' + query + '?format=SDMX-CSV&startPeriod=' + YEAR + '&endPeriod=' + YEAR]);
  }
  const [names, ...rows] = readFileSync(file, 'utf8').trim().split(/\r?\n/).map(parseLine);
  return (column, code) => Number(rows.find((row) => row[names.indexOf(column)] === code)[names.indexOf('OBS_VALUE')]);
}
const byState = account('austria_state', 'gov_10a_exp/A.MIO_EUR.S13.GF09+TOTAL.D1.AT');
const byAll = account('austria_all', 'nama_10_a64/A.CP_MEUR.P85+TOTAL.D1.AT');
const [ofSchools, ofAll] = [byState('cofog99', 'GF09') / byAll('nace_r2', 'P85'), byState('cofog99', 'TOTAL') / byAll('nace_r2', 'TOTAL')];
if (!(ofSchools > 0.5)) {
  throw new Error('The accounts no longer say that Austria’s survey is wrong');
}
const said = Number(recorded.get('AUT').value);
checks.push({ iso3: 'AUT', indicator: ALL, category: '', check: 'second_source', result: 'differs_open', second_source_id: 'eurostat_cofog', second_value: ofAll.toFixed(4), second_year: YEAR, compared_value: '', difference_pct: (100 * (ofAll / said - 1)).toFixed(1), checked_by: WHO, checked_on: READ, note: 'Pay of the state’s own staff over all pay (gov_10a_exp, nama_10_a64), so not people. But in education the state pays ' + (100 * ofSchools).toFixed(0) + '% of all pay, and the survey has it employ 7% of the people there. The survey misses most of the state’s staff, and we did not find out why' });
/** Where the state's part of all work is mended too, and why. */
const MENDED = {
  MNE: 'The surveys of 2022 to 2024 have the state as the employer of more than 80% of all at work, also in shops. That can’t be, so this is the last one before',
  BTN: 'In the survey of 2025 hardly anybody in public administration works for the state, so this is the one before',
};
for (const [iso3, note] of Object.entries(MENDED)) {
  const { people, name, year } = chosen.get(iso3);
  const row = { iso3, indicator: ALL, category: '' };
  facts.push({ ...row, value: String(Number((people.PUBTOTAL / people.TOTALTOTAL).toFixed(4))), unit: 'share', year: String(year), source_id: 'ilostat_state_employs', locator: TABLE + ', ' + iso3 + ', ' + name + ', both sexes, public over all', quality: 'measured', method_id: '', note });
  checks.push({ ...row, second_source_id: '', second_value: '', difference_pct: '', second_year: '', compared_value: '', checked_by: WHO, checked_on: READ, check: 'range', result: 'no_second_source', note: 'The state employs ' + (100 * part(chosen.get(iso3), 'G')).toFixed(0) + '% in shops and ' + (100 * part(chosen.get(iso3), 'O')).toFixed(0) + '% in public administration in this survey, as it should be. No second source' });
}
// The guesses that take the middle of similar countries, and the world, which is the average of all. They follow when one of those changes.
const places = new Map(readTable('data/taxonomy/countries.csv').map((row) => [row.iso3, row]));
const parts = new Map([...recorded, ...facts.filter((f) => f.indicator === ALL).map((f) => [f.iso3, f])]);
const measured = [...parts.values()].filter((f) => f.quality === 'measured' && places.has(f.iso3));
const follow = (f, value, locator) => {
  if (Math.abs(value - Number(f.value)) > 2e-6) {
    const now = { ...f, value: value.toFixed(6), locator };
    facts.push(now);
    parts.set(f.iso3, now);
    checks.push({ iso3: f.iso3, indicator: ALL, category: '', second_source_id: '', second_value: '', difference_pct: '', second_year: '', compared_value: '', checked_by: WHO, checked_on: READ, check: 'range', result: 'no_second_source', note: 'Worked out again from our own numbers after two of them were mended' });
  }
};
for (const f of [...parts.values()].filter((row) => row.method_id === 'm_fill_cluster_median')) {
  const own = places.get(f.iso3);
  const alike = (level) => measured.filter(({ iso3 }) => places.get(iso3).income_level === own.income_level && (level === 'income' || places.get(iso3).region === own.region));
  const level = ['income+region', 'income'].find((l) => alike(l).length >= 3);
  follow(f, median(alike(level).map((d) => Number(d.value))), 'median of ' + alike(level).length + ' countries (' + level + ') of EMP_TEMP_SEX_AGE_INS_NB_A');
}
const jobs = new Map((await records('facts')).filter((f) => f.indicator === 'employment' && !f.category).map((f) => [f.iso3, Number(f.value)]));
const counted = [...parts.values()].filter(({ iso3 }) => iso3 !== 'WLD' && jobs.has(iso3));
const total = (of) => counted.reduce((sum, f) => sum + of(f), 0);
follow(parts.get('WLD'), total((f) => Number(f.value) * jobs.get(f.iso3)) / total((f) => jobs.get(f.iso3)), 'mean of ' + counted.length + ' countries weighted by employment (' + counted.filter((f) => f.quality === 'measured').length + ' of them published, the rest our estimates)');
console.log(chosen.size, 'countries,', facts.length, 'facts; refused:', refused.join('; '));
console.log('not the same as', ALL + ':', other.join('; '));
console.log('open:', checks.filter((c) => c.result === 'differs_open').map((c) => c.iso3).join(' '), 'mended', facts.filter((f) => f.indicator === ALL).map((f) => f.iso3 + ' ' + f.value + ' ' + f.year).join(', '));
const sources = [{ source_id: 'ilostat_state_employs', title: 'People at work by industry and by public or private employer, from national labour force surveys', publisher: 'International Labour Organization (ILOSTAT)', url: 'https://ilostat.ilo.org/data/', accessed: READ, licence: 'CC BY 4.0' }];
const methods = [{ method_id: 'm_state_employs', title: 'Whom the state employs, by industry', explanation: 'The people in this industry whose employer is the state, over all people at work in it. The survey of each country asks for both. The newest one since 2012 counts. Numbers that the ILO calls unreliable are left out.\n\nWho doesn’t say\nWhere the survey doesn’t know the employer, we count the person as not employed by the state. In Uganda that is more than three of four at work, but in public administration it is less than one in ten everywhere.\n\nWhat it is for\nThe state sets the pay of the people it employs. Where it only pays the bill, a company or a charity sets it.\n\nWhat was left out\nSurveys in which hardly anybody in public administration works for the state, or in which it employs more than ' + 100 * SHOPS + '% of the people in shops. There something was mixed up, and we take an older one. Austria is left out as a whole: the state pays most of the pay in its schools, and its survey has the state employ hardly anybody there.\n\nLimits\nPeople say themselves who employs them. A teacher at a church school that the state pays can be counted either way.', formula: 'people employed by the state / all people at work in this industry', inputs: INDICATOR }];
const formulas = [{ method_id: 'm_state_employs', formula_tex: 'g_s = \\frac{N^{\\mathrm{state}}_s}{N_s}', where: 'g_s: part of the people in industry s whom the state employs; N_s: all people at work in it', numbers_tex: '', values: '' }];
if (process.env.DRY !== '1') {
  await keep({ by: WHO, mine: (row) => row.indicator === INDICATOR || (row.indicator === ALL && facts.some((f) => f.indicator === ALL && f.iso3 === row.iso3)), facts, checks, sources, methods, formulas });
}
