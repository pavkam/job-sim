// The second look, by somebody who did not enter them, at the money in which states owe their debt (state_debt_in_currency), the goods with one
// world price in a country's trade (world_price_share_exports, world_price_share_imports) and the value added of 17 countries that we take from
// the trade tables of the OECD (sector_value_added). Each is worked out again from its publisher with other code. The value added is also held
// against the accounts of the UN, which gives seven branches for every country. Writes checks, no facts.
// Run: node scripts/data/check_trade_debt.mjs (RESUME=1 reuses the downloads in data/raw/check_trade_debt, DRY=1 writes nothing)
import { existsSync, mkdirSync, readFileSync } from 'node:fs';
import { keep, records } from '../world/records.mjs';
import { readAma } from './lib/ama.mjs';
import { parseLine } from './lib/csv.mjs';
import { curl } from './lib/download.mjs';

const READ = '2026-12-31';
const WHO = 'researcher-2';
const RAW = 'data/raw/check_trade_debt/';
mkdirSync(RAW, { recursive: true });
function get(name, url) {
  if (!(process.env.RESUME === '1' && existsSync(RAW + name))) {
    curl(['-g', '-sS', '-L', '--compressed', '--fail', '--retry', '3', '--max-time', '400', '-o', RAW + name, url]);
  }
  return readFileSync(RAW + name, 'utf8');
}
const WORLD_BANK = 'https://api.worldbank.org/v2/';
const facts = await records('facts');
const checks = [];
const off = [];
const near = (a, b) => Math.abs(a - b) <= 0.0002 || Math.abs(a - b) <= 0.005 * Math.abs(b);
const three = (x) => String(Number(x.toPrecision(4)));
function again(f, value, source, note) {
  const found = Number.isFinite(value);
  const agrees = found && near(Number(f.value), value);
  if (!agrees) {
    off.push([f.indicator, f.iso3, f.category, f.value, found ? value.toFixed(5) : 'not found'].join(' '));
  }
  checks.push({ iso3: f.iso3, indicator: f.indicator, category: f.category, check: 'recalculated', result: agrees ? 'agrees' : 'differs_open', second_source_id: found ? source : '', second_value: found ? three(value) : '', second_year: '', compared_value: '', difference_pct: found && value !== 0 ? (100 * (f.value / value - 1)).toFixed(1) : '', checked_by: WHO, checked_on: READ, note: found ? note : 'We could not find it again at the publisher' });
}

// 1. The money of the state's debt
const DEBT = 'state_debt_in_currency';
const GEO = { BEL: 'BE', BGR: 'BG', CZE: 'CZ', DNK: 'DK', DEU: 'DE', EST: 'EE', IRL: 'IE', GRC: 'EL', ESP: 'ES', FRA: 'FR', HRV: 'HR', ITA: 'IT', CYP: 'CY', LVA: 'LV', LTU: 'LT', LUX: 'LU', HUN: 'HU', MLT: 'MT', NLD: 'NL', AUT: 'AT', POL: 'PL', PRT: 'PT', ROU: 'RO', SVN: 'SI', SVK: 'SK', FIN: 'FI', SWE: 'SE', NOR: 'NO' };
const europe = JSON.parse(get('dcur.json', 'https://ec.europa.eu/eurostat/api/dissemination/statistics/1.0/data/gov_10dd_dcur?format=JSON&lang=EN&sector=S13&na_item=GD&unit=MIO_EUR&sinceTimePeriod=2022'));
const owed = new Map();
const codes = europe.id.map((key) => Object.entries(europe.dimension[key].category.index).sort((a, b) => a[1] - b[1]).map(([code]) => code));
for (const [at, value] of Object.entries(europe.value)) {
  const cell = {};
  let rest = Number(at);
  for (let i = europe.id.length - 1; i >= 0; i--) {
    cell[europe.id[i]] = codes[i][rest % europe.size[i]];
    rest = Math.floor(rest / europe.size[i]);
  }
  owed.set([cell.geo, cell.time, cell.currency].join(' '), value);
}
const bank = {};
for (const code of new Set(facts.filter((f) => f.indicator === DEBT && f.source_id === 'wb_public_debt_currency').flatMap((f) => f.locator.match(/DP\.DOD\.\S+?\.CD/g)))) {
  bank[code] = new Map();
  for (const row of JSON.parse(get(code + '.json', WORLD_BANK + 'sources/20/country/all/series/' + code + '/time/all?format=json&per_page=30000')).source.data) {
    const of = (concept) => row.variable.find((v) => v.concept === concept).id;
    if (row.value !== null) {
      bank[code].set(of('Country') + ' ' + of('Time').replace('YR', ''), row.value);
    }
  }
}
for (const f of facts.filter((x) => x.indicator === DEBT && x.quality !== 'estimated')) {
  const here = facts.filter((x) => x.indicator === DEBT && x.iso3 === f.iso3).map((x) => x.category);
  let part;
  if (f.source_id === 'eurostat_debt_currency') {
    const amount = (currency) => owed.get([GEO[f.iso3], f.year, currency].join(' ')) ?? 0;
    const all = amount('NAC') + amount('FOR');
    const named = { own: amount('NAC'), EUR: amount('EUR') + (f.iso3 === 'BGR' ? amount('NAC') : 0), USD: amount('USD') };
    part = (f.category === 'other' ? all - here.filter((c) => c !== 'other').reduce((sum, c) => sum + named[c], 0) : named[f.category]) / all;
  } else {
    const [home, foreign] = f.locator.match(/DP\.DOD\.\S+?\.CD/g).map((code) => bank[code].get(f.iso3 + ' ' + f.locator.match(/20\d\dQ\d/)[0]));
    part = (f.category === 'other' ? foreign : home) / (home + foreign);
  }
  again(f, part, f.source_id, 'Worked out again from the amounts at the publisher, with other code');
}

// 2. Goods with one world price
const GOOD = { fuel: 'FUEL', metals: 'MMTL', food: 'FOOD' };
const SIDE = { world_price_share_exports: 'TX', world_price_share_imports: 'TM' };
const wdi = {};
function bankSeries(id) {
  wdi[id] ??= new Map(JSON.parse(get(id + '.json', WORLD_BANK + 'country/all/indicator/' + id + '?format=json&per_page=20000&date=2008:2025'))[1].filter((row) => row.value !== null).map((row) => [row.countryiso3code + row.date, row.value]));
  return wdi[id];
}
for (const f of facts.filter((x) => SIDE[x.indicator] && x.quality !== 'estimated')) {
  const all = f.locator.match(/(BX|BM|NE)\.\S+?\.CD/)[0];
  const years = f.locator.split('mean of')[1]?.match(/20\d\d/g) ?? f.locator.match(/20\d\d/g);
  const goods = bankSeries(SIDE[f.indicator] + '.VAL.MRCH.CD.WT');
  const part = years.map((year) => {
    const traded = goods.get(f.iso3 + year);
    return (bankSeries(SIDE[f.indicator] + '.VAL.' + GOOD[f.category] + '.ZS.UN').get(f.iso3 + year) / 100) * (traded / Math.max(traded, bankSeries(all).get(f.iso3 + year)));
  });
  again(f, part.reduce((sum, x) => sum + x, 0) / part.length, f.source_id, 'Worked out again from the series of the World Bank, with other code');
}

// 3. Value added in the 17 countries of the trade tables
const VALUE = 'sector_value_added';
const TRADE = 'oecd_tiva_2026';
const ACTIVITY = {
  agri: 'A', mining: 'B', mfg_food: 'C10T12', mfg_light: 'C13T15 C16T18 C31T33', mfg_process: 'C19 C20_21 C22 C23', mfg_metal: 'C24_25 C28', mfg_elec_veh: 'C26_27 C29_30', utilities: 'D_E', construction: 'F',
  transport: 'H49 H50 H51', logistics: 'H52 H53', info_comms: 'J', real_estate: 'L', admin_support: 'N', public_admin: 'O', education: 'P', arts_sport: 'R', personal_household: 'S T',
};
/** The branches of the UN and our kinds in them. Where they differ (software and publishing) the note says so. */
const BRANCH = {
  va_agri: ['farming, forestry and fishing', ['agri']],
  va_manufacturing: ['manufacturing', ['mfg_food', 'mfg_light', 'mfg_process', 'mfg_metal', 'mfg_elec_veh']],
  mines_and_power: ['mining, power and water', ['mining', 'utilities']],
  va_construction: ['construction', ['construction']],
  va_transport_comms: ['transport and communication', ['transport', 'logistics', 'info_comms']],
};
const lines = get('valu.csv', 'https://sdmx.oecd.org/sti-public/rest/data/OECD.STI.PIE,DSD_TIVA_MAINLV@DF_MAINLV,1.2/VALU......?startPeriod=2022&endPeriod=2022&format=csvfilewithlabels').split(/\r?\n/).filter(Boolean);
const head = parseLine(lines[0].replace(/^\uFEFF/, ''));
const added = new Map();
for (const line of lines.slice(1)) {
  const row = Object.fromEntries(parseLine(line).map((cell, i) => [head[i], cell]));
  if (row.MEASURE === 'VALU' && row.COUNTERPART_AREA === 'W' && row.TIME_PERIOD === '2022' && row.OBS_VALUE !== '') {
    added.set(row.REF_AREA + ' ' + row.ACTIVITY, row.OBS_VALUE * 10 ** Number(row.UNIT_MULT || 0));
  }
}
const gdp = bankSeries('NY.GDP.MKTP.CD');
const un = readAma();
const table = facts.filter((x) => x.indicator === VALUE && x.source_id === TRADE);
const branches = [];
for (const f of table.filter((x) => x.quality !== 'estimated')) {
  // Neither the World Bank nor the UN has figures for Taiwan, so nobody else has looked at its numbers yet
  const whole = gdp.get(f.iso3 + '2022');
  if (whole) {
    again(f, ACTIVITY[f.category].split(' ').reduce((sum, code) => sum + added.get(f.iso3 + ' ' + code), 0) / whole, TRADE, 'Worked out again from the trade tables of the OECD and the GDP of the World Bank, with other code');
  }
  const year = un.get(f.iso3)?.years.get(2022);
  const [branch, [words, kinds]] = Object.entries(BRANCH).find(([, [, list]]) => list.includes(f.category)) ?? [undefined, []];
  if (!branch || !year) {
    continue;
  }
  const theirs = (branch === 'mines_and_power' ? year.va_mining_mfg_utilities - year.va_manufacturing : year[branch]) / year.gdp;
  const ours = kinds.reduce((sum, kind) => sum + Number(table.find((x) => x.iso3 === f.iso3 && x.category === kind).value), 0);
  const agrees = Math.abs(ours - theirs) <= 0.02;
  if (kinds[0] === f.category) {
    branches.push({ text: f.iso3 + ' ' + words + ' ' + (100 * ours).toFixed(1) + ' UN ' + (100 * theirs).toFixed(1), agrees });
  }
  const single = kinds.length === 1;
  checks.push({ iso3: f.iso3, indicator: VALUE, category: f.category, check: single ? 'second_source' : 'total', result: agrees ? 'agrees' : 'differs_open', second_source_id: 'un_ama_branches', second_value: three(theirs), second_year: '2022', compared_value: single ? '' : three(ours), difference_pct: theirs > 0 ? (100 * (ours / theirs - 1)).toFixed(1) : '', checked_by: WHO, checked_on: READ,
    note: (single ? 'The UN on ' + words : 'All our kinds of business in ' + words + ' together, against that branch at the UN') + (branch === 'va_transport_comms' ? '. The UN counts publishing and software elsewhere' : '') + (agrees ? '' : '. More than 2 points of GDP apart') });
}
const counted = checks.filter((c) => c.check === 'recalculated');
console.log(counted.length, 'worked out again,', counted.filter((c) => c.result === 'agrees').length, 'agree;', branches.length, 'branches against the UN,', branches.filter((b) => b.agrees).length, 'agree');
console.log(off.slice(0, 40).join('\n'));
console.log(branches.filter((b) => !b.agrees).map((b) => b.text).join('; '));
if (process.env.DRY !== '1') {
  await keep({ by: WHO, mine: () => false, checks });
}
