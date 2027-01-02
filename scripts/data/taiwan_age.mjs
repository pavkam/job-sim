// Household registration at 31 December 2024. The bulletin rounds shares
// to two decimals in percent. Keep the ratio of counts for the calculation.
import assert from 'node:assert/strict';
import { keep, records } from '../world/records.mjs';
const source_id = 'taiwan_register_2024',
  iso3 = 'TWN',
  year = 2024,
  indicator = 'population_by_age';
const source = {
  source_id,
  title: 'Household registration statistics for December 2024, issued 10 January 2025',
  publisher: 'Department of Household Registration, Ministry of the Interior, Taiwan',
  url: 'https://www.ris.gov.tw/info-liferay/app/channel/newsDetail/25010858',
  accessed: '2027-01-02',
  licence: 'Three published counts and the total, with attribution',
};
const reported = [
  ['0_14', 2742386, 11.72, 'under 15'],
  ['15_64', 16169127, 69.1, 'aged 15 to 64'],
  ['65_plus', 4488707, 19.18, 'aged 65 or over'],
];
const population = 23400220;
const current = (await records('facts')).find(f => f.iso3 === iso3 && f.indicator === 'population');
assert(
  Number(current?.year) === year && Number(current.value) === population,
  'Match the year and population to the register before dividing',
);
assert(reported.reduce((n, [, count]) => n + count, 0) === population);
const facts = [],
  checks = [];
for (const [category, count, percent, label] of reported) {
  const value = count / population;
  assert(Number((value * 100).toFixed(2)) === percent);
  const key = { indicator, category, iso3 };
  facts.push({
    ...key,
    value,
    year,
    source_id,
    quality: 'measured',
    unit: 'share',
    locator:
      'December 2024, points 2 and 10. ' +
      count.toLocaleString('en-US') +
      ' people ' +
      label +
      ' out of 23,400,220.',
    note: 'The register measures registered population. A person may live elsewhere. We use counts before rounding the shares.',
  });
  checks.push({
    ...key,
    check: 'total',
    checked_by: 'lead',
    checked_on: '2027-01-02',
    result: 'agrees',
    second_source_id: source_id,
    second_year: year,
    seen_value: value,
    second_value: percent / 100,
    compared_value: Number((value * 100).toFixed(2)) / 100,
    difference_pct: 0,
    note:
      'All three counts sum to the 2024 population. The calculated percentage rounds to ' +
      percent.toFixed(2) +
      '%, as printed in point 10 of the same bulletin.',
  });
}
console.log(
  facts.map(r => [r.category, r.value]),
  'total',
  population,
);
if (process.argv.includes('--apply'))
  {await keep({
    by: 'lead',
    mine: r => r.iso3 === iso3 && r.indicator === indicator,
    facts,
    checks,
    sources: [source],
  });}
