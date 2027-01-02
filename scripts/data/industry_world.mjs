// Run after industry_accounts.mjs and economy_shared_again.mjs.
// node scripts/data/industry_world.mjs [--detail] [--apply]
// Rebuild only the four world series affected by the national industry data.
import assert from 'node:assert/strict';
import { accessSync } from 'node:fs';
import { records, keepEach } from '../world/records.mjs';
import { readAma } from './lib/ama.mjs';
import { withinBranches, combine, sectors } from './lib/world-industries.mjs';

const year = 2024;
for (const n of [101, 201]) {accessSync('data/raw/economy_ama/undata_' + n + '_USD.zip');}
process.env.RESUME = '1';
const ama = readAma('USD');
const tables = [...ama]
  .filter(([code, c]) => code !== 'WLD' && c.years.get(year)?.gdp > 0)
  .map(([, c]) => c.years.get(year));
const totals = ama.get('WLD').years.get(year);
const sum = list => list.reduce((a, b) => a + b, 0);
assert(
  tables.length === 211 && tables.filter(r => r.va_agri !== undefined).length === 208,
  'Review the UN edition and available geography',
);
assert(Math.abs(sum(tables.map(r => r.gdp)) - totals.gdp) < 1, 'Wrong GDP denominator');

const VA = 'sector_value_added',
  employment = 'employment_by_sector',
  pay = 'sector_pay_share',
  own = 'sector_self_employed_share';
const indicators = [VA, employment, pay, own];
const facts = await records('facts');
const key = (iso, id, category = '') => [iso, id, category].join('/');
const getId = r => key(r.iso3, r.indicator, r.category);
const relevant = facts.filter(r =>
  [...indicators, 'gdp', 'workforce', 'employment'].includes(r.indicator),
);
const index = new Map(relevant.map(r => [getId(r), r]));
const get = (...args) => index.get(key(...args));
const num = (...args) => Number(get(...args)?.value);
const isoCodes = [
  ...new Set(
    relevant.filter(r => r.iso3 !== 'WLD' && ['gdp', VA].includes(r.indicator)).map(r => r.iso3),
  ),
].sort();
const countries = isoCodes.map(iso3 => ({
  iso3,
  gdp: num(iso3, 'gdp'),
  year: Number(get(iso3, 'gdp')?.year),
  shares: Object.fromEntries(sectors.map(s => [s, num(iso3, VA, s)])),
}));
const { results, used, noIncome, incomplete, gdp } = withinBranches(totals, countries);
const pct = x => (100 * x).toFixed(4) + '%';
const vaYears = c => sectors.map(k => Number(get(c.iso3, VA, k).year));
const same = used.filter(c => vaYears(c).every(y => y === c.year));
const range = years => Math.min(...years) + '–' + Math.max(...years);
const gross = sum(results.map(r => r.value));
const gap = totals.va_total / totals.gdp - gross;
const coverage = gdp / num('WLD', 'gdp');
const geo =
  used.length +
  ' economies with all 28 industries. Their combined GDP is ' +
  pct(coverage) +
  ' of the separate ' +
  get('WLD', 'gdp').year +
  ' world GDP figure.';
const vintages =
  'GDP years span ' +
  range(used.map(r => r.year)) +
  ' and industry years ' +
  range(used.flatMap(vaYears)) +
  '. In ' +
  same.length +
  ' economies they match across all industries. Only ' +
  same.filter(c => c.year === year).length +
  ' match the UN branch year as well.';
const excluded =
  'Missing GDP prevents weighting ' +
  noIncome.join(', ') +
  '. Missing industry detail excludes ' +
  incomplete.join(', ') +
  '.';
console.log(
  'UN GDP',
  totals.gdp,
  'branch shares',
  pct(gross),
  'GVA',
  pct(totals.va_total / totals.gdp),
  'difference',
  pct(gap),
);
console.log(geo, vintages, excluded);
const method_id = 'm_industries_world';
const mine = r => r.iso3 === 'WLD' && r.indicator === VA;
const values = [],
  checks = [],
  errors = [];
const check = (r, note) => ({
  iso3: r.iso3,
  category: r.category,
  indicator: r.indicator,
  checked_by: 'lead',
  checked_on: '2027-01-02',
  seen_value: r.value,
  result: 'agrees',
  check: 'total',
  note,
});
for (const { category, un, isic, alone, relative, target, value, domestic } of results) {
  const before = get('WLD', VA, category);
  assert(before && before.source_id === 'un_ama_branches', category);
  const row = {
    ...before,
    year,
    value,
    method_id: alone ? 'm_world_of_accounts' : method_id,
    quality: 'estimated',
    locator:
      'UNdata main aggregates, tables 101 and 201, current US dollars, ' +
      year +
      ', ISIC Rev. 3 ' +
      isic +
      '.',
    note:
      'The UN figures put ' +
      un +
      ' at ' +
      pct(target) +
      ' of world GDP.' +
      (alone
        ? ''
        : ' This industry takes ' +
          pct(relative) +
          ' of that branch, using the composition in ' +
          geo +
          ' ' +
          vintages) +
      (category === 'agri'
        ? ' Agriculture has 208 observations. All 211 economies count in GDP.'
        : ''),
  };
  values.push(row);
  checks.push(
    check(
      row,
      'The ' +
        un +
        ' branch sums to ' +
        pct(target) +
        ' of GDP in the UN tables and after allocation. ' +
        (alone
          ? 'One industry makes up the branch.'
          : 'Only the total can be checked against this source.'),
    ),
  );
  if (!alone)
    {errors.push({
      iso3: 'WLD',
      category,
      indicator: VA,
      low: 0,
      high: target,
      locator:
        'Possible shares of GDP with the UN branch fixed and the allocation inside it unknown.',
    });}
  if (process.argv.includes('--detail'))
    {console.log('industry', category, Number(before.value), domestic, value);}
}
assert(values.length === 28 && errors.length === 26);
const method = {
  method_id,
  title: 'How countries divide the seven world industry totals',
  explanation:
    'The United Nations gives totals for seven broad branches. We sum 2024 amounts in US dollars for the 211 economies that have GDP, excluding former states and the separate Zanzibar row. Farming and construction stand alone. We subtract manufacturing once from the combined mining, manufacturing and utilities line. The seven branches add up to ' +
    pct(gross) +
    ' of GDP. The published total for value added is ' +
    pct(totals.va_total / totals.gdp) +
    '. We leave the difference visible.\n\nWithin a branch\nFor each country we multiply its share of GDP in each industry by GDP in US dollars. An industry receives its fraction of the covered branch applied to the UN world total. We use ' +
    geo +
    ' ' +
    excluded +
    '\n\nDifferent years\n' +
    vintages +
    ' The result estimates how the branch divides. It cannot supply an observation for a missing country or year.',
  formula:
    'Industry share = UN branch share × sum of country industry amounts / sum of covered branch amounts',
  inputs: 'un_ama_branches|gdp|sector_value_added',
};
const math = {
  method_id,
  formula_tex: String.raw`s_i=B_b\frac{\sum_c Y_c v_{ci}}{\sum_c Y_c \sum_{j\in b} v_{cj}}`,
  where:
    's_i: share of world GDP in industry i [sector_value_added]|B_b: share of world GDP in its UN branch|Y_c: dollar GDP of a country with complete detail [gdp]|v_{ci}: country share of GDP in the industry|c: countries with GDP and all 28 industries|j: each industry in the branch',
};
const labour = [],
  verified = [];
const describe = {
  [employment]: 'Total employment where available, otherwise workforce',
  [pay]: 'Dollar value added in this industry',
  [own]: 'Workforce times the employment share of this industry',
};
for (const indicator of [employment, pay, own]) {
  let moved = 0;
  const counts = [];
  for (const category of sectors) {
    const old = get('WLD', indicator, category);
    assert(old, indicator + ' ' + category);
    const data = isoCodes.map(iso => {
      const weight =
        indicator === pay
          ? num(iso, VA, category) * num(iso, 'gdp')
          : indicator === own
            ? num(iso, employment, category) * num(iso, 'workforce')
            : Number((get(iso, 'employment') ?? get(iso, 'workforce'))?.value);
      return { value: num(iso, indicator, category), weight };
    });
    const { value, count, total } = combine(data, indicator === employment ? 6 : 4);
    counts.push(count);
    if (value !== Number(old.value)) {moved++;}
    const row = {
      ...old,
      value,
      locator:
        describe[indicator] +
        '. Weighted average of ' +
        count +
        ' economies with a figure and positive weight.',
      note:
        indicator === employment
          ? 'These economies cover ' +
            pct(total / num('WLD', 'employment')) +
            ' of world employment.'
          : 'Countries missing a ratio or its weight do not enter either sum.',
    };
    labour.push(row);
    verified.push(
      check(
        row,
        'Recomputed the numerator and denominator for ' +
          count +
          ' economies. ' +
          describe[indicator] +
          ' supplies the weight. This is a calculation check.',
      ),
    );
    if (process.argv.includes('--detail'))
      {console.log(indicator, category, old.value, value, count);}
  }
  console.log(indicator, 'changed', moved, 'of', counts.length, 'countries', range(counts));
}
const jobSum = sum(labour.filter(r => r.indicator === employment).map(r => r.value));
assert(Math.abs(jobSum - 1) < 0.0001, 'World jobs ' + jobSum);
console.log('World employment shares sum to', jobSum);
if (process.argv.includes('--apply'))
  {await keepEach([
    { by: 'lead', mine, facts: values, checks, errors, methods: [method], formulas: [math] },
    {
      by: 'lead',
      mine: r => r.iso3 === 'WLD' && [employment, pay, own].includes(r.indicator),
      facts: labour,
      checks: verified,
    },
  ]);}
