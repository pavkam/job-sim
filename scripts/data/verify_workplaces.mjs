// Reconcile the ILO series in the current model, independent of the other files consumed by workplaces.mjs.
// node scripts/data/verify_workplaces.mjs [--apply] [--detail]  (uses data/raw/workplaces/ilo_size.csv)
import { readFileSync } from 'node:fs';
import { DatabaseSync } from 'node:sqlite';
import {
  allocationRange,
  coverage,
  formula,
  splitDescription,
  splitMaths,
  workplaceSurvey,
} from './lib/workplace-bands.mjs';

const db = new DatabaseSync('data/build/job-shock.sqlite', { readOnly: true });
const indicator = 'people_by_workplace_size';
const source = 'ilo_workplace_size';
const { choices, pool, median } = workplaceSurvey(
  readFileSync('data/raw/workplaces/ilo_size.csv', 'utf8'),
);
const rows = db
  .prepare('SELECT * FROM facts WHERE indicator=? AND source_id=?')
  .all(indicator, source);
const comparisons = db
  .prepare('SELECT * FROM checks WHERE indicator=? AND second_source_id=?')
  .all(indicator, source);
const method = db.prepare("SELECT * FROM methods WHERE method_id='m_workplace_size_split'").get();
db.close();
const changed = [];
const gaps = [];
const partial = [];
const flags = [];
const conflicts = [];
const checked = [];
const round = x => Number(x.toPrecision(4));
for (const [role, records] of [
  ['primary', rows],
  ['comparison', comparisons],
]) {
  const byPlace = Map.groupBy(records, r => r.iso3);
  for (const [iso, group] of byPlace) {
    const item = choices[iso];
    if (!item || group.length !== 3 || new Set(group.map(r => r.category)).size !== 3) {
      throw new Error('Review workplace coverage in ' + iso);
    }
    const { year, survey, detailed, wide, part, split } = item;
    // Retain the detailed diagnostic even if a missing boundary requires the broad fallback.
    const layout = detailed.usable ? 'detailed' : 'broad';
    const surveyRows = layout === 'detailed' ? detailed : wide;
    const key = { role, iso, year, survey, layout };
    for (const [a, activity] of Object.entries(surveyRows.byActivity)) {
      const { cells, residual, blanks, unknown } = activity;
      if (residual !== undefined) {
        gaps.push({ ...key, a, residual, blanks, unknown });
      }
      if (blanks.length) {
        partial.push({
          ...key,
          a,
          missing: Object.fromEntries(blanks.map(name => [name, cells[name]])),
        });
      }
    }
    for (const flag of surveyRows.flagged) {
      flags.push({ ...key, ...flag });
    }
    if (detailed.known > 0) {
      for (const conflict of item.conflicts) {
        conflicts.push({ ...key, ...conflict });
      }
    }
    checked.push({ ...key, known: part.known, unknown: part.unknown, split, range: item.range });
    for (const r of group) {
      const { category } = r;
      const before = r.value ?? r.second_value;
      const after = round(item.shares[category]);
      const guess = split && category !== 'large';
      const quality = guess ? 'estimated' : 'measured';
      if (
        String(r.year ?? r.second_year) !== year ||
        (role === 'primary' && !r.locator.includes(', ' + survey + ','))
      ) {
        throw new Error('Survey changed in ' + iso + '. Review its vintage first.');
      }
      if (!Number.isFinite(after)) {
        throw new Error('Unknown size ' + category);
      }
      if (before !== after || (role === 'primary' && r.quality !== quality)) {
        changed.push({ ...key, category, before, after, quality });
      }
      if (role === 'primary') {
        r.value = after;
        r.quality = quality;
        r.method_id = guess ? 'm_workplace_size_split' : 'm_workplace_size';
        r.note = coverage(item, pool, median);
      }
    }
  }
}
const detailed = gaps.filter(r => r.layout === 'detailed' && r.role === 'primary');
const summary = {
  primary: rows.length,
  comparisons: comparisons.length,
  changed,
  pool: pool.length,
  median,
  completePool: pool.filter(r => r.complete).length,
  detailedGaps: detailed.length,
  onlyUnknown: detailed.filter(r => !r.blanks.length && r.unknown).length,
  onlySize: detailed.filter(r => r.blanks.length && !r.unknown).length,
  both: detailed.filter(r => r.blanks.length && r.unknown).length,
  flaggedPlaces: new Set(
    flags
      .filter(
        r => r.role === 'primary' && r.layout === 'detailed' && r.flag === 'U' && r.band !== 'X',
      )
      .map(r => r.iso),
  ).size,
  broadGaps: gaps.filter(r => r.layout === 'broad'),
  comparisonGaps: gaps.filter(r => r.role === 'comparison'),
  conflictingActivities: new Set(
    conflicts.filter(r => r.role === 'primary' && r.layout === 'detailed').map(r => r.iso + r.a),
  ).size,
};
console.log(
  JSON.stringify(
    process.argv.includes('--detail')
      ? { summary, checked, partial, flags, gaps, conflicts }
      : summary,
    null,
    2,
  ),
);
if (process.argv.includes('--apply')) {
  if (
    changed.some(row => row.iso !== 'LSO' || row.role !== 'primary' || row.category === 'large')
  ) {
    throw new Error('Review newly changed keys before publication');
  }
  const { keepEach, records } = await import('../world/records.mjs');
  const author = 'lead';
  const checks = ['small', 'middle'].map(category => ({
    iso3: 'LSO',
    indicator,
    category,
    check: 'total',
    result: 'agrees',
    checked_by: author,
    checked_on: '2027-01-02',
    note: 'Known sizes total 204,651. The three shares add to one before rounding. BA:13 omits 5–9 in all four activities. We used the split observed in the middle survey of 77. No independent survey of this split was available.',
  }));
  const ranges = rows
    .filter(r => r.quality === 'estimated')
    .map(r => allocationRange(r.iso3, r.category, choices[r.iso3]));
  // Keep the 21 earlier comparisons unmodified. Put the limitations of their surveys beside the figures.
  const withCompany = r => r.indicator === indicator && comparisons.some(c => c.iso3 === r.iso3);
  const company = (await records('facts')).filter(withCompany).map(r => {
    const choice = choices[r.iso3];
    const note = r.note.split(' The comparison survey ')[0].replace(/\.$/, '');
    return {
      ...r,
      note:
        note +
        '. The comparison survey ' +
        choice.survey +
        ' (' +
        choice.year +
        ') counts workplaces. ' +
        coverage(choice, pool, median),
    };
  });
  await keepEach([
    {
      by: author,
      mine: r => r.indicator === indicator && r.source_id === source,
      facts: rows,
      errors: ranges,
      checks,
      formulas: [splitMaths],
      methods: [{ ...method, formula, explanation: splitDescription(pool, median) }],
    },
    { by: author, mine: withCompany, facts: company },
  ]);
}
