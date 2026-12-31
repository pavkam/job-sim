// Society facts: reread against the publishers (World Bank via Data360, WHO GHO) and life expectancy against a second publisher.
// Usage: node tests/evidence/society_reread.mjs DIR   (DIR holds SDGSUICIDE.json, WHOSIS_000001.json from ghoapi, filtered to SEX_BTSX)
import { readFileSync } from 'node:fs';
import { readCsv, save, writeCsv, wdi, pool } from './lib.mjs';
const dir = process.argv[2];
const facts = readCsv('data/facts/society.csv');
const gho = id =>
  JSON.parse(readFileSync(dir + '/' + id + '.json', 'utf8')).value.filter(
    r => r.SpatialDimType === 'COUNTRY' && r.Dim1 === 'SEX_BTSX',
  );
const suic = {};
for (const r of gho('SDGSUICIDE')) {
  if (r.Dim2 === 'AGEGROUP_YEARSALL') {
    suic[r.SpatialDim + '|' + r.TimeDim] = r.NumericValue;
  }
}
const lex = {};
for (const r of gho('WHOSIS_000001')) {
  lex[r.SpatialDim + '|' + r.TimeDim] = r.NumericValue;
}
const isos = [...new Set(facts.filter(f => f.source_id.startsWith('wb_')).map(f => f.iso3))];
const wb = {};
await pool(isos, 8, async iso => {
  wb[iso] = {
    VC_IHR_PSRC_P5: await wdi('VC.IHR.PSRC.P5', iso),
    SP_DYN_LE00_IN: await wdi('SP.DYN.LE00.IN', iso),
  };
});
const today = new Date().toISOString().slice(0, 10);
const out = [];
const tally = {};
const push = (f, check, sid, theirs, note, tol, resultOverride) => {
  const d =
    theirs === undefined ? null : theirs === 0 ? +f.value : ((+f.value - theirs) / theirs) * 100;
  const result =
    resultOverride ??
    (d === null
      ? 'no_second_source'
      : Math.abs(d) <= tol || Math.abs(f.value - theirs) < 1e-3
        ? 'agrees'
        : 'differs_open');
  tally[f.indicator + ' ' + check + ' ' + result] =
    (tally[f.indicator + ' ' + check + ' ' + result] || 0) + 1;
  out.push({
    iso3: f.iso3,
    indicator: f.indicator,
    category: f.category,
    check,
    second_source_id: sid,
    second_value: theirs ?? '',
    difference_pct: d === null ? '' : d.toFixed(3),
    result,
    checked_by: 'reviewer-1',
    checked_on: today,
    note,
  });
};
for (const f of facts) {
  if (f.indicator === 'homicide_rate') {
    const v = wb[f.iso3]?.VC_IHR_PSRC_P5?.[f.year];
    push(
      f,
      'source_reread',
      f.source_id,
      v,
      'Fresh read of WDI VC.IHR.PSRC.P5 through Data360, same year.',
      0.05,
    );
  } else if (f.indicator === 'life_expectancy') {
    if (f.source_id === 'wb_wdi_life_expectancy') {
      const v = wb[f.iso3]?.SP_DYN_LE00_IN?.[f.year];
      push(
        f,
        'source_reread',
        f.source_id,
        v,
        'Fresh read of WDI SP.DYN.LE00.IN through Data360, same year.',
        0.05,
      );
    }
    const wy = String(Math.min(+f.year, 2023));
    const w = lex[f.iso3 + '|' + wy];
    const mine = wb[f.iso3]?.SP_DYN_LE00_IN?.[wy];
    if (mine === undefined) {
      push(
        f,
        'second_source',
        'who_gho_life_expectancy',
        undefined,
        'No World Bank value for ' + wy + '.',
        3,
      );
    } else {
      push(
        { ...f, value: mine },
        'second_source',
        'who_gho_life_expectancy',
        w,
        'WHO GHO WHOSIS_000001, both sexes, ' +
          wy +
          ' (latest WHO year) against the World Bank/UN value of the same year (' +
          mine +
          '); WHO life tables against UN population estimates. The fact year is ' +
          f.year +
          '.',
        3,
      );
    }
  } else if (f.indicator === 'suicide_rate') {
    const v = suic[f.iso3 + '|' + f.year];
    push(
      f,
      'source_reread',
      f.source_id,
      v,
      'Fresh read of WHO GHO SDGSUICIDE, both sexes, all ages, same year.',
      0.05,
    );
  }
}
writeCsv(
  'data/checks/society_review.csv',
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
const bad = out
  .filter(r => r.result === 'differs_open')
  .sort((a, b) => Math.abs(b.difference_pct) - Math.abs(a.difference_pct));
console.warn(
  bad
    .slice(0, 12)
    .map(r => [r.iso3, r.indicator, r.check, r.second_value, r.difference_pct].join(' '))
    .join('\n'),
);
await save();
