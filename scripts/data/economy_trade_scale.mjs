// Partner exports are goods only, from the exporter's customs report, while total exports (World Bank or UN national accounts) are goods and services.
// Where the goods to all partners add up to more than the total exports of goods and services (the review found 16 such countries: different GDP year, re-exports or
// currency basis), scale the partner shares down so that they add up to the total and keep the mix of partners. Marked estimated (m_trade_scaled).
// Run after economy_trade.mjs and economy_un.mjs: node scripts/data/economy_trade_scale.mjs
import { readFileSync, save, writeFileSync } from './lib/tables.mjs';

const q = (s) => (/[",\n]/.test(String(s)) ? '"' + String(s).replace(/"/g, '""') + '"' : String(s));
const parse = (l) => [...l.matchAll(/("(?:[^"]|"")*"|[^,]*)(?:,|$)/g)].slice(0, 11).map((m) => (m[1] ?? '').replace(/^"|"$/g, '').replace(/""/g, '"'));
const exp = new Map();
const years = new Map();
// Taiwan's figures stand in a file of their own.
for (const file of ['economy.csv', 'economy_taiwan.csv']) {
  for (const l of readFileSync('data/facts/' + file, 'utf8').split('\n').slice(1).filter(Boolean)) {
    const c = parse(l);
    if (c[1] === 'exports' && c[2] === '') {
      exp.set(c[0], Number(c[3]));
      years.set(c[0], c[5]);
    }
  }
}
const lines = readFileSync('data/facts/economy_trade.csv', 'utf8').split('\n');
const sum = new Map();
for (const l of lines.slice(1).filter(Boolean)) {
  const c = parse(l);
  if (c[1] === 'exports_to') {
    sum.set(c[0], (sum.get(c[0]) ?? 0) + Number(c[3]));
  }
}
// a country scaled before is left as it is: scaling again would only move the rounding (npm run derive runs this each time)
const done = new Set();
for (const l of lines.slice(1).filter(Boolean)) {
  const c = parse(l);
  if (c[1] === 'exports_to' && c[9] === 'm_trade_scaled') {
    done.add(c[0]);
  }
}
const scaled = new Set();
const out = lines.map((l, i) => {
  if (i === 0 || l === '') {
    return l;
  }
  const c = parse(l);
  const e = exp.get(c[0] ?? '');
  const s = sum.get(c[0] ?? '');
  if (c[1] === 'exports_to' && c[9] === 'm_trade_common_year') {
    if (years.get(c[0]) !== c[5] || !(s <= e + 1e-12)) {throw new Error('Refresh '+c[0]+' in align_trade.mjs after changing the national accounts');}
    return l;
  }
  if (c[1] === 'exports_to' && done.has(c[0])) {
    return l.replace(/(; scaled)+/, '; scaled'); // earlier runs wrote it more than once
  }
  if (c[1] !== 'exports_to' || e === undefined || s === undefined || s <= e) {
    return l;
  }
  scaled.add(c[0]);
  const v = Number(c[3]) * e / s;
  const year=years.get(c[0]);
  return [c[0], c[1], c[2], v, c[4], c[5], c[6], c[7] + '; scaled to total exports in ' + year, 'estimated', 'm_trade_scaled', (c[10] ?? '') + '. The partners in ' + c[5] + ' add up to ' + s.toPrecision(6) + ' of GDP, more than all exports of goods and services in ' + year + ' (' + e.toPrecision(6) + '). Each share was multiplied by ' + (e / s).toPrecision(6) + ' to preserve the mix. ' + (c[5]===year ? 'Customs and the national accounts can cover different goods.' : 'The different years add uncertainty about the size and mix of exports.')].map(q).join(',');
});
writeFileSync('data/facts/economy_trade.csv', out.join('\n'));
console.log('scaled countries', scaled.size, [...scaled].join(' '));
await save();
