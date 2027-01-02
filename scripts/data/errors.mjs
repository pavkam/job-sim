// The errors that publishers state for numbers we use, as they state them: data/errors/published.csv.
// (1) Homes lived in by their owner, United States: the margin of error in Table 4 of the Census Bureau's release.
// Looked at and without any error for each number: ILOSTAT, the World Bank's Poverty and Inequality Platform.
// Usage: node scripts/data/errors.mjs
import { mkdirSync } from 'node:fs';
import { parseLine, quote } from './lib/csv.mjs';
import { pdfText, quoteFrom } from './lib/pdf.mjs';
import { curl } from './lib/download.mjs';
import { readFileSync, readdirSync, save, writeFileSync } from './lib/tables.mjs';

const RAW = 'data/raw/errors/';
mkdirSync(RAW, { recursive: true });
mkdirSync('data/errors', { recursive: true });
const fetchTo = (url, file) => {
  curl(['-sS', '-L', '--fail', '--max-time', '300', '-A', 'Mozilla/5.0 (data research)', '-o', RAW + file, url]);
  return RAW + file;
};
const facts = readdirSync('data/facts').filter(f => f.endsWith('.csv')).flatMap(f => readFileSync('data/facts/' + f, 'utf8').split('\n'));
/** Our value, year and source. */
const ours = (iso3, indicator) => {
  const row = parseLine(facts.find(line => line.startsWith(iso3 + ',' + indicator + ',,')) ?? '');
  return row.length > 1 && { value: Number(row[3]), year: row[5], source: row[6] };
};
// Preserve the model's allocation limits and other ranges derived from estimates.
const rows = readFileSync('data/errors/published.csv','utf8').trimEnd().split(/\r?\n/).slice(1).map(parseLine).filter(cells=>!cells[5]);

const hvs = pdfText(fetchTo('https://www.census.gov/housing/hvs/files/qtr425/Q425press.pdf', 'hvs2025q4.pdf'));
quoteFrom(hvs, 'The Census release', 'The homeownership rate of 65.7 percent');
quoteFrom(hvs, 'The Census release', 'This number, when added to and subtracted from the estimate, forms the 90 percent confidence interval.');
// In the last column of Table 4 the 21 rates stand first, from 2025 (65.7*) back to 2005, then their 21 margins.
const margin = Number(/65\.7\*(?:\s+\d\d\.\d){20}\s+(\d\.\d)/.exec(hvs)?.[1]);
const home = ours('USA', 'home_ownership_rate');
if (!(margin > 0) || home.value !== 0.657 || home.source !== 'census_hvs_2025q4') {
  throw new Error('Table 4 of the Census release reads differently');
}
rows.push(['USA', 'home_ownership_rate', '', Number((home.value - margin / 100).toFixed(4)), Number((home.value + margin / 100).toFixed(4)), 0.9, 'census_hvs_2025q4', `Table 4, fourth quarter 2025: margin of error ${margin} points, for a 90% interval`]);

const csv = (head, lines) => [head, ...lines.map(line => line.map(cell => quote(String(cell))).join(','))].join('\n') + '\n';
writeFileSync('data/errors/published.csv', csv('iso3,indicator,category,low,high,covers,source_id,locator', rows));
console.log(rows.length + ' errors');
await save();
