// How much total spending falls when people lose their job, when their benefits end, and for those who earned more;
// and what households out of work still spend on restaurants, hotels and holidays, and culture and sport.
// Reads Ganong and Noel (2019 working paper copy), Kolsrud, Landais, Nilsson and Spinnewijn (IZA DP 9185), Andersen et al.
// (CEBI WP 12-20) and Eurostat household budget survey tables by activity status (hbs_str_t221, hbs_exp_t131) and by
// income fifth (hbs_str_t223, hbs_exp_t133). Writes data/effects/spending_drops.csv and data/sources/spending_drops.csv.
// RESUME=1 uses the saved downloads in data/raw/spending. Needs pdftotext. Downloads are parsed, never executed.
import { execFileSync } from 'node:child_process';
import { mkdirSync } from 'node:fs';
import { quote } from './lib/csv.mjs';
import { curl } from './lib/download.mjs';
import { existsSync, readFileSync, save, writeFileSync } from './lib/tables.mjs';

const RAW = 'data/raw/spending';
const READ = '2026-12-29';
const UA = 'Mozilla/5.0 (X11; Linux x86_64) research-data-reader';
const EUROSTAT = 'https://ec.europa.eu/eurostat/api/dissemination/statistics/1.0/data/';
const URLS = {
  gn: 'https://humcap.uchicago.edu/RePEc/hka/wpaper/Ganong_Noel_2019_consumer-spending-unemployment.pdf',
  se: 'https://docs.iza.org/dp9185.pdf',
  dk: 'https://www.econ.ku.dk/cebi/publikationer/working-papers/CEBI_WP_12-20.rev.pdf',
};
const FILES = {
  'ganong_noel_2019.pdf': URLS.gn,
  'kolsrud_iza9185.pdf': URLS.se,
  'andersen_dk_cebi.pdf': URLS.dk,
  'hbs_str_t221.json': EUROSTAT + 'hbs_str_t221?format=JSON&lang=EN',
  'hbs_exp_t131.json': EUROSTAT + 'hbs_exp_t131?format=JSON&lang=EN',
  'hbs_str_t223.json': EUROSTAT + 'hbs_str_t223?format=JSON&lang=EN',
  'hbs_exp_t133.json': EUROSTAT + 'hbs_exp_t133?format=JSON&lang=EN',
};
mkdirSync(RAW, { recursive: true });
for (const [name, url] of Object.entries(FILES)) {
  if (process.env.RESUME !== '1' || !existsSync(RAW + '/' + name)) {
    curl(['-s', '-f', '-L', '-m', '300', '-A', UA, '-o', RAW + '/' + name, url]);
  }
}
const pdf = name =>
  execFileSync('pdftotext', ['-layout', '-q', RAW + '/' + name, '-'], { maxBuffer: 1 << 28 })
    .toString('utf8')
    .replace(/\s+/g, ' ');
const find = (text, who, pattern) => {
  const m = pattern.exec(text);
  if (!m) {
    throw new Error(who + ': ' + pattern + ' not found');
  }
  return m.slice(1).map(Number);
};

// Ganong and Noel: the two drops (PDF p. 14) and Table 2 by kind of spending (PDF p. 50).
const gn = pdf('ganong_noel_2019.pdf');
const [onset, exhaustion] = find(gn, 'Ganong and Noel', /Monthly spending drops by (\d+) percent at the start of unemployment, falls by less than one percent per month while receiving UI, and then drops by (\d+) percent at UI benefit exhaustion/);
const row = label => {
  const [pre, , post] = find(gn, 'Ganong and Noel, Table 2', new RegExp(label + ' ([\\d,.]+) ([\\d,.]+) ([\\d,.]+) -'));
  return post / pre - 1;
};
const gnCut = { restaurants: row('Food Away From Home'), groceries: row('Groceries'), entertainment: row('Durable Entertainment'), hotels: row('Hotels &(?:amp;)? Rental Cars'), flights: row('Strict ND Flights') };
// Sweden: household consumption after a year out of work (PDF p. 31); Denmark: household spending (PDF p. 15).
const se = pdf('kolsrud_iza9185.pdf');
const [seHousehold] = find(se, 'Kolsrud et al.', /yearly household consumption drops by (\d+\.\d)% compared to/);
const dk = pdf('andersen_dk_cebi.pdf');
const [dkLow, dkHigh] = find(dk, 'Andersen et al.', /Household spending is (\d+)- ?(\d+)% below its pre-displacement level/);

// Eurostat: households whose reference person is unemployed against employee households (mean of manual and
// non-manual), per adult equivalent in purchasing power; 2020, else 2015. And the bottom against the middle fifth.
const load = name => JSON.parse(readFileSync(RAW + '/' + name, 'utf8'));
const [t221, t131, t223, t133] = ['hbs_str_t221.json', 'hbs_exp_t131.json', 'hbs_str_t223.json', 'hbs_exp_t133.json'].map(load);
function value(j, sel) {
  let i = 0;
  for (let k = 0; k < j.id.length; k++) {
    const pos = j.dimension[j.id[k]].category.index[sel[j.id[k]]];
    if (pos === undefined) {
      return NaN;
    }
    i = i * j.size[k] + pos;
  }
  const v = j.value[i];
  return v === undefined || v === null ? NaN : v;
}
// Zero per mille stands for too few households to show, so it counts as missing.
const shown = v => (v > 0 ? v : NaN);
const KINDS = { all: null, food_service: ['CP111'], hotels: ['CP112', 'CP096'], arts_sport: ['CP094'], food: ['CP011'] };
const ratios = Object.fromEntries(Object.keys(KINDS).map(k => [k, []]));
const poorer = Object.fromEntries(Object.keys(KINDS).map(k => [k, []]));
const countries = [];
for (const geo of Object.keys(t221.dimension.geo.category.index).filter(g => g.length === 2)) {
  const year = ['2020', '2015'].find(time => Number.isFinite(value(t131, { freq: 'A', wstatus: 'UNE', unit: 'PPS_AE', geo, time })) && Number.isFinite(value(t221, { freq: 'A', wstatus: 'UNE', coicop: 'CP09', unit: 'PM', geo, time })));
  if (!year) {
    continue;
  }
  countries.push(geo);
  const total = w => value(t131, { freq: 'A', wstatus: w, unit: 'PPS_AE', geo, time: year });
  const part = (w, codes) => (codes ? codes.reduce((s, c) => s + shown(value(t221, { freq: 'A', wstatus: w, coicop: c, unit: 'PM', geo, time: year })), 0) / 1000 : 1) * total(w);
  const qTotal = q => value(t133, { freq: 'A', quant_inc: q, unit: 'PPS_AE', geo, time: year });
  const qPart = (q, codes) => (codes ? codes.reduce((s, c) => s + shown(value(t223, { freq: 'A', quant_inc: q, coicop: c, unit: 'PM', geo, time: year })), 0) / 1000 : 1) * qTotal(q);
  for (const [k, codes] of Object.entries(KINDS)) {
    ratios[k].push(part('UNE', codes) / ((part('MW_IS', codes) + part('NMW_IS', codes)) / 2));
    poorer[k].push(qPart('QU1', codes) / qPart('QU3', codes));
  }
}
const quantile = (a, p) => {
  const s = a.filter(Number.isFinite).sort((x, y) => x - y);
  const i = (s.length - 1) * p;
  return s[Math.floor(i)] + (s[Math.ceil(i)] - s[Math.floor(i)]) * (i - Math.floor(i));
};
const count = a => a.filter(Number.isFinite).length;
const r2 = x => Math.round(x * 100) / 100;
const pct = x => Math.round(x * 100) + '%';
if (countries.length < 25 || !(quantile(ratios.all, 0.5) > 0.5 && quantile(ratios.all, 0.5) < 0.9)) {
  throw new Error('Eurostat: unexpected unemployed households: ' + countries.length + ' countries');
}

// Ganong and Noel, Figure 3 (PDF p. 42), read from the chart: spending the month after benefits end, against five
// months before the first benefit, for the low and middle household replacement-rate thirds (low replacement goes with
// higher pay, as benefits have a ceiling) and for the high and middle liquid-asset thirds.
const FIG3 = { lowReplacement: 0.83, middleReplacement: 0.77, highAssets: 0.86, middleAssets: 0.76 };
const byPay = (1 - FIG3.lowReplacement) / (1 - FIG3.middleReplacement);
const byAssets = (1 - FIG3.highAssets) / (1 - FIG3.middleAssets);

const effects = [
  ['consumption_drop_job_loss', 'job_loss_with_benefits', 'household_consumption', 'share', onset / 100, Math.min(onset, dkLow) / 100, Math.max(dkHigh, 12) / 100, 'share by which all household spending falls in the first months out of work, with unemployment benefits', 0, 'HIC|UMC', 'ganong_noel_2019|andersen_cebi_2020|kolsrud_iza_2015',
    'Ganong and Noel, PDF p. 14: monthly spending drops ' + onset + '% at the start of unemployment (US, bank accounts, 2014-2016); Andersen et al., PDF p. 15: household spending ' + dkLow + '-' + dkHigh + '% below its level before the job loss (Denmark); Kolsrud et al., PDF p. 31: household consumption ' + seHousehold + '% lower after a full year (Sweden)',
    'medium', 'All spending, not only food, so this replaces consumption_drop_benefits (Gruber, food only) for the same moment. High: our judgement between Denmark and Sweden after a full year (' + seHousehold + '%).'],
  ['consumption_drop_benefits_end', 'benefits_end', 'household_consumption', 'share', exhaustion / 100, 0.08, 0.16, 'further share by which all household spending falls in the month benefits run out', 0, 'HIC|UMC', 'ganong_noel_2019',
    'Ganong and Noel, PDF p. 14: spending drops a further ' + exhaustion + '% at benefit exhaustion; Table 2 (PDF p. 50) by kind of spending',
    'medium', 'One country, where benefits mostly last six months. Low and high are our judgement. In Denmark, with two years of benefits, spending falls slowly instead.'],
  ['consumption_drop_high_earners', 'job_loss_with_benefits', 'household_consumption', 'ratio', r2(byPay), r2(Math.min(byPay, byAssets)), 1, 'drop in spending of the top fifth by pay, as a share of the average drop', 0, 'HIC|UMC', 'ganong_noel_2019',
    'Ganong and Noel, Figure 3 (PDF p. 42), read from the chart: spending the month after benefits end at ' + FIG3.lowReplacement + ' of its level before for the low replacement-rate third against ' + FIG3.middleReplacement + ' for the middle; ' + FIG3.highAssets + ' against ' + FIG3.middleAssets + ' by liquid assets',
    'low', 'Not measured by pay itself: those whose benefits replace least of their pay (mostly the better paid, as benefits have a ceiling) and those with the most savings cut less. High 1: the same drop.'],
];
const SAY = {
  food_service: 'restaurants, cafes and takeaways',
  hotels: 'hotels and package holidays',
  arts_sport: 'culture, sport and other recreation services',
};
for (const [k, words] of Object.entries(SAY)) {
  const m = quantile(ratios[k], 0.5);
  effects.push([
    'unemployed_spending_ratio_' + k, 'long_unemployment', 'sector_household_spending', 'ratio', r2(m), r2(quantile(ratios[k], 0.25)), r2(quantile(ratios[k], 0.75)), 'spending of households whose head is out of work on this, against employee households, per adult equivalent', 0, 'HIC|UMC', 'eurostat_hbs_activity',
    'hbs_str_t221 (' + KINDS[k].join('+') + ', unemployed against manual and non-manual workers) times hbs_exp_t131 (PPS per adult equivalent), 2020 or else 2015; median of ' + count(ratios[k]) + ' countries, low and high the middle half',
    'medium', 'Households out of work spend about ' + pct(m) + ' of what employee households spend on ' + words + ', against ' + pct(quantile(ratios.all, 0.5)) + ' of all spending and ' + pct(quantile(ratios.food, 0.5)) + ' of food at home. The poorest fifth spends ' + pct(quantile(poorer[k], 0.5)) + ' of what the middle fifth does on it, at ' + pct(quantile(poorer.all, 0.5)) + ' of all spending. A comparison of different households at one time, not the same people before and after; most of them have been out of work for a while. The cut is large but not total.' + (k === 'hotels' ? ' Countries where too few such households went away to show a number are left out, so the true figure may be lower.' : ''),
  ]);
}
const header = 'effect_id,cause,outcome,form,default,low,high,unit,lag_months,applies_to,source_ids,locator,confidence,note';
writeFileSync('data/effects/spending_drops.csv', [header, ...effects.map(r => r.map(quote).join(','))].join('\n') + '\n');
const sources = [
  ['andersen_cebi_2020', 'How Do Households Respond to Job Loss? Lessons from Multiple High-Frequency Data Sets, Andersen, Jensen, Johannesen, Kreiner, Leth-Petersen and Sheridan, CEBI working paper 12/20, April 2020', 'University of Copenhagen, Center for Economic Behavior and Inequality', URLS.dk, READ, 'quoted for figures; the authors keep all rights'],
  ['kolsrud_iza_2015', 'The Optimal Timing of Unemployment Benefits: Theory and Evidence from Sweden, Kolsrud, Landais, Nilsson and Spinnewijn, IZA discussion paper 9185 (published in the American Economic Review, 2018)', 'IZA Institute of Labor Economics', URLS.se, READ, 'quoted for figures; the authors keep all rights'],
  ['eurostat_hbs_activity', 'Household budget survey: structure of consumption expenditure (hbs_str_t221) and mean consumption expenditure (hbs_exp_t131) by activity and employment status of the reference person; by income quintile (hbs_str_t223, hbs_exp_t133)', 'Eurostat', 'https://ec.europa.eu/eurostat/databrowser/view/hbs_str_t221/default/table', READ, 'Eurostat reuse policy: free with attribution'],
];
writeFileSync('data/sources/spending_drops.csv', ['source_id,title,publisher,url,accessed,licence', ...sources.map(r => r.map(quote).join(','))].join('\n') + '\n');
console.log(effects.map(e => e[0] + ' ' + e[4] + ' (' + e[5] + '..' + e[6] + ')').join('\n'));
console.log('Ganong and Noel, after benefits end against before: ' + Object.entries(gnCut).map(([k, v]) => k + ' ' + pct(v)).join(', '));
console.log('Eurostat medians, unemployed/employees: ' + Object.keys(KINDS).map(k => k + ' ' + r2(quantile(ratios[k], 0.5))).join(', ') + '; poorest/middle fifth: ' + Object.keys(KINDS).map(k => k + ' ' + r2(quantile(poorer[k], 0.5))).join(', '));
await save();
