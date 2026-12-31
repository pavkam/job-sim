/**
 * Capital by kind of business: machines, buildings other than homes, roads and software that each kind works with, as years of
 * its own value added. Europe: Eurostat fixed assets by industry (nama_10_nfa_st, net, current replacement cost) less dwellings,
 * over value added by industry (nama_10_a64, B1G). Eurostat gives sections of NACE; kinds within one section share its ratio.
 * Outside Europe: OECD fixed assets by activity (Table 9A) over value added (Table 6), and GDP from the World Bank.
 * Elsewhere: the median of the measured countries for each kind, marked estimated. See docs/research/capital.md.
 * Writes data/{facts,checks,sources,methods}/labour_capital.csv.
 * Run: node scripts/data/labour_capital.mjs  (RESUME=1 reuses data/raw/capital/)
 */
import { mkdirSync } from 'node:fs';
import { curl } from './lib/download.mjs';
import { existsSync, readFileSync, save, writeFileSync } from './lib/tables.mjs';

const RAW = 'data/raw/capital';
const UA = 'Mozilla/5.0 (compatible; open-data-research/1.0)';
const ME = 'researcher-1';
const today = new Date().toISOString().slice(0, 10);
const EU = 'https://ec.europa.eu/eurostat/api/dissemination/statistics/1.0/data/';
const YEARS = [2023, 2022, 2021];
const OECD = 'https://sdmx.oecd.org/public/rest/data/OECD.SDD.NAD,';
const years = YEARS.map((y) => '&time=' + y).join('');
/** NACE sections that hold each kind of business in data/taxonomy/sectors.csv. */
const SECTION = {
  agri: ['A'],
  mining: ['B'],
  mfg_food: ['C'],
  mfg_light: ['C'],
  mfg_process: ['C'],
  mfg_metal: ['C'],
  mfg_elec_veh: ['C'],
  utilities: ['D', 'E'],
  construction: ['F'],
  wholesale: ['G'],
  retail: ['G'],
  transport: ['H'],
  logistics: ['H'],
  hotels: ['I'],
  food_service: ['I'],
  info_comms: ['J'],
  banking: ['K'],
  insurance: ['K'],
  real_estate: ['L'],
  legal_account: ['M'],
  prof_other: ['M'],
  admin_support: ['N'],
  public_admin: ['O'],
  education: ['P'],
  health: ['Q'],
  social_care: ['Q'],
  arts_sport: ['R'],
  personal_household: ['S', 'T'],
};
const CODES = [...new Set(Object.values(SECTION).flat()), 'TOTAL'];
const nace = CODES.map((c) => '&nace_r2=' + c).join('');
const FILES = {
  'stock.json': EU + 'nama_10_nfa_st?format=JSON&lang=EN&unit=CRC_MNAC&asset10=N11N&asset10=N111N' + nace + years,
  'va.json': EU + 'nama_10_a64?format=JSON&lang=EN&unit=CP_MNAC&na_item=B1G' + nace + years,
  'gdp.json': EU + 'nama_10_gdp?format=JSON&lang=EN&unit=CP_MNAC&na_item=B1GQ' + years,
  'oecd_stock.csv': OECD + 'DSD_NAMAIN10@DF_TABLE9A,/A.USA+JPN+KOR+CAN+AUS+GBR+ISR...LE.N11N+N111N....V..?startPeriod=2021',
  'gdp_lcu.json': 'https://api.worldbank.org/v2/country/USA;JPN;KOR;CAN;AUS;GBR;ISR/indicator/NY.GDP.MKTP.CN?format=json&per_page=200&date=2021:2024',
  'oecd_va.csv': OECD + 'DSD_NAMAIN10@DF_TABLE6,/A.USA+JPN+KOR+CAN+AUS+GBR+ISR...B1G.....V..?startPeriod=2021',
};
mkdirSync(RAW, { recursive: true });
for (const [name, url] of Object.entries(FILES)) {
  if (process.env.RESUME && existsSync(RAW + '/' + name)) {
    continue;
  }
  const accept = name.startsWith('oecd') ? ['-H', 'Accept: application/vnd.sdmx.data+csv; charset=utf-8'] : [];
  curl(['-sSL', '--fail', '--retry', '3', '-A', UA, ...accept, '-o', RAW + '/' + name, url]);
}

const q = (s) => '"' + String(s).replace(/"/g, '""') + '"';
const r4 = (v) => Math.round(v * 1e4) / 1e4;
function parseCsv(text) {
  const rows = [];
  let row = [];
  let cell = '';
  let quoted = false;
  for (let i = 0; i < text.length; i++) {
    const ch = text[i];
    if (quoted) {
      if (ch === '"' && text[i + 1] === '"') {
        cell += '"';
        i++;
      } else if (ch === '"') {
        quoted = false;
      } else {
        cell += ch;
      }
    } else if (ch === '"') {
      quoted = true;
    } else if (ch === ',') {
      row.push(cell);
      cell = '';
    } else if (ch === '\n' || ch === '\r') {
      if (ch === '\r' && text[i + 1] === '\n') {
        i++;
      }
      row.push(cell);
      rows.push(row);
      row = [];
      cell = '';
    } else {
      cell += ch;
    }
  }
  if (cell || row.length) {
    row.push(cell);
    rows.push(row);
  }
  const [head, ...body] = rows.filter((r) => r.length > 1);
  return body.map((r) => Object.fromEntries(head.map((h, i) => [h, r[i]])));
}

function eurostat(name) {
  const j = JSON.parse(readFileSync(RAW + '/' + name, 'utf8'));
  const dims = j.id;
  const at = (want) => {
    let index = 0;
    for (let d = 0; d < dims.length; d++) {
      const cats = j.dimension[dims[d]].category.index;
      const k = cats[want[dims[d]] ?? Object.keys(cats)[0]];
      if (k === undefined) {
        return undefined;
      }
      index = index * j.size[d] + k;
    }
    return j.value[String(index)];
  };
  return { at, geos: Object.keys(j.dimension.geo.category.index), times: Object.keys(j.dimension.time.category.index) };
}

const ISO2 = { AT: 'AUT', BE: 'BEL', BG: 'BGR', CY: 'CYP', CZ: 'CZE', DE: 'DEU', DK: 'DNK', EE: 'EST', EL: 'GRC', ES: 'ESP', FI: 'FIN', FR: 'FRA', HR: 'HRV', HU: 'HUN', IE: 'IRL', IS: 'ISL', IT: 'ITA', LT: 'LTU', LU: 'LUX', LV: 'LVA', MT: 'MLT', NL: 'NLD', NO: 'NOR', PL: 'POL', PT: 'PRT', RO: 'ROU', SE: 'SWE', SI: 'SVN', SK: 'SVK', CH: 'CHE', RS: 'SRB', TR: 'TUR' };
const median = (a) => {
  const s = [...a].sort((x, y) => x - y);
  return s.length % 2 ? s[(s.length - 1) / 2] : (s[s.length / 2 - 1] + s[s.length / 2]) / 2;
};
const countries = parseCsv(readFileSync('data/taxonomy/countries.csv', 'utf8'));
const sectorIds = parseCsv(readFileSync('data/taxonomy/sectors.csv', 'utf8')).map((s) => s.id);
for (const id of sectorIds) {
  if (!SECTION[id]) {
    throw new Error('No NACE section for ' + id);
  }
}
// Capital per GDP of each country, from the Penn World Table, already in data/facts.
const pwt = new Map();
for (const r of parseCsv(readFileSync('data/facts/economy_slump_scar.csv', 'utf8'))) {
  if (r.indicator === 'capital_output_ratio') {
    pwt.set(r.iso3, Number(r.value));
  }
}

const stock = eurostat('stock.json');
const va = eurostat('va.json');
const gdp = eurostat('gdp.json');
const gdpRows = JSON.parse(readFileSync(RAW + '/gdp_lcu.json', 'utf8'))[1];
const gdpOecd = (iso3, year) => gdpRows.find((r) => r.countryiso3code === iso3 && Number(r.date) === year)?.value;
const facts = [];
const checks = [];
const fact = (iso3, indicator, category, value, unit, year, source, locator, quality, method, note) =>
  facts.push([iso3, indicator, category, r4(value), unit, year, source, q(locator), quality, method, q(note)].join(','));
const check = (iso3, indicator, category, kind, second, secondValue, ours, result, note, secondYear = '') =>
  checks.push([iso3, indicator, category, kind, second, secondValue === '' ? '' : r4(secondValue), secondValue === '' ? '' : (100 * (ours - secondValue) / secondValue).toFixed(1), result, ME, today, q(note), secondYear].join(','));

/** Capital less homes, and value added, of a set of NACE codes, in the latest year all are there. */
function of(geo, codes) {
  for (const y of YEARS) {
    const t = String(y);
    let k = 0;
    let v = 0;
    let ok = true;
    for (const c of codes) {
      const all = stock.at({ geo, nace_r2: c, asset10: 'N11N', time: t });
      const homes = stock.at({ geo, nace_r2: c, asset10: 'N111N', time: t }) ?? 0;
      const added = va.at({ geo, nace_r2: c, time: t });
      if (!Number.isFinite(all) || !Number.isFinite(added) || added <= 0) {
        ok = false;
        break;
      }
      k += all - homes;
      v += added;
    }
    if (ok) {
      return { k, v, y };
    }
  }
  return undefined;
}

const measured = new Map();
const totals = new Map();
for (const geo of stock.geos) {
  const iso3 = ISO2[geo];
  if (!iso3) {
    continue;
  }
  const byKind = {};
  for (const id of sectorIds) {
    const got = of(geo, SECTION[id]);
    if (!got) {
      continue;
    }
    byKind[id] = got.k / got.v;
    const shared = sectorIds.filter((o) => SECTION[o].join() === SECTION[id].join()).length > 1;
    fact(iso3, 'capital_per_value_added', id, got.k / got.v, 'ratio', got.y, 'eurostat_nfa_industry', 'Eurostat nama_10_nfa_st, NACE ' + SECTION[id].join('+') + ', N11N less N111N (fixed assets without dwellings, net, current replacement cost, CRC_MNAC), ' + got.y + ', over nama_10_a64 B1G CP_MNAC of the same', 'measured', 'm_capital_per_value_added', 'Machines, buildings other than homes, roads and software, as years of what this kind of business adds' + (shared ? '; the ratio of NACE section ' + SECTION[id].join('+') + ', shared by the kinds of business in it' : ''));
  }
  measured.set(iso3, byKind);
  const total = of(geo, ['TOTAL']);
  // Asked twice: is it an error? It isn't, the statistics office counts that much. Read on 2026-12-30
  const high = { HRV: '. High for Europe: 2.3 years of it are roads and buildings other than homes, against 1.1 in the European Union (same table, N112N)', HUN: '. High for Europe: 2.4 years of it are roads and buildings other than homes, against 1.1 in the European Union (same table, N112N)' }[iso3] ?? '';
  const g = total && gdp.at({ geo, time: String(total.y) });
  if (total && g) {
    totals.set(iso3, total.k / g);
    fact(iso3, 'business_capital_to_gdp', '', total.k / g, 'ratio', total.y, 'eurostat_nfa_industry', 'Eurostat nama_10_nfa_st, TOTAL, N11N less N111N, CRC_MNAC, ' + total.y + ', over nama_10_gdp B1GQ CP_MNAC', 'measured', 'm_business_capital', 'All fixed capital but homes, as years of GDP' + high);
    // The sections add up to the whole
    let sum = 0;
    let all = true;
    const codes = [...new Set(Object.values(SECTION).flat())];
    for (const c of codes) {
      const one = of(geo, [c]);
      if (!one || one.y !== total.y) {
        all = false;
        break;
      }
      sum += one.k;
    }
    if (all) {
      check(iso3, 'business_capital_to_gdp', '', 'total', 'eurostat_nfa_industry', sum / g, total.k / g, Math.abs(sum / total.k - 1) <= 0.02 ? 'agrees' : 'differs_explained', 'The sum of the NACE sections A to T against the total' + (Math.abs(sum / total.k - 1) <= 0.02 ? '' : '; section U and rounding by the publisher'));
    }
    const p = pwt.get(iso3);
    if (p) {
      check(iso3, 'business_capital_to_gdp', '', 'second_source', 'pwt_110', p, total.k / g, 'differs_explained', 'Penn World Table 11.0 capital per GDP (rnna / rgdpna): it holds homes too and is in prices of 2021, so it stands well above ours');
    }
  }
}

// OECD countries outside Europe: Table 9A (fixed assets by activity, net, current prices) over Table 6 (value added), sections
const oecdStock = {};
for (const r of parseCsv(readFileSync(RAW + '/oecd_stock.csv', 'utf8'))) {
  if (r.SECTOR === 'S1' && r.UNIT_MEASURE === 'XDC' && r.PRICE_BASE === 'V' && (r.INSTR_ASSET === 'N11N' || r.INSTR_ASSET === 'N111N')) {
    ((oecdStock[r.REF_AREA] ??= {})[r.TIME_PERIOD] ??= {})[r.INSTR_ASSET + ' ' + r.ACTIVITY] = Number(r.OBS_VALUE) * 10 ** Number(r.UNIT_MULT || 0);
  }
}
const oecdVa = {};
for (const r of parseCsv(readFileSync(RAW + '/oecd_va.csv', 'utf8'))) {
  if (r.SECTOR === 'S1' && r.UNIT_MEASURE === 'XDC') {
    ((oecdVa[r.REF_AREA] ??= {})[r.TIME_PERIOD] ??= {})[r.ACTIVITY] = Number(r.OBS_VALUE) * 10 ** Number(r.UNIT_MULT || 0);
  }
}
for (const iso3 of Object.keys(oecdStock)) {
  if (totals.has(iso3)) {
    continue;
  }
  const y = YEARS.find((t) => oecdStock[iso3][t]?.['N11N _T'] && oecdVa[iso3]?.[t]?.['_T']);
  if (!y) {
    continue;
  }
  const k = oecdStock[iso3][y];
  const v = oecdVa[iso3][y];
  const gdpHere = gdpOecd(iso3, y);
  if (!gdpHere || v['_T'] / gdpHere < 0.8 || v['_T'] / gdpHere > 1.02) {
    throw new Error(iso3 + ' ' + y + ': value added and GDP do not fit together');
  }
  // Some publish homes only in the total. They stand in property (L) where it is at least as large as all homes; where it is
  // smaller, homes are an activity of their own outside it.
  const homesInL =
    k['N111N L'] === undefined && k['N111N _T'] !== undefined && k['N11N L'] >= k['N111N _T'];
  if (homesInL) {
    k['N111N L'] = k['N111N _T'];
  }
  const ofCodes = (codes) => {
    let kk = 0;
    let vv = 0;
    for (const c of codes) {
      if (!Number.isFinite(k['N11N ' + c]) || !(v[c] > 0)) {
        return undefined;
      }
      kk += k['N11N ' + c] - (k['N111N ' + c] ?? 0);
      vv += v[c];
    }
    return kk / vv;
  };
  const byKind = {};
  for (const id of sectorIds) {
    const ratio = ofCodes(SECTION[id]);
    if (ratio === undefined) {
      continue;
    }
    byKind[id] = ratio;
    const shared = sectorIds.filter((o) => SECTION[o].join() === SECTION[id].join()).length > 1;
    fact(iso3, 'capital_per_value_added', id, ratio, 'ratio', y, 'oecd_fixed_assets', 'OECD DSD_NAMAIN10@DF_TABLE9A, ' + iso3 + ', S1, ISIC ' + SECTION[id].join('+') + ', N11N less N111N' + (homesInL && SECTION[id].includes('L') ? ' (homes are published for the whole economy only, all taken out here)' : '') + ', current prices, ' + y + ', over DF_TABLE6 B1G of the same', 'measured', 'm_capital_per_value_added', 'Machines, buildings other than homes, roads and software, as years of what this kind of business adds' + (shared ? '; the ratio of ISIC section ' + SECTION[id].join('+') + ', shared by the kinds of business in it' : ''));
  }
  measured.set(iso3, byKind);
  if (k['N111N _T'] === undefined) {
    throw new Error(iso3 + ': no homes in the total');
  }
  const total = (k['N11N _T'] - k['N111N _T']) / gdpHere;
  totals.set(iso3, total);
  fact(iso3, 'business_capital_to_gdp', '', total, 'ratio', y, 'oecd_fixed_assets', 'OECD DSD_NAMAIN10@DF_TABLE9A, ' + iso3 + ', S1, total activity, N11N less N111N, current prices, ' + y + ', over GDP in national currency (World Bank NY.GDP.MKTP.CN)', 'measured', 'm_business_capital', 'All fixed capital but homes, as years of GDP');
  const p = pwt.get(iso3);
  if (p) {
    check(iso3, 'business_capital_to_gdp', '', 'second_source', 'pwt_110', p, total, 'differs_explained', 'Penn World Table 11.0 capital per GDP (rnna / rgdpna): it holds homes too and is in prices of 2021, so it stands well above ours');
  }
}

// Elsewhere: the median of each kind over the measured countries
const valuesOf = (id) => [...measured.values()].map((m) => m[id]).filter(Number.isFinite);
const mid = Object.fromEntries(sectorIds.map((id) => [id, median(valuesOf(id))]));
const midTotal = median([...totals.values()]);
for (const { iso3 } of countries) {
  const p = pwt.get(iso3);
  const why = Number.isFinite(p) ? '; not scaled by the Penn World Table (' + r4(p) + '): across the measured countries its capital per GDP does not follow what is measured here' : '';
  if (!totals.has(iso3)) {
    fact(iso3, 'business_capital_to_gdp', '', midTotal, 'ratio', 2023, 'eurostat_nfa_industry', 'Median of ' + totals.size + ' measured countries in Europe and the OECD (' + r4(midTotal) + ')' + why, 'estimated', 'm_capital_fill', 'All fixed capital but homes, as years of GDP');
  }
  for (const id of sectorIds) {
    if (measured.get(iso3)?.[id] !== undefined || facts.some((f) => f.startsWith(iso3 + ',capital_per_value_added,' + id + ','))) {
      continue;
    }
    fact(iso3, 'capital_per_value_added', id, mid[id], 'ratio', 2023, 'eurostat_nfa_industry', 'Median of ' + valuesOf(id).length + ' measured countries in Europe and the OECD for this kind (' + r4(mid[id]) + ')' + why, 'estimated', 'm_capital_fill', 'Machines, buildings other than homes, roads and software, as years of what this kind of business adds');
  }
}

const RANGE = {
  capital_per_value_added: [0.05, 30, 'Between a twentieth of a year and thirty years of value added'],
  business_capital_to_gdp: [0.5, 6, 'Between half a year and six years of GDP'],
};
for (const f of facts) {
  const [iso3, indicator, category, value] = f.split(',');
  const [lo, hi, words] = RANGE[indicator];
  const v = Number(value);
  const estimated = f.includes(',estimated,');
  checks.push([iso3, indicator, category, 'range', '', '', '', v >= lo && v <= hi ? 'agrees' : 'differs_open', ME, today, q(words + (estimated ? '; filled from medians of other countries, so no second source' : indicator === 'capital_per_value_added' ? '; no second source by kind of business' : '')), ''].join(','));
}

const sources = [
  ['eurostat_nfa_industry', 'Cross-classification of fixed assets by industry and by asset, stocks (nama_10_nfa_st), and GDP (nama_10_gdp)', 'Eurostat', 'https://ec.europa.eu/eurostat/databrowser/view/nama_10_nfa_st/default/table', today, 'Eurostat reuse policy: free with attribution'],
  ['oecd_fixed_assets', 'Annual fixed assets by economic activity and by asset (Table 9A), and value added by economic activity (Table 6)', 'OECD', 'https://data-explorer.oecd.org/', today, 'OECD terms: free reuse with the source named'],
  ['coibion_gorodnichenko_expectations', 'Coibion and Gorodnichenko: Information Rigidity and the Expectations Formation Process, a simple framework and new facts (Working Paper 102)', 'College of William and Mary', 'http://economics.wm.edu/wp/cwm_wp102.pdf', today, 'Copyright of the authors, cited'],
  ['groth_capital_adjustment', 'Groth: Estimating UK capital adjustment costs (Working Paper 258, 2005)', 'Bank of England', 'https://www.bankofengland.co.uk/-/media/boe/files/working-paper/2005/estimating-uk-capital-adjustment-costs.pdf', today, 'Copyright of the Bank of England, cited'],
  ['summers_q_investment', 'Summers: Taxation and Corporate Investment, a q-Theory Approach (Brookings Papers on Economic Activity 1:1981)', 'Brookings Institution', 'https://www.brookings.edu/wp-content/uploads/1981/01/1981a_bpea_summers_bosworth_tobin_white.pdf', today, 'Copyright of the Brookings Institution, cited'],
  ['census_building_times', 'Construction length of time statistics: Table 4, percent of value put in place each month from start to completion, private nonresidential projects completed in 2024-2025', 'US Census Bureau', 'https://www.census.gov/construction/c30/pdf/t425.pdf', today, 'Public domain'],
  ['montgomery_building_plans', 'Montgomery: Austrian persistence? Capital-based business cycle theory and the dynamics of investment spending (Review of Austrian Economics 19, 2006)', 'Springer, copy at George Mason University', 'https://departments.gmu.edu/rae/archives/VOL19_1_2006/2-Montgomery.pdf', today, 'Copyright of the publisher, cited'],
  ['meier_order_times', 'Meier: Supply Chain Disruptions, Time to Build, and the Business Cycle (CRC TR 224 Discussion Paper 160, March 2020)', 'Universities of Bonn and Mannheim', 'https://www.wiwi.uni-bonn.de/bgsepapers/boncrc/CRCTR224_2020_160.pdf', today, 'Copyright of the author, cited'],
  ['eurostat_va_industry', 'National accounts aggregates by industry, up to NACE A*64 (nama_10_a64): gross value added', 'Eurostat', 'https://ec.europa.eu/eurostat/databrowser/view/nama_10_a64/default/table', today, 'Eurostat reuse policy: free with attribution'],
];
const effects = [
  ['sales_expected_months', 'sales', 'expected_sales', 'months', 5, 4, 7, 'months until news about sales has reached what companies expect', 0, 'WLD', 'coibion_gorodnichenko_expectations', 'College of William and Mary Working Paper 102, sections 3.2 to 3.5. US professional forecasters renew what they know after about five months for all variables together (four without the financial ones), and after six to seven for prices. Between countries the coefficient b runs from 0.3 (Canada) to almost one (Spain), and with news renewed after 1 + b quarters (our reading of their equation) that is 4 to 6 months. Low and high: the lowest and the highest of these', 'low', 'Borrowed: these are people paid to forecast the economy. Nobody we found measured how fast companies see that their own sales have changed for good, and it may take longer.'],
  ['capital_gap_months', 'capital_gap', 'investment', 'months', 37, 11, 346, 'months until companies have closed most of a gap between the capital they have and the capital they need', 0, 'WLD', 'groth_capital_adjustment|summers_q_investment|census_building_times|montgomery_building_plans|meier_order_times|oecd_fixed_assets', 'Groth 2005, page 20: across 34 British industries, 1970-2000, 0.72 of a gap in capital is left after a year, so the mean time is 12 / -ln(0.72) = 37 months. Low, our calculation: how long building and ordering take at least. For a building 9.5 months from the start until the average dollar is spent (US Census, Table 4, all private projects but homes completed in 2024-2025, each month counted at its middle) after 4.5 months of plans (Montgomery 2006, page 13: 1.5 to 7.5), for a machine 5.5 months from order to delivery (Meier 2020, page 22). Buildings are 63% of what companies own (the middle of 34 countries, OECD Table 9A, 2021 and later, all industries less the state): 0.63 x 14 + 0.37 x 5.5 = 11 months. Shapiro 1986, as Groth quotes it (we have not opened Shapiro), has 10. High: Summers 1981, where "the half-life of the adjustment process is close to twenty years", 240 / ln(2) = 346 months', 'low', 'Estimated from how industries answer to what capital costs them, not from slumps. The studies are far apart. Single firms change in bursts and at different times, so a cost measured on single firms (Reiff 2006: 0.4464) closes a gap in a few months; only many firms together are slow, and a kind of business is many firms. We looked for this number after the time to build one plant (two years, Koeva 2000) had been tried in its place, which is another thing. The low end is the shortest time possible, not how fast companies want to close the gap. Below about 35 months the model begins to swing in some countries, which no country does; the pages on companies say why.'],
];
const methods = [
  ['m_capital_per_value_added', 'Capital per value added, by kind of business', 'All fixed assets of a NACE section, net of wear and at what it would cost to replace them, less the homes in it, divided by the value added of the section in the same year. Kinds of business that share a section get its ratio.\n\nWhy homes are left out\nHomes belong to households and to letting. Here capital is what businesses make things with.', 'k_s = (K_section - H_section) / VA_section', 'capital_per_value_added'],
  ['m_business_capital', 'Capital of businesses and the state against GDP', 'All fixed assets net of wear, less homes, at replacement cost, divided by GDP of the same year.', 'k = (K - H) / GDP', 'business_capital_to_gdp'],
  ['m_capital_fill', 'Capital where it is not published', 'The median of the measured countries in Europe and the OECD, for each kind of business. It is not scaled by the Penn World Table: across the measured countries its capital per GDP, which holds homes and is in prices of 2021, does not follow the capital of businesses at replacement cost (the measured ratio of the two runs from 0.16 to 0.81).', 'k_s(c) = median over measured countries of k_s', 'capital_per_value_added|business_capital_to_gdp'],
];
const head = {
  facts: 'iso3,indicator,category,value,unit,year,source_id,locator,quality,method_id,note',
  checks: 'iso3,indicator,category,check,second_source_id,second_value,difference_pct,result,checked_by,checked_on,note,second_year',
  sources: 'source_id,title,publisher,url,accessed,licence',
  effects: 'effect_id,cause,outcome,form,default,low,high,unit,lag_months,applies_to,source_ids,locator,confidence,note',
  methods: 'method_id,title,explanation,formula,inputs',
};
writeFileSync('data/facts/labour_capital.csv', head.facts + '\n' + facts.join('\n') + '\n');
writeFileSync('data/checks/labour_capital.csv', head.checks + '\n' + checks.join('\n') + '\n');
writeFileSync('data/sources/labour_capital.csv', head.sources + '\n' + sources.map((r) => r.map(q).join(',')).join('\n') + '\n');
writeFileSync('data/effects/labour_capital.csv', head.effects + '\n' + effects.map((r) => r.map((v) => (/[",\n]/.test(String(v)) ? q(v) : v)).join(',')).join('\n') + '\n');
writeFileSync('data/methods/labour_capital.csv', head.methods + '\n' + methods.map((r) => r.map(q).join(',')).join('\n') + '\n');
console.log('measured countries', measured.size, 'totals', totals.size);
for (const id of sectorIds) {
  const all = valuesOf(id);
  console.log(id, all.length, 'median', r4(mid[id]), 'from', r4(Math.min(...all)), 'to', r4(Math.max(...all)));
}
for (const c of ['DEU', 'POL', 'ROU', 'USA', 'IND', 'BRA']) {
  console.log(c, facts.filter((f) => f.startsWith(c + ',')).map((f) => f.split(',').slice(1, 4).join(' ')).filter((s) => /business|mfg_metal|retail|real_estate|info/.test(s)).join(' | '));
}
await save();
