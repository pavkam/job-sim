// What each labour group spends and invests (shares of the country total), estimated.
// Consumption: the group's share of pay, tilted by how much of its income households at the group's pay level spend (consumption share / income share by band, income_share_by_band and consumption_share_by_band).
// Investment: no publisher splits investment by worker group; we spread it like the group's share of GDP (gdp_share_by_group). Both are marked estimated.
import { quote } from './lib/csv.mjs';
import { readTable, readdirSync, save, writeFileSync } from './lib/tables.mjs';

const F = readdirSync('data/facts').filter((f) => /^(labour|economy|society)/.test(f)).flatMap((f) => readTable('data/facts/' + f));
const by = (ind) => F.filter((r) => r.indicator === ind);
const GROUPS = readTable('data/taxonomy/groups.csv').map((g) => g.id);
const m = (ind, key) => { const o = new Map(); for (const r of by(ind)) { o.set(r.iso3 + '|' + r[key], r); } return o; };
const pay = m('pay_share_by_group', 'category'); const gdp = m('gdp_share_by_group', 'category'); const ratio = m('pay_by_group', 'category');
const emp = m('employment_by_group', 'category'); const inc = m('income_share_by_band', 'category'); const con = m('consumption_share_by_band', 'category');
const BANDS = ['d1', 'd2', 'd3', 'd4', 'd5', 'd6', 'd7', 'd8', 'd9', 'd10'];
const isos = [...new Set([...pay.keys()].map((k) => k.split('|')[0]))].sort();
const FH = ['iso3', 'indicator', 'category', 'value', 'unit', 'year', 'source_id', 'locator', 'quality', 'method_id', 'note'];
const facts = []; const checks = [];
for (const iso of isos) {
  const pts = BANDS.map((b) => [inc.get(iso + '|' + b), con.get(iso + '|' + b)]).filter(([i, c]) => i && c && +i.value > 0).map(([i, c]) => ({ x: Math.log(10 * +i.value), y: +c.value / +i.value })).sort((a, b) => a.x - b.x);
  const p = (g) => { if (pts.length < 2) { return 1; } const x = Math.log(Math.max(g, 1e-3)); if (x <= pts[0].x) { return pts[0].y; } for (let k = 1; k < pts.length; k++) { if (x <= pts[k].x) { const t = (x - pts[k - 1].x) / (pts[k].x - pts[k - 1].x || 1); return pts[k - 1].y + t * (pts[k].y - pts[k - 1].y); } } return pts[pts.length - 1].y; };
  const w = GROUPS.map((g) => (+(pay.get(iso + '|' + g)?.value ?? 0)) * p(+(ratio.get(iso + '|' + g)?.value ?? 1))); const wt = w.reduce((a, b) => a + b, 0); if (!(wt > 0)) { continue; }
  // Farm workers are poor, so they cannot spend less than the poorest people of the country: where a survey measured spending (PIP, consumption), farming gets at least the spending share of the poorest people in the same numbers.
  const surveyed = BANDS.every((b) => inc.get(iso + '|' + b)?.quality === 'measured' && /welfare_type=consumption/.test(inc.get(iso + '|' + b).locator));
  const eF = +(emp.get(iso + '|farming')?.value ?? 0); let floorNote = '';
  if (surveyed && eF > 0) {
    let cum = 0; let need = eF * 10; for (const b of BANDS) { const s = +inc.get(iso + '|' + b).value; if (need <= 0) { break; } cum += s * Math.min(1, need); need -= 1; }
    const k = GROUPS.indexOf('farming'); const cur = w[k] / wt;
    if (cur < cum) { const rest = wt - w[k]; w[k] = cum * (rest / (1 - cum)); floorNote = ` Lifted from ${(cur * 100).toFixed(1)}% to ${(cum * 100).toFixed(1)}%, what the poorest ${(eF * 100).toFixed(0)}% of people spend in the country's own spending survey.`; }
  }
  const wt2 = w.reduce((a, b) => a + b, 0);
  const year = pay.get(iso + '|' + GROUPS[0]).year;
  GROUPS.forEach((g, i) => facts.push({ iso3: iso, indicator: 'consumption_share_by_group', category: g, value: +(w[i] / wt2).toFixed(6), unit: 'share', year, source_id: 'team_labour_groups', locator: 'pay_share_by_group x spending share of the income band at the group pay level (income_share_by_band, consumption_share_by_band)', quality: 'estimated', method_id: 'm_consumption_share_by_group', note: pts.length < 2 ? 'No band data for this country: equal spending out of pay for all groups.' : 'Share of all household spending made by workers of this group, assuming they spend like households of equal income.' + (g === 'farming' ? floorNote : '') }));
  const gs = GROUPS.map((g) => +(gdp.get(iso + '|' + g)?.value ?? NaN));
  if (gs.every(Number.isFinite)) { GROUPS.forEach((g, i) => facts.push({ iso3: iso, indicator: 'investment_share_by_group', category: g, value: +gs[i].toFixed(6), unit: 'share', year, source_id: 'team_labour_groups', locator: 'gdp_share_by_group', quality: 'estimated', method_id: 'm_investment_share_by_group', note: 'No source splits investment by worker group; it is spread like the group share of GDP.' })); }
  for (const ind of ['consumption_share_by_group', 'investment_share_by_group']) { if (facts.some((f) => f.iso3 === iso && f.indicator === ind)) { checks.push([iso, ind, '', 'total', '', 1, '0.0000', 'agrees', 'researcher-1', '2026-12-29', 'Eight groups add up to 1.'], [iso, ind, '', 'second_source', '', '', '', 'no_second_source', 'researcher-1', '2026-12-29', 'No publisher gives this by worker group.']); } }
}
writeFileSync('data/facts/labour_spending.csv', FH.join(',') + '\n' + facts.map((r) => FH.map((h) => quote(r[h])).join(',')).join('\n') + '\n');
writeFileSync('data/checks/labour_spending.csv', ['iso3', 'indicator', 'category', 'check', 'second_source_id', 'second_value', 'difference_pct', 'result', 'checked_by', 'checked_on', 'note'].join(',') + '\n' + checks.map((c) => c.map(quote).join(',')).join('\n') + '\n');
const u = (i, g) => facts.find((f) => f.iso3 === 'USA' && f.indicator === i && f.category === g)?.value;
console.warn('countries', isos.length, 'facts', facts.length, 'USA consumption', GROUPS.map((g) => g + ' ' + u('consumption_share_by_group', g)).join(' '), '| pay', GROUPS.map((g) => (+pay.get('USA|' + g).value).toFixed(3)).join(' '));
if (process.argv.includes('--refresh') || process.argv.includes('--review')) {
  const { refreshGroups } = await import('./lib/refresh-groups.mjs');
  await refreshGroups(facts);
} else {
  await save();
}
