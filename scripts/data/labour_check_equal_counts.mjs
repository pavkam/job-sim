// Reports every country where two occupations carry exactly the same employment_by_occupation share (six decimals): a possible mapping mix-up.
// Run: node scripts/data/labour_check_equal_counts.mjs. Exit 1 if a pair is neither from different sources/methods nor explained in the note of both rows ("by coincidence", or scaled together under a shared cap).
import { readdirSync } from 'node:fs';
import { readTable } from './lib/csv.mjs';

const by = new Map();
for (const f of readdirSync('data/facts')) { for (const r of readTable('data/facts/' + f)) { if (r.indicator === 'employment_by_occupation' && r.category && +r.value > 0) { const k = r.iso3 + '|' + r.value; (by.get(k) ?? by.set(k, []).get(k)).push(r); } } }
// Pairs read against their raw source and found to be coincidences (checked 2026-12-29).
const KNOWN = new Map([
  ['DOM|ict_pro|ict_tech', 'ILO survey table EMP_TEMP_SEX_OC2_NB_A, DOM 2025: ISCO 25 = 18.647 thousand, ISCO 35 = 18.649 thousand, so the two shares are equal to six decimals in the source itself.'],
  ['BDI|callcentre|fastfood', 'fast_food 0.000709 x US share 0.292 and clerks_cust 0.000368 x US share 0.5625 both give 0.000207; different parents and different factors.'],
]);
let open = 0;
for (const [k, rows] of by) {
  if (rows.length < 2) { continue; }
  const sameWay = rows.some((a, i) => rows.some((b, j) => i < j && a.source_id === b.source_id && a.method_id === b.method_id));
  const known = KNOWN.has(rows[0].iso3 + '|' + rows.map((r) => r.category).sort().join('|'));
  const explained = known || rows.every((r) => /by coincidence|were scaled by/.test(r.note));
  if (sameWay && !explained) { open++; console.log('SAME SOURCE AND METHOD', k, rows.map((r) => r.category + ' ' + r.source_id + ' ' + r.method_id).join('; ')); }
  else { console.log(explained ? 'explained     ' : 'other sources ', k, rows.map((r) => r.category + ' [' + r.source_id + ']').join(', ')); }
}
// Children of one parent occupation never add up to more than the parent, per country.
const parentOf = new Map(readTable('data/taxonomy/occupations.csv').filter((o) => o.parent).map((o) => [o.id, o.parent]));
const val = new Map(); const dup = new Map();
for (const f of readdirSync('data/facts')) { for (const r of readTable('data/facts/' + f)) { if (r.indicator === 'employment_by_occupation' && r.category) { const k = r.iso3 + '|' + r.category; if (val.has(k) && f !== 'labour_occupation_fill.csv') { dup.set(k, (dup.get(k) ?? 0) + 1); } if (!val.has(k) || f !== 'labour_occupation_fill.csv') { val.set(k, +r.value); } } } }
const kids = new Map(); for (const [k, v] of val) { const [iso, id] = k.split('|'); const p = parentOf.get(id); if (p) { const kk = iso + '|' + p; kids.set(kk, (kids.get(kk) ?? 0) + v); } }
let over = 0; for (const [kk, s] of kids) { const p = val.get(kk); if (p > 0 && s > p * 1.001) { over++; console.log('CHILDREN ABOVE PARENT', kk, 'children', s.toFixed(6), 'parent', p); } }
open += over;
console.log(over ? over + ' parents with children above 100%' : 'children never above their parent in ' + kids.size + ' groups');
console.log(open ? open + ' pairs to look at' : 'no unexplained pair from the same source and method');
process.exit(open ? 1 : 0);
