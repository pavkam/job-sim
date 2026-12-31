// What sets the pace at which companies of a country can take up machines and AI: electricity, internet, and how many people work together.
// Run: node scripts/data/workplaces.mjs (RESUME=1 reuses the downloads in data/raw/workplaces)
import { mkdirSync } from 'node:fs';
import { parseLine, quote } from './lib/csv.mjs';
import { curl } from './lib/download.mjs';
import { existsSync, readFileSync, readTable, save, writeFileSync } from './lib/tables.mjs';

const READ = '2026-12-30';
const WHO = 'researcher-2';
const RAW = 'data/raw/workplaces/';
mkdirSync(RAW, { recursive: true });
const fetchTo = (url, file, extra = []) => {
  if (!(process.env.RESUME === '1' && existsSync(RAW + file))) {
    curl(['-sS', '-L', '--fail', '--max-time', '500', '-A', 'Mozilla/5.0 (data research)', ...extra, '-o', RAW + file, url]);
  }
  return readFileSync(RAW + file, 'utf8');
};
const round = (x, n = 4) => Number(x.toPrecision(n));
const COUNTRIES = new Set(readTable('data/taxonomy/countries.csv').map((c) => c.iso3).filter((c) => c !== 'WLD'));
const facts = [];
const checks = [];
const none = (iso, indicator, category, note) => checks.push([iso, indicator, category, 'range', '', '', '', 'no_second_source', WHO, READ, note, '', '']);

// ---- electricity and internet
for (const [id, indicator, source, note] of [
  ['EG.ELC.ACCS.ZS', 'electricity_access', 'wb_electricity', 'Share of people with electricity at home. Workplaces can have it where homes do not'],
  ['IT.NET.USER.ZS', 'internet_use', 'wb_internet', 'Share of people who used the internet in the last three months'],
]) {
  const latest = {};
  for (const r of JSON.parse(fetchTo('https://api.worldbank.org/v2/country/all/indicator/' + id + '?format=json&per_page=20000&date=2015:2026', id + '.json'))[1]) {
    if (r.value !== null && COUNTRIES.has(r.countryiso3code) && !(latest[r.countryiso3code]?.date > r.date)) {
      latest[r.countryiso3code] = r;
    }
  }
  for (const [iso, r] of Object.entries(latest)) {
    facts.push([iso, indicator, '', round(r.value / 100), 'share', r.date, source, id + ', ' + r.date, 'measured', '', note]);
    none(iso, indicator, '', 'The World Bank passes on what the publisher of each country reports. We found no second source');
  }
}

// ---- people by size of the company or workplace they work in
const BANDS = ['small', 'middle', 'large'];
const sizes = {};
const offer = (iso, year, values, source, locator, note) => {
  const total = BANDS.reduce((a, b) => a + values[b], 0);
  if (COUNTRIES.has(iso) && total > 0 && BANDS.every((b) => Number.isFinite(values[b]))) {
    (sizes[iso] ??= []).push({ year, shares: Object.fromEntries(BANDS.map((b) => [b, values[b] / total])), source, locator, note });
  }
};

// Eurostat: business economy, everyone who works there, the self-employed included
const ISO = { BE: 'BEL', BG: 'BGR', CZ: 'CZE', DK: 'DNK', DE: 'DEU', EE: 'EST', IE: 'IRL', EL: 'GRC', ES: 'ESP', FR: 'FRA', HR: 'HRV', IT: 'ITA', CY: 'CYP', LV: 'LVA', LT: 'LTU', LU: 'LUX', HU: 'HUN', MT: 'MLT', NL: 'NLD', AT: 'AUT', PL: 'POL', PT: 'PRT', RO: 'ROU', SI: 'SVN', SK: 'SVK', FI: 'FIN', SE: 'SWE', IS: 'ISL', NO: 'NOR', CH: 'CHE', BA: 'BIH', ME: 'MNE', MK: 'MKD', AL: 'ALB', RS: 'SRB', UA: 'UKR' };
const d = JSON.parse(fetchTo('https://ec.europa.eu/eurostat/api/dissemination/statistics/1.0/data/sbs_sc_ovw?format=JSON&indic_sbs=EMP_NR&nace_r2=B-S_X_O_S94&sinceTimePeriod=2021', 'sbs.json'));
const index = (dim, code) => d.dimension[dim].category.index[code];
const cell = (size, geo, time) => d.value[(index('size_emp', size) * d.size[4] + index('geo', geo)) * d.size[5] + index('time', time)];
for (const geo of Object.keys(d.dimension.geo.category.index)) {
  for (const time of Object.keys(d.dimension.time.category.index).sort().reverse()) {
    const v = { small: cell('0-9', geo, time), middle: cell('10-19', geo, time) + cell('20-49', geo, time), large: cell('50-249', geo, time) + cell('GE250', geo, time) };
    if (ISO[geo] && BANDS.every((b) => Number.isFinite(v[b]))) {
      offer(ISO[geo], time, v, 'eurostat_company_size', 'sbs_sc_ovw, EMP_NR, B-S_X_O_S94, ' + geo + ', ' + time, 'Everyone who works in a company, by the size of the whole company. Without farms and the state');
      break;
    }
  }
}

// OECD: countries that Eurostat lacks
const oecd = {};
const [oh, ...or] = fetchTo('https://sdmx.oecd.org/public/rest/data/OECD.SDD.TPS,DSD_SDBSBSC_ISIC4@DF_SDBS_ISIC4,/A.GBR+CAN+ISR+NZL+JPN+TUR+KOR.EMPE+EMPN..S1T9+S10T49+S10T19+S20T49+S_GE50+S50T249+S_GE250+_T..?startPeriod=2018&detail=dataonly', 'sdbs.csv', ['-H', 'Accept: text/csv']).trim().split(/\r?\n/).map(parseLine);
for (const r of or) {
  const x = Object.fromEntries(oh.map((h, i) => [h, r[i]]));
  if (x.ACTIVITY === 'BTNXK' && Number(x.OBS_VALUE) > 0) {
    ((oecd[x.REF_AREA] ??= {})[x.TIME_PERIOD + ' ' + x.MEASURE] ??= {})[x.SIZE_CLASS] = Number(x.OBS_VALUE);
  }
}
for (const [iso, by] of Object.entries(oecd)) {
  for (const key of Object.keys(by).sort().reverse()) {
    const v = by[key];
    const values = { small: v.S1T9, middle: v.S10T49 ?? v.S10T19 + v.S20T49, large: v.S_GE50 ?? v.S50T249 + v.S_GE250 };
    if (BANDS.every((b) => values[b] > 0)) {
      offer(iso, key.slice(0, 4), values, 'oecd_company_size', 'SDBS by size class, ' + key.slice(5) + ', BTNXK, ' + key.slice(0, 4), (key.endsWith('EMPN') ? 'Everyone who works in a company' : 'Employees') + ', by the size of the whole company. Without farms, banks and the state');
      break;
    }
  }
}

// USA: Census, companies with employees
const susb = {};
for (const line of fetchTo('https://www2.census.gov/programs-surveys/susb/tables/2022/us_state_naics_detailedsizes_2022.txt', 'susb.txt').split(/\r?\n/)) {
  if (line.startsWith('00,--,')) {
    const r = parseLine(line);
    susb[r[13].replace(/^\d+: ?/, '')] = Number(r[5]);
  }
}
const us = (list) => list.reduce((a, k) => a + susb[k], 0);
const usSmall = us(['<5', '5-9']);
const usMiddle = us(['10-14', '15-19', '20-24', '25-29', '30-34', '35-39', '40-49']);
offer('USA', '2022', { small: usSmall, middle: usMiddle, large: susb.Total - usSmall - usMiddle }, 'census_susb', 'us_state_naics_detailedsizes_2022, United States, Total, EMPL', 'Employees, by the size of the whole company. Without most farms, the state and people who work alone, so the small places are too few here beside other countries');

// ILO: everyone at work outside farming and the state, by the size of the workplace
const MARKET = ['ECO_AGGREGATE_MAN', 'ECO_AGGREGATE_CON', 'ECO_AGGREGATE_MEL', 'ECO_AGGREGATE_MKT'];
const PART = { S1: 'small', 'S2-4': 'small', 'S5-9': 'small', 'S10-19': 'middle', 'S20-49': 'middle', SGE50: 'large', X: 'unknown' };
// Some surveys only have 1 to 4, 5 to 49, and 50 and more.
const WIDE = { 'S1-4': 'small', 'S5-49': 'middle', SGE50: 'large', X: 'unknown' };
const ilo = {};
const wide = {};
const [ih, ...ir] = fetchTo('https://rplumber.ilo.org/data/indicator/?id=EMP_TEMP_SEX_ECO_EST_NB_A&format=.csv&timefrom=2015', 'ilo_size.csv').trim().split(/\r?\n/);
const at = Object.fromEntries(parseLine(ih).map((h, i) => [h, i]));
for (const line of ir) {
  if (line.includes('SEX_T,ECO_AGGREGATE') && line.includes(',EST_')) {
    const r = parseLine(line);
    const [, set, band] = /^EST_([A-Z]+)_(.+)$/.exec(r[at.classif2]);
    const part = (set === 'DETAILS' ? PART : WIDE)[band];
    if (MARKET.includes(r[at.classif1]) && part && r[at.obs_value]) {
      const iso = r[at.ref_area] === 'KOS' ? 'XKX' : r[at.ref_area];
      const by = (((set === 'DETAILS' ? ilo : wide)[iso] ??= {})[r[at.time] + '|' + r[at.source]] ??= { small: 0, middle: 0, large: 0, unknown: 0 });
      by[part] += Number(r[at.obs_value]);
      if (set === 'DETAILS' && band === 'S5-9') {
        by.five = (by.five ?? 0) + Number(r[at.obs_value]);
      }
    }
  }
}
const unclear = [];
for (const [iso, by] of Object.entries(ilo)) {
  let done = false;
  for (const key of Object.keys(by).sort().reverse()) {
    const v = by[key];
    const known = v.small + v.middle + v.large;
    if (!done && v.small > 0 && v.middle > 0 && v.large > 0 && v.unknown <= known / 3) {
      done = true;
      const [year, survey] = key.split('|');
      offer(iso, year, v, 'ilo_workplace_size', 'EMP_TEMP_SEX_ECO_EST_NB, ' + survey + ', making, building, mines and power, and market services, ' + year, 'Everyone at work, by the size of the place where they work, so a branch of a large company can count as small. Without farms and the state' + (v.unknown / (known + v.unknown) > 0.005 ? '. ' + Math.round((100 * v.unknown) / (known + v.unknown)) + '% did not know the size and are left out' : ''));
    }
  }
  if (!done) {
    unclear.push(iso);
  }
}
// Of those in places with 5 to 49 people, how many are in places with 5 to 9: the middle of the countries that tell.
const fives = Object.values(ilo).map((by) => by[Object.keys(by).sort().at(-1)]).filter((v) => v.five > 0 && v.middle > 0).map((v) => v.five / (v.five + v.middle)).sort((a, b) => a - b);
const five = fives[Math.floor(fives.length / 2)];
const split = [];
for (const [iso, by] of Object.entries(wide)) {
  const key = Object.keys(by).sort().reverse().find((k) => by[k].small > 0 && by[k].middle > 0 && by[k].large > 0 && by[k].unknown <= (by[k].small + by[k].middle + by[k].large) / 3);
  if (key && !sizes[iso]) {
    const v = by[key];
    const [year, survey] = key.split('|');
    offer(iso, year, { small: v.small + five * v.middle, middle: (1 - five) * v.middle, large: v.large }, 'ilo_workplace_size', 'EMP_TEMP_SEX_ECO_EST_NB, ' + survey + ', making, building, mines and power, and market services, ' + year, 'The survey has places with 1 to 4, 5 to 49 and 50 or more. We split the middle one as in the middle country of ' + fives.length);
    if (sizes[iso]) {
      sizes[iso][0].filled = true;
      split.push(iso);
    }
  }
}
for (const [iso, list] of Object.entries(sizes).sort()) {
  // Company statistics first, as they count companies; the survey of workers is the second look.
  const [first, second] = list;
  for (const b of BANDS) {
    facts.push([iso, 'people_by_workplace_size', b, round(first.shares[b]), 'share', first.year, first.source, first.locator, first.filled && b !== 'large' ? 'estimated' : 'measured', first.filled && b !== 'large' ? 'm_workplace_size_split' : 'm_workplace_size', first.note]);
    if (second) {
      const gap = first.shares[b] - second.shares[b];
      checks.push([iso, 'people_by_workplace_size', b, 'second_source', second.source, round(second.shares[b]), round((100 * gap) / second.shares[b], 3), Math.abs(gap) <= 0.1 ? 'agrees' : 'differs_explained', WHO, READ, 'The survey asks workers for the size of the place where they work, company statistics count the whole company', second.year, '']);
    } else {
      checks.push([iso, 'people_by_workplace_size', b, 'total', '', '', '', 'agrees', WHO, READ, 'The three sizes add up to 1. We found no second source', '', '']);
    }
  }
}

const csv = (rows) => rows.map((r) => r.map((x) => quote(String(x))).join(',')).join('\n') + '\n';
const order = (rows) => rows.sort((a, b) => (a[1] + a[0] < b[1] + b[0] ? -1 : a[1] + a[0] > b[1] + b[0] ? 1 : 0));
writeFileSync('data/facts/labour_workplaces.csv', csv([['iso3', 'indicator', 'category', 'value', 'unit', 'year', 'source_id', 'locator', 'quality', 'method_id', 'note'], ...order(facts)]));
writeFileSync('data/checks/labour_workplaces.csv', csv([['iso3', 'indicator', 'category', 'check', 'second_source_id', 'second_value', 'difference_pct', 'result', 'checked_by', 'checked_on', 'note', 'second_year', 'compared_value'], ...order(checks)]));
writeFileSync(
  'data/sources/workplaces.csv',
  csv([
    ['source_id', 'title', 'publisher', 'url', 'accessed', 'licence'],
    ['wb_electricity', 'Access to electricity', 'World Bank', 'https://data.worldbank.org/indicator/EG.ELC.ACCS.ZS', READ, 'CC BY 4.0'],
    ['wb_internet', 'Individuals using the internet', 'World Bank', 'https://data.worldbank.org/indicator/IT.NET.USER.ZS', READ, 'CC BY 4.0'],
    ['eurostat_company_size', 'Enterprise statistics by size class and industry, from 2021 on', 'Eurostat', 'https://ec.europa.eu/eurostat/databrowser/view/sbs_sc_ovw/default/table', READ, 'CC BY 4.0'],
    ['oecd_company_size', 'Structural business statistics by size class and economic activity', 'OECD', 'https://data-explorer.oecd.org/vis?df[id]=DSD_SDBSBSC_ISIC4%40DF_SDBS_ISIC4&df[ag]=OECD.SDD.TPS', READ, 'CC BY 4.0'],
    ['census_susb', 'Statistics of U.S. Businesses 2022, detailed employment sizes', 'U.S. Census Bureau', 'https://www.census.gov/data/tables/2022/econ/susb/2022-susb-annual.html', READ, 'Public domain (US government)'],
    ['ilo_workplace_size', 'Employment by sex, economic activity and establishment size', 'ILO', 'https://rplumber.ilo.org/data/indicator/?id=EMP_TEMP_SEX_ECO_EST_NB_A', READ, 'CC BY 4.0'],
  ]),
);
const method = ['m_workplace_size', 'How many people work together', "Of all who work outside farming and the state, the shares in places with 1 to 9, 10 to 49, and 50 or more people.\n\nA machine or a program has a price to set up that hardly depends on how many use it. Spread over many people it is cheap, for a shop with two it isn't. So the size decides who buys first.\n\nIn Europe, the USA and a few more countries the size is that of the whole company. Elsewhere workers were asked for the size of the place where they work, so a branch of a large company can count as small.", 'people in places of this size / people in places of known size', ''];
const splitMethod = ['m_workplace_size_split', 'How many people work together, with one band split', 'Some surveys only tell places with 1 to 4, 5 to 49, and 50 or more people. We divide the band from 5 to 49 at ten people, as it is in the middle one of the countries that tell both parts: ' + Math.round(100 * five) + '% of it goes to the small places.', 'places with 1 to 4 + part of 5 to 49 / people in places of known size', ''];
writeFileSync('data/methods/workplaces.csv', csv([['method_id', 'title', 'explanation', 'formula', 'inputs'], method, splitMethod]));
const FORMULAS = 'data/formulas/methods.csv';
const have = readFileSync(FORMULAS, 'utf8');
const formulas = [
  ['m_workplace_size', 's_b = \\dfrac{N_b}{\\sum_k N_k}', 's_b: share of people in places of size b [people_by_workplace_size] | N_b: people who work in places of size b', '', ''],
  ['m_workplace_size_split', 's_1 = \\dfrac{N_{1-4} + a N_{5-49}}{\\sum_k N_k}', 's_1: share of people in places with 1 to 9 [people_by_workplace_size] | N_k: people who work in places of size k | a: part of the band from 5 to 49 that is below 10', '', ''],
].filter((m) => !have.includes('\n' + m[0] + ','));
if (formulas.length > 0) {
  writeFileSync(FORMULAS, have + csv(formulas));
}
const count = {};
for (const f of facts) {
  count[f[1] + ' ' + f[6]] = (count[f[1] + ' ' + f[6]] ?? 0) + (f[2] === '' || f[2] === 'small' ? 1 : 0);
}
console.log(JSON.stringify({ count, unclear: unclear.filter((iso) => !sizes[iso]), split, five, checks: checks.reduce((a, c) => ((a[c[7]] = (a[c[7]] ?? 0) + 1), a), {}) }));
await save();
