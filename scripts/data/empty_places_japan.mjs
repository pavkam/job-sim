// How many months a place stays empty in Japan, for all work and for health and care together. The years are in lib/places/open_places.ts.
// See docs/research/empty_places.md. Run: node scripts/data/empty_places_japan.mjs
import { keep } from '../world/records.mjs';
import { JAPAN, meanMonths, monthsOf } from './lib/places/open_places.ts';

const ME = 'job-shock-dev';
const READ = '2027-01-02';
const ALL = 'place_empty_months';
const KIND = 'sector_place_empty_months';
const text = number => String(Number(number.toPrecision(3)));
const rows = [
  { indicator: ALL, category: '', name: 'all industries', years: JAPAN.all },
  ...['health', 'social_care'].map(category => ({ indicator: KIND, category, name: 'health and care together', years: JAPAN['health and care'] })),
];
await keep({
  by: ME,
  mine: ({ iso3, indicator }) => iso3 === 'JPN' && [ALL, KIND].includes(indicator),
  facts: rows.map(({ indicator, category, name, years }) => {
    const inOrder = [...years].sort((a, b) => monthsOf(a) - monthsOf(b));
    const [least, most] = [inOrder[0], inOrder.at(-1)];
    const [from, to] = [years[0].year, years.at(-1).year];
    return {
      iso3: 'JPN', indicator, category, value: text(meanMonths(years)), unit: 'months', year: String(to), source_id: 'mhlw_employment_trends',
      locator: `Reports of each year, ${name}: places not filled at the end of June (half-year report) over a twelfth of the people who started in the year (yearly report), ${from} to ${to}`,
      quality: 'measured', method_id: 'm_places_over_starts',
      note: `${text(monthsOf(least))} months in ${least.year}, the shortest year, and ${text(monthsOf(most))} in ${most.year}, the longest. Workplaces with five or more regular employees.${category ? ' Published for health and care together, so both kinds of business have the same number.' : ''}`,
    };
  }),
  checks: rows.map(({ indicator, category }) => ({
    iso3: 'JPN', indicator, category, check: 'second_source', second_source_id: '', second_value: '', difference_pct: '', result: 'no_second_source', checked_by: ME, checked_on: READ,
    note: 'Nobody else counts both for Japan as far as we know. The counts of 2024 and 2025 were read in both reports of 2025, those of earlier years stand as they were',
  })),
  sources: [{ source_id: 'mhlw_employment_trends', title: 'Survey on Employment Trends, reports of each half-year and year, 2017 to 2025 (in Japanese)', publisher: 'Ministry of Health, Labour and Welfare, Japan', url: 'https://www.mhlw.go.jp/toukei/list/9-23-1.html', accessed: READ, licence: 'quoted for figures. The site lets anyone use its contents under the Public Data License 1.0, with the source named and changes said' }],
});
