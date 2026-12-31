// What each kind of business buys from each other kind per unit of what it sells (sector_inputs, category "buyer|seller"), goods and services made in the country only.
// Eurostat symmetric input-output tables (naio_10_cp1700, product by product, at basic prices, stk_flow = DOM): the flow from the seller's products into the
// buyer's production, divided by the buyer's output (row P1). Newest year since 2019 with a full matrix. Imported inputs do not count, as in the
// OECD tables (economy_sut.mjs) and in WIOD (economy_wiod.mjs), so that all countries are measured the same way.
// Two codes hold two of our kinds of business each: I (hotels, restaurants) and M69_70 (law and accounting, head offices and consulting). Where a country
// publishes the parts, they are used. Where it publishes only their output, the code is shared by output, else evenly, by ISIC division (m_naio_split).
// WLD: the median of all countries with a table of their own, whatever the source, for the model to use where a country has none.
// Run after economy_sut.mjs and economy_wiod.mjs: node scripts/data/economy_sector_inputs.mjs.
// Writes data/facts/economy_sector_inputs.csv and data/checks/economy_sector_inputs.csv.
import { mkdirSync } from 'node:fs';
import { median } from './lib/fill.mjs';
import { parseLine } from './lib/csv.mjs';
import { curl } from './lib/download.mjs';
import { existsSync, readFileSync, save, writeFileSync } from './lib/tables.mjs';

const UA = 'Mozilla/5.0 (compatible; open-data-research/1.0)';
const TODAY = '2026-12-29';
const WHO = 'developer-2';
const quote = text => (/[",\n]/.test(String(text)) ? `"${String(text).replaceAll('"', '""')}"` : String(text));
mkdirSync('data/raw/economy', { recursive: true });

const GEO = {
  BE: 'BEL', BG: 'BGR', CZ: 'CZE', DK: 'DNK', DE: 'DEU', EE: 'EST', IE: 'IRL', EL: 'GRC', ES: 'ESP', FR: 'FRA', HR: 'HRV', IT: 'ITA', CY: 'CYP', LV: 'LVA',
  LT: 'LTU', LU: 'LUX', HU: 'HUN', MT: 'MLT', NL: 'NLD', AT: 'AUT', PL: 'POL', PT: 'PRT', RO: 'ROU', SI: 'SVN', SK: 'SVK', FI: 'FIN', SE: 'SWE', NO: 'NOR',
  CH: 'CHE', IS: 'ISL', UK: 'GBR', TR: 'TUR',
};
/** Eurostat's products by kind of business. The two shared codes come below. */
const CPA = {
  agri: ['A01', 'A02', 'A03'], mining: ['B'], mfg_food: ['C10-12'], mfg_light: ['C13-15', 'C16', 'C17', 'C18', 'C31_32'],
  mfg_process: ['C19', 'C20', 'C21', 'C22', 'C23'], mfg_metal: ['C24', 'C25', 'C28', 'C33'], mfg_elec_veh: ['C26', 'C27', 'C29', 'C30'],
  utilities: ['D', 'E36', 'E37-39'], construction: ['F'], wholesale: ['G46'], retail: ['G45', 'G47'], transport: ['H49', 'H50', 'H51'],
  logistics: ['H52', 'H53'], hotels: [], food_service: [], info_comms: ['J58', 'J59_60', 'J61', 'J62_63'], banking: ['K64', 'K66'], insurance: ['K65'],
  real_estate: ['L68A', 'L68B'], legal_account: [], prof_other: ['M71', 'M72', 'M73', 'M74_75'], admin_support: ['N77', 'N78', 'N79', 'N80-82'],
  public_admin: ['O', 'U'], education: ['P'], health: ['Q86'], social_care: ['Q87_88'], arts_sport: ['R90-92', 'R93'],
  personal_household: ['S94', 'S95', 'S96', 'T'],
};
const SHARED = [
  { code: 'I', parts: [['hotels', 'I55'], ['food_service', 'I56']] },
  { code: 'M69_70', parts: [['legal_account', 'M69'], ['prof_other', 'M70']] },
];
const SECTORS = Object.keys(CPA);

/** The newest answer of Eurostat for one country, as a function of user, row and year. */
function tableOf(geo) {
  const path = `data/raw/economy/naiodom_${geo}.json`;
  if (!existsSync(path)) {
    const url = `https://ec.europa.eu/eurostat/api/dissemination/statistics/1.0/data/naio_10_cp1700?format=JSON&lang=en&unit=MIO_EUR&stk_flow=DOM&geo=${geo}&sinceTimePeriod=2019`;
    writeFileSync(path, curl(['-s', '-m', '120', '-A', UA, url], { maxBuffer: 1 << 28 }));
  }
  const { dimension, value } = JSON.parse(readFileSync(path, 'utf8'));
  if (!dimension || !value) {
    return undefined;
  }
  const [users, rows, times] = ['prd_use', 'prd_ava', 'time'].map(name => dimension[name].category.index);
  const wide = Object.keys(rows).length;
  const deep = Object.keys(times).length;
  return {
    years: Object.keys(times).filter(year => Number(year) >= 2019).sort().reverse(),
    read: (user, row, year) =>
      users[user] === undefined || rows[row] === undefined ? undefined : value[(users[user] * wide + rows[row]) * deep + times[year]],
  };
}

/** Which codes make up a kind of business in this country and year, how much of each, and whether that is our own split. */
function codesOf({ read }, year) {
  const output = code => read(`CPA_${code}`, 'P1', year);
  const codes = Object.fromEntries(SECTORS.map(id => [id, CPA[id].map(code => ({ code, part: 1 }))]));
  const ways = [];
  const split = new Set();
  for (const { code, parts } of SHARED) {
    const outputs = parts.map(([, part]) => output(part));
    const hasOutputs = outputs.every(some => some > 0);
    // Published for itself: someone sells to it and buys from it.
    const isWhole = hasOutputs && parts.every(([, part]) => read(`CPA_${part}`, 'CPA_C10-12', year) !== undefined && read('CPA_C10-12', `CPA_${part}`, year) !== undefined);
    parts.forEach(([id, own], k) => {
      codes[id].push(isWhole ? { code: own, part: 1 } : { code, part: hasOutputs ? outputs[k] / (outputs[0] + outputs[1]) : 0.5 });
      if (!isWhole) {
        split.add(id);
      }
    });
    ways.push(`${code} ${isWhole ? 'as published' : hasOutputs ? 'by output' : 'evenly'}`);
  }
  return { codes, split, way: ways.join(', ') };
}

const facts = [];
const checks = [];
const check = (iso3, category, kind, result, note) =>
  checks.push([iso3, 'sector_inputs', category, kind, '', '', '', result, WHO, TODAY, note].map(quote).join(','));
const known = new Map(); // category -> values of the countries with a table
const keepValue = (category, value) => known.set(category, [...(known.get(category) ?? []), value]);
const own = new Set();

for (const [geo, iso3] of Object.entries(GEO)) {
  const table = tableOf(geo);
  for (const year of table?.years ?? []) {
    const { codes, split, way } = codesOf(table, year);
    const outputs = Object.fromEntries(
      SECTORS.map(id => [id, codes[id].reduce((sum, { code, part }) => sum + part * (table.read(`CPA_${code}`, 'P1', year) ?? 0), 0)]),
    );
    if (SECTORS.some(id => !(outputs[id] > 0))) {
      continue;
    }
    for (const buyer of SECTORS) {
      let all = 0;
      for (const seller of SECTORS) {
        let flow = 0;
        for (const from of codes[seller]) {
          for (const into of codes[buyer]) {
            flow += from.part * into.part * (table.read(`CPA_${into.code}`, `CPA_${from.code}`, year) ?? 0);
          }
        }
        const share = flow / outputs[buyer];
        const category = `${buyer}|${seller}`;
        const isSplit = split.has(buyer) || split.has(seller);
        all += share;
        if (!(share >= 0 && share < 1)) {
          console.log('left out', iso3, category, share);
          continue;
        }
        const value = Number(share.toPrecision(4));
        facts.push([
          iso3, 'sector_inputs', category, value, 'share', year, 'eurostat_naio',
          'Eurostat naio_10_cp1700, stk_flow DOM: flow from the products of the seller made in the country into the buyer, share of the output (P1) of the buyer',
          isSplit ? 'modelled' : 'measured',
          isSplit ? 'm_naio_split' : '',
          isSplit ? `Domestic goods and services only. Eurostat puts two of our kinds of business in one code: ${way}` : 'Domestic goods and services only',
        ].map(quote).join(','));
        keepValue(category, value);
        check(iso3, category, 'range', 'agrees', "Between 0 and 100% of the buyer's sales");
        check(iso3, category, 'second_source', 'no_second_source', 'Only the Eurostat table was read');
      }
      check(iso3, `${buyer}|${SECTORS[0]}`, 'total', all < 1 ? 'agrees' : 'differs_open', `What ${buyer} buys at home from all kinds of business is ${(all * 100).toFixed(0)}% of its output. The rest is imported inputs, value added and taxes`);
    }
    own.add(iso3);
    console.log(iso3, year, way);
    break;
  }
}

// The countries of the other sources (OECD, WIOD, FIGARO), measured the same way.
for (const file of ['economy_sut.csv', 'economy_wiod.csv', 'countries_figaro.csv'].filter((f) => existsSync(`data/facts/${f}`))) {
  for (const [iso3, indicator, category, value] of readFileSync(`data/facts/${file}`, 'utf8').split('\n').map(parseLine)) {
    if (indicator === 'sector_inputs') {
      if (own.has(iso3)) {
        throw new Error(`${iso3} has a table in Eurostat and in ${file}`);
      }
      keepValue(category, Number(value));
    }
  }
}
for (const [category, values] of known) {
  facts.push([
    'WLD', 'sector_inputs', category, Number(median(values).toPrecision(4)), 'share', 2022, 'ours_fill',
    `Median of ${values.length} countries with an input-output table of their own (Eurostat, OECD, WIOD)`, 'estimated', 'm_input_median',
    'Countries without their own table: the model reads this row. Most countries with a table are European or rich. Other economies buy more raw materials and fewer services, so it is a rough guess',
  ].map(quote).join(','));
  check('WLD', category, 'second_source', 'no_second_source', 'Estimated from the countries with a table');
}
writeFileSync('data/facts/economy_sector_inputs.csv', `iso3,indicator,category,value,unit,year,source_id,locator,quality,method_id,note\n${facts.join('\n')}\n`);
writeFileSync('data/checks/economy_sector_inputs.csv', `iso3,indicator,category,check,second_source_id,second_value,difference_pct,result,checked_by,checked_on,note\n${checks.join('\n')}\n`);
console.log('countries with a table', own.size, 'rows', facts.length, 'donors of the world', [...new Set([...known.values()].map(({ length }) => length))].join(' '));
await save();
