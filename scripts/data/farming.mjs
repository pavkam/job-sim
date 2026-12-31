// Who works on the farms of a country, how much of their crop farm households eat themselves, and how much capital stands behind each worker.
// Run: node scripts/data/farming.mjs (RESUME=1 reuses the downloads in data/raw/farming)
import { execFileSync } from 'node:child_process';
import { mkdirSync } from 'node:fs';
import { gunzipSync } from 'node:zlib';
import { parseLine, quote } from './lib/csv.mjs';
import { pdfText } from './lib/pdf.mjs';
import { curl } from './lib/download.mjs';
import { existsSync, readFileSync, readTable, readdirSync, save, writeFileSync } from './lib/tables.mjs';

const READ = '2026-12-30';
const WHO = 'researcher-2';
const RAW = 'data/raw/farming/';
mkdirSync(RAW, { recursive: true });
const fetchTo = (url, file) => {
  if (!(process.env.RESUME === '1' && existsSync(RAW + file))) {
    curl(['-sS', '-L', '--fail', '--max-time', '500', '-A', 'Mozilla/5.0 (data research)', '-o', RAW + file, url]);
  }
  return RAW + file;
};
const round = (x, n = 4) => Number(x.toPrecision(n));
const COUNTRIES = new Set(readTable('data/taxonomy/countries.csv').map((c) => c.iso3).filter((c) => c !== 'WLD'));
const facts = [];
const checks = [];
const check = (iso, indicator, category, kind, source, second, difference, result, note, year = '', compared = '') =>
  checks.push([iso, indicator, category, kind, source, second, difference, result, WHO, READ, note, year, compared]);
const table = (path, keep) => {
  const [head, ...lines] = readFileSync(path, 'utf8').replace(/^\uFEFF/, '').trim().split(/\r?\n/);
  const names = parseLine(head);
  return lines.filter(keep).map((l) => Object.fromEntries(parseLine(l).map((x, i) => [names[i], x])));
};
// The FAO's bulk files are zipped.
const unzip = (code, name) => {
  fetchTo('https://bulks-faostat.fao.org/production/' + name + '_E_All_Data_(Normalized).zip', code + '.zip');
  mkdirSync(RAW + code, { recursive: true });
  execFileSync('unzip', ['-qo', RAW + code + '.zip', '-d', RAW + code]);
  return RAW + code + '/' + readdirSync(RAW + code).find((f) => f.includes('Normalized'));
};

// ---- who works there
const STATUS = ['employees', 'employers', 'alone', 'helping'];
const CLASS = { 1: 'employees', 2: 'employers', 3: 'alone', 4: 'alone', 5: 'helping', 6: 'unclear', TOTAL: 'total' };
const ilo = {};
const [ih, ...ir] = gunzipSync(readFileSync(fetchTo('https://rplumber.ilo.org/data/indicator/?id=EMP_TEMP_SEX_STE_ECO_NB_A&format=.csv.gz&timefrom=2010', 'ilo_status.csv.gz'))).toString('utf8').trim().split(/\r?\n/);
const at = Object.fromEntries(parseLine(ih).map((h, i) => [h, i]));
for (const line of ir) {
  if (line.includes('SEX_T,STE_ICSE93_') && line.includes('ECO_AGGREGATE_AGR')) {
    const r = parseLine(line);
    const iso = r[at.ref_area] === 'KOS' ? 'XKX' : r[at.ref_area];
    if (r[at.obs_value] && COUNTRIES.has(iso)) {
      const by = ((ilo[iso] ??= {})[r[at.time] + '|' + r[at.source]] ??= {});
      const part = CLASS[r[at.classif1].slice(11)];
      by[part] = (by[part] ?? 0) + Number(r[at.obs_value]);
    }
  }
}
const known = (v) => STATUS.reduce((a, k) => a + (v[k] ?? 0), 0);
const labourSurvey = (key) => /\|B[AX]:/.test(key);
const clean = (v) => v.total > 0 && v.employees !== undefined && (v.unclear ?? 0) <= 0.05 * v.total && known(v) + (v.unclear ?? 0) >= 0.98 * v.total;
const usable = (v) => v.total > 0 && v.employees !== undefined && known(v) >= 0.67 * v.total;
const skipped = [];
const status = {};
for (const [iso, by] of Object.entries(ilo)) {
  const keys = Object.keys(by).sort().reverse();
  const recent = keys.filter((k) => k >= '2015');
  const key = recent.find((k) => labourSurvey(k) && clean(by[k])) ?? recent.find((k) => clean(by[k])) ?? recent.find((k) => usable(by[k])) ?? keys.find((k) => clean(by[k]));
  if (!key) {
    skipped.push(iso);
    continue;
  }
  const v = by[key];
  const total = known(v);
  status[iso] = { key, newest: keys[0], left: 1 - total / v.total, shares: Object.fromEntries(STATUS.filter((k) => v[k] !== undefined).map((k) => [k, v[k] / total])) };
}
// India: the ILO has the day labourers among those who work for themselves. India's own table keeps them apart.
const plfs = await pdfText(fetchTo('https://mospi.gov.in/uploads/publications_reports/publications_reports1780040415321_0624fb13-fb47-40bc-b470-7c7e9635c3ef_PLFS_2025_F_REV_29052026.pdf', 'plfs_2025.pdf'));
const text = Array.isArray(plfs) ? plfs.join('\n') : String(plfs);
const from = text.lastIndexOf('all-India rural+urban persons', text.lastIndexOf('01-03 (agriculture) 51.3'));
const row = /01-03 \(agriculture\) ([\d.]+) ([\d.]+) ([\d.]+) ([\d.]+) ([\d.]+) 100\.0/.exec(text.slice(from, from + 1200));
if (from < 0 || !row) {
  throw new Error('Table 20 of India not found');
}
const [own, helping, self, regular, casual] = row.slice(1).map((x) => Number(x) / 100);
if (Math.abs(own + helping - self) > 0.0015 || Math.abs(self + regular + casual - 1) > 0.0015) {
  throw new Error('Table 20 of India does not add up');
}
const india = status.IND.shares;
const employers = known(ilo.IND[status.IND.key]) > 0 ? india.employers : 0;
for (const [k, value, quality, note] of [
  ['employees', regular + casual, 'measured', 'Regular pay ' + (100 * regular).toFixed(1) + '% and day labour ' + (100 * casual).toFixed(1) + '%. The ILO shows ' + (100 * india.employees).toFixed(1) + '% for the same survey, since it leaves the day labourers among those who work for themselves'],
  ['helping', helping, 'measured', 'Helpers in the business of the household'],
  ['employers', employers, 'estimated', "The survey's table has employers and people on their own together. The employers are the ILO's share from the same survey"],
  ['alone', own - employers, 'estimated', "The survey's table has employers and people on their own together. The employers are the ILO's share from the same survey, the rest is here"],
]) {
  facts.push(['IND', 'farm_workers_by_status', k, round(value), 'share', '2025', 'mospi_plfs_2025', 'Table (20), all-India rural+urban persons, 01-03 (agriculture), usual status (ps+ss)', quality, 'm_farm_status', note]);
  if (k === 'employers') {
    check('IND', 'farm_workers_by_status', k, 'range', '', '', '', 'no_second_source', "It is the ILO's own share, so the ILO can't check it");
    continue;
  }
  check('IND', 'farm_workers_by_status', k, 'second_source', 'ilo_farm_status', round(india[k]), round(100 * (india[k] / value - 1), 3), Math.abs(india[k] - value) < 0.05 ? 'agrees' : 'differs_explained', 'The ILO reads the same survey, but has the day labourers among those who work for themselves: its share of them and of employers, ' + (100 * (india.alone + india.employers)).toFixed(1) + '%, is what the survey has for them (' + (100 * own).toFixed(1) + '%) and for day labour (' + (100 * casual).toFixed(1) + '%) together', status.IND.key.slice(0, 4));
}
// Eurostat publishes employees by industry from the surveys of its members.
const ISO = { BE: 'BEL', BG: 'BGR', CZ: 'CZE', DK: 'DNK', DE: 'DEU', EE: 'EST', IE: 'IRL', EL: 'GRC', ES: 'ESP', FR: 'FRA', HR: 'HRV', IT: 'ITA', CY: 'CYP', LV: 'LVA', LT: 'LTU', LU: 'LUX', HU: 'HUN', MT: 'MLT', NL: 'NLD', AT: 'AUT', PL: 'POL', PT: 'PRT', RO: 'ROU', SI: 'SVN', SK: 'SVK', FI: 'FIN', SE: 'SWE', IS: 'ISL', NO: 'NOR', CH: 'CHE', BA: 'BIH', ME: 'MNE', MK: 'MKD', RS: 'SRB', TR: 'TUR' };
const euro = {};
for (const set of ['lfsa_eegan2', 'lfsa_egan2']) {
  const d = JSON.parse(readFileSync(fetchTo('https://ec.europa.eu/eurostat/api/dissemination/statistics/1.0/data/' + set + '?format=JSON&nace_r2=A&sex=T&age=Y_GE15&sinceTimePeriod=2015', set + '.json'), 'utf8'));
  const geos = Object.keys(d.dimension.geo.category.index);
  const times = Object.keys(d.dimension.time.category.index);
  for (const [i, value] of Object.entries(d.value)) {
    const iso = ISO[geos[Math.floor(Number(i) / times.length)]];
    if (iso) {
      ((euro[iso] ??= {})[times[Number(i) % times.length]] ??= {})[set] = value;
    }
  }
}
// The FAO's own reading of household surveys, for poorer countries
const surveys = table(unzip('RLIS', 'Rural_Livelihoods_Indicators'), (l) => /Value of crop used for own consumption|Employees in agriculture, share|Share of hired non-family/.test(l)).filter((r) => r.Qualifier === 'National' && r.Element === 'Value');
const UN = Object.fromEntries(readTable('data/taxonomy/countries.csv').map((c) => [c.name, c.iso3]));
const NAMES = { 'Bolivia (Plurinational State of)': 'BOL', 'United Republic of Tanzania': 'TZA', 'Viet Nam': 'VNM', "Côte d'Ivoire": 'CIV', Kyrgyzstan: 'KGZ' };
const place = (survey) => {
  const [, name, year] = /^(.*) - (\d{4})$/.exec(survey);
  const iso = NAMES[name] ?? UN[name];
  if (!iso) {
    throw new Error('No code for ' + name);
  }
  return [iso, year];
};
const hidden = [];
const rulis = {};
const rounds = {};
for (const r of surveys) {
  const [iso, year] = place(r.Survey);
  const kind = r.Indicator.startsWith('Value') ? 'eaten' : r.Indicator.startsWith('Employees') ? 'employees' : 'hired';
  if (kind === 'eaten') {
    (rounds[iso] ??= []).push([year, Number(r.Value) / 100]);
  }
  if (!((rulis[iso] ??= {})[kind]?.year > year)) {
    rulis[iso][kind] = { year, value: Number(r.Value) / 100, survey: r.Survey };
  }
}
for (const [iso, { key, newest, left, shares }] of Object.entries(status)) {
  if (iso === 'IND') {
    continue;
  }
  const [year, survey] = key.split('|');
  const guess = left > 0.05;
  const notes = [];
  if (shares.employers === undefined) {
    notes.push('Employers are not told apart and stand among those on their own');
  }
  if (left > 0.005) {
    notes.push(Math.round(100 * left) + '% had no clear status and are spread like the rest');
  }
  if (newest.slice(0, 4) !== year) {
    notes.push('The newer survey of ' + newest.slice(0, 4) + ' has too many people without a clear status, or is of another kind');
  }
  for (const [k, share] of Object.entries(shares)) {
    facts.push([iso, 'farm_workers_by_status', k, round(share), 'share', year, 'ilo_farm_status', 'EMP_TEMP_SEX_STE_ECO_NB, ' + survey + ', ECO_AGGREGATE_AGR, ' + year, guess ? 'estimated' : 'measured', 'm_farm_status', notes.join('. ')]);
    const e = euro[iso]?.[year];
    if (k === 'employees' && shares.employers >= share) {
      hidden.push(iso);
    }
    const household = rulis[iso]?.employees;
    if (hidden.includes(iso) && k === 'employees' && household && household.value < 0.99) {
      check(iso, 'farm_workers_by_status', k, 'second_source', 'fao_rulis', round(household.value), round(100 * (household.value / share - 1), 3), 'differs_open', 'Another survey, of households, read by the FAO. In the table of the ILO the country has as many employers as people they employ, or more: as in India, day labourers may stand among those on their own', household.year);
    } else if (hidden.includes(iso) && k === 'employees') {
      check(iso, 'farm_workers_by_status', k, 'range', '', '', '', 'differs_open', 'It has as many employers as people they employ, or more. As in India, day labourers may stand among those on their own. We found no table that tells');
    } else if (k === 'employees' && e?.lfsa_eegan2 && e.lfsa_egan2) {
      const second = e.lfsa_eegan2 / e.lfsa_egan2;
      const close = Math.abs(second - share) < 0.05;
      check(iso, 'farm_workers_by_status', k, 'second_source', 'eurostat_farm_employees', round(second), round(100 * (second / share - 1), 3), close ? 'agrees' : 'differs_open', 'The same survey, added up by another office', year);
    } else if (k === 'employees' && rulis[iso]?.employees && rulis[iso].employees.value < 0.99) {
      const { year: other, value } = rulis[iso].employees;
      const close = Math.abs(value - share) < 0.1;
      check(iso, 'farm_workers_by_status', k, 'second_source', 'fao_rulis', round(value), round(100 * (value / share - 1), 3), close ? 'agrees' : 'differs_open', 'Another survey, of households, read by the FAO', other);
    } else {
      check(iso, 'farm_workers_by_status', k, 'range', '', '', '', 'no_second_source', 'The shares of the country add up to 1. We found no second table with this group');
    }
  }
}
// ---- how much of their crop farm households use themselves
for (const [iso, { eaten }] of Object.entries(rulis)) {
  if (eaten && COUNTRIES.has(iso)) {
    facts.push([iso, 'farm_eaten_share', '', round(eaten.value), 'share', eaten.year, 'fao_rulis', 'Value of crop used for own consumption, share of total value of crop production, ' + eaten.survey + ', National', 'modelled', '', 'The average over farm households, where a small farm counts as much as a large one. Of the whole harvest of the country a smaller part is eaten at home']);
    const [before] = rounds[iso].filter(([y]) => y < eaten.year).sort((a, b) => (a[0] < b[0] ? 1 : -1));
    if (before) {
      const steady = Math.abs(before[1] - eaten.value) < 0.1;
      check(iso, 'farm_eaten_share', '', 'second_source', 'fao_rulis', round(before[1]), round(100 * (before[1] / eaten.value - 1), 3), steady ? 'agrees' : 'differs_open', 'The survey before it' + (steady ? '' : '. So far apart that either the questions or the harvest changed: take the number as rough'), before[0]);
    } else {
      check(iso, 'farm_eaten_share', '', 'range', '', '', '', 'no_second_source', 'Between 0 and 1. There is one survey only, and no other publisher has it for this country');
    }
  }
}
// ---- capital behind each worker
// The FAO's area codes are the numbers of the UN, whose own list has both. Kosovo isn't in it.
const M49 = { 412: 'XKX' };
for (const [, line] of readFileSync(fetchTo('https://unstats.un.org/unsd/methodology/m49/overview/', 'm49_overview.html'), 'utf8').matchAll(/<tr[^>]*>([\s\S]*?)<\/tr>/g)) {
  const cells = [...line.matchAll(/<td[^>]*>([\s\S]*?)<\/td>/g)].map((m) => m[1].replace(/<[^>]*>/g, '').trim());
  if (/^[A-Z]{3}$/.test(cells[11] ?? '')) {
    M49[String(Number(cells[9]))] = cells[11];
  }
}
if (Object.keys(M49).length < 240) {
  throw new Error('The list of country codes is too short');
}
const code = (r) => M49[String(Number(r['Area Code (M49)'].replace(/'/g, '')))];
const latest = (rows) => {
  const out = {};
  for (const r of rows) {
    const iso = code(r);
    if (iso && COUNTRIES.has(iso) && r.Value !== '' && Number(r.Year) >= 2018) {
      (out[iso] ??= {})[r.Year] = r;
    }
  }
  return out;
};
const capital = table(unzip('CS', 'Investment_CapitalStock'), (l) => l.includes('Net Capital Stocks'));
const FLAGS = { A: 'official', E: 'estimated', I: 'filled in by the FAO', X: 'from another organization' };
const stock = latest(capital.filter((r) => r.Element === 'Value US$'));
const real = latest(capital.filter((r) => r.Element === 'Value US$, 2015 prices'));
const work = table(unzip('OEA', 'Employment_Indicators_Agriculture'), (l) => /ILO modelled estimates|value added per worker/i.test(l));
const added = latest(work.filter((r) => r.Indicator.startsWith('Agriculture value added per worker') && r.Sex === 'Total'));
const hands = latest(work.filter((r) => r.Indicator === 'Employment in agriculture - ILO modelled estimates' && r.Sex === 'Total' && r.Unit === '1000 No'));
for (const [iso, years] of Object.entries(stock)) {
  const year = Object.keys(years).sort().reverse().find((y) => hands[iso]?.[y] && Number(hands[iso][y].Value) > 0);
  if (year) {
    const value = (Number(years[year].Value) * 1000) / Number(hands[iso][year].Value);
    facts.push([iso, 'farm_capital_per_worker', '', round(value), 'usd', year, 'fao_farm_capital', 'Net Capital Stocks (Agriculture, Forestry and Fishing), Value US$, ' + year + ', and Employment in agriculture - ILO modelled estimates, ' + year, 'estimated', 'm_farm_capital', 'Machines, buildings, herds and planted trees, without the land. The FAO marks the figure for the capital as ' + (FLAGS[years[year].Flag] ?? 'unclear')]);
    const ratio = Number(real[iso]?.[year]?.Value) * 1000 / Number(hands[iso][year].Value) / Number(added[iso]?.[year]?.Value);
    const odd = !(ratio >= 0.3 && ratio <= 10);
    check(iso, 'farm_capital_per_worker', '', 'range', '', '', '', odd ? 'differs_open' : 'no_second_source', Number.isFinite(ratio) ? 'The capital is ' + ratio.toFixed(1) + ' times what farming adds in a year, both in the prices of 2015. In most countries it is between 0.6 and 4.3 times' + (odd ? '. This one is far outside' : '') : 'We have no value added to set it against');
  }
}
// ---- how much of the output comes from farms of people and families: a check that no rule reads
const family = (iso, value, year, source, locator, note, method = 'm_farm_family') => {
  facts.push([iso, 'farm_family_output_share', '', round(value), 'share', year, source, locator, 'measured', method, note]);
  check(iso, 'farm_family_output_share', '', 'range', '', '', '', 'no_second_source', 'Between 0 and 1. No other publisher divides the output in this way');
};
const f = JSON.parse(readFileSync(fetchTo('https://ec.europa.eu/eurostat/api/dissemination/statistics/1.0/data/ef_m_farmleg?format=JSON&unit=EUR&farmtype=TOTAL&so_eur=TOTAL&uaarea=TOTAL&statinfo=TOTAL&geoLevel=country&sinceTimePeriod=2020', 'ef_m_farmleg.json'), 'utf8'));
const axis = (dim) => f.dimension[dim].category.index;
// Each dimension but legal form, place and year has one value, so three places find a number.
const output = (form, geo, time) => f.value[(axis('leg_form')[form] * f.size[f.id.indexOf('geo')] + axis('geo')[geo]) * f.size[f.id.indexOf('time')] + axis('time')[time]];
for (const geo of Object.keys(axis('geo'))) {
  for (const time of Object.keys(axis('time')).sort().reverse()) {
    const total = output('TOTAL', geo, time);
    const company = output('PER_LEG', geo, time);
    const person = output('PER_NTL', geo, time);
    // Where a part is kept secret, the parts don't add up to the total, and the year before is taken.
    const parts = ['PER_NTL', 'PER_LEG', 'HLD_GRP', 'UNIT_CML'].reduce((a, k) => a + (output(k, geo, time) ?? 0), 0);
    if (ISO[geo] && total > 0 && person > 0 && (company !== undefined || parts > 0.98 * total)) {
      const value = company === undefined ? (person + (output('HLD_GRP', geo, time) ?? 0)) / total : 1 - company / total;
      family(ISO[geo], value, time, 'eurostat_farm_form', 'ef_m_farmleg, standard output in euro, legal form, ' + geo + ', ' + time, 'Farms of one person and of people together, by legal form, without companies. A family that made its farm a company is not in it');
      break;
    }
  }
}
const page = async (url, file, pattern) => {
  const t = await pdfText(fetchTo(url, file));
  const m = pattern.exec((Array.isArray(t) ? t.join('\n') : String(t)).replace(/\s+/g, ' '));
  if (!m) {
    throw new Error('Not found in ' + file);
  }
  return Number(m[1]);
};
family('BRA', (await page('https://biblioteca.ibge.gov.br/visualizacao/periodicos/3096/agro_2017_agricultura_familiar.pdf', 'ibge_familiar.pdf', /Valor da produção R\$ 107 bilhões Equivale a (\d+)% de toda a produção agropecuária/)) / 100, '2017', 'ibge_family_farms', 'Censo Agropecuário 2017, Agricultura familiar, Valor da produção', 'Family farm as the law of Brazil has it: small, run by the family, mostly with its own hands', '');
family('USA', 1 - (await page('https://ageconsearch.umn.edu/record/419027/files/EIB-317.pdf', 'eib317.pdf', /Nonfamily farms 49,016 2\.6 7\.1 ([\d.]+)/)) / 100, '2025', 'usda_farms_2026', "America's Farms and Ranches at a Glance: 2026 Edition, table of farms, acres and value of production by farm type, 2025", 'All but the nonfamily farms. A family farm is one where the main farmer and relatives own most of the business, however large it is');

const count = (id) => new Set(facts.filter((f) => f[1] === id).map((f) => f[0])).size;
for (const [id, least] of [['farm_workers_by_status', 150], ['farm_eaten_share', 25], ['farm_capital_per_worker', 150], ['farm_family_output_share', 25]]) {
  if (count(id) < least) {
    throw new Error(id + ': only ' + count(id) + ' countries');
  }
}
const csv = (list) => list.map((r) => r.map((x) => quote(String(x))).join(',')).join('\n') + '\n';
writeFileSync('data/facts/labour_farming.csv', csv([['iso3', 'indicator', 'category', 'value', 'unit', 'year', 'source_id', 'locator', 'quality', 'method_id', 'note'], ...facts]));
writeFileSync('data/checks/labour_farming.csv', csv([['iso3', 'indicator', 'category', 'check', 'second_source_id', 'second_value', 'difference_pct', 'result', 'checked_by', 'checked_on', 'note', 'second_year', 'compared_value'], ...checks]));
writeFileSync(
  'data/sources/farming.csv',
  csv([
    ['source_id', 'title', 'publisher', 'url', 'accessed', 'licence'],
    ['ilo_farm_status', 'Employment by sex, status in employment and economic activity', 'ILO', 'https://rplumber.ilo.org/data/indicator/?id=EMP_TEMP_SEX_STE_ECO_NB_A', READ, 'CC BY 4.0'],
    ['mospi_plfs_2025', 'Periodic Labour Force Survey, Annual Report 2025', 'National Statistics Office, India', 'https://mospi.gov.in/uploads/publications_reports/publications_reports1780040415321_0624fb13-fb47-40bc-b470-7c7e9635c3ef_PLFS_2025_F_REV_29052026.pdf', READ, 'quoted for figures'],
    ['eurostat_farm_employees', 'Employees and all people at work by industry, from the labour force survey', 'Eurostat', 'https://ec.europa.eu/eurostat/databrowser/view/lfsa_eegan2/default/table', READ, 'CC BY 4.0'],
    ['fao_rulis', 'Rural Livelihoods Information System', 'FAO', 'https://www.fao.org/faostat/en/#data/RLIS', READ, 'CC BY 4.0'],
    ['fao_farm_capital', 'Capital stock of agriculture, forestry and fishing, and people who work there', 'FAO', 'https://www.fao.org/faostat/en/#data/CS', READ, 'CC BY 4.0'],
    ['eurostat_farm_form', 'Farm indicators by legal status of the holding', 'Eurostat', 'https://ec.europa.eu/eurostat/databrowser/view/ef_m_farmleg/default/table', READ, 'CC BY 4.0'],
    ['ibge_family_farms', 'Farm census 2017: family farming (Censo Agropecuário 2017, Agricultura familiar)', 'IBGE', 'https://biblioteca.ibge.gov.br/visualizacao/periodicos/3096/agro_2017_agricultura_familiar.pdf', READ, 'quoted for figures'],
    ['usda_farms_2026', "America's Farms and Ranches at a Glance: 2026 Edition", 'U.S. Department of Agriculture, Economic Research Service', 'https://ageconsearch.umn.edu/record/419027', READ, 'Public domain (US government)'],
  ]),
);
const FORMULAS = 'data/formulas/methods.csv';
const have = readFileSync(FORMULAS, 'utf8');
const formulas = [
  ['m_farm_status', 's_k = \\dfrac{N_k}{\\sum_j N_j}', 's_k: share of farm workers with status k [farm_workers_by_status] | N_k: people on farms whose status k is known', '', ''],
  ['m_farm_family', 'f = 1 - \\dfrac{Y_c}{Y}', 'f: share of family farms in farm output [farm_family_output_share] | Y_c: output of the farms of companies or other owners | Y: output of all farms', '', ''],
  ['m_farm_capital', 'k = \\dfrac{K}{L}', 'k: capital for each farm worker [farm_capital_per_worker] | K: machines, buildings, herds and planted trees, after wear | L: people who work on farms, in forests and in fishing', '', ''],
].filter((m) => !have.includes('\n' + m[0] + ','));
if (formulas.length > 0) {
  writeFileSync(FORMULAS, have + csv(formulas));
}
writeFileSync(
  'data/methods/farming.csv',
  csv([
    ['method_id', 'title', 'explanation', 'formula', 'inputs'],
    ['m_farm_status', 'Who works on the farms', "Of all who work on farms, in forests and in fishing, the shares who are hired, who hire others, who work on their own, and who help their family without pay.\n\nWho does the work tells two kinds of farm apart. A farm with hired hands pays wages and can lay people off. A farm household works with its own hands, and nobody there loses a job.\n\nWhere a survey couldn't tell the status of more than one worker in twenty, we take the latest one that could. Where there is none, those people are spread like the rest and the shares are marked as estimated.\n\nIndia\nThe labour office of the UN counts India's day labourers among those who work for themselves. We take India's own table, which has them apart. It puts employers and people on their own together, so we take the employers from the labour office.", 'people with this status / people whose status is known', ''],
    ['m_farm_family', 'What family farms grow', "How much of the value of all farm output comes from farms that belong to people and families, not to companies.\n\nEvery country draws this line in its own way. In Europe we take all farms but those of companies. In the USA it is all but the farms where no family owns most of the business. In Brazil the law decides, and only small farms count. So the numbers can't be compared between these three.\n\nNo rule of the simulation reads this number. It is here to check the shares of who does the work.", '1 - output of the other farms / all output', ''],
    ['m_farm_capital', 'Capital behind each farm worker', "The FAO adds up what farms, forestry and fishing have put into machines, buildings, herds and planted trees, and takes off the wear. We divide it by the people who work there.\n\nThe land itself isn't in it. For most countries the FAO estimates the capital from what was invested over the years.", 'net capital stock / people at work in farming, forestry and fishing', ''],
  ]),
);
const show = (iso) => iso + ' ' + facts.filter((f) => f[0] === iso).map((f) => (f[2] || f[1]) + ' ' + f[3] + (f[8] === 'estimated' ? '*' : '')).join(', ');
console.log(JSON.stringify({ status: count('farm_workers_by_status'), eaten: count('farm_eaten_share'), capital: count('farm_capital_per_worker'), skipped, spread: Object.entries(status).filter(([, s]) => s.left > 0.05).map(([i, s]) => i + ' ' + s.left.toFixed(2)), old: Object.entries(status).filter(([, s]) => s.key < '2018').map(([i, s]) => i + ' ' + s.key.slice(0, 4)), open: checks.filter((c) => c[7] === 'differs_open').map((c) => [c[0], c[4], c[5]].join(' ')), hidden, agree: checks.filter((c) => c[7] === 'agrees').length }));
console.log(['BRA', 'IND', 'USA', 'DEU', 'ROU', 'NGA', 'MWI', 'NPL', 'ZAF', 'AUT'].map(show).join('\n'));
await save();
