// What happens to workers after a layoff, by the occupation of the lost job: CPS Displaced Worker Supplements of
// January 2020, 2022, 2024 and 2026 (layoffs of 2017-2025), all coded in Census 2018 occupations.
// Writes data/build/cohorts_dws.json (ignored) for cohorts_facts.mjs and docs/research/cohorts.md.
// Displaced as BLS counts them: lost or left a job because the plant or company closed or moved, there was
// insufficient work, or the position or shift was abolished (PESD2 = 1, 2, 3), in one of the 3 calendar years asked
// (PESD3 = 1-3), from a wage or salary job (PESCOW1 = 1-5). Weight PWSUPWGT. Shares are of those displaced.
import { createReadStream, writeFileSync, mkdirSync } from 'node:fs';
import readline from 'node:readline';
import { censusOccupations } from './lib/census_occ.mjs';
import { readTable } from './lib/csv.mjs';

const { map } = censusOccupations();
// Cohorts (data/taxonomy/cohorts.csv): each lists occupations; a level-3 occupation listed in a cohort is carved out of
// the cohort of its parent (cashiers out of shop and market sellers).
const cohortRows = readTable('data/taxonomy/cohorts.csv');
const occRows = readTable('data/taxonomy/occupations.csv');
const cohortOfL2 = new Map(); const cohortOfL3 = new Map();
// The coarser cut (column coarse) merges cohorts of one group; a cohort that is not merged keeps its own ID.
const coarseOf = new Map(cohortRows.map((c) => [c.cohort_id, c.coarse || c.cohort_id]));
for (const c of cohortRows) { for (const o of c.occupations.split(';')) { const lv = occRows.find((x) => x.id === o)?.level; if (lv === '3') { cohortOfL3.set(o, c.cohort_id); } else { cohortOfL2.set(o, c.cohort_id); } if (occRows.find((x) => x.id === o)?.group !== c.group) { throw new Error(`${o} is not in group ${c.group}`); } } }
export function cohortWeights(code) {
  const m = map.get(code); if (!m) { return null; }
  const w = new Map(); const add = (k, f) => w.set(k, (w.get(k) ?? 0) + f);
  for (const [o, f] of m.l2) { add(cohortOfL2.get(o), f); }
  for (const [o, f] of m.l3) { const c = cohortOfL3.get(o); if (c) { const parent = cohortOfL2.get(occRows.find((x) => x.id === o).parent); add(c, f); add(parent, -f); } }
  for (const [k, f] of w) { if (f <= 1e-9) { w.delete(k); } }
  return w;
}
const groupOf = new Map(readTable('data/taxonomy/occupations.csv').map((o) => [o.id, o.group]));
export const waves = { 2020: '2017-2019', 2022: '2019-2021', 2024: '2021-2023', 2026: '2023-2025' };

async function read(wave) {
  const rl = readline.createInterface({ input: createReadStream(`data/raw/cohorts/jan${String(wave).slice(2)}pub.csv`) });
  let H; const out = { displaced: [], workers: [], unemployed: [] };
  for await (const line of rl) {
    const c = line.split(',');
    if (!H) { H = new Map(c.map((k, i) => [k.toUpperCase(), i])); continue; }
    const g = (k) => +c[H.get(k)];
    const nowOcc = H.has('PTIO1OCD') ? g('PTIO1OCD') : g('PEIO1OCD');
    const base = { wave, age: g('PRTAGE'), degree: g('PEEDUCA') >= 43, owner: g('HETENURE') === 1, mlr: g('PEMLR'), cow: g('PEIO1COW'), nowOcc };
    if (base.mlr === 1 || base.mlr === 2) { out.workers.push({ ...base, w: g('PWCMPWGT') > 0 ? g('PWCMPWGT') : g('PWSSWGT') }); }
    // Second source in the same files: the basic monthly questions. Unemployed people looking for work who lost a job
    // for good (PRUNTYPE 2, "other job loser"), weeks out of work (PRUNEDUR), by the occupation of the last job.
    if (base.mlr === 4 && g('PRUNTYPE') === 2 && g('PRUNEDUR') >= 0 && g('PWCMPWGT') > 0) { out.unemployed.push({ ...base, w: g('PWCMPWGT'), dur: g('PRUNEDUR') }); }
    if (![1, 2, 3].includes(g('PESD2')) || ![1, 2, 3].includes(g('PESD3')) || !(g('PESCOW1') >= 1 && g('PESCOW1') <= 5) || g('PRSUPSAT') !== 2 || !(g('PWSUPWGT') > 0)) { continue; }
    out.displaced.push({ ...base, w: g('PWSUPWGT'), lostOcc: g('PES1OCD'), year: g('PESD3'), weeks: g('PTSD25'), lostPay: g('PRSLWKLY'), nowPay: g('PRSCWKLY'), ui: g('PESD20'), uiOut: g('PESD21'), moved: g('PESD22'), movedWork: g('PESD23'), tenure: g('PTSD18A'), fullTime: g('PESD19') });
  }
  return out;
}

const share = (rows, test, base = () => true) => { let a = 0; let b = 0; for (const r of rows) { if (!base(r)) { continue; } b += r.w; if (test(r)) { a += r.w; } } return b > 0 ? a / b : null; };
const median = (pairs) => { const s = pairs.filter((p) => Number.isFinite(p[0])).sort((x, y) => x[0] - y[0]); const tot = s.reduce((a, p) => a + p[1], 0); let acc = 0; for (const p of s) { acc += p[1]; if (acc >= tot / 2) { return p[0]; } } return null; };
const neff = (rows) => { const s = rows.reduce((a, r) => a + r.w, 0); const q = rows.reduce((a, r) => a + r.w * r.w, 0); return q > 0 ? (s * s) / q : 0; };
// Simple seeded bootstrap for a 90% interval of any statistic of the rows.
function interval(rows, stat, reps = 300) {
  let seed = 12345; const rnd = () => { seed = (seed * 1103515245 + 12345) % 2147483648; return seed / 2147483648; };
  const vals = [];
  for (let k = 0; k < reps; k++) { const s = []; for (let i = 0; i < rows.length; i++) { s.push(rows[Math.floor(rnd() * rows.length)]); } const v = stat(s); if (v !== null && Number.isFinite(v)) { vals.push(v); } }
  vals.sort((a, b) => a - b); return vals.length ? [vals[Math.floor(vals.length * 0.05)], vals[Math.floor(vals.length * 0.95)]] : [null, null];
}
const employed = (r) => r.mlr === 1 || r.mlr === 2;
const stats = {
  reemployed: (rows) => share(rows, employed),
  unemployed: (rows) => share(rows, (r) => r.mlr === 3 || r.mlr === 4),
  out_of_workforce: (rows) => share(rows, (r) => r.mlr >= 5),
  retired_now: (rows) => share(rows, (r) => r.mlr === 5),
  disabled_now: (rows) => share(rows, (r) => r.mlr === 6),
  // Chance of having found work, as a constant monthly hazard would give it: -ln(share of the labour force still
  // unemployed). Its ratio between cohorts is the ratio of their job finding rates if they were laid off at similar times.
  finding_hazard: (rows) => { const e = share(rows, employed, (r) => r.mlr <= 4); return e === null || e >= 1 ? null : -Math.log(1 - e); },
  self_employed_now: (rows) => share(rows, (r) => r.cow === 6 || r.cow === 7, employed),
  weeks_without_work_median: (rows) => median(rows.filter((r) => r.weeks >= 0).map((r) => [r.weeks, r.w])),
  without_work_27_weeks_or_more: (rows) => share(rows, (r) => r.weeks >= 27, (r) => r.weeks >= 0),
  pay_ratio_median: (rows) => median(rows.filter((r) => employed(r) && r.lostPay > 0 && r.nowPay > 0).map((r) => [r.nowPay / r.lostPay, r.w])),
  pay_down_20pct_or_more: (rows) => share(rows, (r) => r.nowPay / r.lostPay <= 0.8, (r) => employed(r) && r.lostPay > 0 && r.nowPay > 0),
  other_group_now: (rows) => share(rows, (r) => r.otherGroup > 0.5, (r) => employed(r) && r.otherGroup !== null),
  moved_for_work: (rows) => share(rows, (r) => r.moved === 1 && r.movedWork === 1, (r) => r.moved === 1 || r.moved === 2),
  got_unemployment_insurance: (rows) => share(rows, (r) => r.ui === 1, (r) => r.ui === 1 || r.ui === 2),
  exhausted_insurance: (rows) => share(rows, (r) => r.uiOut === 1, (r) => r.ui === 1 && (r.uiOut === 1 || r.uiOut === 2)),
  age_mean: (rows) => { const s = rows.reduce((a, r) => a + r.w, 0); return rows.reduce((a, r) => a + r.w * r.age, 0) / s; },
  degree: (rows) => share(rows, (r) => r.degree),
  homeowner: (rows) => share(rows, (r) => r.owner),
  tenure_median_years: (rows) => median(rows.filter((r) => r.tenure >= 0).map((r) => [r.tenure, r.w])),
};
// Unweighted number of people showing each behaviour, so that a ratio resting on a handful of cases is left out.
const cases = {
  out_of_workforce: (r) => r.mlr >= 5, retired_now: (r) => r.mlr === 5, disabled_now: (r) => r.mlr === 6,
  self_employed_now: (r) => employed(r) && (r.cow === 6 || r.cow === 7),
  pay_down_20pct_or_more: (r) => employed(r) && r.lostPay > 0 && r.nowPay > 0 && r.nowPay / r.lostPay <= 0.8,
  other_group_now: (r) => employed(r) && r.otherGroup !== null && r.otherGroup > 0.5,
  moved_for_work: (r) => r.moved === 1 && r.movedWork === 1, got_unemployment_insurance: (r) => r.ui === 1,
  finding_hazard: (r) => r.mlr === 3 || r.mlr === 4, // the rate rests on those still looking
  displaced_per_year_per_100: () => true,
};
const workerStats = {
  age_mean: stats.age_mean, age_median: (rows) => median(rows.map((r) => [r.age, r.w])), degree: stats.degree, homeowner: stats.homeowner,
  self_employed: (rows) => share(rows, (r) => r.cow === 6 || r.cow === 7),
};

const all = { displaced: [], workers: [], unemployed: [] };
for (const wave of Object.keys(waves)) { const d = await read(+wave); all.displaced.push(...d.displaced); all.workers.push(...d.workers); all.unemployed.push(...d.unemployed); console.error(wave, d.displaced.length, d.workers.length); }
// Expand each person into fractional rows by occupation of the lost job (displaced) or of the job held (workers).
const groupsOfCode = (code) => { const m = map.get(code); if (!m) { return null; } const gr = new Map(); for (const [o, w] of m.l2) { gr.set(groupOf.get(o), (gr.get(groupOf.get(o)) ?? 0) + w); } return gr; };
for (const r of all.displaced) {
  const lost = groupsOfCode(r.lostOcc); const now = employed(r) ? groupsOfCode(r.nowOcc) : null;
  if (lost && now) { let same = 0; for (const [g, w] of lost) { same += w * (now.get(g) ?? 0); } r.otherGroup = 1 - same; } else { r.otherGroup = null; }
}
function byOccupation(rows, codeOf, fns, wantInterval) {
  const cells = new Map(); const add = (k, r, f) => { if (f <= 0) { return; } (cells.get(k) ?? cells.set(k, []).get(k)).push({ ...r, w: r.w * f }); };
  for (const r of rows) {
    const m = map.get(codeOf(r)); if (!m) { continue; }
    add('all', r, 1);
    for (const [o, f] of m.l2) { add(o, r, f); add('group:' + groupOf.get(o), r, f); }
    for (const [o, f] of m.l3) { add(o, r, f); }
    add('soc:' + m.soc.slice(0, 2), r, 1);
    // ISCO-08 major group, so that the US can be set beside other countries' labour force surveys.
    for (const i of m.isco) { add('isco1:' + i[0], r, 1 / m.isco.length); }
    const coarse = new Map();
    for (const [c, f] of cohortWeights(codeOf(r))) { add('cohort:' + c, r, f); const k = coarseOf.get(c); if (k !== c) { coarse.set(k, (coarse.get(k) ?? 0) + f); } }
    for (const [k, f] of coarse) { add('cohort:' + k, r, f); }
  }
  const res = {};
  for (const [k, rs] of cells) {
    res[k] = { n: rs.length, neff: Math.round(neff(rs)) };
    if (fns === stats) { for (const [name, t] of Object.entries(cases)) { res[k][name + '_cases'] = rs.filter(t).length; } }
    for (const [name, fn] of Object.entries(fns)) { const v = fn(rs); res[k][name] = v; if (wantInterval && rs.length >= 20) { res[k][name + '_90'] = interval(rs, fn); } }
  }
  return res;
}
const out = {
  waves,
  pooled: byOccupation(all.displaced, (r) => r.lostOcc, stats, true),
  byWave: Object.fromEntries(Object.keys(waves).map((w) => [w, byOccupation(all.displaced.filter((r) => r.wave === +w), (r) => r.lostOcc, stats, false)])),
  workers: byOccupation(all.workers, (r) => r.nowOcc, { ...workerStats, weight: (rows) => rows.reduce((a, r) => a + r.w, 0) }, false),
  unemployedLosers: byOccupation(all.unemployed, (r) => r.nowOcc, {
    weeks_unemployed_mean: (rows) => rows.reduce((a, r) => a + r.w * r.dur, 0) / rows.reduce((a, r) => a + r.w, 0),
    weeks_unemployed_median: (rows) => median(rows.map((r) => [r.dur, r.w])),
    unemployed_27_weeks_or_more: (rows) => share(rows, (r) => r.dur >= 27),
  }, false),
};
// Layoffs a year per 100 workers: displaced (weighted) over workers of the same occupation in the same four Januaries,
// divided by the 3 years each survey asks about.
const dispWeight = byOccupation(all.displaced, (r) => r.lostOcc, { weight: (rows) => rows.reduce((a, r) => a + r.w, 0) }, false);
for (const [k, v] of Object.entries(out.pooled)) { const wk = out.workers[k]?.weight; v.displaced_per_year_per_100 = wk ? (100 * dispWeight[k].weight) / wk / 3 : null; }
for (const w of Object.keys(waves)) {
  const d = byOccupation(all.displaced.filter((r) => r.wave === +w), (r) => r.lostOcc, { weight: (rows) => rows.reduce((a, r) => a + r.w, 0) }, false);
  const k = byOccupation(all.workers.filter((r) => r.wave === +w), (r) => r.nowOcc, { weight: (rows) => rows.reduce((a, r) => a + r.w, 0) }, false);
  for (const [c, v] of Object.entries(out.byWave[w])) { v.displaced_per_year_per_100 = k[c]?.weight && d[c] ? (100 * d[c].weight) / k[c].weight / 3 : null; }
}
mkdirSync('data/build', { recursive: true });
writeFileSync('data/build/cohorts_dws.json', JSON.stringify(out, null, 1));
console.error('written');
