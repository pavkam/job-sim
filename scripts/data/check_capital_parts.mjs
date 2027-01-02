// The second look at the 88 capital figures that the first review left: Cyprus, Malta and Norway, and property in three countries outside Europe.
// Run: node scripts/data/check_capital_parts.mjs [--write] [--verify]   (without either it only calculates)
// Needs in data/raw/capital_parts: parts.json, added.json, gdp.json (Eurostat nama_10_nfa_st, nama_10_a64, nama_10_gdp), fixed_assets.csv and
// added.csv (OECD Table 9A with all assets, Table 6). See docs/research/capital.md
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { parseLine } from './lib/csv.mjs';
import { LETTERS, homesOutside, noHomesIn, ratioOfParts, tableOf } from './lib/capital-parts.ts';
import { review } from './lib/review-edition.mjs';

if (process.argv.includes('--write')) {
  process.argv.push('--apply');
}
const RAW = 'data/raw/capital_parts/';
const json = name => JSON.parse(readFileSync(RAW + name, 'utf8'));
const four = value => Math.round(value * 1e4) / 1e4;
const reviews = await review(
  ['capital_per_value_added', 'business_capital_to_gdp'],
  'job-shock-dev',
);
const scope = reviews.facts.filter(fact => reviews.state(fact) === 'open');
assert.equal(scope.length, 88);

const assets = tableOf(json('parts.json'));
const added = tableOf(json('added.json'));
const gdp = tableOf(json('gdp.json'));
const GEO = { CYP: 'CY', MLT: 'MT', NOR: 'NO' };
const open = [];
let rounding = 0;
const submit = (fact, second, note) => {
  const same = four(second) === Number(fact.value);
  // The publisher rounds each part to a tenth of a million, so a small industry may end a little beside the record.
  assert(
    same || Math.abs(second / Number(fact.value) - 1) < 0.0005,
    fact.iso3 + ' ' + fact.category + ' ' + second,
  );
  rounding += same ? 0 : 1;
  reviews.add(
    fact,
    second,
    note + (same ? '' : ' The parts are rounded to 0.1 million each, and that is the difference.'),
    {
      rounded: four(second),
      ...(same ? {} : { result: 'differs_explained' }),
    },
  );
};
for (const fact of scope.filter(({ iso3 }) => iso3 in GEO)) {
  const geo = GEO[fact.iso3];
  const at = { geo, time: fact.year };
  const capital = (asset10, nace_r2) => assets({ ...at, nace_r2, asset10 });
  const whole = fact.indicator === 'business_capital_to_gdp';
  const industries = whole ? ['TOTAL'] : [...LETTERS[fact.category]];
  const second = ratioOfParts(industries, capital, nace_r2 =>
    whole ? gdp(at) : added({ ...at, nace_r2 }),
  );
  assert(second !== undefined, fact.iso3 + ' ' + fact.category);
  submit(
    fact,
    second,
    'Added up from buildings other than homes, machines, animals and plants, and software and research (N112N, N11MN, N115N, N117N), industry ' +
      industries.join('+') +
      ', at what it costs to replace them in ' +
      fact.year +
      ', over ' +
      (whole ? 'GDP' : 'value added') +
      ' of the same year. No homes are in any of them. The same office, other rows than the record.',
  );
}

const cells = (name, item) => {
  const [head, ...lines] = readFileSync(RAW + name, 'utf8')
    .trim()
    .split(/\r?\n/)
    .map(parseLine);
  const rows = lines.map(line => Object.fromEntries(head.map((column, k) => [column, line[k]])));
  return new Map(
    rows
      .filter(
        r =>
          r.SECTOR === 'S1' &&
          r.PRICE_BASE === 'V' &&
          r.UNIT_MEASURE === 'XDC' &&
          r.TIME_PERIOD === '2023' &&
          r.OBS_VALUE !== '',
      )
      .map(r => [
        [r.REF_AREA, r[item], r.ACTIVITY].join('/'),
        Number(r.OBS_VALUE) * 10 ** Number(r.UNIT_MULT),
      ]),
  );
};
const stock = cells('fixed_assets.csv', 'INSTR_ASSET');
const value = cells('added.csv', 'TRANSACTION');
for (const fact of scope.filter(({ iso3 }) => !(iso3 in GEO))) {
  const of = (asset, industry) => stock.get([fact.iso3, asset, industry].join('/'));
  const outside = homesOutside(of('N11N', '_T'), of('N111N', '_T'), letter => of('N11N', letter));
  const without = noHomesIn(of('N11KN', 'L'), of('N112N', 'L'));
  console.log(
    fact.iso3,
    'homes outside the industries',
    outside.toFixed(3),
    'property without homes',
    without,
  );
  if (!without) {
    open.push(fact.iso3 + ' ' + fact.category);
    continue;
  }
  const second =
    ['N112N', 'N11MN', 'N117N'].reduce((all, part) => all + of(part, 'L'), 0) /
    value.get(fact.iso3 + '/B1G/L');
  submit(
    fact,
    second,
    'Added up from buildings other than homes, machines, and software and research (N112N, N11MN, N117N) in property, over its value added in 2023. All building there is building other than homes (N11KN equals N112N), so no homes had to be taken out.' +
      (Math.abs(outside - 1) < 1e-6 ? ' All industries together are all assets less homes.' : ''),
  );
}
console.log(
  'Checked',
  reviews.checks.length,
  'of',
  scope.length,
  'with',
  rounding,
  'beside by rounding. Open:',
  open.join(', '),
);
assert.deepEqual([reviews.checks.length, open], [87, ['KOR real_estate']]);
await reviews.save();
