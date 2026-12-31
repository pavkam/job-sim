/**
 * Checks every record in data/episodes: a number, the usual unit, a possible range, one record a year,
 * and jumps from one year to the next. Writes data/episodes/checks/range.csv.
 * Run: node scripts/data/crisis_range.mjs
 */
import { mkdir } from 'node:fs/promises';
import { readFile, readdir, save, writeFile } from './lib/tables.mjs';

const FOLDER = 'data/episodes';
const BIG_JUMP = 25;
const HEAD =
  'iso3,indicator,category,year,check,second_source_id,second_value,difference_pct,result,checked_by,checked_on,note';

/** Unit, lowest and highest value that is possible for a whole country. */
const LIMITS = {
  gdp: ['usd_per_year', 1e11, 2.5e13],
  household_consumption: ['share_of_gdp', 0.3, 0.9],
  investment: ['share_of_gdp', 0.05, 0.5],
  exports: ['share_of_gdp', 0.05, 0.6],
  imports: ['share_of_gdp', 0.05, 0.6],
  bad_loans: ['share', 0, 0.6],
  tax_revenue: ['share_of_gdp', 0.1, 0.55],
  public_debt: ['share_of_gdp', 0, 2.5],
  government_spending: ['share_of_gdp', 0.2, 0.7],
  unemployment_spending: ['share_of_gdp', 0, 0.06],
  gini: ['share', 0.2, 0.65],
  labour_share: ['share_of_gdp', 0.3, 0.8],
  benefit_coverage: ['share', 0, 1],
  benefit_replacement: ['share', 0, 1],
  benefit_months: ['months', 0, 60],
  house_prices: ['index', 30, 300],
  employment: ['people', 1e6, 2e8],
  workforce: ['people', 1e6, 2e8],
  participation_rate: ['share', 0.35, 0.85],
  unemployment_rate: ['share', 0.01, 0.4],
  long_term_unemployed_share: ['share', 0.02, 0.9],
  employment_by_isco: ['people', 1e4, 1e8],
  average_pay: ['lcu_per_year_nominal', 5e3, 1e5],
  homicide_rate: ['per_100k', 0, 20],
  suicide_rate: ['per_100k', 0, 40],
  theft_rate: ['per_100k', 50, 6000],
  assistance_replacement: ['share', 0, 1],
  assistance_coverage: ['share', 0, 1],
};
/** What rises in a crisis: a jump up belongs to it, also a fall after it. */
const RISES = ['bad_loans', 'public_debt', 'unemployment_rate', 'long_term_unemployed_share'];

function parse(text) {
  const rows = [[]];
  let field = '';
  let quoted = false;
  for (let i = 0; i < text.length; i++) {
    const c = text[i];
    if (c === '"') {
      if (quoted && text[i + 1] === '"') {
        field += '"';
        i++;
      } else {
        quoted = !quoted;
      }
    } else if (!quoted && (c === ',' || c === '\n')) {
      rows.at(-1).push(field.replace(/\r$/, ''));
      field = '';
      if (c === '\n') {
        rows.push([]);
      }
    } else {
      field += c;
    }
  }
  if (field !== '') {
    rows.at(-1).push(field);
  }
  const [head, ...body] = rows.filter(row => row.length > 1);
  return body.map(row => Object.fromEntries(head.map((key, k) => [key, row[k] ?? ''])));
}

const quote = value => (/[",\n]/.test(value) ? `"${value.replaceAll('"', '""')}"` : value);
const files = (await readdir(FOLDER)).filter(name => name.endsWith('.csv')).sort();
const texts = await Promise.all(files.map(name => readFile(`${FOLDER}/${name}`, 'utf8')));
const records = texts.flatMap(parse);

const series = Map.groupBy(records, ({ iso3, indicator, category }) =>
  [iso3, indicator, category].join('|'),
);
const survey = ({ locator }) => /survey (\w+:\d+)/.exec(locator)?.[1];

function check(one, before) {
  const limits = LIMITS[one.indicator];
  const value = Number(one.value);
  if (limits === undefined) {
    return ['differs_open', 'No limits written down for this indicator.'];
  }
  const [unit, low, high] = limits;
  if (one.value === '' || !Number.isFinite(value) || value < low || value > high || one.unit !== unit) {
    return ['differs_open', `Expected ${unit} between ${low} and ${high}.`];
  }
  const fine = 'Unit and size are possible for a whole country.';
  if (before === undefined) {
    return ['agrees', `${fine} First year, so nothing to compare it with.`];
  }
  if (before.year === one.year) {
    return ['differs_open', 'Two records for the same year.'];
  }
  const old = Number(before.value);
  const change = old === 0 ? 0 : 100 * (value / old - 1);
  const years = Number(one.year) - Number(before.year);
  const moved = `${change < 0 ? 'Falls' : 'Rises'} by ${Math.abs(change).toFixed(0)}% since ${before.year}`;
  if (survey(one) !== survey(before)) {
    return [
      'differs_explained',
      `${moved}, but this year comes from another survey (${survey(one)}, before it ${survey(before)}). Don't compare the years before with those after.`,
    ];
  }
  if (Math.abs(change) / years <= BIG_JUMP) {
    return ['agrees', `${fine} No jump since ${before.year}.`];
  }
  const withCrisis =
    RISES.includes(one.indicator) || (one.indicator === 'unemployment_spending' && change > 0);
  return withCrisis
    ? ['agrees', `${fine} ${moved}: large, but it goes with the crisis or with the time after it.`]
    : ['differs_open', `${fine} ${moved}: a large jump. We did not look up why.`];
}

const rows = [...series.values()].flatMap(all => {
  const sorted = all.toSorted((a, b) => Number(a.year) - Number(b.year));
  return sorted.map((one, k) => {
    const [result, note] = check(one, sorted[k - 1]);
    const { iso3, indicator, category, year } = one;
    return [iso3, indicator, category, year, 'range', '', '', '', result, 'reviewer-2', '2026-12-29', note]
      .map(quote)
      .join(',');
  });
});
await mkdir(`${FOLDER}/checks`, { recursive: true });
await writeFile(`${FOLDER}/checks/range.csv`, `${[HEAD, ...rows].join('\n')}\n`);
console.log(`${rows.length} records checked`);
await save();
