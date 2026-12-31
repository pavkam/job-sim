// How well is every number that is not our own estimate checked? Per indicator: second source agrees, differs (open or explained), only reread or range or total, or nothing.
// Usage: node tests/evidence/coverage.mjs   Prints a table and writes .tmp/coverage.json
import { readdirSync, writeFileSync } from '../../scripts/data/lib/tables.mjs';
import { readCsv } from './lib.mjs';
const checks = new Map();
const add = (key, r) => {
  (checks.get(key) ?? checks.set(key, []).get(key)).push(r);
};
const openByFile = {};
for (const f of readdirSync('data/checks').filter(f => f.endsWith('.csv'))) {
  for (const r of readCsv('data/checks/' + f)) {
    add(r.iso3 + '/' + r.indicator + '/' + r.category, r);
    if (r.result === 'differs_open') {
      const k = f + ' ' + r.indicator;
      openByFile[k] = (openByFile[k] || 0) + 1;
    }
  }
}
const rank = rs => {
  const second = rs.filter(r => r.check === 'second_source');
  if (second.some(r => r.result === 'differs_open')) {
    return 'open';
  }
  if (second.some(r => r.result === 'agrees' || r.result === 'differs_explained')) {
    return 'second_source';
  }
  if (rs.some(r => r.check === 'source_reread' && r.result === 'agrees')) {
    return 'reread_only';
  }
  return 'no_second_source';
};
const by = {};
for (const f of readdirSync('data/facts').filter(f => f.endsWith('.csv'))) {
  for (const r of readCsv('data/facts/' + f)) {
    if (r.quality === 'estimated') {
      continue;
    }
    const rs = [
      ...(checks.get(r.iso3 + '/' + r.indicator + '/' + r.category) ?? []),
      ...(checks.get(r.iso3 + '/' + r.indicator + '/') ?? []),
    ];
    const k = f.replace('.csv', '') + ' ' + r.indicator;
    const b = (by[k] ||= { second_source: 0, open: 0, reread_only: 0, no_second_source: 0, n: 0 });
    b[rank(rs)]++;
    b.n++;
  }
}
writeFileSync('.tmp/coverage.json', JSON.stringify({ by, openByFile }, null, 1));
const total = { second_source: 0, open: 0, reread_only: 0, no_second_source: 0, n: 0 };
for (const b of Object.values(by)) {
  for (const k of Object.keys(total)) {
    total[k] += b[k];
  }
}
process.stdout.write('TOTAL ' + JSON.stringify(total) + '\n');
process.stdout.write(
  Object.entries(by)
    .sort(
      (a, b) =>
        b[1].no_second_source + b[1].reread_only - (a[1].no_second_source + a[1].reread_only),
    )
    .map(([k, b]) =>
      [
        k.padEnd(52),
        String(b.n).padStart(6),
        'second',
        String(b.second_source).padStart(5),
        'open',
        String(b.open).padStart(4),
        'reread',
        String(b.reread_only).padStart(5),
        'none',
        String(b.no_second_source).padStart(5),
      ].join(' '),
    )
    .join('\n') + '\n',
);
