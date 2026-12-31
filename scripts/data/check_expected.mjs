// The second look at the inflation and the growth that the IMF expects, by somebody who did not enter them. The IMF's own site is closed to
// programs, so nothing is read there again. The OECD expects the same things on its own: consumer prices in its Economic Outlook, growth and
// all prices in its long-term scenarios. Writes checks, no facts. What counts as the same was set before anything was compared.
// Run: node scripts/data/check_expected.mjs (downloads into data/raw/expected if they are not there, DRY=1 writes nothing)
import { existsSync, mkdirSync } from 'node:fs';
import { keep, records } from '../world/records.mjs';
import { curl } from './lib/download.mjs';
import { readTable } from './lib/tables.mjs';

const WHO = 'researcher-1';
const READ = '2026-12-31';
const RAW = 'data/raw/expected';
/** Within one point, or a tenth of the number where prices rise fast. */
const [POINT, PART] = [0.01, 0.1];
const BY_YEAR = 'inflation_expected_by_year';
const SHORT = 'oecd_eo120';
const LONG = 'oecd_eo117_long';

mkdirSync(RAW, { recursive: true });
function table(name, query) {
  const path = `${RAW}/${name}.csv`;
  if (!existsSync(path)) {
    curl(['-sS', '-L', '--fail', '-m', '280', '-o', path, `https://sdmx.oecd.org/public/rest/data/OECD.ECO.MAD,${query}&dimensionAtObservation=AllDimensions&format=csvfile`]);
  }
  return readTable(path).filter(({ OBS_VALUE: value }) => value !== '');
}
const valuesOf = rows => new Map(rows.map(row => [[row.REF_AREA, row.MEASURE, row.TIME_PERIOD].join('|'), Number(row.OBS_VALUE)]));
const near = valuesOf(table('eo120', 'DSD_EO@DF_EO,1.6/..A?startPeriod=2026&endPeriod=2027'));
// The first scenario goes on as things are, without new rules for the climate.
const far = valuesOf(table('ltb', 'DSD_EO_LTB@DF_EO_LTB,1.0/all?startPeriod=2028&endPeriod=2031').filter(({ SCENARIO: scenario }) => scenario === 'BAU1'));

const percent = share => `${(share * 100).toFixed(1)}%`;
const text = share => String(Number(share.toPrecision(4)));
const facts = await records('facts');
const checks = [];
function compare({ iso3, indicator, category, value }, second, source, year, how) {
  const [ours, gap] = [Number(value), second - Number(value)];
  const isSame = Math.abs(gap) <= Math.max(POINT, PART * Math.abs(second));
  checks.push({
    iso3, indicator, category, check: 'second_source', second_source_id: source, second_value: text(second), second_year: year,
    difference_pct: second === 0 ? '' : ((ours / second - 1) * 100).toFixed(1), result: isSame ? 'agrees' : 'differs_open', checked_by: WHO, checked_on: READ,
    note: `${how} ${percent(second)}, the IMF ${percent(ours)}${isSame ? '' : '. Both are forecasts, and we don’t know why they differ'}`,
  });
}
for (const fact of facts.filter(({ indicator, iso3 }) => indicator === BY_YEAR && iso3 !== 'WLD')) {
  // Countries of the euro count consumer prices the harmonised way, at the IMF too.
  const second = near.get(`${fact.iso3}|CPIH_YTYPCT|${fact.category}`) ?? near.get(`${fact.iso3}|CPI_YTYPCT|${fact.category}`);
  if (second !== undefined) {
    compare(fact, second / 100, SHORT, fact.category, `Consumer prices in ${fact.category}: the OECD expects`);
  }
}
for (const [indicator, measure, what] of [['trend_growth_real', 'GDPV', 'Growth without prices'], ['trend_growth_prices', 'PGDP', 'Prices of all that is made']]) {
  for (const fact of facts.filter(one => one.indicator === indicator && one.iso3 !== 'WLD')) {
    const [from, to] = ['2028', '2031'].map(year => far.get(`${fact.iso3}|${measure}|${year}`));
    if (from > 0 && to > 0) {
      compare(fact, (to / from) ** (1 / 3) - 1, LONG, '2031', `${what}, a year from 2029 to 2031: the long-term scenario of the OECD has`);
    }
  }
}
// The average over the six years was entered by somebody else, from a download of their own.
const average = new Map(facts.filter(({ indicator }) => indicator === 'inflation_expected').map(({ iso3, value }) => [iso3, Number(value)]));
const byPlace = Map.groupBy(facts.filter(({ indicator, iso3 }) => indicator === BY_YEAR && average.has(iso3)), ({ iso3 }) => iso3);
for (const [iso3, years] of byPlace) {
  const whole = years.reduce((all, { value }) => all * (1 + Number(value)), 1) ** (1 / years.length) - 1;
  const isSame = Math.abs(whole - average.get(iso3)) <= 0.0001;
  checks.push(...years.map(({ indicator, category }) => ({
    iso3, indicator, category, check: 'total', second_source_id: '', second_value: '', difference_pct: '', result: isSame ? 'agrees' : 'differs_open', checked_by: WHO, checked_on: READ,
    note: isSame ? 'The years together make the yearly average that somebody else had entered from the same table, read on their own' : `The years together make ${percent(whole)} a year, and somebody else had entered ${percent(average.get(iso3))} from the same table`,
  })));
}
for (const [kind, list] of Map.groupBy(checks, one => `${one.indicator} ${one.check} ${one.result}`)) {
  console.log(kind, list.length);
}
for (const { iso3, indicator, category, note } of checks.filter(({ result }) => result !== 'agrees')) {
  console.log(iso3, indicator, category, note);
}
if (process.env.DRY !== '1') {
  await keep({
    by: WHO, mine: () => false, checks,
    sources: [{ source_id: LONG, title: 'Economic Outlook 117, long-term scenarios (DF_EO_LTB), scenario BAU1', publisher: 'OECD', url: 'https://data-explorer.oecd.org/vis?df[ds]=dsDisseminateFinalDMZ&df[id]=DSD_EO_LTB%40DF_EO_LTB&df[ag]=OECD.ECO.MAD', accessed: READ, licence: 'OECD terms and conditions' }],
  });
}
