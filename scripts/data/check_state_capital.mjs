// The second look, by somebody who did not enter them, at what the state invests (state_investment_share_gdp), the capital of business against GDP
// (business_capital_to_gdp), who builders in Europe work for (construction_share_by_buyer) and what owners ask for their risk (owners_ask_for_risk).
// Where a second publisher has the number, it is held against that one: Eurostat for what the states of Europe invest, the OECD for Europe's
// capital. Both get it from the same statistical offices, so this checks our reading more than the truth. The rest is worked out again.
// Writes checks, no facts.
// Run: node scripts/data/check_state_capital.mjs (RESUME=1 reuses the downloads in data/raw/check_state_capital, DRY=1 writes nothing)
import { existsSync, mkdirSync, readFileSync } from 'node:fs';
import { keep, records } from '../world/records.mjs';
import { parseLine } from './lib/csv.mjs';
import { curl } from './lib/download.mjs';

const READ = '2026-12-31';
const WHO = 'researcher-2';
const RAW = 'data/raw/check_state_capital/';
mkdirSync(RAW, { recursive: true });
function get(name, url) {
  if (!(process.env.RESUME === '1' && existsSync(RAW + name))) {
    curl(['-g', '-sS', '-L', '--compressed', '--fail', '--retry', '3', '--max-time', '400', '-o', RAW + name, url]);
  }
  return readFileSync(RAW + name, 'utf8');
}
const GEO = { ALB: 'AL', AUT: 'AT', BEL: 'BE', BIH: 'BA', BGR: 'BG', CHE: 'CH', CYP: 'CY', CZE: 'CZ', DEU: 'DE', DNK: 'DK', ESP: 'ES', EST: 'EE', FIN: 'FI', FRA: 'FR', GRC: 'EL', HRV: 'HR', HUN: 'HU', IRL: 'IE', ISL: 'IS', ITA: 'IT', LTU: 'LT', LUX: 'LU', LVA: 'LV', MKD: 'MK', MLT: 'MT', NLD: 'NL', NOR: 'NO', POL: 'PL', PRT: 'PT', ROU: 'RO', SRB: 'RS', SVK: 'SK', SVN: 'SI', SWE: 'SE' };
/** A table of Eurostat as a map from the codes that we name, in our order, to its numbers. */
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
function oecd(name, query) {
  const [head, ...lines] = get(name + '.csv', 'https://sdmx.oecd.org/public/rest/data/OECD.SDD.NAD,' + query + '&format=csvfile').replace(/^\uFEFF/, '').trim().split(/\r?\n/).map(parseLine);
  return lines.map((cells) => Object.fromEntries(head.map((column, i) => [column, cells[i]])));
}
const bank = (code) => new Map(JSON.parse(get(code + '.json', 'https://api.worldbank.org/v2/country/all/indicator/' + code + '?format=json&per_page=20000&date=2013:2025'))[1].filter((row) => row.value !== null).map((row) => [row.countryiso3code + row.date, row.value]));

const facts = (await records('facts')).filter((f) => f.quality !== 'estimated');
const checks = [];
const tally = {};
const open = [];
/** Holds a number of ours against another: `room` is how far apart the two may be. */
function look(f, value, { check, source, note, room }) {
  if (!Number.isFinite(value)) {
    tally[f.indicator + ' not found'] = [...(tally[f.indicator + ' not found'] ?? []), f.iso3];
    return;
  }
  const agrees = Math.abs(f.value - value) <= room;
  tally[f.indicator + ' ' + check] ??= [0, 0];
  tally[f.indicator + ' ' + check][agrees ? 0 : 1] += 1;
  if (!agrees) {
    open.push([f.indicator, f.iso3, f.category, f.value, 'against', value.toPrecision(4)].join(' '));
  }
  checks.push({ iso3: f.iso3, indicator: f.indicator, category: f.category, check, result: agrees ? 'agrees' : 'differs_open', second_source_id: source, second_value: String(Number(value.toPrecision(4))), second_year: check === 'second_source' ? f.year : '', compared_value: '', difference_pct: value === 0 ? '' : (100 * (f.value / value - 1)).toFixed(1), checked_by: WHO, checked_on: READ, note });
}

// 1. What the state invests
const gdp = bank('NY.GDP.MKTP.CN');
const [investment, owners] = [bank('NE.GDI.FTOT.ZS'), bank('NE.GDI.FPRV.ZS')];
const spent = new Map(oecd('table12', 'DSD_NASEC10@DF_TABLE12_EXP,/A..S13...P51G.......?startPeriod=2015').filter((row) => row.OBS_VALUE !== '' && row.PRICE_BASE === 'V' && row.UNIT_MEASURE === 'XDC').map((row) => [row.REF_AREA + row.TIME_PERIOD, row.OBS_VALUE * 10 ** row.UNIT_MULT]));
const europe = eurostat('gov', 'gov_10a_main?format=JSON&lang=EN&sector=S13&na_item=P51G&unit=PC_GDP&sinceTimePeriod=2022', ['geo', 'time']);
for (const f of facts.filter((x) => x.indicator === 'state_investment_share_gdp')) {
  const at = f.iso3 + f.year;
  const other = europe.get(GEO[f.iso3] + ' ' + f.year);
  if (f.source_id === 'wb_investment_by_owner') {
    look(f, (investment.get(at) - owners.get(at)) / 100, { check: 'recalculated', source: f.source_id, room: 0.0002, note: 'Worked out again from the two series of the World Bank, with other code' });
  } else if (other === undefined) {
    look(f, spent.get(at) / gdp.get(at), { check: 'recalculated', source: f.source_id, room: 0.0002, note: 'Worked out again from the table of the OECD and the GDP of the World Bank, with other code' });
  } else {
    look(f, other / 100, { check: 'second_source', source: 'eurostat_gov_10a_main', room: 0.002, note: 'Eurostat, investment of general government in percent of GDP. It gets it from the same statistical office' });
  }
}

// 2. The capital of business
const THOUSAND_TOO_MUCH = new Set(['ISL']);
const stock = new Map(oecd('stock', 'DSD_NAMAIN10@DF_TABLE9A,/A....LE.N11N+N111N....V..?startPeriod=2020').filter((row) => row.OBS_VALUE !== '' && row.UNIT_MEASURE === 'XDC' && row.ACTIVITY === '_T').map((row) => [[row.REF_AREA, row.TIME_PERIOD, row.INSTR_ASSET].join(' '), (row.OBS_VALUE * 10 ** row.UNIT_MULT) / (THOUSAND_TOO_MUCH.has(row.REF_AREA) ? 1000 : 1)]));
for (const f of facts.filter((x) => x.indicator === 'business_capital_to_gdp')) {
  const value = (stock.get([f.iso3, f.year, 'N11N'].join(' ')) - stock.get([f.iso3, f.year, 'N111N'].join(' '))) / gdp.get(f.iso3 + f.year);
  const ours = f.source_id === 'oecd_fixed_assets';
  look(f, value, { check: ours ? 'recalculated' : 'second_source', source: ours ? f.source_id : 'oecd_accounts_by_industry', room: (ours ? 0.005 : 0.05) * f.value, note: ours ? 'Worked out again from the table of the OECD, with other code' : 'Fixed assets less homes at the OECD, over the GDP of the World Bank. Both get it from the same statistical office' });
}

// 3. Who builders in Europe work for
const built = eurostat('built', 'nama_10_a64_p5?format=JSON&lang=EN&unit=CP_MNAC&na_item=P51G&asset10=N111G&asset10=N112G&nace_r2=TOTAL&nace_r2=O&nace_r2=P&nace_r2=Q&time=2022&time=2023', ['geo', 'time', 'asset10', 'nace_r2']);
for (const f of facts.filter((x) => x.indicator === 'construction_share_by_buyer' && x.source_id === 'eurostat_nama_a64_p5')) {
  const amount = (asset, who) => built.get([GEO[f.iso3], f.year, asset, who].join(' '));
  const state = amount('N112G', 'O') + amount('N112G', 'P') + amount('N112G', 'Q');
  look(f, (f.category === 'state' ? state : amount('N112G', 'TOTAL') - state) / (amount('N111G', 'TOTAL') + amount('N112G', 'TOTAL')), { check: 'recalculated', source: f.source_id, room: 0.001, note: 'Worked out again from the table of Eurostat, with other code' });
}

// 4. What owners ask for their risk
const page = get('risk.html', 'https://pages.stern.nyu.edu/~adamodar/New_Home_Page/datafile/ctryprem.html');
const grid = page.split(/<tr[\s>]/i).slice(1).map((row) => row.split(/<td[\s>]/i).slice(1).map((cell) => cell.slice(cell.indexOf('>') + 1).replace(/<[^>]*>/g, '').replaceAll('&nbsp;', ' ').replaceAll('&amp;', '&').replaceAll('&ocirc;', 'ô').replace(/\s+/g, ' ').trim()));
const place = grid.findIndex((row) => row[0] === 'Country');
const column = grid[place].findIndex((cell) => cell === 'Equity Risk Premium');
const asked = new Map(grid.slice(place + 1).filter((row) => /^[\d.]+%$/.test(row[column] ?? '')).map((row) => [row[0], Number.parseFloat(row[column]) / 100]));
for (const f of facts.filter((x) => x.indicator === 'owners_ask_for_risk')) {
  look(f, asked.get(f.locator.split(', row ')[1]), { check: 'source_reread', source: f.source_id, room: 0.00051, note: 'Read again from the table on the page, by the name of the country. From 10% on ours is rounded to a tenth of a point' });
}
console.log(tally);
console.log(open.join('\n'));
if (process.env.DRY !== '1') {
  await keep({ by: WHO, mine: () => false, checks });
}
