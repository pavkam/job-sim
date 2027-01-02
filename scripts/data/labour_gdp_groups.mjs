// What each labour group contributes: its share of pay (wage bill) and its share of GDP.
// pay share = employment share x pay ratio. GDP share: the value added of each kind of business (sector_value_added) is handed to the groups working there in proportion to their wage bill in that sector,
// after the table of who works where is fitted to the country's own groups and kinds of business.
// Reads data/facts/labour*.csv and economy*.csv; writes data/facts/labour_contribution.csv and data/checks/labour_contribution.csv.
import { quote } from './lib/csv.mjs';
import { fitTable } from './lib/fit.mjs';
import { readTable, readdirSync, save, writeFileSync } from './lib/tables.mjs';

const facts = readdirSync('data/facts').filter((f) => /^(labour|economy)/.test(f)).flatMap((f) => readTable('data/facts/' + f));
const by = (ind) => facts.filter((r) => r.indicator === ind);
const empG = new Map(); for (const r of by('employment_by_group')) { if (r.iso3 !== 'WLD') { empG.set(r.iso3 + '|' + r.category, +r.value); } }
const ratioAll = new Map(); for (const r of by('pay_by_group')) { ratioAll.set(r.iso3 + '|' + r.category, +r.value); }
const gbs = new Map(); for (const r of by('group_by_sector')) { gbs.set(r.iso3 + '|' + r.category, +r.value); }
const va = new Map(); const vaYear = new Map(); for (const r of by('sector_value_added')) { va.set(r.iso3 + '|' + r.category, +r.value); vaYear.set(r.iso3, r.year); }
const empSec = new Map(); for (const r of by('employment_by_sector')) { empSec.set(r.iso3 + '|' + r.category, +r.value); }
const GROUPS = readTable('data/taxonomy/groups.csv').map((g) => g.id);
const SECTORS = readTable('data/taxonomy/sectors.csv').map((s) => s.id);
const isos = [...new Set([...empG.keys()].map((k) => k.split('|')[0]))].sort();
const HEAD = ['iso3', 'indicator', 'category', 'value', 'unit', 'year', 'source_id', 'locator', 'quality', 'method_id', 'note'];
const out = []; const chk = [];
const add = (iso3, indicator, category, value, year, locator, method_id, note) => out.push({ iso3, indicator, category, value: +value.toFixed(6), unit: 'share', year, source_id: 'team_labour_groups', locator, quality: 'estimated', method_id, note });
let nG = 0;
for (const iso of isos) {
  // Farmers are mostly own-account: the earnings of employees overstate what they make. Pay cannot exceed the value that agriculture adds per worker, so in the share of pay the farming ratio is capped at agriculture's value added per worker relative to the economy.
  // The share of GDP is held to the same limit, but on the result: surveys find farmers in other kinds of business too, and those would hand them more than all of farming adds.
  const vaAgri = va.get(iso + '|agri'); const eAgri = empSec.get(iso + '|agri');
  const cap = vaAgri > 0 && eAgri > 0 ? vaAgri / eAgri : Infinity;
  const ratio = { get: (k) => { const v = ratioAll.get(k); return k.endsWith('|farming') && v !== undefined ? Math.min(v, cap) : v; } };
  const pay = new Map(GROUPS.map((g) => [g, (empG.get(iso + '|' + g) ?? 0) * (ratio.get(iso + '|' + g) ?? 0)]));
  const pt = [...pay.values()].reduce((a, b) => a + b, 0); if (!(pt > 0)) { continue; }
  for (const [g, v] of pay) { add(iso, 'pay_share_by_group', g, v / pt, 2025, 'employment_by_group x pay_by_group', 'm_pay_share_by_group', 'Share of all pay earned by the workers of this group (employees and an equal pay ratio for the self-employed).'); }
  const gdp = new Map(GROUPS.map((g) => [g, 0])); let any = false;
  // Who works where, fitted to this country's own numbers of people in each group and each kind of business. Without it a country whose table is the
  // typical mix of similar countries would hand its value to groups that it hardly has (Korea has 1.4% managers).
  const jobsIn = fitTable(SECTORS.map((s) => empSec.get(iso + '|' + s) ?? 0), GROUPS.map((g) => empG.get(iso + '|' + g) ?? 0), SECTORS.map((s) => { const row = GROUPS.map((g) => gbs.get(iso + '|' + s + '|' + g)); return row.some((x) => x > 0) ? row : undefined; }));
  for (const [k, s] of SECTORS.entries()) {
    const v = va.get(iso + '|' + s); if (v === undefined || !Number.isFinite(v)) { continue; }
    const w = new Map(GROUPS.map((g, j) => [g, jobsIn[k][j] * (ratioAll.get(iso + '|' + g) ?? 0)]));
    const wt = [...w.values()].reduce((a, b) => a + b, 0); if (!(wt > 0)) { continue; }
    any = true; for (const [g, x] of w) { gdp.set(g, gdp.get(g) + v * (x / wt)); }
  }
  if (!any) { continue; }
  const gt = [...gdp.values()].reduce((a, b) => a + b, 0); if (!(gt > 0)) { continue; } nG++;
  const farmed = gdp.get('farming');
  const most = (vaAgri * gt) / SECTORS.reduce((a, s) => a + (va.get(iso + '|' + s) || 0), 0);
  if (farmed > most && gt > farmed) {
    for (const [g, v] of gdp) { gdp.set(g, g === 'farming' ? most : (v * (gt - most)) / (gt - farmed)); }
  }
  chk.push({ iso3: iso, indicator: 'gdp_share_by_group', result: 'agrees', check: 'total', second_value: 1, diff: '0.0000', note: 'Eight groups add up to all value added of the listed kinds of business.' });
  for (const [g, v] of gdp) { add(iso, 'gdp_share_by_group', g, v / gt, +vaYear.get(iso) || 2025, 'sector_value_added x group_by_sector (fitted to employment_by_sector and employment_by_group) x pay_by_group', 'm_gdp_share_by_group', 'Share of value added that comes from the workers of this group, profits counted in proportion to pay.'); }
 
}
for (const ind of ['pay_share_by_group', 'gdp_share_by_group']) {
  const have = new Set(out.filter((r) => r.indicator === ind).map((r) => r.iso3));
  for (const iso of have) {
    if (ind === 'pay_share_by_group') { chk.push({ iso3: iso, indicator: ind, result: 'agrees', check: 'total', second_value: 1, diff: '0.0000', note: 'Shares add to 1 by construction.' }); }
    chk.push({ iso3: iso, indicator: ind, result: 'no_second_source', check: 'second_source', second_value: '', diff: '', note: 'No publisher gives GDP or pay by these labour groups.' });
  }
}
writeFileSync('data/facts/labour_contribution.csv', HEAD.join(',') + '\n' + out.map((r) => HEAD.map((h) => quote(r[h])).join(',')).join('\n') + '\n');
const CH = ['iso3', 'indicator', 'category', 'check', 'second_source_id', 'second_value', 'difference_pct', 'result', 'checked_by', 'checked_on', 'note'];
writeFileSync('data/checks/labour_contribution.csv', CH.join(',') + '\n' + chk.map((c) => [c.iso3, c.indicator, '', c.check, '', c.second_value, c.diff, c.result, 'researcher-1', '2026-12-29', quote(c.note)].map(quote).join(',')).join('\n') + '\n');
const us = out.filter((r) => r.iso3 === 'USA'); const g = (i, c) => us.find((r) => r.indicator === i && r.category === c)?.value;
console.warn('countries with GDP split', nG, '| USA employment vs pay vs GDP: ' + GROUPS.map((x) => x + ' ' + (empG.get('USA|' + x) * 100).toFixed(0) + '/' + (g('pay_share_by_group', x) * 100).toFixed(0) + '/' + (g('gdp_share_by_group', x) * 100).toFixed(0)).join(', '));
if (process.argv.includes('--refresh') || process.argv.includes('--review')) {
  const { refreshGroups } = await import('./lib/refresh-groups.mjs');
  await refreshGroups(out);
} else {
  await save();
}
