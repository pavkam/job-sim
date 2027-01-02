import { createReadStream } from 'node:fs';
import { createInterface } from 'node:readline';
import { pdfText } from './pdf.mjs';
import assert from 'node:assert/strict';
import { readTable, streamTable } from './csv.mjs';
import { fourPlaces } from './benefit-schedules.mjs';

export const afterLoss = 'benefit_right_after_job_loss';
const coverage = 'benefit_coverage';
const groups = [
  [
    'DUR_DETAILS_',
    ['MLT1', 'MGE1LT3', 'MGE3LT6', 'MGE6LT12', 'MGE12LT24', 'MGE24'],
    [0, 1, 3, 6, 12, 24, Infinity],
  ],
  ['DUR_AGGREGATE_', ['MLT6', 'MGE6LT12', 'MGE12'], [0, 6, 12, Infinity]],
];
export function durationShare(table, months) {
  for (const [prefix, names, edges] of groups) {
    const values = names.map(name => table.get(prefix + name));
    if (!values.every(x => Number.isFinite(x) && x >= 0)) {
      continue;
    }
    const all = values.reduce((a, b) => a + b, 0);
    if (!all) {
      continue;
    }
    const earlier = values.map(
      (v, i) => v * Math.min(1, Math.max(0, months - edges[i]) / (edges[i + 1] - edges[i])),
    );
    return months >= 60 ? 1 : earlier.reduce((a, b) => a + b, 0) / all;
  }
  return undefined;
}

function series(path, dim) {
  const byCountryYear = new Map();
  for (const row of readTable(path, line => line.includes(',SEX_T,'))) {
    if (
      row.obs_value === '' ||
      (dim === 'classif2' && !['AGE_YTHADULT_YGE15', 'AGE_AGGREGATE_YGE15'].includes(row.classif1))
    ) {
      continue;
    }
    const k = row.ref_area + '/' + row.time;
    if (!byCountryYear.has(k)) {
      byCountryYear.set(k, new Map());
    }
    byCountryYear.get(k).set(row[dim], +row.obs_value);
  }
  return (iso, year) => byCountryYear.get(iso + '/' + year);
}

export function reviewEligibility({ known, facts, add }, ilostat, raw, paid, change) {
  const before = series(raw + 'all-UNE_TUNE_SEX_CAT_NB_A.csv', 'classif1');
  const times = series(raw + 'all-UNE_TUNE_SEX_AGE_DUR_NB_A.csv', 'classif2');
  const limit = +known('DEU', afterLoss).value;
  const gaps = [];
  let zero = 0;
  let same = 0;
  let revised = 0;
  for (const f of facts.filter(f => f.indicator === afterLoss)) {
    const iso = f.iso3;
    if (f.source_id === 'ilo_siq') {
      const records = ilostat.filter(r => r.time === f.year && r.ref_area === iso);
      if (records.length !== 1 || +records[0].obs_value !== 0) {
        gaps.push([iso, 'no matching zero']);
        continue;
      }
      add(
        f,
        0,
        'ILO SDG 1.3.1 ' +
          records[0].source +
          ' recorded no unemployment benefit recipients. Zero is the model’s take-up proxy. It cannot establish the absence of a legal right.',
        { check: 'source_reread' },
      );
      zero++;
    }
    if (f.source_id !== 'ilostat_une' || iso === 'FIN') {
      continue;
    }
    const dated = [...f.locator.matchAll(/\((\d{4}), UNE_TUNE_SEX_/gu)].map(match => match[1]);
    const [workYear, durationYear] = dated;
    const work = before(iso, workYear);
    const time = times(iso, durationYear);
    const window = +f.locator.match(/under ([\d.]+) months/u)?.[1];
    const length = paid.get(iso) ?? Number(known(iso, 'benefit_months')?.value);
    const stock = +known(iso, coverage).value;
    if (!work || !time || !length) {
      gaps.push([iso, 'missing input', workYear, durationYear, length]);
      continue;
    }
    const workers = work.get('CAT_UNE_PRE');
    const share = workers / (workers + work.get('CAT_UNE_FJS'));
    const rule = months => {
      const within = durationShare(time, months);
      const rawRatio = stock / (share * within);
      return {
        within,
        rawRatio,
        result: fourPlaces(Math.max(stock, rawRatio > 1 ? limit : rawRatio)),
      };
    };
    const was = rule(window);
    if (!Number.isFinite(share) || !Number.isFinite(was.rawRatio) || was.result !== +f.value) {
      gaps.push([iso, was.result, +f.value, window, share, was.within]);
      continue;
    }
    const { within, rawRatio, result } = rule(length);
    assert(Number.isFinite(rawRatio));
    if (window !== length || f.locator.startsWith('Survey recheck. ')) {
      const locator =
        'Survey recheck. Benefit share of all unemployed ' +
        stock +
        ' / (worked before ' +
        share.toFixed(3) +
        ' (' +
        workYear +
        ', UNE_TUNE_SEX_CAT_NB_A) x out of work under ' +
        length +
        ' months ' +
        within.toFixed(3) +
        ' (' +
        durationYear +
        ', UNE_TUNE_SEX_AGE_DUR_NB_A))';
      const source = paid.has(iso)
        ? 'Last month with any payment for the reference worker.'
        : 'Duration estimated from similar countries.';
      const note =
        source +
        (rawRatio > 1
          ? ' The ratio is ' +
            rawRatio.toFixed(2) +
            '. Recipient counts and survey populations differ. Use the higher of observed coverage and the highest directly measured entry share of ' +
            limit +
            '.'
          : '') +
        ' Estimated receipt after a layoff is a proxy for eligibility.';
      change(f, { value: result, note, locator });
      revised++;
    } else {
      add(
        f,
        result,
        'ILO previous employment ' +
          workYear +
          ' and duration ' +
          durationYear +
          ' under ' +
          length +
          ' months. Previous work share ' +
          share.toFixed(5) +
          ', shorter spells ' +
          within.toFixed(5) +
          ', all-unemployed coverage ' +
          stock +
          '.' +
          (rawRatio > 1 ? ' Reapplied the observed entry cap.' : '') +
          ' This estimates take-up, not a legal right.',
      );
      same++;
    }
  }
  console.log(
    'Eligibility',
    zero,
    'published zeros',
    same,
    'reproduced',
    revised,
    'changed windows',
    JSON.stringify(gaps),
  );
  return gaps;
}

// Reconstruct the complete tax-benefit series from monthly observations. Only
// record changes, with the first month and zero transition kept explicitly.
export async function reviewOECD({ facts, add }) {
  const expected = Map.groupBy(
    facts.filter(f => f.indicator === 'benefit_steps' && f.source_id === 'oecd_nrr'),
    f => f.iso3,
  );
  const values = new Map();
  await streamTable('data/raw/benefit_laws/oecd_nrr.csv', r => {
    const row = expected.get(r.REF_AREA)?.[0];
    if (
      !row ||
      row.year !== r.TIME_PERIOD ||
      r.HOUSEHOLD_TYPE !== 'S_C0' ||
      r.INCOME_PREV !== 'AW100' ||
      r.INCOME_PART !== '_Z' ||
      r.SOC_ASS_BENEFIT !== 'NO' ||
      r.HOUSE_BENEFIT !== 'NO' ||
      r.OBS_VALUE === ''
    ) {
      return;
    }
    if (!values.has(row.iso3)) {
      values.set(row.iso3, new Map());
    }
    const month = Number(r.UNEMP_DURATION.slice(1));
    const at = values.get(row.iso3);
    assert(!at.has(month), row.iso3);
    at.set(month, +r.OBS_VALUE / 100);
  });
  let checked = 0;
  for (const [iso, rows] of expected) {
    const months = values.get(iso);
    assert.equal(months?.size, 60, iso);
    const changes = [];
    for (let i = 1; i <= 60; i++) {
      const v = months.get(i);
      if (v !== months.get(i - 1)) {
        changes.push('m' + i);
      }
    }
    assert.deepEqual(changes.sort(), rows.map(r => r.category).sort(), iso);
    for (const f of rows) {
      const index = Number(f.category.slice(1));
      add(
        f,
        months.get(index),
        'OECD DF_NRR, single childless worker at 100% average pay, no assistance or housing. Reread all 60 months and found a new level at month ' +
          index +
          '.',
        { check: 'source_reread', rounded: fourPlaces(months.get(index)) },
      );
      checked++;
    }
  }
  console.log('OECD', expected.size, 'countries,', checked, 'steps');
}

export function inflowCounts(text) {
  const section = text
    .replace(/\s+/gu, ' ')
    .split('5.4 Zugang in und Abgang aus Arbeitslosigkeit')
    .at(-1);
  assert(section && section !== text.replace(/\s+/gu, ' '));
  const counts = [...section.matchAll(/Deutschland [\d.]+ ([\d.]+) /gu)]
    .slice(0, 3)
    .map(m => Number(m[1].replaceAll('.', '')));
  assert.equal(counts.length, 3);
  assert.equal(counts[0], counts[1] + counts[2]);
  return counts;
}

export async function reviewEntries({ known, add }, raw) {
  let total = 0;
  let insured = 0;
  for (let m = 1; m <= 12; m++) {
    const [all, covered] = inflowCounts(
      pdfText(raw + 'DEU' + (m === 12 ? '' : '-' + String(m).padStart(2, '0')) + '.pdf'),
    );
    total += all;
    insured += covered;
  }
  assert.equal(total, 2648931);
  assert.equal(insured, 2195275);
  add(
    known('DEU', afterLoss),
    insured / total,
    'BA table 5.4 in each month of 2025, employment excluding training. The SGB III and II rows sum to total inflows. Entry into the insurance branch is a proxy for receipt.',
    { rounded: fourPlaces(insured / total) },
  );
  const lines = createInterface({
    input: createReadStream(raw + 'jan24pub.csv'),
    crlfDelay: Infinity,
  });
  let columns;
  let workers = 0;
  let receivers = 0;
  let n = 0;
  for await (const line of lines) {
    const row = line.split(',');
    if (!columns) {
      columns = ['PESD2', 'PESD3', 'PESCOW1', 'PRSUPSAT', 'PWSUPWGT', 'PESD20'].map(k =>
        row.indexOf(k),
      );
      assert(columns.every(i => i >= 0));
      continue;
    }
    const [cause, year, job, done, weight, got] = columns.map(i => +row[i]);
    if (
      cause >= 1 &&
      cause <= 3 &&
      year >= 1 &&
      year <= 3 &&
      job >= 1 &&
      job <= 5 &&
      done === 2 &&
      weight > 0 &&
      [1, 2].includes(got)
    ) {
      workers += weight;
      receivers += got === 1 ? weight : 0;
      n++;
    }
  }
  assert(n > 0 && receivers > 0 && receivers < workers);
  const fraction = receivers / workers;
  console.log('January 2024 CPS', n, fraction);
  const stored = known('USA', afterLoss);
  add(
    stored,
    fraction,
    'CPS January 2024, ' +
      n +
      ' valid answers on UI receipt (PESD20). Weighted by PWSUPWGT for displaced wage employees, including unmapped occupations. One overlapping wave for 2021–23 layoffs. The stored 37% pools four waves and restricts to mapped occupations. Receipt is distinct from legal eligibility.',
    { check: 'recalculated', result: 'differs_explained', source: 'cps_dws_2024', year: 2024 },
  );
}
