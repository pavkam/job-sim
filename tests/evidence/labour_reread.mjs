// Source reread: every labour fact against a fresh download of the same ILOSTAT indicator, read by our own parser. Writes data/checks/labour_review_reread.csv
import { readFileSync } from 'node:fs';
import { readCsv, save, writeCsv, parseCsv } from './lib.mjs';
const dir = process.argv[2];
const load = id => parseCsv(readFileSync(dir + '/' + id + '.csv', 'utf8'));
const S = {}; // key -> value (as published units)
const put = (rows, ind, catFn) => {
  for (const r of rows) {
    if (r.sex !== 'SEX_T') {
      continue;
    }
    const c = catFn(r);
    if (c === null) {
      continue;
    }
    S[ind + '|' + r.ref_area + '|' + c + '|' + r.time] = Number(r.obs_value);
  }
};
put(load('EMP_2EMP_SEX_AGE_NB_A'), 'employment', r =>
  r.classif1 === 'AGE_YTHADULT_YGE15' ? '' : null,
);
put(load('EAP_2EAP_SEX_AGE_NB_A'), 'workforce', r =>
  r.classif1 === 'AGE_YTHADULT_YGE15' ? '' : null,
);
put(load('EAP_2WAP_SEX_AGE_RT_A'), 'participation_rate', r =>
  r.classif1 === 'AGE_YTHADULT_YGE15' ? '' : null,
);
put(load('EMP_2EMP_SEX_OCU_NB_A'), 'employment_by_isco', r => {
  const m = /^OCU_ISCO08_(\w+)$/.exec(r.classif1);
  return m ? m[1] : null;
});
put(load('EMP_2EMP_SEX_ECO_NB_A'), 'employment_by_isic_section', r => {
  const m = /^ECO_ISIC4_([A-U])$/.exec(r.classif1);
  return m ? m[1] : null;
});
const facts = [
  ...readCsv('data/facts/labour.csv'),
  ...readCsv('data/facts/labour_source.csv'),
].filter(r =>
  [
    'employment',
    'workforce',
    'participation_rate',
    'employment_by_isco',
    'employment_by_isic_section',
  ].includes(r.indicator),
);
const today = new Date().toISOString().slice(0, 10),
  out = [];
const tally = {};
for (const f of facts) {
  const iso = f.iso3 === 'WLD' ? 'X01' : f.iso3;
  const key = f.indicator + '|' + iso + '|' + f.category + '|' + f.year;
  const pub = S[key];
  let result,
    theirs = '',
    diff = '',
    note = 'Fresh read of the ILOSTAT bulk file, same indicator code as the locator.';
  if (pub === undefined) {
    result = 'differs_open';
    note =
      'No published value for this country, category and year in a fresh read of the indicator.';
  } else {
    const mult = f.indicator === 'participation_rate' ? 0.01 : f.unit === 'people' ? 1000 : 1;
    theirs = pub * mult;
    const d = ((Number(f.value) - theirs) / (theirs || 1)) * 100;
    diff = d.toFixed(4);
    result = Math.abs(d) < 0.01 ? 'agrees' : 'differs_open';
    if (result !== 'agrees') {
      note = 'Value differs from the published value times its unit.';
    }
  }
  tally[f.indicator + ' ' + result] = (tally[f.indicator + ' ' + result] || 0) + 1;
  out.push({
    iso3: f.iso3,
    indicator: f.indicator,
    category: f.category,
    check: 'source_reread',
    second_source_id: f.source_id,
    second_value: theirs,
    difference_pct: diff,
    result,
    checked_by: 'reviewer-1',
    checked_on: today,
    note,
  });
}
writeCsv(
  'data/checks/labour_review_reread.csv',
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
  out,
);
console.warn(tally);
console.warn(out.filter(r => r.result !== 'agrees').slice(0, 15));
await save();
