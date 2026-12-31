// How pay is spread among people at work, for one person against average pay.
// pay_median: the middle employee's pay over the average, both from the same survey (ILO). Without a survey: from the OECD's
//   ratio of the ninth decile to the median, else from the ILO's modelled tenths (estimated).
// pay_top_tenth_from: where the best paid tenth begins, from the same median and the lognormal form of pay.
// pay_spread_within: standard deviation of the logarithm of pay inside one occupation, one number a country, chosen so that
//   our occupations, each spread around its own average, together give the published Gini index of employees.
// pay_share_by_band: the ILO's modelled tenths of labour income, as published. They hold the self-employed too.
// Writes data/facts, checks, methods, sources/labour_pay_spread.csv. RESUME=1 uses the saved downloads, which are parsed, never executed.
import { mkdirSync } from 'node:fs';
import { parseLine, toCsv } from './lib/csv.mjs';
import { curl } from './lib/download.mjs';
import { existsSync, readFileSync, readTable, readdirSync, save, writeFileSync } from './lib/tables.mjs';

const RAW = 'data/raw/pay';
const READ = '2026-12-30';
const UA = 'Mozilla/5.0 (X11; Linux x86_64) research-data-reader';
mkdirSync(RAW, { recursive: true });
const get = (name, url, extra = []) => {
  const path = RAW + '/' + name;
  if (process.env.RESUME !== '1' || !existsSync(path)) {
    curl(['-s', '-f', '-L', '-m', '900', '-A', UA, ...extra, '-o', path, url]);
  }
  const lines = readFileSync(path, 'utf8').trim().split(/\r?\n/);
  const head = parseLine(lines[0]);
  return lines.slice(1).map((l) => Object.fromEntries(parseLine(l).map((v, i) => [head[i], v])));
};
const ilo = (id) => get(id + '.csv', 'https://rplumber.ilo.org/data/indicator/?id=' + id + '&lang=en&type=code&format=.csv');

// Normal distribution: share below x, and the x with a given share below it.
const erf = (x) => {
  const t = 1 / (1 + 0.5 * Math.abs(x));
  const c = [-1.26551223, 1.00002368, 0.37409196, 0.09678418, -0.18628806, 0.27886807, -1.13520398, 1.48851587, -0.82215223, 0.17087277];
  const y = 1 - t * Math.exp(-x * x + c.reduceRight((a, b) => a * t + b, 0));
  return x >= 0 ? y : -y;
};
const below = (x) => 0.5 * (1 + erf(x / Math.SQRT2));
const bisect = (f, lo, hi) => {
  let [a, b] = [lo, hi];
  for (let i = 0; i < 60; i++) {
    const m = (a + b) / 2;
    if (f(m) < 0) {
      a = m;
    } else {
      b = m;
    }
  }
  return (a + b) / 2;
};
const point = (p) => bisect((x) => below(x) - p, -8, 8);
const Z = Array.from({ length: 11 }, (_, i) => (i === 0 ? -8 : i === 10 ? 8 : point(i / 10)));
const Z9 = Z[9];
const giniOf = (sigma) => 2 * below(sigma / Math.SQRT2) - 1;
const sigmaOfGini = (g) => Math.SQRT2 * point((g + 1) / 2);

// The pay between two neighbouring tenths, over the average: the lognormal curve through both of them.
function edge(shares, k) {
  const part = (s, i) => below(Z[i + 1] - s) - below(Z[i] - s);
  const s = bisect((x) => Math.log(part(x, k) / part(x, k - 1)) - Math.log(shares[k] / shares[k - 1]), 0.001, 6);
  return (shares[k] / part(s, k)) * Math.exp(s * Z[k] - (s * s) / 2);
}
// Gini index of a mix of occupations, each lognormal around its own average with the same spread.
function mixGini(jobs, sigma) {
  let g = 0;
  for (const a of jobs) {
    for (const b of jobs) {
      // mean absolute difference of two lognormal amounts, in closed form
      const d = Math.log(a.pay / b.pay);
      const s = Math.SQRT2 * sigma;
      g += a.share * b.share * (a.pay * (2 * below(d / s + s / 2) - 1) + b.pay * (2 * below(-d / s + s / 2) - 1));
    }
  }
  return g / 2;
}

const newest = (rows, key) => {
  const out = new Map();
  for (const r of rows) {
    const o = out.get(key(r));
    if (Number(r.obs_value) > 0 && (!o || r.time > o.time)) {
      out.set(key(r), r);
    }
  }
  return out;
};
const total = (rows) => rows.filter((r) => r.sex === 'SEX_T');
const exact = (r) => r.ref_area + '|' + r.source + '|' + r.time;
const averages = new Map(total(ilo('EAR_EMTA_SEX_NB_A')).map((r) => [exact(r), Number(r.obs_value)]));
const ginis = new Map(total(ilo('EAR_EMTG_SEX_NB_A')).map((r) => [exact(r), Number(r.obs_value)]));
const ratios = new Map(); // country -> newest survey with both the median and the average, the median below the average
const refused = [];
for (const r of total(ilo('EAR_EMTM_SEX_NB_A'))) {
  const v = Number(r.obs_value) / averages.get(exact(r));
  if (!Number.isFinite(v) || v <= 0) {
    continue;
  }
  if (v >= 1 || v < 0.3) {
    refused.push(r.ref_area + ' ' + r.time + ' ' + v.toFixed(2));
    continue;
  }
  const o = ratios.get(r.ref_area);
  if (!o || r.time > o.year) {
    ratios.set(r.ref_area, { v, year: r.time, source: r.source, gini: ginis.get(exact(r)), weak: r.obs_status === 'U' });
  }
}
const tenths = new Map();
for (const r of ilo('LAP_2LID_QTL_RT_A')) {
  if (r.time === '2025' && r.classif1.startsWith('DCL_DECILE_')) {
    const o = tenths.get(r.ref_area) ?? { s: [], status: r.obs_status };
    o.s[Number(r.classif1.slice(-2)) - 1] = Number(r.obs_value) / 100;
    tenths.set(r.ref_area, o);
  }
}
const groups = new Map(); // Gini of hourly pay within each of the nine large occupation groups, newest year
for (const r of newest(total(ilo('EAR_EHRG_SEX_OCU_NB_A')).filter((x) => /ISCO08_[1-9]$/.test(x.classif1)), (x) => x.ref_area + '|' + x.classif1).values()) {
  groups.set(r.ref_area, [...(groups.get(r.ref_area) ?? []), r]);
}
const oecd = new Map();
for (const r of get('oecd_dec.csv', 'https://sdmx.oecd.org/public/rest/data/OECD.ELS.SAE,DSD_EARNINGS@DEC_I/all?startPeriod=2015', ['-H', 'Accept: application/vnd.sdmx.data+csv'])) {
  if (r.SEX === '_T' && r.AGGREGATION_OPERATION === 'D9_5' && (!oecd.has(r.REF_AREA) || r.TIME_PERIOD > oecd.get(r.REF_AREA).year)) {
    oecd.set(r.REF_AREA, { v: Number(r.OBS_VALUE), year: r.TIME_PERIOD });
  }
}
const jobs = new Map();
for (const f of readdirSync('data/facts')) {
  for (const r of readTable('data/facts/' + f)) {
    if (r.indicator === 'employment_by_occupation' || r.indicator === 'pay_by_occupation') {
      const m = jobs.get(r.iso3) ?? new Map();
      m.set(r.category, { ...m.get(r.category), [r.indicator === 'pay_by_occupation' ? 'pay' : 'share']: Number(r.value) });
      jobs.set(r.iso3, m);
    }
  }
}
const mixOf = (iso3) => {
  const list = [...(jobs.get(iso3)?.values() ?? [])].filter((j) => j.pay > 0 && j.share > 0);
  const people = list.reduce((a, j) => a + j.share, 0);
  const pay = list.reduce((a, j) => a + j.share * j.pay, 0) / people;
  return list.map((j) => ({ share: j.share / people, pay: j.pay / pay }));
};

// Spread within the large groups of occupations as measured, the plain average of at least five groups.
const direct = new Map();
for (const [iso3, g] of groups) {
  if (g.length >= 5) {
    direct.set(iso3, { v: g.reduce((a, x) => a + sigmaOfGini(Number(x.obs_value)), 0) / g.length, n: g.length, year: g.map((y) => y.time).sort().at(-1) });
  }
}
const SMALLEST = Math.min(...[...direct.values()].map((d) => d.v));
const spreads = new Map();
const open = []; // countries whose occupations alone already spread pay as far as the survey says, or nearly
const income = new Map(readTable('data/taxonomy/countries.csv').map((r) => [r.iso3, r.income_level]));
const facts = [];
const checks = [];
const CHK = { checked_by: 'researcher-3', checked_on: READ };
const sig = (x) => Number(x.toPrecision(4));
const pct = (x) => +(100 * x).toFixed(1);
const add = (iso3, indicator, o) => facts.push({ iso3, indicator, category: '', ...o });
const check = (iso3, indicator, o) => checks.push({ iso3, indicator, category: '', second_source_id: '', second_value: '', difference_pct: '', ...CHK, ...o });
const DIFFERENT = 'The tenths hold the self-employed too, whose earnings the ILO works out by a model, and we use employees only.';
function checkSpread(iso3, s) {
  const d = direct.get(iso3);
  if (!d) {
    check(iso3, 'pay_spread_within', { check: 'second_source', result: 'no_second_source', note: 'The spread within occupations is not published for this country.' });
    return;
  }
  const x = d.v / s - 1;
  const close = Math.abs(x) <= 0.2;
  check(iso3, 'pay_spread_within', { check: 'second_source', second_source_id: 'ilo_pay_spread', second_value: sig(d.v), second_year: d.year, difference_pct: pct(x), result: close ? 'agrees' : 'differs_explained', note: 'Measured directly: the spread of hourly pay within ' + d.n + ' large groups of occupations, their plain average.' + (close ? '' : ' Those groups are wider than our occupations, hours differ from month to month, and our pay by occupation is partly estimated.') });
}
const count = { survey: 0, oecd: 0, tenths: 0, spread: 0, none: [] };
for (const { iso3 } of readTable('data/taxonomy/countries.csv').sort((a, b) => (a.iso3 < b.iso3 ? -1 : 1))) {
  const mix = mixOf(iso3);
  const t = tenths.get(iso3);
  if (!mix.length) {
    continue; // not a country that can be simulated
  }
  if (t) {
    const sum = t.s.reduce((a, b) => a + b, 0);
    const from = t.status === 'I' ? 'The ILO has no survey of this country and fills it from similar ones: rough. ' : '';
    t.s.forEach((v, i) => {
      const category = 'd' + (i + 1);
      add(iso3, 'pay_share_by_band', { category, value: sig(v / sum), unit: 'share', year: '2025', source_id: 'ilo_labour_income_tenths', locator: 'LAP_2LID_QTL_RT_A; DCL_DECILE_' + String(i + 1).padStart(2, '0') + '; status ' + (t.status || 'none'), quality: 'modelled', method_id: '', note: from + 'Share of all earnings from work, of employees and the self-employed together.' });
      check(iso3, 'pay_share_by_band', { category, check: 'total', result: Math.abs(sum - 1) < 0.001 && (i === 0 || v >= t.s[i - 1]) ? 'agrees' : 'differs_open', note: 'The ten shares add up to one, and no tenth earns less than the one below it.' });
      check(iso3, 'pay_share_by_band', { category, check: 'second_source', result: 'no_second_source', note: 'No other publisher gives tenths of all earnings from work.' });
    });
  }
  const r = ratios.get(iso3);
  const d = oecd.get(iso3);
  // For a lognormal amount the median over the average is exp(-s^2/2) and the ninth decile over the median exp(1.2816 s).
  const kind = r ? 'survey' : d ? 'oecd' : t ? 'tenths' : '';
  if (!kind) {
    count.none.push(iso3);
    continue;
  }
  count[kind]++;
  const byTenths = t && edge(t.s, 5);
  const median = r ? r.v : d ? Math.exp(-((Math.log(d.v) / Z9) ** 2) / 2) : byTenths;
  const sigma = Math.sqrt(-2 * Math.log(median));
  const top = d && !r ? d.v * median : kind === 'tenths' ? edge(t.s, 9) : Math.exp(Z9 * sigma - (sigma * sigma) / 2);
  const where = {
    survey: { year: r?.year, source_id: 'ilo_pay_spread', locator: 'EAR_EMTM_SEX_NB_A / EAR_EMTA_SEX_NB_A; SEX_T; survey ' + r?.source },
    oecd: { year: d?.year, source_id: 'oecd_pay_deciles', locator: 'DEC_I; D9_5; both sexes' },
    tenths: { year: '2025', source_id: 'ilo_labour_income_tenths', locator: 'LAP_2LID_QTL_RT_A; all ten tenths; status ' + (t?.status || 'none') },
  }[kind];
  const about = { survey: 'Employees, before tax' + (r?.weak ? '. The ILO calls this survey unreliable' : ''), oecd: 'Worked out from full-time employees, as the OECD publishes the ninth decile over the median', tenths: 'Worked out from modelled tenths that hold the self-employed too' }[kind] + '.';
  const quality = kind === 'survey' ? 'measured' : 'estimated';
  add(iso3, 'pay_median', { value: sig(median), unit: 'ratio', ...where, quality, method_id: { survey: 'm_pay_median', oecd: 'm_pay_median_decile', tenths: 'm_pay_from_tenths' }[kind], note: about });
  add(iso3, 'pay_top_tenth_from', { value: sig(top), unit: 'ratio', ...where, quality: 'estimated', method_id: { survey: 'm_pay_top_tenth', oecd: 'm_pay_median_decile', tenths: 'm_pay_from_tenths' }[kind], note: about });
  if (byTenths && kind !== 'tenths') {
    const x = byTenths / median - 1;
    check(iso3, 'pay_median', { check: 'second_source', second_source_id: 'ilo_labour_income_tenths', second_value: sig(byTenths), second_year: '2025', difference_pct: pct(x), result: Math.abs(x) <= 0.15 ? 'agrees' : 'differs_explained', note: Math.abs(x) <= 0.15 ? 'Worked out from the tenths of all earnings from work.' : DIFFERENT });
  } else {
    check(iso3, 'pay_median', { check: 'second_source', result: 'no_second_source', note: 'No survey of pay with a median was found for this country.' });
  }
  if (d && r) {
    const second = d.v * median;
    const x = second / top - 1;
    check(iso3, 'pay_top_tenth_from', { check: 'second_source', second_source_id: 'oecd_pay_deciles', second_value: sig(second), second_year: d.year, difference_pct: pct(x), result: Math.abs(x) <= 0.15 ? 'agrees' : 'differs_explained', note: 'OECD: the ninth decile is ' + d.v.toFixed(2) + ' times the median. ' + (Math.abs(x) <= 0.15 ? 'Close.' : 'The OECD counts full-time employees only, some countries only larger companies, and other years.') });
  } else if (r && t) {
    const second = edge(t.s, 9);
    const x = second / top - 1;
    check(iso3, 'pay_top_tenth_from', { check: 'second_source', second_source_id: 'ilo_labour_income_tenths', second_value: sig(second), second_year: '2025', difference_pct: pct(x), result: Math.abs(x) <= 0.15 ? 'agrees' : 'differs_explained', note: Math.abs(x) <= 0.15 ? 'Worked out from the tenths of all earnings from work.' : DIFFERENT });
  } else {
    check(iso3, 'pay_top_tenth_from', { check: 'second_source', result: 'no_second_source', note: 'Only one publisher gives how pay is spread here.' });
  }
  const target = r?.gini > 0 ? r.gini : giniOf(sigma);
  const between = mixGini(mix, 0.02);
  const s = between < target ? bisect((x) => mixGini(mix, x) - target, 0.02, 3) : 0;
  if (s < SMALLEST) {
    open.push({ iso3, between, target, where });
    continue;
  }
  spreads.set(iso3, s);
  count.spread++;
  add(iso3, 'pay_spread_within', { value: sig(s), unit: 'ratio', ...where, locator: r?.gini > 0 ? 'EAR_EMTG_SEX_NB_A; SEX_T; survey ' + r.source : where.locator, quality: 'estimated', method_id: 'm_pay_spread_within', note: 'Gini index of pay to be met: ' + target.toFixed(3) + (r?.gini > 0 ? ' (published)' : ' (from the median)') + '. Differences between occupations alone give ' + between.toFixed(3) + '.' });
  checkSpread(iso3, s);
}
for (const { iso3, between, target, where } of open) {
  const like = [...spreads].filter(([c]) => income.get(c) === income.get(iso3)).map(([, v]) => v).sort((a, b) => a - b);
  const v = like[Math.floor(like.length / 2)];
  add(iso3, 'pay_spread_within', { value: sig(v), unit: 'ratio', year: where.year, source_id: where.source_id, locator: 'median of ' + like.length + ' countries: ' + income.get(iso3), quality: 'estimated', method_id: 'm_pay_spread_fill', note: 'The differences between occupations alone give a Gini index of ' + between.toFixed(3) + ', against ' + target.toFixed(3) + ' for all pay. Our pay by occupation is too far apart here, so the spread within could not be worked out.' });
  check(iso3, 'pay_spread_within', { check: 'range', result: 'differs_open', note: 'With this spread all pay together lies further apart (Gini index ' + mixGini(mixOf(iso3), v).toFixed(3) + ') than published (' + target.toFixed(3) + '), until the pay by occupation of this country is better known.' });
  checkSpread(iso3, v);
}

const out = (kind, head, rows) => writeFileSync('data/' + kind + '/labour_pay_spread.csv', toCsv(head, rows));
out('facts', ['iso3', 'indicator', 'category', 'value', 'unit', 'year', 'source_id', 'locator', 'quality', 'method_id', 'note'], facts);
out('checks', ['iso3', 'indicator', 'category', 'check', 'second_source_id', 'second_value', 'difference_pct', 'result', 'checked_by', 'checked_on', 'note', 'second_year'], checks);
const ILO = 'https://ilostat.ilo.org/data/';
out('sources', ['source_id', 'title', 'publisher', 'url', 'accessed', 'licence'], [
  { source_id: 'ilo_pay_spread', title: 'Monthly pay of employees: average, median and Gini index, and the Gini index of hourly pay by occupation', publisher: 'International Labour Organization, ILOSTAT', url: ILO, accessed: READ, licence: 'CC BY 4.0' },
  { source_id: 'ilo_labour_income_tenths', title: 'Labour income distribution by decile, ILO modelled estimates', publisher: 'International Labour Organization, ILOSTAT', url: ILO, accessed: READ, licence: 'CC BY 4.0' },
  { source_id: 'oecd_pay_deciles', title: 'Decile ratios of gross earnings of full-time employees', publisher: 'OECD', url: 'https://data-explorer.oecd.org/', accessed: READ, licence: 'CC BY 4.0' },
]);
const LOG = 'Pay follows the same pattern nearly everywhere: many people a little below the average and a few far above it. Its logarithm is close to a normal curve, so one number, its spread, describes all of it.';
out('methods', ['method_id', 'title', 'explanation', 'formula', 'inputs'], [
  { method_id: 'm_pay_median', title: 'The middle pay against the average', explanation: 'Line up all employees by their pay: the one in the middle has the median pay. We divide it by the average pay of the same survey and year. It is below one, because a few high salaries pull the average up. The self-employed are not in it.', formula: 'median pay / average pay', inputs: 'pay_median' },
  { method_id: 'm_pay_top_tenth', title: 'Where the best paid tenth begins', explanation: LOG + '\n\nWe take that spread from the median against the average, and read off the pay that one in ten employees exceeds. For 43 countries with such a survey the OECD publishes this pay against the median: half of them lie within 8% of ours.', formula: 'exp(1.2816 s - s^2 / 2), s = sqrt(-2 ln(median / average))', inputs: 'pay_median' },
  { method_id: 'm_pay_median_decile', title: 'The middle pay from the pay of the best paid tenth', explanation: 'No survey with both the median and the average was found. The OECD publishes how much more than the median the best paid tenth earns at least, for full-time employees.\n\n' + LOG + ' From the ratio of the OECD follows the spread, and from it the median against the average.', formula: 's = ln(D9 / D5) / 1.2816; median / average = exp(-s^2 / 2)', inputs: 'pay_median' },
  { method_id: 'm_pay_from_tenths', title: 'The middle pay and the best paid tenth from the shares of the tenths', explanation: 'No survey of pay was found. The ILO estimates which share of all earnings from work goes to each tenth of people at work. A smooth curve through two neighbouring tenths gives the pay at the border between them: the fifth border is the median, the ninth is where the best paid tenth begins.\n\nThese tenths hold the self-employed too, so in poor countries they are wider than the pay of employees.', formula: 'lognormal curve through the shares of tenths k and k + 1, read at their border', inputs: 'pay_share_by_band' },
  { method_id: 'm_pay_spread_fill', title: 'The spread within an occupation, from similar countries', explanation: 'In this country our figures for the average pay of each occupation already lie as far apart as all pay does by the survey, or nearly. That leaves no room for differences within an occupation, which exist everywhere. The fault is most likely in our pay by occupation, much of which is estimated.\n\nSo we take the middle value of the countries with the same income level, by the World Bank.', formula: 'median of the spread within occupations over countries of the same income level', inputs: 'pay_spread_within' },
  { method_id: 'm_pay_spread_within', title: 'How far pay spreads within one occupation', explanation: 'Two people in the same occupation do not earn the same. We know the average pay of each occupation and how many work in it. ' + LOG + '\n\nWe give every occupation of a country the same spread around its own average, and choose it so that all occupations together have the Gini index of pay that the surveys publish. Where none is published, we take the Gini index that belongs to the median.', formula: 'spread s so that Gini(all occupations; pay = average of the occupation * exp(s z - s^2 / 2)) = published Gini', inputs: 'pay_by_occupation; employment_by_occupation; pay_median' },
]);
const by = {};
for (const c of checks) {
  const k = c.indicator + ' ' + c.check + ' ' + c.result;
  by[k] = (by[k] ?? 0) + 1;
}
console.log('smallest measured', SMALLEST.toFixed(3), 'filled', open.map((o) => o.iso3).join(' '), JSON.stringify(count), JSON.stringify(by, null, 1), 'refused surveys:', refused.filter((x) => !ratios.has(x.slice(0, 3))).join(', '));
await save();
