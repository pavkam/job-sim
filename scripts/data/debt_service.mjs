// Debts that weigh more when prices fall (asked by the money architect, 2026-12-30): how much consumption moves with an unexpected
// change of the price level through who owes and who is owed (Auclert's Fisher channel), the share of household and company debt
// paid each year (the BIS instalment rule), and the debt service ratio of households and companies by country (BIS).
// Usage: node scripts/data/debt_service.mjs (RESUME=1 reuses data/raw/fisher).
import { execFileSync } from 'node:child_process';
import { mkdirSync } from 'node:fs';
import { parseLine, quote } from './lib/csv.mjs';
import { curl } from './lib/download.mjs';
import { existsSync, readFileSync, save, writeFileSync } from './lib/tables.mjs';

const READ = '2026-12-30';
const WHO = 'job-shock-research-2';
const UA = 'Mozilla/5.0 (data research)';
const RAW = 'data/raw/fisher/';
mkdirSync(RAW, { recursive: true });
const fetchTo = (url, file) => {
  if (!(process.env.RESUME === '1' && existsSync(RAW + file))) {
    curl(['-sS', '-L', '--fail', '--max-time', '300', '-A', UA, '-o', RAW + file, url]);
  }
  return RAW + file;
};
const pdf = (url, file) => execFileSync('pdftotext', ['-q', fetchTo(url, file), '-']).toString().replace(/\s+/g, ' ');
const must = (t, who, s) => {
  if (!t.includes(s)) {
    throw new Error(who + ' does not say: ' + s);
  }
  return s;
};

const au = pdf('https://www.nber.org/papers/w23451.pdf', 'auclert.pdf');
const A1 = must(au, 'Auclert', 'an unexpected permanent 1% increase in the price level raises consumption today by no more than 0.1%');
// Table 3, E_P (the Fisher redistribution elasticity): SHIW -0.07 [-0.12,-0.03], PSID -0.02 [-0.08,0.04], CE -0.11 [-0.83,0.60].
must(au, 'Auclert Table 3', 'EcP d E PNR -0.07 [-0.12,-0.03] -0.02 [-0.08,0.04] -0.11 [-0.83,0.60]');
const doc = pdf('https://www.bis.org/statistics/dsr/dsr_doc.pdf', 'dsr_doc.pdf');
const B1 = must(doc, 'BIS', 'For the household and NFC sectors, 18 and 13 years are assumed, respectively, which is fixed across time and countries');
const B2 = must(doc, 'BIS', 'debt service costs – interest and amortisations – on the aggregate debt stock are repaid in equal portions over the maturity of the loan (instalment loans)');
const annuity = (i, years) => Number((i / (1 - (1 + i) ** -years)).toFixed(4));

const effects = [
  ['fisher_consumption_elasticity', 'unexpected_price_level_change', 'household_consumption', 'elasticity', 0.05, 0, 0.12, 'per cent change of consumption per 1% unexpected change of the price level, because those who owe spend more of a dollar than those who are owed', 0, 'HIC', 'auclert_2019', 'Auclert, NBER Working Paper 23451, Table 3 (E_P) and introduction', 'low',
    'Prices 1% lower than expected cut consumption by about 0.05%. "' + A1 + '" Table 3, the Fisher elasticity: Italy (SHIW) 0.07 (0.03 to 0.12), US PSID 0.02 (-0.04 to 0.08), US CE 0.11 (-0.60 to 0.83). Default between the two surveys with narrow intervals; high the Italian upper bound. Measured in Italy and the US only, on survey answers about spending a windfall. Use this instead of a gap in spending shares, which would need each household\'s position.'],
  ['household_debt_payment_rate', 'household_debt', 'household_debt_payments', 'share', annuity(0.04, 18), annuity(0.02, 18), annuity(0.07, 18), 'share of household debt paid each year as interest and principal', 0, 'WLD', 'bis_dsr', 'BIS, Debt service ratios, data documentation, section on maturity', 'medium',
    'The BIS rule: "' + B2 + '" "' + B1 + '" An instalment over 18 years at 4% interest pays ' + annuity(0.04, 18) + ' of the debt a year; at 2%, ' + annuity(0.02, 18) + ' (low); at 7%, ' + annuity(0.07, 18) + ' (high, as in many emerging economies). The measured debt service ratio of each country is in household_debt_service_ratio.'],
  ['household_loan_years', 'household_debt', 'household_debt_repaid', 'years', 18, 12, 24, 'years that the loans of households still run, on average', 0, 'WLD', 'bis_dsr', 'BIS, Debt service ratios, data documentation, section on maturity', 'medium',
    '"' + B1 + '". The model takes 1/18 of all loans a year as repaid and lent anew at the prices of the day. The low and the high, a third less and a third more, are ours: BIS gives no range.'],
  ['company_debt_payment_rate', 'company_debt', 'company_debt_payments', 'share', annuity(0.04, 13), annuity(0.02, 13), annuity(0.07, 13), 'share of company debt paid each year as interest and principal', 0, 'WLD', 'bis_dsr', 'BIS, Debt service ratios, data documentation, section on maturity', 'medium',
    'The same BIS rule with 13 years for companies: ' + annuity(0.04, 13) + ' a year at 4%, ' + annuity(0.02, 13) + ' at 2%, ' + annuity(0.07, 13) + ' at 7%. With falling prices the debt stays the same in money while sales shrink, so the stock and this payment rate are what weigh; the measured ratio is in company_debt_service_ratio.'],
];

// ---- debt service ratios by country
execFileSync('unzip', ['-o', '-q', fetchTo('https://data.bis.org/static/bulk/WS_DSR_csv_flat.zip', 'dsr.zip'), '-d', RAW]);
const lines = readFileSync(RAW + 'WS_DSR_csv_flat.csv', 'utf8').split(/\r?\n/).filter(Boolean);
const head = parseLine(lines[0]);
const col = (name) => head.findIndex((h) => h.startsWith(name + ':'));
const [cC, cB, cT, cV] = ['BORROWERS_CTY', 'DSR_BORROWERS', 'TIME_PERIOD', 'OBS_VALUE'].map(col);
const wbc = JSON.parse(readFileSync(fetchTo('https://api.worldbank.org/v2/country?format=json&per_page=400', 'wdi_countries.json'), 'utf8'))[1].filter((c) => c.region.id !== 'NA');
const iso3 = Object.fromEntries(wbc.map((c) => [c.iso2Code, c.id]));
const latest = {};
const before = {};
for (const l of lines.slice(1)) {
  const r = parseLine(l);
  const two = r[cC].split(':')[0];
  const who = r[cB].split(':')[0];
  if (!iso3[two] || (who !== 'H' && who !== 'N') || r[cV] === '' || r[cV] === 'NaN') {
    continue;
  }
  const key = iso3[two] + ' ' + who;
  const t = r[cT];
  if (!latest[key] || t > latest[key].t) {
    before[key] = latest[key];
    latest[key] = { t, v: Number(r[cV]) };
  }
}
const facts = [];
const checks = [];
for (const [key, { t, v }] of Object.entries(latest).sort()) {
  const [iso, who] = key.split(' ');
  const ind = who === 'H' ? 'household_debt_service_ratio' : 'company_debt_service_ratio';
  facts.push([iso, ind, '', Number((v / 100).toFixed(4)), 'share', Number(t.slice(0, 4)), 'bis_dsr', 'WS_DSR; borrowers ' + who + '; ' + t, 'measured', '', (who === 'H' ? 'Households' : 'Companies outside finance') + ': interest and principal paid as a share of income, quarter ' + t]);
  const ok = v > 0 && v < (who === 'H' ? 30 : 100);
  checks.push([iso, ind, '', 'range', '', '', '', ok ? 'agrees' : 'differs_open', WHO, READ, 'Above 0 and below ' + (who === 'H' ? '30%' : '100%') + ' of income. No second publisher computes debt service ratios the same way', '', '']);
}
const SOURCES = [
  ['auclert_2019', 'Monetary policy and the redistribution channel. A. Auclert, NBER Working Paper 23451 (American Economic Review 2019)', 'National Bureau of Economic Research', 'https://www.nber.org/papers/w23451', 'quoted for findings; the author keeps all rights'],
  ['bis_dsr', 'Debt service ratios for the private non-financial sector, and their data documentation', 'Bank for International Settlements', 'https://data.bis.org/topics/DSR', 'Terms of permitted use of BIS statistics (https://data.bis.org/help/legal): free to use with the BIS named, no extra charge for it in a commercial work'],
];
const csv = (h, list) => h + '\n' + list.map((r) => r.map(quote).join(',')).join('\n') + '\n';
writeFileSync('data/effects/debt_service.csv', csv('effect_id,cause,outcome,form,default,low,high,unit,lag_months,applies_to,source_ids,locator,confidence,note', effects));
writeFileSync('data/facts/economy_debt_service.csv', csv('iso3,indicator,category,value,unit,year,source_id,locator,quality,method_id,note', facts));
writeFileSync('data/checks/economy_debt_service.csv', csv('iso3,indicator,category,check,second_source_id,second_value,difference_pct,result,checked_by,checked_on,note,second_year,compared_value', checks));
writeFileSync('data/sources/debt_service.csv', csv('source_id,title,publisher,url,accessed,licence', SOURCES.map(([id, t, p, u, l]) => [id, t, p, u, READ, l])));
console.log(JSON.stringify({ effects: effects.map((e) => [e[0], e[4], e[5], e[6]]), facts: facts.length, usa: facts.filter((f) => f[0] === 'USA').map((f) => [f[1], f[3], f[5]]) }));
await save();
