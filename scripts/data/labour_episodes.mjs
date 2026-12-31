// Builds data/episodes/labour.csv: yearly series for real job-loss episodes, for the engine's comparison with the simulation.
// USA 2007-2013, ESP and GRC 2007-2015. Run after labour_download.mjs.
import { streamTable, quote } from './lib/csv.mjs';
import { mkdirSync } from 'node:fs';
import { save, writeFileSync } from './lib/tables.mjs';

const SPAN = { USA: [2007, 2013], ESP: [2007, 2015], GRC: [2007, 2015] };
const AGE15 = 'AGE_YTHADULT_YGE15';
const raw = (id) => `data/raw/ilo_${id}.csv`;
const inSpan = (iso, y) => SPAN[iso] && +y >= SPAN[iso][0] && +y <= SPAN[iso][1];
const part = new Map(); const emp = new Map(); const lf = new Map(); const isco = new Map(); const ltu = new Map(); const pay = new Map();
const key = (iso, y) => iso + '|' + y;
await streamTable(raw('EMP_2EMP_SEX_AGE_NB_A'), (r) => { if (r.sex === 'SEX_T' && r.classif1 === AGE15 && inSpan(r.ref_area, r.time)) { emp.set(key(r.ref_area, r.time), +r.obs_value * 1000); } });
await streamTable(raw('EAP_2EAP_SEX_AGE_NB_A'), (r) => { if (r.sex === 'SEX_T' && r.classif1 === AGE15 && inSpan(r.ref_area, r.time)) { lf.set(key(r.ref_area, r.time), +r.obs_value * 1000); } });
await streamTable(raw('EAP_2WAP_SEX_AGE_RT_A'), (r) => { if (r.sex === 'SEX_T' && r.classif1 === AGE15 && inSpan(r.ref_area, r.time)) { part.set(key(r.ref_area, r.time), +r.obs_value / 100); } });
await streamTable(raw('EMP_2EMP_SEX_OCU_NB_A'), (r) => { if (r.sex === 'SEX_T' && /^OCU_ISCO08_/.test(r.classif1) && inSpan(r.ref_area, r.time) && !r.classif1.endsWith('TOTAL')) { isco.set(key(r.ref_area, r.time) + '|' + r.classif1.slice(11), +r.obs_value * 1000); } });
await streamTable(raw('UNE_TUNE_SEX_AGE_DUR_NB_A'), (r) => {
  if (r.sex !== 'SEX_T' || r.classif1 !== AGE15 || !inSpan(r.ref_area, r.time)) { return; }
  if (r.classif2 !== 'DUR_AGGREGATE_TOTAL' && r.classif2 !== 'DUR_AGGREGATE_MGE12') { return; }
  const k = key(r.ref_area, r.time); const e = ltu.get(k) ?? { src: r.source };
  if (e.src === r.source) { e[r.classif2] = +r.obs_value; ltu.set(k, e); }
});
await streamTable(raw('EAR_EMTA_SEX_ECO_CUR_NB_A'), (r) => {
  if (r.sex === 'SEX_T' && r.classif1 === 'ECO_SECTOR_TOTAL' && r.classif2 === 'CUR_TYPE_LCU' && inSpan(r.ref_area, r.time)) { pay.set(key(r.ref_area, r.time), { v: +r.obs_value, src: r.source }); }
});

const HEAD = ['iso3', 'indicator', 'category', 'value', 'unit', 'year', 'source_id', 'locator', 'quality', 'method_id', 'note'];
const rows = []; const add = (iso3, indicator, category, value, unit, year, source_id, locator, quality, method_id = '', note = '') => rows.push({ iso3, indicator, category, value: unit === 'people' || unit.startsWith('lcu') ? Math.round(value) : +value.toFixed(6), unit, year, source_id, locator, quality, method_id, note });
for (const [iso, [a, b]] of Object.entries(SPAN)) {
  for (let y = a; y <= b; y++) {
    const e = emp.get(key(iso, y)); const l = lf.get(key(iso, y));
    if (e === undefined || l === undefined) { throw new Error('missing modelled series ' + iso + ' ' + y); }
    add(iso, 'employment', '', e, 'people', y, 'ilostat_modelled_2026nov', 'EMP_2EMP_SEX_AGE_NB_A; sex=SEX_T; ' + AGE15, 'modelled');
    add(iso, 'workforce', '', l, 'people', y, 'ilostat_modelled_2026nov', 'EAP_2EAP_SEX_AGE_NB_A; sex=SEX_T; ' + AGE15, 'modelled');
    add(iso, 'participation_rate', '', part.get(key(iso, y)), 'share', y, 'ilostat_modelled_2026nov', 'EAP_2WAP_SEX_AGE_RT_A; sex=SEX_T; ' + AGE15, 'modelled', '', 'Workforce as a share of people aged 15 and over.');
    add(iso, 'unemployment_rate', '', 1 - e / l, 'share', y, 'ilostat_modelled_2026nov', 'EAP_2EAP_SEX_AGE_NB_A and EMP_2EMP_SEX_AGE_NB_A; ' + AGE15, 'modelled', 'm_unemployment_from_modelled', 'Calculated from the two ILO modelled series.');
    const t = ltu.get(key(iso, y));
    if (t?.DUR_AGGREGATE_TOTAL && t.DUR_AGGREGATE_MGE12 !== undefined) { add(iso, 'long_term_unemployed_share', '', t.DUR_AGGREGATE_MGE12 / t.DUR_AGGREGATE_TOTAL, 'share', y, 'ilostat_lfs_isco2', 'UNE_TUNE_SEX_AGE_DUR_NB_A; DUR_AGGREGATE_MGE12 / DUR_AGGREGATE_TOTAL; survey ' + t.src, 'measured', '', 'Unemployed for 12 months or more as a share of all unemployed.'); }
    for (const m of ['1', '2', '3', '4', '5', '7', '8', '96']) { const v = isco.get(key(iso, y) + '|' + m); if (v !== undefined) { add(iso, 'employment_by_isco', m, v, 'people', y, 'ilostat_modelled_2026nov', 'EMP_2EMP_SEX_OCU_NB_A; sex=SEX_T; OCU_ISCO08_' + m, 'modelled', '', m === '96' ? 'ILO publishes ISCO major groups 6 and 9 together.' : ''); } }
    const p = pay.get(key(iso, y));
    if (p) { add(iso, 'average_pay', '', p.v * 12, 'lcu_per_year_nominal', y, 'ilostat_earnings', 'EAR_EMTA_SEX_ECO_CUR_NB_A; ECO_SECTOR_TOTAL; CUR_TYPE_LCU; survey ' + p.src + ' (monthly average of employees times 12)', 'measured', '', 'Nominal local currency (euro for ESP and GRC, dollar for USA), NOT adjusted for prices: no open price index could be read. Survey source changes within the series for ESP (2008 to 2009), so compare years with care.'); }
  }
}
mkdirSync('data/episodes', { recursive: true });
writeFileSync('data/episodes/labour.csv', HEAD.join(',') + '\n' + rows.map((r) => HEAD.map((h) => quote(r[h])).join(',')).join('\n') + '\n');
const un = rows.filter((r) => r.indicator === 'unemployment_rate').map((r) => r.iso3 + r.year + ':' + (r.value * 100).toFixed(1));
console.warn('rows', rows.length, un.join(' '));
await save();
