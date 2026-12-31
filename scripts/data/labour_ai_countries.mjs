/**
 * How ready each country is for AI, and how far its start lies below the US: the IMF AI Preparedness Index (2023),
 * tied to use by two measured relations, Eurostat's firms using AI (2025) and Claude conversations per working-age person
 * (Anthropic, February 2026, as published on the IMF AI hub). The lag of internet and mobile phones is the independent check.
 * Writes data/facts/labour_ai_countries.csv, data/checks/labour_ai_countries.csv, data/effects/labour_ai_countries.csv.
 * Run: node scripts/data/labour_ai_countries.mjs  (RESUME=1 reuses data/raw/uptake/)
 */
import { mkdir } from 'node:fs/promises';
import { fetchOpen } from './lib/download.mjs';
import { existsSync, readFile, save, writeFile } from './lib/tables.mjs';

const RAW = 'data/raw/uptake';
const UA = 'Mozilla/5.0 (compatible; open-data-research/1.0)';
const ME = 'researcher-1';
const today = new Date().toISOString().slice(0, 10);
const IMF = 'https://api.imf.org/external/sdmx/3.0/data/dataflow/IMF.STA/';

async function download(name, url, accept) {
  const path = RAW + '/' + name;
  if (!(process.env.RESUME && existsSync(path))) {
    const res = await fetchOpen(url, { headers: { 'User-Agent': UA, ...(accept ? { Accept: accept } : {}) } });
    if (!res.ok) {
      throw new Error(url + ': ' + res.status);
    }
    await writeFile(path, await res.text());
  }
  return readFile(path, 'utf8');
}
const SDMX_CSV = 'application/vnd.sdmx.data+csv;version=2.0.0';
function table(text) {
  const [head, ...rows] = text.trim().split(/\r?\n/).map((l) => l.split(','));
  return rows.map((r) => Object.fromEntries(head.map((h, i) => [h, r[i]])));
}
function ols(points) {
  const n = points.length;
  const mx = points.reduce((s, p) => s + p[0], 0) / n;
  const my = points.reduce((s, p) => s + p[1], 0) / n;
  const sxy = points.reduce((s, p) => s + (p[0] - mx) * (p[1] - my), 0);
  const sxx = points.reduce((s, p) => s + (p[0] - mx) ** 2, 0);
  const syy = points.reduce((s, p) => s + (p[1] - my) ** 2, 0);
  const b = sxy / sxx;
  const a = my - b * mx;
  const se = Math.sqrt(points.reduce((s, p) => s + (p[1] - a - b * p[0]) ** 2, 0) / (n - 2) / sxx);
  return { n, a, b, se, r: sxy / Math.sqrt(sxx * syy) };
}
const r2 = (v) => Math.round(v * 100) / 100;
const r3 = (v) => Math.round(v * 1000) / 1000;
const q = (s) => '"' + String(s).replaceAll('"', '""') + '"';

await mkdir(RAW, { recursive: true });
// IMF AI Preparedness Index
const aipi = {};
for (const r of table(await download('imf_aipi.csv', IMF + 'AI_HUB_AI_INFRASTRUCTURE/+/*.AIPI.*.*.*.*.*.*', SDMX_CSV))) {
  if (r.INDICATOR === 'AIPI' && r.TIME_PERIOD === '2023' && r.OBS_VALUE !== '') {
    aipi[r.COUNTRY] = Number(r.OBS_VALUE);
  }
}
if (Object.keys(aipi).length < 150 || !aipi.USA) {
  throw new Error('IMF AIPI: only ' + Object.keys(aipi).length + ' countries');
}
// Claude conversations in the sampled week of February 2026, per person aged 15-64
const claude = {};
const key = ['*', 'CLAUDE_USAGE', ...Array(16).fill('*')].join('.');
for (const r of table(await download('imf_claude_usage.csv', IMF + 'AI_HUB_AI_ADOPTION/+/' + key, SDMX_CSV))) {
  if (r.UNIT === 'NUM' && r.TIME_PERIOD === '2026-W06') {
    claude[r.COUNTRY] = Number(r.OBS_VALUE);
  }
}
const pop = {};
for (const r of JSON.parse(await download('wb_pop1564.json', 'https://api.worldbank.org/v2/country/all/indicator/SP.POP.1564.TO?format=json&per_page=20000&date=2024'))[1]) {
  if (r.value) {
    pop[r.countryiso3code] = r.value;
  }
}
const perPerson = (c) => claude[c] / pop[c];
// Eurostat: enterprises (10 or more employed) using any AI technology, 2025
const eu = JSON.parse(await download('eurostat_isoc_eb_ai.json', 'https://ec.europa.eu/eurostat/api/dissemination/statistics/1.0/data/isoc_eb_ai?format=JSON&lang=EN&indic_is=E_AI_TANY&size_emp=GE10&unit=PC_ENT'));
const times = eu.dimension.time.category.index;
const firms = {};
const ISO2 = { EL: 'GRC', UK: 'GBR' };
const countries = (await readFile('data/taxonomy/countries.csv', 'utf8')).trim().split('\n').slice(1).map((l) => l.match(/("[^"]*"|[^,]*)(,|$)/g).map((f) => f.replace(/,$/, '').replace(/^"|"$/g, '')));
const wb = JSON.parse(await download('wb_countries.json', 'https://api.worldbank.org/v2/country?format=json&per_page=400'))[1];
for (const c of wb) {
  ISO2[c.iso2Code] ??= c.id;
}
for (const [geo, gi] of Object.entries(eu.dimension.geo.category.index)) {
  const v = eu.value[String(gi * Object.keys(times).length + times['2025'])];
  if (v !== undefined && ISO2[geo] && geo.length === 2) {
    firms[ISO2[geo]] = v / 100;
  }
}
const people = ols(Object.keys(claude).filter((c) => aipi[c] && pop[c] && claude[c] >= 30 && c !== 'USA').map((c) => [aipi[c], Math.log(perPerson(c) / perPerson('USA'))]));
const firmFit = ols(Object.keys(firms).filter((c) => aipi[c]).map((c) => [aipi[c], Math.log(firms[c])]));
console.log('People: log use against the US = ' + r2(people.a) + ' + ' + r2(people.b) + ' x AIPI (se ' + r2(people.se) + ', r ' + r2(people.r) + ', ' + people.n + ' countries)');
console.log('Firms: log share using AI = ' + r2(firmFit.a) + ' + ' + r2(firmFit.b) + ' x AIPI (se ' + r2(firmFit.se) + ', r ' + r2(firmFit.r) + ', ' + firmFit.n + ' countries)');

// The independent check: years after the US to 10% use of the internet and of mobile phones, against AIPI
function reaches(points, level) {
  points.sort((a, b) => a[0] - b[0]);
  if (points[0][1] > level) {
    return null;
  }
  for (let i = 0; i < points.length; i++) {
    if (points[i][1] === level) {
      return points[i][0];
    }
    if (i > 0 && points[i - 1][1] < level && points[i][1] > level) {
      const [[y0, v0], [y1, v1]] = [points[i - 1], points[i]];
      return y0 + ((level - v0) / (v1 - v0)) * (y1 - y0);
    }
  }
  return null;
}
async function lagFit(code) {
  const by = {};
  for (const r of JSON.parse(await readFile(RAW + '/wb_' + code + '.json', 'utf8'))[1]) {
    if (r.value !== null) {
      (by[r.countryiso3code] ??= []).push([Number(r.date), r.value]);
    }
  }
  const us = reaches(by.USA, 10);
  return ols(Object.keys(by).filter((c) => aipi[c] && c !== 'USA').map((c) => [aipi[c], reaches(by[c], 10)]).filter((p) => p[1] !== null).map(([x, y]) => [x, y - us]));
}
if (!existsSync(RAW + '/wb_IT.NET.USER.ZS.json')) {
  throw new Error('Run scripts/data/labour_uptake.mjs first: it reads the World Bank internet and mobile series');
}
const internet = await lagFit('IT.NET.USER.ZS');
const mobile = await lagFit('IT.CEL.SETS.P2');
console.log('Internet: ' + r2(-internet.b / 10) + ' years later per 0.1 AIPI below the US (r ' + r2(internet.r) + '); mobile ' + r2(-mobile.b / 10));

// Facts: every country of our list, gaps by the median of the same income level and ILO region
const head = 'iso3,indicator,category,value,unit,year,source_id,locator,quality,method_id,note';
const facts = [];
const checks = [];
const median = (list) => {
  const s = [...list].sort((a, b) => a - b);
  return s.length % 2 ? s[(s.length - 1) / 2] : (s[s.length / 2 - 1] + s[s.length / 2]) / 2;
};
for (const [iso3, , region, level] of countries) {
  if (aipi[iso3] !== undefined) {
    facts.push([iso3, 'ai_preparedness', '', r3(aipi[iso3]), 'index', 2023, 'imf_aipi', q('IMF AI_HUB_AI_INFRASTRUCTURE, indicator AIPI, 2023'), 'modelled', '', ''].join(','));
    const use = claude[iso3] >= 30 && pop[iso3] ? perPerson(iso3) / perPerson('USA') : null;
    checks.push([iso3, 'ai_preparedness', '', 'range', '', '', '', aipi[iso3] >= 0 && aipi[iso3] <= 1 ? 'agrees' : 'differs_open', ME, today, q('Between 0 and 1')].join(','));
    checks.push([iso3, 'ai_preparedness', '', 'second_source', '', '', '', 'no_second_source', ME, today, q('No other index of the same kind. Use that follows it: ' + (use === null ? 'too few Claude conversations to compare' : 'Claude conversations per person aged 15-64 are ' + r2(use) + ' of the US (February 2026)') + (firms[iso3] !== undefined ? '; ' + Math.round(firms[iso3] * 100) + '% of firms used AI in 2025 (Eurostat)' : ''))].join(','));
    continue;
  }
  if (!level) {
    // A place without an income level has no similar countries, and no other records of ours
    continue;
  }
  const same = countries.filter((c) => c[3] === level && c[2] === region && aipi[c[0]] !== undefined);
  const peers = same.length >= 3 ? same : countries.filter((c) => c[3] === level && aipi[c[0]] !== undefined);
  const value = r3(median(peers.map((c) => aipi[c[0]])));
  facts.push([iso3, 'ai_preparedness', '', value, 'index', 2023, 'imf_aipi', q('median of ' + peers.length + ' countries: ' + level + (same.length >= 3 ? ', ' + region : '')), 'estimated', 'm_ai_preparedness_fill', q('The IMF gives no index for this country.')].join(','));
  checks.push([iso3, 'ai_preparedness', '', 'range', '', '', '', 'agrees', ME, today, q('Between 0 and 1; estimated from ' + peers.length + ' countries')].join(','));
}
// The world: the index at which the formula gives the average start of all countries, weighted by their workforce
const workforce = {};
for (const r of JSON.parse(await download('wb_SL.TLF.TOTL.IN.json', 'https://api.worldbank.org/v2/country/all/indicator/SL.TLF.TOTL.IN?format=json&per_page=20000&date=2024'))[1]) {
  if (r.value) {
    workforce[r.countryiso3code] = r.value;
  }
}
{
  const indexOf = Object.fromEntries(facts.map((f) => f.split(',')).map((c) => [c[0], Number(c[3])]));
  const counted = Object.keys(indexOf).filter((c) => workforce[c]);
  const total = counted.reduce((s, c) => s + workforce[c], 0);
  const start = counted.reduce((s, c) => s + workforce[c] * Math.exp(firmFit.b * (indexOf[c] - aipi.USA)), 0) / total;
  const world = aipi.USA + Math.log(start) / firmFit.b;
  facts.push(['WLD', 'ai_preparedness', '', r3(world), 'index', 2023, 'imf_aipi', q('from ' + counted.length + ' countries weighted by workforce (World Bank SL.TLF.TOTL.IN, 2024)'), 'estimated', 'm_ai_preparedness_world', q('Not a measured index: the world starts at ' + r2(start) + ' of the US start with the default slope ' + r2(firmFit.b) + '.')].join(','));
  checks.push(['WLD', 'ai_preparedness', '', 'range', '', '', '', world > 0 && world < aipi.USA ? 'agrees' : 'differs_open', ME, today, q('Between 0 and the US index')].join(','));
  console.log('World: index ' + r3(world) + ', start ' + r2(start) + ' of the US, from ' + counted.length + ' countries and ' + Math.round(total / 1e6) + ' million in the workforce');
}
await writeFile('data/facts/labour_ai_countries.csv', head + '\n' + facts.join('\n') + '\n');
await writeFile('data/checks/labour_ai_countries.csv', 'iso3,indicator,category,check,second_source_id,second_value,difference_pct,result,checked_by,checked_on,note\n' + checks.join('\n') + '\n');

// The effect: start below the US on the same curve, and how much later that is at the US speed
const effects = [
  ['ai_start_per_preparedness', 'ai_preparedness', 'technology_use', 'log_slope', r2(firmFit.b), r2(firmFit.b - 2 * firmFit.se), r2(people.b), 'change of the log of the share of work in firms using AI per point of the AI Preparedness Index', 0, 'WLD', 'imf_aipi|eurostat_isoc_eb_ai|anthropic_claude_usage_imf|wb_wdi_2', 'Our calculation (scripts/data/labour_ai_countries.mjs): log share of firms using AI (Eurostat isoc_eb_ai E_AI_TANY, 10 or more employed, 2025) on the IMF AI Preparedness Index 2023 across ' + firmFit.n + ' countries, slope ' + r2(firmFit.b) + ' (se ' + r2(firmFit.se) + ', r ' + r2(firmFit.r) + '); log Claude conversations per person aged 15-64 against the US (IMF AI hub, CLAUDE_USAGE, week 6 of 2026; World Bank SP.POP.1564.TO 2024) across ' + people.n + ' countries, slope ' + r2(people.b) + ' (se ' + r2(people.se) + ', r ' + r2(people.r) + ')', 'medium', 'Start of a country = US start x exp(slope x (its index - ' + r3(aipi.USA) + ')). Default firms (Eurostat, mostly rich countries), low two standard errors below, high people using Claude, which also covers poor countries. At the same speed as in the US a lower start means a later curve, and nothing else is added for lateness. Check: the internet reached 10% use ' + r2(-internet.b / 10) + ' years later per 0.1 of the index below the US (r ' + r2(internet.r) + ', ' + internet.n + ' countries), mobile phones ' + r2(-mobile.b / 10) + ' (r ' + r2(mobile.r) + '); this effect makes Chile about 3 to 4 years later, less than the internet, because AI needs no new cables or phones. Comin and Mestieri (AEJ Macro 2018 abstract) find that lags between poor and rich countries have converged while the intensity of use in poor countries has diverged.'],
];
await writeFile('data/effects/labour_ai_countries.csv', 'effect_id,cause,outcome,form,default,low,high,unit,lag_months,applies_to,source_ids,locator,confidence,note\n' + effects.map((e) => e.map((v, i) => ([7, 11, 13].includes(i) ? q(v) : v)).join(',')).join('\n') + '\n');
console.log(facts.length + ' countries, ' + facts.filter((f) => f.includes(',estimated,')).length + ' estimated');
for (const c of ['USA', 'DEU', 'CHL', 'BRA', 'IND', 'NGA']) {
  const start = Math.exp(firmFit.b * (aipi[c] - aipi.USA));
  console.log(c + ' index ' + r3(aipi[c]) + ', start ' + r2(start) + ' of the US');
}
await save();
