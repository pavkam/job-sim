// The second look, by somebody who did not enter them, at numbers that come from one series of a publisher: the capital of banks, what companies pay
// for a loan, money sent home by people abroad, the worth of the stock market, state debt held abroad, and what homes are worth and how they wear.
// The World Bank, the ECB and Eurostat are read again with other code, by the codes that each record names. Homes also against the OECD.
// Writes checks, no facts.
// Run: node scripts/data/check_bank_series.mjs (RESUME=1 reuses the downloads in data/raw/check_bank_series, DRY=1 writes nothing)
import { existsSync, mkdirSync, readFileSync } from 'node:fs';
import { keep, records } from '../world/records.mjs';
import { parseLine } from './lib/csv.mjs';
import { curl } from './lib/download.mjs';

const READ = '2026-12-31';
const WHO = 'researcher-2';
const RAW = 'data/raw/check_bank_series/';
mkdirSync(RAW, { recursive: true });
function get(name, url) {
  if (!(process.env.RESUME === '1' && existsSync(RAW + name))) {
    curl(['-g', '-sS', '-L', '--compressed', '--fail', '--retry', '3', '--max-time', '400', '-o', RAW + name, url]);
  }
  return readFileSync(RAW + name, 'utf8');
}
const WORLD_BANK = 'https://api.worldbank.org/v2/';
const read = {};
/** A yearly series of the World Bank: country and year to number. The database on banks (2: indicators, 32: banks) has another address. */
function yearly(code) {
  read[code] ??= new Map(JSON.parse(get(code + '.json', WORLD_BANK + 'country/all/indicator/' + code + '?format=json&per_page=20000&date=2005:2026' + (code.startsWith('GFDD') ? '&source=32' : '')))[1].filter((row) => row.value !== null).map((row) => [row.countryiso3code + row.date, row.value]));
  return read[code];
}
/** A quarterly series of the debt of states. */
function quarterly(code) {
  read[code] ??= new Map(JSON.parse(get(code + '.json', WORLD_BANK + 'sources/20/country/all/series/' + code + '/time/all?format=json&per_page=30000')).source.data.filter((row) => row.value !== null).map((row) => [['Country', 'Time'].map((concept) => row.variable.find((v) => v.concept === concept).id.replace('YR', '')).join(''), row.value]));
  return read[code];
}
const GEO = { AUT: 'AT', BEL: 'BE', BGR: 'BG', CYP: 'CY', CZE: 'CZ', DEU: 'DE', DNK: 'DK', ESP: 'ES', EST: 'EE', FIN: 'FI', FRA: 'FR', GRC: 'EL', HRV: 'HR', HUN: 'HU', IRL: 'IE', ISL: 'IS', ITA: 'IT', LTU: 'LT', LUX: 'LU', LVA: 'LV', MLT: 'MT', NLD: 'NL', NOR: 'NO', POL: 'PL', PRT: 'PT', ROU: 'RO', SVK: 'SK', SVN: 'SI', SWE: 'SE' };
function eurostat(name, query, order) {
  const { id, size, dimension, value } = JSON.parse(get(name + '.json', 'https://ec.europa.eu/eurostat/api/dissemination/statistics/1.0/data/' + query));
  const codes = id.map((key) => Object.entries(dimension[key].category.index).sort((a, b) => a[1] - b[1]).map(([code]) => code));
  return new Map(Object.entries(value).map(([at, amount]) => {
    const cell = {};
    let rest = Number(at);
    for (let i = id.length - 1; i >= 0; i--) {
      cell[id[i]] = codes[i][rest % size[i]];
      rest = Math.floor(rest / size[i]);
    }
    return [order.map((key) => cell[key]).join(' '), amount];
  }));
}
function table(text) {
  const [head, ...lines] = text.replace(/^\uFEFF/, '').trim().split(/\r?\n/).map(parseLine);
  return lines.map((cells) => Object.fromEntries(head.map((column, i) => [column, cells[i]])));
}

const facts = (await records('facts')).filter((f) => f.quality !== 'estimated');
const checks = [];
const tally = {};
const open = [];
function look(f, value, note, { check = 'recalculated', source = f.source_id, room = Math.max(0.00006, 0.006 * Math.abs(f.value)) } = {}) {
  const line = (tally[f.indicator + ' ' + f.source_id + ' ' + check] ??= { agree: 0, apart: 0, missing: [] });
  if (!Number.isFinite(value)) {
    line.missing.push(f.iso3);
    return;
  }
  const agrees = Math.abs(f.value - value) <= room;
  line[agrees ? 'agree' : 'apart'] += 1;
  if (!agrees) {
    open.push([f.indicator, f.iso3, f.year, f.value, 'against', value.toPrecision(4)].join(' '));
  }
  checks.push({ iso3: f.iso3, indicator: f.indicator, category: f.category, check, result: agrees ? 'agrees' : 'differs_open', second_source_id: source, second_value: String(Number(value.toPrecision(4))), second_year: check === 'second_source' ? f.year : '', compared_value: '', difference_pct: value === 0 ? '' : (100 * (f.value / value - 1)).toFixed(1), checked_by: WHO, checked_on: READ, note });
}
const of = (indicator, source) => facts.filter((f) => f.indicator === indicator && f.source_id === source);

const AGAIN = 'Read again from the series of the World Bank, with other code';
for (const [indicator, source, code] of [['bank_capital_to_assets', 'wb_bank_capital', 'FB.BNK.CAPA.ZS'], ['bank_capital_to_risk_assets', 'wb_gfdd_capital', 'GFDD.SI.05'], ['lending_rate_companies', 'wb_lending_rate', 'FR.INR.LEND'], ['remittances_in_share_gdp', 'wb_wdi_2', 'BX.TRF.PWKR.DT.GD.ZS'], ['stock_market_cap_share_gdp', 'wb_wdi_2', 'CM.MKT.LCAP.GD.ZS']]) {
  of(indicator, source).forEach((f) => look(f, yearly(code).get(f.iso3 + f.year) / 100, AGAIN));
}
for (const f of of('remittances_out_share_gdp', 'wb_wdi_2')) {
  look(f, yearly('BM.TRF.PWKR.CD.DT').get(f.iso3 + f.year) / yearly('NY.GDP.MKTP.CD').get(f.iso3 + f.year), 'Worked out again from the two series of the World Bank, with other code');
}
for (const f of of('public_debt_held_abroad', 'wb_qpsd')) {
  const [abroad, home] = [...new Set(f.locator.match(/DP\.DOD\.\S+?\.CD/g))].map((code) => quarterly(code).get(f.iso3 + f.locator.match(/20\d\dQ\d/)[0]));
  look(f, abroad / (abroad + home), 'Worked out again from the two series of the World Bank, with other code');
}
const holders = eurostat('holders', 'gov_10dd_ggd?format=JSON&lang=EN&sector=S13&na_item=GD&unit=MIO_EUR&sinceTimePeriod=2023', ['geo', 'time', 'maturity', 'sector2']);
for (const f of of('public_debt_held_abroad', 'eurostat_gov_10dd_ggd')) {
  const owed = (who) => holders.get([GEO[f.iso3], f.year, 'TOTAL', who].join(' '));
  look(f, owed('S2') / owed('S1_S2'), 'Worked out again from the table of Eurostat, with other code');
}
const months = new Map();
const lending = of('lending_rate_companies', 'ecb_mir_companies');
const asked = [...new Set(lending.map((f) => f.locator.match(/MIR\.(M\.\w\w\.\S+?)[,\s]/)[1]))];
for (const row of table(get('mir.csv', 'https://data-api.ecb.europa.eu/service/data/MIR/M.' + asked.map((key) => key.split('.')[1]).join('+') + '.' + asked[0].split('.').slice(2).join('.') + '?startPeriod=2025-01&endPeriod=2025-12&format=csvdata'))) {
  (months.get(row.KEY) ?? months.set(row.KEY, []).get(row.KEY)).push(Number(row.OBS_VALUE));
}
for (const f of lending) {
  const rates = months.get('MIR.' + f.locator.match(/MIR\.(M\.\w\w\.\S+?)[,\s]/)[1]) ?? [];
  look(f, rates.length === 12 ? rates.reduce((sum, x) => sum + x, 0) / 1200 : undefined, 'The twelve months read again at the ECB, with other code');
}

const NATIONAL = 'format=JSON&lang=EN&sinceTimePeriod=2009';
const worth = eurostat('worth', 'nama_10_nfa_bs?' + NATIONAL + '&unit=CP_MNAC&asset10=N111N&sector=S1', ['geo', 'time']);
const income = eurostat('income', 'nama_10_gdp?' + NATIONAL + '&unit=CP_MNAC&na_item=B1GQ', ['geo', 'time']);
const homes = eurostat('homes', 'nama_10_nfa_st?' + NATIONAL + '&unit=CLV15_MNAC&asset10=N111N&nace_r2=TOTAL', ['geo', 'time']);
const built = eurostat('built', 'nama_10_a64_p5?' + NATIONAL + '&unit=CLV15_MNAC&asset10=N111G&na_item=P51G&nace_r2=TOTAL', ['geo', 'time']);
const gdp = yearly('NY.GDP.MKTP.CN');
const stock = new Map(table(get('stock.csv', 'https://sdmx.oecd.org/public/rest/data/OECD.SDD.NAD,DSD_NAMAIN10@DF_TABLE9A,/A....LE.N11N+N111N....V..?startPeriod=2020&format=csvfile')).filter((row) => row.OBS_VALUE !== '' && row.UNIT_MEASURE === 'XDC' && row.ACTIVITY === '_T' && row.INSTR_ASSET === 'N111N').map((row) => [row.REF_AREA + row.TIME_PERIOD, row.OBS_VALUE * 10 ** row.UNIT_MULT]));
for (const f of of('dwellings_stock', 'eurostat_nfa_dwellings')) {
  const at = GEO[f.iso3] + ' ' + f.year;
  look(f, worth.get(at) / income.get(at), 'Worked out again from the tables of Eurostat, with other code');
  if (f.iso3 !== 'ISL' && stock.has(f.iso3 + f.year)) {
    look(f, stock.get(f.iso3 + f.year) / gdp.get(f.iso3 + f.year), 'Homes at the OECD, over the GDP of the World Bank. Both get it from the same statistical office', { check: 'second_source', source: 'oecd_accounts_by_industry', room: 0.05 * f.value });
  }
}
for (const f of of('dwellings_wear', 'eurostat_nfa_dwellings')) {
  const [, count, last] = f.locator.match(/(\d+) years to (\d{4})/).map(Number);
  const lost = [];
  for (let year = last; year > 2009 && lost.length < count; year--) {
    const [before, after, added] = [homes.get(GEO[f.iso3] + ' ' + (year - 1)), homes.get(GEO[f.iso3] + ' ' + year), built.get(GEO[f.iso3] + ' ' + year)];
    if (before && after && added !== undefined) {
      lost.push((added - after + before) / before);
    }
  }
  look(f, lost.length === count ? lost.reduce((sum, x) => sum + x, 0) / count : undefined, 'Worked out again from the tables of Eurostat, with other code');
}
console.log(Object.entries(tally).map(([id, line]) => id + ': ' + line.agree + ' agree, ' + line.apart + ' apart, not found ' + line.missing.join(' ')).join('\n'));
console.log(open.join('\n'));
if (process.env.DRY !== '1') {
  await keep({ by: WHO, mine: () => false, checks });
}
