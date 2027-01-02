// Reproduce the comparison without writing facts or checks. --write updates the research note and its detailed comparison.
import assert from 'node:assert/strict';
import { readFileSync, writeFileSync } from 'node:fs';
import { records } from '../world/records.mjs';
import { readTable, toCsv } from './lib/csv.mjs';
import { editionsOf, editionsFor, coverageLost } from './lib/households/surveys.ts';
import { changesOf, alternatives, complete } from './lib/households/compare.ts';

const editions = editionsOf(
  ...['GED_TWAP_HHT_NB_A', 'GED_PEPR_SEX_HHT_CHL_RT_A'].map(series =>
    readTable('data/raw/households/' + series + '.csv'),
  ),
);
const comparisons = [];
const all = await records('facts');
const key = (iso, field) => iso + '/' + field;
const inputs = new Map(
  all
    .filter(f =>
      ['household_kind', 'other_earner_share', 'at_work_by_household_kind'].includes(f.indicator),
    )
    .map(f => [key(f.iso3, f.category || f.indicator), f]),
);
const labels = {
  alone: 'Alone',
  couple: 'Couple without children',
  couple_children: 'Couple with children',
  parent_alone: 'One parent',
  wider: 'Extended household',
  other_earner_share: 'Worker with another earner, estimate',
};
function label(field) {
  const [who, kind] = field.split('|');
  return kind ? labels[kind] + ', ' + who + ' working' : labels[who];
}
const share = x => (x === undefined ? '—' : (100 * x).toFixed(2));
const points = x => (x === undefined ? '—' : (x > 0 ? '+' : '') + x.toFixed(2));
const describe = one =>
  one.survey +
  ' (' +
  one.year +
  '), ' +
  Math.round(1000 * one.people.TOTAL.value).toLocaleString('en-US');
const doc = [
  '# What changes when the household survey changes',
  '',
  'These nine latest surveys represent less than half the population of a previous survey. The closest earlier year with all inputs to the national calculation can also have low coverage. The tables compare both it and the most populous earlier edition when they differ. All figures come from the ILO series [for population](https://rplumber.ilo.org/data/indicator/?id=GED_TWAP_HHT_NB_A&format=.csv&timefrom=2010) and [for employment](https://rplumber.ilo.org/data/indicator/?id=GED_PEPR_SEX_HHT_CHL_RT_A&format=.csv&timefrom=2010), read on 30 December 2026 under CC BY 4.0.',
  '',
  'Each column uses one country, survey and year. The five household shares count adults aged 25–54 across the five reported household types. The employment rates refer to adults of the indicated sex in that type. For nuclear families the ILO employment concept is restricted to heads and spouses. Children are identified by relationship and may be adults. The [comparison of populations](household_comparison.md) explains the difference from an under-18 definition. Counts refer to the people represented by each survey. A changed survey code or coverage can move the results without a change in family behaviour.',
  '',
  'The comparison estimates the share of workers with another earner. It weights each type by its own workers. For couples we assume independent employment and use the harmonic mean of the two employment rates. For a wider household we use the overall rate of that group. The other two groups contribute zero. A dash means unavailable. U marks an unreliable published cell. Population and employment flags use O for alone, C for couples without children, K for couples with children, L for one parent and E for extended households. Other letters in parentheses retain the ILO flags. No missing rate was replaced with a value from another year.',
  '',
  'The [full comparison by household type and sex](../../scripts/data/lib/households/changes.csv) gives every measure and its change. All levels are percentages. Changes are the selected year minus the comparison year in percentage points, before rounding. These calculations leave the simulation and its source checks unchanged. Run `node scripts/data/household_coverage.mjs --verify` with both archived CSVs in `data/raw/households`.',
  '',
  '| Country | Selected survey and people | Prior complete survey and people | Largest earlier survey and people | Coverage loss against largest |',
  '| --- | --- | --- | --- | ---: |',
];
for (const iso of [...new Set(editions.map(r => r.iso3))].sort()) {
  const { now, before } = editionsFor(editions, iso);
  if (
    !now ||
    !before ||
    !inputs.has(key(iso, 'couple_children')) ||
    coverageLost(now, before) <= 0.5
  ) {
    continue;
  }
  assert(complete(now), iso + ' lost a national input');
  const { prior, largest } = alternatives(editions, now);
  assert(prior && largest && before === largest, iso);
  doc.push(
    '| ' +
      [
        iso,
        describe(now),
        describe(prior),
        describe(largest),
        share(coverageLost(now, largest)) + '%',
      ].join(' | ') +
      ' |',
  );
  comparisons.push({ iso, now, prior, largest });
}
assert.equal(comparisons.length, 9);
const details = [];
const flags = [];
const rowsOfChanges = [];
let checked = 0;
for (const { iso, now, prior, largest } of comparisons) {
  const rows = changesOf(now, prior);
  const other = largest === prior ? null : changesOf(now, largest);
  const line = values => '| ' + values.join(' | ') + ' |';

  const surveys = [now, prior, ...(other ? [largest] : [])];
  for (const one of surveys) {
    const annotations = [];
    for (const [type, values] of [
      ['population', one.people],
      ['employment', one.atWork],
    ]) {
      for (const [k, v] of Object.entries(values)) {
        if (v.status) {
          annotations.push(type + ' ' + k.replace('|', ' ') + ' (' + v.status + ')');
        }
      }
    }
    if (annotations.length) {
      flags.push(
        '- ' +
          iso +
          ' ' +
          one.year +
          ' (' +
          one.survey +
          ') has flags on ' +
          annotations.join(', ') +
          '.',
      );
    }
  }
  for (const [i, row] of rows.entries()) {
    const f = inputs.get(key(iso, row.field));
    if (row.now !== undefined) {
      assert(
        f && f.locator.includes(now.survey) && Number(f.year) === now.year,
        iso + ' ' + row.field,
      );
      assert.equal(Number(f.value), Number(row.now.toPrecision(4)), iso + ' ' + row.field);
      checked++;
    } else {
      assert.equal(f, undefined, iso + ' ' + row.field);
    }
    for (const [which, edition, comparison] of [
      ['previous', prior, row],
      ...(other ? [['widest', largest, other[i]]] : []),
    ]) {
      details.push({
        country: iso,
        measure: label(row.field),
        selected: now.survey,
        selectedYear: now.year,
        comparison: which,
        earlier: edition.survey,
        earlierYear: edition.year,
        selectedPercent: share(row.now),
        earlierPercent: share(comparison.before),
        changePoints: points(comparison.points),
      });
    }
  }
  const shift = rows.at(-1);
  const biggest = other?.at(-1) ?? shift;
  const missing = rows
    .filter(v => v.now === undefined)
    .map(v => label(v.field))
    .join(' / ');
  rowsOfChanges.push(
    line([
      iso,
      share(shift.now),
      share(shift.before),
      points(shift.points),
      share(biggest.before),
      points(biggest.points),
      missing || 'None',
    ]),
  );
  console.log(
    iso,
    now.year,
    prior.year,
    largest.year,
    points(shift.points),
    other ? points(other.at(-1).points) : 'same year',
  );
}
doc.push(
  '',
  '## Workers estimated to live with another earner',
  '',
  '| Country | Selected % | Prior % | Change | Widest % | Change | Missing in the selected year |',
  '| --- | ---: | ---: | ---: | ---: | ---: | --- |',
  ...rowsOfChanges,
  '',
  'The selected year in Madagascar lacks both lone-parent rates by sex. The entry for that group is unreliable even for the sexes combined. In Tunisia the 2022 survey represents just 9,647 people. The changes above can reflect a change in whom the survey covers.',
  '',
  '## Flags in the original tables',
  '',
  ...flags,
);
const csvPath = 'scripts/data/lib/households/changes.csv';
assert.equal(details.length, 240);
const csv = toCsv(Object.keys(details[0]), details);
if (process.argv.includes('--write')) {
  writeFileSync(csvPath, csv);
}
if (process.argv.includes('--verify')) {
  assert.equal(readFileSync(csvPath, 'utf8'), csv);
}
const path = 'docs/research/household_sensitivity.md',
  text = doc.join('\n') + '\n';
if (process.argv.includes('--write')) {
  writeFileSync(path, text);
}
if (process.argv.includes('--verify')) {
  assert(readFileSync(path, 'utf8') === text, 'Regenerate ' + path);
}
console.log(checked, 'current inputs compared. No model changes.');
