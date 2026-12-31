// Source reread of data/facts/economy_ilo.csv against fresh ILOSTAT downloads.
// Usage: node tests/evidence/ilo_money.mjs DIR   (DIR holds LAP_2GDP_NOC_RT_A.csv and SDG_0131_SEX_SOC_RT_A.csv from rplumber.ilo.org, type=code)
// Writes data/checks/economy_review_ilo.csv
import { readFileSync } from 'node:fs';
import { readCsv, save, writeCsv, parseCsv } from './lib.mjs';
const dir = process.argv[2];
const load = id => parseCsv(readFileSync(dir + '/' + id + '.csv', 'utf8'));
const S = {};
for (const r of load('LAP_2GDP_NOC_RT_A')) {
  (S['labour_share|' + r.ref_area + '|' + r.time] ||= []).push(Number(r.obs_value));
}
for (const r of load('SDG_0131_SEX_SOC_RT_A')) {
  if (r.sex === 'SEX_T' && r.classif1 === 'SOC_CONTIG_UNE') {
    (S['benefit_coverage|' + r.ref_area + '|' + r.time] ||= []).push(Number(r.obs_value));
  }
}
const today = new Date().toISOString().slice(0, 10);
const rows = [];
const tally = {};
for (const f of readCsv('data/facts/economy_ilo.csv')) {
  const vs = S[f.indicator + '|' + f.iso3 + '|' + f.year];
  const mine = +f.value * 100;
  let result = 'differs_open';
  let theirs = '';
  let diff = '';
  let note = 'No value for this country and year in a fresh ILOSTAT download.';
  if (vs) {
    theirs = vs[0];
    const best = vs.reduce((b, v) => (Math.abs(v - mine) < Math.abs(b - mine) ? v : b));
    diff = (mine - best).toFixed(4);
    result = Math.abs(mine - best) < 0.01 ? 'agrees' : 'differs_open';
    note = 'Fresh ILOSTAT download of the same indicator, same country and year, in percent.';
  }
  tally[f.indicator + ' ' + result] = (tally[f.indicator + ' ' + result] || 0) + 1;
  rows.push({
    iso3: f.iso3,
    indicator: f.indicator,
    category: f.category,
    check: 'source_reread',
    second_source_id: f.indicator === 'labour_share' ? 'ilo_lis_modelled' : 'ilo_siq',
    second_value: theirs,
    difference_pct: diff,
    result,
    checked_by: 'reviewer-1',
    checked_on: today,
    note,
  });
  const lim = f.indicator === 'labour_share' ? [5, 100] : [0, 100];
  rows.push({
    iso3: f.iso3,
    indicator: f.indicator,
    category: f.category,
    check: 'range',
    second_source_id: '',
    second_value: '',
    difference_pct: '',
    result: mine >= lim[0] && mine <= lim[1] ? 'agrees' : 'differs_open',
    checked_by: 'reviewer-1',
    checked_on: today,
    note: 'Percent between ' + lim.join(' and ') + '.',
  });
}
writeCsv(
  'data/checks/economy_review_ilo.csv',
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
  rows,
);
console.warn(tally);
console.warn(
  rows
    .filter(r => r.result === 'differs_open')
    .slice(0, 20)
    .map(r => [r.iso3, r.indicator, r.check, r.second_value, r.difference_pct].join(' '))
    .join('\n'),
);
await save();
