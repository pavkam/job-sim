// Puts the US figures on families' shares, savings and home loans into the model, both tables from the survey of 2025 at once, and writes the
// two years side by side to lib/scf/us.json, which the tests read. See docs/research/us_finances_2025.md. Run: node scripts/data/us_finances.mjs
import { writeFileSync } from 'node:fs';
import { keep } from '../world/records.mjs';
import { employees, OF_CLASS, ownersByTenth, ownersOfAll } from './lib/scf/survey.ts';
import { byCohort, byTenth, PUBLISHED, survey, YEAR } from './lib/scf/facts.mjs';

const ME = 'job-shock-dev';
const READ = '2027-01-02';
const round = list => list.map(one => Number(one.toFixed(5)));
const years = Object.fromEntries(
  [2022, YEAR].map(year => {
    const families = survey(year);
    return [
      year,
      {
        rows: families.length,
        families: new Set(families.map(({ id }) => id)).size,
        weight: Math.round(families.reduce((sum, { weight }) => sum + weight, 0)),
        owners: Number(ownersOfAll(families).toFixed(5)),
        tenths: {
          'ties shared': round(ownersByTenth(families)),
          'by middle': round(ownersByTenth(families, 'by middle')),
          'by middle, file turned round': round(ownersByTenth(families.toReversed(), 'by middle')),
        },
        classes: [1, 2, 3].map(kind =>
          Object.fromEntries(
            Object.entries(OF_CLASS).map(([name, measure]) => [
              name,
              Number(measure(employees(families, kind)).toFixed(3)),
            ]),
          ),
        ),
      },
    ];
  }),
);
writeFileSync(
  'scripts/data/lib/scf/us.json',
  JSON.stringify(
    {
      source: 'Survey of Consumer Finances, public extracts of 2022 and 2025, public domain',
      read: READ,
      years,
    },
    null,
    2,
  ) + '\n',
);
console.log(JSON.stringify(years, null, 1));
const families = survey(YEAR);
const tenths = byTenth(families, ME, READ);
const cohorts = byCohort(families);
if (process.env.DRY !== '1') {
  const names = new Set([...tenths.facts, ...cohorts].map(({ indicator }) => indicator));
  await keep({
    by: ME,
    mine: row => row.iso3 === 'USA' && names.has(row.indicator),
    facts: [...tenths.facts, ...cohorts],
    checks: [
      ...tenths.checks,
      ...cohorts.map(({ indicator, category }) => ({
        iso3: 'USA',
        indicator,
        category,
        check: 'second_source',
        second_source_id: '',
        second_value: '',
        difference_pct: '',
        result: 'no_second_source',
        checked_by: ME,
        checked_on: READ,
        note: 'Nobody else publishes it by class of work. The same calculation gives all figures of 2022 that stood here before',
      })),
    ],
    sources: [PUBLISHED],
  });
}
