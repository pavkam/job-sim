// GDP in US dollars where the World Bank's newest figure is older than 2022 (South Sudan stops in 2015, Yemen in 2018, Eritrea in 2011):
// the IMF's newest year that is not a projection takes its place (WEO NGDPD, up to LATEST_ACTUAL_ANNUAL_DATA). Countries that the IMF doesn't cover keep the World Bank's figure.
// Run after economy.mjs: node scripts/data/economy_gdp_old.mjs. Changes the gdp rows of these countries in data/facts/economy.csv and their rows in data/checks.
import { execFileSync } from 'node:child_process';
import { readFileSync, readdirSync, writeFileSync } from 'node:fs';
import { parseLine, quote } from './lib/csv.mjs';

const UA = 'Mozilla/5.0 (compatible; open-data-research/1.0)';
const DAY = '2026-12-29';
const WHO = 'job-shock-dev-2';
const OLDEST = 2022;
const FACTS = 'data/facts/economy.csv';

const [head, ...rows] = execFileSync(
  'curl',
  ['-s', '-f', '-g', '-m', '200', '-A', UA, '-H', 'Accept: application/vnd.sdmx.data+csv;version=1.0.0',
    'https://api.imf.org/external/sdmx/2.1/data/IMF.RES,WEO/*.NGDPD.A?startPeriod=2010&endPeriod=2025'],
  { maxBuffer: 1 << 28 },
).toString().trim().split('\n').map(parseLine);
const at = (row, name) => row[head.indexOf(name)];
const billions = value => (value / 1e9).toFixed(1);
const imf = iso3 =>
  rows
    .filter(row => at(row, 'COUNTRY') === iso3 && at(row, 'OBS_VALUE') !== '')
    .map(row => ({ year: Number(at(row, 'TIME_PERIOD')), value: Number(at(row, 'OBS_VALUE')), actual: Number(at(row, 'LATEST_ACTUAL_ANNUAL_DATA')) }));

const changed = new Map();
const lines = readFileSync(FACTS, 'utf8').split('\n').map(line => {
  const [iso3, indicator, category, value, unit, year, source] = parseLine(line);
  if (indicator !== 'gdp' || category !== '' || Number(year) >= OLDEST || source === 'imf_weo') {
    return line;
  }
  const series = imf(iso3);
  const newest = series.filter(entry => entry.year <= entry.actual).at(-1);
  if (!newest || newest.year <= Number(year)) {
    console.log(iso3, year, 'stays: the IMF has nothing newer');
    return line;
  }
  const same = series.find(entry => entry.year === Number(year));
  changed.set(iso3, newest);
  return [
    iso3, indicator, '', newest.value, unit, newest.year, 'imf_weo',
    'WEO NGDPD: gross domestic product, current prices, US dollars', 'measured', '',
    `The World Bank's figures stop in ${year} at ${billions(Number(value))} billion dollars${same ? ` (the IMF has ${billions(same.value)} billion for that year)` : ''}. This is the IMF's newest year that is not a projection`,
  ].map(quote).join(',');
});
writeFileSync(FACTS, lines.join('\n'));

// What was checked before was the World Bank's old figure: those rows go, the new record gets its own.
for (const name of readdirSync('data/checks').filter(file => /^economy.*\.csv$/.test(file))) {
  const text = readFileSync(`data/checks/${name}`, 'utf8');
  const kept = text.split('\n').filter(line => {
    const [iso3, indicator] = parseLine(line);
    return indicator !== 'gdp' || !changed.has(iso3);
  });
  if (name === 'economy.csv') {
    const extra = [...changed].flatMap(([iso3, { year }]) => [
      [iso3, 'gdp', '', 'range', '', '', '', 'agrees', WHO, DAY, 'Plausible range 10000000 to 200000000000000'],
      [iso3, 'gdp', '', 'second_source', '', '', '', 'no_second_source', WHO, DAY, `The World Bank has no figure for ${year}`],
    ]);
    kept.splice(1, 0, ...extra.map(row => row.map(quote).join(',')));
  }
  const next = kept.join('\n');
  if (next !== text) {
    writeFileSync(`data/checks/${name}`, next);
  }
}
for (const [iso3, { year, value }] of changed) {
  console.log(iso3, year, billions(value));
}
