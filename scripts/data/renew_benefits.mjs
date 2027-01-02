// Re-read 28 coverage figures and the 21 dated national insurance cases.
// node scripts/data/renew_benefits.mjs [--apply | --verify] uses local source files only.
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { keepEach } from '../world/records.mjs';
import { key, review, middle, total } from './lib/review-edition.mjs';
import { readTable } from './lib/csv.mjs';
import { pdfText, quoteFrom } from './lib/pdf.mjs';
import { reviewEntries, reviewEligibility, reviewOECD } from './lib/benefit-eligibility.mjs';
import { laws, lawFacts } from './lib/national-cases.mjs';
import { archive, previous } from './lib/benefit-archive.mjs';
import { describeSchedule, fourPlaces, refreshedLaws } from './lib/benefit-schedules.mjs';
import {
  links,
  readOn,
  currentLawFacts,
  methods,
  formulas,
  finnishUnemployed,
  finnishCountSource,
} from './lib/benefit-edition.mjs';
const coverage = 'benefit_coverage';
const amount = 'benefit_replacement';
const lengthOf = 'benefit_months';
const last = 'benefit_paid_months';
const steps = 'benefit_steps';
const afterLoss = 'benefit_right_after_job_loss';
const reviews = await review([
  coverage,
  amount,
  lengthOf,
  last,
  steps,
  afterLoss,
  'assistance_coverage',
  'workforce',
  'unemployment_rate',
  'average_pay',
  'gdp',
]);
const { known, facts, add } = reviews;
const raw = 'data/raw/renewal/';
const replacements = new Map();
const put = f => replacements.set(key(f), f);
const change = (f, patch) => put({ ...f, ...patch });
const val = (iso3, indicator) => Number(known(iso3, indicator).value);
const readPdf = file =>
  pdfText(raw + file + '.pdf')
    .replace(/-\s+/gu, '')
    .replace(/\s+/gu, ' ');
const ilostat = readTable(raw + 'social.csv').filter(
  r => r.sex === 'SEX_T' && r.classif1 === 'SOC_CONTIG_UNE' && r.obs_value !== '',
);
for (const iso of 'ARG AUT BHS BRB BRA CHN CZE ECU JPN KWT KGZ LAO MLT MNG NCL POL KOR RUS SRB SVN ZAF CHE TZA URY VNM'.split(
  ' ',
)) {
  const f = known(iso, coverage);
  const rows = ilostat.filter(r => r.ref_area === iso && +r.time === +f.year);
  assert.equal(rows.length, 1, iso);
  const r = rows[0];
  add(
    f,
    +r.obs_value / 100,
    'ILO SDG_0131_SEX_SOC_RT_A ' +
      r.source +
      ' in ' +
      r.time +
      ', both sexes, SOC_CONTIG_UNE ' +
      r.obs_value +
      '% divided by 100. Kept the year of the recorded scheme.',
    { check: 'source_reread' },
  );
}
quoteFrom(
  readPdf('USA'),
  'NELP',
  'in 2024, only 27 percent of unemployed workers nationwide received UI benefits',
);
add(
  known('USA', coverage),
  0.27,
  'July 2025 UI brief p. 1, 2024 national recipients as a percentage of unemployed workers, 27%.',
  { check: 'source_reread', year: 2024 },
);
quoteFrom(
  readPdf('DEU'),
  'BA',
  'im Jahresdurchschnitt rund 999.000 Menschen Arbeitslosengeld erhalten',
);
const german = 999000 / (val('DEU', 'workforce') * val('DEU', 'unemployment_rate'));
assert.equal(fourPlaces(german), 0.5939);
add(
  known('DEU', coverage),
  german,
  '2025 mean of 999,000 insurance recipients, excluding Bürgergeld, over 44,265,222 × 3.8% (ILO, 2025).',
  { rounded: fourPlaces(german) },
);
const book = readFileSync(raw + 'finland.html', 'utf8')
  .replace(/<[^>]*>/g, ' ')
  .replace(/\s+/g, ' ');
for (const part of [
  '122,512 Recipients of earnings-related unemployment allowance',
  '33,760 Recipients of basic unemployment allowance',
  '176,133 Recipients of labour market subsidy',
]) {
  quoteFrom(book, 'Kela', part);
}
const recipients = 122512 + 33760;
const old = fourPlaces(recipients / (val('FIN', 'workforce') * val('FIN', 'unemployment_rate')));
assert.equal(old, 0.5598);
const insurance = fourPlaces(recipients / finnishUnemployed);
const ratio = known('FIN', coverage);
change(ratio, {
  value: insurance,
  quality: 'estimated',
  method_id: 'm_december_insurance',
  locator:
    'Kela yearbook 2024, 122,512 earnings-related and 33,760 basic allowances at year-end. ' +
    finnishCountSource +
    '.',
  note:
    'Insurance only. ILO figure 1.0000 (2019) also counts means-tested support; insurance ratio ' +
    insurance +
    '. Excludes 176,133 on labour market subsidy. Year-end recipients and the December survey cover different populations.',
});
const errors = [
  {
    iso3: 'FIN',
    indicator: coverage,
    category: '',
    low: fourPlaces(recipients / (finnishUnemployed + 22000)),
    high: fourPlaces(recipients / (finnishUnemployed - 22000)),
    covers: '',
    source_id: '',
    locator: finnishCountSource + '. Only the sampling uncertainty in the denominator is included.',
  },
];
const support = known('FIN', 'assistance_coverage');
const allSchemes = ilostat.find(r => r.ref_area === 'FIN' && r.time === support.year);
assert.equal(+allSchemes.obs_value, 100);
const assisted = (+allSchemes.obs_value / 100 - insurance) / (1 - insurance);
assert.equal(+support.value, fourPlaces((0.66 + assisted) / 2));
change(support, {
  locator: support.locator.replace(/insurance ratio [\d.]+/, 'insurance ratio ' + insurance),
});
const survey = (table, dim) =>
  new Map(
    readTable(raw + table + '.csv', line => line.startsWith('FIN,BA:2486,'))
      .filter(
        r =>
          r.sex === 'SEX_T' &&
          r.time === '2025' &&
          (dim === 'classif1' || r.classif1 === 'AGE_YTHADULT_YGE15'),
      )
      .map(r => [r[dim], +r.obs_value]),
  );
const work = survey('UNE_TUNE_SEX_CAT_NB_A', 'classif1');
const previousWork = work.get('CAT_UNE_PRE') / (work.get('CAT_UNE_PRE') + work.get('CAT_UNE_FJS'));
const ages = survey('UNE_TUNE_SEX_AGE_DUR_NB_A', 'classif2');
const counts = 'MLT1 MGE1LT3 MGE3LT6 MGE6LT12 MGE12LT24 MGE24'
  .split(' ')
  .map(band => ages.get('DUR_DETAILS_' + band));
assert.equal(val('FIN', lengthOf), 18);
const within = (total(counts.slice(0, 4)) + counts[4] / 2) / total(counts);
assert.equal(fourPlaces(old / (previousWork * within)), 0.7987);
const newly = fourPlaces(insurance / (previousWork * within));
assert(newly <= 1);
const right = known('FIN', afterLoss);
change(right, {
  value: newly,
  locator:
    'December 2024 insurance ratio ' +
    insurance +
    ' / (worked before ' +
    previousWork.toFixed(3) +
    ' (2025, UNE_TUNE_SEX_CAT_NB_A) x out of work under 18 months ' +
    within.toFixed(3) +
    ' (2025, UNE_TUNE_SEX_AGE_DUR_NB_A))',
});
console.log('Finland', insurance, newly, errors[0].low, errors[0].high);
const history = archive(val('DZA', 'average_pay'));
const onFile = iso =>
  facts
    .filter(f => f.iso3 === iso && f.indicator === steps)
    .map(f => [+f.category.slice(1), +f.value])
    .sort(([a], [b]) => a - b);
quoteFrom(readPdf('THA-pay'), 'NSO Table 18', '15,853 17,382 13,992 19,932');
for (const [iso, [rates, note]] of Object.entries(history)) {
  const dated = describeSchedule(rates);
  const oldCase = previous[iso];
  const base = known(iso, amount);
  if (oldCase) {
    const { year, ...expected } = oldCase;
    assert.deepEqual(dated, expected, iso);
    if (+base.year === year) {
      assert.equal(+base.value, dated.second);
      assert.equal(val(iso, lengthOf), dated.threshold);
      assert.deepEqual(onFile(iso), dated.steps);
    } else {
      assert.equal(+base.year, 2026);
    }
    currentLawFacts(iso).forEach(put);
    continue;
  }
  assert.deepEqual(onFile(iso), dated.steps, iso);
  add(base, rates[1], note + ' Recalculated month two before rounding.', { rounded: dated.second });
  const duration = known(iso, lengthOf);
  assert.equal(+duration.value, dated.threshold);
  if (!['BHR', 'DZA'].includes(iso)) {
    add(duration, dated.threshold, note + ' Last month paying at least 90% of month two.');
  }
  // The change points are also independent evidence for the schedule audit.
  for (const [m, v] of dated.steps) {
    const row = known(iso, steps, 'm' + m);
    add(row, rates[m - 1] ?? 0, note + ' Month ' + m + ' of the full schedule.', { rounded: v });
  }
  if (laws[iso]) {
    const final = lawFacts(iso).find(f=>f.indicator===last);
    assert.equal(dated.paid, final.value);
    put(final);
    continue;
  }
  put({
    ...duration,
    indicator: last,
    value: dated.paid,
    quality: 'estimated',
    method_id: 'm_last_payment',
    locator: 'Complete schedule ends at month ' + (dated.paid + 1) + ' with zero. ' + note,
  });
}

const eligible = reviewEligibility(
  reviews,
  ilostat,
  raw,
  new Map(
    [...replacements.values()].filter(f => f.indicator === last).map(f => [f.iso3, +f.value]),
  ),
  change,
);
await reviewOECD(reviews);
await reviewEntries(reviews, raw);
assert.equal(eligible.length, 0);
const current = f => Number((replacements.get(key(f)) ?? f).value);
const significant = value => Number(value.toPrecision(6));
let medians = 0;
for (const f of facts.filter(
  f => [coverage, amount, lengthOf].includes(f.indicator) && f.method_id === 'm_fill_median',
)) {
  const donors = f.locator.split('. ').at(-1).split(', ');
  if (!donors.some(c => (f.indicator === coverage ? c === 'FIN' : c in refreshedLaws))) {
    continue;
  }
  const inputs = donors.map(c => known(c, f.indicator));
  assert(
    inputs.every(r => r && r.method_id !== 'm_fill_median'),
    key(f),
  );
  const value = significant(middle(inputs.map(current)));
  if (value !== +f.value || (f.note ?? '').includes('Insurance schedules reviewed')) {
    change(f, {
      value,
      note: 'Insurance schedules reviewed in January 2027. Median of the listed countries at their recorded dates, with 2025 as reference year.',
    });
  }
  medians++;
}
for (const indicator of [coverage, amount]) {
  const world = known('WLD', indicator);
  const countries = facts.filter(
    f => f.indicator === indicator && f.iso3 !== 'WLD' && known(f.iso3, 'gdp'),
  );
  const weighted = countries.map(f => val(f.iso3, 'gdp'));
  const value = significant(
    total(countries.map((f, i) => weighted[i] * current(f))) / total(weighted),
  );
  const all = total(
    facts.filter(f => f.iso3 !== 'WLD' && f.indicator === 'gdp').map(f => +f.value),
  );
  const share = Math.round((100 * total(weighted)) / all);
  const direct = Math.round(
    (100 * total(countries.map((f, i) => (f.method_id === 'm_fill_median' ? 0 : weighted[i])))) /
      all,
  );
  assert(share >= 60);
  change(world, {
    value,
    locator:
      'Mean weighted by GDP of ' +
      countries.length +
      ' countries covering ' +
      share +
      '% of world GDP. Countries with a figure before filling account for ' +
      direct +
      '% of world GDP.',
  });
}
const changed = [...replacements.values()];
console.log(
  'Recomputed',
  medians,
  'medians. Current checks',
  reviews.checks.length,
  'new or revised',
  changed.length,
);
for (const f of changed.filter(f => [coverage, amount, lengthOf].includes(f.indicator))) {
  console.log(key(f), f.value);
}
const mine = r => replacements.has(key(r));
const own = changed.map(({ iso3, indicator, category }) => ({
  iso3,
  indicator,
  category,
  check: 'source_reread',
  result: 'no_second_source',
  checked_by: 'lead',
  checked_on: readOn,
  note: 'Recalculated in the January 2027 insurance update. A different reader must check the result.',
}));
if (process.argv.includes('--apply')) {
  await keepEach([
    { by: 'lead', mine: () => false, checks: reviews.checks },
    { by: 'lead', mine, facts: changed, checks: own, sources: links, methods, formulas },
    { by: 'lead', mine: f => f.iso3 === 'FIN' && f.indicator === coverage, errors },
  ]);
}
if (process.argv.includes('--verify')) {
  reviews.compare();
  for (const f of changed) {
    const saved = known(f.iso3, f.indicator, f.category);
    for (const [k, v] of Object.entries(f)) {
      assert.equal(saved[k], String(v), key(f) + ' ' + k);
    }
    assert(
      reviews.history(saved).some(c => c.cells.own === 'yes' && c.cells.checked_by === 'lead'),
      key(f),
    );
  }
  for (const [iso, law] of Object.entries(refreshedLaws)) {
    assert.deepEqual(onFile(iso), describeSchedule(law.rates).steps);
  }
}
