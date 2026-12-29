/**
 * How fast new technology spreads: years from use by 1 in 10 to use by half, from the record of US households
 * (Comin and Hobijn and others, as published by Our World in Data), with what is known about AI and robots in firms.
 * Writes data/effects/labour_uptake.csv. Run: node scripts/data/labour_uptake.mjs  (RESUME=1 reuses data/raw/uptake/)
 */
import { existsSync } from 'node:fs';
import { mkdir, readFile, writeFile } from 'node:fs/promises';

const RAW = 'data/raw/uptake';
const UA = 'Mozilla/5.0 (compatible; open-data-research/1.0)';
const URL = 'https://ourworldindata.org/grapher/technology-adoption-by-households-in-the-united-states.csv?v=1&csvType=full&useColumnShortNames=true';

await mkdir(RAW, { recursive: true });
const file = RAW + '/owid_us_households.csv';
if (!(process.env.RESUME && existsSync(file))) {
  const res = await fetch(URL, { headers: { 'User-Agent': UA } });
  if (!res.ok) {
    throw new Error(URL + ': ' + res.status);
  }
  await writeFile(file, await res.text());
}
const lines = (await readFile(file, 'utf8')).trim().split(/\r?\n/);
if (lines[0] !== 'entity,year,technology_diffusion__comin_and_hobijn__2004__and_others') {
  throw new Error('OWID: the columns changed: ' + lines[0]);
}
const series = {};
for (const line of lines.slice(1)) {
  const [entity, year, value] = line.split(',');
  (series[entity] ??= []).push([Number(year), Number(value)]);
}
/** The year a series first reaches a level, between two observed years in a straight line. */
function reaches(points, level) {
  points.sort((a, b) => a[0] - b[0]);
  if (points[0][1] > level) {
    return null;
  }
  if (points[0][1] === level) {
    return points[0][0];
  }
  for (let i = 1; i < points.length; i++) {
    const [[y0, v0], [y1, v1]] = [points[i - 1], points[i]];
    if (v0 < level && v1 >= level) {
      return y0 + ((level - v0) / (v1 - v0)) * (y1 - y0);
    }
  }
  return null;
}
const spread = Object.entries(series)
  .map(([name, points]) => ({ name, start: reaches(points, 10), half: reaches(points, 50) }))
  .filter((t) => t.start !== null && t.half !== null)
  .map((t) => ({ ...t, years: Math.round((t.half - t.start) * 10) / 10 }))
  .sort((a, b) => a.years - b.years);
const quantile = (list, p) => {
  const s = [...list].sort((a, b) => a - b);
  const i = (s.length - 1) * p;
  return Math.round((s[Math.floor(i)] + (s[Math.ceil(i)] - s[Math.floor(i)]) * (i - Math.floor(i))) * 10) / 10;
};
const recent = spread.filter((t) => t.start >= 1980);
const all = spread.map((t) => t.years);
const [allLow, allMid, allHigh] = [0.25, 0.5, 0.75].map((p) => quantile(all, p));
const recentYears = recent.map((t) => t.years);
if (recent.length < 5 || spread.length < 20) {
  throw new Error('OWID: only ' + spread.length + ' technologies reach half, ' + recent.length + ' since 1980');
}
const list = (ts) => ts.map((t) => t.name.toLowerCase() + ' ' + t.years).join(', ');
console.log('Since 1980: ' + list(recent));
console.log('All ' + spread.length + ': ' + list(spread));

const q = (s) => '"' + String(s).replaceAll('"', '""') + '"';
const OWID = 'owid_us_tech_adoption';
const EFFECTS = [
  ['use_half_years', 'new_technology', 'technology_use', 'years', quantile(recentYears, 0.5), Math.min(...recentYears), Math.max(...recentYears), 'years from 10% to 50% use', 0, 'WLD', OWID + '|comin_hobijn_2010|bick_blandin_deming_2024|census_ces_wp_26_25', 'Our calculation (scripts/data/labour_uptake.mjs): Our World in Data, technology-adoption-by-households-in-the-united-states (Comin and Hobijn 2004 and others), the year US household use first reached 10% and 50%, straight line between observed years; the ' + recent.length + ' technologies that reached 10% in 1980 or later: ' + list(recent), 'medium', 'Default the middle of the technologies since 1980, low and high the fastest and slowest of them. Over all ' + spread.length + ' technologies since 1885 the middle is ' + allMid + ' years and the middle half ' + allLow + ' to ' + allHigh + '; Comin and Hobijn (AER 2010 abstract) find over 166 countries that newer technologies are taken up faster than old ones. Generative AI went faster for people: 39.5% of US adults used it after two years, against 20% for the internet after two years (Bick, Blandin and Deming, PDF p. 2). Firms are slower: 18% of US firms used AI in a business function in November 2025 to January 2026, 32% weighted by employment (Census CES-WP-26-25 abstract). Mostly US households; a few rows are firms (container ports, RTGS payment systems of central banks). Poorer countries take up new technology later.'],
  ['robots_half_years', 'new_technology', 'technology_use', 'years', allHigh, Math.max(...recentYears), Math.max(...all), 'years from 10% to 50% use, for robots that do work by hand', 0, 'WLD', OWID + '|census_abs_2018_tech', 'Our estimate (scripts/data/labour_uptake.mjs) from the same US record: default the slow quarter of all ' + spread.length + ' technologies, low the slowest since 1980, high the slowest of all (' + spread.at(-1).name.toLowerCase() + '). Census, Annual Business Survey 2018 results (2020 slides, PDF p. 16): robotics used by 1.0% of US firms, 6.8% weighted by employment', 'low', 'A guess by a stated rule: robots are machines bought by firms and fitted to each workplace, and in 2018 they were in 1% of US firms, so they spread like the slow household machines, not like software. No study measures years to half for robots that work outside a factory cell.'],
  ['ai_use_firms_start', 'new_technology', 'technology_use', 'share', 0.32, 0.18, 0.41, 'share of work in firms that already use AI', 0, 'USA', 'census_ces_wp_26_25|census_btos_ai_2026', 'Census CES-WP-26-25 abstract (BTOS AI supplement, November 2025 to January 2026): 18% of firms used AI in a business function, 32% weighted by employment; in 41% of firms weighted by employment, workers use AI in work-related tasks. Census story of May 2026: 17% to 20% from December 2025 to May 2026, 37% of firms with 250 or more employees', 'medium', 'Where the spread of AI stands today in the US, as the start of the curve. Default weighted by employment, because jobs are what the model counts; low counts firms; high counts firms where workers use it, also without the firm adopting it. AI-related cuts of employment were rare: 2% of firms.'],
];
await writeFile('data/effects/labour_uptake.csv', 'effect_id,cause,outcome,form,default,low,high,unit,lag_months,applies_to,source_ids,locator,confidence,note\n' + EFFECTS.map((e) => e.map((v, i) => ([7, 11, 13].includes(i) ? q(v) : v)).join(',')).join('\n') + '\n');
console.log(EFFECTS.map((e) => e[0] + ' ' + e[4] + ' (' + e[5] + '-' + e[6] + ')').join('\n'));
