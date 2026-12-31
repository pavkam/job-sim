// Whom the state employs where the ILO has no survey that says it (state_employs.mjs has the others).
// Canada: its own survey. All work together: people in the government sector of the national accounts, OECD. Education, health and social care:
// what the state pays its own staff over all pay in the industry, times the employees among all at work there. Tried where a survey has the answer.
// Run: node scripts/data/state_employs_accounts.mjs, then state_employs.mjs, which lets the guesses follow
// (RESUME=1 reuses the downloads in data/raw/state_accounts, DRY=1 writes nothing)
import { existsSync, mkdirSync, readFileSync } from 'node:fs';
import { execFileSync } from 'node:child_process';
import { keep, records } from '../world/records.mjs';
import { parseLine } from './lib/csv.mjs';
import { curl } from './lib/download.mjs';
import { median } from './lib/fill.mjs';

const READ = '2026-12-31';
const WHO = 'researcher-2';
const RAW = 'data/raw/state_accounts/';
const BY_KIND = 'state_employed_by_isic';
const ALL = 'public_sector_share';
const METHOD = 'm_state_employs_accounts';
const OECD = 'https://sdmx.oecd.org/public/rest/data/OECD.SDD.NAD,';
const FROM = '?format=csvfile&startPeriod=2021';
mkdirSync(RAW, { recursive: true });
function fetched(name, url) {
  if (!(process.env.RESUME === '1' && existsSync(RAW + name))) {
    curl(['-sS', '-L', '--fail', '--max-time', '400', '-o', RAW + name, url]);
  }
  return RAW + name;
}
function rows(text) {
  const [head, ...lines] = text.replace(/^\uFEFF/, '').trim().split(/\r?\n/).map(parseLine);
  return lines.map((cells) => Object.fromEntries(head.map((column, i) => [column, cells[i]])));
}
const oecd = (name, query) => rows(readFileSync(fetched(name, OECD + query + FROM), 'utf8')).filter((row) => row.OBS_VALUE !== '');
const sum = (list) => list.reduce((a, b) => a + b, 0);
const mean = (list) => sum(list) / list.length;
const pct = (x) => (100 * x).toFixed(0) + '%';

const known = await records('facts');
const mineByKind = (f) => f.indicator === BY_KIND && (f.source_id === 'statcan_class_of_worker' || f.method_id === METHOD);
const survey = new Map(known.filter((f) => f.indicator === BY_KIND && f.quality !== 'estimated' && !mineByKind(f)).map((f) => [f.iso3 + f.category, Number(f.value)]));
const whole = new Map(known.filter((f) => f.indicator === ALL).map((f) => [f.iso3, f]));
const surveyed = new Set([...survey.keys()].map((key) => key.slice(0, 3)));
const facts = [];
const checks = [];
const errors = [];
const look = (row, more) => checks.push({ iso3: row.iso3, indicator: row.indicator, category: row.category, second_source_id: '', second_value: '', second_year: '', compared_value: '', difference_pct: '', checked_by: WHO, checked_on: READ, ...more });

// ---- Canada
const zip = fetched('canada.zip', 'https://www150.statcan.gc.ca/n1/tbl/csv/14100027-eng.zip');
const CANADA = { F: 'Construction [23]', C: 'Manufacturing [31-33]', I: 'Accommodation and food services [72]', O: 'Public administration [91]', P: 'Educational services [61]', Q: 'Health care and social assistance [62]' };
const NAICS = 'North American Industry Classification System (NAICS)';
const classes = rows(execFileSync('unzip', ['-p', zip, '14100027.csv'], { maxBuffer: 2 ** 28 }).toString('utf8')).filter((r) => r.GEO === 'Canada' && r.Gender === 'Total - Gender');
const newest = classes.map((r) => r.REF_DATE).sort().at(-1);
const people = (industry, who) => Number(classes.find((r) => r.REF_DATE === newest && r[NAICS] === industry && r['Class of worker'] === who).VALUE || NaN);
const canada = (industry) => people(industry, 'Public sector employees') / people(industry, 'Total employed, all classes of workers');
for (const [section, industry] of Object.entries(CANADA)) {
  const value = canada(industry);
  if (!Number.isFinite(value)) {
    continue;
  }
  const row = { iso3: 'CAN', indicator: BY_KIND, category: section };
  facts.push({ ...row, value: value.toFixed(4), unit: 'share', year: newest, source_id: 'statcan_class_of_worker', locator: '14-10-0027-01, Canada, ' + newest + ', ' + industry + ', public sector employees over all employed', quality: 'measured', method_id: 'm_state_employs', note: 'By the American list of industries, NAICS, which is close to ISIC here' });
  look(row, { check: 'second_source', result: 'no_second_source', note: 'Only the table of Statistics Canada was read. For all work together it gives ' + (100 * canada('Total employed, all industries')).toFixed(1) + '%, ours is ' + (100 * whole.get('CAN').value).toFixed(1) + '%' });
}

// ---- All work together, from the national accounts
const gather = (list, of) => {
  const found = {};
  for (const r of list) {
    ((found[r.REF_AREA] ??= {})[r.TIME_PERIOD] ??= {})[of(r)] = Number(r.OBS_VALUE);
  }
  return found;
};
const spent = gather(oecd('spending.csv', 'DSD_NASEC10@DF_TABLE11/A..S13...D1.......'), (r) => r.EXPENDITURE);
const paid = gather(oecd('pay.csv', 'DSD_NAMAIN10@DF_TABLE6/A..S1..D1.......'), (r) => r.ACTIVITY);
const work = gather(oecd('people.csv', 'DSD_NAMAIN10@DF_TABLE7/all').filter((r) => r.UNIT_MEASURE !== 'H'), (r) => r.TRANSACTION + r.ACTIVITY + r.UNIT_MEASURE);
const bySector = {};
for (const r of oecd('sectors.csv', 'DSD_NAMAIN10@DF_TABLE3_EMP_SECTOR/all')) {
  if (r.UNIT_MEASURE === 'PS') {
    ((bySector[r.REF_AREA] ??= {})[r.TIME_PERIOD] ??= {})[r.SECTOR] = Number(r.OBS_VALUE);
  }
}
/** Companies of the state count as the state where the country publishes them. */
const state = Object.entries(bySector).flatMap(([iso3, years]) => {
  const everybody = (y) => years[y].S1 ?? work[iso3]?.[y]?.EMP_TPS;
  const year = Object.keys(years).filter((y) => years[y].S13 > 0 && everybody(y) > 0).sort().at(-1);
  if (!year) {
    return [];
  }
  const { S13, S11001 = 0, S12001 = 0 } = years[year];
  return [{ iso3, year, companies: S11001 > 0, value: (S13 + S11001 + S12001) / everybody(year) }];
});
const guessed = (iso3) => iso3 === 'AUT' || whole.get(iso3)?.method_id === 'm_fill_cluster_median' || whole.get(iso3)?.source_id === 'oecd_people_by_sector';
const beside = state.filter(({ iso3 }) => whole.has(iso3) && !guessed(iso3)).map((s) => ({ ...s, off: s.value - Number(whole.get(s.iso3).value) }));
console.log('government sector beside surveys:', beside.map((s) => s.iso3 + ' ' + pct(s.value) + ' of ' + pct(Number(whole.get(s.iso3).value))).join(', '));
for (const { iso3, year, value, companies } of state.filter((s) => guessed(s.iso3))) {
  const row = { iso3, indicator: ALL, category: '' };
  facts.push({ ...row, value: value.toFixed(4), unit: 'share', year, source_id: 'oecd_people_by_sector', locator: 'DF_TABLE3_EMP_SECTOR, ' + iso3 + ', EMP, persons, S13' + (companies ? ' with S11001 and S12001' : '') + ' over all at work, ' + year, quality: 'measured', method_id: '', note: companies ? 'People who work in the government sector of the national accounts and in companies that the state owns' : 'People who work in the government sector of the national accounts. Companies that the state owns are not in it. In the surveys of other countries they probably are, so this is rather too low beside them' });
  look(row, { check: 'range', result: 'no_second_source', note: 'In ' + beside.length + ' countries that have a survey too, the accounts are ' + pct(-mean(beside.map((s) => s.off))).replace('%', '') + ' points lower on average, probably since companies of the state are missing. ' + (iso3 === 'AUT' ? 'Austria’s survey says 8%, but it has the state employ hardly anybody in schools whose pay the state pays, so it isn’t used. ' : '') + 'No second source' });
  if (iso3 === 'DEU') {
    look(row, { check: 'second_source', result: 'agrees', second_source_id: 'destatis_state_staff', second_value: '0.12', second_year: '2024', difference_pct: (100 * (0.12 / value - 1)).toFixed(1), note: 'The statistical office says that just under 12% of all at work in Germany work for the state, from its own count of staff on 30 June 2024' });
  }
}

// ---- Education, health and social care, from what is paid
function fromAccounts(iso3) {
  const year = Object.keys(spent[iso3] ?? {}).filter((y) => spent[iso3][y].GF09 && paid[iso3]?.[y]?.P && paid[iso3][y].Q).sort().at(-1);
  if (!year) {
    return undefined;
  }
  const [s, p, w] = [spent[iso3][year], paid[iso3][year], work[iso3]?.[year] ?? {}];
  const unit = ['PS', 'JB'].find((u) => w['SALP' + u] && w['EMPP' + u] && w['SALQ' + u] && w['EMPQ' + u]);
  const employees = (section) => (unit ? w['SAL' + section + unit] / w['EMP' + section + unit] : 1);
  const [low, high] = [s.GF07, s.GF07 + (s.GF10 ?? 0)].map((x) => Math.min(1, (x / p.Q) * employees('Q')));
  const all = bySector[iso3]?.[year]?.S13;
  const part = (section, x) => Math.min(1, x / p[section]) * w['SAL' + section + 'PS'];
  const sum = all && w.EMPOPS && w.SALPPS && w.SALQPS ? (w.EMPOPS + part('P', s.GF09) + (part('Q', s.GF07) + part('Q', s.GF07 + (s.GF10 ?? 0))) / 2) / all : undefined;
  return { year, sum, corrected: unit !== undefined, P: Math.min(1, (s.GF09 / p.P) * employees('P')), Q: (low + high) / 2, low, high };
}
const tried = Object.keys(spent).filter((iso3) => surveyed.has(iso3) && iso3 !== 'AUT').map((iso3) => ({ iso3, by: fromAccounts(iso3) })).filter(({ by }) => by);
const test = Object.fromEntries(['P', 'Q'].map((section) => {
  const misses = tried.map(({ iso3, by }) => by[section] - survey.get(iso3 + section));
  const plain = tried.map(({ iso3 }) => median(tried.filter((t) => t.iso3 !== iso3).map((t) => survey.get(t.iso3 + section))) - survey.get(iso3 + section));
  const sizes = misses.map(Math.abs).sort((a, b) => a - b);
  console.log(section, tried.map(({ iso3 }, i) => iso3 + ' ' + (100 * misses[i]).toFixed(0)).join(', '));
  return [section, { off: mean(sizes), guess: mean(plain.map(Math.abs)), most: sizes[Math.ceil(0.9 * sizes.length) - 1], side: mean(misses) }];
}));
Object.entries(test).forEach(([section, t]) => console.log(section, 'off by', pct(t.off), 'middle country by', pct(t.guess), 'nine in ten within', pct(t.most), 'to one side', pct(t.side)));
const lowOnes = tried.filter(({ by }) => by.Q < 0.25);
const lowSaid = lowOnes.filter(({ iso3, by }) => survey.get(iso3 + 'Q') > by.Q).length;
console.log('low in health:', lowSaid, 'of', lowOnes.length, 'surveys say more');
for (const iso3 of Object.keys(spent).filter((id) => whole.has(id) && !surveyed.has(id) && id !== 'CAN').sort()) {
  const by = fromAccounts(iso3);
  if (!by) {
    continue;
  }
  for (const section of ['P', 'Q']) {
    const [low, high] = [Math.max(0, by[section] - test[section].most), Math.min(1, by[section] + test[section].most)];
    const row = { iso3, indicator: BY_KIND, category: section };
    facts.push({ ...row, value: by[section].toFixed(2), unit: 'share', year: by.year, source_id: 'oecd_state_pay', locator: 'DF_TABLE11 D1 ' + (section === 'P' ? 'GF09' : 'GF07 and GF10') + ' / DF_TABLE6 D1 ' + section + ' x DF_TABLE7 SAL/EMP ' + section + ', ' + iso3 + ', ' + by.year, quality: 'estimated', method_id: METHOD, note: 'From the national accounts' + (section === 'Q' && by.Q < 0.25 ? '. It is rather too low than too high: where the accounts say so little, ' + lowSaid + ' of ' + lowOnes.length + ' surveys said more' : '') + (by.corrected ? '' : '. People who work for themselves are not taken off, since nobody publishes how many they are') });
    errors.push({ ...row, low: low.toFixed(2), high: high.toFixed(2), covers: '', source_id: '', locator: 'In nine of ten countries that have a survey too, this way comes that close to it' });
    look(row, { check: 'range', result: 'no_second_source', note: section === 'P' ? 'The way was tried on ' + tried.length + ' countries with a survey, not on this one' : 'By health alone ' + pct(by.low) + ', with all staff for social protection ' + pct(by.high) + '. We take the middle. Tried on ' + tried.length + ' countries with a survey, not on this one' });
    if (by.sum) {
      look(row, { check: 'total', result: by.sum <= 1.05 ? 'agrees' : 'differs_open', difference_pct: (100 * (by.sum - 1)).toFixed(1), note: 'Public administration as a whole, and our parts of education and of health and care, together are ' + pct(by.sum) + ' of the people whom the accounts count in the government sector. ' + (by.sum <= 1.05 ? 'The rest works elsewhere, such as on roads and in culture' : 'That is too many, so one of the parts is too high') });
    }
  }
}
console.log('sum beside the government sector:', Object.keys(spent).map((iso3) => [iso3, fromAccounts(iso3)?.sum]).filter(([, sum]) => sum).map(([iso3, sum]) => iso3 + ' ' + pct(sum)).join(', '));
console.log(facts.map((f) => f.iso3 + ' ' + (f.category || 'all') + ' ' + f.value).join(', '));
const sources = [
  { source_id: 'statcan_class_of_worker', title: 'Employment by class of worker and industry, annual (table 14-10-0027-01)', publisher: 'Statistics Canada', url: 'https://www150.statcan.gc.ca/t1/tbl1/en/tv.action?pid=1410002701', accessed: READ, licence: 'Statistics Canada Open Licence: free to use, adapt and pass on, source named' },
  { source_id: 'oecd_people_by_sector', title: 'National accounts: people at work by sector, among them the government', publisher: 'OECD', url: 'https://data-explorer.oecd.org/', accessed: READ, licence: 'OECD terms: free to use with attribution' },
  { source_id: 'destatis_state_staff', title: 'Öffentlicher Dienst 2024: Mehr Beschäftigte für Bildung und Kinderbetreuung, Pressemitteilung 212 vom 17. Juni 2025', publisher: 'Statistisches Bundesamt (Destatis)', url: 'https://www.destatis.de/DE/Presse/Pressemitteilungen/2025/06/PD25_212_741.html', accessed: READ, licence: 'quoted for figures; official German texts and statistics, source named' },
  { source_id: 'oecd_state_pay', title: 'National accounts: what the state pays its staff by purpose, and pay and people at work by industry', publisher: 'OECD', url: 'https://data-explorer.oecd.org/', accessed: READ, licence: 'OECD terms: free to use with attribution' },
];
const say = (t) => 'off by ' + (100 * t.off).toFixed(0) + ' points on average, and in nine of ten by at most ' + (100 * t.most).toFixed(0) + '. The middle value of the other countries would be off by ' + (100 * t.guess).toFixed(0);
const methods = [{ method_id: METHOD, title: 'Whom the state employs in schools, hospitals and care, from what it pays them', explanation: 'Some countries have no survey that says who employs teachers and nurses. The national accounts say what the state pays its own staff for education, for health and for social protection, and what everybody in these industries is paid. The one over the other is the state’s part of the pay. Part of the people there work for themselves and get no pay, so we take only the part who are employees.\n\nHealth and social care\nStaff for social protection also sits in offices that pay out pensions. So we work it out without them and with all of them, and take the middle.\n\nHow far off it is\nTried on ' + tried.length + ' countries that have a survey. Education is ' + say(test.P) + '. Health and care is ' + say(test.Q) + '. That is better than a plain guess, but still rough, so we give the range with each number.\n\nWhy the two differ\nWhere the state pays the teachers of a church school, the accounts often count the school as the state. People who work there may say that the church employs them.', formula: 'part = pay of the state’s staff / all pay in the industry x employees / all people at work in it', inputs: BY_KIND }];
const formulas = [{ method_id: METHOD, formula_tex: 'g_s = \\frac{W^{\\mathrm{state}}_s}{W_s} \\cdot \\frac{E_s}{N_s}', where: 'g_s: part of the people in industry s whom the state employs | W: pay, of the state’s own staff and of all | E_s: employees | N_s: all people at work', numbers_tex: '', values: '' }];
if (process.env.DRY !== '1') {
  await keep({ by: WHO, mine: (row) => (row.indicator === BY_KIND || row.indicator === ALL) && facts.some((f) => f.indicator === row.indicator && f.iso3 === row.iso3 && f.category === (row.category ?? '')), facts, errors, checks, sources, methods, formulas });
}
