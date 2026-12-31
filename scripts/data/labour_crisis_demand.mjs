/**
 * What set past crises off, as far as the accounts show it: how much less was sold abroad, bought by the state and built as homes in
 * each year than in the last year before, and what pay and profits did. And which kinds of business the country had in that last year.
 * Only to test the engine. Eurostat, national accounts.
 * Writes data/episodes/{,checks/}labour_crisis_demand.csv and data/{sources,methods}/labour_crisis_demand.csv.
 * Run: node scripts/data/labour_crisis_demand.mjs  (RESUME=1 reuses data/raw/crisis_demand/)
 */
import { mkdirSync } from 'node:fs';
import { quote } from './lib/csv.mjs';
import { curl } from './lib/download.mjs';
import { existsSync, readFileSync, readTable, readdirSync, save, writeFileSync } from './lib/tables.mjs';

const RAW = 'data/raw/crisis_demand';
const ME = 'researcher-1';
const UA = 'Mozilla/5.0 (compatible; open-data-research/1.0)';
const today = new Date().toISOString().slice(0, 10);
const API = 'https://ec.europa.eu/eurostat/api/dissemination/statistics/1.0/data/';
const CRISES = [['GRC', 'EL', 2008, 2013], ['ESP', 'ES', 2007, 2013], ['DEU', 'DE', 2008, 2009]];
mkdirSync(RAW, { recursive: true });

/** A table of Eurostat as a function of its codes: undefined where it has no number. */
const read = (name, query) => {
  const path = RAW + '/' + name + '.json';
  if (!process.env.RESUME || !existsSync(path)) {
    curl(['-sSL', '--fail', '--retry', '3', '-A', UA, '-o', path, API + query + '&format=JSON']);
  }
  const { id, size, dimension, value } = JSON.parse(readFileSync(path, 'utf8'));
  return (codes) => {
    let at = 0;
    for (const [k, name_] of id.entries()) {
      const { index } = dimension[name_].category;
      const code = codes[name_] ?? (size[k] === 1 ? Object.keys(index)[0] : undefined);
      if (code === undefined) {
        throw new Error(name + ': which ' + name_ + '?');
      }
      if (index[code] === undefined) {
        return undefined;
      }
      at = at * size[k] + index[code];
    }
    return value[at];
  };
};
const must = (value, what) => {
  if (!Number.isFinite(value)) {
    throw new Error('no number: ' + what);
  }
  return value;
};

const facts = [];
const checks = [];
/** Records of others stay as they are. */
const taken = new Set();
for (const file of readdirSync('data/episodes').filter((f) => f.endsWith('.csv') && f !== 'labour_crisis_demand.csv')) {
  for (const r of readTable('data/episodes/' + file)) {
    taken.add([r.iso3, r.indicator, r.category, r.year].join());
  }
}
const put = (iso3, indicator, category, value, unit, year, source, locator, quality, method, note, [low, high], words) => {
  if (taken.has([iso3, indicator, category, year].join())) {
    return;
  }
  const fine = value >= low && value <= high;
  facts.push([iso3, indicator, category, Number(value.toPrecision(5)), unit, year, source, locator, quality, method, note]);
  checks.push([iso3, indicator, category, year, 'range', '', '', '', fine ? 'agrees' : 'differs_open', ME, today, words + '; no second source for this year']);
};

/** Our kinds of business in the codes of NACE rev. 2. Two pairs share a code: split as today. */
const KINDS = {
  agri: ['A'], mining: ['B'], mfg_food: ['C10-C12'], mfg_light: ['C13-C15', 'C16-C18', 'C31_C32'], mfg_process: ['C19', 'C20', 'C21', 'C22_C23'],
  mfg_metal: ['C24_C25', 'C28', 'C33'], mfg_elec_veh: ['C26', 'C27', 'C29_C30'], utilities: ['D', 'E'], construction: ['F'], wholesale: ['G46'],
  retail: ['G45', 'G47'], transport: ['H49', 'H50', 'H51'], logistics: ['H52', 'H53'], 'hotels|food_service': ['I'], info_comms: ['J'], banking: ['K64', 'K66'],
  insurance: ['K65'], real_estate: ['L'], 'legal_account|prof_other': ['M'], admin_support: ['N'], public_admin: ['O'], education: ['P'], health: ['Q86'],
  social_care: ['Q87_Q88'], arts_sport: ['R'], personal_household: ['S', 'T'],
};
const now = new Map();
for (const file of readdirSync('data/facts').filter((f) => f.endsWith('.csv'))) {
  for (const r of readTable('data/facts/' + file)) {
    if (['sector_value_added', 'employment_by_sector', 'construction_share_by_buyer'].includes(r.indicator)) {
      now.set([r.iso3, r.indicator, r.category].join(), Number(r.value));
    }
  }
}

for (const [iso3, geo, from, to] of CRISES) {
  const time = '&geo=' + geo + '&sinceTimePeriod=' + from + '&untilTimePeriod=' + to;
  const first = '&geo=' + geo + '&time=' + from;
  const gdp = read(geo + '_gdp', 'nama_10_gdp?unit=CP_MNAC&unit=CLV10_MNAC&na_item=B1GQ&na_item=P6&na_item=P3_S13&na_item=P51G&na_item=D1&na_item=B2A3G' + time);
  const homes = read(geo + '_homes', 'nama_10_an6?unit=CP_MNAC&unit=CLV10_MNAC&asset10=N111G' + time);
  const state = read(geo + '_state', 'gov_10a_main?unit=MIO_NAC&sector=S13&na_item=P51G' + time);
  const at = (table, unit, more, year) => must(table({ unit, time: String(year), ...more }), [iso3, unit, JSON.stringify(more), year].join(' '));
  const gdp0 = at(gdp, 'CP_MNAC', { na_item: 'B1GQ' }, from);
  const price = (item, year) => at(gdp, 'CP_MNAC', { na_item: item }, year) / at(gdp, 'CLV10_MNAC', { na_item: item }, year);
  const COMPARED = ' ' + geo + ', ';
  for (let year = from + 1; year <= to; year++) {
    const years = year + ' against ' + from;
    const moved = (table, more) => (at(table, 'CP_MNAC', more, from) / gdp0) * (at(table, 'CLV10_MNAC', more, year) / at(table, 'CLV10_MNAC', more, from) - 1);
    const put3 = (id, value, locator, note) => put(iso3, id, '', value, 'share_of_gdp', year, 'eurostat_crisis_accounts', locator, 'measured', 'm_crisis_demand', note, [-0.25, 0.25], 'Less than a quarter of GDP');
    put3('crisis_exports', moved(gdp, { na_item: 'P6' }), 'nama_10_gdp,' + COMPARED + 'P6, ' + years, 'What is sold abroad');
    // The accounts of the state have no volumes, so its investment is counted in the prices of all investment.
    const built = at(state, 'MIO_NAC', {}, year) / (price('P51G', year) / price('P51G', from)) - at(state, 'MIO_NAC', {}, from);
    put3('crisis_state_buys', moved(gdp, { na_item: 'P3_S13' }) + built / gdp0, 'nama_10_gdp,' + COMPARED + 'P3_S13, and gov_10a_main, S13, P51G, ' + years, 'What the state uses and invests. Its investment in the prices of all investment');
    put3('crisis_homes_built', moved(homes, { asset10: 'N111G' }), 'nama_10_an6,' + COMPARED + 'N111G, ' + years, 'Homes built new and repaired');
    for (const [id, item, note] of [['crisis_pay', 'D1', 'Pay of employees with what employers pay for them'], ['crisis_profits', 'B2A3G', 'Profits, with what people earn who work for themselves']]) {
      const real = (y) => at(gdp, 'CP_MNAC', { na_item: item }, y) / price('B1GQ', y);
      put(iso3, id, '', real(year) / real(from) - 1, 'share', year, 'eurostat_crisis_accounts', 'nama_10_gdp,' + COMPARED + item + ' over the prices of B1GQ, ' + years, 'measured', 'm_crisis_income', note, [-0.5, 0.5], 'At most half');
    }
  }

  // The kinds of business of the last year before.
  const added = read(geo + '_kinds', 'nama_10_a64?unit=CP_MNAC&na_item=B1G' + first);
  const people = read(geo + '_people_years', 'nama_10_a64_e?unit=THS_PER&na_item=EMP_DC' + time);
  const peopleIn = (year) => (codes) => people({ ...codes, time: String(year) });
  // Who worked where in each year of the crisis tells which kinds lost the jobs. What each added is needed for the first year only.
  const inYears = Array.from({ length: to - from + 1 }, (_, k) => {
    const year = from + k;
    return ['employment_by_sector', peopleIn(year), must(peopleIn(year)({ nace_r2: 'TOTAL' }), iso3 + ' everyone at work ' + year), 'share', 'nama_10_a64_e, EMP_DC over all kinds', year];
  });
  for (const [id, table, all, unit, locator, year] of [['sector_value_added', added, gdp0, 'share_of_gdp', 'nama_10_a64, B1G over GDP', from], ...inYears]) {
    for (const [names, codes] of Object.entries(KINDS)) {
      const kinds = names.split('|');
      // Households that employ people are missing in some countries: next to nothing.
      const value = codes.reduce((sum, code) => sum + (code === 'T' ? (table({ nace_r2: code }) ?? 0) : must(table({ nace_r2: code }), iso3 + ' ' + id + ' ' + code + ' ' + year)), 0) / all;
      const parts = kinds.map((k) => now.get([iso3, id, k].join()) ?? 0);
      const sum = parts.reduce((a, b) => a + b, 0);
      kinds.forEach((kind, k) => {
        const split = kinds.length > 1;
        put(iso3, id, kind, split ? (value * parts[k]) / must(sum || NaN, iso3 + ' ' + names) : value, unit, year, 'eurostat_crisis_accounts', locator + ', ' + geo + ', NACE ' + codes.join(' + ') + ', ' + year, split ? 'estimated' : 'measured', split ? 'm_crisis_kinds' : '', split ? 'Published only together with another kind, split as today' : '', [0, 0.4], 'At most 40%');
      });
    }
  }
  const built = read(geo + '_built', 'nama_10_a64_p5?unit=CP_MNAC&asset10=N111G&asset10=N112G&nace_r2=TOTAL&nace_r2=O&nace_r2=P&nace_r2=Q' + first);
  const one = (asset10, nace_r2) => must(built({ asset10, nace_r2, na_item: 'P51G' }), iso3 + ' ' + asset10 + ' ' + nace_r2);
  const [homesAll, others] = [one('N111G', 'TOTAL'), one('N112G', 'TOTAL')];
  const byState = one('N112G', 'O') + one('N112G', 'P') + one('N112G', 'Q');
  const [fresh, repaired] = ['homes_new', 'homes_renovation'].map((k) => must(now.get([iso3, 'construction_share_by_buyer', k].join()), iso3 + ' ' + k));
  for (const [buyer, value, split] of [['homes_new', (homesAll * fresh) / (fresh + repaired), true], ['homes_renovation', (homesAll * repaired) / (fresh + repaired), true], ['business', others - byState, false], ['state', byState, false]]) {
    put(iso3, 'construction_share_by_buyer', buyer, value / (homesAll + others), 'share', from, 'eurostat_crisis_accounts', 'nama_10_a64_p5, ' + geo + ', N111G and N112G, all kinds and O, P, Q, ' + from, split ? 'estimated' : 'measured', split ? 'm_crisis_kinds' : '', split ? 'All homes are published, split into new and repaired as today' : '', [0, 1], 'Between none and all');
  }
}

const table = (path, head, body) => writeFileSync(path, head + '\n' + body.map((r) => r.map(quote).join(',')).join('\n') + '\n');
table('data/episodes/labour_crisis_demand.csv', 'iso3,indicator,category,value,unit,year,source_id,locator,quality,method_id,note', facts);
table('data/episodes/checks/labour_crisis_demand.csv', 'iso3,indicator,category,year,check,second_source_id,second_value,difference_pct,result,checked_by,checked_on,note', checks);
table('data/sources/labour_crisis_demand.csv', 'source_id,title,publisher,url,accessed,licence', [
  ['eurostat_crisis_accounts', 'National accounts of the years of past crises: GDP and its parts, homes built, the state, and kinds of business', 'Eurostat', 'https://ec.europa.eu/eurostat/databrowser/view/nama_10_gdp/default/table', today, 'Eurostat: free reuse with the source named'],
]);
table('data/methods/labour_crisis_demand.csv', 'method_id,title,explanation,formula,inputs', [
  ['m_crisis_demand', 'What was no longer bought in a crisis', 'How much more or less of something was bought in a year than in the last year before the crisis, without price rises. We give it as a part of the GDP of that last year, so that all buyers can be compared.', 'share of GDP in the first year x (volume in the year / volume in the first year - 1)', 'crisis_exports|crisis_state_buys|crisis_homes_built'],
  ['m_crisis_income', 'What pay and profits did in a crisis', 'The sum of a year over the prices of GDP, against the last year before the crisis.', '(sum / price of GDP) / (the same in the first year) - 1', 'crisis_pay|crisis_profits'],
  ['m_crisis_kinds', 'Kinds of business of an earlier year that are published together', 'Two pairs of our kinds of business share one number in the accounts: hotels with restaurants, and law and accounting firms with other firms that give advice. So do new and repaired homes. We split the number of that year in the proportion of today.', 'both together x part of today', 'sector_value_added|employment_by_sector|construction_share_by_buyer'],
]);
console.log(facts.length, 'records, open checks:', checks.filter((c) => c[8] === 'differs_open').length);
console.log(facts.filter((f) => f[1].startsWith('crisis_') && f[5] === { GRC: 2013, ESP: 2013, DEU: 2009 }[f[0]]).map((f) => [f[0], f[1], f[5], f[3]].join(' ')).join('\n'));
await save();
