// Independent recomputation of employment_by_group for countries with their own occupation survey, from fresh ILOSTAT reads. Prints differences.
import { readFileSync } from 'node:fs';
import { readCsv, parseCsv, save, writeCsv } from './lib.mjs';
const dir = process.argv[2];
const occ = readCsv('data/taxonomy/occupations.csv').filter(o => o.level === '2');
const grp = {};
for (const o of occ) {
  for (const c of o.isco08.split(';')) {
    grp[c] = o.group;
  }
}
const facts = readCsv('data/facts/labour.csv').filter(r => r.indicator === 'employment_by_group');
const isco = {};
for (const r of readCsv('data/facts/labour_source.csv')) {
  if (r.indicator === 'employment_by_isco') {
    (isco[r.iso3] ??= {})[r.category] = +r.value;
  }
}
const sv = {};
for (const r of parseCsv(readFileSync(dir + '/OC2.csv', 'utf8'))) {
  const m = /^OC2_ISCO08_(\d\d)$/.exec(r.classif1);
  if (!m) {
    continue;
  }
  ((sv[r.ref_area] ??= {})[r.source + '|' + r.time] ??= {})[m[1]] = +r.obs_value * 1000;
}
const maj = c => (c[0] === '6' || c[0] === '9' ? '96' : c[0]);
const byIso = {};
for (const f of facts) {
  (byIso[f.iso3] ??= []).push(f);
}
const unmapped = {},
  big = [],
  cov = [],
  outRows = [];
let n = 0;
for (const [iso, rows] of Object.entries(byIso)) {
  if (!/BA:|BB:|BC:|BD:/.test(rows[0].locator)) {
    continue;
  }
  const mm = /survey ([A-Z]{2}:\d+), (\d{4})/.exec(rows[0].locator);
  if (!mm) {
    console.warn('no survey in locator', iso, rows[0].locator.slice(0, 80));
    continue;
  }
  const s = sv[iso]?.[mm[1] + '|' + mm[2]];
  if (!s) {
    console.warn('survey not found', iso, mm[0]);
    continue;
  }
  const M = isco[iso];
  const mine = {};
  const majTot = {};
  for (const [c, v] of Object.entries(s)) {
    if (!/^0/.test(c)) {
      majTot[maj(c)] = (majTot[maj(c)] || 0) + v;
    }
  }
  for (const [c, v] of Object.entries(s)) {
    const g = grp[c];
    const k = maj(c);
    if (k === '0') {
      continue;
    }
    if (!g) {
      unmapped[c] = (unmapped[c] || 0) + 1;
      continue;
    }
    mine[g] = (mine[g] || 0) + ((M[k] ?? 0) * v) / majTot[k];
  }
  const tot = Object.values(mine).reduce((a, b) => a + b, 0);
  n++;
  let mx = 0;
  for (const f of rows) {
    mx = Math.max(mx, Math.abs((mine[f.category] || 0) / tot - +f.value) * 100);
  }
  const sameMajors = Object.keys(M)
    .filter(k => (k !== '96' ? true : true))
    .every(k => majTot[k] || +M[k] === 0 || (k === '96' && majTot['96']));
  outRows.push({
    iso3: iso,
    indicator: 'employment_by_group',
    category: '',
    check: 'second_source',
    second_source_id: 'ilostat_lfs_isco2',
    second_value: '',
    difference_pct: mx.toFixed(3),
    result: mx < 0.3 ? 'agrees' : sameMajors ? 'differs_open' : 'differs_explained',
    checked_by: 'reviewer-1',
    checked_on: new Date().toISOString().slice(0, 10),
    note:
      'Recomputed from a fresh read of the survey ' +
      mm[1] +
      ' (' +
      mm[2] +
      ') and the ILO model ISCO majors with the published group mapping; difference is the largest gap in percentage points over the eight groups.' +
      (sameMajors
        ? ''
        : ' The survey has no codes for some ISCO major group; the researcher fills it from the cluster median, we did not.'),
  });
  for (const f of rows) {
    const m = (mine[f.category] || 0) / tot;
    if (Math.abs(m - +f.value) > 0.003) {
      big.push([iso, f.category, f.value, m.toFixed(4)]);
    }
  }
  cov.push([iso, (tot / Object.values(M).reduce((a, b) => a + b, 0)).toFixed(3)]);
}
console.warn('countries recomputed', n, 'unmapped codes (count of countries)', unmapped);
console.warn('group cells differing >0.3pp:', big.length);
console.warn(
  big
    .slice(0, 40)
    .map(x => x.join(' '))
    .join('\n'),
);
console.warn(
  'low mapped coverage',
  cov.filter(c => +c[1] < 0.97),
);
writeCsv(
  'data/checks/labour_review_groups.csv',
  [
    'iso3',
    'indicator',
    'category',
    'check',
    'second_source_id',
    'second_value',
    'difference_pct',
    'result',
    'checked_by',
    'checked_on',
    'note',
  ],
  outRows,
);
await save();
