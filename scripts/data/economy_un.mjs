// Where the review found that the UN national accounts add up to GDP and the World Bank series does not, take the UN figure.
// Reads data/checks/economy_review_sna.csv (rows marked "should replace ours"), and replaces those rows in data/facts/economy.csv.
// Run after economy.mjs: node scripts/data/economy_un.mjs
import { readFileSync, writeFileSync } from 'node:fs';

const q = (s) => (/[",\n]/.test(String(s)) ? '"' + String(s).replace(/"/g, '""') + '"' : String(s));
const parse = (l) => [...l.matchAll(/("(?:[^"]|"")*"|[^,]*)(?:,|$)/g)].slice(0, 11).map((m) => (m[1] ?? '').replace(/^"|"$/g, '').replace(/""/g, '"'));
const un = new Map();
for (const l of readFileSync('data/checks/economy_review_sna.csv', 'utf8').split('\n').slice(1).filter(Boolean)) {
  const c = parse(l);
  if (c[7] === 'differs_open' && (c[10] ?? '').includes('should replace ours')) {
    un.set(c[0] + '|' + c[1], Number(c[5]));
  }
}
let n = 0;
const out = readFileSync('data/facts/economy.csv', 'utf8')
  .split('\n')
  .map((l, i) => {
    if (i === 0 || l === '') {
      return l;
    }
    const c = parse(l);
    const v = un.get(c[0] + '|' + c[1]);
    if (v === undefined || c[2] !== '') {
      return l;
    }
    n++;
    return [c[0], c[1], '', +v.toPrecision(10), c[4], c[5], 'un_sna_main_aggregates', 'UN Analysis of Main Aggregates (AMA), GDP and its breakdown at current prices in US dollars; share of GDP, year ' + c[5], 'measured', '', 'Taken from the UN because its parts add up to GDP and the World Bank series does not (found by the review, data/checks/economy_review_sna.csv)'].map(q).join(',');
  })
  .join('\n');
writeFileSync('data/facts/economy.csv', out);
// our own "only the World Bank was read" rows for these no longer say the truth: the review file holds the second-source check
const chk = readFileSync('data/checks/economy.csv', 'utf8')
  .split('\n')
  .filter((l) => {
    const c = parse(l);
    return !(un.has(c[0] + '|' + c[1]) && c[2] === '' && c[3] === 'second_source');
  })
  .join('\n');
writeFileSync('data/checks/economy.csv', chk);
console.log('replaced', n, 'of', un.size);
