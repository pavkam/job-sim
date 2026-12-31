// What the state pays on its debt (for dev-2's interest on public debt): how much of a lasting change of the short rate reaches the
// rate on new long government debt, and how much that rate rises per point of public debt to GDP, also above a level of debt.
// (1) Davis and Derr, The interest rate effects of government debt and deficits (Federal Reserve Bank of Dallas WP 2614, 2026):
//     annual panel of 19 OECD countries 1988-2024, Table 1 (10-year rate) and Table 3 (marginal effects by external position).
// (2) Ardagna, Caselli and Lane, Fiscal discipline and the cost of public debt service (ECB WP 411, 2004): 16 OECD countries
//     1960-2002, Table 3 column 1, the square of debt.
// (3) Ito and Tran, Managing the yield curve in a financially globalized world (RIETI DP 19-E-012, 2019): developing countries.
// Quotes and table values are checked in the text of each paper. Usage: node scripts/data/debt_costs.mjs. RESUME=1 reuses data/raw/debt.
import { execFileSync } from 'node:child_process';
import { mkdirSync } from 'node:fs';
import { quote } from './lib/csv.mjs';
import { curl } from './lib/download.mjs';
import { existsSync, readFileSync, save, writeFileSync } from './lib/tables.mjs';

const READ = '2026-12-30';
const UA = 'Mozilla/5.0 (data research)';
const RAW = 'data/raw/debt/';
mkdirSync(RAW, { recursive: true });
const fetchTo = (url, file) => {
  if (!(process.env.RESUME === '1' && existsSync(RAW + file))) {
    curl(['-sS', '-L', '--fail', '--max-time', '300', '-A', UA, '-o', RAW + file, url]);
  }
  return RAW + file;
};
// Ligatures as the PDFs write them: ff, fi (also as Þ in the ECB paper), fl.
const flat = (s) => s.replace(/\s+/g, ' ').replace(/ﬀ/g, 'ff').replace(/[ﬁÞ]/g, 'fi').replace(/ﬂ/g, 'fl');
const text = (url, file) => flat(execFileSync('pdftotext', ['-q', '-layout', fetchTo(url, file), '-']).toString());
const must = (t, who, s) => {
  if (!t.includes(s)) {
    throw new Error(who + ' does not say: ' + s);
  }
  return s;
};
const r4 = (x) => Number(x.toFixed(4));

// ---- (1) Davis and Derr 2026
const dd = text('https://www.dallasfed.org/~/media/documents/research/papers/2026/wp2614r1.pdf', 'davis_derr_2026.pdf');
const DD1 = must(dd, 'Davis and Derr', 'government debt has less of an effect on interest rates in a country that is a net international creditor than one that is a net international debtor');
must(dd, 'Davis and Derr', 'yield on 3-month government debt');
must(dd, 'Davis and Derr', 'The model is estimated using annual data from 1988-2024');
must(dd, 'Davis and Derr', 'Australia, Austria, Belgium, Canada, Denmark, Finland, France, Germany, Greece, Ireland, Italy, Japan, Netherlands, New Zealand, Norway, Spain, Sweden, the United Kingdom, and the United States');
// Table 1, column 1: the 3-month rate, the 10-year rate a year before and expected gross debt, with standard errors.
must(dd, 'Davis and Derr Table 1', 'ist t 0.225*** 0.229*** 0.231*** 0.234*** 0.225*** 0.232*** 0.222*** 0.228*** (0.017) (0.030)');
must(dd, 'Davis and Derr Table 1', 'ilt t−1 0.487*** 0.486*** 0.506*** 0.482*** 0.476*** 0.465*** 0.488*** 0.483*** (0.024) (0.023)');
must(dd, 'Davis and Derr Table 1', 'Dgross,t 0.424*** 0.478*** (0.090) (0.105)');
must(dd, 'Davis and Derr Table 3', 'Financed Home 0.726*** 1.134***');
must(dd, 'Davis and Derr Table 3', 'Financed Abroad 0.813*** 1.222***');
const DD2 = must(dd, 'Davis and Derr', 'why countries like Japan maintain low interest rates despite extraordinarily high government debt levels');
const DD3 = must(dd, 'Davis and Derr', 'Gamber and Seliski (2019), using data through 2017, estimate that a one percentage point increase in expected debt raises long-term rates by 2-3 basis points');
// The long run of a lasting change: b / (1 - r), with two standard errors by the delta method (the covariance is not published).
const longRun = (b, sb, r, sr) => {
  const v = b / (1 - r);
  const se = Math.sqrt((sb / (1 - r)) ** 2 + ((b / (1 - r) ** 2) * sr) ** 2);
  return [v, v - 2 * se, v + 2 * se];
};
const pass = longRun(0.225, 0.017, 0.487, 0.024);
const perDebt = longRun(0.424, 0.09, 0.487, 0.024).map((x) => x / 100);
// The high end is our judgement, wider than two standard errors (0.0119): US studies of expected debt find 0.02 to 0.03, and the
// older OECD study 0.02 to 0.038 a point near 141% of GDP.
const PER_DEBT_HIGH = 0.03;

// ---- (2) Ardagna, Caselli and Lane 2004
const acl = text('https://www.ecb.europa.eu/pub/pdf/scpwps/ecbwp411.pdf', 'ardagna_caselli_lane_2004.pdf');
const A1 = must(acl, 'Ardagna, Caselli and Lane', 'An increase in the public debt-to-GDP ratio has a negative effect on long-term interest rates if the ratio is below 62.5% for the specification in column 1 and below 65.4% for the one in column 5');
const A2 = must(acl, 'Ardagna, Caselli and Lane', 'a decrease of the 10-year government bonds rate by 73 basis points when government debt is at its minimum value in sample (i.e. GDEBT = 0.12) but with an increase by 94 basis points if the government debt is at its maximum value in sample (i.e. GDEBT = 1.41)');
// Columns 1-4 are sample A, 5-8 sample B, which the authors trust more: "all variables included in the regression have the same order of integration".
must(acl, 'Ardagna, Caselli and Lane Table 3', 'INT3M 0.387 0.391 0.384 0.374 0.449 0.450 0.444 0.457 (14.55)** (14.91)');
const A3 = must(acl, 'Ardagna, Caselli and Lane', 'we tend to consider estimates from the latter sample more reliable because all variables included in the regression have the same order of integration');
must(acl, 'Ardagna, Caselli and Lane Table 3', 'GDEBT -0.030 -0.007 -0.009 -0.004 -0.017 -0.001 -0.004 -0.002 (-3.80)**');
must(acl, 'Ardagna, Caselli and Lane Table 3', '2 GDEBT 0.024 0.013 (5.62)** (1.99)**');
// The slope in points of the 10-year rate per point of debt: -0.030 + 2 x 0.024 x debt ratio, zero at 0.625. Its steepening, 2 x 0.024,
// with two standard errors from the t-statistic.
const aclPass = [0.387, 0.387 - (2 * 0.387) / 14.55, 0.387 + (2 * 0.387) / 14.55];
const aclPassB = 0.449;

// ---- (3) Ito and Tran 2019
const it = text('https://www.rieti.go.jp/jp/publications/dp/19e012.pdf', 'ito_tran_2019.pdf');
const I1 = must(it, 'Ito and Tran', 'economies open to cross-border capital flows or with more developed financial markets tend to have a greater negative relationship between net capital inflows and interest rate pass-through');

const low = Math.min(pass[1], aclPass[1]);
const high = Math.max(pass[2], aclPass[2]);
const effects = [
  ['bond_rate_policy_pass', 'short_rate', 'bond_rate_new_long', 'linear', r4(pass[0]), r4(low), r4(high),
    'points of the rate on new 10-year government debt for each point of a lasting change in the short rate', 12, 'WLD', 'davis_derr_2026|ardagna_caselli_lane_2004|ito_tran_2019',
    'Davis and Derr 2026, Table 1 col. 1: 3-month rate 0.225 (s.e. 0.017), the 10-year rate a year before 0.487 (s.e. 0.024), long run 0.225 / (1 - 0.487); Ardagna, Caselli and Lane 2004, Table 3: INT3M 0.387 (col. 1, t 14.55) and 0.449 (col. 5)', 'medium',
    'Long run of a lasting change in the short rate, in rich countries: ' + pass[0].toFixed(2) + ' (19 OECD countries 1988-2024, two standard errors ' + pass[1].toFixed(2) + ' to ' + pass[2].toFixed(2) + ') and ' + aclPass[0].toFixed(2) + ' (16 OECD countries 1960-2002, ' + aclPass[1].toFixed(2) + ' to ' + aclPass[2].toFixed(2) + '; ' + aclPassB + ' in their other sample); the range spans both studies. It comes about gradually: about half in the first year, and each year 0.49 of what is left remains. For poorer countries no study we opened gives a number; Ito and Tran find that "' + I1 + '", so it may be weaker there. The short rate stands in for the central bank rate.'],
  ['bond_rate_per_debt', 'public_debt', 'bond_rate_new_long', 'linear', r4(perDebt[0]), r4(perDebt[1]), PER_DEBT_HIGH,
    'points of the rate on new 10-year government debt for each point of gross public debt to GDP', 12, 'WLD', 'davis_derr_2026',
    'Davis and Derr 2026, Table 1 col. 1: expected gross debt 0.424 basis points (s.e. 0.090), long run over 1 - 0.487; Table 3: 0.726 for a net creditor financing at home to 1.222 for a net debtor financing abroad', 'medium',
    'Rich countries, 19 OECD countries 1988-2024, Japan among them; the paper gives no lowest and highest debt. By external position (Table 3): a net creditor that borrows at home 0.0073, a net debtor that borrows abroad 0.0122. "' + DD2 + '". US-only studies find more, 0.02 to 0.04 a point: "' + DD3 + '", but they read expected debt five years ahead and often forward rates, not the 10-year rate the state pays. Without a currency of its own: no study we opened gives a number.'],
  ['bond_rate_debt_threshold', 'public_debt', 'bond_rate_new_long', 'level', 0.654, 0.625, 0.654, 'share of GDP: public debt above which more debt raises the 10-year rate', 0, 'WLD', 'ardagna_caselli_lane_2004',
    'Ardagna, Caselli and Lane 2004, Table 3 notes and section 3.2, columns 1 and 5', 'low',
    '"' + A1 + '". Their sample of 16 OECD countries 1960-2002 runs from 12% to 141% of GDP. A record of where the studies disagree; the model does not read it for now. The default is the sample the authors trust more ("' + A3 + '"); the low is the other sample, not a statistical range.'],
  ['bond_rate_per_debt_high', 'public_debt', 'bond_rate_new_long', 'linear', 0.036, 0.02, 0.038,
    'points of the rate on new 10-year government debt for each point of public debt to GDP, near 141% of GDP', 0, 'WLD', 'ardagna_caselli_lane_2004',
    'Ardagna, Caselli and Lane 2004, section 3.2 (94 basis points for 26 points of debt at 141%) and Table 3: col. 5, GDEBT -0.017, GDEBT squared 0.013 (t 1.99); col. 1, GDEBT -0.030 (t -3.80), GDEBT squared 0.024 (t 5.62)', 'low',
    'What another study finds at high debt, kept beside bond_rate_per_debt; the model does not read it for now. "' + A2 + '": 94 for 26 points is 0.036 a point. Their slope is -0.017 + 0.026 x debt to GDP in the sample the authors trust more (0.02 a point at 141%, the low) and -0.030 + 0.048 x debt in the other (0.038 at 141%, the high). Beyond 141% the study saw nothing; Japan stands far above it at low rates (see bond_rate_per_debt).'],
];
const SOURCES = [
  ['davis_derr_2026', 'The interest rate effects of government debt and deficits: does domestic borrowing have a different impact than foreign borrowing? J. S. Davis and L. Derr, Working Paper 2614 (2026, revised)', 'Federal Reserve Bank of Dallas', 'https://doi.org/10.24149/wp2614r1', 'quoted for findings; the authors keep all rights'],
  ['ardagna_caselli_lane_2004', 'Fiscal discipline and the cost of public debt service: some estimates for OECD countries. S. Ardagna, F. Caselli and T. Lane, Working Paper 411 (2004)', 'European Central Bank', 'https://www.ecb.europa.eu/pub/pdf/scpwps/ecbwp411.pdf', 'quoted for findings; reproduction permitted with the source named'],
  ['ito_tran_2019', 'Managing the yield curve in a financially globalized world. H. Ito and P. Tran, RIETI Discussion Paper 19-E-012 (2019)', 'Research Institute of Economy, Trade and Industry', 'https://www.rieti.go.jp/jp/publications/dp/19e012.pdf', 'quoted for findings; the authors keep all rights'],
];
const METHOD = [['m_debt_costs', 'What the state pays on new debt',
  'When the central bank keeps its rate a point higher, the rate on new 10-year government debt rises by less than a point: by about ' + pass[0].toFixed(2) + ' in rich countries, half of it in the first year. We take this from two studies of rich countries that find much the same.\n\nMore debt, a higher rate\nEach point of public debt to GDP raises that rate by less than a hundredth of a point in rich countries: ' + (perDebt[0] * 100).toFixed(2) + ' hundredths. It is about half as much in a country that lends more abroad than it borrows and borrows from its own savers, as Japan does, as in one that borrows abroad.\n\nAt high debt\nAn older study finds no effect below about 65% of GDP and a steeper one above it: at 141%, the highest it saw, about 2 hundredths of a point for each further point, and up to 4 in another of its samples.\n\nWhat it leaves out\nThe studies are of rich countries. For poorer countries, and for those without a currency of their own, no study we opened gives a number, so these are only a starting point there. Old debt keeps its rate until it falls due.',
  'bond_rate_change = bond_rate_policy_pass x short_rate_change + bond_rate_per_debt x public_debt_change',
  'bond_rate_policy_pass|bond_rate_per_debt|bond_rate_per_debt_high']];
const TEX = [['m_debt_costs', String.raw`\Delta r_L = \pi\, \Delta r_S + \beta\, \Delta D`,
  'Δr_L: change of the rate on new 10-year government debt [bond_rate_change] | π: share of a lasting change of the short rate that reaches it [bond_rate_policy_pass] | Δr_S: change of the short rate [short_rate_change] | β: points per point of debt to GDP [bond_rate_per_debt] | ΔD: change of debt to GDP [public_debt_change]', '', '']];
const csv = (h, list) => h + '\n' + list.map((r) => r.map(quote).join(',')).join('\n') + '\n';
writeFileSync('data/effects/debt_costs.csv', csv('effect_id,cause,outcome,form,default,low,high,unit,lag_months,applies_to,source_ids,locator,confidence,note', effects));
writeFileSync('data/methods/debt_costs.csv', csv('method_id,title,explanation,formula,inputs', METHOD));
writeFileSync('data/sources/debt_costs.csv', csv('source_id,title,publisher,url,accessed,licence', SOURCES.map(([id, t, p, u, l]) => [id, t, p, u, READ, l])));
const formulas = readFileSync('data/formulas/methods.csv', 'utf8').split('\n').filter(Boolean);
const have = new Set(formulas.map((l) => l.split(',')[0]));
writeFileSync('data/formulas/methods.csv', [...formulas, ...TEX.filter((t) => !have.has(t[0])).map((t) => t.map(quote).join(','))].join('\n') + '\n');
console.log(JSON.stringify({ pass, aclPass, perDebt, DD1 }));
await save();
