// Pay of doctors and nurses relative to the average, from OECD Health Statistics "Remuneration of health professionals" (factor of the average annual wage, employees),
// and for other countries the same relation to the pay of their health professionals as in the measured countries of the same income level.
// Raw: https://sdmx.oecd.org/public/rest/data/OECD.ELS.HD,DSD_HEALTH_REAC_EMP@DF_REMUN/all?dimensionAtObservation=AllDimensions (csv, labels=both) > data/raw/oecd/remun.csv
// Writes data/facts/labour_health_pay.csv and data/checks/labour_health_pay.csv. Run labour_occupation_fill.mjs after it (it leaves out the pairs written here).
import { quote } from './lib/csv.mjs';
import { readTable, save, writeFileSync } from './lib/tables.mjs';

const code = (s) => s.split(':')[0].trim();
const rows = readTable('data/raw/oecd/remun.csv').filter((r) => code(r['UNIT_MEASURE: Unit of measure']) === 'FCTR_WG_A_SAL_A' && code(r['WORKER_STATUS: Worker status']) === 'ICSE93_1' && code(r['SEX: Sex']) === '_T' && code(r['AGE: Age']) === '_Z');
const latest = new Map();
for (const r of rows) {
  const prof = code(r['HEALTH_PROF: Health profession']); if (!['EMPLGENP', 'EMPLSPMP', 'RINF'].includes(prof)) { continue; }
  const k = code(r['REF_AREA: Reference area']) + '|' + prof; const y = +r['TIME_PERIOD: Time period']; const v = +r.OBS_VALUE;
  if (!(v > 0) || y < 2012) { continue; } const c = latest.get(k); if (!c || y > c.y) { latest.set(k, { y, v }); }
}
const get = (iso, p) => latest.get(iso + '|' + p);
const FILL = readTable('data/facts/labour_occupation_fill.csv'); const OEWS = readTable('data/facts/labour_oews.csv');
const countries = new Map(readTable('data/taxonomy/countries.csv').filter((c) => c.iso3 !== 'WLD').map((c) => [c.iso3, c]));
const parentPay = new Map([...FILL, ...OEWS].filter((r) => r.indicator === 'pay_by_occupation' && r.category === 'health_pro').map((r) => [r.iso3, +r.value]));
const FH = ['iso3', 'indicator', 'category', 'value', 'unit', 'year', 'source_id', 'locator', 'quality', 'method_id', 'note'];
const facts = []; const checks = []; const meas = new Map();
for (const iso of new Set([...latest.keys()].map((k) => k.split('|')[0]))) {
  const gp = get(iso, 'EMPLGENP'); const sp = get(iso, 'EMPLSPMP'); const nu = get(iso, 'RINF');
  const doc = gp && sp ? { v: (gp.v + sp.v) / 2, y: Math.max(gp.y, sp.y), what: 'mean of general practitioners and specialists' } : gp ? { v: gp.v, y: gp.y, what: 'general practitioners' } : sp ? { v: sp.v, y: sp.y, what: 'specialists' } : null;
  if (iso === 'USA') { continue; }
  if (doc) { meas.set(iso + '|doctors', doc.v); facts.push({ iso3: iso, indicator: 'pay_by_occupation', category: 'doctors', value: +doc.v.toFixed(4), unit: 'ratio', year: doc.y, source_id: 'oecd_health_remun', locator: 'OECD DF_REMUN, factor of average annual wage, employees: ' + doc.what, quality: 'measured', method_id: 'm_health_pay_oecd', note: 'Pay of employed doctors divided by the average wage of the country (OECD).' }); }
  if (nu) { meas.set(iso + '|nurses', nu.v); facts.push({ iso3: iso, indicator: 'pay_by_occupation', category: 'nurses', value: +nu.v.toFixed(4), unit: 'ratio', year: nu.y, source_id: 'oecd_health_remun', locator: 'OECD DF_REMUN, factor of average annual wage, employees: hospital nurses', quality: 'measured', method_id: 'm_health_pay_oecd', note: 'Pay of hospital nurses divided by the average wage of the country (OECD).' }); }
}
// other countries: relation to the health professionals' pay of the country, median of measured countries of the same income level (then all)
const rel = (cat) => [...meas].filter(([k]) => k.endsWith('|' + cat)).map(([k, v]) => ({ iso: k.split('|')[0], r: v / parentPay.get(k.split('|')[0]) })).filter((x) => Number.isFinite(x.r) && x.r > 0);
const med = (a) => { const s = a.map((x) => x.r).sort((x, y) => x - y); const m = s.length >> 1; return s.length % 2 ? s[m] : (s[m - 1] + s[m]) / 2; };
const fillIsos = [...new Set(FILL.filter((r) => r.indicator === 'pay_by_occupation' && r.category === 'health_pro').map((r) => r.iso3))];
for (const cat of ['doctors', 'nurses']) {
  const R = rel(cat);
  for (const iso of fillIsos) {
    if (meas.has(iso + '|' + cat) || !parentPay.get(iso)) { continue; }
    const inc = countries.get(iso)?.income_level; const same = R.filter((x) => countries.get(x.iso)?.income_level === inc); const use = same.length >= 3 ? same : R; const m = med(use);
    facts.push({ iso3: iso, indicator: 'pay_by_occupation', category: cat, value: +(m * parentPay.get(iso)).toFixed(4), unit: 'ratio', year: 2024, source_id: 'oecd_health_remun', locator: `median over ${use.length} measured countries (${same.length >= 3 ? inc : 'all income levels'}) of pay of ${cat} divided by pay of the health professionals group x this country's health professionals pay`, quality: 'estimated', method_id: 'm_health_pay_relation', note: 'No OECD figure for this country: pay of the occupation relative to its group in countries that have one, applied to the pay of the group here.' });
  }
}
// sensible average: doctors and nurses against the group's pay
const tot = facts.length; let high = 0; for (const f of facts) { const p = parentPay.get(f.iso3); if (f.value > 6 * p || f.value < 0.15 * p) { high++; } }
const isos = [...new Set(facts.map((f) => f.iso3))].sort();
for (const iso of isos) { checks.push([iso, 'pay_by_occupation', '', 'range', '', '', '', facts.filter((f) => f.iso3 === iso).every((f) => f.value > 0.1 && f.value < 20) ? 'agrees' : 'differs_open', 'researcher-1', '2026-12-29', 'Doctors and nurses pay between 0.1 and 20 times the average.']); }
writeFileSync('data/facts/labour_health_pay.csv', FH.join(',') + '\n' + facts.map((r) => FH.map((h) => quote(r[h])).join(',')).join('\n') + '\n');
writeFileSync('data/checks/labour_health_pay.csv', ['iso3', 'indicator', 'category', 'check', 'second_source_id', 'second_value', 'difference_pct', 'result', 'checked_by', 'checked_on', 'note'].join(',') + '\n' + checks.map((c) => c.map(quote).join(',')).join('\n') + '\n');
const d = (i, c) => facts.find((f) => f.iso3 === i && f.category === c)?.value;
console.warn('facts', tot, 'measured countries', new Set([...meas.keys()].map((k) => k.split('|')[0])).size, 'outside 0.15-6x group pay', high, '| DEU doctors', d('DEU', 'doctors'), 'nurses', d('DEU', 'nurses'), 'group', parentPay.get('DEU'), '| ZMB', d('ZMB', 'doctors'), d('ZMB', 'nurses'), parentPay.get('ZMB'));
await save();
