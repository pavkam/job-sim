// The second look at the 140 pay shares that the first review left, in 14 places.
// Run: node scripts/data/check_pay_shares.mjs [--write] [--verify]   (without either it only calculates)
// Needs useva_d1.csv (OECD supply and use tables) and eurostat_a64.json (Eurostat nama_10_a64) in data/raw/kind_pay, as they were read for the
// records. See docs/research/checking_pay_shares.md
import assert from 'node:assert/strict';
import { createReadStream, readFileSync } from 'node:fs';
import { createInterface } from 'node:readline';
import { parseLine } from './lib/csv.mjs';
import { tableOf } from './lib/capital-parts.ts';
import { partsOf, payShare } from './lib/pay-share-groups.ts';
import { review } from './lib/review-edition.mjs';
import { readTable } from './lib/tables.mjs';

if (process.argv.includes('--write')) {
  process.argv.push('--apply');
}
const RAW = 'data/raw/kind_pay/';
const kinds = new Map(readTable('data/taxonomy/sectors.csv').map(r => [r.id, r.isic4.split(';')]));
const every = [...kinds.values()].flat();
const reviews = await review(['sector_pay_share'], 'job-shock-dev');
const scope = reviews.facts.filter(fact => reviews.state(fact) === 'open');
assert.equal(scope.length, 140);

const wanted = new Set(
  scope.filter(r => r.source_id === 'oecd_nasu').map(r => r.iso3 + '/' + r.year),
);
const oecd = new Map();
let head;
for await (const line of createInterface({ input: createReadStream(RAW + 'useva_d1.csv') })) {
  const cells = parseLine(line);
  if (!head) {
    head = Object.fromEntries(cells.map((name, k) => [name.trim(), k]));
    continue;
  }
  const of = name => cells[head[name]];
  const place = of('REF_AREA') + '/' + of('TIME_PERIOD');
  // Money of the year and the whole economy only. The file has last year's prices too.
  if (
    wanted.has(place) &&
    of('PRICE_BASE') === 'V' &&
    of('UNIT_MEASURE') === 'XDC' &&
    of('PRODUCT') === '_T' &&
    of('OBS_VALUE') !== ''
  ) {
    oecd.set([place, of('TRANSACTION'), of('ACTIVITY')].join('/'), Number(of('OBS_VALUE')));
  }
}
const europe = tableOf(JSON.parse(readFileSync(RAW + 'eurostat_a64.json', 'utf8')));
const GEO = { BIH: 'BA', MNE: 'ME', SRB: 'RS' };

const tally = {};
for (const fact of scope) {
  const { iso3, year, category, source_id } = fact;
  const european = source_id === 'eurostat_nama_pay';
  const codes = fact.locator
    .replace(/^.*(?:activities|NACE) /, '')
    .replace(/, \d{4}$/, '')
    .split(' ')
    .map(code =>
      european
        ? code.replace(/^([A-Z]\d\d)T(\d\d)$/, (_, from, to) => from + '-' + from[0] + to)
        : code,
    );
  const cell = item => code =>
    european
      ? europe({ geo: GEO[iso3], time: year, na_item: item, nace_r2: code })
      : oecd.get([iso3, year, item, code].join('/'));
  const parts = partsOf(kinds.get(category), codes, every);
  const exact = parts.every(part => part === 1);
  // A share of a wider group must be marked as an estimate, and only that.
  assert.equal(exact, fact.quality === 'measured', iso3 + ' ' + category);
  const second = payShare(codes, parts, cell('D1'), cell('B1G'));
  assert(second !== undefined, 'Missing cell for ' + iso3 + ' ' + category);
  const shared = codes.length > 1 && !exact;
  reviews.add(
    fact,
    second,
    'Pay of employees over value added, both in money of ' +
      year +
      ', industries ' +
      codes.join(' ') +
      '. ' +
      (exact
        ? 'They hold all of this kind of business and nothing else.'
        : 'They also hold other kinds, which get the same share.' +
          (shared
            ? ' A code that holds other kinds too counts with its part of two-digit industries, here one half.'
            : '')) +
      ' Of pay, not of workers. The same tables as the record, read by other code.',
    { rounded: Number(second.toPrecision(4)) },
  );
  const group = source_id + ' ' + fact.quality;
  tally[group] = (tally[group] ?? 0) + 1;
}
console.log('Checked', reviews.checks.length, 'of', scope.length, JSON.stringify(tally), 'open 0');
assert.equal(reviews.checks.length, 140);
await reviews.save();
