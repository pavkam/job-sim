// Facts that no researcher check covers yet: ILO modelled rows are reread against the ILOSTAT download; estimated rows get a range check and an honest no_second_source row.
// Usage: node tests/evidence/unchecked_review.mjs ILO_DIR   (ILO_DIR holds EAP_2EAP_SEX_AGE_NB_A.csv and EMP_2EMP_SEX_AGE_NB_A.csv)
// Writes data/checks/review_unchecked.csv. Run it after the researchers' own checks have landed: it only covers what is still without a check.
import { readdirSync, readFileSync } from 'node:fs';
import { readCsv, writeCsv, parseCsv } from './lib.mjs';
const dir = process.argv[2];
const today = new Date().toISOString().slice(0, 10);
const own = 'review_unchecked.csv';
const ck = new Set();
for (const f of readdirSync('data/checks').filter(f => f.endsWith('.csv') && f !== own)) {
  for (const r of readCsv('data/checks/' + f)) {
    ck.add(r.iso3 + '|' + r.indicator + '|' + r.category);
  }
}
const ilo = {};
for (const [id, ind] of [
  ['EAP_2EAP_SEX_AGE_NB_A', 'workforce'],
  ['EMP_2EMP_SEX_AGE_NB_A', 'employment'],
]) {
  for (const r of parseCsv(readFileSync(dir + '/' + id + '.csv', 'utf8'))) {
    if (r.sex === 'SEX_T' && r.classif1 === 'AGE_YTHADULT_YGE15') {
      ilo[ind + '|' + r.ref_area + '|' + r.time] = Number(r.obs_value) * 1000;
    }
  }
}
const limits = {
  saving_rate_by_band: [-1, 1, 'share of income'],
  employment_by_occupation: [0, 1, 'share of employment'],
  homicide_rate: [0, 150, 'per 100,000'],
  prison_population: [0, 1500, 'per 100,000'],
  savings_months: [0, 60, 'months'],
  suicide_rate: [0, 100, 'per 100,000'],
  theft_rate: [0, 10000, 'per 100,000'],
  trust_in_government: [0, 1, 'share'],
  consumption_share_by_band: [0, 1, 'share of consumption'],
  income_share_by_band: [0, 1, 'share of income'],
  sector_value_added: [0, 1, 'share of GDP'],
  insured_theft_losses: [0, 0.01, 'share of GDP'],
  business_crime_cost: [0, 0.05, 'share of GDP'],
  office_vacancy: [0, 0.6, 'share of floor space'],
  mortgage_default_rate: [0, 0.5, 'share of mortgages'],
  office_loans: [0, 1, 'share of GDP'],
  assistance_replacement: [0, 1.2, 'share of net pay in work'],
  assistance_coverage: [0, 1, 'share of the people out of work'],
};
const rows = [];
const tally = {};
const push = (f, check, sid, theirs, result, diff, note) => {
  tally[f.indicator + ' ' + check + ' ' + result] =
    (tally[f.indicator + ' ' + check + ' ' + result] || 0) + 1;
  rows.push({
    iso3: f.iso3,
    indicator: f.indicator,
    category: f.category,
    check,
    second_source_id: sid,
    second_value: theirs ?? '',
    difference_pct: diff ?? '',
    result,
    checked_by: 'job-shock-review',
    checked_on: today,
    note,
  });
};
for (const file of readdirSync('data/facts').filter(f => f.endsWith('.csv'))) {
  for (const f of readCsv('data/facts/' + file)) {
    if (
      ck.has(f.iso3 + '|' + f.indicator + '|' + f.category) ||
      ck.has(f.iso3 + '|' + f.indicator + '|')
    ) {
      continue;
    }
    const v = +f.value;
    if (f.quality === 'modelled' && (f.indicator === 'workforce' || f.indicator === 'employment')) {
      const t = ilo[f.indicator + '|' + f.iso3 + '|' + f.year];
      if (t === undefined) {
        push(
          f,
          'source_reread',
          f.source_id,
          null,
          'differs_open',
          '',
          'No value for this country and year in a fresh ILOSTAT download.',
        );
      } else {
        const d = ((v - t) / t) * 100;
        push(
          f,
          'source_reread',
          f.source_id,
          t,
          Math.abs(d) < 0.01 ? 'agrees' : 'differs_open',
          d.toFixed(4),
          'Fresh ILOSTAT download (rplumber, thousands times 1000), same country and year; relative difference in percent.',
        );
      }
      continue;
    }
    const lim = limits[f.indicator];
    if (lim) {
      push(
        f,
        'range',
        '',
        '',
        v >= lim[0] && v <= lim[1] ? 'agrees' : 'differs_open',
        '',
        'Between ' + lim[0] + ' and ' + lim[1] + ' (' + lim[2] + ').',
      );
    }
    if (f.quality === 'modelled') {
      push(
        f,
        'second_source',
        '',
        '',
        'no_second_source',
        '',
        'Output of the publisher own model (' +
          f.source_id +
          '); no second published series exists for it. Checked only for range.',
      );
    }
    if (f.quality === 'estimated') {
      push(
        f,
        'second_source',
        '',
        '',
        'no_second_source',
        '',
        'Estimated by method ' +
          f.method_id +
          '; it fills a gap, so no published series exists to compare with. Checked only for range.',
      );
    }
  }
}
writeCsv(
  'data/checks/' + own,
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
    .map(r =>
      [r.iso3, r.indicator, r.category, r.check, r.second_value, r.difference_pct].join(' '),
    )
    .join('\n'),
);
