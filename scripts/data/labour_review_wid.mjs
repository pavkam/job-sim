// Second source for income_share_by_band (task 222c): WID pre-tax national income shares by tenth, nearest year to ours (within 5 years).
// Needs data/raw/wid/sptinc_deciles.csv from scripts/data/wid_extract.py. Writes data/checks/review_c_income_shares_wid.csv.
import { writeFileSync, readdirSync, readFileSync } from 'node:fs';
import { readTable, quote } from './lib/csv.mjs';

const wid = readTable('data/raw/wid/sptinc_deciles.csv');
const names = new Map(readFileSync('data/raw/wid/WID_countries.csv', 'utf8').split('\n').slice(1).map((l) => l.split(';')).filter((c) => c.length > 2).map((c) => [c[0], [c[1], c[2]]]));
const ours = readTable('data/taxonomy/countries.csv').filter((c) => c.iso3 !== 'WLD');
const norm = (s) => s.toLowerCase().replace(/^the /, '').replace(/[^a-z]/g, '');
const alias = { XKX: 'XK', COD: 'CD', COG: 'CG', CIV: 'CI', KOR: 'KR', PRK: 'KP', MKD: 'MK', CZE: 'CZ', TUR: 'TR', RUS: 'RU', IRN: 'IR', LAO: 'LA', VNM: 'VN', SYR: 'SY', BOL: 'BO', VEN: 'VE', TZA: 'TZ', MDA: 'MD', PSE: 'PS' };
const a2of = new Map();
for (const c of ours) { if (alias[c.iso3]) { a2of.set(c.iso3, alias[c.iso3]); continue; } const n = norm(c.name); for (const [a2, [t, s]] of names) { if (norm(t) === n || norm(s) === n) { a2of.set(c.iso3, a2); break; } } }
const byA2 = new Map(); for (const r of wid) { const k = r.alpha2 + '|' + r.year; (byA2.get(k) ?? byA2.set(k, new Map()).get(k)).set(r.percentile, +r.value); }
const years = new Map(); for (const k of byA2.keys()) { const [a, y] = k.split('|'); (years.get(a) ?? years.set(a, []).get(a)).push(+y); }
const facts = readdirSync('data/facts').flatMap((f) => (/^economy/.test(f) ? readTable('data/facts/' + f) : [])).filter((r) => r.indicator === 'income_share_by_band');
const CH = ['iso3', 'indicator', 'category', 'check', 'second_source_id', 'second_value', 'difference_pct', 'result', 'checked_by', 'checked_on', 'note'];
const pass = []; const rows = []; const res = { agrees: 0, differs_explained: 0, differs_open: 0, none: 0 };
for (const c of ours) {
  const f = facts.filter((r) => r.iso3 === c.iso3); const d10 = f.find((r) => r.category === 'd10'); if (!d10) { continue; }
  const measured = d10.quality === 'measured'; const a2 = a2of.get(c.iso3); const ys = years.get(a2);
  if (!ys) { res.none++; rows.push([c.iso3, 'income_share_by_band', '', 'second_source', '', '', '', 'no_second_source', 'job-shock-research', '2026-12-29', 'WID has no income distribution for this country.']); continue; }
  const y = ys.reduce((b, v) => (Math.abs(v - +d10.year) < Math.abs(b - +d10.year) ? v : b)); if (Math.abs(y - +d10.year) > 5) { res.none++; rows.push([c.iso3, 'income_share_by_band', '', 'second_source', '', '', '', 'no_second_source', 'job-shock-research', '2026-12-29', 'WID has no figure within five years of ours (' + y + ' against ' + d10.year + ').']); continue; }
  const w = byA2.get(a2 + '|' + y); const top = w.get('p90p100') ?? NaN; const bottomHalf = ['p0p10', 'p10p20', 'p20p30', 'p30p40', 'p40p50'].reduce((a, p) => a + (w.get(p) ?? NaN), 0);
  if (!Number.isFinite(top)) { res.none++; continue; }
  const oursTop = +d10.value; const oursBottom = f.filter((r) => ['d1', 'd2', 'd3', 'd4', 'd5'].includes(r.category)).reduce((a, r) => a + +r.value, 0);
  const diff = (oursTop / top - 1) * 100; const kind = !measured ? 'estimated' : /welfare_type=consumption/.test(d10.locator) ? 'consumption' : 'income';
  pass.push({ iso3: c.iso3, d10, y, top, oursTop, oursBottom, bottomHalf, diff, kind });
}
// Our shares come from household surveys (spending or disposable income); WID shows pre-tax national income with tax data for the richest. They differ everywhere by a similar amount, so the check is whether a country sits near the typical gap of its kind.
const medianRatio = {};
for (const k of ['estimated', 'consumption', 'income']) { const r = pass.filter((p) => p.kind === k).map((p) => p.oursTop / p.top).sort((x, y) => x - y); medianRatio[k] = r[r.length >> 1]; }
for (const p of pass) {
  const rel = (p.oursTop / p.top) / medianRatio[p.kind] - 1;
  const gap = `Top tenth of income: ours ${p.oursTop.toFixed(3)} (${p.d10.year}), WID pre-tax national income ${p.top.toFixed(3)} (${p.y}); poorest half ours ${p.oursBottom.toFixed(3)}, WID ${p.bottomHalf.toFixed(3)}.`;
  let result; let why;
  if (Math.abs(p.diff) <= 15) { result = 'agrees'; why = 'Top tenth within 15% of WID.'; }
  else if (Math.abs(rel) <= 0.25) { result = 'differs_explained'; why = `Different concept: ${p.kind === 'consumption' ? 'our survey measures household spending, which is more equal than income' : p.kind === 'income' ? 'our survey measures disposable income and misses the richest households' : 'our figure is the median of surveyed countries'}, WID is pre-tax national income corrected with tax data. Every country differs, the typical gap for this kind is ${((1 - medianRatio[p.kind]) * 100).toFixed(0)}% and this country is within a quarter of it.`; }
  else { result = 'differs_open'; why = `Gap of ${p.diff.toFixed(0)}% is more than a quarter away from the typical gap of this kind (${((1 - medianRatio[p.kind]) * 100).toFixed(0)}%); WID is a modelled mix of survey, tax and national accounts and for this country it lies far above the national survey, which our figure follows. Which is closer to the truth cannot be decided here, so the difference stays open and our measured survey value is kept.`; }
  res[result]++;
  rows.push([p.iso3, 'income_share_by_band', '', 'second_source', 'wid', +p.top.toFixed(4), p.diff.toFixed(1), result, 'job-shock-research', '2026-12-29', gap + ' ' + why]);
}
writeFileSync('data/checks/review_c_income_shares_wid.csv', CH.join(',') + '\n' + rows.map((r) => r.map(quote).join(',')).join('\n') + '\n');
console.warn('countries matched', a2of.size, 'of', ours.length, JSON.stringify(res));
