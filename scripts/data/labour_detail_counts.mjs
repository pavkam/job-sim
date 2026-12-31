// Detailed jobs with a published national head count (doctors, nurses, primary and early years teachers) used as fixed points in place of the US split,
// and how far the US split is off against each of them. Writes data/facts/labour_detail_counts.csv and data/checks/labour_detail_counts.csv.
// Raw: World Bank WDI SH.MED.PHYS.ZS, SH.MED.NUMW.P3, SP.POP.TOTL, SE.PRM.TCHR, SE.PRE.TCHR > data/raw/wb/ (scripts/data/labour_wb_health_fetch.mjs)
import { quote } from './lib/csv.mjs';
import { usOccupations } from './lib/oews.mjs';
import { publishedCounts } from './lib/detail_counts.mjs';
import { readTable, save, writeFileSync } from './lib/tables.mjs';

const pub = publishedCounts();
const { res, occ } = usOccupations();
const L = readTable('data/facts/labour.csv');
const emp = new Map(L.filter((r) => r.indicator === 'employment' && !r.category).map((r) => [r.iso3, +r.value]));
const eo = new Map(L.filter((r) => r.indicator === 'employment_by_occupation').map((r) => [r.iso3 + '|' + r.category, +r.value]));
const par = (id) => occ.find((o) => o.id === id).parent;
const usEst = (iso, id) => { const p = eo.get(iso + '|' + par(id)); const a = res.get(id)?.emp; const b = res.get(par(id))?.emp; return p > 0 && a > 0 && b > 0 && a <= b ? p * a / b : undefined; };
// ISCO 222 are the professionals; The source also counts associates. The US ratio of the two puts its number on the ISCO 222 footing.
const usNurses = res.get('nurses').emp; const whoUS = pub.nursing.get('USA')?.value; const g = usNurses / whoUS;
const FH = ['iso3', 'indicator', 'category', 'value', 'unit', 'year', 'source_id', 'locator', 'quality', 'method_id', 'note'];
const facts = []; const checks = []; const stats = { doctors: [], nurses: [], primary_teach: [] };
const take = (iso, id, count, year, srcId, locator, quality, method, note) => {
  if (iso === 'USA' || !emp.get(iso) || !(par(id) && eo.get(iso + '|' + par(id)) > 0)) { return; }
  const published = count / emp.get(iso);
  facts.push({ iso3: iso, indicator: 'employment_by_occupation', category: id, value: published, unit: 'share', year, source_id: srcId, locator, quality, method_id: method, note, published, lowered: false });
};
for (const [iso, r] of pub.doctors) { take(iso, 'doctors', r.value, r.year, 'wb_wdi_2', 'SH.MED.PHYS.ZS Physicians per 1,000 people (World Bank WDI, from WHO and OECD), ' + r.year + ', x SP.POP.TOTL', 'measured', 'm_detail_published_count', 'Head count of doctors divided by all workers (ILO modelled employment). The count is the World Bank density (WHO and OECD data) times population; it counts licensed or practising doctors, which can include people not working.'); }
const whole = (n) => Math.round(n).toLocaleString('en-US');
for (const [iso, r] of pub.teachers) { const { primary: p, early: q } = r; take(iso, 'primary_teach', r.value, r.year, 'wb_wdi_2', 'SE.PRM.TCHR ' + p.year + ' + SE.PRE.TCHR ' + q.year + ' Teachers in primary and pre-primary education (number, World Bank WDI from UNESCO)', 'measured', 'm_detail_published_count', (p.year === q.year ? '' : 'The newest count of each, from two different years: ') + whole(p.value) + ' primary teachers in ' + p.year + ' and ' + whole(q.value) + ' pre-primary teachers in ' + q.year + ', divided by all workers.' + (p.year === q.year ? '' : ' The year of this record is the newer one.') + ' Teaching assistants and private-school teachers are counted differently between countries.'); }
for (const [iso, r] of pub.nursing) { take(iso, 'nurses', r.value * g, r.year, 'wb_wdi_2', 'SH.MED.NUMW.P3 Nurses and midwives per 1,000 people (World Bank WDI, from WHO and OECD), ' + r.year + ', x SP.POP.TOTL' + ', x ' + g.toFixed(2) + ' (US ratio of ISCO 222 professionals to WHO personnel)', 'estimated', 'm_detail_published_nurses', 'The source counts nursing and midwifery professionals and associates; the US ratio between ISCO 222 professionals (BLS OEWS) and the published figure is applied to every country, which is wrong where associates are a different share.'); }
// Doctors and nurses are two parts of one parent (health_pro): together they may not pass 90% of it. Where the two published counts together are more, both are scaled down by one factor, so how many nurses there are for each doctor stays as published.
for (const iso of new Set(facts.map((r) => r.iso3))) {
  const d = facts.find((r) => r.iso3 === iso && r.category === 'doctors'); const n = facts.find((r) => r.iso3 === iso && r.category === 'nurses'); if (!d || !n) { continue; }
  const cap = 0.9 * eo.get(iso + '|health_pro');
  if (d.value + n.value > cap * 1.0001) { const k = cap / (d.value + n.value); for (const r of [d, n]) { r.value *= k; r.lowered = true; } }
}
// Any other count stands alone under its parent and is cut at 90% of it.
for (const r of facts) {
  const cap = 0.9 * eo.get(r.iso3 + '|' + par(r.category)); if (r.value > cap * 1.0001) { r.value = cap; r.lowered = true; }
  r.value = +r.value.toFixed(6);
}
// A published count that we lowered is ours: an estimate, with the published share beside it.
const percent = (share) => (share * 100).toFixed(2) + '%';
for (const r of facts) {
  if (!r.lowered) { continue; }
  r.method_id = r.category === 'nurses' ? 'm_detail_published_nurses' : 'm_detail_published_lowered';
  r.quality = 'estimated';
  r.note = 'Lowered by us: ' + (r.category === 'nurses' ? 'worked out from the published count it' : 'the published count') + ' is ' + percent(r.published) + ' of all workers, we show ' + percent(r.value) + '. ' + (r.published > 0.9 * eo.get(r.iso3 + '|' + par(r.category)) ? 'It' : 'Doctors and nurses together') + ' would be more than 90% of the occupation above, as the ILO counts it. ' + r.note;
}
for (const { iso3: iso, category: id, value: v } of facts) {
  const est = usEst(iso, id);
  if (est) { const d = (est / v - 1) * 100; stats[id === 'doctors' ? 'doctors' : id === 'nurses' ? 'nurses' : 'primary_teach'].push(d); checks.push([iso, 'employment_by_occupation', id, 'second_source', 'team_labour_groups', +est.toFixed(6), d.toFixed(1), Math.abs(d) <= 25 ? 'agrees' : 'differs_explained', 'researcher-1', '2026-12-29', 'Second value is what the US split of the parent occupation would have given; the published count is used instead. Difference shows how far the US split is off here.'].map(quote).join(',')); }
}
const med = (a) => { const s = a.map(Math.abs).sort((x, y) => x - y); return s.length ? s[s.length >> 1] : NaN; };
const within = (a, p) => a.filter((x) => Math.abs(x) <= p).length;
const summary = Object.entries(stats).map(([k, a]) => k + ': ' + a.length + ' countries, median error ' + med(a).toFixed(0) + '%, within 50% in ' + within(a, 50) + ', mean ratio est/published ' + (a.reduce((x, y) => x + 1 + y / 100, 0) / (a.length || 1)).toFixed(2)).join('\n');
writeFileSync('data/facts/labour_detail_counts.csv', FH.join(',') + '\n' + facts.map((r) => FH.map((h) => quote(r[h])).join(',')).join('\n') + '\n');
writeFileSync('data/checks/labour_detail_counts.csv', ['iso3', 'indicator', 'category', 'check', 'second_source_id', 'second_value', 'difference_pct', 'result', 'checked_by', 'checked_on', 'note'].join(',') + '\n' + checks.join('\n') + '\n');
writeFileSync('.tmp/detail_errors.txt', summary + '\n');
console.warn('facts', facts.length, 'g', g.toFixed(3)); console.warn(summary);
await save();
