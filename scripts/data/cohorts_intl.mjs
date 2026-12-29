// Other countries, beside the US layoff survey: (1) ILOSTAT, unemployed by former occupation over employed by
// occupation, ISCO-08 major groups (UNE_PUNE_SEX_OCU_NB_A, EMP_TEMP_SEX_OCU_NB_A); (2) France, Insee, Enquête emploi
// en continu 2025, detail file: how long the unemployed have looked, by ISCO of their last job (ACTEU, AISCO2,
// ANCCHOM, EXTRIAN). Reads data/raw/cohorts/ilo and data/raw/cohorts/fra (see cohorts_download.mjs) and
// data/build/cohorts_dws.json (cohorts_dws.mjs); writes data/build/cohorts_intl.json.
import { readFileSync, writeFileSync } from 'node:fs';
import { gunzipSync } from 'node:zlib';
import { parseLine } from './lib/csv.mjs';

const GROUPS = '123456789'.split('');
function ilo(id) {
  const text = gunzipSync(readFileSync(`data/raw/cohorts/ilo/${id}.csv.gz`)).toString('utf8');
  const out = {};
  for (const line of text.split('\n').slice(1)) {
    if (!line.includes('SEX_T') || !line.includes('OCU_ISCO08_')) { continue; }
    const [area, source, , sex, cl, year, value] = parseLine(line);
    const g = cl.replace('OCU_ISCO08_', ''); if (sex !== 'SEX_T' || !(g === 'TOTAL' || GROUPS.includes(g))) { continue; }
    ((out[`${area}|${source}|${year}`] ??= {})[g] = +value);
  }
  return out;
}
const U = ilo('UNE_PUNE_SEX_OCU_NB_A'); const E = ilo('EMP_TEMP_SEX_OCU_NB_A');
// Unemployment risk of a group over that of all: u/(u+e) of the group over u/(u+e) of the total. Latest year from 2015.
const risk = {};
for (const k of Object.keys(U)) {
  const u = U[k], e = E[k]; const [area, source, year] = k.split('|');
  if (!e || +year < 2015 || !u.TOTAL || !e.TOTAL || !GROUPS.every((g) => u[g] > 0 && e[g] > 0)) { continue; }
  if (risk[area] && +risk[area].year >= +year) { continue; }
  const base = u.TOTAL / (u.TOTAL + e.TOTAL);
  risk[area] = { year, source, unemployment_rate_previously_employed: base, ratio: Object.fromEntries(GROUPS.map((g) => [g, u[g] / (u[g] + e[g]) / base])) };
}
// France: share of the unemployed with a past job who have looked 6 months or more (ANCCHOM 4 to 8), by ISCO major group.
const fr = readFileSync('data/raw/cohorts/fra/FD_csv_EEC25.csv', 'utf8').split(/\r?\n/); const fh = fr[0].split(';');
const at = (n) => { const i = fh.indexOf(n); if (i < 0) { throw new Error('no column ' + n); } return i; };
const [cA, cI, cD, cW] = ['ACTEU', 'AISCO2', 'ANCCHOM', 'EXTRIAN'].map(at);
const cells = {};
for (const line of fr.slice(1)) {
  const f = line.split(';'); if (f[cA] !== '2' || !/^\d\d$/.test(f[cI] ?? '')) { continue; }
  const d = +f[cD]; if (!(d >= 1 && d <= 8)) { continue; }
  const w = +f[cW].replace(',', '.');
  for (const k of ['all', 'isco1:' + f[cI][0]]) { const c = (cells[k] ??= { n: 0, w: 0, long: 0 }); c.n++; c.w += w; if (d >= 4) { c.long += w; } }
}
const france = Object.fromEntries(Object.entries(cells).map(([k, c]) => [k, { n: c.n, unemployed_6_months_or_more: c.long / c.w }]));
// The same groups in the US layoff survey (job losers 2017-2025) and the monthly survey (unemployed job losers).
const dws = JSON.parse(readFileSync('data/build/cohorts_dws.json', 'utf8'));
const us = Object.fromEntries(['all', ...GROUPS.map((g) => 'isco1:' + g)].map((k) => [k, {
  n: dws.pooled[k].n, layoff_ratio: dws.pooled[k].displaced_per_year_per_100 / dws.pooled.all.displaced_per_year_per_100,
  job_finding_ratio: dws.pooled[k].finding_hazard / dws.pooled.all.finding_hazard,
  n_unemployed: dws.unemployedLosers[k].n, unemployed_27_weeks_or_more: dws.unemployedLosers[k].unemployed_27_weeks_or_more,
}]));
const x = GROUPS.map((g) => us['isco1:' + g].layoff_ratio), y = GROUPS.map((g) => risk.USA.ratio[g]);
const mean = (v) => v.reduce((a, b) => a + b, 0) / v.length; const mx = mean(x), my = mean(y);
const r = x.reduce((a, xi, i) => a + (xi - mx) * (y[i] - my), 0) / Math.sqrt(x.reduce((a, xi) => a + (xi - mx) ** 2, 0) * y.reduce((a, yi) => a + (yi - my) ** 2, 0));
writeFileSync('data/build/cohorts_intl.json', JSON.stringify({ ilo_unemployment_risk: risk, france, us, us_layoff_vs_unemployment_correlation: r }, null, 1));
console.error(Object.keys(risk).length, 'countries; US layoff risk against unemployment risk by group, r =', r.toFixed(2));
