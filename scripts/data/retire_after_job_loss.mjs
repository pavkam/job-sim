// Older people who lose work and leave for good: who retires and who is too ill to work after a layoff, by age, and what that
// gives for each country with its own mix of workers by age.
// (1) US Current Population Survey, Displaced Worker Supplements of January 2020, 2022, 2024 and 2026 (job losses of 2017-2025, displaced
//     as in cohorts_dws.mjs): share retired (PEMLR 5) or unable to work for disability (PEMLR 6) at the survey, by age at the job loss,
//     with a 90% seeded bootstrap interval.
// (2) For each country, the US shares by age weighted by its employment by age (ILOSTAT EMP_TEMP_SEX_AGE_NB_A, five-year bands, newest year).
// (3) Chan and Stevens (1999) and Tatsiramos (2010) on how the pathways differ, checked in their text.
// Usage: node scripts/data/retire_after_job_loss.mjs <folder with janYYpub.csv>. Writes data/effects/early_exit.csv, data/facts/economy_early_exit.csv,
// data/checks/economy_early_exit.csv, data/methods/early_exit.csv, data/sources/early_exit.csv and the TeX in data/formulas/methods.csv.
import { execFileSync } from 'node:child_process';
import { createReadStream, mkdirSync } from 'node:fs';
import readline from 'node:readline';
import { parseLine, quote } from './lib/csv.mjs';
import { curl } from './lib/download.mjs';
import { existsSync, readFileSync, save, writeFileSync } from './lib/tables.mjs';

const READ = '2026-12-29';
const WHO = 'researcher-2';
const UA = 'Mozilla/5.0 (data research)';
const RAW = 'data/raw/retire/';
mkdirSync(RAW, { recursive: true });
const fetchTo = (url, file) => {
  if (!(process.env.RESUME === '1' && existsSync(RAW + file))) {
    curl(['-sS', '-L', '--fail', '--max-time', '300', '-A', UA, '-o', RAW + file, url]);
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

// ---- (2b) the usual pension age: OECD Pensions at a Glance, the current age for someone who began work at 22, men and women
// together. Elsewhere the median of the OECD countries of the same World Bank income level, marked estimated.
const dps = fetchTo('https://sdmx.oecd.org/public/rest/data/OECD.ELS.SPD,DSD_PAG@DF_DPS,1.0/all?dimensionAtObservation=AllDimensions&format=csvfilewithlabels', 'oecd_dps.csv');
const [dh, ...dl] = readFileSync(dps, 'utf8').split('\n').filter(Boolean);
const dcols = parseLine(dh);
const ageBySex = {};
for (const line of dl) {
  const r = Object.fromEntries(parseLine(line).map((v, i) => [dcols[i], v]));
  if (r.MEASURE === 'CRPLF22' && ['M', 'F'].includes(r.SEX) && r.OBS_VALUE !== '' && r.REF_AREA.length === 3) {
    ((ageBySex[r.REF_AREA] ??= { year: Number(r.TIME_PERIOD) })[r.SEX] = Number(r.OBS_VALUE));
  }
}
const levels = Object.fromEntries(JSON.parse(readFileSync(fetchTo('https://api.worldbank.org/v2/country?format=json&per_page=400', 'wb_countries.json'), 'utf8'))[1].map((c) => [c.id, c.incomeLevel.id]));
const pensionAge = {};
for (const [iso, a] of Object.entries(ageBySex)) {
  if (a.M !== undefined && a.F !== undefined) {
    pensionAge[iso] = { age: (a.M + a.F) / 2, year: a.year, measured: true, note: 'men ' + a.M + ', women ' + a.F };
  }
}
const middle = (xs) => {
  const s = [...xs].sort((a, b) => a - b);
  return s.length % 2 ? s[(s.length - 1) / 2] : (s[s.length / 2 - 1] + s[s.length / 2]) / 2;
};
const oecdBy = {};
for (const [iso, p] of Object.entries(pensionAge)) {
  (oecdBy[levels[iso]] ??= []).push(p.age);
}
const allOecd = Object.values(pensionAge).map((p) => p.age);
/** Midpoints of the age bands, for those under the pension age. Those of 65 and over are at it already. */
const midOf = (bands) => ({
  y15_44: [15, 20, 25, 30, 35, 40].reduce((s, b) => s + bands[b] * (b + 2.5), 0) / [15, 20, 25, 30, 35, 40].reduce((s, b) => s + bands[b], 0),
  y45_54: (bands[45] * 47.5 + bands[50] * 52.5) / (bands[45] + bands[50]),
  y55_59: 57.5,
  y60_64: 62.5,
  y65: Infinity,
});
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
  // Years until the usual pension age of those who leave, by the same weights. Those already at it count with none.
  const own = pensionAge[iso];
  const donors = oecdBy[levels[iso]] ?? [];
  const age = own ? own.age : donors.length >= 3 ? middle(donors) : middle(allOecd);
  const mid = midOf(bands);
  for (const route of Object.keys(ROUTES)) {
    const w = Object.entries(mix).map(([b, m]) => [b, m * byAge[b][route][0]]);
    const years = w.reduce((s, [b, x]) => s + x * Math.max(0, age - mid[b]), 0) / w.reduce((s, [, x]) => s + x, 0);
    const ind = route === 'retired' ? 'early_exit_retire_years' : 'early_exit_disabled_years';
    facts.push([iso, ind, '', Number(years.toFixed(2)), 'years', year, 'cps_dws_2026', 'US shares by age at job loss (CPS DWS 2020-2026, PEMLR ' + (route === 'retired' ? 5 : 6) + ') weighted by employment by age, EMP_TEMP_SEX_AGE_NB_A, survey ' + src + ', ' + year + '; pension age ' + age.toFixed(1), 'estimated', 'm_early_exit_years',
      'Mean years from leaving until the usual pension age of ' + age.toFixed(1) + (own ? ' (OECD)' : ' (estimated)') + '; those 65 or older at the layoff count with none']);
    checks.push([iso, ind, '', 'range', '', '', '', years >= 0 && years <= 40 ? 'agrees' : 'differs_open', WHO, READ, 'Between 0 and 40 years. No second source']);
  }
  if (own) {
    facts.push([iso, 'pension_age', '', Number(own.age.toFixed(2)), 'years', own.year, 'oecd_pag_dps', 'OECD Pensions at a Glance, DSD_PAG@DF_DPS, MEASURE=CRPLF22, mean of SEX=M and SEX=F', 'modelled', '', 'The current age at which someone who began work at 22 gets a full pension: ' + own.note]);
    checks.push([iso, 'pension_age', '', 'range', '', '', '', own.age >= 55 && own.age <= 70 ? 'agrees' : 'differs_open', WHO, READ, 'Between 55 and 70. No second source read']);
  } else {
    facts.push([iso, 'pension_age', '', Number(age.toFixed(2)), 'years', 2024, 'oecd_pag_dps', donors.length >= 3 ? 'median of ' + donors.length + ' OECD countries, income level ' + levels[iso] : 'median of all ' + allOecd.length + ' OECD countries', 'estimated', 'm_pension_age_fill', 'Not in the OECD table']);
    checks.push([iso, 'pension_age', '', 'range', '', '', '', 'no_second_source', WHO, READ, 'Estimated by method m_pension_age_fill; no publisher in our data gives it']);
  }
}

// The world: the mean of the countries, weighted by people at work, as the simulation adds countries up.
for (const ind of ['early_exit_retire_years', 'early_exit_disabled_years']) {
  let sum = 0;
  let weight = 0;
  for (const f of facts.filter((x) => x[1] === ind)) {
    const w = Object.values(newest[f[0]].bands).reduce((a, b) => a + b, 0);
    sum += w * f[3];
    weight += w;
  }
  facts.push(['WLD', ind, '', Number((sum / weight).toFixed(2)), 'years', 2025, 'cps_dws_2026', 'Mean of ' + facts.filter((x) => x[1] === ind).length + ' countries weighted by people at work (EMP_TEMP_SEX_AGE_NB_A)', 'estimated', 'm_world_workforce', 'Calculated by us, not published for the world']);
  checks.push(['WLD', ind, '', 'second_source', '', '', '', 'no_second_source', WHO, READ, 'Nothing to compare it with']);
}

// ---- (3) studies
const chan = text('https://nber.org/papers/w6920.pdf', 'chan_stevens_1999.pdf');
const C1 = must(chan, 'Chan and Stevens', 'For a worker starting post-displacement employment at age 55, there is a 42 percent chance of having left employment three years on, compared to just 21 percent for the non-displaced group');
const tat = text('https://docs.iza.org/dp3069.pdf', 'tatsiramos_2010.pdf');
const T1 = must(tat, 'Tatsiramos', 'in countries with institutional provisions for older unemployed which offer a pathway to early retirement such as, Germany and Spain, older displaced workers exhibit lower reemployment and higher retirement rates compared to the non-displaced');
const T2 = must(tat, 'Tatsiramos', 'displaced workers in Italy and the U.K. are less likely to retire compared to the non-displaced');

// ---- (4) what the state pays them: who gets a pension or a disability benefit (ILO), and how much of pay a pension replaces (OECD)
const sdg = fetchTo('https://rplumber.ilo.org/data/indicator/?id=SDG_0131_SEX_SOC_RT_A&type=both&format=.csv&timefrom=2010', 'ilo_SDG_0131_SEX_SOC_RT_A.csv');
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
  facts.push([c.iso, c.ind, '', r4(c.v), 'share', c.year, 'ilo_siq', 'ILOSTAT SDG_0131_SEX_SOC_RT_A, classif1=' + (c.ind === 'pension_coverage' ? 'SOC_CONTIG_PENSION' : 'SOC_CONTIG_DISAB') + ', sex=SEX_T, ' + c.src.replace(/^.* - /, ''), c.modelled ? 'modelled' : 'measured', '',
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
// Our assumption, at the architect's request: no table in data gives what a disability benefit pays, so it is taken as the unemployment
// benefit of the country, times this share. Low: nothing; high: the whole rate.
effects.push(['disability_pay_share', 'disability_after_job_loss', 'disability_benefit', 'share', 1, 0, 1, 'part of the unemployment benefit (benefit_replacement) that a disability benefit is taken to pay, for those of disability_coverage who get one', 0, 'WLD', 'ilo_siq', 'Our assumption; ILOSTAT SDG_0131_SEX_SOC_RT_A gives only who gets a disability benefit, not how much', 'low',
  'Nobody in our data says how much a disability benefit pays. Paying nothing would make the whole pay of those who leave work as disabled a loss; so we take the unemployment benefit of the country. Low 0, as if they got nothing; high the same rate.']);
const METHOD_PAY = ['m_early_exit_pay', 'What those who leave work for good get from the state',
  'Of those who retire after losing their job, the share that the ILO counts as getting an old-age pension gets one. It pays the OECD replacement rate of the country: the pension of someone on the average wage after a full career, as a share of their pay. The OECD gives the rate of pay before tax; we apply it to pay after tax. Pensioners pay less tax than workers, so their pension after tax is the same or a little higher than that. Someone who leaves early usually gets a reduced pension, and our data has no reduced rate, so this is rather too much.\n\nOnly until the usual pension age\nAn early pension is an extra cost only until the pension age: then the person would have retired anyway. So it stops counting then (m_early_exit_years).\n\nThose who become too ill to work\nOf those who leave work as disabled, the share that gets a disability benefit gets the unemployment benefit of the country, until the pension age. That is our assumption: nobody in our data says how much a disability benefit pays.',
  'pension_pay = pay_after_tax x pension_replacement; pensioners = early_retirees x pension_coverage; disability_pay = pay_after_tax x benefit_replacement x disability_pay_share; on_disability_pay = disabled_early x disability_coverage',
  'pension_replacement|pension_coverage|benefit_replacement|disability_coverage|disability_pay_share|early_exit_retire_share|early_exit_disabled_share'];
const METHOD_YEARS = ['m_early_exit_years', 'How long leaving early lasts',
  'Leaving work early lasts only until the usual pension age: whoever stops at 62 would have stopped at 65 anyway, and in a steady population a young person then takes the place. So we take, by the same age shares as for leaving, the mean number of years from the layoff to the usual pension age of the country. Those who were 65 or older at the layoff count with none. In the model a share of 1 in that many years leaves the group of those who left early each year: their pension or disability benefit stops being an extra cost. The pensioners do not look for work. The number of people is held fixed, so, as in the run without the layoffs, a younger person enters the workforce in place of each one who reaches the pension age; the job is gone, so that person looks for work. That is why unemployment rises a little while GDP barely moves.\n\nWhat it leaves out\nOne mean for all ages instead of each age band on its own; the pension age of today, although many countries raise it.',
  'early_exit_years = sum over age bands of employment_share_by_age x us_share_by_age x max(0, pension_age - band_middle) / sum over age bands of employment_share_by_age x us_share_by_age',
  'pension_age|' + BANDS.map(([id]) => 'early_retirement_' + id + '|disabled_after_job_loss_' + id).join('|')];
const METHOD_AGE = ['m_pension_age_fill', 'The usual pension age where the OECD gives none', 'The OECD gives the age at which someone who began work at 22 gets a full pension for its members and some others. For other countries we take the middle value of the OECD countries of the same World Bank income level, or of all of them where fewer than three share it. In many poorer countries the age is lower, so this is a guess, marked as one.', 'pension_age = median of pension_age over OECD countries of the same income level', 'pension_age'];
const TEX_YEARS = ['m_early_exit_years', String.raw`Y = \dfrac{\sum_a e_a\, u_a \max(0,\, A - m_a)}{\sum_a e_a\, u_a}`, 'Y: mean years until the usual pension age [early_exit_years] | e_a: share of workers in age band a [employment_share_by_age] | u_a: share of those laid off in band a who leave [us_share_by_age] | A: the usual pension age [pension_age] | m_a: the middle of the band [band_middle]', '', ''];
const TEX_AGE = ['m_pension_age_fill', String.raw`A_c = \operatorname{median}_{d \in G} A_d`, 'A_c: the usual pension age of country c [pension_age] | G: OECD countries of the same income level', '', ''];
const TEX_PAY = ['m_early_exit_pay', String.raw`\begin{aligned} P &= w\, \rho \qquad n_P = R\, c_P \\ D &= w\, \beta\, s \qquad n_D = I\, c_D \end{aligned}`,
  'P: the pension of one person a year [pension_pay] | w: their pay after tax [pay_after_tax] | ρ: the pension against pay [pension_replacement] | n_P: those who get one [pensioners] | R: those who retired after a layoff [early_retirees] | c_P: the share above pension age with a pension [pension_coverage] | D: the disability benefit of one person [disability_pay] | β: the unemployment benefit against pay [benefit_replacement] | s: the part of it a disability benefit pays, our assumption [disability_pay_share] | n_D: those who get one [on_disability_pay] | I: those who left work as disabled [disabled_early] | c_D: the share of people with severe disabilities who get a benefit [disability_coverage]', '', ''];
const METHOD = ['m_early_exit_age_mix', 'Leaving work for good, by the age of the workers',
  'In the United States, of people who lost a job, almost nobody under 45 is retired a year to three years later, 6% of those who were 55 to 59, 22% of those 60 to 64 and 40% of those older. We weight these shares by how many of a country\'s workers are of each age. A country with older workers has more who leave for good. The routes are those of the United States; where the state opens early pensions to older people out of work, more leave.',
  'early_exit_share = sum over age bands of employment_share_by_age x us_share_by_age',
  BANDS.map(([id]) => 'early_retirement_' + id + '|disabled_after_job_loss_' + id).join('|')];
const TEX = ['m_early_exit_age_mix', '\\text{early exit share} = \\sum_{\\text{age bands}} \\text{employment share by age} \\times \\text{us share by age}', 'us share by age: the share retired, or too ill to work, after a job loss in the United States'];
const SOURCES = [
  ['ilostat_emp_age', 'Employment by sex and age, thousands, annual', 'International Labour Organization, ILOSTAT', 'https://ilostat.ilo.org/data/', 'CC BY 4.0'],
  ['oecd_pag_prr', 'Pensions at a Glance: pension replacement rates', 'OECD', 'https://data-explorer.oecd.org/', 'CC BY 4.0'],
  ['oecd_pag_dps', 'Pensions at a Glance: design of pension systems, retirement ages', 'OECD', 'https://data-explorer.oecd.org/', 'CC BY 4.0'],
  ['chan_stevens_1999', 'Job loss and retirement behavior of older men. S. Chan and A. H. Stevens, NBER Working Paper 6920 (1999)', 'National Bureau of Economic Research', 'https://nber.org/papers/w6920', 'quoted for findings; the authors keep all rights'],
  ['tatsiramos_2010', 'The effect of job displacement on the transitions to employment and early retirement for older workers in four European countries. K. Tatsiramos, IZA Discussion Paper 3069 (2007); Journal of Population Economics 23 (2010)', 'IZA Institute of Labor Economics', 'https://docs.iza.org/dp3069.pdf', 'quoted for findings; the author keeps all rights'],
];
const csv = (header, list) => header + '\n' + list.map((r) => r.map(quote).join(',')).join('\n') + '\n';
writeFileSync('data/effects/early_exit.csv', csv('effect_id,cause,outcome,form,default,low,high,unit,lag_months,applies_to,source_ids,locator,confidence,note', effects));
writeFileSync('data/facts/economy_early_exit.csv', csv('iso3,indicator,category,value,unit,year,source_id,locator,quality,method_id,note', facts));
writeFileSync('data/checks/economy_early_exit.csv', csv('iso3,indicator,category,check,second_source_id,second_value,difference_pct,result,checked_by,checked_on,note', checks));
writeFileSync('data/methods/early_exit.csv', csv('method_id,title,explanation,formula,inputs', [METHOD, METHOD_PAY, METHOD_YEARS, METHOD_AGE]));
writeFileSync('data/sources/early_exit.csv', csv('source_id,title,publisher,url,accessed,licence', SOURCES.map(([id, t, p, u, l]) => [id, t, p, u, READ, l])));
// A formula that someone has since written in symbols stays as it is: only a missing one is added.
const formulas = readFileSync('data/formulas/methods.csv', 'utf8').split('\n').filter(Boolean);
const have = new Set(formulas.map((l) => l.split(',')[0]));
writeFileSync('data/formulas/methods.csv', [...formulas, ...[TEX, TEX_PAY, TEX_YEARS, TEX_AGE].filter((t) => !have.has(t[0])).map((t) => t.map(quote).join(','))].join('\n') + '\n');
console.log(JSON.stringify({ all, byAge, countries: Object.keys(newest).length }));
await save();
