/**
 * Empty offices in Singapore and Hong Kong, from their own authorities, and what follows for Taiwan and the world.
 * society.ts gives all others what is normal for a market at rest, and leaves these two alone.
 * Run: node scripts/data/empty_offices.mjs
 */
import { keep, records } from '../world/records.mjs';

/** The day the pages were read. It changes when they are read again. */
const read = '2026-12-30';
const FACT = 'office_vacancy';
/** The Singapore Urban Redevelopment Authority, end of September 2026, and Hong Kong's empty and all private offices, square metres, end of 2025. */
const SINGAPORE = 0.1;
const HONG_KONG = 2_385_700 / 13_545_400;
/** What the statistics of Hong Kong print next to these two. */
const HONG_KONG_PRINTED = 0.176;
const round = (value) => Number(value.toPrecision(4));

const all = await records('facts');
const before = new Map(all.filter((row) => row.indicator === FACT).map((row) => [row.iso3, row]));
const gdp = new Map(all.filter((row) => row.indicator === 'gdp').map((row) => [row.iso3, Number(row.value)]));
const own = new Map([['SGP', SINGAPORE], ['HKG', HONG_KONG]]);
const now = (iso3) => own.get(iso3) ?? Number(before.get(iso3).value);
const middle = (values) => {
  const l = values.toSorted((a, b) => a - b);
  return l.length % 2 ? l[(l.length - 1) / 2] : (l[l.length / 2 - 1] + l[l.length / 2]) / 2;
};
/** By output, as the method of the world says. */
const world = (value) => {
  const places = [...before.keys()].filter((iso3) => iso3 !== 'WLD' && gdp.get(iso3) > 0);
  const weight = places.reduce((sum, iso3) => sum + gdp.get(iso3), 0);
  return { mean: places.reduce((sum, iso3) => sum + gdp.get(iso3) * value(iso3), 0) / weight, places: places.length };
};
own.set('TWN', middle(['KOR', 'JPN', 'SGP', 'HKG'].map(now)));
const { mean, places } = world(now);
const as = { indicator: FACT, category: '', unit: 'share' };
const facts = [
  { ...as, iso3: 'SGP', value: String(SINGAPORE), year: 2026, source_id: 'ura_release_2026_q3', locator: 'Release of the 3rd quarter 2026, stock and vacancy of office space: 10.0% at the end of the quarter', quality: 'measured', method_id: '', note: 'All offices on the island. It was 11.0% three months before' },
  { ...as, iso3: 'HKG', value: String(round(HONG_KONG)), year: 2025, source_id: 'hk_rvd_offices', locator: 'Private offices, vacancy at year end by grade and stock at year end by grade, 2025: 2,385,700 of 13,545,400 square metres', quality: 'measured', method_id: '', note: 'Private offices of all grades' },
  { ...as, iso3: 'TWN', value: String(round(own.get('TWN'))), year: 2026, source_id: 'shilling_vacancy_1992', locator: 'median of KOR, JPN, SGP, HKG', quality: 'estimated', method_id: 'taiwan_from_peers', note: 'Korea and Japan have what is normal for a market at rest, Singapore and Hong Kong what is empty today' },
  { ...as, iso3: 'WLD', value: String(round(mean)), year: 2026, source_id: 'shilling_vacancy_1992', locator: 'mean of ' + places + ' countries weighted by gdp (3 of them published, the rest our estimates)', quality: 'estimated', method_id: 'world_weighted_mean', note: 'The world as the weighted average of the countries in this project' },
];
const check = { ...as, unit: undefined, second_source_id: '', second_value: '', difference_pct: '', checked_by: 'researcher-1', checked_on: read };
delete check.unit;
const checks = [
  { ...check, iso3: 'SGP', check: 'range', result: 'no_second_source', note: 'We read no second source. The authority counts all offices itself' },
  { ...check, iso3: 'HKG', check: 'total', result: Math.abs(HONG_KONG - HONG_KONG_PRINTED) < 0.0006 ? 'agrees' : 'differs_open', note: 'Empty over all offices gives the 17.6% that the same table prints' },
  { ...check, iso3: 'TWN', check: 'range', result: 'no_second_source', note: 'From 4 places, between 0.0625 and ' + round(HONG_KONG) },
  { ...check, iso3: 'WLD', check: 'range', result: 'no_second_source', note: 'The same way of counting gave ' + round(world((iso3) => Number(before.get(iso3).value)).mean) + ' with the records from before, against ' + before.get('WLD').value + ' in them' },
];
console.log('world before', world((iso3) => Number(before.get(iso3).value)), before.get('WLD').value, before.get('WLD').locator, '| now', mean, '| Taiwan', before.get('TWN').value, own.get('TWN'));
if (process.argv.includes('--dry')) {
  process.exit();
}
await keep({
  by: 'researcher-1',
  mine: (row) => row.indicator === FACT && ['SGP', 'HKG', 'TWN', 'WLD'].includes(row.iso3),
  facts,
  checks,
  sources: [
    { source_id: 'ura_release_2026_q3', title: 'Release of 3rd quarter 2026 real estate statistics', publisher: 'Urban Redevelopment Authority of Singapore', url: 'https://www.ura.gov.sg/Corporate/Media-Room/Media-Releases/pr26-73', accessed: read, licence: 'quoted for a single figure; the authority keeps all rights' },
    { source_id: 'hk_rvd_offices', title: 'Private offices: stock and vacancy at year end by grade', publisher: 'Rating and Valuation Department of Hong Kong, DATA.GOV.HK', url: 'http://www.rvd.gov.hk/datagovhk/Private_Offices-Vacancy.csv', accessed: read, licence: 'DATA.GOV.HK terms: free also for commercial use, with the source named' },
  ],
});
