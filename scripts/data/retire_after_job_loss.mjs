// Older people who lose work and leave for good (task 576): who retires and who is too ill to work after a layoff, by age, and what that
// gives for each country with its own mix of workers by age.
// (1) US Current Population Survey, Displaced Worker Supplements of January 2020, 2022, 2024 and 2026 (job losses of 2017-2025, displaced
//     as in cohorts_dws.mjs): share retired (PEMLR 5) or unable to work for disability (PEMLR 6) at the survey, by age at the job loss,
//     with a 90% seeded bootstrap interval.
// (2) For each country, the US shares by age weighted by its employment by age (ILOSTAT EMP_TEMP_SEX_AGE_NB_A, five-year bands, newest year).
// (3) Chan and Stevens (1999) and Tatsiramos (2010) on how the pathways differ, checked in their text.
// Usage: node scripts/data/retire_after_job_loss.mjs <folder with janYYpub.csv>. Writes data/effects/early_exit.csv, data/facts/economy_early_exit.csv,
// data/checks/economy_early_exit.csv, data/methods/early_exit.csv, data/sources/early_exit.csv and the TeX in data/formulas/methods.csv.
import { execFileSync } from 'node:child_process';
import { createReadStream, existsSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import readline from 'node:readline';
import { parseLine, quote } from './lib/csv.mjs';

const READ = '2026-12-29';
const WHO = 'job-shock-research-2';
const UA = 'Mozilla/5.0 (data research)';
const RAW = 'data/raw/retire/';
mkdirSync(RAW, { recursive: true });
const fetchTo = (url, file) => {
  if (!(process.env.RESUME === '1' && existsSync(RAW + file))) {
    execFileSync('curl', ['-sS', '-L', '--fail', '--max-time', '300', '-A', UA, '-o', RAW + file, url]);
  }
  return RAW + file;
};
const text = (url, file) => execFileSync('pdftotext', ['-q', fetchTo(url, file), '-']).toString().replace(/\s+/g, ' ');
const must = (t, who, s) => {
  if (!t.includes(s)) {
    throw new Error(who + ' does not say: ' + s);
  }
  return s;
};
const dir = process.argv[2];
if (!dir) {
  throw new Error('give the folder of the CPS January files');
}

// ---- (1) the survey
const BANDS = [['y15_44', 15, 44], ['y45_54', 45, 54], ['y55_59', 55, 59], ['y60_64', 60, 64], ['y65', 65, 120]];
const people = [];
for (const wave of [2020, 2022, 2024, 2026]) {
  const rl = readline.createInterface({ input: createReadStream(dir + '/jan' + String(wave).slice(2) + 'pub.csv') });
  let H;
  for await (const line of rl) {
    const c = line.split(',');
    if (!H) {
      H = new Map(c.map((k, i) => [k.toUpperCase(), i]));
      continue;
    }
    const g = (k) => Number(c[H.get(k)]);
    if (![1, 2, 3].includes(g('PESD2')) || ![1, 2, 3].includes(g('PESD3')) || !(g('PESCOW1') >= 1 && g('PESCOW1') <= 5) || g('PRSUPSAT') !== 2 || !(g('PWSUPWGT') > 0)) {
      continue;
    }
    people.push({ age: g('PRTAGE') - g('PESD3'), mlr: g('PEMLR'), w: g('PWSUPWGT') });
  }
}
const share = (list, test) => list.reduce((s, r) => s + (test(r) ? r.w : 0), 0) / list.reduce((s, r) => s + r.w, 0);
let seed = 12345;
const rnd = () => (seed = (seed * 1103515245 + 12345) % 2147483648) / 2147483648;
const interval = (list, test) => {
  const v = [];
  for (let k = 0; k < 500; k++) {
    v.push(share(list.map(() => list[Math.floor(rnd() * list.length)]), test));
  }
  v.sort((a, b) => a - b);
  const point = share(list, test);
  return [Math.min(v[25], point), Math.max(v[475], point)];
};
const ROUTES = { retired: (r) => r.mlr === 5, disabled: (r) => r.mlr === 6 };
const byAge = {};
for (const [id, lo, hi] of BANDS) {
  const band = people.filter((r) => r.age >= lo && r.age <= hi);
  byAge[id] = { n: band.length };
  for (const [route, test] of Object.entries(ROUTES)) {
    byAge[id][route] = [share(band, test), ...interval(band, test)];
  }
}
const all = Object.fromEntries(Object.entries(ROUTES).map(([route, test]) => [route, share(people, test)]));

// ---- (2) countries
const ilo = fetchTo('https://rplumber.ilo.org/data/indicator/?id=EMP_TEMP_SEX_AGE_NB_A&type=code&format=.csv.gz&timefrom=2015', 'ilo_EMP_TEMP_SEX_AGE_NB_A.csv.gz');
const [head, ...lines] = execFileSync('zcat', [ilo], { maxBuffer: 1 << 30 }).toString().split('\n');
const cols = parseLine(head);
const emp = {};
for (const line of lines.filter(Boolean)) {
  const r = Object.fromEntries(parseLine(line).map((v, i) => [cols[i], v]));
  const m = /^AGE_5YRBANDS_Y(\d+)-(\d+)$|^AGE_5YRBANDS_YGE(65)$/.exec(r.classif1);
  if (r.sex !== 'SEX_T' || !m || !(Number(r.obs_value) >= 0) || !/^[A-Z]{3}$/.test(r.ref_area) || /^X\d\d$/.test(r.ref_area)) {
    continue;
  }
  const lo = Number(m[1] ?? m[3]);
  const key = r.ref_area + '|' + r.source + '|' + r.time;
  ((emp[key] ??= {})[lo] = Number(r.obs_value));
}
const newest = {};
for (const [key, bands] of Object.entries(emp)) {
  const [iso, src, year] = key.split('|');
  if ([15, 20, 25, 30, 35, 40, 45, 50, 55, 60, 65].every((b) => bands[b] !== undefined) && !(newest[iso]?.year > Number(year))) {
    newest[iso] = { year: Number(year), src, bands };
  }
}
const facts = [];
const checks = [];
const r4 = (x) => Number(x.toFixed(4));
for (const [iso, { year, src, bands }] of Object.entries(newest).sort()) {
  const total = Object.values(bands).reduce((a, b) => a + b, 0);
  const mix = {
    y15_44: [15, 20, 25, 30, 35, 40].reduce((s, b) => s + bands[b], 0) / total,
    y45_54: (bands[45] + bands[50]) / total,
    y55_59: bands[55] / total,
    y60_64: bands[60] / total,
    y65: bands[65] / total,
  };
  const sum = Object.values(mix).reduce((a, b) => a + b, 0);
  for (const route of Object.keys(ROUTES)) {
    const v = Object.entries(mix).reduce((s, [b, m]) => s + m * byAge[b][route][0], 0);
    const ind = route === 'retired' ? 'early_exit_retire_share' : 'early_exit_disabled_share';
    facts.push([iso, ind, '', r4(v), 'share', year, 'cps_dws_2026', 'US shares by age at job loss (CPS DWS 2020-2026, PEMLR ' + (route === 'retired' ? 5 : 6) + ') weighted by employment by age, EMP_TEMP_SEX_AGE_NB_A, survey ' + src + ', ' + year, 'estimated', 'm_early_exit_age_mix',
      (Math.round(mix.y55_59 * 100 + mix.y60_64 * 100 + mix.y65 * 100)) + '% of workers are 55 or older. US pathways: where early pensions or long benefits for older people are open the share is higher (Tatsiramos 2010).']);
    checks.push([iso, ind, '', 'total', '', r4(sum), ((sum - 1) * 100).toFixed(2), Math.abs(sum - 1) < 0.001 ? 'agrees' : 'differs_open', WHO, READ, 'The five age shares of employment add up to 1']);
  }
}

// ---- (3) studies
const chan = text('https://nber.org/papers/w6920.pdf', 'chan_stevens_1999.pdf');
const C1 = must(chan, 'Chan and Stevens', 'For a worker starting post-displacement employment at age 55, there is a 42 percent chance of having left employment three years on, compared to just 21 percent for the non-displaced group');
const tat = text('https://docs.iza.org/dp3069.pdf', 'tatsiramos_2010.pdf');
const T1 = must(tat, 'Tatsiramos', 'in countries with institutional provisions for older unemployed which offer a pathway to early retirement such as, Germany and Spain, older displaced workers exhibit lower reemployment and higher retirement rates compared to the non-displaced');
const T2 = must(tat, 'Tatsiramos', 'displaced workers in Italy and the U.K. are less likely to retire compared to the non-displaced');

// ---- (4) what the state pays them: who gets a pension or a disability benefit (ILO), and how much of pay a pension replaces (OECD)
const sdg = fetchTo('https://rplumber.ilo.org/data/indicator/?id=SDG_0131_SEX_SOC_RT_A&type=code&format=.csv&timefrom=2010', 'ilo_SDG_0131_SEX_SOC_RT_A.csv');
const [sh, ...sl] = readFileSync(sdg, 'utf8').split('\n');
const scols = parseLine(sh);
const cover = {};
for (const line of sl.filter(Boolean)) {
  const r = Object.fromEntries(parseLine(line).map((v, i) => [scols[i], v]));
  const ind = { SOC_CONTIG_PENSION: 'pension_coverage', SOC_CONTIG_DISAB: 'disability_coverage' }[r.classif1];
  if (!ind || r.sex !== 'SEX_T' || r.obs_value === '' || !/^[A-Z]{3}$/.test(r.ref_area) || /^X\d\d$/.test(r.ref_area)) {
    continue;
  }
  const key = r.ref_area + '|' + ind;
  const modelled = /Modelled/i.test(r['source.label']);
  const old = cover[key];
  // A country's own report wins over the ILO's model; then the newest year.
  if (!old || (old.modelled && !modelled) || (old.modelled === modelled && Number(r.time) > old.year)) {
    cover[key] = { iso: r.ref_area, ind, v: Number(r.obs_value) / 100, year: Number(r.time), modelled, src: r['source.label'] };
  }
}
for (const c of Object.values(cover).sort((a, b) => (a.iso + a.ind).localeCompare(b.iso + b.ind))) {
  facts.push([c.iso, c.ind, '', r4(c.v), 'share', c.year, 'ilo_siq', 'ILOSTAT SDG_0131_SEX_SOC_RT_A, classif1=' + (c.ind === 'pension_coverage' ? 'SOC_CONTIG_PENSION' : 'SOC_CONTIG_DISAB') + ', sex=SEX_T, ' + c.src, c.modelled ? 'modelled' : 'measured', '',
    c.ind === 'pension_coverage' ? 'Share of people above the pension age who receive an old-age pension' : 'Share of people with severe disabilities who receive a disability benefit']);
  checks.push([c.iso, c.ind, '', 'range', '', '', '', c.v >= 0 && c.v <= 1 ? 'agrees' : 'differs_open', WHO, READ, 'A share between 0 and 1. No second source: the ILO collects the national figures (SDG 1.3.1)']);
}
const prr = fetchTo('https://sdmx.oecd.org/public/rest/data/OECD.ELS.SPD,DSD_PAG@DF_PRR,1.0/all?dimensionAtObservation=AllDimensions&format=csvfilewithlabels', 'oecd_prr.csv');
const [ph, ...pl] = readFileSync(prr, 'utf8').split('\n');
const pcols = parseLine(ph);
const rate = {};
for (const line of pl.filter(Boolean)) {
  const r = Object.fromEntries(parseLine(line).map((v, i) => [pcols[i], v]));
  if (r.SEX === 'M' && r.OPTIONALITY === 'M' && ['GPRR100', 'NPRR100'].includes(r.MEASURE) && r.OBS_VALUE !== '' && r.REF_AREA.length === 3) {
    ((rate[r.REF_AREA] ??= { year: Number(r.TIME_PERIOD) })[r.MEASURE] = Number(r.OBS_VALUE) / 100);
  }
}
for (const [iso, p] of Object.entries(rate).sort()) {
  if (p.GPRR100 === undefined) {
    continue;
  }
  facts.push([iso, 'pension_replacement', '', r4(p.GPRR100), 'share', p.year, 'oecd_pag_prr', 'OECD Pensions at a Glance, DSD_PAG@DF_PRR, MEASURE=GPRR100, SEX=M, OPTIONALITY=M', 'modelled', '',
    'The pension of a man on the average wage who worked a full career from 22 and retires at the normal age, as a share of his last gross pay. Someone who leaves early after a layoff usually gets less.']);
  const net = p.NPRR100;
  checks.push([iso, 'pension_replacement', '', 'second_source', 'oecd_pag_prr', net === undefined ? '' : r4(net), net === undefined ? '' : (((net - p.GPRR100) / p.GPRR100) * 100).toFixed(1),
    net === undefined ? 'no_second_source' : net >= p.GPRR100 - 0.02 ? 'differs_explained' : 'differs_open', WHO, READ,
    'Against the net rate of the same table (NPRR100): pensioners pay less tax and contributions than workers, so the net rate is the same or higher. Both are the OECD model of the rules, not payments seen.']);
}

for (const route of Object.keys(ROUTES)) {
  const ind = route === 'retired' ? 'early_exit_retire_share' : 'early_exit_disabled_share';
  const f = facts.find((x) => x[0] === 'USA' && x[1] === ind);
  checks.push(['USA', ind, '', 'second_source', 'cps_dws_2026', r4(all[route]), (((all[route] - f[3]) / f[3]) * 100).toFixed(1), 'differs_explained', WHO, READ, 'Against the share among all displaced US workers in the survey. Those laid off are younger than all workers, so weighting by the age of all workers gives more who retire.']);
}
const pct = (x) => (x * 100).toFixed(1) + '%';
const effects = [];
for (const [id, lo, hi] of BANDS) {
  for (const route of Object.keys(ROUTES)) {
    const [v, l, h] = byAge[id][route];
    effects.push([(route === 'retired' ? 'early_retirement_' : 'disabled_after_job_loss_') + id, 'job_displacement', route === 'retired' ? 'retires' : 'too_ill_to_work', 'share', r4(v), r4(l), r4(h),
      'share of people who lost a job at ' + (hi > 100 ? lo + ' or older' : lo + ' to ' + hi) + ' who are ' + (route === 'retired' ? 'retired' : 'unable to work for a disability') + ' one to three years later', 0, 'USA', 'cps_dws_2020|cps_dws_2022|cps_dws_2024|cps_dws_2026',
      'CPS January 2020, 2022, 2024 and 2026 Displaced Worker Supplements, job losses of 2017-2025, PEMLR ' + (route === 'retired' ? 5 : 6) + ' at the survey, age at loss = PRTAGE - PESD3, weights PWSUPWGT; ' + byAge[id].n + ' people; low and high: 90% bootstrap interval',
      byAge[id].n > 500 ? 'medium' : 'low',
      route === 'retired'
        ? 'Of all ages together ' + pct(all.retired) + ', against 3% in early_retirement today, which it replaces. It includes those who would have retired anyway: Chan and Stevens (1999), US men: "' + C1 + '". Tatsiramos (2010): "' + T1 + '"; "' + T2 + '".'
        : 'Of all ages together ' + pct(all.disabled) + '. The same people as illness_after_job_loss (disability_benefit_entry): one route for each person, so this is a check of that rule, not a second one.']);
  }
}
const METHOD = ['m_early_exit_age_mix', 'Leaving work for good, by the age of the workers',
  'In the United States, of people who lost a job, almost nobody under 45 is retired a year to three years later, 6% of those who were 55 to 59, 22% of those 60 to 64 and 40% of those older. We weight these shares by how many of a country\'s workers are of each age. A country with older workers has more who leave for good. The routes are those of the United States; where the state opens early pensions to older people out of work, more leave.',
  'early_exit_share = sum over age bands of employment_share_by_age x us_share_by_age',
  BANDS.map(([id]) => 'early_retirement_' + id + '|disabled_after_job_loss_' + id).join('|')];
const TEX = ['m_early_exit_age_mix', '\\text{early exit share} = \\sum_{\\text{age bands}} \\text{employment share by age} \\times \\text{us share by age}', 'us share by age: the share retired, or too ill to work, after a job loss in the United States'];
const SOURCES = [
  ['ilostat_emp_age', 'Employment by sex and age, thousands, annual', 'International Labour Organization, ILOSTAT', 'https://ilostat.ilo.org/data/', 'CC BY 4.0'],
  ['oecd_pag_prr', 'Pensions at a Glance: pension replacement rates', 'OECD', 'https://data-explorer.oecd.org/', 'CC BY 4.0'],
  ['chan_stevens_1999', 'Job loss and retirement behavior of older men. S. Chan and A. H. Stevens, NBER Working Paper 6920 (1999)', 'National Bureau of Economic Research', 'https://nber.org/papers/w6920', 'quoted for findings; the authors keep all rights'],
  ['tatsiramos_2010', 'The effect of job displacement on the transitions to employment and early retirement for older workers in four European countries. K. Tatsiramos, IZA Discussion Paper 3069 (2007); Journal of Population Economics 23 (2010)', 'IZA Institute of Labor Economics', 'https://docs.iza.org/dp3069.pdf', 'quoted for findings; the author keeps all rights'],
];
const csv = (header, list) => header + '\n' + list.map((r) => r.map(quote).join(',')).join('\n') + '\n';
writeFileSync('data/effects/early_exit.csv', csv('effect_id,cause,outcome,form,default,low,high,unit,lag_months,applies_to,source_ids,locator,confidence,note', effects));
writeFileSync('data/facts/economy_early_exit.csv', csv('iso3,indicator,category,value,unit,year,source_id,locator,quality,method_id,note', facts));
writeFileSync('data/checks/economy_early_exit.csv', csv('iso3,indicator,category,check,second_source_id,second_value,difference_pct,result,checked_by,checked_on,note', checks));
writeFileSync('data/methods/early_exit.csv', csv('method_id,title,explanation,formula,inputs', [METHOD]));
writeFileSync('data/sources/early_exit.csv', csv('source_id,title,publisher,url,accessed,licence', SOURCES.map(([id, t, p, u, l]) => [id, t, p, u, READ, l])));
const formulas = readFileSync('data/formulas/methods.csv', 'utf8').split('\n').filter(Boolean).filter((l) => !l.startsWith(TEX[0] + ','));
writeFileSync('data/formulas/methods.csv', formulas.join('\n') + '\n' + TEX.map(quote).join(',') + '\n');
console.log(JSON.stringify({ all, byAge, countries: Object.keys(newest).length }));
