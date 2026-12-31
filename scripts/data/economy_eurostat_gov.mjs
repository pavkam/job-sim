// Where Eurostat has the notified value for 2025 and our IMF figure is an estimate (review: data/checks/economy_review_eurostat_gov.csv, rows that differ),
// take the Eurostat value (EDP notification: gov_10dd_edpt1 GD and B9, gov_10a_main TE; percent of GDP). Replaces those rows in data/facts/economy_imf.csv.
// Run after economy_imf.mjs: node scripts/data/economy_eurostat_gov.mjs
import { readFileSync, save, writeFileSync } from './lib/tables.mjs';

const q = (s) => (/[",\n]/.test(String(s)) ? '"' + String(s).replace(/"/g, '""') + '"' : String(s));
const parse = (l) => [...l.matchAll(/("(?:[^"]|"")*"|[^,]*)(?:,|$)/g)].slice(0, 11).map((m) => (m[1] ?? '').replace(/^"|"$/g, '').replace(/""/g, '"'));
const eu = new Map();
for (const l of readFileSync('data/checks/economy_review_eurostat_gov.csv', 'utf8').split('\n').slice(1).filter(Boolean)) {
  const c = parse(l);
  if (c[7] === 'differs_open' && (c[10] ?? '').includes('notified value')) {
    eu.set(c[0] + '|' + c[1], { v: Number(c[5]) / 100, code: /(gov_10[a-z_0-9]+ [A-Z0-9]+)/.exec(c[10] ?? '')?.[1] ?? 'gov_10dd_edpt1' });
  }
}
let n = 0;
const out = readFileSync('data/facts/economy_imf.csv', 'utf8')
  .split('\n')
  .map((l, i) => {
    if (i === 0 || l === '') {
      return l;
    }
    const c = parse(l);
    const e = eu.get(c[0] + '|' + c[1]);
    if (e === undefined || c[2] !== '') {
      return l;
    }
    n++;
    return [c[0], c[1], '', +e.v.toPrecision(6), c[4], c[5], 'eurostat_edp', 'Eurostat ' + e.code + ', general government (S13), percent of GDP, ' + c[5], 'measured', '', 'Taken from Eurostat because it holds the value notified by the country, where the IMF figure for this year is an estimate (found by the review, data/checks/economy_review_eurostat_gov.csv)'].map(q).join(',');
  })
  .join('\n');
writeFileSync('data/facts/economy_imf.csv', out);
const chk = readFileSync('data/checks/economy_imf.csv', 'utf8')
  .split('\n')
  .filter((l) => {
    const c = parse(l);
    return !(eu.has(c[0] + '|' + c[1]) && c[2] === '' && c[3] === 'second_source');
  })
  .join('\n');
writeFileSync('data/checks/economy_imf.csv', chk);
console.log('replaced', n, 'of', eu.size);
await save();
