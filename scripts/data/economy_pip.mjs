// Income shares by tenth of the population and the Gini index from the World Bank Poverty and Inequality Platform (PIP).
// Run: node scripts/data/economy_pip.mjs. Writes data/facts/economy_pip.csv and data/checks/economy_pip.csv.
// Second source for the Gini: the World Development Indicators series SI.POV.GINI (read by economy.mjs into data/raw/economy).
import { readFileSync, writeFileSync, mkdirSync, existsSync } from 'node:fs';
import { execFileSync } from 'node:child_process';

const UA = 'Mozilla/5.0 (compatible; open-data-research/1.0)';
const today = new Date().toISOString().slice(0, 10);
const URL = 'https://api.worldbank.org/pip/v1/pip?country=all&year=MRV&fill_gaps=false&format=json';
const q = (s) => (/[",\n]/.test(s) ? '"' + String(s).replace(/"/g, '""') + '"' : String(s));
mkdirSync('data/raw/economy', { recursive: true });
let text = '';
for (let a = 0; a < 5 && !text; a++) {
  try {
    text = execFileSync('curl', ['-s', '-f', '-m', '120', '-A', UA, URL], { maxBuffer: 1 << 28 }).toString();
  } catch {
    /* retry */
  }
}
if (!text) {
  throw new Error('PIP download failed');
}
writeFileSync('data/raw/economy/pip_mrv.json', text);
/** @type {Record<string, any>[]} */
const all = JSON.parse(text);
const keep = new Set(JSON.parse(readFileSync('data/raw/economy/countries_kept.json', 'utf8')));
// one national row per country: the newest survey
const best = new Map();
for (const r of all) {
  if (r.reporting_level !== 'national' || !keep.has(r.country_code) || r.decile1 === null || r.decile1 === undefined) {
    continue;
  }
  const o = best.get(r.country_code);
  if (!o || r.reporting_year > o.reporting_year) {
    best.set(r.country_code, r);
  }
}
// WDI Gini (percent) as the second source
const wdi = new Map();
const wdiFile = 'data/raw/economy/SI.POV.GINI.json';
if (existsSync(wdiFile)) {
  for (const d of JSON.parse(readFileSync(wdiFile, 'utf8')).data) {
    if (d.value !== null) {
      wdi.set((d.countryiso3code || d.country.id) + '|' + d.date, d.value / 100);
    }
  }
}
const oecdCons = new Set(
  existsSync('data/facts/economy_bands.csv')
    ? readFileSync('data/facts/economy_bands.csv', 'utf8')
        .split('\n')
        .filter((l) => l.includes(',consumption_share_by_band,'))
        .map((l) => l.split(',')[0])
    : [],
);
const facts = [];
const checks = [];
const H = 'iso3,indicator,category,check,second_source_id,second_value,difference_pct,result,checked_by,checked_on,note';
for (const [iso, r] of [...best].sort()) {
  const y = r.reporting_year;
  const kind = r.welfare_type; // income or consumption
  const loc = 'PIP pip endpoint, survey ' + r.survey_acronym + ' ' + r.survey_year + ', welfare_type=' + kind;
  const age = Number(today.slice(0, 4)) - y;
  // An old survey stays, with its age said: the platform has no newer one, and no other source with tenths of the population could be read (task of 2026-12-29).
  const old = age > 10 ? '. The newest survey with tenths of the population is from ' + y + ', ' + age + ' years old: it may no longer show how income is shared today' : '';
  const note = (kind === 'consumption' ? 'Survey measures consumption, not income: poor people spend almost all they get, so shares are more equal than income shares would be' : 'Survey measures income') + old;
  let sum = 0;
  for (let i = 1; i <= 10; i++) {
    const v = r['decile' + i];
    sum += v;
    facts.push([iso, 'income_share_by_band', 'd' + i, +v.toFixed(6), 'share', y, 'wb_pip', loc + '; decile' + i, 'measured', '', note].map(q).join(','));
  }
  if (kind === 'consumption' && !oecdCons.has(iso)) {
    // the survey measured spending, so these are the shares of household spending by tenth (better than a median of other countries)
    for (let i = 1; i <= 10; i++) {
      facts.push([iso, 'consumption_share_by_band', 'd' + i, +r['decile' + i].toFixed(6), 'share', y, 'wb_pip', loc + '; decile' + i + ' of consumption', 'measured', '', 'The survey measures consumption, so this is the share of household spending of each tenth, ranked by spending' + old].map(q).join(','));
    }
    checks.push([iso, 'consumption_share_by_band', 'd1', 'second_source', '', '', '', 'no_second_source', 'job-shock-research-2', today, 'Only the PIP survey was read'].map(q).join(','));
  }
  facts.push([iso, 'gini', '', +r.gini.toFixed(6), 'share', y, 'wb_pip', loc + '; gini', 'measured', '', note].map(q).join(','));
  checks.push([iso, 'income_share_by_band', 'd10', 'total', '', +sum.toFixed(5), ((sum - 1) * 100).toFixed(3), Math.abs(sum - 1) < 0.005 ? 'agrees' : 'differs_open', 'job-shock-research-2', today, 'The ten shares add up to 1'].map(q).join(','));
  const w = wdi.get(iso + '|' + y);
  if (w === undefined) {
    checks.push([iso, 'gini', '', 'second_source', 'wb_wdi_2', '', '', 'no_second_source', 'job-shock-research-2', today, 'WDI SI.POV.GINI has no value for this country and year'].map(q).join(','));
  } else {
    const d = w - r.gini;
    checks.push([iso, 'gini', '', 'second_source', 'wb_wdi_2', +w.toFixed(6), (d * 100).toFixed(3), Math.abs(d) < 0.005 ? 'agrees' : 'differs_open', 'job-shock-research-2', today,
      'WDI SI.POV.GINI is published from the same platform, so this is a re-read of the same survey, not an independent source'].map(q).join(','));
  }
  checks.push([iso, 'income_share_by_band', 'd1', 'range', '', '', '', r.decile1 >= 0 && r.decile10 <= 0.7 && r.decile1 <= r.decile10 ? 'agrees' : 'differs_open', 'job-shock-research-2', today, 'Poorest tenth between 0 and richest tenth; richest tenth at most 0.7'].map(q).join(','));
}
writeFileSync('data/facts/economy_pip.csv', 'iso3,indicator,category,value,unit,year,source_id,locator,quality,method_id,note\n' + facts.join('\n') + '\n');
writeFileSync('data/checks/economy_pip.csv', H + '\n' + checks.join('\n') + '\n');
console.log('pip countries', best.size);
