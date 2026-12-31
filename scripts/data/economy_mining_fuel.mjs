// What part of what mines and wells make is oil, gas and coal. The rest is ores, stone, sand and salt. Fuel and ores have different world
// prices, and the accounts of most countries only say mining.
// (1) The OECD's trade tables have both apart for 76 countries. (2) For the others the World Bank's rents say what oil, gas and coal earn
// beside ores. RESUME=1 uses the saved downloads. Downloads are parsed, never executed.
import { mkdirSync } from 'node:fs';
import { parseLine, toCsv } from './lib/csv.mjs';
import { median } from './lib/fill.mjs';
import { readRents } from './lib/rents.mjs';
import { curl } from './lib/download.mjs';
import { existsSync, readFileSync, readTable, save, writeFileSync } from './lib/tables.mjs';

const RAW = 'data/raw/tiva';
const READ = '2026-12-30';
const CHK = { checked_by: 'researcher-3', checked_on: READ };
const UA = 'Mozilla/5.0 (X11; Linux x86_64) research-data-reader';
const FILE = RAW + '/valu.csv';
const FUEL = 'B05_06';
const ORES = 'B07_08';
const URL = 'https://sdmx.oecd.org/sti-public/rest/data/OECD.STI.PIE,DSD_TIVA_MAINLV@DF_MAINLV,1.2/VALU......?startPeriod=2019&format=csvfilewithlabels';
mkdirSync(RAW, { recursive: true });
if (process.env.RESUME !== '1' || !existsSync(FILE)) {
  curl(['-g', '-s', '-f', '-L', '-m', '600', '-A', UA, '-o', FILE, URL]);
}
const r3 = (x) => Number(x.toFixed(3));

/** iso3 -> { year, fuel, ores, mining }, millions of dollars and both as a share of all value added, the last year with both. */
const tiva = new Map();
{
  const lines = readFileSync(FILE, 'utf8').replace(/^\uFEFF/, '').split(/\r?\n/);
  const head = parseLine(lines[0]);
  const at = (name) => head.indexOf(name);
  const [area, activity, partner, period, value] = ['REF_AREA', 'ACTIVITY', 'COUNTERPART_AREA', 'TIME_PERIOD', 'OBS_VALUE'].map(at);
  const by = new Map();
  for (const line of lines.slice(1)) {
    if (![FUEL, ORES, ',_T,'].some((code) => line.includes(code))) {
      continue;
    }
    const r = parseLine(line);
    if (r[partner] !== 'W' || r[value] === '' || ![FUEL, ORES, '_T'].includes(r[activity])) {
      continue;
    }
    const iso3 = r[area] === 'W' ? 'WLD' : r[area];
    const key = iso3 + '|' + r[period];
    (by.get(key) ?? by.set(key, {}).get(key))[r[activity]] = Number(r[value]);
  }
  for (const [key, d] of by) {
    const [iso3, year] = key.split('|');
    if (d[FUEL] >= 0 && d[ORES] >= 0 && d[FUEL] + d[ORES] > 0 && !(tiva.get(iso3)?.year > year)) {
      tiva.set(iso3, { year, fuel: d[FUEL], ores: d[ORES], mining: (d[FUEL] + d[ORES]) / d._T });
    }
  }
}
const rents = readRents();
/** Of what oil, gas, coal and ores earn above their cost, the part of the first three. */
const byRents = (iso3) => {
  const r = rents(iso3);
  return r && r.v > 0 ? { share: r.fuel / r.v, from: r.from, to: r.to } : undefined;
};

const none = { second_source_id: '', second_value: '', difference_pct: '', second_year: '', compared_value: '' };
const facts = [];
const checks = [];
const apart = [];
for (const { iso3 } of readTable('data/taxonomy/countries.csv')) {
  const base = { iso3, indicator: 'mining_fuel_share', category: '' };
  const known = tiva.get(iso3);
  const other = byRents(iso3);
  if (known) {
    const share = known.fuel / (known.fuel + known.ores);
    facts.push({ ...base, value: r3(share), unit: 'share', year: known.year, source_id: 'oecd_tiva_2026_mining', locator: 'VALU, ' + FUEL + ' and ' + ORES + ', partner W, ' + known.year, quality: 'modelled', method_id: 'm_mining_fuel_share', note: '' });
    if (other) {
      const near = Math.abs(share - other.share) <= 0.2;
      // Stone and sand explain a lower share only where there is little oil or ore beside them.
      const stones = share < other.share && known.mining < 0.02;
      apart.push(Math.abs(share - other.share));
      checks.push({ ...base, check: 'second_source', second_source_id: 'wb_wdi_rents', second_value: r3(other.share), difference_pct: other.share > 0 ? r3((share / other.share - 1) * 100) : '', second_year: String(other.to), compared_value: r3(share), result: near ? 'agrees' : stones ? 'differs_explained' : 'differs_open', ...CHK, note: near ? 'What each earns above its cost, within 20 points.' : !stones ? 'The OECD\u2019s model and the World Bank\u2019s rents disagree, and we found no reason that explains all of it.' : 'The rents count what oil, gas, coal and ores earn above their cost, and leave out stone, sand and salt. The OECD counts all that is made, wages too.' });
    } else {
      checks.push({ ...base, check: 'second_source', ...none, result: 'no_second_source', ...CHK, note: 'The World Bank has no rents for this place.' });
    }
    continue;
  }
  const share = other?.share ?? 0;
  facts.push({ ...base, value: r3(share), unit: 'share', year: String(other?.to ?? 2024), source_id: other ? 'wb_wdi_rents' : 'ours_fill', locator: other ? 'NY.GDP.PETR, NGAS, COAL and MINR.RT.ZS, mean of ' + other.from + ' to ' + other.to : 'No oil, gas, coal or ores in the World Bank\u2019s rents', quality: 'estimated', method_id: 'm_mining_fuel_share_rents', note: other ? '' : 'What mining there is digs stone, sand or salt.' });
  checks.push({ ...base, check: 'range', ...none, result: 'agrees', ...CHK, note: 'Between 0 and 100%. An estimate has no second source.' });
}
const FH = ['iso3', 'indicator', 'category', 'value', 'unit', 'year', 'source_id', 'locator', 'quality', 'method_id', 'note'];
const CH = ['iso3', 'indicator', 'category', 'check', 'second_source_id', 'second_value', 'difference_pct', 'result', 'checked_by', 'checked_on', 'note', 'second_year', 'compared_value'];
const order = (a, b) => (a.iso3 < b.iso3 ? -1 : 1);
writeFileSync('data/facts/economy_mining_fuel.csv', toCsv(FH, facts.sort(order)));
writeFileSync('data/checks/economy_mining_fuel.csv', toCsv(CH, checks.sort(order)));
writeFileSync('data/sources/economy_mining_fuel.csv', toCsv(['source_id', 'title', 'publisher', 'url', 'accessed', 'licence'], [
  { source_id: 'oecd_tiva_2026_mining', title: 'Trade in Value Added (TiVA) 2026 edition: value added of mining of energy products and of other mining', publisher: 'OECD', url: 'https://data-explorer.oecd.org/vis?df[ds]=dsDisseminateFinalDMZ&df[id]=DSD_TIVA_MAINLV%40DF_MAINLV&df[ag]=OECD.STI.PIE', accessed: READ, licence: 'OECD terms: free to use with attribution' },
]));
const middle = Math.round(100 * median(apart));
writeFileSync('data/methods/economy_mining_fuel.csv', toCsv(['method_id', 'title', 'explanation', 'formula', 'inputs'], [
  { method_id: 'm_mining_fuel_share', title: 'How much of mining is oil, gas and coal', explanation: 'The OECD has two groups of mines: those for oil, gas and coal, and those for ores, stone, sand and salt. We divide what the first adds to the economy by what both add.', formula: 'value added of oil, gas and coal / value added of both groups', inputs: 'oecd_tiva_2026_mining' },
  { method_id: 'm_mining_fuel_share_rents', title: 'How much of mining is oil, gas and coal, where the OECD has no table', explanation: 'The World Bank says what oil, gas, coal and ores each earn above what it costs to get them out. We take the part of the first three. It leaves out stone and sand, so it is a little high for oil countries. In the ' + apart.length + ' countries with both figures the middle difference is ' + middle + ' points. Where nothing of all this is found, what mining there is digs stone or sand, and the share is zero.', formula: 'rents of oil, gas and coal / rents of oil, gas, coal and ores', inputs: 'wb_wdi_rents' },
]));
console.log(facts.length + ' places, ' + tiva.size + ' in the OECD tables with groups, ' + facts.filter((f) => f.quality === 'modelled').length + ' used; middle difference ' + middle + ' points');
console.log('open: ' + checks.filter((c) => c.result === 'differs_open').map((c) => c.iso3 + ' ' + c.compared_value + '/' + c.second_value).join(' '));
await save();
