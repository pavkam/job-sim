// A second look at the taxes that a source gives only together (undivided_taxes.mjs). The sources are fetched anew, and every number is worked out
// again from the words of the method. The IMF's own sums can't be read again, so there only the parts within a sum are looked at. Writes checks, no facts.
// The rule was fixed before anything was compared: a number agrees within half a percent of itself, or a millionth of GDP.
// Run: node scripts/data/check_undivided_taxes.mjs (RESUME=1 reuses the downloads in data/raw/taxes_look, DRY=1 writes nothing)
import { existsSync, mkdirSync, readFileSync } from 'node:fs';
import { keep, records } from '../world/records.mjs';
import { readTable } from './lib/csv.mjs';
import { curl } from './lib/download.mjs';

const WHO = 'researcher-1';
const READ = '2026-12-31';
const RAW = 'data/raw/taxes_look/';
mkdirSync(RAW, { recursive: true });
const read = (name, url) => {
  if (process.env.RESUME !== '1' || !existsSync(RAW + name)) {
    curl(['-g', '-sS', '-L', '--fail', '-m', '280', '-o', RAW + name, url]);
  }
  return RAW + name;
};
const OECD = 'https://sdmx.oecd.org/public/rest/data/OECD.CTP.TPS,DSD_REV_COMP_GLOBAL@DF_RSGLOBAL,/';
const BANK = { together: 'GC.TAX.YPKG.RV.ZS', goods: 'GC.TAX.GSRV.RV.ZS', border: 'GC.TAX.INTT.RV.ZS', rest: 'GC.TAX.OTHR.RV.ZS' };
const EUROSTAT = 'https://ec.europa.eu/eurostat/api/dissemination/statistics/1.0/data/gov_10a_taxag?geo=CY&unit=MIO_NAC&unit=PC_GDP&sector=S13&time=2024&format=JSON';
const KINDS = ['income', 'profit', 'consumption', 'property', 'trade', 'social', 'other'];
/** Countries whose own kinds are divided by a rule. None of them may stand for others. */
const DIVIDED = ['BWA', 'PAK', 'NRU', 'AFG', 'AND', 'COM', 'HTI', 'LBY', 'MMR', 'VEN', 'FSM', 'SMR', 'ARE', 'KWT', 'ECU', 'CYP'];

const facts = await records('facts');
const rows = new Map(facts.map(one => [`${one.iso3}/${one.indicator}/${one.category}`, one]));
const tax = (iso3, kind) => Number(rows.get(`${iso3}/tax_by_type/${kind}`)?.value);
const quality = (iso3, kind) => rows.get(`${iso3}/tax_by_type/${kind}`)?.quality;
const all = iso3 => Number(rows.get(`${iso3}/tax_revenue/`).value);
const add = list => list.reduce((sum, one) => sum + one, 0);

// Who is similar, in the words of the method: the same region and income level, then the same income level, then the levels beside it, then all; at least three.
const LEVELS = ['Low income', 'Lower-middle income', 'Upper-middle income', 'High income'];
const places = readTable('data/taxonomy/countries.csv');
const publishes = places.filter(({ iso3 }) => !DIVIDED.includes(iso3) && KINDS.every(kind => rows.has(`${iso3}/tax_by_type/${kind}`) && (kind === 'social' || quality(iso3, kind) !== 'estimated')) && tax(iso3, 'income') + tax(iso3, 'profit') > 0);
function middle(iso3, shareOf) {
  const own = places.find(one => one.iso3 === iso3);
  const level = one => LEVELS.indexOf(one.income_level);
  const steps = [
    one => one.region === own.region && one.income_level === own.income_level,
    one => one.income_level === own.income_level,
    one => Math.abs(level(one) - level(own)) <= 1,
    () => true,
  ];
  for (const isSimilar of steps) {
    const shares = publishes.filter(isSimilar).map(one => shareOf(kind => tax(one.iso3, kind))).filter(Number.isFinite).sort((a, b) => a - b);
    if (shares.length >= 3) {
      return { share: (shares[Math.floor((shares.length - 1) / 2)] + shares[Math.ceil((shares.length - 1) / 2)]) / 2, count: shares.length };
    }
  }
}
const byPeople = iso3 => middle(iso3, of => of('income') / (of('income') + of('profit'))).share;

const table = readTable(read('oecd.csv', `${OECD}BWA+PAK+NRU+ECU+VEN+CUB......?startPeriod=2013&dimensionAtObservation=AllDimensions&format=csvfile`)).filter(one => one.CTRY_SPECIFIC_REVENUE === '_T' && one.UNIT_MEASURE === 'XDC' && one.OBS_VALUE !== '');
const oecd = (iso3, sector, year) => {
  const mine = table.filter(one => one.REF_AREA === iso3 && one.SECTOR === sector && one.TIME_PERIOD === year);
  return heading => Number(mine.find(one => one.STANDARD_REVENUE === heading)?.OBS_VALUE ?? 0);
};
const bank = Object.fromEntries(Object.entries(BANK).map(([name, code]) => [name, JSON.parse(readFileSync(read(`${code}.json`, `https://api.worldbank.org/v2/country/AFG;AND;COM;HTI;LBY;MMR;FSM;SMR;ARE;KWT/indicator/${code}?format=json&per_page=5000&date=2005:2026`), 'utf8'))[1].filter(one => one.value !== null)]));
const newest = iso3 => bank.together.filter(one => one.countryiso3code === iso3 && Number(one.date) >= 2015).map(one => one.date).sort().at(-1);
const atBank = (name, iso3, year) => bank[name].find(one => one.countryiso3code === iso3 && one.date === year)?.value ?? 0;

/** What the kinds should be, as shares of any size: only their proportions count. How: where from. */
const expected = {};
for (const iso3 of ['BWA', 'PAK', 'NRU', 'ECU']) {
  const [, sector, year] = /sector (S\d+), (\d{4}),/.exec(rows.get(`${iso3}/tax_by_type/consumption`).locator);
  const of = oecd(iso3, sector, year);
  const border = of('T_5123') + of('T_5124');
  const undivided = of('T_1300');
  const people = iso3 === 'ECU' ? 0 : byPeople(iso3);
  expected[iso3] = {
    check: 'source_reread', from: `the OECD, ${year}`, source: 'oecd_rs_global',
    kinds: { income: of('T_1100') + undivided * people, profit: of('T_1200') + (iso3 === 'ECU' ? 0 : undivided * (1 - people)), consumption: of('T_5000') - border, property: of('T_4000'), trade: border, social: of('T_2000'), other: of('T_3000') + of('T_6000') + (iso3 === 'ECU' ? undivided : 0) },
  };
}
for (const iso3 of ['AFG', 'AND', 'COM', 'HTI', 'LBY', 'MMR', 'VEN']) {
  const year = newest(iso3);
  let part;
  let people = byPeople(iso3);
  if (iso3 === 'VEN') {
    const of = oecd('VEN', 'S13', '2015');
    const incomes = of('T_1100') + of('T_1200') + of('T_1300');
    part = incomes / (incomes + of('T_3000') + of('T_6000'));
    people = (of('T_1100') + of('T_1300') * people) / incomes;
  } else {
    part = year === undefined ? middle(iso3, of => (of('income') + of('profit')) / (of('income') + of('profit') + of('other'))).share : atBank('together', iso3, year) / (atBank('together', iso3, year) + atBank('rest', iso3, year));
  }
  const sum = tax(iso3, 'income') + tax(iso3, 'profit') + tax(iso3, 'other');
  const kinds = { income: sum * part * people, profit: sum * part * (1 - people), other: sum * (1 - part) };
  expected[iso3] = { check: 'recalculated', from: iso3 === 'VEN' ? 'the OECD, 2015' : year === undefined ? 'similar countries' : `the World Bank, ${year}`, source: '', kinds: { ...Object.fromEntries(KINDS.map(kind => [kind, tax(iso3, kind)])), ...kinds }, only: Object.keys(kinds) };
}
for (const iso3 of ['FSM', 'SMR', 'ARE', 'KWT']) {
  const year = newest(iso3);
  const without = KINDS.filter(kind => kind !== 'social');
  const people = byPeople(iso3);
  const shares = year === undefined
    ? Object.fromEntries(without.map(kind => [kind, middle(iso3, of => of(kind) / add(without.map(of))).share]))
    : { income: atBank('together', iso3, year) * people, profit: atBank('together', iso3, year) * (1 - people), consumption: atBank('goods', iso3, year), property: 0, trade: atBank('border', iso3, year), other: atBank('rest', iso3, year) };
  const rest = all(iso3) - tax(iso3, 'social');
  const whole = add(Object.values(shares));
  expected[iso3] = { check: 'recalculated', from: year === undefined ? 'similar countries' : `the World Bank, ${year}`, source: '', kinds: { ...Object.fromEntries(without.map(kind => [kind, (shares[kind] / whole) * rest])), social: tax(iso3, 'social') }, only: without };
}
{
  const cube = JSON.parse(readFileSync(read('cyprus.json', EUROSTAT), 'utf8'));
  const { na_item: item, unit } = cube.dimension;
  const items = cube.size[cube.id.indexOf('na_item')];
  const of = code => cube.value[unit.category.index.MIO_NAC * items + item.category.index[code]] ?? 0;
  const whole = of('D2_D5_D91_D61_M_D612_M_D614_M_D995');
  // Taxes on goods (D21) hold customs (D212) and stamp duties on capital (D214C); the taxes of firms on land, wealth and inheritance count as property.
  const kinds = { income: of('D51A_C1'), profit: of('D51B_C2'), social: of('D611C') + of('D613C'), property: of('D29A') + of('D214C') + of('D59A') + of('D91'), trade: of('D212'), consumption: of('D21') - of('D212') - of('D214C') + of('D29E') + of('D29F') + of('D59D') };
  expected.CYP = { check: 'source_reread', from: 'Eurostat, 2024', source: 'eurostat_gov_10a_taxag', kinds: { ...kinds, other: whole - add(Object.values(kinds)) } };
  console.log('Cyprus, taxes in % of GDP at Eurostat:', cube.value[unit.category.index.PC_GDP * items + item.category.index.D2_D5_D91_D61_M_D612_M_D614_M_D995], '|', rows.get('CYP/tax_revenue/').locator);
}

const checks = [];
const base = { second_source_id: '', second_value: '', difference_pct: '', checked_by: WHO, checked_on: READ };
const isSame = (one, two) => Math.abs(one - two) <= Math.max(0.005 * Math.abs(two), 1e-6);
for (const [iso3, { check, from, kinds, only = KINDS }] of Object.entries(expected)) {
  const whole = add(Object.values(kinds));
  for (const category of only) {
    const value = (kinds[category] / whole) * all(iso3);
    const agrees = isSame(value, tax(iso3, category));
    if (!agrees) {
      console.log('DIFFERS', iso3, category, 'record', tax(iso3, category), 'mine', value);
    }
    checks.push({ ...base, iso3, indicator: 'tax_by_type', category, check: only === KINDS ? check : 'recalculated', result: agrees ? 'agrees' : 'differs_open', note: `Worked out again from ${from}: ${agrees ? 'the same' : `${(100 * value).toFixed(3)}% of GDP`}` });
  }
}
// The world: every country counts by its GDP.
for (const [indicator, categories] of [['tax_revenue', ['']], ['tax_by_type', KINDS]]) {
  for (const category of categories) {
    const known = facts.filter(one => one.indicator === indicator && one.category === category && one.iso3 !== 'WLD' && Number(rows.get(`${one.iso3}/gdp/`)?.value) > 0);
    const gdp = one => Number(rows.get(`${one.iso3}/gdp/`).value);
    const value = add(known.map(one => Number(one.value) * gdp(one))) / add(known.map(gdp));
    const agrees = isSame(value, Number(rows.get(`WLD/${indicator}/${category}`).value));
    if (!agrees) {
      console.log('DIFFERS WLD', indicator, category, rows.get(`WLD/${indicator}/${category}`).value, value);
    }
    checks.push({ ...base, iso3: 'WLD', indicator, category, check: 'recalculated', result: agrees ? 'agrees' : 'differs_open', note: `The mean of ${known.length} places by their GDP: ${agrees ? 'the same' : value.toPrecision(5)}` });
  }
}
console.log(checks.length, 'looked at,', checks.filter(({ result }) => result === 'agrees').length, 'agree');
for (const iso3 of DIVIDED.filter(one => one !== 'ECU' && one !== 'CYP')) {
  const { share, count } = middle(iso3, of => of('income') / (of('income') + of('profit')));
  console.log(iso3, 'people pay', (100 * share).toFixed(1) + '% of income taxes, from', count, 'countries');
}
if (process.env.DRY !== '1') {
  await keep({ by: WHO, mine: () => false, checks });
}
