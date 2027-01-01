// Check the held-out US loan rates in src/engine/proofs/companyLoansThen.ts.
// Run with node scripts/data/bench_company_loans.mjs. RESUME=1 reuses the downloaded file.
// Federal Reserve Board, Charge-Off Rates, All Banks, seasonally adjusted, CI.
// https://www.federalreserve.gov/disclaimer.htm permits reuse of the Board's public information.
import { existsSync, mkdirSync, readFileSync } from 'node:fs';
import { curl } from './lib/download.mjs';

const dir = 'data/raw/loan-bench';
const file = dir + '/business.htm';
mkdirSync(dir, { recursive: true });
if (!process.env.RESUME || !existsSync(file)) {
  curl(['-fsSL', '-o', file, 'https://www.federalreserve.gov/releases/chargeoff/chgallsa.htm']);
}
const page = readFileSync(file, 'latin1');
if (!page.includes('id="CI">C&amp;I loans')) {
  throw new Error('Check the business loan series identifier');
}
const rows = new Map();
for (const [, id, date] of page.matchAll(/<th id="(date\d+)">(\d{4}:[1-4])<\/th>/g)) {
  const values = [...page.matchAll(new RegExp('headers=" CI ' + id + '">(-?[0-9.]+)&', 'g'))];
  if (rows.has(date) || values.length !== 1 || !Number.isFinite(Number(values[0][1]))) {
    throw new Error('Check the C&I observation for ' + date);
  }
  rows.set(date, Number(values[0][1]));
}
for (let year = 2007; year <= 2012; year++) {
  const rates = [1, 2, 3, 4].map(quarter => rows.get(year + ':' + quarter));
  if (!rates.every(Number.isFinite)) {
    throw new Error('Incomplete year ' + year);
  }
  const mean = rates.reduce((sum, rate) => sum + rate, 0) / 4;
  process.stdout.write(year + ' ' + JSON.stringify(rates) + ' mean ' + mean.toFixed(4) + '\n');
}
