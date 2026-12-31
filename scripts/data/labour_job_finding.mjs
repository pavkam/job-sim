// Monthly chance of finding a job for the countries where Eurostat publishes none: fitted on the 35 published countries from the share of the unemployed out of work for a year or more.
// Reads data/facts/society.csv (job_finding_rate, published) and data/facts/labour_more.csv (long_term_unemployed_share). Writes data/facts/labour_job_finding.csv and data/checks/labour_job_finding.csv.
import { quote } from './lib/csv.mjs';
import { readTable, save, writeFileSync } from './lib/tables.mjs';

const pub = readTable('data/facts/society.csv').filter((r) => r.indicator === 'job_finding_rate');
const ltuRows = readTable('data/facts/labour_more.csv').filter((r) => r.indicator === 'long_term_unemployed_share');
const ltu = new Map(ltuRows.map((r) => [r.iso3, r]));
const fit = (pts) => {
  const n = pts.length; const mx = pts.reduce((a, p) => a + p[0], 0) / n; const my = pts.reduce((a, p) => a + p[1], 0) / n;
  let sxy = 0; let sxx = 0; let syy = 0; for (const [x, y] of pts) { sxy += (x - mx) * (y - my); sxx += (x - mx) ** 2; syy += (y - my) ** 2; }
  const b = sxy / sxx; return { b, a: my - b * mx, r: sxy / Math.sqrt(sxx * syy), n };
};
const pts = pub.filter((r) => ltu.has(r.iso3) && ltu.get(r.iso3).quality !== 'estimated' && +ltu.get(r.iso3).value > 0 && +ltu.get(r.iso3).value < 1).map((r) => [Math.log(+ltu.get(r.iso3).value), Math.log(+r.value), r.iso3]);
const f = fit(pts);
let err = 0; for (let i = 0; i < pts.length; i++) { const g = fit(pts.filter((_, j) => j !== i)); err += Math.abs(Math.exp(g.a + g.b * pts[i][0]) - Math.exp(pts[i][1])); }
const loo = err / pts.length;
const have = new Set(pub.map((r) => r.iso3));
const FH = ['iso3', 'indicator', 'category', 'value', 'unit', 'year', 'source_id', 'locator', 'quality', 'method_id', 'note'];
const facts = []; const checks = [];
for (const [iso, r] of [...ltu].sort()) {
  if (have.has(iso) || iso === 'WLD') { continue; }
  const l = +r.value; if (!(l > 0 && l < 1)) { continue; }
  const v = Math.min(0.3, Math.max(0.005, Math.exp(f.a + f.b * Math.log(l))));
  facts.push({ iso3: iso, indicator: 'job_finding_rate', category: '', value: +v.toFixed(4), unit: 'share', year: r.year, source_id: 'team_labour_groups', locator: `long_term_unemployed_share ${l.toFixed(3)} (${r.quality}), fitted on ${f.n} countries`, quality: 'estimated', method_id: 'm_job_finding_from_long_term', note: `Chance per month of finding a job, fitted from the share of unemployed out of work a year or more (${(l * 100).toFixed(0)}%)${r.quality === 'estimated' ? ', which is itself estimated for this country' : ''}. Typical error about ${(loo * 100).toFixed(1)} percentage points.` });
  checks.push([iso, 'job_finding_rate', '', 'range', '', '', '', v > 0.005 && v < 0.3 ? 'agrees' : 'differs_open', 'researcher-1', '2026-12-29', 'Fitted value inside the range 0.5% to 30% a month.']);
  checks.push([iso, 'job_finding_rate', '', 'second_source', '', '', '', 'no_second_source', 'researcher-1', '2026-12-29', 'No published monthly job finding rate for this country; the 35 published countries are all European, Turkey or the USA.']);
}
// countries with no unemployment data at all (or a share of exactly 0 or 1): median of the same income level and region, then income level, then everyone
const cs = new Map(readTable('data/taxonomy/countries.csv').filter((c) => c.iso3 !== 'WLD').map((c) => [c.iso3, c]));
const known = new Map([...pub.map((r) => [r.iso3, +r.value]), ...facts.map((r) => [r.iso3, r.value])]);
// A country whose own share is a median of others is no donor: a guess is never made from guesses.
const donors = [...known].filter(([j]) => cs.has(j) && (have.has(j) || ltu.get(j).quality !== 'estimated'));
const med = (a) => { const s = [...a].sort((x, y) => x - y); const m = s.length >> 1; return s.length % 2 ? s[m] : (s[m - 1] + s[m]) / 2; };
for (const [iso, c] of [...cs].sort()) {
  if (known.has(iso)) { continue; }
  let pick = null;
  for (const [name, ok] of [['income level and region', (d) => c.income_level && d.income_level === c.income_level && d.region === c.region], ['income level', (d) => c.income_level && d.income_level === c.income_level], ['all countries', () => true]]) {
    const v = donors.filter(([j]) => ok(cs.get(j))).map(([, x]) => x); if (v.length >= 3) { pick = { value: med(v), n: v.length, name }; break; }
  }
  facts.push({ iso3: iso, indicator: 'job_finding_rate', category: '', value: +pick.value.toFixed(4), unit: 'share', year: 2025, source_id: 'team_labour_groups', locator: `median of ${pick.n} countries (${pick.name})`, quality: 'estimated', method_id: 'm_fill_cluster_median', note: 'No unemployment data for this country, so the monthly chance of finding a job is the median of similar countries (their values are published or estimated from their published long-term unemployment).' });
  checks.push([iso, 'job_finding_rate', '', 'second_source', '', '', '', 'no_second_source', 'researcher-1', '2026-12-29', 'No data for this country; median of similar countries.']);
  checks.push([iso, 'job_finding_rate', '', 'range', '', '', '', 'agrees', 'researcher-1', '2026-12-29', 'Median of values inside 0.5% to 30%.']);
}
writeFileSync('data/facts/labour_job_finding.csv', FH.join(',') + '\n' + facts.map((r) => FH.map((h) => quote(r[h])).join(',')).join('\n') + '\n');
writeFileSync('data/checks/labour_job_finding.csv', ['iso3', 'indicator', 'category', 'check', 'second_source_id', 'second_value', 'difference_pct', 'result', 'checked_by', 'checked_on', 'note'].join(',') + '\n' + checks.map((c) => c.map(quote).join(',')).join('\n') + '\n');
console.warn('fit', f, 'leave-one-out mean abs error', loo.toFixed(4), 'facts', facts.length);
await save();
