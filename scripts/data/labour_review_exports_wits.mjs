// Second source for exports_to (task 222c): WITS (World Bank, UN Comtrade data) goods exports by partner, 2022 and 2023, against the IMF IMTS figures in exports_to.
// Compares how the exports to our listed partners are shared between the partners (shares of the listed partners' total), not the sizes.
// Reason test for a difference: WITS's own change of partner shares between 2022 and 2023 (our figures are for 2025, so a gap of that size is expected from the years alone).
// Needs data/raw/wits/<ISO3>_<year>.json from scripts/data/labour_wits_fetch.mjs. Writes data/checks/review_c_exports_wits.csv.
import { readFileSync, readdirSync, existsSync, writeFileSync } from 'node:fs';
import { readTable, quote } from './lib/csv.mjs';

const ours = new Map();
for (const f of readdirSync('data/facts').filter((x) => /^economy/.test(x))) { for (const r of readTable('data/facts/' + f)) { if (r.indicator === 'exports_to') { (ours.get(r.iso3) ?? ours.set(r.iso3, []).get(r.iso3)).push(r); } } }
const load = (iso, year) => {
  const file = `data/raw/wits/${iso}_${year}.json`; if (!existsSync(file)) { return null; }
  let j; try { j = JSON.parse(readFileSync(file, 'utf8')); } catch { return null; } const dims = j.structure?.dimensions?.series; if (!dims) { return null; }
  const partners = dims.find((d) => d.id === 'PARTNER').values.map((v) => v.id); const w = new Map();
  for (const [k, s] of Object.entries(j.dataSets[0].series)) { const p = partners[+k.split(':')[2]]; const v = s.observations?.['0']?.[0]; if (v > 0) { w.set(p, v); } }
  return w;
};
const tvOf = (a, b, keys) => { const sa = keys.reduce((x, p) => x + a.get(p), 0); const sb = keys.reduce((x, p) => x + b.get(p), 0); return keys.reduce((x, p) => x + Math.abs(a.get(p) / sa - b.get(p) / sb), 0) / 2; };
const CH = ['iso3', 'indicator', 'category', 'check', 'second_source_id', 'second_value', 'difference_pct', 'result', 'checked_by', 'checked_on', 'note'];
const rows = []; const res = { agrees: 0, differs_explained: 0, differs_open: 0, none: 0 };
for (const [iso, list] of [...ours].sort()) {
  const none = (why) => { res.none++; rows.push([iso, 'exports_to', '', 'second_source', '', '', '', 'no_second_source', 'job-shock-research', '2026-12-29', why]); };
  const w22 = load(iso, 2022); const w23 = load(iso, 2023); const w = w23 ?? w22; const wy = w23 ? 2023 : 2022;
  if (!w) { none('WITS has no exports by partner for this country in 2022 or 2023.'); continue; }
  const mine = new Map(list.map((r) => [r.category, +r.value])); const common = [...mine.keys()].filter((p) => w.has(p));
  if (common.length < 5) { none('Fewer than five partners in common with WITS (' + common.length + ').'); continue; }
  const tv = tvOf(mine, w, common); const topO = [...common].sort((a, b) => mine.get(b) - mine.get(a))[0]; const topW = [...common].sort((a, b) => w.get(b) - w.get(a))[0];
  const both = w22 && w23 ? common.filter((p) => w22.has(p) && w23.has(p)) : []; const drift = both.length >= 5 ? tvOf(w22, w23, both) : null;
  const mirror = list.some((r) => r.method_id === 'm_trade_mirror' || /mirror/i.test(r.note));
  let result; let why;
  if (tv <= 0.1) { result = 'agrees'; why = 'Shares between the common partners differ by under 10% of the total.'; }
  else if (mirror) { result = 'differs_explained'; why = 'This country does not report its own exports to the IMF: ours are taken from what its partners say they imported, WITS uses its customs report.'; }
  else if (drift !== null && tv <= drift + 0.05) { result = 'differs_explained'; why = `WITS's own partner shares moved by ${(drift * 100).toFixed(1)}% between 2022 and 2023, and ours are from ${list[0].year}, so a difference of ${(tv * 100).toFixed(1)}% is within that movement (plus 5 points for the sources).`; }
  else { result = 'differs_open'; why = `Larger than WITS's own year to year movement (${drift === null ? 'not measurable' : (drift * 100).toFixed(1) + '%'}); no reason found.`; }
  res[result]++;
  rows.push([iso, 'exports_to', '', 'second_source', 'wits_comtrade', +(w.get(topW) / common.reduce((a, p) => a + w.get(p), 0)).toFixed(4), (tv * 100).toFixed(1), result, 'job-shock-research', '2026-12-29', `${common.length} partners in common. Share of exports to the common partners that sits with a different partner: ${(tv * 100).toFixed(1)}% (WITS ${wy}). Top partner ours ${topO} (${(mine.get(topO) / common.reduce((a, p) => a + mine.get(p), 0) * 100).toFixed(0)}%), WITS ${topW}. ${why}`]);
}
writeFileSync('data/checks/review_c_exports_wits.csv', CH.join(',') + '\n' + rows.map((r) => r.map(quote).join(',')).join('\n') + '\n');
console.warn(JSON.stringify(res));
