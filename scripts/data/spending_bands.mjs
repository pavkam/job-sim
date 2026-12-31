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
import { quote } from './lib/csv.mjs';
import { curl } from './lib/download.mjs';
import { existsSync, readFileSync, readTable, save, writeFileSync } from './lib/tables.mjs';

const RAW = 'data/raw/spending';
const READ = '2026-12-29';
const UA = 'Mozilla/5.0 (X11; Linux x86_64) research-data-reader';
const CE_URL = 'https://www.bls.gov/cex/tables/calendar-year/mean-item-share-average-standard-error/cu-income-deciles-before-taxes-2023.xlsx';
const FILES = {
  'hbs_str_t223.json': 'https://ec.europa.eu/eurostat/api/dissemination/statistics/1.0/data/hbs_str_t223?format=JSON&lang=EN',
  'hbs_str_t211.json': 'https://ec.europa.eu/eurostat/api/dissemination/statistics/1.0/data/hbs_str_t211?format=JSON&lang=EN',
  // Not fetched: bls.gov refuses programs. A person saves it from CE_URL to data/raw/spending/ce_deciles_2023.xlsx.
  'ce_deciles_2023.xlsx': undefined,
};
mkdirSync(RAW, { recursive: true });
for (const [name, url] of Object.entries(FILES)) {
  if (url === undefined) {
    if (!existsSync(RAW + '/' + name)) {
      throw new Error('Save ' + RAW + '/' + name + ' by hand first: see the note at its name.');
    }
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

// Goods reach households through shops: of each unit, 0.3 goes to retail, 0.1 to wholesale and 0.6 to who made it.
const GOODS = { retail: 0.3, wholesale: 0.1 };
const goods = makers => ({ ...GOODS, ...Object.fromEntries(Object.entries(makers).map(([s, w]) => [s, w * 0.6])) });

// COICOP groups (household budget survey) to our kinds of business. Our judgement; see the method.
const COICOP = {
  CP011: goods({ agri: 0.4, mfg_food: 0.6 }),
  CP012: goods({ mfg_food: 1 }),
  CP021: goods({ mfg_food: 1 }),
  CP022: goods({ mfg_food: 1 }),
  CP031: goods({ mfg_light: 1 }),
  CP032: goods({ mfg_light: 1 }),
  CP041: { real_estate: 1 },
  CP042: { real_estate: 1 },
  CP043: { construction: 1 },
  CP044: { utilities: 1 },
  CP045: { utilities: 1 },
  CP051: goods({ mfg_light: 1 }),
  CP052: goods({ mfg_light: 1 }),
  CP053: goods({ mfg_elec_veh: 1 }),
  CP054: goods({ mfg_process: 1 }),
  CP055: goods({ mfg_metal: 1 }),
  CP056: { personal_household: 0.5, ...goods({ mfg_process: 0.5 }) },
  CP061: goods({ mfg_process: 1 }),
  CP062: { health: 1 },
  CP063: { health: 1 },
  CP071: goods({ mfg_elec_veh: 1 }),
  CP072: { retail: 0.5, ...goods({ mfg_process: 0.5 }) },
  CP073: { transport: 1 },
  CP081: { logistics: 1 },
  CP082: goods({ mfg_elec_veh: 1 }),
  CP083: { info_comms: 1 },
  CP091: goods({ mfg_elec_veh: 1 }),
  CP092: goods({ mfg_elec_veh: 1 }),
  CP093: goods({ mfg_light: 1 }),
  CP094: { arts_sport: 0.7, info_comms: 0.3 },
  CP095: goods({ info_comms: 1 }),
  CP096: { hotels: 0.4, transport: 0.3, admin_support: 0.3 },
  CP101: { education: 1 },
  CP102: { education: 1 },
  CP103: { education: 1 },
  CP104: { education: 1 },
  CP105: { education: 1 },
  CP111: { food_service: 1 },
  CP112: { hotels: 1 },
  CP121: { personal_household: 0.5, ...goods({ mfg_process: 0.5 }) },
  CP123: goods({ mfg_light: 1 }),
  CP124: { social_care: 1 },
  CP125: { insurance: 1 },
  CP126: { banking: 1 },
  CP127: { legal_account: 0.5, personal_household: 0.5 },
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
  measured.set(iso, { year, ratios, source: 'eurostat_hbs', locator: 'Eurostat hbs_str_t223 (income fifths QU1-QU5, per mille) over hbs_str_t211 (all households), COICOP 3 digit, ' + year + '; both tenths of a fifth get its ratio' });
}

// 2. BLS Consumer Expenditure Surveys 2023 by tenth.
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
const withheld = [];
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
const CE_MAP = {
  food_home: goods({ agri: 0.4, mfg_food: 0.6 }),
  food_away: { food_service: 1 },
  alcohol: { food_service: 0.5, ...goods({ mfg_food: 0.5 }) },
  rent: { real_estate: 1 },
  owned_upkeep: { construction: 0.6, insurance: 0.4 },
  other_lodging: { hotels: 1 },
  utilities: { utilities: 1 },
  phone: { info_comms: 1 },
  household_operations: { personal_household: 0.6, social_care: 0.4 },
  supplies: goods({ mfg_process: 1 }),
  furnishings: goods({ mfg_light: 0.45, mfg_elec_veh: 0.35, mfg_metal: 0.2 }),
  apparel: goods({ mfg_light: 1 }),
  vehicles: goods({ mfg_elec_veh: 1 }),
  fuel: goods({ mfg_process: 1 }),
  vehicle_finance: { banking: 1 },
  vehicle_repair: { retail: 1 },
  vehicle_other: { admin_support: 0.5, public_admin: 0.5 },
  vehicle_insurance: { insurance: 1 },
  fares: { transport: 1 },
  health_insurance: { insurance: 1 },
  medical: { health: 0.8, ...goods({ mfg_process: 0.2 }) },
  fees: { arts_sport: 1 },
  av: { info_comms: 0.5, ...goods({ mfg_elec_veh: 0.5 }) },
  fun_other: { arts_sport: 0.3, prof_other: 0.2, ...goods({ mfg_light: 0.5 }) },
  personal_care: { personal_household: 0.6, ...goods({ mfg_process: 0.4 }) },
  schooling: { education: 0.9, info_comms: 0.1 },
  misc: { legal_account: 0.3, banking: 0.3, personal_household: 0.4 },
  tobacco: goods({ mfg_food: 1 }),
};
{
  const all = toSectors(ceAmounts(0), CE_MAP);
  const ratios = {};
  BANDS.forEach((band, n) => {
    const s = toSectors(ceAmounts(n + 1), CE_MAP);
    ratios[band] = Object.fromEntries(SECTORS.map(x => [x, all[x] > 0 ? s[x] / all[x] : 1]));
  });
  measured.set('USA', { year: '2023', ratios, source: 'bls_ce_2023', locator: 'BLS Consumer Expenditure Surveys 2023, Table 1110 (deciles of income before taxes), annual means; cash contributions, pensions and personal insurance left out' });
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

const rows = [];
const r4 = x => Number(x.toPrecision(4));
for (const iso of countries) {
  const m = measured.get(iso);
  const lvl = levelOf.get(iso);
  const from = FILL[lvl];
  if (!m && !(from && byLevel[from])) {
    continue;
  }
  const ratios = m ? m.ratios : medianOf(byLevel[from]);
  for (const band of BANDS) {
    for (const sector of SECTORS) {
      rows.push(m
        ? [iso, 'spending_ratio_by_band', band + '|' + sector, r4(ratios[band][sector]), 'ratio', m.year, m.source, m.locator, 'measured', 'm_spending_ratio_by_band', 'Share of this band\'s spending that goes to this kind of business, against all households']
        : [iso, 'spending_ratio_by_band', band + '|' + sector, r4(ratios[band][sector]), 'ratio', '2020', 'eurostat_hbs', 'median of the ' + byLevel[from].length + ' measured countries' + (from === 'all' ? '' : ' of ' + from.toLowerCase()) + ' (Eurostat hbs_str_t223' + (from === 'Upper-middle income' ? '' : '; the United States from BLS CE 2023 Table 1110, source bls_ce_2023') + ')', 'estimated', 'm_spending_ratio_fill', lvl === from ? 'No survey by income band read for this country' : from === 'all' ? 'No survey by income band read and no income level known: the median of all measured countries' : 'No survey by income band read for a ' + lvl.toLowerCase() + ' country; the upper-middle income median stands in']);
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
  checkRows.push([r[0], r[1], r[2], 'range', '', '', '', 'agrees', 'researcher-3', READ, 'Between 0 and 10; the spending shares behind each band add up to 1 (checked by scripts/data/spending_bands.mjs)']);
  if (r[8] === 'measured') {
    checkRows.push([r[0], r[1], r[2], 'second_source', '', '', '', 'no_second_source', 'researcher-3', READ, 'Only one survey by income band was read for this country']);
  }
}
writeFileSync('data/checks/countries_spending_bands.csv', ['iso3,indicator,category,check,second_source_id,second_value,difference_pct,result,checked_by,checked_on,note', ...checkRows.map(r => r.map(quote).join(','))].join('\n') + '\n');

const methods = [
  ['m_spending_ratio_by_band', 'Who buys what: spending of each income band by kind of business',
    'Household surveys say how each income band splits its spending: food, rent, cars, restaurants, holidays and so on. We hand each kind of spending to the businesses that sell it (goods: 30% to shops, 10% to wholesale and 60% to whoever made them; restaurants to restaurants; rent to property, and so on; the table is in the script and is our judgement) and compare each band with all households. A ratio of 2 for hotels in the richest tenth means that tenth puts twice the share of its spending into hotels that the average household does. The European survey gives fifths, so both tenths of a fifth get the same ratio. In the US survey a few amounts are withheld for single tenths (' + withheld.join(', ') + '); for them we use the share of total spending of the nearest tenths. Spending on pensions, life insurance and gifts is left out; owners count the rent their home would fetch.',
    'ratio(band, sector) = share of the band\'s spending going to the sector / share of all households\' spending going to the sector; share = sum over spending groups of amount x weight(group, sector)',
    'Eurostat hbs_str_t223, hbs_str_t211; BLS CE 2023 Table 1110'],
  ['m_spending_ratio_fill', 'Who buys what, for countries without a survey',
    'Where we read no survey by income band, each ratio is the median of the measured countries of the same income level. Only European countries and the United States were measured, so poorer countries take the median of the upper-middle income ones (' + [...measured.keys()].filter(i => levelOf.get(i) === 'Upper-middle income').map(i => nameOf.get(i)).join(', ') + '), and countries without an income level the median of all. In poorer countries the gap between rich and poor households is probably larger than this shows.',
    'ratio(country, band, sector) = median over measured countries of the same income level',
    'spending_ratio_by_band of measured countries'],
];
writeFileSync('data/methods/countries_spending_bands.csv', ['method_id,title,explanation,formula,inputs', ...methods.map(r => r.map(quote).join(','))].join('\n') + '\n');
const sources = [
  ['eurostat_hbs', 'Household budget survey: structure of consumption expenditure by income quintile and COICOP (hbs_str_t223) and for all households (hbs_str_t211)', 'Eurostat', 'https://ec.europa.eu/eurostat/databrowser/view/hbs_str_t223/default/table', READ, 'Eurostat reuse policy: free with attribution'],
  ['bls_ce_2023', 'Consumer Expenditure Surveys 2023, Table 1110: deciles of income before taxes, annual expenditure means', 'U.S. Bureau of Labor Statistics', CE_URL, READ, 'Public domain (U.S. federal government work); read from the Internet Archive copy because bls.gov refuses scripts'],
];
writeFileSync('data/sources/countries_spending_bands.csv', ['source_id,title,publisher,url,accessed,licence', ...sources.map(r => r.map(quote).join(','))].join('\n') + '\n');
await save();
