// Jobs by kind of business where the survey counts only the people who live in the country and many who work there
// don't. Singapore's survey leaves out most foreign workers (1.64 of 4.12 million in work at the end of 2025), and
// Luxembourg's leaves out those who cross its border every day (its survey is of 2014 and counts residents only).
// Singapore: employment at the end of 2025 in twelve groups (SingStat, from the Ministry of Manpower's records of every work
// pass). Inside each group the split of the ILO survey we had; the foreign domestic workers go to households.
// Luxembourg: Eurostat's employment in the country by industry (nama_10_a64_e, EMP_DC, persons), the newest year.
// Reads data/raw/tiva/ilo_employment_by_sector.csv, which labour_facts2.mjs writes. labour_facts2.mjs then leaves these
// two countries to this file. Writes data/facts, checks, sources and methods/labour_sectors_workplace.csv.
import { mkdirSync } from 'node:fs';
import { toCsv } from './lib/csv.mjs';
import { curl } from './lib/download.mjs';
import { existsSync, readFileSync, readTable, save, writeFileSync } from './lib/tables.mjs';

const READ = '2026-12-30';
const UA = 'Mozilla/5.0 (X11; Linux x86_64) research-data-reader';
const MOM = 'data/raw/singapore/mom_employment.html';
const EUROSTAT = 'data/raw/tiva/eurostat_lu_emp.json';
const SINGSTAT = 'data/raw/singapore/singstat_M182841.json';
const SG_YEAR = '2025';
const get = (url, to) => {
  mkdirSync(to.replace(/\/[^/]*$/, ''), { recursive: true });
  if (process.env.RESUME !== '1' || !existsSync(to)) { curl(['-s', '-f', '-L', '-m', '100', '-A', UA, '-o', to, url]); }
};
get('https://stats.mom.gov.sg/statistics/employment/', MOM);
get('https://tablebuilder.singstat.gov.sg/api/table/tabledata/M182841?timeFilter=' + SG_YEAR, SINGSTAT);
get('https://ec.europa.eu/eurostat/api/dissemination/statistics/1.0/data/nama_10_a64_e?geo=LU&unit=THS_PER&na_item=EMP_DC&sinceTimePeriod=2022', EUROSTAT);

const SECTORS = readTable('data/taxonomy/sectors.csv').map((s) => s.id);
const survey = new Map();
for (const r of readTable('data/raw/tiva/ilo_employment_by_sector.csv')) { survey.set(r.iso3 + '|' + r.category, Number(r.value)); }
const surveyOf = (iso, s) => { const v = survey.get(iso + '|' + s); if (v === undefined) { throw new Error('no survey share for ' + iso + ' ' + s); } return v; };
const split = (iso, members, total) => { const sum = members.reduce((a, s) => a + surveyOf(iso, s), 0); return Object.fromEntries(members.map((s) => [s, (total * surveyOf(iso, s)) / sum])); };
const facts = []; const checks = []; const CHK = { checked_by: 'researcher-3', checked_on: READ };
const r6 = (x) => +x.toFixed(6);

// Singapore: SingStat table M182841 (employment by sector at year-end, from the Ministry of Manpower's records of every
// work pass, the self-employed from the survey) for the groups; the Ministry's own page for the foreign domestic workers
// (all in work less all without them), the one number we take from it.
const st = JSON.parse(readFileSync(SINGSTAT, 'utf8')).Data;
const group = (name) => { const r = st.row.find((x) => x.rowText.trim() === name); const v = r?.columns.find((c) => c.key === SG_YEAR)?.value; if (v === undefined) { throw new Error('SingStat M182841: no ' + name); } return Number(v); };
const page = readFileSync(MOM, 'utf8').replace(/<script[\s\S]*?<\/script>|<style[\s\S]*?<\/style>/g, ' ').replace(/<[^>]+>/g, ' ').replace(/&nbsp;|\u200b/g, ' ').replace(/\s+/g, ' ');
const level = (re, what) => { const m = re.exec(page); if (!m) { throw new Error('MOM page: no ' + what); } return Number(m[1].replace(/,/g, '')); };
const all = level(/Overall Total ([\d,]+\.\d)/, 'overall total');
const noMdw = level(/Overall Total [\d,.]+ [-\d. ]+?Total \(excl MDW\) ([\d,]+\.\d)/, 'total without domestic workers');
const mdw = all - noMdw;
const MFG = ['mfg_food', 'mfg_light', 'mfg_process', 'mfg_metal', 'mfg_elec_veh'];
const SG_GROUPS = [
  ['Manufacturing', MFG], ['Construction', ['construction']], ['Others', ['agri', 'mining', 'utilities']],
  ['Wholesale And Retail Trade', ['wholesale', 'retail']], ['Transportation And Storage', ['transport', 'logistics']], ['Accommodation And Food Services', ['hotels', 'food_service']],
  ['Information And Communications', ['info_comms']], ['Financial And Insurance Services', ['banking', 'insurance']], ['Real Estate Services', ['real_estate']],
  ['Professional Services', ['legal_account', 'prof_other']], ['Administrative And Support Services', ['admin_support']],
  ['Community, Social And Personal Services', ['public_admin', 'education', 'health', 'social_care', 'arts_sport', 'personal_household']],
];
const sgAll = group('Manufacturing') + group('Construction') + group('Services') + group('Others');
const sg = {}; const sgGroup = {};
for (const [name, members] of SG_GROUPS) {
  const jobs = group(name) - (name.startsWith('Community') ? mdw : 0);
  Object.assign(sg, members.length === 1 ? { [members[0]]: jobs / sgAll } : split('SGP', members, jobs / sgAll));
  for (const s of members) { sgGroup[s] = [name, group(name), members.length]; }
}
sg.personal_household += mdw / sgAll;
for (const s of SECTORS) {
  const [name, jobs, parts] = sgGroup[s];
  facts.push({ iso3: 'SGP', indicator: 'employment_by_sector', category: s, value: r6(sg[s]), unit: 'share', year: SG_YEAR, source_id: 'singstat_emp_sector',
    locator: 'SingStat M182841, ' + SG_YEAR + ' (thousands): ' + name + ' ' + jobs + ' over manufacturing, construction, services and others together, ' + sgAll.toFixed(1) + (name.startsWith('Community') ? '; foreign domestic workers ' + mdw.toFixed(1) + ' from stats.mom.gov.sg/statistics/employment, table "Annual employment change by Industry and Residential Status", Dec 2025: Overall Total less Total (excl MDW)' : ''),
    quality: parts === 1 ? 'measured' : 'estimated', method_id: parts === 1 ? 'm_jobs_workplace_share' : 'm_jobs_workplace_split',
    note: s === 'personal_household' ? 'With the ' + mdw.toFixed(1) + ' thousand foreign domestic workers, who work for households.' : parts === 1 ? 'Residents and foreign workers.' : 'The size of the group counts residents and foreign workers; its split is the survey\'s.' });
}
for (const s of SECTORS) {
  const before = surveyOf('SGP', s);
  checks.push({ iso3: 'SGP', indicator: 'employment_by_sector', category: s, check: 'second_source', second_source_id: 'ilostat_lfs_isco2', second_value: r6(before), difference_pct: before > 0 ? +((sg[s] / before - 1) * 100).toFixed(1) : '', result: Math.abs(sg[s] - before) <= 0.01 ? 'agrees' : 'differs_explained', ...CHK,
    second_year: '2025', note: (sg[s] * 100).toFixed(1) + '% here, ' + (before * 100).toFixed(1) + '% in the survey, which leaves out most of those on a work pass.' });
}

// Luxembourg
const ej = JSON.parse(readFileSync(EUROSTAT, 'utf8'));
const nIdx = ej.dimension.nace_r2.category.index;
const times = Object.keys(ej.dimension.time.category.index);
const nt = times.length;
const at = (code, t) => ej.value[String(nIdx[code] * nt + ej.dimension.time.category.index[t])];
// Luxembourg keeps most divisions of manufacturing, trade and transport to itself; those sections are split by the survey.
const year = [...times].reverse().find((t) => at('TOTAL', t) !== undefined && at('C', t) !== undefined);
const NACE = {
  agri: ['A'], mining: ['B'], utilities: ['D', 'E'], construction: ['F'], info_comms: ['J'], banking: ['K64', 'K66'], insurance: ['K65'], real_estate: ['L'],
  legal_account: ['M69_M70'], admin_support: ['N'], public_admin: ['O'], education: ['P'], health: ['Q86'], social_care: ['Q87_Q88'],
  arts_sport: ['R'], personal_household: ['S', 'T'],
};
const SPLIT_LU = { C: MFG, G: ['wholesale', 'retail'], H: ['transport', 'logistics'], I: ['hotels', 'food_service'] };
const total = at('TOTAL', year);
const sum = (codes) => codes.reduce((a, c) => { const v = at(c, year); if (v === undefined) { throw new Error('Eurostat LU ' + year + ': no ' + c); } return a + v; }, 0);
const lu = Object.fromEntries(Object.entries(NACE).map(([s, codes]) => [s, sum(codes) / total]));
lu.prof_other = (sum(['M']) - sum(['M69_M70'])) / total;
const sectionOf = {};
for (const [section, members] of Object.entries(SPLIT_LU)) {
  Object.assign(lu, split('LUX', members, sum([section]) / total));
  for (const s of members) { sectionOf[s] = section; }
}
let luTotal = 0;
for (const s of SECTORS) {
  luTotal += lu[s];
  const codes = NACE[s] ?? (s === 'prof_other' ? ['M', 'less M69_M70'] : [sectionOf[s]]);
  facts.push({ iso3: 'LUX', indicator: 'employment_by_sector', category: s, value: r6(lu[s]), unit: 'share', year, source_id: 'eurostat_nama_emp',
    locator: 'Eurostat nama_10_a64_e, EMP_DC (employment in the country), THS_PER, LU, ' + year + ': NACE ' + codes.join(' + ') + ' over TOTAL (' + total + ')',
    quality: sectionOf[s] ? 'estimated' : 'measured', method_id: sectionOf[s] ? 'm_jobs_workplace_split' : 'm_jobs_workplace_share',
    note: s === 'legal_account' ? 'Eurostat counts head offices and consulting (M70) with law and accounting.' : sectionOf[s] ? 'Eurostat gives section ' + sectionOf[s] + ' as a whole for Luxembourg; split by the survey.' : 'Everyone who works in Luxembourg, also those who live across the border.' });
  const before = surveyOf('LUX', s);
  checks.push({ iso3: 'LUX', indicator: 'employment_by_sector', category: s, check: 'second_source', second_source_id: 'ilostat_lfs_isco2', second_value: r6(before), difference_pct: before > 0 ? +((lu[s] / before - 1) * 100).toFixed(1) : '', result: Math.abs(lu[s] - before) <= 0.01 ? 'agrees' : 'differs_explained', ...CHK,
    second_year: '2014', note: (lu[s] * 100).toFixed(1) + '% of the ' + Math.round(total) + ' thousand jobs in Luxembourg, ' + (before * 100).toFixed(1) + '% in the survey of 2014, which counts the people who live there.' });
}
checks.push({ iso3: 'LUX', indicator: 'employment_by_sector', category: '', check: 'total', second_source_id: '', second_value: r6(luTotal), difference_pct: +((luTotal - 1) * 100).toFixed(2), result: Math.abs(luTotal - 1) < 0.005 ? 'agrees' : 'differs_open', ...CHK, note: 'The 28 shares add up to ' + luTotal.toFixed(4) + ' of all jobs.' });
const sgTotal = SECTORS.reduce((a, s) => a + sg[s], 0);
checks.push({ iso3: 'SGP', indicator: 'employment_by_sector', category: '', check: 'total', second_source_id: '', second_value: r6(sgTotal), difference_pct: +((sgTotal - 1) * 100).toFixed(2), result: Math.abs(sgTotal - 1) < 0.001 ? 'agrees' : 'differs_open', ...CHK, note: 'The 28 shares add up to ' + sgTotal.toFixed(4) + ' of the ' + sgAll.toFixed(1) + ' thousand in work that the four groups of SingStat count together.' });

const FH = ['iso3', 'indicator', 'category', 'value', 'unit', 'year', 'source_id', 'locator', 'quality', 'method_id', 'note'];
const CH = ['iso3', 'indicator', 'category', 'check', 'second_source_id', 'second_value', 'difference_pct', 'result', 'checked_by', 'checked_on', 'note', 'second_year', 'compared_value'];
writeFileSync('data/facts/labour_sectors_workplace.csv', toCsv(FH, facts));
writeFileSync('data/checks/labour_sectors_workplace.csv', toCsv(CH, checks));
writeFileSync('data/sources/labour_sectors_workplace.csv', toCsv(['source_id', 'title', 'publisher', 'url', 'accessed', 'licence'], [
  { source_id: 'singstat_emp_sector', title: 'Employment (Persons) By Sector, (As At Year-End), Annual, table M182841', publisher: 'Singapore Department of Statistics', url: 'https://tablebuilder.singstat.gov.sg/table/TS/M182841', accessed: READ, licence: 'No licence named' },
  { source_id: 'mom_sg_employment', title: 'Labour market statistics: employment', publisher: 'Ministry of Manpower, Singapore', url: 'https://www.mom.gov.sg/', accessed: READ, licence: 'Not for commercial reuse without its written permission' },
  { source_id: 'eurostat_nama_emp', title: 'National accounts: employment by industry, up to 64 industries', publisher: 'Eurostat', url: 'https://ec.europa.eu/eurostat/databrowser/view/nama_10_a64_e/default/table', accessed: READ, licence: 'Eurostat copyright notice: free reuse with acknowledgement (CC BY 4.0)' },
]));
writeFileSync('data/methods/labour_sectors_workplace.csv', toCsv(['method_id', 'title', 'explanation', 'formula', 'inputs'], [
  { method_id: 'm_jobs_workplace_share', title: 'Jobs where people work', explanation: 'Some surveys count only the people who live in a country. Where many come from abroad to work, as in Singapore and Luxembourg, we count the jobs in the country instead: from the records of every work pass in Singapore, from the national accounts in Luxembourg. Each kind of business gets its jobs over all jobs.', formula: 'jobs(kind) / jobs(all)', inputs: 'employment_by_sector' },
  { method_id: 'm_jobs_workplace_split', title: 'Jobs where people work, split by the survey', explanation: "Where the count of jobs keeps kinds of business together, for example all factories in Singapore, we split the group as the survey does among the people who live there. In Singapore the foreign domestic workers, who work for households, are counted with households.", formula: 'jobs(group) x survey share(kind) / survey share(group)', inputs: 'employment_by_sector' },
]));
console.log('SGP', SECTORS.map((s) => s + ' ' + (sg[s] * 100).toFixed(1)).join(', '));
console.log('LUX ' + year, SECTORS.map((s) => s + ' ' + (lu[s] * 100).toFixed(1)).join(', '));
await save();
