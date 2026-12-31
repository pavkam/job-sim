/**
 * Worry about jobs: the EU consumer survey's balance of people who expect unemployment to rise over the next 12 months.
 * Measures what drives it (the level and the speed of unemployment), what it foretells, and who cuts large purchases.
 * Writes data/facts/labour_worry.csv (start value per EU country), data/checks/labour_worry.csv and data/effects/labour_worry.csv.
 * Run: node scripts/data/labour_worry.mjs  (RESUME=1 reuses data/raw/worry/)
 */
import { execFileSync } from 'node:child_process';
import { mkdir } from 'node:fs/promises';
import { fetchOpen } from './lib/download.mjs';
import { existsSync, readFile, save, writeFile } from './lib/tables.mjs';

const RAW = 'data/raw/worry';
const UA = 'Mozilla/5.0 (compatible; open-data-research/1.0)';
const ES = 'https://ec.europa.eu/eurostat/api/dissemination/statistics/1.0/data/';
const ECFIN = 'https://ec.europa.eu/economy_finance/db_indicators/surveys/documents/series/nace2_ecfin_2611/consumer_subsectors_nace2.zip';
const ME = 'researcher-1';
const today = new Date().toISOString().slice(0, 10);
const EU = ['BE', 'BG', 'CZ', 'DK', 'DE', 'EE', 'IE', 'EL', 'ES', 'FR', 'HR', 'IT', 'CY', 'LV', 'LT', 'LU', 'HU', 'MT', 'NL', 'AT', 'PL', 'PT', 'RO', 'SI', 'SK', 'FI', 'SE'];
const ISO3 = { BE: 'BEL', BG: 'BGR', CZ: 'CZE', DK: 'DNK', DE: 'DEU', EE: 'EST', IE: 'IRL', EL: 'GRC', ES: 'ESP', FR: 'FRA', HR: 'HRV', IT: 'ITA', CY: 'CYP', LV: 'LVA', LT: 'LTU', LU: 'LUX', HU: 'HUN', MT: 'MLT', NL: 'NLD', AT: 'AUT', PL: 'POL', PT: 'PRT', RO: 'ROU', SI: 'SVN', SK: 'SVK', FI: 'FIN', SE: 'SWE' };

async function download(name, url) {
  const file = RAW + '/' + name;
  if (process.env.RESUME && existsSync(file)) {return file;}
  const res = await fetchOpen(url, { headers: { 'User-Agent': UA } });
  if (!res.ok) {throw new Error(url + ': ' + res.status);}
  await writeFile(file, Buffer.from(await res.arrayBuffer()));
  return file;
}

async function eurostat(name, dataset, query) {
  const file = await download(name + '.json', ES + dataset + '?format=JSON&lang=EN&' + query);
  const json = JSON.parse(await readFile(file, 'utf8'));
  const out = {};
  for (const [key, value] of Object.entries(json.value ?? {})) {
    let n = Number(key);
    const at = {};
    for (let i = json.id.length - 1; i >= 0; i--) {
      const dim = json.id[i];
      const pos = n % json.size[i];
      n = Math.floor(n / json.size[i]);
      const index = json.dimension[dim].category.index;
      at[dim] = Object.keys(index).find((c) => index[c] === pos);
    }
    (out[at.geo] ??= {})[at.time] = value;
  }
  return out;
}

/** Month n months after "YYYY-MM". */
function shift(t, n) {
  const [y, m] = t.split('-').map(Number);
  const k = y * 12 + m - 1 + n;
  return Math.floor(k / 12) + '-' + String((k % 12) + 1).padStart(2, '0');
}

/** Least squares within countries: each country's own mean is taken out first. */
function within(points, k) {
  const groups = {};
  for (const p of points) {(groups[p.g] ??= []).push(p);}
  const rows = [];
  for (const list of Object.values(groups)) {
    const my = list.reduce((s, p) => s + p.y, 0) / list.length;
    const mx = Array.from({ length: k }, (_, i) => list.reduce((s, p) => s + p.x[i], 0) / list.length);
    for (const p of list) {rows.push({ y: p.y - my, x: p.x.map((v, i) => v - mx[i]) });}
  }
  const a = Array.from({ length: k }, () => Array(k + 1).fill(0));
  for (const r of rows) {
    for (let i = 0; i < k; i++) {
      a[i][k] += r.x[i] * r.y;
      for (let j = 0; j < k; j++) {a[i][j] += r.x[i] * r.x[j];}
    }
  }
  for (let i = 0; i < k; i++) {
    for (let r = 0; r < k; r++) {
      if (r === i) {continue;}
      const f = a[r][i] / a[i][i];
      for (let c = i; c <= k; c++) {a[r][c] -= f * a[i][c];}
    }
  }
  return a.map((r, i) => Math.round((r[k] / r[i]) * 1000) / 1000);
}

const quartiles = (list) => {
  const s = [...list].sort((x, y) => x - y);
  return [0.25, 0.5, 0.75].map((q) => s[Math.floor(s.length * q)]);
};

await mkdir(RAW, { recursive: true });
const geo = EU.map((g) => 'geo=' + g).join('&');
const worry = await eurostat('worry', 'ei_bsco_m', 's_adj=SA&unit=BAL&indic=BS-UE-NY&' + geo + '&sinceTimePeriod=2000-01');
const jobless = await eurostat('unemployment', 'une_rt_m', 's_adj=SA&age=TOTAL&sex=T&unit=PC_ACT&' + geo + '&sinceTimePeriod=1999-01');

// What drives worry, and what it foretells
const drive = [];
const ahead = [];
for (const g of EU) {
  for (const [t, w] of Object.entries(worry[g] ?? {})) {
    const u = jobless[g]?.[t];
    const before = jobless[g]?.[shift(t, -12)];
    const after = jobless[g]?.[shift(t, 12)];
    if (u !== undefined && before !== undefined) {drive.push({ g, y: w, x: [u, u - before] });}
    if (u !== undefined && after !== undefined) {ahead.push({ g, y: after - u, x: [w] });}
  }
}
const [perLevel, perRise] = within(drive, 2);
const [foretells] = within(ahead, 1);
const own = EU.map((g) => ({ g, d: drive.filter((p) => p.g === g), a: ahead.filter((p) => p.g === g) }))
  .filter((c) => c.d.length >= 60 && c.a.length >= 60)
  .map((c) => ({ drive: within(c.d, 2), ahead: within(c.a, 1)[0] }));
const levelQ = quartiles(own.map((c) => c.drive[0]));
const riseQ = quartiles(own.map((c) => c.drive[1]));
const aheadQ = quartiles(own.map((c) => c.ahead));
console.log('Worry = ' + perLevel + ' x unemployment + ' + perRise + ' x its rise over 12 months, within ' + drive.length + ' country months; ' + own.length + ' countries: level ' + levelQ.join('/') + ', rise ' + riseQ.join('/'));
console.log('One point of worry foretells ' + foretells + ' points more unemployment a year later (countries ' + aheadQ.join('/') + ')');

// Who cuts large purchases: the Commission's survey by income quarter
const zip = await download('consumer_subsectors.zip', ECFIN);
const BOOK = 'consumer_subsectors_sa_m_nace2.xlsx';
const book = RAW + '/' + BOOK;
if (!existsSync(book) || !process.env.RESUME) {execFileSync('unzip', ['-o', '-q', zip, BOOK, '-d', RAW]);}
/** Reads one sheet of an Excel book: by country, question and row, the balance. Row order stands for time. */
function workbook(book) {
  const part = (path) => execFileSync('unzip', ['-p', book, path], { maxBuffer: 1 << 30 }).toString('utf8');
  const strings = [...part('xl/sharedStrings.xml').matchAll(/<si>([\s\S]*?)<\/si>/g)].map((m) =>
    [...m[1].matchAll(/<t[^>]*>([^<]*)<\/t>/g)].map((t) => t[1]).join(''),
  );
  const rels = {};
  for (const m of part('xl/_rels/workbook.xml.rels').matchAll(/<Relationship [^>]*>/g)) {
    rels[m[0].match(/Id="([^"]+)"/)[1]] = m[0].match(/Target="([^"]+)"/)[1];
  }
  const sheetOf = {};
  for (const m of part('xl/workbook.xml').matchAll(/<sheet [^>]*>/g)) {
    sheetOf[m[0].match(/name="([^"]+)"/)[1]] = 'xl/' + rels[m[0].match(/r:id="([^"]+)"/)[1]].replace(/^\/?xl\//, '');
  }
  return (name) => {
    const out = {};
    let head = null;
    let row = 0;
    for (const r of part(sheetOf[name]).matchAll(/<row[^>]*>([\s\S]*?)<\/row>/g)) {
      const cells = {};
      for (const c of r[1].matchAll(/<c r="([A-Z]+)\d+"([^>]*)>(?:<f>[^<]*<\/f>)?<v>([^<]*)<\/v><\/c>/g)) {
        cells[c[1]] = c[2].includes('t="s"') ? strings[Number(c[3])] : c[3];
      }
      if (!head) {
        head = cells;
        continue;
      }
      row++;
      for (const [col, code] of Object.entries(head)) {
        const v = cells[col];
        if (!code.startsWith('CONS.') || v === undefined || v === 'NA') {
          continue;
        }
        const [, g, , q] = code.split('.');
        ((out[g] ??= {})[q] ??= {})[row] = Number(v);
      }
    }
    return out;
  };
}
const sheet = workbook(book);
const TOTALS = 'consumer_total_sa_nace2.xlsx';
const totalZip = await download('consumer_total.zip', ECFIN.replace('consumer_subsectors_nace2', 'consumer_total_sa_nace2'));
if (!existsSync(RAW + '/' + TOTALS) || !process.env.RESUME) {
  execFileSync('unzip', ['-o', '-q', totalZip, TOTALS, '-d', RAW]);
}
const QUARTERS = ['RE1', 'RE2', 'RE3', 'RE4'];
const cut = {};
for (const s of QUARTERS) {
  const data = sheet(s);
  const big = [];
  const save = [];
  for (const [g, o] of Object.entries(data)) {
    if (g === 'EU' || g === 'EA' || !o['7']) {continue;}
    for (const [t, w] of Object.entries(o['7'])) {
      if (o['9']?.[t] !== undefined) {big.push({ g, y: o['9'][t], x: [w] });}
      if (o['11']?.[t] !== undefined) {save.push({ g, y: o['11'][t], x: [w] });}
    }
  }
  cut[s] = { big: within(big, 1)[0], save: within(save, 1)[0], n: big.length, lo: Math.min(...big.map((p) => p.x[0])), hi: Math.max(...big.map((p) => p.x[0])) };
  console.log(s + ': planned large purchases ' + cut[s].big + ', planned saving ' + cut[s].save + ' per point of worry (' + cut[s].n + ' country months)');
}
const total = workbook(RAW + '/' + TOTALS)('CONSUMER MONTHLY');

// Start value: the mean of the last 12 months, as a share (a balance of 100 is 1)
const q = (s) => '"' + String(s).replaceAll('"', '""') + '"';
const facts = [];
const checks = [];
for (const g of EU) {
  const months = Object.keys(worry[g] ?? {}).sort().slice(-12);
  if (months.length < 12) {continue;}
  const mean = months.reduce((s, t) => s + worry[g][t], 0) / 12;
  const value = Math.round(mean * 10) / 1000;
  const year = Number(months[11].slice(0, 4));
  facts.push([ISO3[g], 'unemployment_worry', '', value, 'share', year, 'eurostat_ei_bsco_m', q('BS-UE-NY, seasonally adjusted balance, mean of ' + months[0] + ' to ' + months[11]), 'measured', 'm_worry_mean_12m', ''].join(','));
  const rows = Object.keys(total[g]?.['7'] ?? {}).map(Number).sort((a, b) => a - b).slice(-12);
  const second = rows.length === 12 ? Math.round((rows.reduce((s, r) => s + total[g]['7'][r], 0) / 12) * 10) / 1000 : null;
  const diff = second === null ? '' : Math.round((Math.abs(second - value) * 1000) / 10) / 10;
  const result = second === null ? 'no_second_source' : Math.abs(second - value) <= 0.02 ? 'agrees' : 'differs_open';
  checks.push([ISO3[g], 'unemployment_worry', '', 'second_source', second === null ? '' : 'ecfin_consumer_survey', second ?? '', diff, result, ME, today, q(second === null ? 'Not in the Commission file' : 'Last 12 months of question 7 in the Commission file; difference in points of the balance')].join(','));
}
await writeFile('data/facts/labour_worry.csv', 'iso3,indicator,category,value,unit,year,source_id,locator,quality,method_id,note\n' + facts.join('\n') + '\n');
await writeFile('data/checks/labour_worry.csv', 'iso3,indicator,category,check,second_source_id,second_value,difference_pct,result,checked_by,checked_on,note\n' + checks.join('\n') + '\n');

const r = (v) => Math.round(v * 100) / 100;
const quarterText = QUARTERS.map((s, i) => 'quarter ' + (i + 1) + ' ' + cut[s].big).join(', ');
const EFFECTS = [
  ['worry_per_unemployment_rise', 'unemployment_change_12m', 'unemployment_worry', 'points', r(perRise), r(riseQ[0]), r(riseQ[2]), 'points of worry (of 100) per point that unemployment rose over the last 12 months', 0, 'WLD', 'eurostat_ei_bsco_m|eurostat_une_rt_m', q('Our calculation (scripts/data/labour_worry.mjs): ' + drive.length + ' country months of 27 EU countries since 2000, within each country, with the level of unemployment beside it'), 'medium', q('Low and high are the middle half of the 27 countries. The speed matters far more than the level: a rise of 1 point in a year adds as much worry as a level ' + Math.round(perRise / perLevel) + ' points higher.')],
  ['worry_per_unemployment_level', 'unemployment_rate', 'unemployment_worry', 'points', r(perLevel), r(levelQ[0]), r(levelQ[2]), 'points of worry (of 100) per point of unemployment, at the same speed', 0, 'WLD', 'eurostat_ei_bsco_m|eurostat_une_rt_m', q('Our calculation (scripts/data/labour_worry.mjs), the same regression'), 'low', q('Countries differ even in sign: people get used to a high level. Low and high are the middle half of the 27 countries.')],
  ['expected_unemployment_per_worry', 'unemployment_worry', 'expected_unemployment', 'points', foretells, aheadQ[0], aheadQ[2], 'points more unemployment a year later that one point of worry foretells', 12, 'WLD', 'eurostat_ei_bsco_m|eurostat_une_rt_m', q('Our calculation (scripts/data/labour_worry.mjs): ' + ahead.length + ' country months, rise of unemployment over the next 12 months on worry now, within each country'), 'medium', q('Evidence only: it links worry to the unemployment people expect, the measure on which Carroll, Slacalek and Sommer find precautionary_saving (expected = unemployment now + this x the change of worry). The model drives the saving of people in work by worry itself. Low and high are the middle half of the countries.')],
  ['large_purchases_per_worry', 'unemployment_worry', 'durable_spending', 'points', r(QUARTERS.reduce((s, k) => s + cut[k].big, 0) / 4), r(Math.max(...QUARTERS.map((k) => cut[k].big))), r(Math.min(...QUARTERS.map((k) => cut[k].big))), 'points fewer people (of 100) who plan large purchases per point of worry', 0, 'WLD', 'ecfin_consumer_survey|harmenberg_oberg_2016', q('Our calculation (scripts/data/labour_worry.mjs): questions 7 and 9 of the Commission consumer survey by income quarter, within each country: ' + quarterText + '. Harmenberg and Oberg, abstract: durables respond strongly to unemployment risk, other spending hardly'), 'medium', q('The same in all four income quarters: people with low pay cut large purchases as much as the rest, although they plan to save less, not more, as worry rises (planned saving ' + QUARTERS.map((s) => cut[s].save).join(', ') + '). A survey of plans, not of money spent.')],
];
EFFECTS.push([
  'worry_output',
  'unemployment_worry',
  'output_per_worker',
  'share',
  0.01,
  0,
  0.02,
  q('share less made per person in work at the highest worry (a balance of 100), in proportion below it'),
  0,
  'WLD',
  'team_model|sverke_2019',
  q('Our own guess, at the request of the user. Sverke and others, Table 2 (PDF p. 11): job insecurity and task performance, correlation -0.14 (-0.17 corrected), 53 studies'),
  'low',
  q('No study measures a size: the evidence is correlations, and in the 10 studies that follow people over time it is about 0 (-0.04, range includes zero). Weakest in Scandinavia, strongest in southern Europe. Low 0 is that finding; 1% and 2% are ours.'),
]);
await writeFile('data/effects/labour_worry.csv', 'effect_id,cause,outcome,form,default,low,high,unit,lag_months,applies_to,source_ids,locator,confidence,note\n' + EFFECTS.map((e) => e.map((v, i) => (i === 7 ? q(v) : v)).join(',')).join('\n') + '\n');
console.log(facts.length + ' start values, ' + checks.filter((c) => c.includes(',agrees,')).length + ' agree with the Commission file; ' + EFFECTS.length + ' effects');

// From which values to which values the data behind each effect went, so the app can say when a run goes beyond them
const r3 = (v) => Math.round(v * 1000) / 1000;
const range = (list) => [r3(Math.min(...list) / 100), r3(Math.max(...list) / 100)];
const months = (list) => list.length + ' country months, ' + EU.length + ' EU countries, 2000-2026';
const SPANS = [
  ['worry_per_unemployment_rise', 'unemployment_change_12m', ...range(drive.map((p) => p.x[1])), 'share', 'eurostat_une_rt_m', 'Our calculation (scripts/data/labour_worry.mjs): rise of unemployment over 12 months in the ' + months(drive), 'Points of unemployment as a share (0.05 is 5 points); a fall is negative.'],
  ['worry_per_unemployment_level', 'unemployment_rate', ...range(drive.map((p) => p.x[0])), 'share', 'eurostat_une_rt_m', 'Our calculation (scripts/data/labour_worry.mjs): unemployment in the ' + months(drive), 'Monthly unemployment rate, seasonally adjusted.'],
  ['expected_unemployment_per_worry', 'unemployment_worry', ...range(ahead.map((p) => p.x[0])), 'share', 'eurostat_ei_bsco_m', 'Our calculation (scripts/data/labour_worry.mjs): worry in the ' + months(ahead), 'Balance of those who expect more unemployment over those who expect less, as a share (as unemployment_worry).'],
  ['large_purchases_per_worry', 'unemployment_worry', r3(Math.min(...QUARTERS.map((k) => cut[k].lo)) / 100), r3(Math.max(...QUARTERS.map((k) => cut[k].hi)) / 100), 'share', 'ecfin_consumer_survey', 'Our calculation (scripts/data/labour_worry.mjs): worry by income quarter, consumer_subsectors_sa_m_nace2.xlsx sheets RE1-RE4, question 7', 'Balance as a share, for one income quarter of one country in one month.'],
  ['worry_output', 'unemployment_worry', '', '', 'share', 'team_model', 'Not stated: a rule of ours, not measured', 'No study measured this effect; it is our guess (see the effect).'],
];
await mkdir('data/spans', { recursive: true });
await writeFile('data/spans/labour_worry.csv', 'effect_id,input,low,high,unit,source_ids,locator,note\n' + SPANS.map((s) => s.map((v, i) => ([6, 7].includes(i) ? q(v) : v)).join(',')).join('\n') + '\n');
console.log(SPANS.map((s) => s[0] + ' ' + s[1] + ' ' + s[2] + ' to ' + s[3]).join('\n'));
await save();
