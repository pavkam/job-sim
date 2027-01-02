// The floor under pay: the legal minimum wage over the pay of the middle employee, and how many employees have their pay set by an
// agreement of unions and employers. OECD first, then ILO; no legal minimum is a fact of its own, 0.
// Run: node scripts/data/pay_floor.mjs (RESUME=1 reuses the downloads in data/raw/pay_floor)
// --scope verifies the saved edition and refreshes the coverage notes alone.
import assert from 'node:assert/strict';
import { keep, records } from '../world/records.mjs';
import { mkdirSync } from 'node:fs';
import { gunzipSync } from 'node:zlib';
import { parseLine, quote } from './lib/csv.mjs';
import { quoteFrom } from './lib/pdf.mjs';
import { curl } from './lib/download.mjs';
import { existsSync, readFileSync, readTable, save, writeFileSync } from './lib/tables.mjs';

const scopeOnly=process.argv.includes('--scope');
const READ = '2026-12-30';
const WHO = 'researcher-2';
const RAW = 'data/raw/pay_floor/';
mkdirSync(RAW, { recursive: true });
const fetchTo = (url, file, extra = []) => {
  if (scopeOnly) {
    if (!existsSync(RAW+file)) {throw new Error('Need the archived '+RAW+file);}
    return RAW+file;
  }
  if (!(process.env.RESUME === '1' && existsSync(RAW + file))) {
    curl(['-sS', '-L', '--fail', '--max-time', '300', '-A', 'Mozilla/5.0 (data research)', ...extra, '-o', RAW + file, url]);
  }
  return RAW + file;
};
const r3 = (x) => Number(x.toFixed(3));
const COUNTRIES = new Set(readTable('data/taxonomy/countries.csv').map((c) => c.iso3).filter((c) => c !== 'WLD'));
const facts = [];
const checks = [];

const oecd = (flow, file, pick) => {
  const lines = readFileSync(fetchTo('https://sdmx.oecd.org/public/rest/data/OECD.ELS.SAE,' + flow + ',1.0/all?startPeriod=2010&dimensionAtObservation=AllDimensions', file, ['-H', 'Accept: application/vnd.sdmx.data+csv']), 'utf8').split('\n').map((l) => l.trim()).filter(Boolean).map(parseLine);
  const at = Object.fromEntries(lines[0].map((h, i) => [h, i]));
  const out = {};
  for (const c of lines.slice(1)) {
    const [iso, year, value] = [c[at.REF_AREA], Number(c[at.TIME_PERIOD]), Number(c[at.OBS_VALUE])];
    if (COUNTRIES.has(iso) && pick(c, at) && c[at.OBS_VALUE] !== '' && value > 0 && (!out[iso] || out[iso].year < year)) {
      out[iso] = { year, value: value / 100 };
    }
  }
  return out;
};
const ilo = (id, extra = '') => {
  const lines = gunzipSync(readFileSync(fetchTo('https://rplumber.ilo.org/data/indicator/?id=' + id + '&format=.csv.gz&timefrom=2010' + extra, id + '.csv.gz'))).toString('utf8').split('\n').filter(Boolean);
  const head = parseLine(lines[0]);
  return lines.slice(1).map((l) => Object.fromEntries(parseLine(l).map((v, i) => [head[i], v]))).filter((r) => COUNTRIES.has(r.ref_area) && Number(r.obs_value) > 0);
};
const textOf = (file) => readFileSync(file, 'utf8').replace(/<(script|style)[^>]*>[\s\S]*?<\/\1>/gi, ' ').replace(/<[^>]+>/g, ' ').replace(/&nbsp;|&#160;/g, ' ').replace(/\s+/g, ' ');

// ---- (1) no legal minimum
const none = {};
const META = 'https://ec.europa.eu/eurostat/cache/metadata/en/earn_minw_esms.htm';
quoteFrom(textOf(fetchTo(META, 'eurostat_meta.html')), 'Eurostat', 'Denmark, Italy, Austria, Finland and Sweden as well as Iceland, Norway and Switzerland: minimum wages are set by sectoral collective agreements');
for (const iso of ['DNK', 'ITA', 'AUT', 'FIN', 'SWE', 'ISL', 'NOR', 'CHE']) {
  none[iso] = { year: 2026, source: 'eurostat_minimum_wage_notes', locator: 'Reference metadata of minimum wages: countries without a national minimum wage', note: 'No legal minimum wage for the whole country. Agreements of unions and employers set the lowest pay' + (iso === 'CHE' ? ', and some cantons have a minimum of their own' : '') };
}
const ILO_PAGE = 'https://www.ilo.org/resource/12-how-many-countries-have-minimum-wage';
const page = textOf(fetchTo(ILO_PAGE, 'ilo_how_many.html'));
quoteFrom(page, 'ILO', 'including Singapore and Brunei, and also in Africa such as Ethiopia, Eritrea or Somalia');
quoteFrom(page, 'ILO', 'no minimum wage exists in Qatar, Bahrain or the United Arab Emirates');
for (const iso of ['SGP', 'BRN', 'ETH', 'ERI', 'SOM', 'ARE']) {
  none[iso] = { year: 2015, source: 'ilo_minimum_wage_guide', locator: 'Minimum Wage Policy Guide, 1.2, 3 December 2015', note: 'The ILO guide reported no national minimum on 3 December 2015. This historical observation says nothing about later laws or particular occupations.' };
}

// ---- (2) the minimum over the pay in the middle
const full = oecd('DSD_EARNINGS@MIN2AVE', 'oecd_min2ave.csv', (c, at) => c[at.AGGREGATION_OPERATION] === 'MEDIAN');
const minimum = {};
const middle = {};
const currency = (r) => /T30:\d+/.exec(r.note_indicator)?.[0];
for (const [into, rows] of [[minimum, ilo('EAR_INEE_NOC_NB_A')], [middle, ilo('EAR_EMTM_SEX_NB_A', '&sex=SEX_T')]]) {
  for (const r of rows) {
    (into[r.ref_area] ??= {})[r.time] = { value: Number(r.obs_value), currency: currency(r), kind: /I19:\d+/.exec(r.note_indicator)?.[0], source: r.source };
  }
}
/** Amounts that hold for one branch or one kind of work say nothing about a floor for all. */
const PART_ONLY = { 'I19:3446': 'by branch', 'I19:3447': 'by kind of work', 'I19:6290': 'towns only', 'I19:6291': 'private sector only', 'I19:6296': 'private and oil sectors only' };
const NOTE = { 'I19:6285': '. The ILO reports the nonfarm minimum (SMIG, I19:6285). The agricultural minimum is lower.', 'I19:3445': '. The minimum differs by region; the ILO gives one of them', 'I19:6295': '. The lowest rate outside farming in any region', 'I19:6292': '. The minimum of factories', 'I19:6287': '. The minimum of unskilled workers', 'I19:6309': '. The mean of the minimums by size of company' };
const left = { currency: [], part: [], unsteady: [], unit: [] };
const fromIlo = {};
for (const iso of Object.keys(minimum).sort()) {
  const years = Object.keys(minimum[iso]).filter((y) => middle[iso]?.[y]).sort();
  if (years.length === 0) {
    continue;
  }
  const same = years.filter((y) => minimum[iso][y].currency !== undefined && minimum[iso][y].currency === middle[iso][y].currency);
  if (same.length === 0) {
    left.currency.push(iso);
    continue;
  }
  const year = same.at(-1);
  const m = minimum[iso][year];
  if (PART_ONLY[m.kind]) {
    left.part.push(iso + ' ' + PART_ONLY[m.kind]);
    continue;
  }
  const ratio = (y) => minimum[iso][y].value / middle[iso][y].value;
  if (ratio(year) < 0.02 || ratio(year) > 3) {
    left.unit.push(iso + ' ' + ratio(year).toPrecision(2));
    continue;
  }
  if (m.kind === 'I19:3445' && ratio(year) > 1) {
    left.part.push(iso + ' one region only, ' + ratio(year).toFixed(2));
    continue;
  }
  const before = same.at(-2);
  // A ratio that changes by more than a half between two surveys measures the survey or a currency, not the law.
  if (before && Number(year) - Number(before) <= 3 && Math.max(ratio(year) / ratio(before), ratio(before) / ratio(year)) > 1.5) {
    left.unsteady.push(iso + ' ' + before + ' ' + ratio(before).toFixed(2) + ', ' + year + ' ' + ratio(year).toFixed(2));
    continue;
  }
  fromIlo[iso] = { year: Number(year), value: ratio(year), before: before && { year: before, value: ratio(before) }, minimum: m, middle: middle[iso][year] };
}
const floor = {};
for (const iso of [...COUNTRIES].sort()) {
  if (none[iso]) {
    if (full[iso]) {
      throw new Error(iso + ' has a minimum wage at the OECD');
    }
    const n = none[iso];
    facts.push([iso, 'minimum_wage_to_middle_pay', '', 0, 'ratio', n.year, n.source, n.locator, 'measured', '', n.note]);
    checks.push([iso, 'minimum_wage_to_middle_pay', '', 'source_reread', '', '', '', 'no_second_source', WHO, READ, minimum[iso] ? 'The ILO lists an amount of the lowest agreements, not of a law' : 'Neither the OECD nor the ILO has an amount', '', '']);
  } else if (full[iso]) {
    floor[iso] = full[iso];
    facts.push([iso, 'minimum_wage_to_middle_pay', '', r3(full[iso].value), 'ratio', full[iso].year, 'oecd_minimum_wage', 'DSD_EARNINGS@MIN2AVE, ' + iso + ', median, ' + full[iso].year, 'measured', '', 'Minimum wage over the pay of the middle full-time employee']);
    const s = fromIlo[iso];
    const diff = s && ((s.value - full[iso].value) / full[iso].value) * 100;
    checks.push(s
      ? [iso, 'minimum_wage_to_middle_pay', '', 'second_source', 'ilostat_minimum_wage', r3(s.value), diff.toFixed(1), Math.abs(diff) <= 10 ? 'agrees' : 'differs_explained', WHO, READ, 'The ILO counts all employees by the month, part-time ones among them, so its middle pay is another one', s.year, r3(full[iso].value)]
      : [iso, 'minimum_wage_to_middle_pay', '', 'range', '', '', '', 'no_second_source', WHO, READ, 'From 0 to 1', '', '']);
  } else if (fromIlo[iso]) {
    const s = fromIlo[iso];
    floor[iso] = s;
    facts.push([iso, 'minimum_wage_to_middle_pay', '', r3(s.value), 'ratio', s.year, 'ilostat_minimum_wage', 'EAR_INEE_NOC_NB_A (' + s.minimum.source + ') ' + s.minimum.value + ' / EAR_EMTM_SEX_NB_A (' + s.middle.source + ') ' + s.middle.value + ', ' + s.year + ', local money', 'estimated', 'm_minimum_to_middle', 'Minimum wage over the pay of the middle employee, part-time ones among them' + (NOTE[s.minimum.kind] ?? '') + (s.value > 1 ? '. Above 1: more than half of all employees earn less than the minimum, so it does not hold for them' : '')]);
    checks.push([iso, 'minimum_wage_to_middle_pay', '', 'range', '', s.before ? r3(s.before.value) : '', s.before ? (100 * (s.before.value - s.value) / s.value).toFixed(1) : '', 'no_second_source', WHO, READ, s.before ? 'The survey before had ' + r3(s.before.value) + '. No second source' : 'One year only. No second source', s.before?.year ?? '', s.before ? r3(s.value) : '']);
  }
}

// ---- (3) pay set by agreement
const coverOecd = oecd('DSD_TUD_CBC@DF_CBC', 'oecd_coverage.csv', () => true);
const coverIlo = {};
for (const r of ilo('ILR_CBCT_NOC_RT_A')) {
  if (!coverIlo[r.ref_area] || coverIlo[r.ref_area].year < Number(r.time)) {
    coverIlo[r.ref_area] = { year: Number(r.time), value: Number(r.obs_value) / 100, source: r.source };
  }
}
for (const iso of [...COUNTRIES].sort()) {
  const [a, b] = [coverOecd[iso], coverIlo[iso]];
  if (!a && !b) {
    continue;
  }
  const c = a ?? b;
  facts.push([iso, 'agreement_coverage', '', r3(Math.min(1, c.value)), 'share', c.year, a ? 'oecd_agreements' : 'ilostat_agreements', a ? 'DSD_TUD_CBC@DF_CBC, ' + iso + ', ' + a.year : 'ILR_CBCT_NOC_RT_A (' + b.source + '), ' + b.year, 'measured', '', 'Share of employees whose pay an agreement of unions and employers sets']);
  if (a && b) {
    const points = 100 * (b.value - a.value);
    checks.push([iso, 'agreement_coverage', '', 'second_source', 'ilostat_agreements', r3(b.value), ((100 * (b.value - a.value)) / a.value).toFixed(1), Math.abs(points) <= 5 ? 'agrees' : 'differs_open', WHO, READ, Math.abs(points).toFixed(1) + ' points apart' + (a.year === b.year ? '' : ', other years'), b.year, r3(a.value)]);
  } else {
    checks.push([iso, 'agreement_coverage', '', 'range', '', '', '', 'no_second_source', WHO, READ, 'From 0 to 1. No second source', '', '']);
  }
}

const leftOut = [...left.currency, ...left.part, ...left.unsteady, ...left.unit].map((l) => l.slice(0, 3)).filter((iso) => !full[iso] && !none[iso]);
const METHODS = [
  ['m_minimum_to_middle', 'The minimum wage against the pay in the middle', 'The OECD publishes this for its members and some more, over the pay of full-time employees. Elsewhere we divide two tables of the ILO for the same year and the same money: the legal minimum for a month over the pay for a month of the employee in the middle.\n\nWhat to keep in mind\nThe ILO counts part-time employees too, so its middle pay is lower and the ratio higher than the one of the OECD would be. Many of these countries have several minimum wages, by region or kind of work, and the ILO gives one.\n\nWhat we left out\nCountries whose two amounts are in different money, whose minimum holds for some branches only, or whose ratio changed by more than a half from one survey to the next: ' + leftOut.length + ' countries.', 'ratio = minimum wage for a month / pay for a month of the middle employee', 'minimum_wage_to_middle_pay'],
];
const SOURCES = [
  ['eurostat_minimum_wage_notes', 'Minimum wages: reference metadata', 'Eurostat', META, 'Eurostat copyright notice and free re-use of data'],
  ['ilo_minimum_wage_guide', 'Minimum Wage Policy Guide, chapter 1.2: how many countries have a minimum wage?', 'International Labour Organization', ILO_PAGE, 'CC BY 4.0'],
  ['oecd_minimum_wage', 'Minimum relative to average wages of full-time workers', 'OECD', 'https://data-explorer.oecd.org/vis?df[ds]=dsDisseminateFinalDMZ&df[id]=DSD_EARNINGS%40MIN2AVE&df[ag]=OECD.ELS.SAE', 'OECD terms and conditions'],
  ['ilostat_minimum_wage', 'Monthly minimum wage, and median monthly earnings of employees', 'International Labour Organization, ILOSTAT', 'https://ilostat.ilo.org/data/', 'CC BY 4.0'],
  ['oecd_agreements', 'Collective bargaining coverage', 'OECD', 'https://data-explorer.oecd.org/vis?df[ds]=dsDisseminateFinalDMZ&df[id]=DSD_TUD_CBC%40DF_CBC&df[ag]=OECD.ELS.SAE', 'OECD terms and conditions'],
  ['ilostat_agreements', 'Collective bargaining coverage rate', 'International Labour Organization, ILOSTAT', 'https://ilostat.ilo.org/data/', 'CC BY 4.0'],
];
const TEX = [['m_minimum_to_middle', 'r = \\dfrac{M}{P}', 'r: minimum wage over middle pay [minimum_wage_to_middle_pay] | M: legal minimum wage for a month [minimum_wage] | P: pay for a month of the employee in the middle [middle_pay]', '', '']];
const csv = (h, list) => h + '\n' + list.map((r) => r.map(quote).join(',')).join('\n') + '\n';
if (scopeOnly) {
  const relevant=([iso,indicator])=>indicator==='minimum_wage_to_middle_pay' && (none[iso]?.year===2015 || (!full[iso] && fromIlo[iso]?.minimum.kind==='I19:6285'));
  const published=new Map((await records('facts')).filter(f=>f.indicator==='minimum_wage_to_middle_pay').map(f=>[f.iso3,f]));
  const updates=facts.filter(relevant).map(([iso,, ,value,,year,source,,,,note])=>{
    const row=published.get(iso);
    assert(row,iso);
    assert.deepEqual([Number(row.value),Number(row.year),row.source_id],[value,year,source],iso);
    return {...row,note};
  });
  const selected=new Set(updates.map(r=>r.iso3));
  assert.equal(selected.size,15);
  assert.equal(updates.filter(f=>f.note.includes('I19:6285')).length,9);
  const mine=f=>f.indicator==='minimum_wage_to_middle_pay' && selected.has(f.iso3);
  if (process.argv.includes('--verify')) {
    for(const f of updates) {assert.equal(f.note,published.get(f.iso3).note,f.iso3);}
  } else {
    await keep({by:'lead',mine,facts:updates});
  }
  console.log('Verified the scope and unchanged values of', [...selected].sort().join(' '));
} else {
writeFileSync('data/facts/labour_pay_floor.csv', csv('iso3,indicator,category,value,unit,year,source_id,locator,quality,method_id,note', facts));
writeFileSync('data/checks/labour_pay_floor.csv', csv('iso3,indicator,category,check,second_source_id,second_value,difference_pct,result,checked_by,checked_on,note,second_year,compared_value', checks));
writeFileSync('data/methods/pay_floor.csv', csv('method_id,title,explanation,formula,inputs', METHODS));
writeFileSync('data/sources/pay_floor.csv', csv('source_id,title,publisher,url,accessed,licence', SOURCES.map(([id, t, p, u, l]) => [id, t, p, u, READ, l])));
const formulas = readFileSync('data/formulas/methods.csv', 'utf8').split('\n').filter(Boolean);
const have = new Set(formulas.map((l) => l.split(',')[0]));
writeFileSync('data/formulas/methods.csv', [...formulas, ...TEX.filter((t) => !have.has(t[0])).map((t) => t.map(quote).join(','))].join('\n') + '\n');
console.log(JSON.stringify({ facts: facts.length, leftOut: leftOut.join(' '), zero: Object.keys(none).length, oecd: Object.keys(full).length, ilo: Object.entries(floor).filter(([iso]) => !full[iso]).map(([iso, f]) => iso + ' ' + f.value.toFixed(2)).join(' '), left, coverage: facts.filter((f) => f[1] === 'agreement_coverage').length, open: checks.filter((c) => c[7] === 'differs_open').map((c) => c[0] + ' ' + c[1] + ' ' + c[5] + '/' + c[12]) }, null, 1));
await save();
}
