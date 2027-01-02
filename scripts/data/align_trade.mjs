// Compare the previous mixed-year series to an alternative using a single year.
// No downloads. Use the reviewed IMF archive under its own access terms. Run with --apply to update GUY and TUV.
import assert from 'node:assert/strict';
import { execFileSync } from 'node:child_process';
import { createHash } from 'node:crypto';
import { createReadStream, readFileSync } from 'node:fs';
import { createInterface } from 'node:readline';
import { parseLine, readTable } from './lib/csv.mjs';
import { partnerShares } from './lib/partner-exports.mjs';
import { keep, records } from '../world/records.mjs';

// The previous 2025 estimates as published, before the 2 January change. These shares are fractions of GDP.
const previous = {
  GUY: {
    USA: 0.24803,
    BEL: 0.14267,
    GBR: 0.087276,
    PAN: 0.071049,
    SGP: 0.061194,
    NLD: 0.045178,
    ARE: 0.026385,
    ITA: 0.024434,
    ESP: 0.02375,
    POL: 0.021385,
    BRA: 0.020561,
    CHN: 0.018547,
    BRB: 0.018491,
    CAN: 0.012795,
    DEU: 0.011278,
  },
  TUV: {
    NGA: 0.037367,
    KOR: 0.012739,
    HKG: 0.0032158,
    SWE: 0.0026902,
    FRA: 0.0018342,
    BRA: 0.0015183,
    MEX: 0.0012676,
    MUS: 0.0012149,
    ROU: 0.00072094,
    NZL: 0.00069968,
    SGP: 0.00048705,
    BEL: 0.00040355,
    FJI: 0.00018657,
    NLD: 0.00018067,
    DNK: 0.00016202,
  },
};
const countries = { GUY: 'Guyana', TUV: 'Tuvalu' };
const kept = new Set([
  ...JSON.parse(readFileSync('data/raw/economy/countries_kept.json', 'utf8')),
  ...readTable('data/taxonomy/countries.csv').map(r => r.iso3),
]);
kept.delete('WLD');
const file = 'data/raw/economy/imts_all.csv';
const imts = new Map();
const raw = createReadStream(file);
const hash = createHash('sha256');
raw.on('data', chunk => hash.update(chunk));
for await (const line of createInterface({ input: raw, crlfDelay: Infinity })) {
  if (!/^IMF\.STA:IMTS\(1\.0\.0\),(GUY|TUV),XG_FOB_USD,/.test(line)) {continue;}
  const [, iso3, , partner, freq, year, amount, , , , , valuation, unit, derivation] =
    parseLine(line);
  if (!['2024', '2025'].includes(year) || iso3 === partner || !kept.has(partner) || !amount)
    {continue;}
  assert.equal(freq, 'A');
  assert.equal(unit, 'USD');
  assert.equal(valuation, 'FOB');
  assert.equal(derivation, 'M');
  const key = iso3 + year;
  if (!imts.has(key)) {imts.set(key, new Map());}
  assert(!imts.get(key).has(partner), 'Duplicate annual observation ' + key + ' ' + partner);
  imts.get(key).set(partner, Number(amount));
}
assert.equal(
  hash.digest('hex'),
  '138aef2b8f2d6dd292c3390c809eb1af1f9af8e912387c84d97c571e3d0d21fc',
  'Expected the December 2026 IMTS archive',
);
const accountFile = 'data/raw/economy_ama/undata_101_USD.zip';
assert.equal(
  createHash('sha256').update(readFileSync(accountFile)).digest('hex'),
  'aefe0391af55d4bc9c03f9211258df81eb977ef472121d15237eec768ebedcde',
);
const un = execFileSync('unzip', ['-p', accountFile], { encoding: 'utf8', maxBuffer: 2 ** 27 })
  .split(/\r?\n/)
  .filter(l => /^"(Guyana|Tuvalu)","2024",/.test(l))
  .map(parseLine);
const [meta, bank] = JSON.parse(
  readFileSync('data/raw/check_trade_debt/NY.GDP.MKTP.CD.json', 'utf8'),
);
assert.equal(meta.lastupdated, '2026-12-16');
const source_id = 'imf_imts',
  indicator = 'exports_to',
  method_id = 'm_trade_common_year';
const mine = r => r.indicator === indicator && Object.hasOwn(countries, r.iso3);
const all = await records('facts');
const before = all.filter(mine);
const checks = [],
  facts = [],
  errors = [];
const five = n => Number(n.toPrecision(5));
const pct = n => Number((100 * n).toPrecision(6)) + '%';
const total = a => a.reduce((n, x) => n + x, 0);
for (const [iso3, name] of Object.entries(countries)) {
  const account = item => {
    const found = un.filter(([place, , label]) => place === name && label === item);
    assert.equal(found.length, 1);
    return Number(found[0][3]);
  };
  const gdp = account('Gross Domestic Product (GDP)'),
    exported = account('Exports of goods and services');
  const cap = all.find(f => f.iso3 === iso3 && f.indicator === 'exports');
  assert.equal(cap.source_id, 'un_sna_main_aggregates');
  assert.equal(cap.year, '2024');
  const ceiling = Number(cap.value);
  assert.equal(ceiling, Number((exported / gdp).toPrecision(6)));
  // Independently reproduce the former ranking, rounding once before and once after scaling as the original reader did.
  const bankGdp = bank.find(
    r => r.countryiso3code === iso3 && r.date === '2025' && r.indicator.id === 'NY.GDP.MKTP.CD',
  ).value;
  const prior = [...imts.get(iso3 + '2025')].sort((a, b) => b[1] - a[1]).slice(0, 15);
  const base = total(prior.map(([, dollars]) => five(dollars / bankGdp)));
  assert(Math.abs(base - { GUY: 0.844179, TUV: 0.10100482 }[iso3]) < 1e-12);
  assert.deepEqual(
    prior.map(([p]) => p),
    Object.keys(previous[iso3]),
  );
  for (const [partner, dollars] of prior)
    {assert.equal(five((five(dollars / bankGdp) * ceiling) / base), previous[iso3][partner]);}
  const year = 2024;
  const flows = imts.get(iso3 + year);
  const { rows, scale, rawTotal } = partnerShares(flows, gdp, ceiling);
  const sum = total(rows.map(r => r.value));
  assert.equal(rows.length, 15);
  assert(sum <= ceiling + 1e-12);
  assert(Math.abs(sum - Math.min(rawTotal, ceiling)) < 1e-12);
  const change = rows.filter(r => !Object.hasOwn(previous[iso3], r.partner)).length;
  console.log(
    iso3,
    'raw 2025',
    base,
    'limit',
    ceiling,
    'raw 2024',
    rawTotal,
    'factor',
    scale,
    '2024 used',
    sum,
    'changed destinations',
    change,
  );
  console.log('destinations', rows.map(r => r.partner).join(' '));
  const old =
    'For comparison, 2025 trade over 2025 World Bank GDP gave ' +
    pct(base) +
    ' for the top 15. The former figures used the 2024 ceiling of ' +
    pct(ceiling) +
    ' and a factor of ' +
    Number((ceiling / base).toFixed(6)) +
    '.';
  const scope =
    'Goods sold to the 15 biggest destinations in 2024 came to ' +
    pct(rawTotal) +
    ' of GDP. All exports of goods and services in the 2024 national accounts came to ' +
    pct(ceiling) +
    '. ';
  const detail =
    scale < 1
      ? 'The figures conflict. Each destination receives ' +
        pct(scale) +
        ' of its uncapped share. The range shows how much this adjustment changes the estimate. The two sources may count goods differently. '
      : 'The total is below the limit, so no share was reduced. The national accounts also cover services and smaller partners. ';
  for (const [rank, { partner: category, raw: direct, value, weight }] of rows.entries()) {
    assert(Math.abs(value / sum - weight) < 1e-12);
    assert.equal(flows.get(category) / gdp, direct);
    const item = { iso3, indicator, category };
    const locator =
      'IMF IMTS XG_FOB_USD, ' +
      iso3 +
      ' to ' +
      category +
      ', 2024, FOB USD, rank ' +
      (rank + 1) +
      ', derivation M. UNdata 101, 2024 GDP and exports of goods and services in US dollars.';
    facts.push({
      ...item,
      value,
      unit: 'share_of_gdp',
      year,
      source_id,
      locator,
      quality: 'estimated',
      method_id,
      note: scope + detail + old,
    });
    checks.push({
      ...item,
      check: 'recalculated',
      result: 'agrees',
      checked_by: 'lead',
      checked_on: '2027-01-02',
      seen_value: value,
      second_source_id: 'un_sna_main_aggregates',
      second_year: year,
      second_value: weight * Math.min(ceiling, rawTotal),
      difference_pct: 0,
      note:
        '2024 partner weight times the smaller of the 15 shares together and the national total. The share before applying the limit was ' +
        pct(direct) +
        '.',
    });
    if (scale < 1)
      {errors.push({
        ...item,
        low: value,
        high: direct,
        locator:
          '2024 merchandise exports with and without the national accounts ceiling. These bounds describe the adjustment only.',
      });}
  }
}
const method = {
  method_id,
  title: 'Partner exports and the national total in the same year',
  explanation:
    'We use the latest year for which both sources reported the amounts we need. Divide the value of goods sold to each of the 15 largest destinations by GDP from the same national accounts as total exports. If the combined share exceeds all goods and services exported, reduce it to that total. The same factor applies to every destination, so their weights stay in proportion. An export through a port may be recorded differently in customs and national accounts.',
  formula:
    'Partner share = goods to this destination / GDP × the smaller of 1 and total export share / sum of partner shares',
  inputs: 'imf_imts|un_sna_main_aggregates|exports',
};
const maths = {
  method_id,
  formula_tex: String.raw`x_j=\frac{d_j}{Y}\min\left(1,\frac{X Y}{\sum_k d_k}\right)`,
  where:
    'x_j: partner exports as a share of GDP [exports_to]|d_j: goods sold to this destination in US dollars|Y: GDP in US dollars in the same national accounts|X: all exports as a share of GDP [exports]',
};
assert.equal(facts.length, 30);
assert.equal(errors.length, 15);
if (process.argv.includes('--apply')) {
  await keep({ by: 'lead', mine, facts, checks, errors, methods: [method], formulas: [maths] });
} else if (!process.argv.includes('--compare')) {
  assert.equal(before.length, facts.length);
  for (const f of facts) {
    const found = before.find(r => r.iso3 === f.iso3 && r.category === f.category);
    for (const [k, v] of Object.entries(f))
      {assert.equal(found?.[k], String(v), f.iso3 + ' ' + f.category + ' ' + k);}
  }
}
