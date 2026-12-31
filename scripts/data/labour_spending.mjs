/**
 * Evidence for three rules of the model, from Eurostat and from the papers we opened:
 * how much more people in work save when unemployment rises, how many jobs go per 1% less output
 * after one year and after five, and how much of a change in company profits reaches households.
 * Reads Eurostat's sector accounts and output and jobs by kind of business, and the committed episodes.
 * Writes data/effects/labour_spending.csv and prints the tables of docs/research/spending.md.
 * Run: node scripts/data/labour_spending.mjs  (RESUME=1 reuses data/raw/spending/)
 */
import { mkdir } from 'node:fs/promises';
import { fetchOpen } from './lib/download.mjs';
import { existsSync, readFile, readdir, save, writeFile } from './lib/tables.mjs';

const RAW = 'data/raw/spending';
const UA = 'Mozilla/5.0 (compatible; open-data-research/1.0)';
const ES = 'https://ec.europa.eu/eurostat/api/dissemination/statistics/1.0/data/';
const PAY_GEO = ['DE', 'ES', 'EL', 'FR', 'IT', 'NL', 'AT', 'BE', 'FI', 'PT', 'SE', 'DK'];
const JOB_GEO = ['DE', 'ES', 'EL', 'IT', 'PT', 'FR'];
// Kinds of business that sell to customers; public services, farming, finance and housing are left out
const MARKET = ['B-E', 'F', 'G-I', 'J', 'M_N', 'R-U'];

async function eurostat(name, dataset, query) {
  const file = RAW + '/' + name + '.json';
  if (process.env.RESUME && existsSync(file)) {return JSON.parse(await readFile(file, 'utf8'));}
  const res = await fetchOpen(ES + dataset + '?format=JSON&lang=EN&' + query, { headers: { 'User-Agent': UA } });
  if (!res.ok) {throw new Error(dataset + ': ' + res.status);}
  const text = await res.text();
  await writeFile(file, text);
  return JSON.parse(text);
}

/** Eurostat's JSON-stat as rows of dimension codes and a value. */
function rows(json) {
  const out = [];
  for (const [key, value] of Object.entries(json.value ?? {})) {
    let n = Number(key);
    const row = { value };
    for (let i = json.id.length - 1; i >= 0; i--) {
      const dim = json.id[i];
      const at = n % json.size[i];
      n = Math.floor(n / json.size[i]);
      const index = json.dimension[dim].category.index;
      row[dim] = Object.keys(index).find((c) => index[c] === at);
    }
    out.push(row);
  }
  return out;
}

/** By series key and year. */
function series(list, key) {
  const out = {};
  for (const r of list) {(out[key(r)] ??= {})[Number(r.time)] = r.value;}
  return out;
}

/** Slope of y on x, with an intercept. */
function slope(points) {
  const n = points.length;
  const mx = points.reduce((s, p) => s + p.x, 0) / n;
  const my = points.reduce((s, p) => s + p.y, 0) / n;
  const sxy = points.reduce((s, p) => s + (p.x - mx) * (p.y - my), 0);
  const sxx = points.reduce((s, p) => s + (p.x - mx) ** 2, 0);
  const xs = points.map((p) => p.x);
  return { b: Math.round((sxy / sxx) * 100) / 100, n, lo: Math.min(...xs), hi: Math.max(...xs) };
}

await mkdir(RAW, { recursive: true });
const geo = (list) => list.map((g) => 'geo=' + g).join('&');
const years = 'sinceTimePeriod=2004&untilTimePeriod=2024';
const paid = rows(await eurostat('dividends_paid', 'nasa_10_nf_tr', 'unit=CP_MEUR&sector=S11&direct=PAID&na_item=D42&' + geo(PAY_GEO) + '&' + years));
const surplus = rows(await eurostat('surplus', 'nasa_10_nf_tr', 'unit=CP_MEUR&sector=S11&direct=PAID&na_item=B2A3G&' + geo(PAY_GEO) + '&' + years));
const homes = rows(await eurostat('dividends_households', 'nasa_10_nf_tr', 'unit=CP_MEUR&sector=S14_S15&direct=RECV&na_item=D42&' + geo(PAY_GEO) + '&' + years));
const output = rows(await eurostat('output', 'nama_10_a10', 'unit=CLV10_MEUR&na_item=B1G&' + geo(JOB_GEO) + '&sinceTimePeriod=2006&untilTimePeriod=2016'));
const jobs = rows(await eurostat('jobs', 'nama_10_a10_e', 'unit=THS_PER&na_item=EMP_DC&' + geo(JOB_GEO) + '&sinceTimePeriod=2006&untilTimePeriod=2016'));

// Profits to households: the change in dividends over the change in the companies' gross operating surplus a year before
const S = series(surplus, (r) => r.geo);
const P = series(paid, (r) => r.geo);
const H = series(homes, (r) => r.geo);
function payout(D, ahead) {
  const points = [];
  for (const g of PAY_GEO)
    {for (const y of Object.keys(S[g] ?? {}).map(Number)) {
      const s0 = S[g][y - 1];
      const s1 = S[g][y];
      const d0 = D[g]?.[y - 1];
      const d1 = D[g]?.[y - 1 + ahead];
      if (s0 && s1 && d0 && d1) {points.push({ x: (s1 - s0) / s0, y: (d1 - d0) / s0 });}
    }}
  return slope(points);
}
const toHomes1 = payout(H, 1);
const toHomes2 = payout(H, 2);
const toAll2 = payout(P, 2);

// Jobs per output: log change of jobs on log change of real value added, by country and kind of business
const key = (r) => r.geo + '|' + r.nace_r2;
const V = series(output, key);
const E = series(jobs, key);
function perOutput(years, kinds, fallsOnly = false) {
  const points = [];
  for (const k of Object.keys(V)) {
    if (!kinds.includes(k.split('|')[1])) {continue;}
    for (let y = 2006 + years; y <= 2016; y++) {
      const v0 = V[k][y - years];
      const v1 = V[k][y];
      const e0 = E[k]?.[y - years];
      const e1 = E[k]?.[y];
      if (!(v0 && v1 && e0 && e1)) {continue;}
      const x = Math.log(v1 / v0);
      if (!fallsOnly || x < -0.02) {points.push({ x, y: Math.log(e1 / e0) });}
    }
  }
  return slope(points);
}
const jobs1 = perOutput(1, MARKET);
const jobs5 = perOutput(5, MARKET);
const jobs1Falls = perOutput(1, MARKET, true);
const jobs5Falls = perOutput(5, MARKET, true);
console.log('Profits to households: same year ' + toHomes1.b + ', two years ' + toHomes2.b + '; to all owners, two years ' + toAll2.b + ' (' + toHomes2.n + ' country years)');
console.log('Jobs per output, market kinds: 1 year ' + jobs1.b + ' (falls ' + jobs1Falls.b + '), 5 years ' + jobs5.b + ' (falls ' + jobs5Falls.b + '), ' + jobs1.n + '/' + jobs5.n + ' points');
console.log('| Kind | 1 year | 5 years |');
for (const kind of [...MARKET, 'O-Q', 'TOTAL']) {console.log('| ' + kind + ' | ' + perOutput(1, [kind]).b + ' | ' + perOutput(5, [kind]).b + ' |');}
console.log('| Country | output 2009 | jobs 2009 | output 2013 | jobs 2013 |');
for (const g of JOB_GEO) {
  const k = g + '|TOTAL';
  const pct = (m, y) => (Math.round((m[k][y] / m[k][2008] - 1) * 1000) / 10).toFixed(1);
  console.log('| ' + g + ' | ' + pct(V, 2009) + ' | ' + pct(E, 2009) + ' | ' + pct(V, 2013) + ' | ' + pct(E, 2013) + ' |');
}

// The eight real episodes: jobs and GDP from the first year of each file to the worst year of GDP
const files = (await readdir('data/episodes')).filter((f) => f.endsWith('.csv'));
const ep = {};
for (const f of files)
  {for (const line of (await readFile('data/episodes/' + f, 'utf8')).trim().split('\n').slice(1)) {
    const [iso3, indicator, category, value, , year] = line.split(',');
    if (!category && (indicator === 'gdp' || indicator === 'employment')) {((ep[iso3] ??= {})[indicator] ??= {})[Number(year)] = Number(value);}
  }}
console.log('| Episode | GDP to its low | jobs by then | jobs per 1% GDP |');
for (const [iso3, o] of Object.entries(ep)) {
  if (!o.gdp || !o.employment) {continue;}
  const ys = Object.keys(o.gdp).map(Number).sort((a, b) => a - b);
  const low = ys.reduce((a, y) => (o.gdp[y] < o.gdp[a] ? y : a), ys[0]);
  const top = ys.filter((y) => y < low).reduce((a, y) => (o.gdp[y] > o.gdp[a] ? y : a), ys[0]);
  const g = o.gdp[low] / o.gdp[top] - 1;
  const j = o.employment[low] / o.employment[top] - 1;
  const r = (v) => (Math.round(v * 1000) / 10).toFixed(1);
  console.log('| ' + iso3 + ' ' + top + '-' + low + ' | ' + r(g) + ' | ' + r(j) + ' | ' + (g < 0 ? (Math.round((j / g) * 100) / 100).toFixed(2) : 'no fall') + ' |');
}

// Did people save more where unemployment rose by 10 points and more, and for how long?
const SAVE_GEO = ['EL', 'ES', 'IE', 'PT', 'LV', 'LT'];
const saving = series(rows(await eurostat('saving', 'nasa_10_ki', 'na_item=SRG_S14_S15&unit=PC&' + geo(SAVE_GEO) + '&' + years)), (r) => r.geo);
const income = series(rows(await eurostat('income', 'nasa_10_ki', 'na_item=B7G_R_HAB_GR&unit=PC&' + geo(SAVE_GEO) + '&' + years)), (r) => r.geo);
const jobless = series(rows(await eurostat('unemployment', 'lfsa_urgan', 'age=Y15-74&sex=T&citizen=TOTAL&unit=PC&' + geo(SAVE_GEO) + '&' + years)), (r) => r.geo);
console.log('| Country | unemployment 2007 | saving 2007 | most saving, year | unemployment then | rise per point | back below 2007 | highest unemployment | saving then |');
const rises = [];
const unemploymentRises = [];
const unemploymentLevels = [];
for (const g of SAVE_GEO) {
  const ys = Object.keys(saving[g]).map(Number).filter((y) => y >= 2008 && y <= 2016);
  const top = ys.reduce((a, y) => (saving[g][y] > saving[g][a] ? y : a), ys[0]);
  const worst = ys.reduce((a, y) => (jobless[g][y] > jobless[g][a] ? y : a), ys[0]);
  const back = ys.find((y) => y > top && saving[g][y] <= saving[g][2007]);
  const rise = saving[g][top] - saving[g][2007];
  const du = jobless[g][top] - jobless[g][2007];
  rises.push(rise);
  unemploymentRises.push(jobless[g][worst] - jobless[g][2007]);
  unemploymentLevels.push(jobless[g][2007], jobless[g][worst]);
  const f = (v) => (Math.round(v * 10) / 10).toFixed(1);
  console.log('| ' + g + ' | ' + f(jobless[g][2007]) + ' | ' + f(saving[g][2007]) + ' | +' + f(rise) + ', ' + top + ' | ' + f(jobless[g][top]) + ' | ' + (du > 2 ? f(rise / du) : 'before the rise') + ' | ' + (back ?? 'not by 2016') + ' | ' + f(jobless[g][worst]) + ', ' + worst + ' | ' + f(saving[g][worst]) + ' (income ' + f(income[g][worst]) + '%) |');
}
const usual = rises.filter((r) => r <= 8).sort((a, b) => a - b);
const ceiling = Math.round((usual[1] + usual[2]) / 2);
const [ceilingLow, ceilingHigh] = [Math.round(usual[0]), Math.round(usual.at(-1))];
console.log('Rise of saving outside the Baltic credit stop: middle ' + ceiling + ', from ' + ceilingLow + ' to ' + ceilingHigh + ' points');

// By kind of business, five years: the pooled slope with each country's own slope beside it
console.log('| Kind | 5 years | each country |');
const ownSlopes = {};
for (const kind of MARKET) {
  const per = JOB_GEO.map((g) => {
    const points = [];
    for (let y = 2011; y <= 2016; y++) {
      const k = g + '|' + kind;
      if (V[k]?.[y - 5] && E[k]?.[y - 5]) {points.push({ x: Math.log(V[k][y] / V[k][y - 5]), y: Math.log(E[k][y] / E[k][y - 5]) });}
    }
    return slope(points).b;
  });
  ownSlopes[kind] = per;
  console.log('| ' + kind + ' | ' + perOutput(5, [kind]).b + ' | ' + JOB_GEO.map((g, i) => g + ' ' + per[i]).join(', ') + ' |');
}
const span = (kind) => [Math.min(...ownSlopes[kind]), Math.max(...ownSlopes[kind])];

const q = (s) => '"' + String(s).replaceAll('"', '""') + '"';
const r3 = (v) => Math.round(v * 1000) / 1000;
// Saving against the level and the rise of unemployment, within each country: all countries of nasa_10_ki, 1996-2024
// without 2020-2021, real income growth held apart; two-way means removed by turns, errors clustered by country
const allYears = 'sinceTimePeriod=1986&untilTimePeriod=2024';
const savingAll = series(rows(await eurostat('saving_panel', 'nasa_10_ki', 'na_item=SRG_S14_S15&sector=S14_S15&unit=PC&' + allYears)), (r) => r.geo);
const incomeAll = series(rows(await eurostat('income_panel', 'nasa_10_ki', 'na_item=B7G_R_HAB_GR&sector=S14_S15&unit=PC&' + allYears)), (r) => r.geo);
const joblessAll = series(rows(await eurostat('unemployment_panel', 'une_rt_a', 'age=Y15-74&sex=T&unit=PC_ACT&' + allYears)), (r) => r.geo);
const panel = [];
for (const g of Object.keys(savingAll).filter((x) => !/^(EU|EA)/.test(x))) {
  for (let y = 1996; y <= 2024; y++) {
    const u = Array.from({ length: 9 }, (_, k) => joblessAll[g]?.[y - k]);
    const s = savingAll[g][y];
    const gr = incomeAll[g]?.[y];
    if (y !== 2020 && y !== 2021 && Number.isFinite(s) && Number.isFinite(gr) && Number.isFinite(u[0]) && Number.isFinite(u[1])) {
      panel.push({ g, y, s, gr, u });
    }
  }
}
function invert(a) {
  const n = a.length;
  const m = a.map((r, i) => [...r, ...Array.from({ length: n }, (_, j) => (i === j ? 1 : 0))]);
  for (let i = 0; i < n; i++) {
    let p = i;
    for (let k = i + 1; k < n; k++) {
      if (Math.abs(m[k][i]) > Math.abs(m[p][i])) {
        p = k;
      }
    }
    [m[i], m[p]] = [m[p], m[i]];
    const d = m[i][i];
    for (let j = 0; j < 2 * n; j++) {
      m[i][j] /= d;
    }
    for (let k = 0; k < n; k++) {
      if (k !== i) {
        const f = m[k][i];
        for (let j = 0; j < 2 * n; j++) {
          m[k][j] -= f * m[i][j];
        }
      }
    }
  }
  return m.map((r) => r.slice(n));
}
/** Saving rate on the given variables, with the mean of each country (and of each year) taken out. */
function within(list, xs, yearToo) {
  let d = list.map((r) => ({ g: r.g, y: r.y, yv: r.s, xv: xs(r) }));
  for (let it = 0; it < (yearToo ? 30 : 1); it++) {
    for (const key of yearToo ? ['g', 'y'] : ['g']) {
      const mean = {};
      for (const r of d) {
        const m = (mean[r[key]] ??= { n: 0, y: 0, x: r.xv.map(() => 0) });
        m.n++;
        m.y += r.yv;
        r.xv.forEach((v, i) => (m.x[i] += v));
      }
      d = d.map((r) => ({ ...r, yv: r.yv - mean[r[key]].y / mean[r[key]].n, xv: r.xv.map((v, i) => v - mean[r[key]].x[i] / mean[r[key]].n) }));
    }
  }
  const p = d[0].xv.length;
  const xx = Array.from({ length: p }, () => Array(p).fill(0));
  const xy = Array(p).fill(0);
  for (const r of d) {
    for (let i = 0; i < p; i++) {
      xy[i] += r.xv[i] * r.yv;
      for (let j = 0; j < p; j++) {
        xx[i][j] += r.xv[i] * r.xv[j];
      }
    }
  }
  const inv = invert(xx);
  const b = inv.map((r) => r.reduce((s, v, j) => s + v * xy[j], 0));
  const score = {};
  for (const r of d) {
    const e = r.yv - r.xv.reduce((s, v, i) => s + v * b[i], 0);
    const sc = (score[r.g] ??= Array(p).fill(0));
    r.xv.forEach((v, i) => (sc[i] += v * e));
  }
  const meat = Array.from({ length: p }, () => Array(p).fill(0));
  for (const sc of Object.values(score)) {
    for (let i = 0; i < p; i++) {
      for (let j = 0; j < p; j++) {
        meat[i][j] += sc[i] * sc[j];
      }
    }
  }
  const groups = Object.keys(score).length;
  const c = (groups / (groups - 1)) * ((d.length - 1) / (d.length - p));
  const se = b.map((_, i) => Math.sqrt(c * inv[i].reduce((s, v, k) => s + v * meat[k].reduce((t, w, l) => t + w * inv[l][i], 0), 0)));
  return { b: b.map(r3), se: se.map(r3), n: d.length, groups };
}
const levelAndRise = (r) => [r.u[0], r.u[0] - r.u[1], r.gr];
const windows = (r) => [r.u[0] - r.u[1], r.u[1] - r.u[3], r.u[3] - r.u[5], r.u[5] - r.u[8], r.gr];
const longPanel = panel.filter((r) => r.u.every(Number.isFinite));
const fit = {
  both: within(panel, levelAndRise, false),
  bothYears: within(panel, levelAndRise, true),
  windows: within(longPanel, windows, false),
  windowsYears: within(longPanel, windows, true),
};
console.log('saving on unemployment', JSON.stringify(fit));
const riseNow = { d: fit.bothYears.b[1], lo: Math.min(fit.bothYears.b[1], fit.windowsYears.b[0]), hi: Math.max(fit.both.b[1], fit.windows.b[0]) };
const riseLater = { d: r3((fit.windowsYears.b[1] + fit.windowsYears.b[2]) / 2), lo: 0, hi: Math.max(fit.windows.b[1], fit.windowsYears.b[1], fit.windows.b[2], fit.windowsYears.b[2]) };
const saw = (o, i) => o.b[i] + ' (s.e. ' + o.se[i] + ')';

const HEAD = 'effect_id,cause,outcome,form,default,low,high,unit,lag_months,applies_to,source_ids,locator,confidence,note';
const EFFECTS = [
  ['precautionary_saving', 'unemployment_rate', 'household_consumption', 'points', 0.2, 0.03, 0.35, 'points more of their income that people still in work save per 1 point higher unemployment', 0, 'USA', 'carroll_slacalek_sommer_2019|carroll_dynan_krane_2003|basten_fagereng_telle_2016', 'Carroll, Slacalek & Sommer (NBER w26131, authors\' copy of 1 May 2019), Table 3, PDF p. 32: coefficient of expected unemployment 0.202 (s.e. 0.064) in the baseline with wealth and credit; 0.551 alone, 0.347 with a time trend, 0.028 with government saving, 0.181 with inequality. PDF p. 18: "roughly 0.2–0.6 percentage points". Carroll, Dynan & Krane abstract: precautionary wealth for moderate and higher incomes, none for low permanent income', 'medium', 'US saving rate of all households against the unemployment people expect. The default is the baseline of Table 3, with wealth and credit held apart, because the model has falling home and share prices and tighter credit as causes of their own: the 0.55 of unemployment alone would count them twice. Low is the model with government saving beside it, high the one with a time trend. To count nothing twice, apply it only to those still in work: what job losers cut is in the consumption_drop effects, and lost home values in housing_wealth_effect. For everyone in work: in the EU consumer survey all four income quarters put off large purchases equally as worry rises (large_purchases_per_worry); Carroll, Dynan & Krane find precautionary wealth only for middle and higher incomes, so with low pay it shows as fewer large purchases rather than more savings. Tested over US swings of a few points; for larger rises see precautionary_saving_ceiling. It moves with unemployment, not with time: where income kept falling (Greece, Latvia) saving fell below its start, but that is the cut of those who lost income, which the model already makes.'],
  ['jobs_per_output_first_year', 'sales', 'jobs', 'elasticity', jobs1.b, 0.1, 0.54, '% fewer jobs per 1% less output, within the first year', 0, 'WLD', 'eurostat_nama_10_a10|eurostat_nama_10_a10_e|ball_leigh_loungani_2017|mian_sufi_2014', 'Our calculation (scripts/data/labour_spending.mjs): ' + jobs1.n + ' yearly changes of six kinds of business in Germany, Spain, Greece, Italy, Portugal and France, 2007-2016, log jobs on log real value added. Ball, Leigh & Loungani PDF p. 13: employment on output 0.54 in the US; Mian & Sufi PDF p. 32: jobs in local shops and services on local spending 0.39 (2007-09)', 'medium', 'Low is Germany in 2009 with short-time work, when output fell 6% and jobs not at all. High is the US whole economy. Output, not sales: what firms buy from each other is not in it.'],
  ['jobs_per_output_years', 'sales', 'jobs', 'elasticity', jobs5.b, 0.25, 1, '% fewer jobs per 1% less output, after five years', 60, 'WLD', 'eurostat_nama_10_a10|eurostat_nama_10_a10_e|ball_leigh_loungani_2017', 'Our calculation (scripts/data/labour_spending.mjs): ' + jobs5.n + ' five-year changes of the same six kinds of business and countries', 'medium', 'Rises from the first year: firms keep staff at first and cut later. Low is shops, hotels and transport over five years; high is building in Spain and Portugal and the whole of Spain 2008-13, where jobs fell faster than output. Germany (short-time work) and Brazil and Thailand (people take any work) lie well below.'],
  ['profit_payout_households', 'profits', 'household_income', 'share', toHomes2.b, toHomes1.b, toAll2.b, "share of a change in companies' gross operating surplus that reaches households as dividends within two years", 0, 'WLD', 'eurostat_nasa_10_nf_tr', 'Our calculation (scripts/data/labour_spending.mjs): ' + toHomes2.n + ' country years of 12 EU countries, 2005-2024: change in dividends received by households over the change in the gross operating surplus of non-financial companies', 'medium', 'Low is the same year. High is all dividends the companies pay, also to pension funds, the state and owners abroad, within two years: ' + toAll2.b + '. The rest is kept, covers wear of machines, or is paid as interest and tax. For Europe; in countries with more family firms more may reach households.'],
  ['mpc_dividends', 'dividends', 'consumption', 'share', 0.35, 0.16, 0.35, 'share of a change in dividends that households spend', 0, 'WLD', 'di_maggio_kermani_majlesi_2020|baker_nagel_wurgler_2007', 'Di Maggio, Kermani & Majlesi (IZA DP 11357), PDF p. 7: "the MPC out of dividends, for all of our wealth groups, is around 35%"; Baker, Nagel & Wurgler (BPEA 2007) PDF p. 15, note 19: about 16 cents of every dollar of dividends before tax, more of the after-tax dividend', 'medium', 'Sweden for the first, the US for the second. Spending from capital gains is much smaller: about 3% for the richest 30% (Di Maggio and others, abstract).'],
  ['precautionary_saving_ceiling', 'unemployment_rate', 'household_consumption', 'points', ceiling, ceilingLow, ceilingHigh, 'most points of their income that people in work save more, however high unemployment rises', 0, 'WLD', 'eurostat_nasa_10_ki|eurostat_lfsa_urgan', 'Our calculation (scripts/data/labour_spending.mjs): highest household saving rate 2008-2016 against 2007 in Greece, Spain, Ireland, Portugal, Latvia and Lithuania, where unemployment rose by 8 to 19 points', 'low', 'Ours. Saving rose by ' + rises.map((r) => Math.round(r * 10) / 10).join(', ') + ' points (same order), mostly in 2009, at 1 to 10 points more unemployment; it did not rise further as unemployment kept rising. The default is the middle of the four rises outside Latvia and Lithuania, whose 12-13 points are the end of a credit boom; low is Greece and high Ireland. With precautionary_saving at 0.2, it is reached at about ' + Math.round(ceiling / 0.2) + ' points more unemployment. These rises hold lost wealth and credit as well, so they are an upper end for fear of unemployment alone. Spain and Ireland stayed above 2007 until 2016.'],
  ['precautionary_saving_rise', 'unemployment_rise', 'household_consumption', 'points', riseNow.d, riseNow.lo, riseNow.hi, 'points more of their income that households save per 1 point rise of unemployment over the last 12 months', 0, 'WLD', 'eurostat_nasa_10_ki|eurostat_une_rt', 'Our calculation (scripts/data/labour_spending.mjs): household saving rate (nasa_10_ki) on unemployment (une_rt_a), ' + fit.bothYears.n + ' country years of ' + fit.bothYears.groups + ' European countries, 1996-2024 without 2020-2021, real income growth held apart. With the means of each country and each year taken out: rise ' + saw(fit.bothYears, 1) + ', level ' + saw(fit.bothYears, 0) + '. With the means of each country only: rise ' + saw(fit.both, 1) + ', level ' + saw(fit.both, 0) + '. In windows (' + fit.windowsYears.n + ' country years with 8 years of unemployment before): rise in the last year ' + saw(fit.windowsYears, 0) + ' with year means out, ' + saw(fit.windows, 0) + ' without', 'medium', 'Saving follows the rise of unemployment, not its level: the level against the country\'s usual adds nothing once the rise is in. The default takes out what all countries had in common in each year, such as the credit crunch of 2009, because the model has credit and wealth as causes of their own; without that it is ' + fit.both.b[1] + '. All households, not only those in work. What is left of it after the first year is precautionary_saving_rise_later; by then the extra saving is mostly gone. Up to precautionary_saving_ceiling.'],
  ['precautionary_saving_rise_later', 'unemployment_rise', 'household_consumption', 'points', riseLater.d, riseLater.lo, riseLater.hi, 'points more of their income that households save per 1 point rise of unemployment 1 to 5 years before', 12, 'WLD', 'eurostat_nasa_10_ki|eurostat_une_rt', 'Our calculation (scripts/data/labour_spending.mjs): the window model above, ' + fit.windowsYears.n + ' country years. With year means out: rise 1-3 years before ' + saw(fit.windowsYears, 1) + ', 3-5 years ' + saw(fit.windowsYears, 2) + ', 5-8 years ' + saw(fit.windowsYears, 3) + '. Without: ' + saw(fit.windows, 1) + ', ' + saw(fit.windows, 2) + ', ' + saw(fit.windows, 3), 'low', 'Low is none: no window after the first year is clearly above zero. How fast it fades: after the first year about a fifth of the extra saving or less is left, and after five years nothing (5-8 years: ' + fit.windowsYears.b[3] + '). A slow rise of unemployment therefore adds little saving, a sudden one much.'],
  ['jobs_per_output_years_industry', 'sales', 'jobs', 'elasticity', perOutput(5, ['B-E']).b, span('B-E')[0], span('B-E')[1], '% fewer jobs in industry per 1% less output, after five years', 60, 'WLD', 'eurostat_nama_10_a10|eurostat_nama_10_a10_e', 'Our calculation (scripts/data/labour_spending.mjs): 36 five-year changes, industry (B-E), six countries', 'low', 'Low and high are the slopes of single countries (Germany least, Spain most). Countries differ more than kinds of business.'],
  ['jobs_per_output_years_building', 'sales', 'jobs', 'elasticity', perOutput(5, ['F']).b, span('F')[0], span('F')[1], '% fewer jobs in building per 1% less output, after five years', 60, 'WLD', 'eurostat_nama_10_a10|eurostat_nama_10_a10_e', 'Our calculation (scripts/data/labour_spending.mjs): 36 five-year changes, building (F), six countries', 'low', 'Low and high are the slopes of single countries. Countries differ more than kinds of business.'],
];
const lines = EFFECTS.map((e) => e.map((v, i) => ([7, 11, 13].includes(i) ? q(v) : v)).join(','));
await writeFile('data/effects/labour_spending.csv', HEAD + '\n' + lines.join('\n') + '\n');
console.log(EFFECTS.length + ' effects written');

// From which values to which values the data behind each effect went, so the app can say when a run goes beyond them
const plain = (s) => ({ lo: r3(Math.exp(s.lo) - 1), hi: r3(Math.exp(s.hi) - 1) });
const industry5 = plain(perOutput(5, ['B-E']));
const building5 = plain(perOutput(5, ['F']));
const SPANS = [
  ['jobs_per_output_first_year', 'output_change', plain(jobs1).lo, plain(jobs1).hi, 'share', 'eurostat_nama_10_a10|eurostat_nama_10_a10_e', 'Our calculation (scripts/data/labour_spending.mjs): the ' + jobs1.n + ' yearly changes of real value added behind the slope', 'Change of output over one year in one kind of business of one country, ' + JOB_GEO.join(', ') + ', 2007-2016.'],
  ['jobs_per_output_years', 'output_change', plain(jobs5).lo, plain(jobs5).hi, 'share', 'eurostat_nama_10_a10|eurostat_nama_10_a10_e', 'Our calculation (scripts/data/labour_spending.mjs): the ' + jobs5.n + ' five-year changes of real value added behind the slope', 'Change of output over five years in one kind of business of one country, ' + JOB_GEO.join(', ') + ', 2011-2016 against five years before.'],
  ['jobs_per_output_years_industry', 'output_change', industry5.lo, industry5.hi, 'share', 'eurostat_nama_10_a10|eurostat_nama_10_a10_e', 'Our calculation (scripts/data/labour_spending.mjs): five-year changes of real value added in industry (NACE B-E)', 'Change of output over five years.'],
  ['jobs_per_output_years_building', 'output_change', building5.lo, building5.hi, 'share', 'eurostat_nama_10_a10|eurostat_nama_10_a10_e', 'Our calculation (scripts/data/labour_spending.mjs): five-year changes of real value added in building (NACE F)', 'Change of output over five years.'],
  ['profit_payout_households', 'profit_change', r3(toHomes2.lo), r3(toHomes2.hi), 'share', 'eurostat_nasa_10_nf_tr', 'Our calculation (scripts/data/labour_spending.mjs): the ' + toHomes2.n + " yearly changes of companies' gross operating surplus behind the slope", 'Change over one year, as a share of the year before, ' + PAY_GEO.join(', ') + ', 2005-2024.'],
  ['precautionary_saving_ceiling', 'unemployment_rise', r3(Math.min(...unemploymentRises) / 100), r3(Math.max(...unemploymentRises) / 100), 'share', 'eurostat_lfsa_urgan', 'Our calculation (scripts/data/labour_spending.mjs): highest unemployment 2008-2016 less 2007, ' + SAVE_GEO.join(', '), 'Rise of the unemployment rate in percentage points, as a share (0.1 is 10 points).'],
  ['precautionary_saving_ceiling', 'unemployment_rate', r3(Math.min(...unemploymentLevels) / 100), r3(Math.max(...unemploymentLevels) / 100), 'share', 'eurostat_lfsa_urgan', 'Our calculation (scripts/data/labour_spending.mjs): unemployment in 2007 and in the worst year to 2016, ' + SAVE_GEO.join(', '), 'Unemployment rate of people aged 15 to 74.'],
];
await mkdir('data/spans', { recursive: true });
await writeFile('data/spans/labour_spending.csv', 'effect_id,input,low,high,unit,source_ids,locator,note\n' + SPANS.map((s) => s.map((v, i) => ([6, 7].includes(i) ? q(v) : v)).join(',')).join('\n') + '\n');
console.log(SPANS.map((s) => s[0] + ' ' + s[1] + ' ' + s[2] + ' to ' + s[3]).join('\n'));
await save();
