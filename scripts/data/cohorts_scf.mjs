// Savings, debts, homes and shares by the occupation class of the family head: Federal Reserve, Survey of Consumer
// Finances 2022, summary extract SCFP2022.csv (variables as defined in bulletin.macro.txt). The public file has only
// four classes (OCCAT2): 1 managerial or professional, 2 technical, sales or services, 3 other (production, craft,
// repair, operators, labourers, farm, forest, fishing), 4 not working; and work status (OCCAT1): 1 works for someone
// else, 2 self-employed. Heads aged 25 to 64. All five implicates with weight WGT; the 90% interval is a bootstrap
// over households (YY1). Writes data/build/cohorts_scf.json.
import { readFileSync, writeFileSync } from 'node:fs';

const text = readFileSync('data/raw/cohorts/scf/SCFP2022.csv', 'utf8').trim().split('\n');
const H = text[0].split(',').map((s) => s.replace(/"/g, '')); const ix = (k) => H.indexOf(k);
const want = ['YY1', 'WGT', 'AGE', 'OCCAT1', 'OCCAT2', 'LIQ', 'WAGEINC', 'INCOME', 'HHOUSES', 'HNH_MORT', 'HEQUITY', 'DEBT', 'HEDN_INST', 'NETWORTH', 'HBUS', 'HCCBAL', 'EQUITY'];
const rows = text.slice(1).map((l) => { const c = l.split(','); return Object.fromEntries(want.map((k) => [k, +c[ix(k)]])); }).filter((r) => r.AGE >= 25 && r.AGE <= 64);
const median = (pairs) => { const s = pairs.filter((p) => Number.isFinite(p[0])).sort((a, b) => a[0] - b[0]); const t = s.reduce((a, p) => a + p[1], 0); let acc = 0; for (const p of s) { acc += p[1]; if (acc >= t / 2) { return p[0]; } } return null; };
const share = (rs, f, b = () => true) => { let a = 0; let s = 0; for (const r of rs) { if (b(r)) { s += r.WGT; if (f(r)) { a += r.WGT; } } } return s ? a / s : null; };
const stats = {
  liquid_savings_months: (rs) => median(rs.filter((r) => r.WAGEINC > 0).map((r) => [r.LIQ / (r.WAGEINC / 12), r.WGT])),
  liquid_below_one_month_pay: (rs) => share(rs, (r) => r.LIQ < r.WAGEINC / 12, (r) => r.WAGEINC > 0),
  homeowner_share: (rs) => share(rs, (r) => r.HHOUSES === 1),
  mortgage_share: (rs) => share(rs, (r) => r.HNH_MORT === 1),
  equity_holding_share: (rs) => share(rs, (r) => r.HEQUITY === 1),
  student_loan_share: (rs) => share(rs, (r) => r.HEDN_INST === 1),
  card_debt_share: (rs) => share(rs, (r) => r.HCCBAL === 1),
  debt_to_income_median: (rs) => median(rs.filter((r) => r.INCOME > 0).map((r) => [r.DEBT / r.INCOME, r.WGT])),
  net_worth_median: (rs) => median(rs.map((r) => [r.NETWORTH, r.WGT])),
  income_median: (rs) => median(rs.map((r) => [r.INCOME, r.WGT])),
  business_share: (rs) => share(rs, (r) => r.HBUS === 1),
};
function interval(rs, f, reps = 200) {
  const by = new Map(); for (const r of rs) { (by.get(r.YY1) ?? by.set(r.YY1, []).get(r.YY1)).push(r); }
  const hh = [...by.values()]; let seed = 777; const rnd = () => { seed = (seed * 1103515245 + 12345) % 2147483648; return seed / 2147483648; };
  const v = []; for (let k = 0; k < reps; k++) { const s = []; for (let i = 0; i < hh.length; i++) { s.push(...hh[Math.floor(rnd() * hh.length)]); } const x = f(s); if (x !== null) { v.push(x); } }
  v.sort((a, b) => a - b); return [v[Math.floor(v.length * 0.05)], v[Math.floor(v.length * 0.95)]];
}
const cells = {
  employee_managerial_professional: (r) => r.OCCAT1 === 1 && r.OCCAT2 === 1,
  employee_technical_sales_services: (r) => r.OCCAT1 === 1 && r.OCCAT2 === 2,
  employee_other_manual: (r) => r.OCCAT1 === 1 && r.OCCAT2 === 3,
  employee_all: (r) => r.OCCAT1 === 1,
  self_employed: (r) => r.OCCAT1 === 2,
  working_all: (r) => r.OCCAT1 === 1 || r.OCCAT1 === 2,
};
const out = {};
for (const [k, f] of Object.entries(cells)) {
  const rs = rows.filter(f); out[k] = { households: new Set(rs.map((r) => r.YY1)).size };
  for (const [s, g] of Object.entries(stats)) { out[k][s] = g(rs); out[k][s + '_90'] = interval(rs, g); }
}
writeFileSync('data/build/cohorts_scf.json', JSON.stringify(out, null, 1));
