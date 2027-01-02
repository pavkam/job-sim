import survey from '../../model/familyFarmOutput.json';
import { useCountry } from '../app/simulator';
import {
  factKey,
  type Country,
  type Explanation,
  type FactRecord,
  type Iso3,
  type SourceRecord,
} from '../contract';
import { farmViews, type FamilyFarms } from '../engine/model/familyFarms';
import { InfoButton } from '../provenance/InfoButton';
import styles from './deep.module.css';

const coefficientYears: Readonly<Record<number, string>> = survey.prices;
const percent = (n: number) => (n * 100).toFixed(2) + '%';

const sources: SourceRecord[] = survey.from.tables.map((table, i) => ({
  id: survey.from.sources[i]!,
  title:
    i === 0 ? 'Farms by share of family labour' : 'Farm indicators by legal status of the holding',
  publisher: 'Eurostat',
  url: 'https://ec.europa.eu/eurostat/databrowser/view/' + table + '/default/table',
  accessed: survey.from.read,
  licence: 'CC BY 4.0',
}));

const what =
  'This is the share of standard output from farms where the family does all the work. The survey covers farms above a minimum size.';
const limits =
  'Eurostat values crops and livestock at common prices per hectare or per animal. Actual harvests, sales and profits can differ. The examples leave the simulation unchanged.';

/** Only disclose a ratio and its inputs after both tables and the four labour classes reconcile. */
function behindSurvey(country: Country, found: FamilyFarms): Explanation {
  const facts: FactRecord[] = [];
  const steps: Explanation['steps'][number][] = [];
  for (const one of found.years) {
    const { year } = one;
    if (one.is !== 'matched') {
      steps.push({
        text:
          year +
          (one.is === 'unresolved'
            ? ' is unresolved because the totals disagree.'
            : ' has missing or withheld cells. No missing amount is inferred.'),
      });
      continue;
    }
    const row = survey.rows.find(r => r.iso3 === country.iso3 && r.year === year)!;
    const prices = coefficientYears[year];
    const division =
      '€' + row.byLabour.all.value + ' ÷ €' + row.all.value + ' = ' + percent(one.share);
    steps.push({ text: year + ' · ' + division, value: one.share, unit: 'share', whole: true });
    facts.push({
      iso3: country.iso3,
      key: 'familyOnly:' + year,
      indicator: 'familyOnly',
      category: String(year),
      label: 'Output of farms using only family labour',
      year,
      value: one.share,
      unit: 'share',
      quality: 'estimated',
      source: sources[0],
      locator:
        survey.frame +
        '. EUR, PC100 divided by TOTAL, both sexes, ' +
        country.iso3 +
        ', ' +
        year +
        '.',
      note:
        'Standard output uses average prices for ' +
        prices +
        '.' +
        (one.flags ? ' Eurostat flags: ' + one.flags + '.' : ''),
      checks: [
        {
          check: 'total',
          result: 'agrees',
          secondSource: sources[1],
          checkedBy: 'lead',
          checkedOn: '2027-01-02',
          note: 'The four labour groups add up within rounding. The survey by legal form has the same total at the same threshold.',
        },
      ],
    });
  }
  return {
    title: 'Family labour on farms in ' + country.name,
    what,
    quality: 'estimated',
    steps,
    facts,
    effects: [],
    causes: [],
    limits,
  };
}

const status = ['employees', 'employers', 'alone', 'helping'].map(s =>
  factKey('farm_workers_by_status', s),
);
const ownership = factKey('farm_family_output_share');

/** Show the country being viewed even when the shock started abroad. */
export function FarmComparison({ iso3 }: { readonly iso3: Iso3 }) {
  const { value } = useCountry(iso3);
  return value && <FarmFigures country={value} />;
}

export function FarmFigures({ country }: { readonly country: Country }) {
  const { people, familyOwned, familyOnly } = farmViews(country, survey.rows);
  const { iso3, facts, name } = country;
  const years = familyOnly.years;
  if (people === undefined && familyOwned === undefined && !years.length) {
    return null;
  }
  const keys = status.filter(k => facts[k] !== undefined);
  const workerYears = [...new Set(keys.map(k => facts[k]!.year))].sort().join(', ');
  return (
    <details className={styles.farm} key={iso3}>
      <summary>How much do family farms produce?</summary>
      {people !== undefined && (
        <p>
          <strong>{percent(people)} of workers</strong> worked on their own or helped family in{' '}
          {workerYears}, including forestry and fishing. That gives the same share of output only if
          everyone produces equally.{' '}
          <InfoButton
            name={'Farm workers, ' + name}
            question={{ kind: 'facts', iso3, keys }}
            derive={answer => ({
              ...answer,
              steps: [
                ...answer.steps,
                {
                  text: 'Add workers on their own and family helpers. Divide by the total across all reported work statuses.',
                  value: people,
                  unit: 'share',
                  whole: true,
                },
              ],
              limits:
                'Equal output per worker is an assumption. Productivity can vary between farms.',
            })}
          />
        </p>
      )}
      {familyOwned !== undefined && (
        <p>
          <strong>{percent(familyOwned)} of output</strong> came from family-owned farms in{' '}
          {facts[ownership]!.year}. Those farms can hire workers.{' '}
          <InfoButton
            name={'Farm ownership, ' + name}
            question={{ kind: 'facts', iso3, keys: [ownership] }}
          />
        </p>
      )}
      {years.length > 0 && (
        <>
          <p>
            <strong>Family labour only</strong> ·{' '}
            {familyOnly.use === 'scenario' ? 'Sensitivity examples' : 'Survey comparison'}{' '}
            <InfoButton
              name={'Family labour, ' + name}
              question={{ kind: 'facts', iso3, keys: [] }}
              known={() => behindSurvey(country, familyOnly)}
              lead={
                <p>
                  {sources.map(s => (
                    <span key={s.id}>
                      <a href={s.url} target="_blank" rel="noreferrer">
                        {s.title}
                      </a>{' '}
                    </span>
                  ))}
                </p>
              }
            />
          </p>
          <p>{what} The estimates use common prices. They leave this run unchanged.</p>
          <dl>
            {years.map(year => (
              <div key={year.year}>
                <dt>{year.year}</dt>
                <dd>
                  {year.is === 'matched'
                    ? percent(year.share) + (year.flags.includes('u') ? ' · low reliability' : '')
                    : year.is === 'unresolved'
                      ? 'Unresolved · totals disagree'
                      : 'Missing or withheld'}
                </dd>
              </div>
            ))}
          </dl>
          {familyOnly.use === 'other year' && (
            <p>
              Only the older survey can be compared. Its year and coverage can differ from the
              figures above.
            </p>
          )}
        </>
      )}
    </details>
  );
}
