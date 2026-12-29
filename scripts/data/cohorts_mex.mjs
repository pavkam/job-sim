// Mexico: what happens after a lost job, from the extended questionnaire of the national labour force survey
// (INEGI, ENOE, first quarter 2025). Section 9 asks everyone who ever lost a job or business and had to look for
// another how it ended (P9A, P9B), when (P9F), the occupation (P9G, SINCO 2019) and pay (P9MCAN) of that job, and
// what they live on from it (P9N). Today's status, job and pay come from the socio-demographic table and question 3.
// Reads data/raw/cohorts/mex/ENOE_{SDEMT,COE1T,COE2T}125.csv (see cohorts_download.mjs), writes data/build/cohorts_mex.json.
import { readFileSync, writeFileSync, mkdirSync } from 'node:fs';

const dir = 'data/raw/cohorts/mex';
const KEY = ['cd_a', 'ent', 'con', 'v_sel', 'n_hog', 'h_mud', 'n_ren'];
function table(name, keep) {
  const lines = readFileSync(`${dir}/${name}`, 'latin1').split(/\r?\n/);
  const head = lines[0].toLowerCase().split(',');
  const at = Object.fromEntries([...KEY, ...keep].map((k) => [k, head.indexOf(k)]));
  for (const [k, i] of Object.entries(at)) { if (i < 0) { throw new Error(`${name} has no column ${k}`); } }
  const out = new Map();
  for (const line of lines.slice(1)) {
    if (!line) { continue; }
    const f = line.split(',');
    const row = Object.fromEntries(keep.map((k) => [k, f[at[k]].trim()]));
    out.set(KEY.map((k) => f[at[k]].trim()).join('|'), row);
  }
  return out;
}
const sdem = table('ENOE_SDEMT125.csv', ['r_def', 'c_res', 'eda', 'clase2', 'fac_tri', 'ingocup', 'emp_ppal', 'pos_ocu']);
const coe1 = table('ENOE_COE1T125.csv', ['p3']);
const coe2 = table('ENOE_COE2T125.csv', ['p9', 'p9a', 'p9b', 'p9f', 'p9g', 'p9mcan', 'p9n1', 'p9n4', 'p9n6']);

// SINCO 2019 divisions (INEGI, ENOE Clasificaciones, edition 2023, p. 29 and following).
export const DIVISIONS = {
  1: 'Officials, directors and heads', 2: 'Professionals and technicians', 3: 'Office support workers',
  4: 'Traders and sales workers', 5: 'Personal service and security workers', 6: 'Farm, livestock, forest and fishing workers',
  7: 'Craft, construction and other trades', 8: 'Machine operators, assemblers and drivers', 9: 'Elementary and support work',
};
const people = [];
for (const [k, s] of sdem) {
  if (+s.r_def !== 0 || !['1', '3'].includes(s.c_res) || +s.eda < 20 || +s.eda > 64) { continue; }
  const c = coe2.get(k); if (!c) { continue; }
  // Lost the job (not quit): closed, staff cut, moved away, contract not renewed, not called back, dismissed.
  if (c.p9a !== '1' || !['1', '2', '3', '4', '5', '6'].includes(c.p9b)) { continue; }
  if (!['1', '2'].includes(c.p9f)) { continue; } // ended this year or last year: 2024 or early 2025
  const div = /^[1-9]\d{3}$/.test(c.p9g) ? +c.p9g[0] : null; if (!div) { continue; }
  const now = coe1.get(k)?.p3 ?? '';
  people.push({
    w: +s.fac_tri, div, status: +s.clase2, nowDiv: /^[1-9]\d{3}$/.test(now) ? +now[0] : null,
    pay: +s.ingocup, oldPay: +c.p9mcan, informal: s.emp_ppal === '1', ownAccount: ['3'].includes(s.pos_ocu),
    severance: c.p9n1 === '1', insurance: c.p9n4 === '1', why: +c.p9b,
  });
}
const sum = (rs, f) => rs.reduce((a, r) => a + (f(r) ? r.w : 0), 0);
const share = (rs, f) => { const t = sum(rs, () => true); return t ? sum(rs, f) / t : null; };
const median = (pairs) => { pairs.sort((a, b) => a[0] - b[0]); const t = pairs.reduce((a, p) => a + p[1], 0); let c = 0; for (const [v, w] of pairs) { c += w; if (c >= t / 2) { return v; } } return null; };
function stats(rs) {
  const work = rs.filter((r) => r.status === 1);
  const paid = work.filter((r) => r.pay > 0 && r.pay < 999998 && r.oldPay > 0 && r.oldPay < 999999);
  return {
    n: rs.length, employed: share(rs, (r) => r.status === 1), unemployed: share(rs, (r) => r.status === 2),
    out_of_workforce: share(rs, (r) => r.status >= 3),
    other_division_now: share(work.filter((r) => r.nowDiv), (r) => r.nowDiv !== r.div),
    informal_now: share(work, (r) => r.informal), own_account_now: share(work, (r) => r.ownAccount),
    pay_ratio_median: paid.length >= 20 ? median(paid.map((r) => [r.pay / r.oldPay, r.w])) : null,
    pay_down_20pct_or_more: paid.length >= 20 ? share(paid, (r) => r.pay / r.oldPay <= 0.8) : null, n_pay: paid.length,
    severance: share(rs, (r) => r.severance), unemployment_insurance: share(rs, (r) => r.insurance),
    closed_or_cut: share(rs, (r) => r.why <= 3), contract_ended: share(rs, (r) => r.why === 4 || r.why === 5), dismissed: share(rs, (r) => r.why === 6),
  };
}
// Seeded bootstrap of persons, 200 draws, for 90% intervals of the shares.
let seed = 20250101; const rnd = () => ((seed = (seed * 1103515245 + 12345) % 2147483648) / 2147483648);
function interval(rs, name) {
  const v = []; for (let b = 0; b < 200; b++) { const s = rs.map(() => rs[Math.floor(rnd() * rs.length)]); const x = stats(s)[name]; if (x !== null) { v.push(x); } }
  v.sort((a, b) => a - b); return v.length ? [v[Math.floor(v.length * 0.05)], v[Math.floor(v.length * 0.95)]] : null;
}
const out = { source: 'INEGI ENOE 2025 Q1, extended questionnaire', divisions: DIVISIONS, cells: {} };
for (const [k, rs] of [['all', people], ...Object.keys(DIVISIONS).map((d) => ['division:' + d, people.filter((r) => r.div === +d)])]) {
  const s = stats(rs);
  if (rs.length >= 30) { for (const name of ['employed', 'out_of_workforce', 'other_division_now', 'informal_now', 'severance']) { s[name + '_90'] = interval(rs, name); } }
  out.cells[k] = s;
}
mkdirSync('data/build', { recursive: true });
writeFileSync('data/build/cohorts_mex.json', JSON.stringify(out, null, 1));
console.error(people.length, 'people who lost a job in 2024 or early 2025');
