/**
 * What set the crises of the USA (2007 to 2009) and Brazil (2014 to 2016) off, as labour_crisis_demand.mjs does for three countries of
 * Europe: what others bought less of, what pay and profits did, and who worked in which kind of business. Only to test the engine.
 * For the loan comparison only, follow the three US demand series through 2012.
 * OECD, annual national accounts. Writes data/episodes/{,checks/}labour_crisis_demand_oecd.csv and data/{sources,methods}/ of that name.
 * Run: node scripts/data/labour_crisis_demand_oecd.mjs  (RESUME=1 reuses data/raw/crisis_demand/)
 */
import { mkdirSync } from 'node:fs';
import { quote } from './lib/csv.mjs';
import { curl } from './lib/download.mjs';
import { existsSync, readTable, readdirSync, save, writeFileSync } from './lib/tables.mjs';

const RAW = 'data/raw/crisis_demand';
const ME = 'researcher-1';
const OUT = 'labour_crisis_demand_oecd';
const UA = 'Mozilla/5.0 (compatible; open-data-research/1.0)';
const today = new Date().toISOString().slice(0, 10);
const API = 'https://sdmx.oecd.org/public/rest/data/OECD.SDD.NAD,';
const CRISES = [['USA', 2007, 2009], ['BRA', 2014, 2016]];
mkdirSync(RAW, { recursive: true });

/** The rows of a table of the OECD for both countries. */
const read = (name, flow, sector = '') => {
  const path = RAW + '/oecd_' + name + '.csv';
  if (!process.env.RESUME || !existsSync(path)) {
    const url = API + flow + ',/A.USA+BRA.' + sector + '..........?startPeriod=2007&endPeriod=2016&dimensionAtObservation=AllDimensions&format=csvfile';
    curl(['-sSL', '--fail', '--retry', '3', '--retry-delay', '10', '-A', UA, '-o', path, url]);
  }
  return readTable(path);
};
/** One number of a table. More than one row for it is a mistake in what was asked. */
const pick = (rows, want) => {
  const found = rows.filter((r) => Object.entries(want).every(([k, v]) => r[k] === String(v)));
  const values = new Set(found.map((r) => Number(r.OBS_VALUE) * 10 ** Number(r.UNIT_MULT || 0)));
  if (values.size > 1) {
    throw new Error('more than one number: ' + JSON.stringify(want));
  }
  return [...values][0];
};
const must = (value, what) => {
  if (!Number.isFinite(value)) {
    throw new Error('no number: ' + what);
  }
  return value;
};

const spending = read('spending', 'DSD_NAMAIN10@DF_TABLE1_EXPENDITURE');
const income = read('income', 'DSD_NAMAIN10@DF_TABLE1_INCOME');
const assets = read('assets', 'DSD_NAMAIN10@DF_TABLE1_EXPENDITURE_GFCF_ASSET');
const state = read('state', 'DSD_NASEC10@DF_TABLE12_EXP', 'S13');
const added = read('added', 'DSD_NAMAIN10@DF_TABLE6').filter((r) => r.TRANSACTION === 'B1G' && r.PRICE_BASE === 'V');
const people = read('people', 'DSD_NAMAIN10@DF_TABLE7').filter((r) => r.TRANSACTION === 'EMP');

const facts = [];
const checks = [];
/** Records of others stay as they are. */
const taken = new Set();
for (const file of readdirSync('data/episodes').filter((f) => f.endsWith('.csv') && f !== OUT + '.csv')) {
  for (const r of readTable('data/episodes/' + file)) {
    taken.add([r.iso3, r.indicator, r.category, r.year].join());
  }
}
const put = (iso3, indicator, category, value, unit, year, locator, method, estimated, note, [low, high], words) => {
  if (taken.has([iso3, indicator, category, year].join())) {
    return;
  }
  const fine = value >= low && value <= high;
  facts.push([iso3, indicator, category, Number(must(value, [iso3, indicator, category, year].join(' ')).toPrecision(5)), unit, year, 'oecd_crisis_accounts', locator, estimated ? 'estimated' : 'measured', method, note]);
  checks.push([iso3, indicator, category, year, 'range', '', '', '', fine ? 'agrees' : 'differs_open', ME, today, words + '; no second source for this year']);
};

/** Our kinds of business in the codes of ISIC rev. 4. Kinds that share a code are split as today. */
const COMMON = {
  agri: ['A'], mining: ['B'], mfg_food: ['C10T12'], mfg_light: ['C13T15', 'C16T18', 'C31_32'], mfg_process: ['C19', 'C20', 'C21', 'C22_23'],
  mfg_metal: ['C24_25', 'C28', 'C33'], mfg_elec_veh: ['C26', 'C27', 'C29_30'], utilities: ['D', 'E'], construction: ['F'], wholesale: ['G46'],
  retail: ['G45', 'G47'], transport: ['H49', 'H50', 'H51'], logistics: ['H52', 'H53'], 'hotels|food_service': ['I'], info_comms: ['J'],
  real_estate: ['L'], 'legal_account|prof_other': ['M'], admin_support: ['N'], public_admin: ['O'], education: ['P'], arts_sport: ['R'],
  personal_household: ['S', 'T'],
};
const KINDS = {
  USA: { ...COMMON, banking: ['K64', 'K66'], insurance: ['K65'], health: ['Q86'], social_care: ['Q87_88'] },
  BRA: { ...COMMON, utilities: ['D_E'], 'banking|insurance': ['K'], 'health|social_care': ['Q'] },
};
const LETTERS = ['A', 'B', 'C', 'D', 'E', 'F', 'G', 'H', 'I', 'J', 'K', 'L', 'M', 'N', 'O', 'P', 'Q', 'R', 'S', 'T'];
const FACTORIES = ['C10T12', 'C13T15', 'C16T18', 'C19', 'C20', 'C22_23', 'C24_25', 'C26', 'C27', 'C28', 'C29_30', 'C31_32', 'C33'];
/**
 * Where a code isn't published, what is left of the whole it belongs to. For medicines in the USA that is nothing: their jobs are
 * counted with chemicals, the same kind of business of ours. Brazil has no steady rows for electricity and water, so it is both together.
 */
const REST = {
  C21: ['C', FACTORIES],
  G47: ['G', ['G45', 'G46']], H53: ['H', ['H49', 'H50', 'H51', 'H52']], D_E: ['_T', LETTERS.filter((l) => l !== 'D' && l !== 'E')] };

const now = new Map();
for (const file of readdirSync('data/facts').filter((f) => f.endsWith('.csv'))) {
  for (const r of readTable('data/facts/' + file)) {
    if (['sector_value_added', 'employment_by_sector', 'construction_share_by_buyer'].includes(r.indicator)) {
      now.set([r.iso3, r.indicator, r.category].join(), Number(r.value));
    }
  }
}

for (const [iso3, from, to] of CRISES) {
  const at = (rows, year, more) => pick(rows, { REF_AREA: iso3, TIME_PERIOD: year, UNIT_MEASURE: 'XDC', ...more });
  const main = (item, base, year, more = {}) => must(at(spending, year, { TRANSACTION: item, PRICE_BASE: base, SECTOR: 'S1', ...more }), [iso3, item, base, year].join(' '));
  const price = (item, year, more) => main(item, 'V', year, more) / main(item, 'LR', year, more);
  const FIXED = { INSTR_ASSET: 'N11G' };
  const gdp0 = main('B1GQ', 'V', from);
  const home = (base, year) => at(assets, year, { INSTR_ASSET: 'N111G', PRICE_BASE: base });
  const ownPrices = home('LR', from) !== undefined;
  const demandThrough = iso3 === 'USA' ? 2012 : to;
  for (let year = from + 1; year <= demandThrough; year++) {
    const against = ', ' + year + ' against ' + from;
    const put3 = (id, value, locator, note, estimated = false) => put(iso3, id, '', value, 'share_of_gdp', year, 'OECD ' + locator + against, 'm_crisis_demand', estimated, note, [-0.25, 0.25], 'Less than a quarter of GDP');
    const moved = (item, more) => (main(item, 'V', from, more) / gdp0) * (main(item, 'LR', year, more) / main(item, 'LR', from, more) - 1);
    put3('crisis_exports', moved('P6'), 'Table 1, P6', 'What is sold abroad');
    // What the state invests has no volumes, so it is counted in the prices of all fixed investment.
    const invests = (y) => must(at(state, y, { TRANSACTION: 'P51G' }), iso3 + ' state invests ' + y) / (price('P51G', y, FIXED) / price('P51G', from, FIXED));
    put3('crisis_state_buys', moved('P3', { SECTOR: 'S13' }) + (invests(year) - invests(from)) / gdp0, 'Table 1, P3 of S13, and Table 12, P51G of S13', 'What the state uses and invests. Its investment in the prices of all investment');
    const built = (y) => must(home('V', y), iso3 + ' homes ' + y) / (ownPrices ? home('V', y) / home('LR', y) / (home('V', from) / home('LR', from)) : price('P51G', y, FIXED) / price('P51G', from, FIXED));
    put3('crisis_homes_built', (built(year) - built(from)) / gdp0, 'Table 1 by asset, N111G', ownPrices ? 'Homes built new and repaired' : 'Homes built new and repaired. No prices of their own are published, so those of all investment stand in', !ownPrices);
    if (year > to) {
      continue;
    }
    for (const [id, item, note] of [['crisis_pay', 'D1', 'Pay of employees with what employers pay for them'], ['crisis_profits', 'B2A3G', 'Profits, with what people earn who work for themselves']]) {
      const real = (y) => must(at(income, y, { TRANSACTION: item, PRICE_BASE: 'V', ACTIVITY: item === 'D1' ? '_T' : '_Z' }) ?? at(income, y, { TRANSACTION: item, PRICE_BASE: 'V', ACTIVITY: '_T' }), iso3 + ' ' + item + ' ' + y) / price('B1GQ', y);
      put(iso3, id, '', real(year) / real(from) - 1, 'share', year, 'OECD Table 1 by income, ' + item + ' over the prices of GDP' + against, 'm_crisis_income', false, note, [-0.5, 0.5], 'At most half');
    }
  }

  const inYears = Array.from({ length: to - from + 1 }, (_, k) => ['employment_by_sector', people, from + k]);
  for (const [id, rows, year] of [['sector_value_added', added, from], ...inYears]) {
    const jobs = id === 'employment_by_sector';
    // Heads where they are counted, else jobs.
    const unit = jobs ? ['PS', 'JB'].find((u) => pick(rows, { REF_AREA: iso3, TIME_PERIOD: year, UNIT_MEASURE: u, ACTIVITY: '_T' }) !== undefined) : 'XDC';
    const own = (code) => pick(rows, { REF_AREA: iso3, TIME_PERIOD: year, UNIT_MEASURE: unit, ACTIVITY: code });
    const all = jobs ? must(own('_T'), iso3 + ' everyone at work ' + year) : gdp0;
    const left = [];
    const value = (code) => {
      if (own(code) !== undefined) {
        return own(code);
      }
      // Households that employ people are missing in some countries: next to nothing.
      if (code === 'T') {
        return 0;
      }
      const [whole, parts] = REST[code] ?? [];
      left.push(code);
      return must(own(whole), [iso3, id, code, year].join(' ')) - parts.reduce((sum, part) => sum + (part === 'T' ? (own(part) ?? 0) : must(own(part), [iso3, id, part, year].join(' '))), 0);
    };
    for (const [names, codes] of Object.entries(KINDS[iso3])) {
      left.length = 0;
      const kinds = names.split('|');
      const sum = codes.reduce((total, code) => total + value(code), 0) / all;
      const parts = kinds.map((k) => now.get([iso3, id, k].join()) ?? 0);
      const whole = parts.reduce((a, b) => a + b, 0);
      const split = kinds.length > 1;
      const how = [split && 'Published only together with another kind, split as today', left.length > 0 && left.join(' and ') + ' is what is left of the whole it belongs to'].filter(Boolean).join('. ');
      kinds.forEach((kind, k) => {
        put(iso3, id, kind, split ? (sum * parts[k]) / must(whole || NaN, iso3 + ' ' + names) : sum, jobs ? 'share' : 'share_of_gdp', year, (jobs ? 'OECD Table 7, people at work over all' : 'OECD Table 6, B1G over GDP') + ', ISIC ' + codes.join(' + ') + ', ' + year, split ? 'm_crisis_kinds' : '', split, how, [0, 0.4], 'At most 40%');
      });
    }
  }
}

const table = (path, head, body) => writeFileSync(path, head + '\n' + body.map((r) => r.map(quote).join(',')).join('\n') + '\n');
table('data/episodes/' + OUT + '.csv', 'iso3,indicator,category,value,unit,year,source_id,locator,quality,method_id,note', facts);
table('data/episodes/checks/' + OUT + '.csv', 'iso3,indicator,category,year,check,second_source_id,second_value,difference_pct,result,checked_by,checked_on,note', checks);
table('data/sources/' + OUT + '.csv', 'source_id,title,publisher,url,accessed,licence', [
  ['oecd_crisis_accounts', 'Annual national accounts of the years of past crises: GDP by spending and income, homes built, the state, and kinds of business', 'OECD', 'https://data-explorer.oecd.org/', today, 'CC BY 4.0'],
]);
const sums = {};
for (const f of facts.filter((r) => r[1] === 'employment_by_sector' || r[1] === 'sector_value_added')) {
  const key = [f[0], f[1], f[5]].join(' ');
  sums[key] = (sums[key] ?? 0) + f[3];
}
console.log(facts.length, 'records, open checks:', checks.filter((c) => c[8] === 'differs_open').length);
console.log(Object.entries(sums).map(([k, v]) => k + ' ' + v.toFixed(4)).join('\n'));
console.log(facts.filter((f) => f[1].startsWith('crisis_')).map((f) => [f[0], f[1], f[5], f[3]].join(' ')).join('\n'));
await save();
