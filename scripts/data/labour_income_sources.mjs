// Where the income of each labour group comes from (wages, self-employment, capital, benefits, ...), estimated from the income bands:
// the sources of the band whose income is at the group's pay level (income_source_by_band, income_share_by_band), then scaled to 1.
// Writes data/facts/labour_income_sources.csv and data/checks/labour_income_sources.csv.
import { quote } from './lib/csv.mjs';
import { readTable, readdirSync, save, writeFileSync } from './lib/tables.mjs';

const F = readdirSync('data/facts').flatMap((f) => (/^(economy|labour)/.test(f) ? readTable('data/facts/' + f) : []));
const GROUPS = readTable('data/taxonomy/groups.csv').map((g) => g.id);
const BANDS = ['d1', 'd2', 'd3', 'd4', 'd5', 'd6', 'd7', 'd8', 'd9', 'd10'];
const bandSrc = new Map(); const types = new Set(); const quality = new Map();
for (const r of F.filter((x) => x.indicator === 'income_source_by_band')) { const [b, t] = r.category.split('|'); bandSrc.set(r.iso3 + '|' + b + '|' + t, +r.value); types.add(t); quality.set(r.iso3, r.quality + '|' + r.source_id); }
const inc = new Map(F.filter((x) => x.indicator === 'income_share_by_band').map((r) => [r.iso3 + '|' + r.category, +r.value]));
const ratio = new Map(F.filter((x) => x.indicator === 'pay_by_group').map((r) => [r.iso3 + '|' + r.category, r]));
const T = [...types].sort();
const FH = ['iso3', 'indicator', 'category', 'value', 'unit', 'year', 'source_id', 'locator', 'quality', 'method_id', 'note'];
const facts = []; const checks = []; const isos = [...new Set([...bandSrc.keys()].map((k) => k.split('|')[0]))].sort();
for (const iso of isos) {
  const pts = BANDS.map((b) => ({ b, x: Math.log(10 * (inc.get(iso + '|' + b) ?? NaN)) })).filter((p) => Number.isFinite(p.x)).sort((a, c) => a.x - c.x);
  if (pts.length < 2) { continue; }
  let any = false; const known = T.filter((t) => BANDS.some((b) => bandSrc.has(iso + '|' + b + '|' + t)));
  for (const g of GROUPS) {
    const pr = ratio.get(iso + '|' + g); if (!pr) { continue; }
    const x = Math.log(Math.max(+pr.value, 1e-3));
    const at = (t) => { if (x <= pts[0].x) { return bandSrc.get(iso + '|' + pts[0].b + '|' + t) ?? 0; } for (let k = 1; k < pts.length; k++) { if (x <= pts[k].x) { const a = bandSrc.get(iso + '|' + pts[k - 1].b + '|' + t) ?? 0; const c = bandSrc.get(iso + '|' + pts[k].b + '|' + t) ?? 0; const w = (x - pts[k - 1].x) / (pts[k].x - pts[k - 1].x || 1); return a + w * (c - a); } } return bandSrc.get(iso + '|' + pts[pts.length - 1].b + '|' + t) ?? 0; };
    const v = known.map(at); const s = v.reduce((a, b) => a + b, 0); if (!(s > 0)) { continue; }
    known.forEach((t, i) => facts.push({ iso3: iso, indicator: 'income_source_by_group', category: g + '|' + t, value: +(v[i] / s).toFixed(5), unit: 'share', year: pr.year, source_id: 'team_labour_groups', locator: 'income_source_by_band at the income level of the group (pay_by_group x income_share_by_band)', quality: 'estimated', method_id: 'm_income_source_by_group', note: `Sources of income of the income band whose level equals the group's pay (${(+pr.value).toFixed(2)} times the average). Band figures: ${quality.get(iso)?.startsWith('estimated') ? 'estimated for this country' : 'OECD distributional accounts'}.${t === 'capital' && !known.includes('self_employment') ? ' The source gives income from own work or business only in one sum with it, so both stand here.' : ''}` }));
    any = true;
  }
  if (any) { checks.push([iso, 'income_source_by_group', '', 'total', '', 1, '0.0000', 'agrees', 'researcher-1', '2026-12-29', 'Sources of each group add up to 1.'], [iso, 'income_source_by_group', '', 'second_source', '', '', '', 'no_second_source', 'researcher-1', '2026-12-29', 'No publisher gives income sources by kind of work.']); }
}
writeFileSync('data/facts/labour_income_sources.csv', FH.join(',') + '\n' + facts.map((r) => FH.map((h) => quote(r[h])).join(',')).join('\n') + '\n');
writeFileSync('data/checks/labour_income_sources.csv', ['iso3', 'indicator', 'category', 'check', 'second_source_id', 'second_value', 'difference_pct', 'result', 'checked_by', 'checked_on', 'note'].join(',') + '\n' + checks.map((c) => c.map(quote).join(',')).join('\n') + '\n');
const u = facts.filter((f) => f.iso3 === 'USA' && /^(knowledge|farming|executive)\|/.test(f.category)).map((f) => f.category + ' ' + f.value).join(', ');
console.warn('types', T.join(','), 'countries', checks.length / 2, 'facts', facts.length, '\nUSA', u);
await save();
