// The legal minimum wage over the pay of the middle employee, where the ILO has the minimum and average pay but no middle pay.
// pay_floor.mjs has all other countries. The middle is average pay times our own ratio of the two (pay_median).
// Run: node scripts/data/minimum_from_average.mjs (RESUME=1 reuses the downloads in data/raw/minimum_from_average, DRY=1 writes nothing)
import { existsSync, mkdirSync, readFileSync } from 'node:fs';
import { gunzipSync } from 'node:zlib';
import { keep, records } from '../world/records.mjs';
import { parseLine } from './lib/csv.mjs';
import { curl } from './lib/download.mjs';
import { median } from './lib/fill.mjs';

const READ = '2026-12-31';
const WHO = 'researcher-2';
const RAW = 'data/raw/minimum_from_average/';
const INDICATOR = 'minimum_wage_to_middle_pay';
const METHOD = 'm_minimum_from_average';
const OLDEST = 2014;
mkdirSync(RAW, { recursive: true });
function ilo(id) {
  const file = RAW + id + '.csv.gz';
  if (!(process.env.RESUME === '1' && existsSync(file))) {
    curl(['-sS', '-L', '--fail', '--max-time', '300', '-o', file, 'https://rplumber.ilo.org/data/indicator/?id=' + id + '&lang=en&type=code&format=.csv.gz&channel=ilostat&timefrom=2010']);
  }
  const [head, ...lines] = gunzipSync(readFileSync(file)).toString('utf8').split('\n').filter(Boolean).map(parseLine);
  return lines.map((cells) => Object.fromEntries(cells.map((cell, i) => [head[i], cell]))).filter((row) => Number(row.obs_value) > 0);
}
const money = (row) => /T30:\d+/.exec(row.note_indicator)?.[0];
/** Whom the minimum holds for, in the ILO's own words. Only one that holds for the whole country, or its lowest one, is taken. */
const KINDS = { 'I19:3444': 'one for the whole country', 'I19:6286': 'a floor for the whole country', 'I19:3445': 'by region, the ILO gives one of them', 'I19:6287': 'that of unskilled workers', 'I19:6292': 'that of factories' };
const kindOf = (row) => /I19:\d+/.exec(row.note_indicator)?.[0];

const all = await records('facts');
const middleOf = new Map(all.filter((f) => f.indicator === 'pay_median' && !f.category).map((f) => [f.iso3, f]));
const others = new Map(all.filter((f) => f.indicator === INDICATOR && f.method_id !== METHOD).map((f) => [f.iso3, f]));
const minimum = new Map(ilo('EAR_INEE_NOC_NB_A').map((row) => [row.ref_area + '|' + row.time, row]));
const average = new Map();
for (const row of ilo('EAR_EMTA_SEX_ECO_NB_A').filter((r) => r.sex === 'SEX_T' && r.classif1 === 'ECO_SECTOR_TOTAL')) {
  const id = row.ref_area + '|' + row.time;
  average.set(id, average.get(id) ?? row);
}
/** The newest year in which both are in the same money, and the one before. */
function found(iso3) {
  const share = Number(middleOf.get(iso3)?.value);
  return [...minimum.keys()].filter((id) => id.startsWith(iso3 + '|') && average.has(id) && money(minimum.get(id)) !== undefined && money(minimum.get(id)) === money(average.get(id))).sort().reverse().map((id) => {
    const [m, a] = [minimum.get(id), average.get(id)];
    return { year: Number(m.time), m, a, value: Number(m.obs_value) / Number(a.obs_value) / share };
  }).filter(({ value }) => value > 0);
}
const jump = (a, b) => Math.max(a / b, b / a);
const usable = ([now, before]) => now && now.year >= OLDEST && KINDS[kindOf(now.m)] && now.value >= 0.02 && now.value <= 3 && !(kindOf(now.m) === 'I19:3445' && now.value > 1) && !(before && now.year - before.year <= 3 && jump(now.value, before.value) > 1.5);

// The way, tried where the OECD says the answer. Our middle pay of other countries comes from the same tables of the ILO, so they would prove nothing.
const tried = [...others.values()].filter((f) => f.source_id === 'oecd_minimum_wage').map((f) => ({ iso3: f.iso3, off: found(f.iso3)[0]?.value / Number(f.value) - 1 })).filter(({ off }) => Number.isFinite(off));
const sizes = tried.map(({ off }) => Math.abs(off)).sort((a, b) => a - b);
const [half, most] = [median(sizes), sizes[Math.floor(sizes.length * 0.9)]].map((x) => (100 * x).toFixed(0) + '%');
console.log('tried on', tried.length, 'countries: half within', half, 'nine in ten within', most, 'middle', (100 * median(tried.map(({ off }) => off))).toFixed(0) + '%');

const facts = [];
const checks = [];
const left = [];
const places = [...new Set(all.filter((f) => f.indicator === 'pay_by_occupation').map((f) => f.iso3))].filter((iso3) => iso3 !== 'WLD' && !others.has(iso3)).sort();
for (const iso3 of places) {
  const [now, before] = found(iso3);
  if (!usable([now, before])) {
    left.push(iso3);
    continue;
  }
  const row = { iso3, indicator: INDICATOR, category: '' };
  facts.push({ ...row, value: now.value.toFixed(3), unit: 'ratio', year: String(now.year), source_id: 'ilostat_minimum_and_average', locator: 'EAR_INEE_NOC_NB_A (' + now.m.source + ') ' + now.m.obs_value + ' / EAR_EMTA_SEX_ECO_NB_A (' + now.a.source + ') ' + now.a.obs_value + ', ' + now.year + ', local money, over middle to average pay ' + middleOf.get(iso3).value, quality: 'estimated', method_id: METHOD, note: 'The minimum: ' + KINDS[kindOf(now.m)] + (middleOf.get(iso3).quality === 'measured' ? '' : '. How middle pay stands to average pay is a guess itself') });
  const base = { ...row, second_source_id: '', difference_pct: '', second_value: '', second_year: '', compared_value: '', checked_by: WHO, checked_on: READ };
  checks.push({ ...base, check: 'range', result: 'no_second_source', ...(before ? { second_value: before.value.toFixed(3), second_year: String(before.year), difference_pct: (100 * (before.value / now.value - 1)).toFixed(1), compared_value: now.value.toFixed(3) } : {}), note: before ? 'The year before had ' + before.value.toFixed(2) + '. No second source' : 'One year only. No second source' });
}
console.log(facts.length, 'countries:', facts.map((f) => f.iso3 + ' ' + f.value + ' (' + f.year + ')').join(', '), '\nstill missing:', left.length, left.join(' '));
const explanation = 'The ILO publishes the legal minimum for a month and average pay for a month, but not the pay of the employee in the middle. So we take average pay times the part that middle pay is of it in our own records.\n\nHow far off it can be\nTried on ' + tried.length + ' countries where the OECD publishes the answer, half are off by less than ' + half + ' and nine in ten by less than ' + most + '.\n\nWhat we left out\nMinimums in another money than average pay, for some branches or towns only, or without a word on whom they hold for. Ratios that changed by more than a half from one year to the next.';
if (process.env.DRY !== '1') {
  await keep({
    by: WHO, mine: (f) => f.indicator === INDICATOR && f.method_id === METHOD, facts, checks,
    sources: [{ source_id: 'ilostat_minimum_and_average', title: 'Monthly minimum wage, and average monthly earnings of employees', publisher: 'International Labour Organization (ILOSTAT)', url: 'https://ilostat.ilo.org/data/', accessed: READ, licence: 'CC BY 4.0' }],
    methods: [{ method_id: METHOD, title: 'The minimum wage against the pay in the middle, from average pay', explanation, formula: 'ratio = minimum wage / (average pay x middle pay over average pay)', inputs: 'pay_median|minimum_wage_to_middle_pay' }],
    formulas: [{ method_id: METHOD, formula_tex: 'r = \\frac{M}{A\\, \\mu}', where: 'r: minimum wage over middle pay; M: legal minimum for a month; A: average pay for a month; μ: middle pay over average pay', numbers_tex: '', values: '' }],
  });
}
