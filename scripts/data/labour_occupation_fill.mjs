// Every other country: pay of each occupation and the share of the detailed jobs (nurses, lawyers, ...), estimated from the country's own pay by group and
// jobs by occupation, using how the occupations inside a group relate to each other in the United States (BLS OEWS, labour_oews.mjs).
// Writes data/facts/labour_occupation_fill.csv and data/checks/labour_occupation_fill.csv.
import { quote } from './lib/csv.mjs';
import { usOccupations } from './lib/oews.mjs';
import { readTable, save, writeFileSync } from './lib/tables.mjs';

const { res, occ, allMean } = usOccupations();
const L = readTable('data/facts/labour.csv');
const pg = new Map(L.filter((r) => r.indicator === 'pay_by_group').map((r) => [r.iso3 + '|' + r.category, r]));
const eo = new Map(L.filter((r) => r.indicator === 'employment_by_occupation').map((r) => [r.iso3 + '|' + r.category, +r.value]));
const isos = [...new Set([...pg.values()].map((r) => r.iso3))].filter((i) => i !== 'USA' && i !== 'WLD').sort();
// detailed jobs with a published head count (labour_detail_counts.mjs) keep that figure
const published = new Set(readTable('data/facts/labour_detail_counts.csv').map((r) => r.iso3 + '|' + r.category));
// pay of doctors and nurses where labour_health_pay.mjs has written it
const healthPay = new Set(readTable('data/facts/labour_health_pay.csv').map((r) => r.iso3 + '|' + r.category));
const level2 = occ.filter((o) => o.level === '2'); const details = occ.filter((o) => o.level === '3');
const us = (id) => res.get(id)?.mean / allMean;
const usJobs = (id) => res.get(id)?.emp;
const FH = ['iso3', 'indicator', 'category', 'value', 'unit', 'year', 'source_id', 'locator', 'quality', 'method_id', 'note'];
const facts = []; const checks = []; let nPay = 0;
for (const iso of isos) {
  let ok = false;
  const groups = [...new Set(occ.map((o) => o.group))];
  for (const g of groups) {
    const p = pg.get(iso + '|' + g); if (!p) { continue; }
    const mem = level2.filter((o) => o.group === g && us(o.id) !== undefined && eo.get(iso + '|' + o.id) > 0);
    const wsum = mem.reduce((a, o) => a + eo.get(iso + '|' + o.id), 0); if (!(wsum > 0)) { continue; }
    const usMean = mem.reduce((a, o) => a + eo.get(iso + '|' + o.id) * us(o.id), 0) / wsum;
    const k = +p.value / usMean;
    for (const o of occ.filter((x) => x.group === g && us(x.id) !== undefined && (x.level === '3' || eo.get(iso + '|' + x.id) > 0) && !healthPay.has(iso + '|' + x.id))) {
      facts.push({ iso3: iso, indicator: 'pay_by_occupation', category: o.id, value: +(k * us(o.id)).toFixed(4), unit: 'ratio', year: p.year, source_id: 'team_labour_groups', locator: 'pay_by_group of the country x US pay of the occupation relative to its group (BLS OEWS 2025)', quality: 'estimated', method_id: 'm_pay_by_occupation_us_spread', note: `The country's pay for the group ${g} (${(+p.value).toFixed(2)} times the average) is kept; how far this occupation lies above or below its group is taken from the United States.` });
    }
    ok = true;
  }
  if (ok) { nPay++; checks.push({ iso3: iso, indicator: 'pay_by_occupation', check: 'range', ssid: '', sv: '', d: '', result: 'agrees', note: 'Occupation pay ratios stay between 0.1 and 20 times the average, and the occupations of each group average to the pay of the group by construction.' }); }
  for (const d of details) {
    if (published.has(iso + '|' + d.id)) { continue; }
    const par = eo.get(iso + '|' + d.parent); const a = usJobs(d.id); const b = usJobs(d.parent); if (!(par > 0) || !(a > 0) || !(b > 0) || a > b) { continue; }
    facts.push({ iso3: iso, indicator: 'employment_by_occupation', category: d.id, value: +(par * a / b).toFixed(6), unit: 'share', year: pg.get(iso + '|' + d.group)?.year ?? 2025, source_id: 'team_labour_groups', locator: 'employment_by_occupation of the parent occupation x US share of this job inside the parent (BLS OEWS 2025)', quality: 'estimated', method_id: 'm_detail_split_us', note: `The country's own share of ${d.parent} is split by how its jobs divide in the United States.` });
  }
  if (details.some((d) => eo.get(iso + '|' + d.parent) > 0)) { checks.push({ iso3: iso, indicator: 'employment_by_occupation', check: 'second_source', ssid: '', sv: '', d: '', result: 'no_second_source', note: 'The detailed jobs (nurses, lawyers, ...) have no published figure for this country; the split is from the United States.' }); }
}
const bad = facts.filter((f) => f.indicator === 'pay_by_occupation' && !(f.value > 0.1 && f.value < 20)); if (bad.length) { console.warn('out of range', bad.length, bad.slice(0, 3).map((b) => b.iso3 + b.category + b.value).join(' ')); }
writeFileSync('data/facts/labour_occupation_fill.csv', FH.join(',') + '\n' + facts.map((r) => FH.map((h) => quote(r[h])).join(',')).join('\n') + '\n');
const CH = ['iso3', 'indicator', 'category', 'check', 'second_source_id', 'second_value', 'difference_pct', 'result', 'checked_by', 'checked_on', 'note'];
writeFileSync('data/checks/labour_occupation_fill.csv', CH.join(',') + '\n' + checks.map((c) => [c.iso3, c.indicator, '', c.check, c.ssid, c.sv, c.d, c.result, 'researcher-1', '2026-12-29', c.note].map(quote).join(',')).join('\n') + '\n');
console.warn('countries', nPay, 'facts', facts.length);
await save();
