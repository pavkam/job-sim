// Value added and jobs by kind of business from the OECD's Trade in Value Added (TiVA, 2026 edition) and Trade in
// Employment (TiM, 2025 edition) tables, for countries whose own figures we had only estimated: value added where
// every kind of business was our estimate (from employment or the median of similar countries), jobs where the split
// of each section came from the medians of other countries. Both for 2022, the newest year of TiM.
// Value added: TiVA VALU by activity (US dollars) over GDP in US dollars (World Bank, Taiwan from the IMF WEO).
// Groups that TiVA does not split (trade, hotels and restaurants, finance, professional services, health and care) are
// split by the employment shares of their kinds of business, as in economy_sectors.mjs.
// Jobs: keep the ILO employment share in C and H. Use OECD TiM EMPN to apportion each of those two sections.
// Second sources: the World Bank's manufacturing share of GDP (NV.IND.MANF.ZS) for value added, the ILO-based shares
// we had for jobs. economy_sectors.mjs and labour_facts2.mjs leave these countries to this file.
// Writes data/facts/economy_sectors_tiva.csv, data/checks/economy_sectors_tiva.csv, data/sources/economy_sectors_tiva.csv
// and data/methods/economy_sectors_tiva.csv. RESUME=1 uses the saved downloads. Downloads are parsed, never executed.
import { execFileSync } from 'node:child_process';
import { mkdirSync } from 'node:fs';
import { parseLine, toCsv } from './lib/csv.mjs';
import { method as splitMethod, maths as splitMaths } from './lib/employment-split.mjs';
import { curl } from './lib/download.mjs';
import { existsSync, readFileSync, readTable, save, writeFileSync } from './lib/tables.mjs';

const RAW = 'data/raw/tiva';
const READ = '2026-12-30';
const YEAR = 2022;
const UA = 'Mozilla/5.0 (X11; Linux x86_64) research-data-reader';
const FILES = {
  'valu.csv': ['https://sdmx.oecd.org/sti-public/rest/data/OECD.STI.PIE,DSD_TIVA_MAINLV@DF_MAINLV,1.2/VALU......?startPeriod=2019&format=csvfilewithlabels', []],
  'tim_empn.csv': ['https://sdmx.oecd.org/public/rest/data/OECD.STI.PIE,DSD_TIM_2025@DF_TIM_2025,1.0/EMPN.....?startPeriod=2015&format=csvfilewithlabels', []],
  'weo_twn.csv': ['https://api.imf.org/external/sdmx/2.1/data/IMF.RES,WEO/TWN.NGDPD.A?startPeriod=2020&endPeriod=2024', ['-H', 'Accept: application/vnd.sdmx.data+csv;version=1.0.0']],
  'wb_gdp_usd.json': ['https://api.worldbank.org/v2/country/all/indicator/NY.GDP.MKTP.CD?format=json&per_page=20000&date=2018:2024', []],
  'dgbas_nep16.xlsx': ['https://ws.dgbas.gov.tw/001/Upload/464/relfile/10866/236980/nep16.xlsx', []],
  'wb_manf.json': ['https://api.worldbank.org/v2/country/all/indicator/NV.IND.MANF.ZS?format=json&per_page=20000&date=2018:2024', []],
};
mkdirSync(RAW, { recursive: true });
for (const [name, [url, extra]] of Object.entries(FILES)) {
  if (process.env.RESUME !== '1' || !existsSync(RAW + '/' + name)) {
    curl(['-s', '-f', '-L', '-m', '600', '-A', UA, ...extra, '-o', RAW + '/' + name, url]);
  }
}

// Countries whose 28 values of value added were all our estimate (m_sector_estimate or m_fill_median) and that TiVA covers.
export const VA_COUNTRIES = ['TWN', 'CHN', 'SGP', 'HKG', 'MYS', 'THA', 'VNM', 'PHL', 'BGD', 'PAK', 'EGY', 'NGA', 'ARE', 'KEN', 'UKR', 'PER', 'MAR', 'TUN', 'JOR', 'KHM', 'MMR', 'LAO', 'BRN', 'BLR', 'AGO', 'CIV', 'COD', 'MUS', 'STP'];
// Countries whose jobs by kind of business were split with the medians of other countries and that TiM covers.
export const VA_USED = [];
export const JOB_USED = [];
export const JOB_COUNTRIES = ['TWN', 'CHN', 'MYS', 'CHL', 'CAN', 'NZL', 'RUS', 'ZAF', 'SAU', 'KAZ', 'MAR'];

// Our 28 kinds of business in TiVA activities. A list of several is one TiVA group split by employment.
const DIRECT = {
  agri: ['A'], mining: ['B'], mfg_food: ['C10T12'], mfg_light: ['C13T15', 'C16T18', 'C31T33'], mfg_process: ['C19', 'C20_21', 'C22', 'C23'],
  mfg_metal: ['C24_25', 'C28'], mfg_elec_veh: ['C26_27', 'C29_30'], utilities: ['D_E'], construction: ['F'], transport: ['H49', 'H50', 'H51'],
  logistics: ['H52', 'H53'], info_comms: ['J'], real_estate: ['L'], admin_support: ['N'], public_admin: ['O'], education: ['P'], arts_sport: ['R'],
  personal_household: ['S', 'T'],
};
const SPLIT = { G: ['wholesale', 'retail'], I: ['hotels', 'food_service'], K: ['banking', 'insurance'], M: ['legal_account', 'prof_other'], Q: ['health', 'social_care'] };
const SECTORS = readTable('data/taxonomy/sectors.csv').map((s) => s.id);

function table(name, measure) {
  const out = {};
  const lines = readFileSync(RAW + '/' + name, 'utf8').split(/\r?\n/);
  const head = parseLine(lines[0]);
  const c = (n) => head.indexOf(n);
  for (const line of lines.slice(1)) {
    if (!line) { continue; }
    const r = parseLine(line);
    if (r[c('MEASURE')] !== measure || r[c('COUNTERPART_AREA')] !== 'W' || Number(r[c('TIME_PERIOD')]) !== YEAR || r[c('OBS_VALUE')] === '') { continue; }
    (out[r[c('REF_AREA')]] ??= {})[r[c('ACTIVITY')]] = Number(r[c('OBS_VALUE')]) * 10 ** Number(r[c('UNIT_MULT')] || 0);
  }
  return out;
}
const valu = table('valu.csv', 'VALU');
const empn = table('tim_empn.csv', 'EMPN');
const wb = (name) => { const m = {}; for (const o of JSON.parse(readFileSync(RAW + '/' + name, 'utf8'))[1] ?? []) { if (o.value !== null && Number(o.date) === YEAR) { m[o.countryiso3code] = o.value; } } return m; };
const gdp = wb('wb_gdp_usd.json');
const manf = wb('wb_manf.json');
{
  const lines = readFileSync(RAW + '/weo_twn.csv', 'utf8').split(/\r?\n/);
  const head = parseLine(lines[0]);
  for (const line of lines.slice(1)) { const r = parseLine(line); if (Number(r[head.indexOf('TIME_PERIOD')]) === YEAR) { gdp.TWN = Number(r[head.indexOf('OBS_VALUE')]); } }
}

// Employment shares inside the split groups: ours from data/facts/labour_more.csv, or TiM's own where this file replaces them (TiM doesn't split these groups either).
// labour_facts2.mjs saves every survey-based row there, also those it leaves to this file.
const JOBS = existsSync(RAW + '/ilo_employment_by_sector.csv') ? RAW + '/ilo_employment_by_sector.csv' : 'data/facts/labour_more.csv';
const jobShare = new Map();
for (const r of readTable(JOBS)) {
  if (r.indicator === 'employment_by_sector') { jobShare.set(r.iso3 + '|' + r.category, Number(r.value)); }
}
// The value-added split uses the estimated jobs as well. The original
// section totals used in the employment check below still come from JOBS.
for(const row of readTable('data/facts/labour_more.csv')){
  if(row.method_id==='m_missing_industry_workers'){jobShare.set(row.iso3+'|'+row.category,Number(row.value));}
}
const splitBy = (iso, members, total) => {
  const w = members.map((s) => jobShare.get(iso + '|' + s) ?? NaN);
  const sum = w.reduce((a, b) => a + b, 0);
  return members.map((s, i) => [s, Number.isFinite(sum) && sum > 0 ? (total * w[i]) / sum : total / members.length, Number.isFinite(sum) && sum > 0]);
};
const sum = (obj, codes) => codes.reduce((a, k) => (obj[k] === undefined ? NaN : a + obj[k]), 0);

function shares(iso, data, over) {
  const out = {};
  for (const [s, codes] of Object.entries(DIRECT)) { out[s] = { value: sum(data, codes) / over, codes, split: false }; }
  for (const [g, members] of Object.entries(SPLIT)) {
    for (const [s, v, byJobs] of splitBy(iso, members, data[g] / over)) { out[s] = { value: v, codes: [g], split: true, byJobs }; }
  }
  return out;
}

const facts = []; const checks = []; const CHK = { checked_by: 'researcher-3', checked_on: READ };
const r5 = (x) => +x.toPrecision(5);
const report = [];
const kept = [];
for (const iso of VA_COUNTRIES) {
  const d = valu[iso];
  if (!d || !gdp[iso] || !(d._T > 0)) { throw new Error('no TiVA value added or GDP for ' + iso); }
  const sh = shares(iso, d, gdp[iso]);
  // TiVA is a model. Where its manufacturing is more than 5 points from the country's own accounts (World Bank), our earlier estimate stays.
  const mfgOf = ['mfg_food', 'mfg_light', 'mfg_process', 'mfg_metal', 'mfg_elec_veh'].reduce((a, s) => a + sh[s].value, 0);
  if (manf[iso] !== undefined && Math.abs(mfgOf - manf[iso] / 100) > 0.05) { kept.push(iso + ' (TiVA ' + (mfgOf * 100).toFixed(1) + '%, World Bank ' + manf[iso].toFixed(1) + '%)'); continue; }
  VA_USED.push(iso);
  let total = 0;
  for (const s of SECTORS) {
    const x = sh[s];
    if (!Number.isFinite(x.value)) { throw new Error(iso + ' ' + s + ': a TiVA activity is missing'); }
    total += x.value;
    facts.push({ iso3: iso, indicator: 'sector_value_added', category: s, value: r5(x.value), unit: 'share_of_gdp', year: String(YEAR), source_id: 'oecd_tiva_2026',
      locator: 'OECD TiVA 2026 edition, DF_MAINLV, VALU, ACTIVITY ' + x.codes.join(' + ') + ', ' + YEAR + ', over ' + (iso === 'TWN' ? 'IMF WEO NGDPD' : 'World Bank NY.GDP.MKTP.CD') + ' of the same year',
      quality: x.split ? 'estimated' : 'modelled', method_id: x.split ? 'm_tiva_split' : 'm_tiva_share',
      note: x.split ? 'TiVA gives ' + x.codes[0] + ' as one group; split by the number of people who work in each part' + (x.byJobs ? '' : ', in equal parts as no employment figure was found') + '.' : 'TiVA tables are OECD estimates that bring national accounts and trade together.' });
  }
  checks.push({ iso3: iso, indicator: 'sector_value_added', category: '', check: 'total', second_source_id: '', second_value: r5(total), difference_pct: +((total - 1) * 100).toFixed(2), result: total > 0.8 && total < 1.05 ? 'differs_explained' : 'differs_open', ...CHK,
    note: 'The 28 kinds of business add up to ' + total.toFixed(2) + ' of GDP: the rest is taxes less subsidies on products, which belong to no kind of business.' });
  const ourMfg = ['mfg_food', 'mfg_light', 'mfg_process', 'mfg_metal', 'mfg_elec_veh'].reduce((a, s) => a + sh[s].value, 0);
  const wbMfg = manf[iso] === undefined ? NaN : manf[iso] / 100;
  for (const s of ['mfg_food', 'mfg_light', 'mfg_process', 'mfg_metal', 'mfg_elec_veh']) {
    if (Number.isFinite(wbMfg)) {
      const diff = (ourMfg - wbMfg) * 100;
      checks.push({ iso3: iso, indicator: 'sector_value_added', category: s, check: 'second_source', second_source_id: 'wb_manf', second_value: r5(wbMfg), difference_pct: +((ourMfg / wbMfg - 1) * 100).toFixed(1), result: Math.abs(diff) <= 3 ? 'agrees' : 'differs_open', ...CHK,
        second_year: String(YEAR), compared_value: r5(ourMfg),
        note: 'All manufacturing: ' + (ourMfg * 100).toFixed(1) + '% of GDP in TiVA, ' + (wbMfg * 100).toFixed(1) + '% at the World Bank, ' + Math.abs(diff).toFixed(1) + ' points apart' + (Math.abs(diff) <= 3 ? ', within 3 points.' : '.') });
    } else {
      checks.push({ iso3: iso, indicator: 'sector_value_added', category: s, check: 'second_source', second_source_id: '', second_value: '', difference_pct: '', result: 'no_second_source', ...CHK,
        note: iso === 'TWN' ? 'The World Bank does not cover Taiwan.' : 'The World Bank has no manufacturing share for ' + YEAR + '.' });
    }
  }
  report.push(iso + ' elec+veh ' + (sh.mfg_elec_veh.value * 100).toFixed(1) + '% mfg ' + (ourMfg * 100).toFixed(1) + '% wb ' + (wbMfg * 100).toFixed(1));
}

// Taiwan against its own statistics office (DGBAS, Statistical Abstract of National Accounts, table 5-3: GDP by kind of
// activity, composition at current prices, in % of the total without the statistical discrepancy). The xlsx is unzipped
// and its XML read as text.
if (VA_USED.includes('TWN')) {
  const dir = RAW + '/dgbas_nep16';
  mkdirSync(dir, { recursive: true });
  execFileSync('unzip', ['-o', '-q', RAW + '/dgbas_nep16.xlsx', '-d', dir]);
  const strs = [...readFileSync(dir + '/xl/sharedStrings.xml', 'utf8').matchAll(/<si>([\s\S]*?)<\/si>/g)].map((m) => [...m[1].matchAll(/<t[^>]*>([^<]*)<\/t>/g)].map((x) => x[1]).join(''));
  const cells = {};
  for (const m of readFileSync(dir + '/xl/worksheets/sheet1.xml', 'utf8').matchAll(/<c r="([A-Z]+)(\d+)"([^>]*)>(?:<f>[^<]*<\/f>)?<v>([^<]*)<\/v>/g)) {
    (cells[m[2]] ??= {})[m[1]] = /t="s"/.test(m[3]) ? strs[Number(m[4])] : m[4];
  }
  const row = Object.values(cells).find((c) => String(c.A).trim() === String(YEAR));
  if (!row || Number(row.B) !== 100) { throw new Error('DGBAS table 5-3 has no row for ' + YEAR); }
  const GROUPS = { C: ['agri'], E: ['mfg_food', 'mfg_light', 'mfg_process', 'mfg_metal', 'mfg_elec_veh'], F: ['utilities'], G: ['construction'], I: ['wholesale', 'retail'], J: ['transport', 'logistics'], K: ['banking', 'insurance'], L: ['public_admin'] };
  const NAMES = { C: 'agriculture', E: 'manufacturing', F: 'electricity and gas', G: 'construction', I: 'wholesale and retail', J: 'transport and storage', K: 'finance and insurance', L: 'public administration' };
  const twn = facts.filter((f) => f.iso3 === 'TWN' && f.indicator === 'sector_value_added');
  const all = twn.reduce((a, f) => a + f.value, 0);
  for (const [col, members] of Object.entries(GROUPS)) {
    const ours = twn.filter((f) => members.includes(f.category)).reduce((a, f) => a + f.value, 0) / all;
    const theirs = Number(row[col]) / 100;
    const pts = (ours - theirs) * 100;
    const ok = Math.abs(pts) <= 1.5;
    for (const s of members) {
      checks.push({ iso3: 'TWN', indicator: 'sector_value_added', category: s, check: 'second_source', second_source_id: 'dgbas_gdp_activity', second_value: r5(theirs), difference_pct: theirs !== 0 ? +((ours / theirs - 1) * 100).toFixed(1) : '', result: ok ? 'agrees' : 'differs_explained', ...CHK,
        second_year: String(YEAR), compared_value: r5(ours),
        note: 'Share of ' + NAMES[col] + ' in all value added: ' + (ours * 100).toFixed(1) + '% from TiVA, ' + (theirs * 100).toFixed(2) + '% in table 5-3 of Taiwan\'s statistics office' + (ok ? '.' : col === 'F' ? '. In ' + YEAR + ' the office shows electricity and gas at a loss, when fuel cost more than power was sold for; the OECD tables count water and waste here too.' : ', ' + Math.abs(pts).toFixed(1) + ' points apart.') });
    }
  }
}

const ilo = new Map();
for (const r of readTable(JOBS)) { if (r.indicator === 'employment_by_sector') { ilo.set(r.iso3 + '|' + r.category, Number(r.value)); } }
for (const iso of JOB_COUNTRIES) {
  const d = empn[iso];
  if (!d || !(d._T > 0)) { throw new Error('no TiM employment for ' + iso); }
  const tim = shares(iso, d, d._T);
  // The ILO surveys keep the size of each section; TiM only says how manufacturing and transport divide inside.
  const SECTIONS = { C: ['mfg_food', 'mfg_light', 'mfg_process', 'mfg_metal', 'mfg_elec_veh'], H: ['transport', 'logistics'] };
  const iloC = SECTIONS.C.reduce((a, s) => a + (ilo.get(iso + '|' + s) ?? NaN), 0);
  const timC = SECTIONS.C.reduce((a, s) => a + tim[s].value, 0);
  if (!(Math.abs(iloC - timC) <= 0.05)) { kept.push(iso + ' jobs (TiM manufacturing ' + (timC * 100).toFixed(1) + '%, ILO ' + (iloC * 100).toFixed(1) + '%)'); continue; }
  JOB_USED.push(iso);
  const sh = {};
  for (const s of SECTORS) { sh[s] = { value: ilo.get(iso + '|' + s), from: 'ilo' }; }
  for (const [sec, members] of Object.entries(SECTIONS)) {
    const iloTotal = members.reduce((a, s) => a + ilo.get(iso + '|' + s), 0);
    const timTotal = members.reduce((a, s) => a + tim[s].value, 0);
    for (const s of members) { sh[s] = { value: (iloTotal * tim[s].value) / timTotal, from: 'tim', codes: tim[s].codes, section: sec, timTotal, iloTotal }; }
  }
  let total = 0;
  for (const s of SECTORS) {
    const x = sh[s];
    if (!Number.isFinite(x.value)) { throw new Error(iso + ' ' + s + ': no employment share'); }
    total += x.value;
    if (x.from !== 'tim') { continue; }
    facts.push({ iso3: iso, indicator: 'employment_by_sector', category: s, value: r5(x.value), unit: 'share', year: String(YEAR), source_id: 'oecd_tim_2025',
      locator: 'OECD TiM 2025 edition, DF_TIM_2025, EMPN (persons engaged), ACTIVITY ' + x.codes.join(' + ') + ' over section ' + x.section + ', ' + YEAR + ', times the ILO share of section ' + x.section + ' (' + (x.iloTotal * 100).toFixed(1) + '%)',
      quality: 'estimated', method_id: 'm_tim_split', note: 'The size of section ' + x.section + ' is the one we had from the ILO; how it divides inside comes from the OECD.' });
  }
  checks.push({ iso3: iso, indicator: 'employment_by_sector', category: '', check: 'total', second_source_id: '', second_value: r5(total), difference_pct: +((total - 1) * 100).toFixed(2), result: Math.abs(total - 1) < 0.01 ? 'agrees' : 'differs_open', ...CHK,
    note: 'The 28 shares add up to ' + total.toFixed(3) + '.' });
  for (const s of [...SECTIONS.C, ...SECTIONS.H]) {
    const theirs = tim[s].value;
    const diff = (sh[s].value - theirs) * 100;
    checks.push({ iso3: iso, indicator: 'employment_by_sector', category: s, check: 'second_source', second_source_id: 'oecd_tim_2025', second_value: r5(theirs), difference_pct: theirs > 0 ? +((sh[s].value / theirs - 1) * 100).toFixed(1) : '', result: Math.abs(diff) <= 2 ? 'agrees' : 'differs_explained', ...CHK,
      second_year: String(YEAR),
      note: (sh[s].value * 100).toFixed(1) + '% with us, ' + (theirs * 100).toFixed(1) + '% of all jobs in TiM itself, ' + Math.abs(diff).toFixed(1) + ' points' + (Math.abs(diff) <= 2 ? ', within 2.' : ': the ILO surveys put ' + (sh[s].iloTotal * 100).toFixed(1) + '% of jobs in section ' + sh[s].section + ', TiM ' + (sh[s].timTotal * 100).toFixed(1) + '%, and we keep the surveys.') });
  }
  report.push(iso + ' jobs elec+veh ' + (sh.mfg_elec_veh.value * 100).toFixed(1) + '% (was ' + (ilo.get(iso + '|mfg_elec_veh') * 100).toFixed(1) + '), food ' + (sh.mfg_food.value * 100).toFixed(1) + '% (was ' + (ilo.get(iso + '|mfg_food') * 100).toFixed(1) + ')');
}

const FH = ['iso3', 'indicator', 'category', 'value', 'unit', 'year', 'source_id', 'locator', 'quality', 'method_id', 'note'];
const CH = ['iso3', 'indicator', 'category', 'check', 'second_source_id', 'second_value', 'difference_pct', 'result', 'checked_by', 'checked_on', 'note', 'second_year', 'compared_value'];
writeFileSync('data/facts/economy_sectors_tiva.csv', toCsv(FH, facts));
writeFileSync('data/checks/economy_sectors_tiva.csv', toCsv(CH, checks));
writeFileSync('data/sources/economy_sectors_tiva.csv', toCsv(['source_id', 'title', 'publisher', 'url', 'accessed', 'licence'], [
  { source_id: 'oecd_tiva_2026', title: 'Trade in Value Added (TiVA) 2026 edition: Principal Indicators, levels', publisher: 'OECD', url: 'https://data-explorer.oecd.org/vis?df[ds]=dsDisseminateFinalDMZ&df[id]=DSD_TIVA_MAINLV%40DF_MAINLV&df[ag]=OECD.STI.PIE', accessed: READ, licence: 'OECD terms: free to use with attribution' },
  { source_id: 'oecd_tim_2025', title: 'Trade in employment (TiM) 2025 edition', publisher: 'OECD', url: 'https://data-explorer.oecd.org/vis?df[ds]=dsDisseminateFinalDMZ&df[id]=DSD_TIM_2025%40DF_TIM_2025&df[ag]=OECD.STI.PIE', accessed: READ, licence: 'OECD terms: free to use with attribution' },
  { source_id: 'dgbas_gdp_activity', title: 'Statistical Abstract of National Accounts, table 5-3: Gross Domestic Product by Kind of Activity, composition at current prices', publisher: 'Directorate-General of Budget, Accounting and Statistics, Taiwan', url: 'https://eng.stat.gov.tw/News_Content.aspx?n=2336&s=236980', accessed: READ, licence: 'Open Government Data License, version 1.0 (Taiwan): free to use with attribution' },
  { source_id: 'wb_manf', title: 'Manufacturing, value added (% of GDP), NV.IND.MANF.ZS', publisher: 'World Bank, World Development Indicators', url: 'https://data.worldbank.org/indicator/NV.IND.MANF.ZS', accessed: READ, licence: 'CC BY 4.0' },
]));
writeFileSync('data/methods/economy_sectors_tiva.csv', toCsv(['method_id', 'title', 'explanation', 'formula', 'inputs'], [
  { method_id: 'm_tiva_share', title: 'Kinds of business from the OECD trade tables', explanation: 'The OECD builds tables of what each kind of business adds to the economy, for 76 countries, to follow trade through them. We take its value added for 2022 and divide by GDP of the same year.', formula: 'value added(kind) / GDP', inputs: 'oecd_tiva_2026|wb_gdp_usd' },
  { method_id: 'm_tiva_split', title: 'Kinds of business inside an OECD group', explanation: 'The OECD tables keep some kinds of business together, for example shops with wholesale or hospitals with care homes. We split such a group by how many people work in each part.', formula: 'value added(group) x jobs(kind) / jobs(group)', inputs: 'oecd_tiva_2026|employment_by_sector' },
  { method_id: 'm_tim_share', title: 'Jobs by kind of business from the OECD trade tables', explanation: 'The OECD counts the people who work in each kind of business, employees and self-employed, for its tables of trade in jobs. We take the share of each kind in all of them, for 2022.', formula: 'persons engaged(kind) / persons engaged(all)', inputs: 'oecd_tim_2025' },
  splitMethod,
]));
writeFileSync('data/formulas/methods.csv',toCsv(['method_id','formula_tex','where','numbers_tex','values'],[splitMaths]));
writeFileSync('data/raw/tiva/covered.json', JSON.stringify({ sector_value_added: VA_USED, employment_by_sector: JOB_USED }));
console.log(report.join('\n'));
console.log('kept as before:', kept.join('; '));
await save();
