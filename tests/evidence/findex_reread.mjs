// Savings months built from the Global Findex shares (data/facts/society.csv, savings_months): reread the four shares through Data360 and recompute the months.
// Usage: node tests/evidence/findex_reread.mjs   Writes data/checks/society_review_savings.csv
import { readCsv, save, writeCsv, getJson, pool } from './lib.mjs';
const today = new Date().toISOString().slice(0, 10);
const rows = [];
const tally = {};
const facts = readCsv('data/facts/society.csv').filter(
  f => f.indicator === 'savings_months' && /Global Findex, fin24ba/.test(f.locator),
);
const months = s => {
  const total = s.reduce((a, b) => a + b, 0);
  const share = s.map(x => (x / total) * 100);
  const edges = [0, 0.5, 1.5, 2.5, 4];
  let cum = 0;
  for (let i = 0; i < 4; i++) {
    if (cum + share[i] >= 50) {
      return edges[i] + ((50 - cum) / share[i]) * (edges[i + 1] - edges[i]);
    }
    cum += share[i];
  }
  return NaN;
};
await pool(facts, 6, async f => {
  const fresh = [];
  for (const code of ['BA', 'BB', 'BC', 'BD']) {
    const j = await getJson(
      'https://data360api.worldbank.org/data360/data?DATABASE_ID=WB_FINDEX&INDICATOR=WB_FINDEX_FIN24' +
        code +
        '&REF_AREA=' +
        f.iso3,
    );
    const o = (j?.value ?? []).find(
      v =>
        v.SEX === '_T' &&
        v.AGE === 'Y_GE15' &&
        v.URBANISATION === '_T' &&
        v.COMP_BREAKDOWN_1 === '_T' &&
        v.COMP_BREAKDOWN_2 === '_T' &&
        v.COMP_BREAKDOWN_3 === '_T' &&
        v.TIME_PERIOD === f.year,
    );
    fresh.push(o ? Number(o.OBS_VALUE) : undefined);
  }
  const printed = /shares ([\d.]+), ([\d.]+), ([\d.]+), ([\d.]+) %/
    .exec(f.locator)
    .slice(1, 5)
    .map(Number);
  let result;
  let diff = '';
  let note;
  let theirs = '';
  if (fresh.some(v => v === undefined)) {
    result = 'differs_open';
    note =
      'No value in a fresh read of fin24ba to fin24bd for this country and year (Data360 WB_FINDEX).';
  } else {
    const shareOk = fresh.every((v, i) => Math.abs(v - printed[i]) <= 0.06);
    const again = months(fresh);
    diff = (+f.value - again).toFixed(4);
    theirs = again.toFixed(3);
    result = shareOk && Math.abs(+f.value - again) <= 0.02 ? 'agrees' : 'differs_open';
    note =
      'Fresh Data360 read of the four Findex shares ' +
      fresh.map(v => v.toFixed(1)).join(', ') +
      ' (printed ' +
      printed.join(', ') +
      '); months recomputed from the unrounded shares by the stated method. Difference in months.';
  }
  tally[result] = (tally[result] || 0) + 1;
  rows.push({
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
});
writeCsv(
  'data/checks/society_review_savings.csv',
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
    .filter(r => r.result !== 'agrees')
    .slice(0, 20)
    .map(r => [r.iso3, r.second_value, r.difference_pct, r.note.slice(0, 90)].join(' | '))
    .join('\n'),
);
await save();
