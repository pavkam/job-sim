// What the law gives a worker whose job ends: months of notice and of severance pay after 1, 5 and 10 years, and how long people
// have been in their job. World Bank, Employing Workers (rules of 2019, the last year of the series), and OECD.
// Run: node scripts/data/job_end.mjs (RESUME=1 reuses the downloads in data/raw/job_end)
import { mkdirSync } from 'node:fs';
import { parseLine, quote } from './lib/csv.mjs';
import { readXlsx } from './lib/office.mjs';
import { curl } from './lib/download.mjs';
import { existsSync, readFileSync, readTable, readdirSync, save, writeFileSync } from './lib/tables.mjs';

const READ = '2026-12-30';
const WHO = 'researcher-2';
const RAW = 'data/raw/job_end/';
mkdirSync(RAW, { recursive: true });
const fetchTo = (url, file, extra = []) => {
  if (!(process.env.RESUME === '1' && existsSync(RAW + file))) {
    curl(['-sS', '-L', '--fail', '--max-time', '300', '-A', 'Mozilla/5.0 (data research)', ...extra, '-o', RAW + file, url]);
  }
  return RAW + file;
};
const PANEL = 'https://www.worldbank.org/content/dam/misc/employing-workers/EW04-20_Panel_Dataset_Regulations-of-Employment_2003-2019.xlsx';
const TENURE = 'https://sdmx.oecd.org/public/rest/data/OECD.ELS.SAE,DSD_TENURE@DF_TENURE_AVE,1.0/all?startPeriod=2015&dimensionAtObservation=AllDimensions';
const COUNTRIES = new Set(readTable('data/taxonomy/countries.csv').map((c) => c.iso3).filter((c) => c !== 'WLD'));

const facts = [];
const checks = [];
const r3 = (x) => Number(x.toFixed(3));

// ---- (1) notice and severance
// The table counts weeks, a month as 52 / 12 of them.
const WEEKS = 52 / 12;
/** Codes of the World Bank that differ from ISO. */
const CODE = { ROM: 'ROU', ZAR: 'COD', TMP: 'TLS', WBG: 'PSE', KSV: 'XKX' };
const rows = readXlsx(fetchTo(PANEL, 'ew_panel.xlsx'), 'xl/worksheets/sheet2.xml');
const head = rows.findIndex((r) => r[0] === 'Economy' && r[1] === 'Economy Code');
const column = (words, years) => {
  const at = rows[head].findIndex((h) => h.startsWith(words) && h.includes('for a worker with ' + years + ' year'));
  if (at < 0) {
    throw new Error('no column: ' + words + ', ' + years);
  }
  return at;
};
const TERMS = [['y1', '1', 'one year'], ['y5', '5', 'five years'], ['y10', '10', 'ten years']];
const KINDS = [
  ['notice_months', 'Notice period for redundancy dismissal', 'Notice before a layoff'],
  ['severance_months', 'Severance pay for redundancy dismissal', 'Severance pay in a layoff'],
];
const YEAR_COLUMN = rows[head].indexOf('EW Year');
const LAST = Math.max(...rows.slice(head + 1).map((r) => Number(r[YEAR_COLUMN])).filter((y) => y > 0));
if (LAST !== 2020) {
  throw new Error('the table has a newer year: ' + LAST);
}
const noLayoffs = [];
const seen = new Set();
const law = {};
for (const r of rows.slice(head + 1).filter((x) => Number(x[YEAR_COLUMN]) === LAST)) {
  // Eleven large countries have a second city, with an ending such as _Rio. The first is the largest one.
  if (r[1].includes('_')) {
    continue;
  }
  const iso = CODE[r[1]] ?? r[1];
  if (!COUNTRIES.has(iso)) {
    throw new Error('unknown economy ' + r[1] + ' ' + r[0]);
  }
  if (seen.has(iso)) {
    throw new Error(iso + ' twice');
  }
  seen.add(iso);
  for (const [id, words, plain] of KINDS) {
    const values = TERMS.map(([, years]) => r[column(words, years)]);
    if (values.every((v) => v === 'No Practice')) {
      noLayoffs.push(iso);
      continue;
    }
    TERMS.forEach(([term, years, spoken], i) => {
      const weeks = Number(values[i]);
      if (values[i] === '' || !(weeks >= 0 && weeks <= 260)) {
        throw new Error(iso + ' ' + id + ' ' + term + ': ' + values[i]);
      }
      ((law[id] ??= {})[iso] ??= {})[term] = weeks / WEEKS;
      facts.push([iso, id, term, r3(weeks / WEEKS), 'months', 2019, 'wb_employing_workers', 'Panel 2003-2019, EW2020, ' + r[0].trim() + ', ' + words + ', ' + years + (years === '1' ? ' year' : ' years') + ' of tenure: ' + Number(weeks.toFixed(2)) + (weeks === 1 ? ' week' : ' weeks'), 'measured', 'm_weeks_to_months', plain + ' after ' + spoken + ' in the job, as the law had it in 2019']);
    });
  }
}
// More years in the job should never give less.
for (const [id, by] of Object.entries(law)) {
  for (const [iso, v] of Object.entries(by)) {
    const rises = v.y1 <= v.y5 + 1e-9 && v.y5 <= v.y10 + 1e-9;
    checks.push([iso, id, '', 'range', '', '', '', rises ? 'no_second_source' : 'differs_open', WHO, READ, (rises ? 'From 0 to 60 months and never less after more years. ' : 'Less after more years, which a law seldom says. ') + 'No second source for all countries was found that a program may read', '', '']);
  }
}

// ---- the laws that we read ourselves, as the second source: months of pay for each year in the job, times five
const own = {};
for (const file of readdirSync('data/facts').filter((f) => f.endsWith('.csv') && f !== 'labour_job_end.csv')) {
  for (const l of readFileSync('data/facts/' + file, 'utf8').split('\n').filter((x) => x.includes(',severance_months_per_year,'))) {
    const c = parseLine(l);
    own[c[0]] = { value: Number(c[3]), year: c[5], source: c[6], locator: c[7] };
  }
}
/** Not a law: what companies in Singapore usually pay. */
const PRACTICE = { SGP: 'Our own source has what companies usually pay, about a month for each year; the law asks for nothing, so 0 is right for the law' };
for (const [iso, o] of Object.entries(own)) {
  const ours = law.severance_months[iso]?.y5;
  if (ours === undefined) {
    continue;
  }
  const second = 5 * o.value;
  const diff = ours > 0 ? ((second - ours) / ours) * 100 : 100;
  checks.push([iso, 'severance_months', 'y5', 'second_source', o.source, r3(second), diff.toFixed(1), Math.abs(diff) <= 10 ? 'agrees' : PRACTICE[iso] ? 'differs_explained' : 'differs_open', WHO, READ, PRACTICE[iso] ?? 'The law as we read it: ' + o.value + ' months for each year, five times', o.year, r3(ours)]);
}

// ---- (2) how long people have been in their job
const tenure = {};
for (const l of readFileSync(fetchTo(TENURE, 'oecd_tenure.csv', ['-H', 'Accept: application/vnd.sdmx.data+csv']), 'utf8').split('\n')) {
  if (!l.includes(',TENURE_EMP_DEP,Y,_T,_T,_T,A,')) {
    continue;
  }
  const c = parseLine(l.trim());
  // The OECD has 0 for the United Kingdom in 2025: a gap, not a time.
  if (COUNTRIES.has(c[1]) && Number(c[9]) > 0) {
    (tenure[c[1]] ??= {})[c[8]] = Number(c[9]);
  }
}
for (const [iso, by] of Object.entries(tenure).sort()) {
  const years = Object.keys(by).sort();
  const year = years.at(-1);
  facts.push([iso, 'job_tenure_years', '', r3(by[year]), 'years', year, 'oecd_job_tenure', 'DSD_TENURE@DF_TENURE_AVE, ' + iso + ', TENURE_EMP_DEP, all ages, both sexes, ' + year, 'measured', '', 'Years that employees have been with their employer, on average']);
  const before = years.length > 1 ? by[years.at(-2)] : undefined;
  const jump = before === undefined ? 0 : ((by[year] - before) / before) * 100;
  checks.push([iso, 'job_tenure_years', '', 'range', '', before === undefined ? '' : r3(before), before === undefined ? '' : (-jump).toFixed(1), Math.abs(jump) > 15 ? 'differs_open' : 'no_second_source', WHO, READ, before === undefined ? 'One year only' : 'The year before, ' + years.at(-2) + ', had ' + r3(before) + '. No second source', before === undefined ? '' : years.at(-2), before === undefined ? '' : r3(by[year])]);
}

const METHODS = [
  ['m_weeks_to_months', 'From weeks to months', 'The World Bank gives weeks of pay. A year has 52 weeks and 12 months, so a month is 52 / 12 weeks.\n\nWhat the table asks\nEvery country gets the same question, so that the answers can be compared: a cashier of 19 years in a food shop with 60 workers, in the largest city, who loses the job because the company needs fewer people. The answers come from local lawyers and officials.\n\nWhat it leaves out\nThe rules are those of 2019, the last year of this series. The numbers are the least that the law or a general agreement asks for. Many companies pay more, and people without a contract get nothing. In Bolivia, Oman, Tonga and Venezuela the law did not allow layoffs because a company needs fewer people, so they have no number here.', 'months = weeks / (52 / 12)', 'notice_months|severance_months'],
];
const SOURCES = [
  ['wb_employing_workers', 'Employing Workers, panel of the regulations of employment 2003 to 2019', 'World Bank', PANEL, 'CC BY 4.0'],
  ['oecd_job_tenure', 'Employment by job tenure intervals: average job tenure', 'OECD', 'https://data-explorer.oecd.org/vis?df[ds]=dsDisseminateFinalDMZ&df[id]=DSD_TENURE%40DF_TENURE_AVE&df[ag]=OECD.ELS.SAE', 'OECD terms and conditions'],
];
const TEX = [['m_weeks_to_months', 'm = \\dfrac{w}{52 / 12}', 'm: months of pay | w: weeks of pay in the table [weeks]', '', '']];

const csv = (h, list) => h + '\n' + list.map((r) => r.map(quote).join(',')).join('\n') + '\n';
writeFileSync('data/facts/labour_job_end.csv', csv('iso3,indicator,category,value,unit,year,source_id,locator,quality,method_id,note', facts));
writeFileSync('data/checks/labour_job_end.csv', csv('iso3,indicator,category,check,second_source_id,second_value,difference_pct,result,checked_by,checked_on,note,second_year,compared_value', checks));
writeFileSync('data/methods/job_end.csv', csv('method_id,title,explanation,formula,inputs', METHODS));
writeFileSync('data/sources/job_end.csv', csv('source_id,title,publisher,url,accessed,licence', SOURCES.map(([id, t, p, u, l]) => [id, t, p, u, READ, l])));
const formulas = readFileSync('data/formulas/methods.csv', 'utf8').split('\n').filter(Boolean);
const have = new Set(formulas.map((l) => l.split(',')[0]));
writeFileSync('data/formulas/methods.csv', [...formulas, ...TEX.filter((t) => !have.has(t[0])).map((t) => t.map(quote).join(','))].join('\n') + '\n');
const open = checks.filter((c) => c[7] === 'differs_open').map((c) => c[0] + ' ' + c[1]);
console.log(JSON.stringify({ facts: facts.length, economies: seen.size, noLayoffs: [...new Set(noLayoffs)], own: checks.filter((c) => c[3] === 'second_source').map((c) => c[0] + ' ' + c[6]), tenure: Object.keys(tenure).length, open, missing: [...COUNTRIES].filter((c) => !seen.has(c)).join(' ') }));
await save();
