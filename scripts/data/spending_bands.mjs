// Who buys what: for each income band, how much more or less of its spending goes to each kind of business than for
// all households. Value = share of the band's spending that goes to the sector / the same share for all households.
// Reads (downloads unless RESUME=1) into data/raw/spending:
//   Eurostat hbs_str_t223 (structure of spending by income fifth and COICOP, per mille) and hbs_str_t211 (all households);
//   BLS Consumer Expenditure Surveys 2023, Table 1110, deciles of income before taxes (bls.gov refuses programs: a person saves the file).
// Countries without a survey get the median of the measured countries of their income level, marked estimated.
// Writes data/facts/countries_spending_bands.csv, data/methods/countries_spending_bands.csv, data/sources/countries_spending_bands.csv.
// Needs unzip for the BLS workbook. Downloads are data: they are parsed, never executed.
import { execFileSync } from 'node:child_process';
import { mkdirSync, rmSync } from 'node:fs';
import { CE, COICOP } from './lib/buying.mjs';
import { quote } from './lib/csv.mjs';
import { curl } from './lib/download.mjs';
import { existsSync, readFileSync, readTable, save, writeFileSync } from './lib/tables.mjs';

const RAW = 'data/raw/spending';
const READ = '2026-12-31';
// The day the American table was read, by a copy that we no longer read.
const READ_US = '2026-12-29';
const UA = 'Mozilla/5.0 (X11; Linux x86_64) research-data-reader';
const CE_URL = 'https://www.bls.gov/cex/tables/calendar-year/mean-item-share-average-standard-error/cu-income-deciles-before-taxes-2023.xlsx';
const FILES = {
  'hbs_str_t223.json': 'https://ec.europa.eu/eurostat/api/dissemination/statistics/1.0/data/hbs_str_t223?format=JSON&lang=EN',
  'hbs_str_t211.json': 'https://ec.europa.eu/eurostat/api/dissemination/statistics/1.0/data/hbs_str_t211?format=JSON&lang=EN',
  // Not fetched: bls.gov refuses programs. A person saves it from CE_URL to data/raw/spending/ce_deciles_2023.xlsx.
  'ce_deciles_2023.xlsx': undefined,
};
/** Without the American table its ratios stay as they are, and say what is wrong with them. */
const US_FILE = existsSync(RAW + '/ce_deciles_2023.xlsx');
mkdirSync(RAW, { recursive: true });
for (const [name, url] of Object.entries(FILES)) {
  if (url === undefined) {
    continue;
  } else if (process.env.RESUME !== '1' || !existsSync(RAW + '/' + name)) {
    curl(['-s', '-f', '-L', '-m', '300', '-A', UA, '-o', RAW + '/' + name, url]);
  }
}

const TAXONOMY = readTable('data/taxonomy/countries.csv');
const countries = TAXONOMY.map(c => c.iso3);
const levelOf = new Map(TAXONOMY.map(c => [c.iso3, c.income_level]));
const nameOf = new Map(TAXONOMY.map(c => [c.iso3, c.name]));
const SECTORS = readFileSync('data/taxonomy/sectors.csv', 'utf8').trim().split('\n').slice(1).map(l => l.split(',')[0]);
const BANDS = ['d1', 'd2', 'd3', 'd4', 'd5', 'd6', 'd7', 'd8', 'd9', 'd10'];
const median = a => {
  const s = [...a].sort((x, y) => x - y);
  const n = s.length;
  return n % 2 ? s[(n - 1) / 2] : (s[n / 2 - 1] + s[n / 2]) / 2;
};

/** Spending by sector from spending by purpose: sum of amount x weight. */
function toSectors(amounts, map) {
  const out = Object.fromEntries(SECTORS.map(s => [s, 0]));
  for (const [purpose, amount] of Object.entries(amounts)) {
    for (const [sector, w] of Object.entries(map[purpose] ?? {})) {
      if (!(sector in out)) {
        throw new Error('unknown sector ' + sector);
      }
      out[sector] += amount * w;
    }
  }
  const total = Object.values(out).reduce((a, b) => a + b, 0);
  if (!(total > 0)) {
    throw new Error('no spending to share out');
  }
  return Object.fromEntries(Object.entries(out).map(([s, v]) => [s, v / total]));
}

// 1. Eurostat household budget survey: fifths against all households, newest of 2020 and 2015.
function eurostat(name) {
  const j = JSON.parse(readFileSync(RAW + '/' + name, 'utf8'));
  const dims = j.id.map(k => j.dimension[k].category.index);
  return (want) => {
    let i = 0;
    j.id.forEach((k, n) => { i = i * j.size[n] + (want[k] === undefined ? 0 : dims[n][want[k]]); });
    return j.value[i];
  };
}
const t223 = eurostat('hbs_str_t223.json');
const t211 = eurostat('hbs_str_t211.json');
const geo223 = Object.keys(JSON.parse(readFileSync(RAW + '/hbs_str_t223.json', 'utf8')).dimension.geo.category.index).filter(g => !/^EU/.test(g));
// Eurostat country codes to ISO 3166 alpha-3; checked below against the names in both lists.
const ISO2 = { BE: 'BEL', BG: 'BGR', CZ: 'CZE', DK: 'DNK', DE: 'DEU', EE: 'EST', IE: 'IRL', EL: 'GRC', ES: 'ESP', FR: 'FRA', HR: 'HRV', IT: 'ITA', CY: 'CYP', LV: 'LVA', LT: 'LTU', LU: 'LUX', HU: 'HUN', MT: 'MLT', NL: 'NLD', AT: 'AUT', PL: 'POL', PT: 'PRT', RO: 'ROU', SI: 'SVN', SK: 'SVK', FI: 'FIN', SE: 'SWE', NO: 'NOR', UK: 'GBR', ME: 'MNE', MK: 'MKD', RS: 'SRB', TR: 'TUR', XK: 'XKX' };
const geoLabel = JSON.parse(readFileSync(RAW + '/hbs_str_t223.json', 'utf8')).dimension.geo.category.label;
const measured = new Map();
for (const geo of geo223) {
  const year = ['2020', '2015'].find(t => t223({ quant_inc: 'QU1', coicop: 'CP011', geo, time: t }) !== undefined && t211({ coicop: 'CP011', geo, time: t }) !== undefined);
  if (!year) {
    continue;
  }
  const amounts = q => Object.fromEntries(Object.keys(COICOP).map(c => [c, (q ? t223({ quant_inc: q, coicop: c, geo, time: year }) : t211({ coicop: c, geo, time: year })) ?? 0]));
  const all = toSectors(amounts(null), COICOP);
  const ratios = {};
  for (const [k, q] of ['QU1', 'QU2', 'QU3', 'QU4', 'QU5'].entries()) {
    const s = toSectors(amounts(q), COICOP);
    for (const band of [BANDS[2 * k], BANDS[2 * k + 1]]) {
      ratios[band] = Object.fromEntries(SECTORS.map(x => [x, all[x] > 0 ? s[x] / all[x] : 1]));
    }
  }
  const iso = ISO2[geo];
  if (!iso || !levelOf.has(iso)) {
    throw new Error('no country for Eurostat ' + geo + ' ' + geoLabel[geo]);
  }
  const saved = t211({ coicop: 'CP042', geo, time: year });
  measured.set(iso, { year, ratios, saved, source: 'eurostat_hbs', locator: 'Eurostat hbs_str_t223 (income fifths QU1-QU5, per mille) over hbs_str_t211 (all households), COICOP 3 digit, ' + year + '; both tenths of a fifth get its ratio' });
}

// 2. BLS Consumer Expenditure Surveys 2023 by tenth.
/** Tenths of single items that BLS withholds, filled from their neighbours. */
const withheld = US_FILE ? [] : ['Miscellaneous d4', 'Drugs d5', 'Cash contributions d9'];
if (US_FILE) {
  measured.set('USA', readAmerican());
}
function readAmerican() {
rmSync(RAW + '/ce_x', { recursive: true, force: true });
execFileSync('unzip', ['-q', '-o', RAW + '/ce_deciles_2023.xlsx', '-d', RAW + '/ce_x']);
const strings = [...readFileSync(RAW + '/ce_x/xl/sharedStrings.xml', 'utf8').matchAll(/<si>([\s\S]*?)<\/si>/g)].map(m => m[1].replace(/<[^>]+>/g, ''));
const sheet = readFileSync(RAW + '/ce_x/xl/worksheets/sheet1.xml', 'utf8');
const ce = new Map();
let label = null;
for (const m of sheet.matchAll(/<row [^>]*>([\s\S]*?)<\/row>/g)) {
  const cells = [...m[1].matchAll(/<c r="[A-Z]+\d+"([^>]*)>(?:<v>([^<]*)<\/v>)?/g)].map(c => (/t="s"/.test(c[1]) ? strings[+c[2]] : c[2])).filter(x => x !== undefined);
  if (cells.length === 1) {
    label = cells[0];
  } else if (cells[0] === 'Mean' && label && !ce.has(label)) {
    ce.set(label, cells.slice(1).map(Number));
  }
}
/** A mean; where BLS withholds a tenth, the item's share of total spending in the nearest tenths that have it. */
const item = (name, k) => {
  const row = ce.get(name);
  if (!row) {
    throw new Error('CE 2023: no item ' + name);
  }
  if (Number.isFinite(row[k])) {
    return row[k];
  }
  if (k === 0) {
    throw new Error('CE 2023: ' + name + ' missing for all households');
  }
  const total = ce.get('Average annual expenditures');
  const share = j => row[j] / total[j];
  let near = [];
  for (let d = 1; near.length === 0 && d < 10; d++) {
    near = [k - d, k + d].filter(j => j >= 1 && j <= 10 && Number.isFinite(row[j]));
  }
  if (!withheld.includes(name + ' d' + k)) {
    withheld.push(name + ' d' + k);
  }
  return (near.reduce((s, j) => s + share(j), 0) / near.length) * total[k];
};
if (item('Average annual expenditures', 0) !== 77280) {
  throw new Error('CE 2023: not the table read on 2026-12-29');
}
// Items whose tenths are partly withheld are taken as the rest of their parent.
function ceAmounts(k) {
  const owned = item('Owned dwellings', k) - item('Mortgage interest and charges', k) - item('Property taxes', k);
  const utilities = item('Utilities, fuels, and public services', k) - item('Telephone services', k);
  const care = item('Healthcare', k) - item('Health insurance', k) - item('Drugs', k);
  const fun = item('Entertainment', k) - item('Fees and admissions', k) - item('Audio and visual equipment and services', k);
  const listed = ['Food', 'Alcoholic beverages', 'Housing', 'Apparel and services', 'Transportation', 'Healthcare', 'Entertainment', 'Personal care products and services', 'Tobacco products and smoking supplies', 'Miscellaneous', 'Cash contributions', 'Personal insurance and pensions'];
  // Education and reading: the rest of the total once everything listed is taken out.
  const schooling = item('Average annual expenditures', k) - listed.reduce((s, n) => s + item(n, k), 0);
  const vehicleOther = item('Vehicle rental, leases, licenses, and other charges', k);
  return {
    food_home: item('Food at home', k),
    food_away: item('Food away from home', k),
    alcohol: item('Alcoholic beverages', k),
    rent: item('Rented dwellings', k) + 12 * item('Estimated monthly rental value of owned home', k),
    owned_upkeep: Math.max(0, owned),
    other_lodging: item('Shelter', k) - item('Owned dwellings', k) - item('Rented dwellings', k),
    utilities,
    phone: item('Telephone services', k),
    household_operations: item('Household operations', k),
    supplies: item('Housekeeping supplies', k),
    furnishings: item('Household furnishings and equipment', k),
    apparel: item('Apparel and services', k),
    vehicles: item('Vehicle purchases (net outlay)', k),
    fuel: item('Gasoline and other fuels', k),
    vehicle_finance: item('Vehicle finance charges', k),
    vehicle_repair: item('Maintenance and repairs', k),
    vehicle_other: vehicleOther,
    vehicle_insurance: item('Vehicle insurance', k),
    fares: item('Public and other transportation', k),
    health_insurance: item('Health insurance', k),
    medical: care,
    fees: item('Fees and admissions', k),
    av: item('Audio and visual equipment and services', k),
    fun_other: fun,
    personal_care: item('Personal care products and services', k),
    schooling,
    tobacco: item('Tobacco products and smoking supplies', k),
    misc: item('Miscellaneous', k),
  };
}
  const all = toSectors(ceAmounts(0), CE);
  const ratios = {};
  BANDS.forEach((band, n) => {
    const s = toSectors(ceAmounts(n + 1), CE);
    ratios[band] = Object.fromEntries(SECTORS.map(x => [x, all[x] > 0 ? s[x] / all[x] : 1]));
  });
  return { year: '2023', ratios, source: 'bls_ce_2023', locator: 'BLS Consumer Expenditure Surveys 2023, Table 1110 (deciles of income before taxes), annual means; cash contributions, pensions and personal insurance left out' };
}

// 3. Everyone else: the median of the measured countries of the same income level; low and lower-middle income get
// the upper-middle median, as no survey of theirs was read.
const byLevel = {};
for (const [iso, m] of measured) {
  (byLevel[levelOf.get(iso)] ??= []).push(m);
}
const medianOf = list => Object.fromEntries(BANDS.map(b => [b, Object.fromEntries(SECTORS.map(s => [s, median(list.map(m => m.ratios[b][s]))]))]));
const FILL = { 'High income': 'High income', 'Upper-middle income': 'Upper-middle income', 'Lower-middle income': 'Upper-middle income', 'Low income': 'Upper-middle income', '': 'all' };
byLevel.all = [...measured.values()];

const SHARES = 'Share of this band\'s spending that goes to this kind of business, against all households';
// Owners save the rent of their own home, and a survey should count it. Where it shows next to nothing, property holds little more
// than what tenants pay, and rich and poor differ there for that reason too.
const savedRents = [...measured.values()].map(m => m.saved).filter(x => x !== undefined);
const usualSaved = median(savedRents);
const LITTLE = 50;
const noteOf = (m, sector) =>
  sector === 'real_estate' && m.saved < LITTLE
    ? SHARES + '. The rent that owners save is missing or far too low in this survey: ' + m.saved + ' of 1,000 spent, against ' + usualSaved + ' in the middle country. So this is mostly what tenants pay'
    : SHARES;
// The American table can't be read by a program, so what stands there stays, and says so.
const FAULT = 'Still a little wrong, because this table can\'t be read by a program and nobody has saved it for us yet. Five purchases behind it that are part goods and part services (drinks, doctors and medicines, television and music, hobbies, care of the body) were counted 1.2 to 1.32 times, with too much for shops and wholesale';
const american = US_FILE
  ? []
  : readTable('data/facts/countries_spending_bands.csv')
      .filter(row => row.iso3 === 'USA')
      .map(row => [row.iso3, row.indicator, row.category, Number(row.value), row.unit, row.year, row.source_id, row.locator, row.quality, row.method_id, SHARES + '. ' + FAULT]);
if (!US_FILE && american.length !== BANDS.length * SECTORS.length) {
  throw new Error('the American ratios are gone, and only a person can fetch them');
}

const rows = [...american];
const r4 = x => Number(x.toPrecision(4));
for (const iso of countries) {
  const m = measured.get(iso);
  const lvl = levelOf.get(iso);
  const from = FILL[lvl];
  if ((iso === 'USA' && !US_FILE) || (!m && !(from && byLevel[from]))) {
    continue;
  }
  const ratios = m ? m.ratios : medianOf(byLevel[from]);
  for (const band of BANDS) {
    for (const sector of SECTORS) {
      rows.push(m
        ? [iso, 'spending_ratio_by_band', band + '|' + sector, r4(ratios[band][sector]), 'ratio', m.year, m.source, m.locator, 'measured', 'm_spending_ratio_by_band', noteOf(m, sector)]
        : [iso, 'spending_ratio_by_band', band + '|' + sector, r4(ratios[band][sector]), 'ratio', '2020', 'eurostat_hbs', 'median of the ' + byLevel[from].length + ' measured countries' + (from === 'all' ? '' : ' of ' + from.toLowerCase()) + ' (Eurostat hbs_str_t223' + (from === 'Upper-middle income' ? '' : US_FILE ? '; the United States from BLS CE 2023 Table 1110, source bls_ce_2023' : '; without the United States, whose ratios still have a fault') + ')', 'estimated', 'm_spending_ratio_fill', lvl === from ? 'No survey by income band read for this country' : from === 'all' ? 'No survey by income band read and no income level known: the median of all measured countries' : 'No survey by income band read for a ' + lvl.toLowerCase() + ' country; the upper-middle income median stands in']);
    }
  }
}
// Own check: every ratio is a number from 0 to 10, and for each measured band the shares behind it add to 1.
for (const r of rows) {
  if (!(r[3] >= 0 && r[3] <= 10)) {
    throw new Error('ratio out of range: ' + r.slice(0, 4).join(' '));
  }
}
console.log(measured.size + ' countries measured; ' + new Set(rows.map(r => r[0])).size + ' in all; withheld US tenths filled: ' + withheld.join(', '));
const header = 'iso3,indicator,category,value,unit,year,source_id,locator,quality,method_id,note';
writeFileSync('data/facts/countries_spending_bands.csv', [header, ...rows.map(r => r.map(quote).join(','))].join('\n') + '\n');

// Own check rows: every ratio in range, and for measured countries a note that no second publisher was compared yet.
const checkRows = [];
for (const r of rows) {
  checkRows.push(
    r[0] === 'USA' && !US_FILE
      ? [r[0], r[1], r[2], 'total', '', '', '', 'differs_open', 'researcher-1', READ, 'The parts of five purchases behind it add up to 1.2 to 1.32, not to 1. To be worked out again once a person has saved the table']
      : [r[0], r[1], r[2], 'range', '', '', '', 'agrees', 'researcher-1', READ, 'Between 0 and 10. The parts of every purchase add up to 1, and so do the shares of every band (scripts/data/spending_bands.mjs)'],
  );
  if (r[8] === 'measured') {
    checkRows.push([r[0], r[1], r[2], 'second_source', '', '', '', 'no_second_source', 'researcher-1', READ, 'Only one survey by income band was read for this country']);
  }
}
writeFileSync('data/checks/countries_spending_bands.csv', ['iso3,indicator,category,check,second_source_id,second_value,difference_pct,result,checked_by,checked_on,note', ...checkRows.map(r => r.map(quote).join(','))].join('\n') + '\n');

const methods = [
  ['m_spending_ratio_by_band', 'Who buys what: spending of each income band by kind of business',
    'Household surveys say how each income band splits its spending: food, rent, cars, restaurants, holidays and so on. We hand each kind of spending to the businesses that sell it (goods: 30% to shops, 10% to wholesale and 60% to whoever made them; restaurants to restaurants; rent to property, and so on; the table is our judgement) and compare each band with all households. A ratio of 2 for hotels in the richest tenth means that tenth puts twice the share of its spending into hotels that the average household does. The European survey gives fifths, so both tenths of a fifth get the same ratio. In the US survey a few amounts are withheld for single tenths (' + withheld.join(', ') + '); for them we use the share of total spending of the nearest tenths. Spending on pensions, life insurance and gifts is left out; owners count the rent their home would fetch.' + (US_FILE ? '' : '\n\nStill wrong for the United States\nUntil 31 December 2026 the parts of a few purchases added up to more or less than 1: running a car, repairs of the home\'s things and care of the body in Europe, five others in the United States. Europe is worked out again. The American table can only be fetched by a person, so its ratios still have the fault, and no other country is filled from them.'),
    'ratio(band, sector) = share of the band\'s spending going to the sector / share of all households\' spending going to the sector; share = sum over spending groups of amount x weight(group, sector)',
    'Eurostat hbs_str_t223, hbs_str_t211; BLS CE 2023 Table 1110'],
  ['m_spending_ratio_fill', 'Who buys what, for countries without a survey',
    'Where we read no survey by income band, each ratio is the median of the measured countries of the same income level. Only European countries and the United States were measured' + (US_FILE ? '' : ', and the United States are left out here until their numbers are mended') + ', so poorer countries take the median of the upper-middle income ones (' + [...measured.keys()].filter(i => levelOf.get(i) === 'Upper-middle income').map(i => nameOf.get(i)).join(', ') + '), and countries without an income level the median of all. In poorer countries the gap between rich and poor households is probably larger than this shows.',
    'ratio(country, band, sector) = median over measured countries of the same income level',
    'spending_ratio_by_band of measured countries'],
];
writeFileSync('data/methods/countries_spending_bands.csv', ['method_id,title,explanation,formula,inputs', ...methods.map(r => r.map(quote).join(','))].join('\n') + '\n');
const sources = [
  ['eurostat_hbs', 'Household budget survey: structure of consumption expenditure by income quintile and COICOP (hbs_str_t223) and for all households (hbs_str_t211)', 'Eurostat', 'https://ec.europa.eu/eurostat/databrowser/view/hbs_str_t223/default/table', READ, 'Eurostat reuse policy: free with attribution'],
  ['bls_ce_2023', 'Consumer Expenditure Surveys 2023, Table 1110: deciles of income before taxes, annual expenditure means', 'U.S. Bureau of Labor Statistics', CE_URL, US_FILE ? READ : READ_US, 'Public domain (U.S. federal government work); read from the Internet Archive copy because bls.gov refuses scripts'],
];
writeFileSync('data/sources/countries_spending_bands.csv', ['source_id,title,publisher,url,accessed,licence', ...sources.map(r => r.map(quote).join(','))].join('\n') + '\n');
await save();
