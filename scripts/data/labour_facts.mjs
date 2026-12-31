// Builds data/facts/labour.csv (+ labour_source.csv, methods, checks) from the ILOSTAT files in data/raw/.
// Run: node scripts/data/labour_facts.mjs   (after labour_download.mjs). Deterministic.
import { streamTable, quote } from './lib/csv.mjs';
import { PAY_ELSEWHERE } from './lib/pay_elsewhere.mjs';
import { readTable, save, writeFileSync } from './lib/tables.mjs';
// Where many who work in a country live elsewhere or are left out of the survey, the count of people stays the ILO's, so that
// all countries are counted alike, and the note says how many work there: SingStat table M182841 (the four groups of
// December 2025 together) and Eurostat nama_10_a64_e (EMP_DC, TOTAL, LU, 2025), as read by labour_sectors_workplace.mjs.
const COUNTED_ELSEWHERE = {
  SGP: 'Aged 15 and over. ILO modelled estimate. It counts mostly residents: SingStat counts 4.12 million in work at the end of 2025, everyone on a work pass included, so numbers of people in Singapore are on the low side, while its shares by kind of business count everyone.',
  LUX: 'Aged 15 and over. ILO modelled estimate. It counts the people who live in Luxembourg: Eurostat counts 522 thousand jobs in the country in 2025, also of those who live across the border, so numbers of people are on the low side, while its shares by kind of business count every job.',
};
const countries = new Map(readTable('data/taxonomy/countries.csv').map((r) => [r.iso3, r]));

const YEAR = '2025';
const SURVEY_FROM = 2012;
const ACCESSED = '2026-12-28';
const raw = (id) => `data/raw/ilo_${id}.csv`;
const median = (a) => { const s = [...a].sort((x, y) => x - y); const n = s.length; return n ? (n % 2 ? s[(n - 1) / 2] : (s[n / 2 - 1] + s[n / 2]) / 2) : NaN; };

// ---- taxonomy
const occ = readTable('data/taxonomy/occupations.csv').filter((o) => o.level === '2');
const groupOfIsco2 = new Map();
for (const o of occ) {for (const c of o.isco08.split(';')) {groupOfIsco2.set(c, o.group);}}
const GROUPS = readTable('data/taxonomy/groups.csv').map((g) => g.id);
const majorOf = (c2) => (c2[0] === '6' || c2[0] === '9' ? '96' : c2[0]);

// ---- countries
const areas = new Map();
for (const r of readTable(raw('ref_area_toc'))) {
  if (r.freq !== 'A' || /^X/.test(r.ref_area) || r.ref_area.length !== 3) {continue;}
  areas.set(r.ref_area, { name: r['ref_area.label'], income: r.wb_income_group, region: r.ilo_region, sub: r.ilo_subregion_broad });
}

// ---- modelled series, SEX_T, year YEAR
const AGE15 = 'AGE_YTHADULT_YGE15';
const modelled = { emp: new Map(), lf: new Map(), part: new Map(), isco: new Map(), isic: new Map() };
const stash = { emp: new Map(), lf: new Map(), part: new Map(), isco: new Map(), isic: new Map() };
function putY(kind, iso, year, k, v) { const key = iso + '|' + year; if (!stash[kind].has(key)) { stash[kind].set(key, new Map()); } stash[kind].get(key).set(k, v); }
await streamTable(raw('EMP_2EMP_SEX_AGE_NB_A'), (r) => { if (r.sex === 'SEX_T' && +r.time >= 2015 && +r.time <= +YEAR && r.classif1 === AGE15) {putY('emp', r.ref_area, r.time, 'v', +r.obs_value * 1000);} });
await streamTable(raw('EAP_2EAP_SEX_AGE_NB_A'), (r) => { if (r.sex === 'SEX_T' && +r.time >= 2015 && +r.time <= +YEAR && r.classif1 === AGE15) {putY('lf', r.ref_area, r.time, 'v', +r.obs_value * 1000);} });
await streamTable(raw('EAP_2WAP_SEX_AGE_RT_A'), (r) => { if (r.sex === 'SEX_T' && +r.time >= 2015 && +r.time <= +YEAR && r.classif1 === AGE15) {putY('part', r.ref_area, r.time, 'v', +r.obs_value / 100);} });
await streamTable(raw('EMP_2EMP_SEX_OCU_NB_A'), (r) => { if (r.sex === 'SEX_T' && +r.time >= 2015 && +r.time <= +YEAR && /^OCU_ISCO08_/.test(r.classif1)) {putY('isco', r.ref_area, r.time, r.classif1.slice(11), +r.obs_value * 1000);} });
await streamTable(raw('EMP_2EMP_SEX_ECO_NB_A'), (r) => { if (r.sex === 'SEX_T' && +r.time >= 2015 && +r.time <= +YEAR && /^ECO_ISIC4_[A-U]$/.test(r.classif1)) {putY('isic', r.ref_area, r.time, r.classif1.slice(10), +r.obs_value * 1000);} });
// each country is read at its latest year (2015 to ${YEAR}) where all five modelled series exist
const yearOf = new Map();
for (const key of stash.emp.keys()) {
  const [iso, y] = key.split('|');
  if (![stash.lf, stash.part, stash.isco, stash.isic].every((m) => m.has(key))) { continue; }
  if (!yearOf.has(iso) || +y > +yearOf.get(iso)) { yearOf.set(iso, y); }
}
for (const [iso, y] of yearOf) { for (const kind of Object.keys(stash)) { modelled[kind].set(iso, stash[kind].get(iso + '|' + y)); } }
console.log('countries read at an earlier year than ' + YEAR + ':', [...yearOf].filter(([, y]) => y !== YEAR).map(([i, y]) => i + ' ' + y).join(', '));


// ---- national survey, ISCO-08 2 digits: latest year >= SURVEY_FROM with >= 95% coverage
const surveys = new Map(); // iso -> year -> {src, codes: Map, total}
await streamTable(raw('EMP_TEMP_SEX_OC2_NB_A'), (r) => {
  if (r.sex !== 'SEX_T' || +r.time < SURVEY_FROM) {return;}
  const m = r.classif1.match(/^OC2_ISCO08_(\d\d|TOTAL)$/);
  if (!m) {return;}
  const key = r.time + '|' + r.source;
  if (!surveys.has(r.ref_area)) {surveys.set(r.ref_area, new Map());}
  const byKey = surveys.get(r.ref_area);
  if (!byKey.has(key)) {byKey.set(key, { year: r.time, src: r.source, label: r['source.label'], codes: new Map(), total: 0 });}
  const e = byKey.get(key);
  if (m[1] === 'TOTAL') {e.total = +r.obs_value * 1000;} else {e.codes.set(m[1], +r.obs_value * 1000);}
});
/** A table with people in fewer than five of the ten major groups doesn't tell occupations apart (Bhutan 2025 has only the armed forces). */
const usable = (cells) => new Set([...cells].filter(([, v]) => v > 0).map(([k]) => k[0])).size >= 5;
const survey = new Map();
for (const [iso, byKey] of surveys) {
  let best = null;
  for (const e of byKey.values()) {
    const sum = [...e.codes.values()].reduce((a, b) => a + b, 0);
    if (!e.total || sum / e.total < 0.95 || !usable(e.codes.entries())) {continue;}
    e.coverage = sum / e.total;
    if (!best || +e.year > +best.year || (e.year === best.year && e.coverage > best.coverage)) {best = e;}
  }
  if (best) {survey.set(iso, best);}
}


// ---- splits of ISCO major groups into labour groups
const MAJOR_SPLIT = ['2', '3', '5', '7', '8']; // majors that spread over several labour groups
function surveyShares(e) {
  // within-major shares of each labour group, from one national survey
  const sums = new Map(); // major -> group -> people
  for (const [c2, v] of e.codes) {
    if (c2[0] === '0') {continue;}
    const M = majorOf(c2); const g = groupOfIsco2.get(c2);
    if (!g) {throw new Error('no group for ISCO ' + c2);}
    if (!sums.has(M)) {sums.set(M, new Map());}
    sums.get(M).set(g, (sums.get(M).get(g) || 0) + v);
  }
  const out = new Map();
  for (const [M, gm] of sums) { const t = [...gm.values()].reduce((a, b) => a + b, 0); out.set(M, new Map([...gm].map(([g, v]) => [g, v / t]))); }
  return out;
}
const own = new Map(); // iso -> {major -> Map(group->share)}, farmRatio
for (const [iso, e] of survey) {
  if (!modelled.isco.has(iso)) {continue;}
  const sh = surveyShares(e);
  const farm = [...e.codes].filter(([c]) => groupOfIsco2.get(c) === 'farming').reduce((a, [, v]) => a + v, 0);
  const A = modelled.isic.get(iso)?.get('A');
  const empTotal = modelled.emp.get(iso)?.get('v');
  const ratio = A && empTotal ? (farm / e.total) / (A / empTotal) : NaN;
  // Elementary workers (ISCO 9) on their own: their farming part are the farm, forest and fishing labourers (ISCO 92).
  const nine = new Map();
  for (const [c, v] of e.codes) { if (c[0] === '9') { const g = groupOfIsco2.get(c); nine.set(g, (nine.get(g) || 0) + v); } }
  const nineAll = [...nine.values()].reduce((a, b) => a + b, 0);
  own.set(iso, { sh, ratio, year: e.year, src: e.src, nine: nineAll > 0 ? new Map([...nine].map(([g, v]) => [g, v / nineAll])) : undefined });
}
const clusterKeys = (iso) => { const a = areas.get(iso); return [a.income + '|' + a.region, a.income, '']; };
function clusterMedian(iso, fn, minN = 3) {
  for (const key of clusterKeys(iso)) {
    const vals = [];
    for (const [j, o] of own) {
      if (j === iso) {continue;}
      const a = areas.get(j); const k = key === '' ? '' : key.includes('|') ? a.income + '|' + a.region : a.income;
      if (k !== key) {continue;}
      const v = fn(o); if (v !== undefined && Number.isFinite(v)) {vals.push(v);}
    }
    if (vals.length >= minN) {return { value: median(vals), n: vals.length, level: key === '' ? 'world' : key.includes('|') ? 'income+region' : 'income' };}
  }
  return null;
}
// A survey without anyone in the major group (Japan has no ISCO 3) says nothing about how that group divides, so it is no donor.
function medianShares(iso, M) {
  const groups = new Set(); for (const o of own.values()) {for (const g of o.sh.get(M)?.keys() ?? []) {groups.add(g);}}
  const res = new Map(); let level = '', n = 0;
  for (const g of groups) { const r = clusterMedian(iso, (o) => (o.sh.has(M) ? o.sh.get(M).get(g) ?? 0 : NaN)); res.set(g, r.value); level = r.level; n = r.n; }
  const t = [...res.values()].reduce((a, b) => a + b, 0);
  return { shares: new Map([...res].map(([g, v]) => [g, v / t])), level, n };
}

const groupEmp = new Map(); // iso -> {groups: Map, how: string, detail}
for (const iso of areas.keys()) {
  const m = modelled.isco.get(iso); if (!m) {continue;}
  const g = new Map(GROUPS.map((x) => [x, 0]));
  const o = own.get(iso); const notes = [];
  const mat = new Map();
  const add = (grp, v, M) => { g.set(grp, g.get(grp) + v); mat.set(M + '>' + grp, (mat.get(M + '>' + grp) || 0) + v); };
  add('executive', m.get('1'), '1');
  add('office', m.get('4'), '4');
  for (const M of MAJOR_SPLIT) {
    const sh = o?.sh.get(M);
    if (sh) { for (const [grp, p] of sh) {add(grp, m.get(M) * p, M);} }
    else { const ms = medianShares(iso, M); for (const [grp, p] of ms.shares) {add(grp, m.get(M) * p, M);} notes.push(`major ${M}: median of ${ms.n} surveyed countries (${ms.level})`); }
  }
  const e96 = m.get('96');
  if (o?.sh.get('96')) { for (const [grp, p] of o.sh.get('96')) {add(grp, e96 * p, grp === 'farming' ? '6' : '9');} }
  else {
    const A = modelled.isic.get(iso)?.get('A') ?? 0;
    const k = clusterMedian(iso, (x) => x.ratio);
    const farm = Math.min(e96, k.value * A);
    add('farming', farm, '6');
    const rest = e96 - farm;
    const sv = clusterMedian(iso, (x) => { const s9 = x.sh.get('96'); const a = s9?.get('services') ?? 0, b = s9?.get('trades') ?? 0; return a + b > 0 ? a / (a + b) : NaN; });
    add('services', rest * sv.value, '9'); add('trades', rest * (1 - sv.value), '9');
    notes.push(`major 96: farming = ${k.value.toFixed(3)} x agriculture employment (median of ${k.n}, ${k.level}); rest split services/trades by median`);
  }
  // How the elementary workers divide over our groups, farm labourers included: used where a survey counts them by kind of business.
  const nine = o?.nine ?? new Map(['farming', 'services', 'trades'].map((grp) => [grp, clusterMedian(iso, (x) => (x.nine ? x.nine.get(grp) ?? 0 : NaN)).value]));
  groupEmp.set(iso, { mat, nine, g, how: o ? 'own' : 'cluster', year: o?.year, src: o?.src, notes });
}
const nOwn = [...groupEmp.values()].filter((x) => x.how === 'own').length;
console.log('countries with group split', groupEmp.size, 'own survey', nOwn);
const tot = new Map(GROUPS.map((x) => [x, 0])); let T = 0;
for (const { g } of groupEmp.values()) {for (const [k, v] of g) { tot.set(k, tot.get(k) + v); T += v; }}
console.log('sum-of-countries group shares', [...tot].map(([k, v]) => k + ' ' + (v / T).toFixed(3)).join(' '));

// ---- second source: modelled employment vs national survey totals, same year
const modAll = new Map(); const survEmp = new Map();
await streamTable(raw('EMP_2EMP_SEX_AGE_NB_A'), (r) => { if (r.sex === 'SEX_T' && r.classif1 === AGE15) { modAll.set(r.ref_area + '|' + r.time, +r.obs_value * 1000); } });
await streamTable(raw('EMP_TEMP_SEX_AGE_NB_A'), (r) => {
  if (r.sex !== 'SEX_T' || r.classif1 !== AGE15 || +r.time > +YEAR) { return; }
  const k = r.ref_area + '|' + r.time; const v = +r.obs_value * 1000;
  if (!survEmp.has(k) || v > survEmp.get(k).v) { survEmp.set(k, { v, src: r.source, year: r.time, notes: [r['note_indicator.label'], r['note_source.label']].filter(Boolean).join(' | ') }); }
});
const latestSurveyEmp = new Map();
for (const [k, e] of survEmp) { const iso = k.split('|')[0]; if (!latestSurveyEmp.has(iso) || +e.year > +latestSurveyEmp.get(iso).year) { latestSurveyEmp.set(iso, e); } }

const COVERAGE = /Geographical coverage|Population coverage|Age coverage|Employment definition|Break in series/;
const explainSurvey = (notes) => (notes ?? '').split(' | ').filter((n) => COVERAGE.test(n)).join('; ');

// ---- output
const SRC_MOD = 'ilostat_modelled_2026nov';
const SRC_LFS = 'ilostat_lfs_isco2';
const F_HEAD = ['iso3', 'indicator', 'category', 'value', 'unit', 'year', 'source_id', 'locator', 'quality', 'method_id', 'note'];
const facts = []; const sourceFacts = []; const checks = [];
const row = (iso3, indicator, category, value, unit, source_id, locator, quality, method_id = '', note = '', year = yearOf.get(iso3) ?? YEAR) => ({ iso3, indicator, category, value: unit === 'people' ? Math.round(value) : +value.toFixed(6), unit, year, source_id, locator, quality, method_id, note });
const isoList = [...areas.keys()].filter((i) => modelled.emp.has(i) && modelled.isco.has(i)).sort();
const loc = (ind, cls) => `${ind}; sex=SEX_T; ${cls}`;
for (const iso of [...isoList, 'WLD']) {
  const m = iso === 'WLD' ? 'X01' : iso;
  const emp = modelled.emp.get(m)?.get('v'); const lf = modelled.lf.get(m)?.get('v'); const part = modelled.part.get(m)?.get('v');
  if (emp === undefined || lf === undefined) { continue; }
  facts.push(row(iso, 'employment', '', emp, 'people', SRC_MOD, loc('EMP_2EMP_SEX_AGE_NB_A', 'classif1=' + AGE15), 'modelled', '', COUNTED_ELSEWHERE[iso] ?? 'Aged 15 and over. ILO modelled estimate.'));
  facts.push(row(iso, 'workforce', '', lf, 'people', SRC_MOD, loc('EAP_2EAP_SEX_AGE_NB_A', 'classif1=' + AGE15), 'modelled', '', 'Aged 15 and over: working or looking for work. ILO modelled estimate.'));
  if (part !== undefined) { facts.push(row(iso, 'participation_rate', '', part, 'share', SRC_MOD, loc('EAP_2WAP_SEX_AGE_RT_A', 'classif1=' + AGE15), 'modelled', '', 'Workforce as a share of people aged 15 and over. ILO modelled estimate.')); }
  const ur = 1 - emp / lf;
  facts.push(row(iso, 'unemployment_rate', '', ur, 'share', SRC_MOD, 'EAP_2EAP_SEX_AGE_NB_A and EMP_2EMP_SEX_AGE_NB_A; sex=SEX_T; ' + AGE15, 'modelled', 'm_unemployment_from_modelled', 'Calculated from the two ILO modelled series.'));
  checks.push({ iso3: iso, indicator: 'unemployment_rate', category: '', check: 'range', second_source_id: '', second_value: '', difference_pct: '', result: ur >= 0 && ur <= 0.6 ? 'agrees' : 'differs_open', note: 'Between 0 and 60 percent.' });
  if (part !== undefined) { checks.push({ iso3: iso, indicator: 'participation_rate', category: '', check: 'range', second_source_id: '', second_value: '', difference_pct: '', result: part >= 0.2 && part <= 0.95 ? 'agrees' : 'differs_open', note: 'Between 20 and 95 percent.' }); }
  if (iso !== 'WLD') {
    const im = modelled.isco.get(iso); const tot = im.get('TOTAL');
    for (const [k, v] of im) { if (k !== 'TOTAL') { sourceFacts.push(row(iso, 'employment_by_isco', k, v, 'people', SRC_MOD, loc('EMP_2EMP_SEX_OCU_NB_A', 'classif1=OCU_ISCO08_' + k), 'modelled', '', k === '96' ? 'ILO publishes ISCO major groups 6 and 9 together.' : '')); } }
    const sumMaj = [...im].filter(([k]) => k !== 'TOTAL').reduce((a, [, v]) => a + v, 0);
    checks.push({ iso3: iso, indicator: 'employment_by_isco', category: '', check: 'total', second_source_id: SRC_MOD, second_value: Math.round(tot), difference_pct: (((sumMaj - tot) / tot) * 100).toFixed(4), result: Math.abs(sumMaj - tot) / tot < 0.001 ? 'agrees' : 'differs_open', note: 'Sum of ISCO major groups against the published total.' });
    const sec = modelled.isic.get(iso);
    if (sec) {
      for (const [k, v] of sec) { sourceFacts.push(row(iso, 'employment_by_isic_section', k, v, 'people', SRC_MOD, loc('EMP_2EMP_SEX_ECO_NB_A', 'classif1=ECO_ISIC4_' + k), 'modelled')); }
      const ss = [...sec.values()].reduce((a, b) => a + b, 0);
      checks.push({ iso3: iso, indicator: 'employment_by_isic_section', category: '', check: 'total', second_source_id: SRC_MOD, second_value: Math.round(emp), difference_pct: (((ss - emp) / emp) * 100).toFixed(4), result: Math.abs(ss - emp) / emp < 0.001 ? 'agrees' : 'differs_open', note: 'Sum of ISIC sections against total employment.' });
    }
    const ge = groupEmp.get(iso); const gt = [...ge.g.values()].reduce((a, b) => a + b, 0);
    const aShare = (modelled.isic.get(iso)?.get('A') ?? 0) / emp;
    const farmShare = ge.g.get('farming') / gt;
    const farmNote = aShare > 0 && Math.abs(farmShare / aShare - 1) > 0.15 ? `The farming share (${(farmShare * 100).toFixed(0)}%) differs from the ILO model's agriculture-sector share (${(aShare * 100).toFixed(0)}%): the occupation and sector series of the model do not fully agree (ISCO 6 and 9 are published joined).` : '';
    for (const [g, v] of ge.g) {
      facts.push(row(iso, 'employment_by_group', g, v / gt, 'share', ge.how === 'own' ? SRC_LFS : SRC_MOD, ge.how === 'own' ? `EMP_TEMP_SEX_OC2_NB_A (survey ${ge.src}, ${ge.year}) for the split; EMP_2EMP_SEX_OCU_NB_A for the major groups` : 'EMP_2EMP_SEX_OCU_NB_A and EMP_2EMP_SEX_ECO_NB_A; split by cluster medians of EMP_TEMP_SEX_OC2_NB_A', 'estimated', ge.how === 'own' ? 'm_group_split_own' : 'm_group_split_cluster', [ge.how === 'own' ? `Major groups from the ILO model; split inside them from this country's own survey of ${ge.year}.${ge.notes.length ? ' Parts the survey does not cover come from cluster medians: ' + ge.notes.join('. ') + '.' : ''}` : ge.notes.join('. '), g === 'executive' && v / gt > 0.12 ? 'High because ISCO major group 1 includes owner-managers of small shops, farms and firms in this country.' : '', g === 'farming' ? farmNote : ''].filter(Boolean).join(' ')));
    }
    checks.push({ iso3: iso, indicator: 'employment_by_group', category: '', check: 'total', second_source_id: '', second_value: 1, difference_pct: (((gt / emp) - 1) * 100).toFixed(4), result: Math.abs(gt - emp) / emp < 0.001 ? 'agrees' : 'differs_open', note: 'People in the eight groups against total employment (shares add to 1 by construction).' });
    checks.push({ iso3: iso, indicator: 'employment_by_group', category: '', check: 'second_source', second_source_id: '', second_value: '', difference_pct: '', result: 'no_second_source', note: 'No second published source has the eight labour groups, they are our own grouping.' });
    const se = latestSurveyEmp.get(iso);
    if (se) {
      const mv = modAll.get(iso + '|' + se.year);
      if (mv) {
        const d = ((mv - se.v) / se.v) * 100;
        checks.push({ iso3: iso, indicator: 'employment', category: '', check: 'second_source', second_source_id: SRC_LFS, second_value: Math.round(se.v), difference_pct: d.toFixed(2), result: Math.abs(d) < 5 ? 'agrees' : explainSurvey(se.notes) ? 'differs_explained' : 'differs_open', note: `${Math.abs(d) < 5 || !explainSurvey(se.notes) ? '' : 'Survey coverage differs from the model population: ' + explainSurvey(se.notes) + '. '}ILO model for ${se.year} against national survey total of the same year (${se.src}). Same publisher, different series: not fully independent.` });
      }
    } else { checks.push({ iso3: iso, indicator: 'employment', category: '', check: 'second_source', second_source_id: '', second_value: '', difference_pct: '', result: 'no_second_source', note: 'No national survey total found in ILOSTAT up to ' + YEAR + '.' }); }
  }
}
// world: sum over countries for the groups
const worldG = new Map(GROUPS.map((g) => [g, 0])); let worldT = 0;
for (const iso of isoList) { for (const [g, v] of groupEmp.get(iso).g) { worldG.set(g, worldG.get(g) + v); worldT += v; } }
for (const [g, v] of worldG) { facts.push(row('WLD', 'employment_by_group', g, v / worldT, 'share', SRC_MOD, 'sum over all ' + isoList.length + ' countries of employment_by_group x employment', 'estimated', 'm_world_sum', 'Employment-weighted total of the country rows. Countries without ILO modelled estimates are left out.')); }

// ---- pay
const payMajor = new Map(); // iso -> year -> Map(major -> monthly earnings in local currency)
await streamTable(raw('EAR_EMTA_SEX_OCU_CUR_NB_A'), (r) => {
  if (r.sex !== 'SEX_T' || r.classif2 !== 'CUR_TYPE_LCU' || +r.time < SURVEY_FROM || +r.time > +YEAR) { return; }
  const m = r.classif1.match(/^OCU_ISCO08_([0-9]|TOTAL)$/); if (!m) { return; }
  if (!payMajor.has(r.ref_area)) { payMajor.set(r.ref_area, new Map()); }
  const byY = payMajor.get(r.ref_area); const k = r.time + '|' + r.source;
  if (!byY.has(k)) { byY.set(k, { year: r.time, src: r.source, v: new Map() }); }
  byY.get(k).v.set(m[1], +r.obs_value);
});
const payOf = new Map(); // iso -> {year, src, ratio: Map(group -> ratio), notes}
for (const [iso, byY] of payMajor) {
  const ge = groupEmp.get(iso); if (!ge) { continue; }
  let best = null;
  for (const e of byY.values()) {
    if (!['1', '2', '3', '4', '5', '7', '8', '9'].every((k) => e.v.get(k) > 0)) { continue; }
    if (!best || +e.year > +best.year) { best = e; }
  }
  if (!best) { continue; }
  const P = (M) => (best.v.get(M) > 0 ? best.v.get(M) : best.v.get('9'));
  const gp = new Map();
  for (const grp of GROUPS) {
    let num = 0; let den = 0;
    for (const [k, v] of ge.mat) { const [M, g2] = k.split('>'); if (g2 === grp) { num += v * P(M); den += v; } }
    if (den > 0) { gp.set(grp, num / den); }
  }
  const total = [...gp].reduce((a, [grp, v]) => a + v * ge.g.get(grp), 0) / [...ge.g.values()].reduce((a, b) => a + b, 0);
  payOf.set(iso, { year: best.year, src: best.src, ratio: new Map([...gp].map(([grp, v]) => [grp, v / total])), noSix: !(best.v.get('6') > 0) });
}
const payMedian = (iso, grp) => {
  const c = countries.get(iso);
  for (const ok of [(j) => countries.get(j).income_level === c.income_level && countries.get(j).region === c.region, (j) => countries.get(j).income_level === c.income_level, () => true]) {
    const v = [...payOf].filter(([j]) => j !== iso && countries.has(j) && ok(j)).map(([, p]) => p.ratio.get(grp)).filter((x) => x > 0);
    if (v.length >= 3) { return { value: median(v), n: v.length }; }
  }
  return null;
};
let nPayOwn = 0; let nPayFill = 0;
// These have a rule of their own in pay_of_rich_countries.mjs, so what stands there stays. Run it after this script.
facts.push(...readTable('data/facts/labour.csv').filter((r) => r.indicator === 'pay_by_group' && PAY_ELSEWHERE.includes(r.iso3)));
for (const iso of isoList.filter((i) => !PAY_ELSEWHERE.includes(i))) {
  const ge = groupEmp.get(iso); const p = payOf.get(iso);
  const weights = new Map(); const gt = [...ge.g.values()].reduce((a, b) => a + b, 0);
  for (const [grp, v] of ge.g) { weights.set(grp, v / gt); }
  let ratios;
  if (p) { ratios = p.ratio; nPayOwn++; } else {
    const raw2 = new Map(GROUPS.map((grp) => [grp, payMedian(iso, grp)?.value]));
    if ([...raw2.values()].some((v) => !(v > 0))) { continue; }
    const norm = [...raw2].reduce((a, [grp, v]) => a + v * weights.get(grp), 0);
    ratios = new Map([...raw2].map(([grp, v]) => [grp, v / norm])); nPayFill++;
  }
  for (const [grp, v] of ratios) {
    facts.push(row(iso, 'pay_by_group', grp, v, 'ratio', p ? 'ilostat_earnings' : 'ilostat_earnings', p ? `EAR_EMTA_SEX_OCU_CUR_NB_A; ISCO-08 major groups; CUR_TYPE_LCU; survey ${p.src}, ${p.year}` : 'median of the pay ratios of similar countries, EAR_EMTA_SEX_OCU_CUR_NB_A', 'estimated', p ? 'm_pay_by_group' : 'm_pay_by_group_cluster', p ? 'Pay of employees by ISCO major group, spread over our groups with their make-up. Employees only: self-employed incomes are not in it.' + (p.noSix ? ' Skilled farm workers (ISCO 6) not published: elementary workers (9) used.' : '') : 'No usable earnings by occupation for this country: median of surveyed countries with the same income level and region, rescaled to this country\'s mix of groups.', p ? +p.year : +YEAR));
  }
}
console.log('pay_by_group own', nPayOwn, 'filled', nPayFill);

// average pay: labour income from the national accounts spread over all workers; ILO earnings of employees as the second source
const econFacts = ['economy', 'economy_ilo', 'economy_imf', 'economy_pip'].flatMap((f) => { try { return readTable(`data/facts/${f}.csv`); } catch { return []; } });
const gdp = new Map(econFacts.filter((r) => r.indicator === 'gdp' && !r.category).map((r) => [r.iso3, r]));
const lshare = new Map(econFacts.filter((r) => r.indicator === 'labour_share' && !r.category).map((r) => [r.iso3, r]));
const earnUsd = new Map();
await streamTable(raw('EAR_EMTA_SEX_ECO_CUR_NB_A'), (r) => {
  if (r.sex !== 'SEX_T' || r.classif1 !== 'ECO_SECTOR_TOTAL' || r.classif2 !== 'CUR_TYPE_USD' || +r.time < 2015 || +r.time > +YEAR) { return; }
  const cur = earnUsd.get(r.ref_area); if (!cur || +r.time > cur.year) { earnUsd.set(r.ref_area, { year: +r.time, v: +r.obs_value * 12, src: r.source }); }
});
// Rule: the ILO figure for employees counts as pay when it is 0.5 to 1.0 times the labour cost per worker; elsewhere pay = labour cost x median accepted ratio of similar countries.
const cost = new Map(); const ratioOk = new Map();
for (const iso of isoList) {
  const gd = gdp.get(iso); const ls = lshare.get(iso); const em = modelled.emp.get(iso)?.get('v');
  if (!gd || !ls || !em) { continue; }
  cost.set(iso, { v: (+ls.value * +gd.value) / em, gd, ls });
  const eu = earnUsd.get(iso); if (eu) { const r = eu.v / cost.get(iso).v; if (r >= 0.5 && r <= 1.0) { ratioOk.set(iso, r); } }
}
const ratioMedian = (iso) => {
  const c = countries.get(iso);
  for (const ok of [(j) => countries.get(j).income_level === c.income_level && countries.get(j).region === c.region, (j) => countries.get(j).income_level === c.income_level, () => true]) {
    const v = [...ratioOk].filter(([j]) => j !== iso && countries.has(j) && ok(j)).map(([, r]) => r);
    if (v.length >= 3) { return { value: median(v), n: v.length }; }
  }
  return null;
};
let nAvg = 0; let nAvgMeasured = 0;
for (const iso of isoList) {
  const c = cost.get(iso); if (!c) { continue; }
  const eu = earnUsd.get(iso);
  if (ratioOk.has(iso)) {
    nAvgMeasured++; nAvg++;
    facts.push(row(iso, 'average_pay', '', eu.v, 'usd_per_year', 'ilostat_earnings', `EAR_EMTA_SEX_ECO_CUR_NB_A; ECO_SECTOR_TOTAL; CUR_TYPE_USD; survey ${eu.src} (monthly average of employees times 12)`, 'measured', '', 'Average earnings of employees in US dollars at the market rate of the survey year, before tax as reported by the survey.', eu.year));
    checks.push({ iso3: iso, indicator: 'average_pay', category: '', check: 'second_source', second_source_id: 'team_labour_groups', second_value: Math.round(c.v), difference_pct: (((eu.v - c.v) / c.v) * 100).toFixed(2), result: 'agrees', note: `Labour cost per worker (labour income share x GDP / employment, ${c.gd.source_id}, ${c.ls.source_id}) is higher than pay: it includes employers' contributions and counts all workers including the self-employed. Survey pay is ${(eu.v / c.v).toFixed(2)} times the cost, inside the accepted 0.5 to 1.0.` });
  } else {
    const m = ratioMedian(iso); if (!m) { continue; }
    nAvg++;
    facts.push(row(iso, 'average_pay', '', c.v * m.value, 'usd_per_year', 'team_labour_groups', `labour_share (${c.ls.source_id}) x gdp (${c.gd.source_id}, ${c.gd.year}) / employment (EMP_2EMP_SEX_AGE_NB_A, ${YEAR}) x median ratio ${m.value.toFixed(3)} of ${m.n} similar countries`, 'estimated', 'm_average_pay_from_cost_ratio', eu ? 'The survey figure for this country is outside 0.5 to 1.0 times the labour cost per worker and was not used.' : 'No usable earnings survey for this country.'));
    checks.push(eu
      ? { iso3: iso, indicator: 'average_pay', category: '', check: 'second_source', second_source_id: 'ilostat_earnings', second_value: Math.round(eu.v), difference_pct: (((c.v * m.value - eu.v) / eu.v) * 100).toFixed(2), result: 'differs_explained', note: `ILO earnings of employees ${eu.year} (survey ${eu.src}) are ${(eu.v / c.v).toFixed(2)} times the labour cost per worker, outside the accepted 0.5 to 1.0: the survey is partial (informal workers missing, part-time or net pay, or exchange-rate effects) or the accounts figure is unreliable. The cause for this country is not checked.` }
      : { iso3: iso, indicator: 'average_pay', category: '', check: 'second_source', second_source_id: '', second_value: '', difference_pct: '', result: 'no_second_source', note: 'No ILO earnings series since 2015 for this country.' });
  }
}
console.log('average_pay', nAvg, 'measured', nAvgMeasured);
for (const iso of isoList) { checks.push({ iso3: iso, indicator: 'pay_by_group', category: '', check: 'second_source', second_source_id: '', second_value: '', difference_pct: '', result: 'no_second_source', note: 'Built from one ILO earnings series: no second source read.' }); }

// ---- group by sector: ISCO major x ISIC division survey cells, spread over our groups
const sectorsTab = readTable('data/taxonomy/sectors.csv');
const divSector = new Map(); for (const sc of sectorsTab) { for (const d of sc.isic4.split(';')) { divSector.set(d, sc.id); } }
const cellsBy = new Map(); // iso -> key -> {year, src, cell: Map(M|sector), total, sum}
await streamTable(raw('EMP_TEMP_SEX_OCU_EC2_NB_A'), (r) => {
  if (r.sex !== 'SEX_T' || +r.time < SURVEY_FROM || +r.time > +YEAR) { return; }
  const mo = r.classif1.match(/^OCU_ISCO08_([0-9]|TOTAL)$/); const md = r.classif2.match(/^EC2_ISIC4_(?:([A-U]\d\d)|(TOTAL))$/);
  if (!mo || !md) { return; }
  const key = r.time + '|' + r.source;
  if (!cellsBy.has(r.ref_area)) { cellsBy.set(r.ref_area, new Map()); }
  const byKey = cellsBy.get(r.ref_area);
  if (!byKey.has(key)) { byKey.set(key, { year: r.time, src: r.source, cell: new Map(), total: 0, sum: 0 }); }
  const e = byKey.get(key); const v = +r.obs_value * 1000;
  if (mo[1] === 'TOTAL' && md[2]) { e.total = v; } else if (mo[1] !== 'TOTAL' && md[1]) { const sc = divSector.get(md[1]); const k2 = mo[1] + '|' + sc; e.cell.set(k2, (e.cell.get(k2) || 0) + v); e.sum += v; }
});
// Farm labourers, care, trade and factory workers are placed first in the kinds of business they belong to; what is left is spread over the rest.
const SOCIAL = ['health', 'social_care', 'education', 'public_admin'];
const MAKING = ['mfg_food', 'mfg_light', 'mfg_process', 'mfg_metal', 'mfg_elec_veh', 'mining'];
const MOVING = ['construction', 'transport', 'logistics', 'utilities'];
const SHOPS = ['retail', 'wholesale', 'hotels', 'food_service', 'personal_household', 'admin_support', 'arts_sport'];
const PREFERRED = { 2: [['care', SOCIAL]], 3: [['care', SOCIAL]], 5: [['care', SOCIAL], ['services', SHOPS]], 7: [['factory', MAKING], ['trades', MOVING]], 8: [['factory', MAKING], ['trades', MOVING]], 9: [['farming', ['agri']], ['services', SHOPS], ['trades', MOVING]] };
// Kinds of business that a survey has plainly mixed up: the median of similar countries is used there instead.
const MIXED_UP = { COD: { sectors: ['transport', 'logistics'], why: 'The survey of 2012 counts 3.0 million people in warehouses and nobody in road transport, a coding fault, so it is not used for this kind of business.' } };
function allocate(cap, totals, pref) {
  const left = new Map(cap); const out = new Map(); const give = (sc, g2, v) => { if (!out.has(sc)) { out.set(sc, new Map()); } out.get(sc).set(g2, (out.get(sc).get(g2) || 0) + v); left.set(sc, left.get(sc) - v); };
  const capSum = [...cap.values()].reduce((x, y) => x + y, 0); const totSum = [...totals.values()].reduce((x, y) => x + y, 0);
  const need = new Map([...totals].map(([g2, v]) => [g2, (v / totSum) * capSum]));
  for (const [g2, sectorsList] of pref) {
    if (!need.has(g2)) { continue; }
    const room = sectorsList.reduce((x, sc) => x + (left.get(sc) || 0), 0);
    const f = room > 0 ? Math.min(1, need.get(g2) / room) : 0;
    let placed = 0;
    for (const sc of sectorsList) { const v = (left.get(sc) || 0) * f; if (v > 0) { give(sc, g2, v); placed += v; } }
    need.set(g2, need.get(g2) - placed);
  }
  const rest = [...left.values()].reduce((x, y) => x + y, 0); const needSum = [...need.values()].reduce((x, y) => x + Math.max(0, y), 0);
  for (const [sc, c] of [...left]) { if (c > 0 && needSum > 0) { for (const [g2, nv] of need) { if (nv > 0) { give(sc, g2, c * (nv / needSum)); } } } }
  void rest;
  return out;
}
const gbs = new Map(); // iso -> Map(sector -> Map(group -> share))
const gbsInfo = new Map();
for (const [iso, byKey] of cellsBy) {
  const ge = groupEmp.get(iso); if (!ge) { continue; }
  let best = null;
  for (const e of byKey.values()) { if (e.total > 0 && e.sum / e.total >= 0.9 && usable(e.cell.entries()) && (!best || +e.year > +best.year)) { best = e; } }
  if (!best) { continue; }
  const caps = new Map(); // major -> Map(sector -> people)
  for (const [k, v] of best.cell) { const [M, sc] = k.split('|'); if (!caps.has(M)) { caps.set(M, new Map()); } caps.get(M).set(sc, (caps.get(M).get(sc) || 0) + v); }
  const totals = new Map(); // major -> Map(group -> people), from the country-wide split
  for (const [k, v] of ge.mat) { const [M, g2] = k.split('>'); if (!totals.has(M)) { totals.set(M, new Map()); } totals.get(M).set(g2, v); }
  totals.set('9', ge.nine);
  totals.set('0', new Map([['care', 1]]));
  const bySec = new Map();
  for (const [M, cap] of caps) { const t = totals.get(M); if (t) { for (const [sc, m] of allocate(cap, t, PREFERRED[M] ?? [])) { if (!bySec.has(sc)) { bySec.set(sc, new Map()); } for (const [g2, v] of m) { bySec.get(sc).set(g2, (bySec.get(sc).get(g2) || 0) + v); } } } }
  const sh = new Map();
  for (const [sc, m] of bySec) { const t = [...m.values()].reduce((a, b) => a + b, 0); if (t > 0 && !MIXED_UP[iso]?.sectors.includes(sc)) { sh.set(sc, new Map([...m].map(([g2, v]) => [g2, v / t]))); } }
  gbs.set(iso, sh); gbsInfo.set(iso, best);
}
// Donors are surveyed countries that have people in this kind of business. A survey that found nobody there says nothing about who works there.
const gbsDonors = (iso, sc) => {
  const c = countries.get(iso);
  for (const [level, ok] of [['income level and region', (j) => countries.get(j).income_level === c.income_level && countries.get(j).region === c.region], ['income level', (j) => countries.get(j).income_level === c.income_level], ['any income level', () => true]]) {
    const from = [...gbs].filter(([j, m]) => j !== iso && countries.has(j) && ok(j) && m.has(sc)).map(([, m]) => m.get(sc));
    if (from.length >= 3) { return { from, level }; }
  }
  return null;
};
let nG = 0; let nGf = 0;
for (const iso of isoList) {
  const own2 = gbs.get(iso); const info = gbsInfo.get(iso);
  for (const sc of sectorsTab) {
    let shares; let donors = null;
    if (own2?.get(sc.id)) { shares = own2.get(sc.id); } else {
      donors = gbsDonors(iso, sc.id); if (!donors) { continue; }
      const raw3 = new Map(GROUPS.map((grp) => [grp, median(donors.from.map((m) => m.get(grp) ?? 0))])); const t = [...raw3.values()].reduce((a, b) => a + b, 0);
      if (!(t > 0)) { continue; }
      shares = new Map([...raw3].map(([grp, v]) => [grp, v / t]));
    }
    const isOwn = Boolean(own2?.get(sc.id));
    if (isOwn) { nG++; } else { nGf++; }
    for (const [grp, v] of shares) {
      facts.push(row(iso, 'group_by_sector', sc.id + '|' + grp, v, 'share', isOwn ? SRC_LFS : SRC_MOD, isOwn ? `EMP_TEMP_SEX_OCU_EC2_NB_A (survey ${info.src}, ${info.year}): ISCO major group x ISIC division` : `median of the same shares in ${donors.from.length} surveyed countries (${donors.level}) with people in this kind of business, EMP_TEMP_SEX_OCU_EC2_NB_A`, 'estimated', isOwn ? 'm_group_by_sector' : 'm_group_by_sector_cluster', isOwn ? 'ISCO major groups in this kind of business, spread over our groups: farm labourers are placed first in farming, care workers in health, care, education and government, builders and drivers in building and transport, factory workers in factories and mines; what is left is spread in proportion. The survey cannot see occupations in two digits, so this ordering is our assumption.' : MIXED_UP[iso]?.sectors.includes(sc.id) ? MIXED_UP[iso].why + ' Median of similar countries.' : 'No usable occupation-by-industry survey for this kind of business: median of similar surveyed countries that have people in it.', isOwn ? +info.year : +YEAR));
    }
  }
}
console.log('group_by_sector sector-rows own', nG, 'filled', nGf);
for (const iso of isoList) { checks.push({ iso3: iso, indicator: 'group_by_sector', category: '', check: 'second_source', second_source_id: '', second_value: '', difference_pct: '', result: 'no_second_source', note: 'Built from one ILO table: no second source read.' }); }

// ---- employment by occupation: inside each labour group, split over its occupations (survey or cluster median)
const occL2 = occ; // level-2 occupations
const occOfCode = new Map(); for (const o of occL2) { for (const c of o.isco08.split(';')) { occOfCode.set(c, o.id); } }
const occShares = new Map(); // iso -> Map(group -> Map(occ -> share))
for (const [iso, o] of own) {
  const e = survey.get(iso); const byGroup = new Map();
  for (const [c, v] of e.codes) { if (c[0] === '0') { continue; } const g2 = groupOfIsco2.get(c); const oc = occOfCode.get(c); if (!byGroup.has(g2)) { byGroup.set(g2, new Map()); } byGroup.get(g2).set(oc, (byGroup.get(g2).get(oc) || 0) + v); }
  for (const m of byGroup.values()) { const t = [...m.values()].reduce((a, b) => a + b, 0); for (const [oc, v] of m) { m.set(oc, v / t); } }
  occShares.set(iso, byGroup); void o;
}
const occMedian = (iso, g2, oc) => {
  const c = countries.get(iso);
  for (const ok of [(j) => countries.get(j).income_level === c.income_level && countries.get(j).region === c.region, (j) => countries.get(j).income_level === c.income_level, () => true]) {
    const v = [...occShares].filter(([j]) => j !== iso && countries.has(j) && ok(j) && occShares.get(j).get(g2)).map(([, m]) => m.get(g2).get(oc) ?? 0);
    if (v.length >= 3) { return median(v); }
  }
  return 0;
};
const occRows = []; const worldOcc = new Map(); let nOccOwn = 0; let nOccCl = 0;
for (const iso of isoList) {
  const ge = groupEmp.get(iso); const have = occShares.get(iso); const acc = new Map(); let ownAll = true;
  for (const grp of GROUPS) {
    const ocs = occL2.filter((o) => o.group === grp && o.isco08.split(';').some((c) => c[0] !== '0')).map((o) => o.id);
    let sh = have?.get(grp);
    if (!sh) { ownAll = false; const raw4 = new Map(ocs.map((oc) => [oc, occMedian(iso, grp, oc)])); const t = [...raw4.values()].reduce((a, b) => a + b, 0); sh = new Map([...raw4].map(([oc, v]) => [oc, t > 0 ? v / t : 1 / ocs.length])); }
    for (const [oc, p] of sh) { acc.set(oc, (acc.get(oc) || 0) + ge.g.get(grp) * p); }
  }
  const tot = [...acc.values()].reduce((a, b) => a + b, 0);
  if (ownAll) { nOccOwn++; } else { nOccCl++; }
  for (const [oc, v] of acc) {
    worldOcc.set(oc, (worldOcc.get(oc) || 0) + v);
    occRows.push(row(iso, 'employment_by_occupation', oc, v / tot, 'share', ownAll ? SRC_LFS : SRC_MOD, ownAll ? `EMP_TEMP_SEX_OC2_NB_A (survey ${own.get(iso).src}, ${own.get(iso).year}) inside each group; group totals as in employment_by_group` : 'EMP_TEMP_SEX_OC2_NB_A medians of similar countries inside each group; group totals as in employment_by_group', 'estimated', ownAll ? 'm_occupation_split_own' : 'm_occupation_split_cluster', ownAll ? 'Each labour group spread over its occupations with the survey of this country.' + (iso === 'JPN' && ['sci_eng', 'legal_culture'].includes(oc) ? ' Japan\'s survey does not tell software, finance and technicians apart: they are in these two, engineers and scientists, and legal, social and creative professionals.' : '') : 'No complete occupation survey: at least one group spread with medians of similar countries.'));
  }
  checks.push({ iso3: iso, indicator: 'employment_by_occupation', category: '', check: 'total', second_source_id: '', second_value: 1, difference_pct: (((tot / [...ge.g.values()].reduce((a, b) => a + b, 0)) - 1) * 100).toFixed(4), result: Math.abs(tot / [...ge.g.values()].reduce((a, b) => a + b, 0) - 1) < 0.001 ? 'agrees' : 'differs_open', note: 'Occupations add up to the eight groups. Armed forces are not counted separately.' });
  checks.push({ iso3: iso, indicator: 'employment_by_occupation', category: '', check: 'second_source', second_source_id: '', second_value: '', difference_pct: '', result: 'no_second_source', note: 'Built from one ILO table: no second source read.' });
}
{ const wt = [...worldOcc.values()].reduce((a, b) => a + b, 0); for (const [oc, v] of worldOcc) { occRows.push(row('WLD', 'employment_by_occupation', oc, v / wt, 'share', SRC_MOD, 'sum over all ' + isoList.length + ' countries of employment_by_occupation x employment', 'estimated', 'm_world_sum', 'Employment-weighted total of the country rows.')); } }
facts.push(...occRows);
console.log('employment_by_occupation own', nOccOwn, 'cluster', nOccCl);

const out = (path, head, rows) => writeFileSync(path, head.join(',') + '\n' + rows.map((r) => head.map((h) => quote(r[h])).join(',')).join('\n') + '\n');
out('data/facts/labour.csv', F_HEAD, facts);
out('data/facts/labour_source.csv', F_HEAD, sourceFacts);
out('data/checks/labour_researcher.csv', ['iso3', 'indicator', 'category', 'check', 'second_source_id', 'second_value', 'difference_pct', 'result', 'checked_by', 'checked_on', 'note'], checks.map((c) => ({ ...c, checked_by: 'researcher-1', checked_on: ACCESSED })));
const tally = {}; for (const c of checks) { const k = c.indicator + '/' + c.check + '/' + c.result; tally[k] = (tally[k] || 0) + 1; }
console.log('facts', facts.length, 'source facts', sourceFacts.length, 'checks', checks.length); console.log(tally);
const missing = [...areas].filter(([i]) => !isoList.includes(i)).map(([i, a]) => i + ' ' + a.name);
console.log('countries without ILO modelled estimates:', missing.length, missing.join('; '));
await save();
