// Software against office work through six waves of layoffs, from the CPS Displaced Worker Supplements:
// January 2002 (layoffs 1999-2001), 2004 (2001-2003), 2010 (2007-2009), 2020 (2017-2019), 2022 (2019-2021),
// 2024 (2021-2023), 2026 (2023-2025). The occupation codes change (1990, 2002 and 2018 Census codes), so the
// comparison uses the survey's own broad recode PRSDOCC: "computer and mathematical science occupations" (2004 on;
// "mathematical and computer scientists" in 2002) against "office and administrative support" (2004 on;
// recodes 21-26 in 2002). Positions are those of the technical documentation of each file (cpsjanYY.pdf). Census keeps only
// the basic monthly records of January 2002 and 2004, so those two are read from NBER's copies of the supplement files.
// Writes data/build/cohorts_episodes.json.
import { createReadStream, readFileSync, writeFileSync } from 'node:fs';
import { gunzipSync } from 'node:zlib';
import readline from 'node:readline';

const fixed = {
  2002: { PEMLR: [180, 181], OCC: [439, 441], PWCMPWGT: [846, 855], PESD2: [859, 860], PESD3: [861, 862], PESCOW1: [869, 870], PRSDOCC: [879, 880], PESD25: [934, 936], PRSLWKLY: [976, 981], PRSCWKLY: [983, 988], PRSUPSAT: [1033, 1034], PWSUPWGT: [1035, 1044], TEN: [1061, 1064] },
  2004: { PEMLR: [180, 181], OCC: [860, 863], PWCMPWGT: [846, 855], PESD2: [879, 880], PESD3: [881, 882], PESCOW1: [889, 890], PRSDOCC: [901, 902], PESD25: [956, 958], PRSLWKLY: [998, 1003], PRSCWKLY: [1005, 1010], PRSUPSAT: [1057, 1058], PWSUPWGT: [1059, 1068], TEN: [1085, 1088] },
  2010: { PEMLR: [180, 181], OCC: [860, 863], PWCMPWGT: [846, 855], PESD2: [953, 954], PESD3: [955, 956], PESCOW1: [963, 964], PRSDOCC: [975, 976], PESD25: [1033, 1035], PRSLWKLY: [1078, 1083], PRSCWKLY: [1086, 1091], PRSUPSAT: [1139, 1140], PWSUPWGT: [1141, 1150], TEN: [1167, 1170] },
};
export const spans = { 2002: '1999-2001', 2004: '2001-2003', 2010: '2007-2009', 2020: '2017-2019', 2022: '2019-2021', 2024: '2021-2023', 2026: '2023-2025' };
// Kind of the lost job (PRSDOCC) and of the job held now (occupation code), in the codes of each year.
const lostKind = (y, v) => (y === 2002 ? (v === 5 ? 'computer' : v >= 21 && v <= 26 ? 'office' : 'other') : v === 3 ? 'computer' : v === 17 ? 'office' : 'other');
const nowKind = (y, c) => {
  if (y === 2002) { return c >= 64 && c <= 68 ? 'computer' : c >= 303 && c <= 389 ? 'office' : 'other'; }
  if (y <= 2010) { return c >= 1000 && c <= 1240 ? 'computer' : c >= 5000 && c <= 5930 ? 'office' : 'other'; }
  return c >= 1005 && c <= 1240 ? 'computer' : c >= 5000 && c <= 5940 ? 'office' : 'other';
};

async function rows(y) {
  const out = [];
  if (fixed[y]) {
    const p = fixed[y]; const files = { 2002: 'nber/CPSJan02.dat', 2004: 'nber/cpsjan04.dat', 2010: 'jan10pub.dat.gz' };
    const buf = readFileSync(`data/raw/cohorts/${files[y]}`); const text = (files[y].endsWith('.gz') ? gunzipSync(buf) : buf).toString('latin1');
    for (const line of text.split('\n')) {
      if (line.length < 1000) { continue; }
      const g = (k) => (p[k] ? +line.slice(p[k][0] - 1, p[k][1]).trim() : null);
      out.push({ mlr: g('PEMLR'), occ: g('OCC'), wc: g('PWCMPWGT'), sd2: g('PESD2'), sd3: g('PESD3'), cow: g('PESCOW1'), docc: g('PRSDOCC'), weeks: g('PESD25'), lost: g('PRSLWKLY'), now: g('PRSCWKLY'), sat: g('PRSUPSAT'), ws: g('PWSUPWGT'), ten: g('TEN') });
    }
  } else {
    const rl = readline.createInterface({ input: createReadStream(`data/raw/cohorts/jan${String(y).slice(2)}pub.csv`) }); let H;
    for await (const line of rl) {
      const c = line.split(','); if (!H) { H = new Map(c.map((k, i) => [k.toUpperCase(), i])); continue; }
      const g = (k) => +c[H.get(k)];
      out.push({ mlr: g('PEMLR'), occ: H.has('PTIO1OCD') ? g('PTIO1OCD') : g('PEIO1OCD'), wc: g('PWCMPWGT'), sd2: g('PESD2'), sd3: g('PESD3'), cow: g('PESCOW1'), docc: g('PRSDOCC'), weeks: g('PTSD25'), lost: g('PRSLWKLY'), now: g('PRSCWKLY'), sat: g('PRSUPSAT'), ws: g('PWSUPWGT'), ten: g('PTSD18TN') });
    }
  }
  return out;
}
const share = (rs, t, b = () => true) => { let a = 0; let s = 0; for (const r of rs) { if (b(r)) { s += r.ws; if (t(r)) { a += r.ws; } } } return s ? a / s : null; };
const median = (pairs) => { const s = pairs.sort((x, y) => x[0] - y[0]); const t = s.reduce((a, p) => a + p[1], 0); let acc = 0; for (const p of s) { acc += p[1]; if (acc >= t / 2) { return p[0]; } } return null; };
const res = {};
for (const y of Object.keys(spans).map(Number)) {
  const all = await rows(y);
  const disp = all.filter((r) => [1, 2, 3].includes(r.sd2) && [1, 2, 3].includes(r.sd3) && r.sat === 2 && r.ws > 0 && r.cow >= 1 && r.cow <= 5);
  res[y] = {};
  // Check against the BLS releases, which count all displaced and the long-tenured (3 years or more on the lost job).
  const lt = disp.filter((r) => r.ten >= 300); const emp = (r) => r.mlr === 1 || r.mlr === 2;
  res[y].check = { displaced_millions: disp.reduce((a, r) => a + r.ws, 0) / 1e10, long_tenured_millions: lt.reduce((a, r) => a + r.ws, 0) / 1e10, long_tenured_reemployed: share(lt, emp), long_tenured_unemployed: share(lt, (r) => r.mlr === 3 || r.mlr === 4), long_tenured_out_of_workforce: share(lt, (r) => r.mlr >= 5) };
  for (const k of ['computer', 'office', 'all']) {
    const d = disp.filter((r) => k === 'all' || lostKind(y, r.docc) === k);
    const workers = all.filter((r) => (r.mlr === 1 || r.mlr === 2) && r.wc > 0 && (k === 'all' || nowKind(y, r.occ) === k)).reduce((a, r) => a + r.wc, 0);
    const emp = (r) => r.mlr === 1 || r.mlr === 2;
    res[y][k] = {
      n: d.length,
      displaced_per_year_per_100_workers: (100 * d.reduce((a, r) => a + r.ws, 0)) / workers / 3,
      reemployed: share(d, emp), unemployed: share(d, (r) => r.mlr === 3 || r.mlr === 4), out_of_workforce: share(d, (r) => r.mlr >= 5),
      weeks_median: median(d.filter((r) => r.weeks >= 0).map((r) => [r.weeks, r.ws])),
      weeks_27_plus: share(d, (r) => r.weeks >= 27, (r) => r.weeks >= 0),
      pay_down_20pct_or_more: share(d, (r) => r.now / r.lost <= 0.8, (r) => emp(r) && r.lost > 0 && r.now > 0),
    };
  }
  console.error(y, res[y].all.n);
}
writeFileSync('data/build/cohorts_episodes.json', JSON.stringify({ spans, res }, null, 1));
