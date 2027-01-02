// Restore the 19 checked annual series after the general UN and food imports.
// Uses the four cached UN table 2.4 downloads and the WDI food series, offline.
// node scripts/data/industry_accounts.mjs [--detail] [--apply]
import assert from 'node:assert/strict';
import { execFileSync } from 'node:child_process';
import { readFileSync } from 'node:fs';
import { parseLine, readTable } from './lib/csv.mjs';
import { codesByName } from './lib/undata.mjs';
import { editions, readSections, divideSection, sum } from './lib/industry-accounts.mjs';
import { middleOf, tells } from './lib/per-worker.mjs';
import { records, keep } from '../world/records.mjs';

const isoFor = codesByName(readTable('data/taxonomy/countries.csv').map(r => [r.name, r.iso3]));
const tables = {};
for (const year of new Set(Object.values(editions).map(([y]) => y))) {
  const rows = execFileSync('unzip', ['-p', 'data/raw/undata/table24_' + year + '.zip'], {
    encoding: 'utf8',
    maxBuffer: 2 ** 25,
  })
    .split(/\r?\n/)
    .map(parseLine);
  const notes = Object.fromEntries(rows.filter(r => /^\d+$/.test(r[0])).map(r => [r[0], r[1]]));
  for (const r of rows) {
    const iso = isoFor(r[0]);
    if (
      !iso ||
      !editions[iso] ||
      Number(r[5]) !== editions[iso][0] ||
      Number(r[6]) !== editions[iso][1]
    )
      {continue;}
    const code = r[4] || r[3];
    if (!/^[A-U](\+[A-U])*$/.test(code) && !['B.1*g', 'B.1g', 'P.119'].includes(code)) {continue;}
    const account = (tables[iso] ??= {});
    assert(
      !account[code] && r[10].trim() !== '' && Number.isFinite(Number(r[10])),
      iso + ' ' + code,
    );
    account[code] = {
      value: Number(r[10]),
      notes: r[11]
        .split(',')
        .filter(Boolean)
        .map(n => notes[n]),
    };
  }
}
const accounts = Object.entries(editions).map(([iso3, [year, series]]) => ({
  iso3,
  year,
  series,
  ...readSections(iso3, tables[iso3]),
}));
const wdi = 'NV.MNF.FBTO.ZS.UN';
const raw = JSON.parse(readFileSync('data/raw/food_factories/' + wdi + '.json', 'utf8'))[1];
const ratios = new Map();
for (const iso3 of ['AZE', 'BMU', 'DZA', 'ISR', 'MHL', 'MLT', 'OMN', 'PRY', 'ZWE']) {
  const entries = raw
    .filter(
      r =>
        r.countryiso3code === iso3 &&
        Number(r.date) >= 2010 &&
        Number(r.date) <= 2025 &&
        r.value !== null,
    )
    .sort((a, b) => b.date - a.date)
    .slice(0, 3);
  const values = entries.map(r => Number(r.value) / 100);
  assert(
    values.length && Math.min(...values) > 0 && Math.max(...values) <= Math.min(...values) * 2,
    iso3 + ' food',
  );
  ratios.set(iso3, {
    ratio: sum(values) / entries.length,
    years: entries
      .map(r => r.date)
      .reverse()
      .join(', '),
  });
}

const indicator = 'sector_value_added',
  method_id = 'm_industry_accounts';
const id = r => r.iso3 + '/' + r.category;
const mine = r => r.indicator === indicator && Object.hasOwn(editions, r.iso3);
const all = await records('facts');
const before = new Map(all.filter(mine).map(r => [id(r), r]));
const jobs = new Map(
  all.filter(r => r.indicator === 'employment_by_sector').map(r => [id(r), Number(r.value)]),
);
const pool = all.filter(
  r =>
    r.indicator === indicator &&
    ['eurostat_nama', 'oecd_nasu'].includes(r.source_id) &&
    tells(r) &&
    Number(r.value) > 0,
);
const weights = new Map();
function typical(kind) {
  if (!weights.has(kind)) {
    const rows = pool.filter(r => r.category === kind);
    weights.set(
      kind,
      middleOf(rows, iso => jobs.get(iso + '/' + kind)),
    );
  }
  return weights.get(kind);
}
const pct = n => (100 * n).toFixed(3) + '%';
const facts = [],
  errors = [],
  checks = [];
for (const { iso3, year, series, parts, total, target, netOfFisim: fisim } of accounts) {
  const workers = jobs.has(iso3 + '/agri');
  const weight = k => (workers ? jobs.get(iso3 + '/' + k) * typical(k).worker : typical(k).size);
  const food = ratios.get(iso3);
  const where =
    'UNdata, National Accounts Official Country Data, Table 2.4, series ' +
    series +
    ', ' +
    year +
    ', ISIC Rev. 4 ';
  const how = workers
    ? 'The split uses jobs in each industry times the median relative output per worker in detailed accounts.'
    : 'Local job counts are unavailable. The split uses median shares of GDP from detailed accounts.';
  const rows = [];
  for (const part of parts) {
    const pieces = divideSection(part, weight, food?.ratio);
    assert(Math.abs(sum(pieces.map(p => p.value)) - part.share) < 1e-12);
    for (const { category, value, estimated, low, high } of pieces) {
      const fromFood = category.startsWith('mfg_') && food;
      const locator =
        (fromFood
          ? wdi + ', mean of ' + food.years + ' from UNIDO applied within manufacturing. '
          : '') +
        where +
        part.line +
        ' over B.1*g.';
      const note = [
        iso3 === 'OMN' ? 'These figures are provisional.' : '',
        part.detail,
        pieces.length > 1 ? 'The published total is ' + pct(part.share) + ' of GDP. ' + how : '',
        fromFood
          ? 'UNIDO puts food, drink and tobacco at ' +
            pct(food.ratio) +
            ' of manufacturing. The other four industries divide the rest.'
          : '',
        fisim
          ? 'The sum of industries is before the account deducts indirectly measured banking services.'
          : '',
      ]
        .filter(Boolean)
        .join(' ');
      const row = {
        iso3,
        category,
        indicator,
        year,
        value,
        unit: 'share_of_gdp',
        source_id: fromFood && category === 'mfg_food' ? 'wb_wdi_unido_food' : 'undata_accounts',
        method_id: estimated ? method_id : '',
        quality: estimated ? 'estimated' : 'measured',
        locator,
        note,
      };
      assert(before.has(id(row)), id(row));
      rows.push(row);
      if (estimated) {
        assert(value >= low && value <= high);
        errors.push({
          iso3,
          indicator,
          category,
          low,
          high,
          locator:
            'Allocation limits given the published total and separately reported parts. Missing lines allow reclassification within the enclosing account. These are not confidence intervals.',
        });
      }
      checks.push({
        iso3,
        category,
        indicator,
        check: 'total',
        checked_by: 'lead',
        checked_on: '2027-01-02',
        seen_value: value,
        result: 'agrees',
        note:
          'Table 2.4, ' +
          year +
          ', series ' +
          series +
          '. ' +
          part.line +
          ' gives ' +
          pct(part.share) +
          ' of GDP. ' +
          (estimated
            ? 'The account checks the total, while the industry estimate remains uncertain. '
            : '') +
          'All 28 industries sum to ' +
          pct(total) +
          ', against ' +
          pct(target) +
          ' from gross value added' +
          (fisim ? ' before the banking deduction' : '') +
          '.',
      });
    }
  }
  assert(rows.length === 28 && Math.abs(sum(rows.map(r => r.value)) - total) < 1e-12);
  facts.push(...rows);
  const changes = rows.filter(r => Math.abs(Number(before.get(id(r)).value) - r.value) > 1e-10);
  console.log(
    iso3,
    year,
    series,
    'gross',
    pct(total),
    'gap',
    (total - target).toPrecision(3),
    'changed',
    changes.length,
    'utilities',
    pct(rows.find(r => r.category === 'utilities').value),
  );
  if (process.argv.includes('--detail')) {console.log(JSON.stringify({ iso3, parts, rows }));}
}
assert(
  before.size === 532 &&
    facts.length === 532 &&
    checks.length === 532 &&
    facts.filter(r => r.source_id === 'wb_wdi_unido_food').length === 9,
);
console.log(
  'Verified',
  facts.length,
  'figures including',
  errors.length,
  'estimates in',
  accounts.length,
  'accounts.',
);
const method = {
  method_id,
  title: 'How we divide a reported industry total',
  explanation:
    'We read the country’s notes on what each line includes. We add separate lines where possible and keep reported losses. A missing line with no amount left is shown as an estimated zero. It gives no evidence that the activity is absent.\n\nSplitting a line\nFirst we set aside any published amount within it. We divide the rest by the number of people in each industry times what one worker usually adds, relative to the national average, in countries that publish detail. Without a local survey we use their median shares of GDP. Where UNIDO reports the share of food in manufacturing, the mean of up to three recent observations fixes that share before we divide the rest among the other factories.\n\nUncertainty\nThe limits allow the full range of allocations consistent with the total and separately reported parts. An absent line could be included elsewhere. Its upper limit allows reclassification within the wider account.',
  formula: 'Share of GDP = known share + remainder × weight / sum of weights',
  inputs: 'undata_accounts|employment_by_sector|sector_value_added|wb_wdi_unido_food',
};
const maths = {
  method_id,
  formula_tex: String.raw`v_i=f_i+(S-\sum_j f_j)\frac{w_i}{\sum_j w_j}`,
  where:
    'v_i: industry share of GDP [sector_value_added]|f_i: separately reported share assigned first|S: published share of GDP for the combined line|w_i: industry weight from employment and relative output per worker, or the typical industry share when employment is missing',
};
if (process.argv.includes('--apply'))
  {await keep({ by: 'lead', mine, facts, checks, errors, methods: [method], formulas: [maths] });}
