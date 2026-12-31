// What a euro and a dollar cost in Swedish krona and in yen, month by month from 2006 to 2017. A test held apart for the rule on exchange rates:
// no number of a country is built from it. It writes the tables of docs/research/krona_yen.md and puts nothing into model/.
// Euro: the monthly means that the European Central Bank publishes. Dollar: for each day its rate for the krona or the yen over its rate for the
// dollar, then the mean of the days of the month. Second look: the daily rates in New York that the Federal Reserve publishes (H.10).
// Run: node scripts/data/krona_yen.mjs (RESUME=1 reuses the downloads in data/raw/krona_yen)
import { existsSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { parseLine } from './lib/csv.mjs';
import { curl } from './lib/download.mjs';

const RAW = 'data/raw/krona_yen/';
const PAGE = 'docs/research/krona_yen.md';
const ECB = 'https://data-api.ecb.europa.eu/service/data/EXR/';
const FED = 'https://www.federalreserve.gov/releases/h10/hist/';
const YEARS = Array.from({ length: 12 }, (_, k) => 2006 + k);
const MONTHS = Array.from({ length: 12 }, (_, k) => String(k + 1).padStart(2, '0'));
const NAMES = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];
mkdirSync(RAW, { recursive: true });
const read = (name, url) => {
  if (process.env.RESUME !== '1' || !existsSync(RAW + name)) {
    curl(['-sS', '-L', '--fail', '-m', '120', '-o', RAW + name, url]);
  }
  return readFileSync(RAW + name, 'utf8');
};

function ofBank(frequency) {
  const [head, ...rows] = read(
    (frequency === 'M' ? 'monthly' : 'daily') + '.csv',
    ECB + frequency + '.SEK+JPY+USD.EUR.SP00.A?format=csvdata&startPeriod=2005-12&endPeriod=2017-12',
  ).trim().split(/\r?\n/).map(parseLine);
  const at = Object.fromEntries(head.map((name, k) => [name, k]));
  return rows
    .filter((row) => row[at.OBS_VALUE] !== '' && Number.isFinite(Number(row[at.OBS_VALUE])))
    .map((row) => ({ money: row[at.CURRENCY], when: row[at.TIME_PERIOD], value: Number(row[at.OBS_VALUE]) }));
}
/** The mean of the days of each month. */
const monthly = (days) =>
  new Map([...Map.groupBy(days, ({ when }) => when.slice(0, 7))].map(([month, list]) => [month, list.reduce((sum, { value }) => sum + value, 0) / list.length]));
const daily = ofBank('D');
const published = ofBank('M');
const dollar = new Map(daily.filter(({ money }) => money === 'USD').map(({ when, value }) => [when, value]));

const SHORT = ['JAN', 'FEB', 'MAR', 'APR', 'MAY', 'JUN', 'JUL', 'AUG', 'SEP', 'OCT', 'NOV', 'DEC'];
function ofFed(file) {
  const rows = read(file, FED + file).matchAll(/<th[^>]*>\s*(\d{1,2})-([A-Z]{3})-(\d{2})\s*<\/th>\s*<td[^>]*>\s*([\d.]+)\s*<\/td>/gi);
  return monthly([...rows].map(([, day, month, year, value]) => ({
    when: ['20' + year, String(SHORT.indexOf(month.toUpperCase()) + 1).padStart(2, '0'), day.padStart(2, '0')].join('-'),
    value: Number(value),
  })));
}

const said = [];
const tables = [];
for (const { money, name, digits, fed } of [
  { money: 'SEK', name: 'krona', digits: 3, fed: 'dat00_sd.htm' },
  { money: 'JPY', name: 'yen', digits: 2, fed: 'dat00_ja.htm' },
]) {
  const days = daily.filter((one) => one.money === money);
  const euro = new Map(published.filter((one) => one.money === money).map(({ when, value }) => [when, value]));
  const again = monthly(days);
  const inDollars = monthly(days.filter(({ when }) => dollar.has(when)).map(({ when, value }) => ({ when, value: value / dollar.get(when) })));
  const newYork = ofFed(fed);
  const all = YEARS.flatMap((year) => MONTHS.map((month) => year + '-' + month));
  const missing = all.filter((month) => !euro.has(month) || !inDollars.has(month) || !newYork.has(month));
  if (missing.length > 0) {
    throw new Error(name + ' lacks ' + missing.join(' '));
  }
  const apart = (one, two) => all.map((month) => ({ month, off: 100 * Math.abs(one.get(month) / two.get(month) - 1) })).sort((a, b) => b.off - a.off);
  const [own] = apart(again, euro);
  const fromFed = apart(inDollars, newYork);
  const mean = fromFed.reduce((sum, { off }) => sum + off, 0) / fromFed.length;
  said.push({ name, own, most: fromFed[0], mean });
  for (const [against, values] of [['euro', euro], ['dollar', inDollars]]) {
    tables.push(
      ['## ' + (name === 'yen' ? 'Yen' : 'Krona') + ' for one ' + against, '',
        '| | ' + NAMES.map((month) => month.slice(0, 3)).join(' | ') + ' |', '| --- |' + ' ---: |'.repeat(12),
        ...YEARS.map((year) => '| ' + year + ' | ' + MONTHS.map((month) => values.get(year + '-' + month).toFixed(digits)).join(' | ') + ' |')].join('\n'),
    );
  }
}
for (const { name, own, most, mean } of said) {
  console.log(name + ': days against the published month at most ' + own.off.toFixed(4) + '% apart (' + own.month + '); New York ' + mean.toFixed(3) + '% on average, at most ' + most.off.toFixed(2) + '% (' + most.month + ')');
}
const text = existsSync(PAGE) ? readFileSync(PAGE, 'utf8') : '';
const start = text.indexOf('## Krona for one euro');
writeFileSync(PAGE, (start < 0 ? text : text.slice(0, start)) + tables.join('\n\n') + '\n');
