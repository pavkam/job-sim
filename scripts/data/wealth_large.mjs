// What households own, by kind, in the large countries outside Europe and the United States. Published: the UK, Japan, Korea, Canada and
// Australia at the OECD, Taiwan and Singapore at their own offices. In ten more the money side is published at the OECD, and the worth of
// homes is a guess, or how shares are split. What owners do when the rate moves (ownersHere.ts) reads everything but homes.
// See docs/research/wealth_large.md.
// Run: node scripts/data/wealth_large.mjs (RESUME=1 reuses the downloads in data/raw/wealth_large, DRY=1 writes nothing)
import { existsSync, mkdirSync, readFileSync } from 'node:fs';
import { keep, records } from '../world/records.mjs';
import { readTable } from './lib/csv.mjs';
import { curl } from './lib/download.mjs';
import { donors, median } from './lib/fill.mjs';
import { readXlsx } from './lib/office.mjs';

const READ = '2026-12-31';
const WHO = 'researcher-2';
const RAW = 'data/raw/wealth_large/';
mkdirSync(RAW, { recursive: true });
function fetched(name, url) {
  if (!(process.env.RESUME === '1' && existsSync(RAW + name))) {
    curl(['-sS', '-L', '--fail', '--max-time', '300', '-o', RAW + name, url]);
  }
  return RAW + name;
}
const sum = (list) => list.reduce((a, b) => a + b, 0);
const percent = (x) => (100 * x).toFixed(0) + '%';
const meta = new Map(readTable('data/taxonomy/countries.csv').map((c) => [c.iso3, { region: c.region, income: c.income_level }]));

// 1. The accounts at the OECD, in national money: country|year -> code -> value
const OECD = 'https://sdmx.oecd.org/public/rest/data/OECD.SDD.NAD,';
const TAIL = '&dimensionAtObservation=AllDimensions&format=csvfile';
const sheets = new Map();
const CODES = 'F+F2+F3+F4+F5+F51+F511+F52+F6+F7+F8';
// The first table doesn't take out what one household owes another, the second does. For households that is next to nothing.
for (const table of ['DF_T720R_A', 'DF_T710R_A']) {
  for (const row of readTable(fetched(table + '.csv', OECD + 'DSD_NASEC20@' + table + ',/A....S1M...A..' + CODES + '..XDC......?startPeriod=2019' + TAIL))) {
    if (row.OBS_VALUE !== '' && ['T', '_Z', '_T'].includes(row.MATURITY) && ['_T', '_Z'].includes(row.CURRENCY_DENOM)) {
      const id = row.REF_AREA + '|' + row.TIME_PERIOD;
      const sheet = sheets.get(id) ?? { table };
      if (sheet.table === table) {
        sheet[row.INSTR_ASSET] = Number(row.OBS_VALUE) * 10 ** Number(row.UNIT_MULT);
        sheets.set(id, sheet);
      }
    }
  }
}
const homes = new Map();
for (const row of readTable(fetched('homes.csv', OECD + 'DSD_NASEC10@DF_TABLE9B,/A..S1M....N111N+N211N......?startPeriod=2019' + TAIL))) {
  if (row.OBS_VALUE !== '' && row.PRICE_BASE === 'V' && row.UNIT_MEASURE === 'XDC') {
    const id = row.REF_AREA + '|' + row.TIME_PERIOD;
    homes.set(id, { ...homes.get(id), [row.INSTR_ASSET]: Number(row.OBS_VALUE) * 10 ** Number(row.UNIT_MULT) });
  }
}
const gdp = new Map(JSON.parse(readFileSync(fetched('gdp.json', 'https://api.worldbank.org/v2/country/all/indicator/NY.GDP.MKTP.CN?format=json&per_page=20000&date=2019:2025'), 'utf8'))[1].filter((r) => r.value !== null).map((r) => [r.countryiso3code + '|' + r.date, r.value]));

// 2. What countries that publish everything say about those that don't
const newest = (iso3, fits) => ['2025', '2024', '2023', '2022', '2021', '2020', '2019'].find((year) => fits(iso3 + '|' + year));
const worth = new Map(); // homes with their land, in years of GDP
const land = new Map(); // homes with their land over the houses alone
const houses = new Map(); // and over the land alone
for (const iso3 of meta.keys()) {
  const year = newest(iso3, (id) => homes.get(id)?.N111N > 0 && homes.get(id).N211N > 0 && gdp.has(id));
  if (year) {
    const home = homes.get(iso3 + '|' + year);
    worth.set(iso3, (home.N111N + home.N211N) / gdp.get(iso3 + '|' + year));
    land.set(iso3, (home.N111N + home.N211N) / home.N111N);
    houses.set(iso3, (home.N111N + home.N211N) / home.N211N);
  }
}
const all = [...sheets.values()];
/** Listed shares as a part of all shares, and with funds as a part of shares and funds together. */
const LISTED = median(all.filter((x) => x.F511 !== undefined && x.F51 > 0).map((x) => x.F511 / x.F51));
const QUOTED = median(all.filter((x) => x.F511 !== undefined && x.F51 > 0 && x.F52 !== undefined).map((x) => (x.F511 + x.F52) / (x.F51 + x.F52)));
const middleOf = (iso3, values) => {
  const { d, label } = donors(iso3, values, meta);
  return { value: median(d.map((x) => x.v)), n: d.length, label };
};
/** How far each guess is off where the answer is known: the middle and nine in ten. */
const tried = (values) => {
  const off = [...values].map(([iso3, v]) => Math.abs(middleOf(iso3, values).value / v - 1)).sort((a, b) => a - b);
  return [median(off), off[Math.floor(off.length * 0.9)]];
};
const [offWorth, offWorthMost] = tried(worth);
const [offLand, offLandMost] = tried(land);
const [offHouses, offHousesMost] = tried(houses);
const span = [...worth.values()].sort((a, b) => a - b);
const [LOW, HIGH] = [0.1, 0.9].map((p) => span[Math.floor(span.length * p)]);

// 3. Each country: six kinds in national money, and what is a guess in it
const KINDS = ['equity_listed', 'business_unlisted', 'housing', 'deposits', 'bonds', 'pensions'];
const MEASURED = ['AUS', 'CAN', 'GBR', 'JPN', 'KOR'];
const GUESSED = ['CHE', 'CHL', 'COL', 'IDN', 'IND', 'IRL', 'ISL', 'ISR', 'NZL', 'RUS'];
const countries = [];
for (const iso3 of [...MEASURED, ...GUESSED]) {
  const known = MEASURED.includes(iso3);
  const isWhole = (id) => sheets.has(id) && gdp.has(id) && [2, 3, 6].every((n) => sheets.get(id)['F' + n] !== undefined);
  const isCounted = (id) => (known ? homes.get(id)?.N111N > 0 && homes.get(id).N211N > 0 : homes.has(id));
  // A year in which something is known of homes, else the newest.
  const year = newest(iso3, (id) => isWhole(id) && isCounted(id)) ?? (known ? undefined : newest(iso3, isWhole));
  if (!year) {
    throw new Error(iso3 + ': no year with all of it');
  }
  const id = iso3 + '|' + year;
  const x = { ...sheets.get(id) };
  // Australia has funds among the shares.
  x.F52 ??= x.F5 - x.F51;
  const made = gdp.get(id);
  const shares = x.F51 === undefined ? x.F5 : x.F51 + x.F52;
  const quoted = x.F51 === undefined ? x.F5 * QUOTED : (x.F511 ?? x.F51 * LISTED) + x.F52;
  const splitWords = x.F511 !== undefined ? '' : x.F51 === undefined ? 'The accounts give all shares and funds in one number. We take ' + percent(QUOTED) + ' as listed shares and funds, the middle of the countries that say' : 'Which shares are listed isn’t published. We take ' + percent(LISTED) + ' of them, the middle of the countries that say';
  const house = homes.get(id) ?? {};
  let home = known ? { value: house.N111N + house.N211N } : undefined;
  if (!known && house.N111N > 0) {
    const { value, n } = middleOf(iso3, land);
    home = { value: house.N111N * value, by: 'land', words: 'Only the houses are published, not the land under them. With land we take ' + value.toFixed(2) + ' times as much, the middle of ' + n + ' countries' };
  } else if (!known && house.N211N > 0) {
    const { value, n } = middleOf(iso3, houses);
    home = { value: house.N211N * value, by: 'land', words: 'Only the land under homes is published, not the houses. With them we take ' + value.toFixed(2) + ' times as much, the middle of ' + n + ' countries' };
  } else if (!known) {
    const { value, n } = middleOf(iso3, worth);
    home = { value: made * value, by: 'worth', words: 'What homes are worth isn’t published. We take ' + value.toFixed(1) + ' years of what the country makes, the middle of ' + n + ' countries' };
  }
  const amounts = { equity_listed: quoted, business_unlisted: shares - quoted, housing: home.value, deposits: x.F2, bonds: x.F3, pensions: x.F6 };
  const left = x.F - x.F2 - x.F3 - shares - x.F6 - (x.F4 ?? 0) - (x.F7 ?? 0) - (x.F8 ?? 0);
  countries.push({ iso3, year, made, amounts, home, splitWords, left: left / x.F, source: 'oecd_household_accounts', at: 'DSD_NASEC20@' + x.table + ', ' + iso3 + ', S1M, assets, end of ' + year + (homes.has(id) ? '; homes: DSD_NASEC10@DF_TABLE9B' : ''), gdpAt: 'World Bank NY.GDP.MKTP.CN, ' + year });
}

// The files lie on another host than the page that lists them, https://www.stat.gov.tw/cp.aspx?n=2773. Its terms (n=3164) cover both.
// Taiwan: its own office, table 4, in 100 million Taiwan dollars. Land at market prices, as far as the office gives it.
const rows = (await readXlsx(fetched('taiwan.xlsx', 'https://ws.dgbas.gov.tw/001/Upload/463/relfile/10315/2653/' + encodeURIComponent('113表4') + '.xlsx'))).map((r) => r.map((cell) => String(cell ?? '').replace(/\s+/g, '')));
const taiwan = (name) => {
  // Footnotes name the items too, but have no number.
  const value = Number(rows.find((r) => r[0]?.includes(name) && Number(r[3]) > 0)?.[3]);
  if (!(value > 0)) {
    throw new Error('Taiwan: no ' + name);
  }
  return value * 1e8;
};
if (!rows.some((r) => r.join('').includes('民國113年底'))) {
  throw new Error('Taiwan: not the end of 2024');
}
const quarters = JSON.parse(readFileSync(fetched('taiwan_gdp.json', 'https://nstatdb.dgbas.gov.tw/dgbasall/webMain.aspx?sdmx/A018102030/1.1.1.Q&startTime=2024-Q1&endTime=2024-Q4'), 'utf8').replace(/"description":"[\s\S]*?","dimensions"/, '"dimensions"')).data.dataSets[0].series;
const spent = Object.values(quarters).flatMap(({ observations }) => Object.values(observations).map(([v]) => v));
if (spent.length !== 4) {
  throw new Error('Taiwan: not four quarters of GDP');
}
const abroad = taiwan('國外金融性資產負債');
const madeInTaiwan = sum(spent) * 1e6;
countries.push({
  iso3: 'TWN', year: '2024', made: madeInTaiwan, source: 'dgbas_national_wealth', home: {}, splitWords: '',
  amounts: {
    equity_listed: taiwan('上市上櫃公司股權') + taiwan('共同基金'),
    business_unlisted: taiwan('其他企業權益'),
    housing: taiwan('房屋及營建工程') + taiwan('1.建地') + taiwan('2.非建地') + taiwan('住宅、商業及工業區土地'),
    deposits: taiwan('1.通貨') + taiwan('2.活期性存款') + taiwan('3.定期性存款'),
    bonds: taiwan('附條件交易') + taiwan('短期票券') + taiwan('政府債券') + taiwan('國內公司債') + taiwan('金融債券'),
    pensions: taiwan('人壽保險準備') + taiwan('退休基金準備'),
  },
  words: 'What people own abroad, ' + (abroad / madeInTaiwan).toFixed(1) + ' years of what the country makes, is published in one number and left out',
  landWords: 'Land counts at the value that the state sets, raised to market prices as far as the office does so. Farmland is in it',
  at: 'Statistics on national wealth, table 4, households, end of 2024', gdpAt: 'DGBAS National Statistics Database A018102030, 2024',
});

// Singapore: its own office, millions of Singapore dollars, end of the year
const { row: lines } = JSON.parse(readFileSync(fetched('singapore.json', 'https://tablebuilder.singstat.gov.sg/api/table/tabledata/M700981?limit=2000'), 'utf8')).Data;
const singapore = (name) => {
  const value = Number(lines.find((l) => l.rowText.trim() === name)?.columns.find((c) => c.key === '2025 4Q')?.value);
  if (!(value > 0)) {
    throw new Error('Singapore: no ' + name);
  }
  return value * 1e6;
};
countries.push({
  iso3: 'SGP', year: '2025', made: gdp.get('SGP|2025'), source: 'singstat_household_sheet', home: {}, splitWords: '', noBonds: true,
  amounts: {
    equity_listed: singapore('Listed Shares & Securities') + singapore('Unit Trusts & Investment Funds'),
    business_unlisted: singapore('Unlisted Shares & Securities'),
    housing: singapore('Residential Property Assets'),
    deposits: singapore('Currency & Deposits'),
    bonds: 0,
    pensions: singapore('Life Insurance') + singapore('Central Provident Fund (CPF)') + singapore('Pension Funds'),
  },
  at: 'Table M700981, end of 4Q 2025', gdpAt: 'World Bank NY.GDP.MKTP.CN, 2025',
});

const facts = [];
const checks = [];
const G3 = (x) => Number(x.toPrecision(3));
for (const { iso3, year, made, amounts, home, splitWords, noBonds, words, landWords, source, at, gdpAt, left } of countries) {
  const total = sum(Object.values(amounts));
  if (!(made > 0) || !KINDS.every((kind) => amounts[kind] >= 0)) {
    throw new Error(iso3 + ': a part is missing: ' + JSON.stringify(amounts));
  }
  if (Math.abs(left ?? 0) > 0.01) {
    throw new Error(iso3 + ': the kinds don’t add up to all that households own: ' + left);
  }
  const withHomes = (years) => total - amounts.housing + years * made;
  const range = home.by === 'worth' ? 'Between ' + [LOW, HIGH].map((y) => (withHomes(y) / made).toFixed(1)).join(' and ') + ' if homes are worth ' + LOW.toFixed(1) + ' to ' + HIGH.toFixed(1) + ' years' : '';
  const old = Number(year) < 2023 ? 'Nothing newer is published' : '';
  const base = { iso3, year, source_id: source };
  facts.push({ ...base, indicator: 'household_wealth', category: '', value: String(G3(total / made)), unit: 'share_of_gdp', locator: at + ', over ' + gdpAt, quality: home.by ? 'estimated' : 'measured', method_id: home.by ? 'm_wealth_large_homes' : 'm_wealth_large', note: [home.words, range, words, landWords, old, 'Before debts'].filter(Boolean).join('. ') });
  for (const kind of KINDS) {
    const isSplit = splitWords !== '' && ['equity_listed', 'business_unlisted'].includes(kind);
    const guess = home.by ? 'm_wealth_large_homes' : isSplit || (noBonds && kind === 'bonds') ? 'm_wealth_large_split' : undefined;
    const notes = [
      home.words, isSplit ? splitWords : '', kind === 'housing' ? (landWords ?? (home.by ? '' : iso3 === 'SGP' ? 'Flats of the state housing board are in it' : 'With all land of households, also a little that is not under homes')) : '',
      kind === 'equity_listed' ? 'Investment funds are counted here although some hold bonds' : '',
      noBonds && ['bonds', 'equity_listed'].includes(kind) ? 'The office counts bonds together with shares. So nothing stands under bonds, although people own some' : '', old,
    ].filter(Boolean);
    facts.push({ ...base, indicator: 'wealth_by_asset', category: kind, value: String(Number((amounts[kind] / total).toPrecision(4))), unit: 'share', locator: at, quality: guess ? 'estimated' : 'measured', method_id: guess ?? 'm_wealth_large', note: notes.join('. ') });
  }
  const look = { iso3, second_source_id: '', second_value: '', difference_pct: '', second_year: '', compared_value: '', checked_by: WHO, checked_on: READ };
  checks.push({ ...look, indicator: 'wealth_by_asset', category: '', check: 'total', result: 'agrees', note: left === undefined ? 'The six kinds add up to one' : 'The six kinds add up to one, and with loans to others and unpaid bills to all that the accounts say households hold in money' });
  for (const indicator of ['wealth_by_asset', 'household_wealth']) {
    checks.push({ ...look, indicator, category: '', check: 'second_source', result: 'no_second_source', note: 'No second publisher read' });
  }
}
console.log('listed', LISTED.toFixed(3), 'listed and funds', QUOTED.toFixed(3), 'homes known in', worth.size, 'guess of homes off by', percent(offWorth), percent(offWorthMost), 'of land', percent(offLand), percent(offLandMost), 'span', LOW.toFixed(2), HIGH.toFixed(2));
for (const c of countries) {
  const total = sum(Object.values(c.amounts));
  console.log(c.iso3, c.year, 'years of GDP', (total / c.made).toFixed(2), KINDS.map((k) => k + ' ' + (c.amounts[k] / c.made).toFixed(2)).join(', '), c.home.by ?? '', c.splitWords ? 'split' : '');
}
const ways = [
  ['m_wealth_large', 'What households own, by kind, from the accounts of the country', 'We add up six kinds of things that all households of a country own: listed shares with investment funds; other companies; homes with their land; bank deposits and cash; bonds; life insurance and pensions. Each is given as a part of the six together. What they own in all is the sum over what the country makes in the same year.\n\nWhat is left out\nDebts are not taken off. Cars and furniture, loans to others and unpaid bills are not in it.\n\nWhere it comes from\nThe national accounts that countries report to the OECD, or the statistics office of the country itself. All parts are of the end of the same year.', 'part = what is owned of this kind / all six kinds; in all = six kinds / GDP', 's_k = \\frac{A_k}{\\sum_j A_j}, \\quad W = \\frac{\\sum_j A_j}{Y}', 's_k: part of kind k; A_k: what households own of kind k at the end of the year; W: what they own in all, in years of GDP; Y: GDP of that year'],
  ['m_wealth_large_split', 'Shares of households, where listed and other ones stand together', 'The accounts give one number for shares and don’t say which are listed on an exchange. We take ' + percent(LISTED) + ' of them as listed, the middle of the countries that say. Where funds stand in the same number too, we take ' + percent(QUOTED) + ' as listed shares and funds.\n\nWhere bonds stand together with shares, we leave them there and write nothing under bonds.\n\nWhat it touches\nOnly how shares are split between the two kinds. Both together are published.', 'listed = shares x middle of the countries that say', 'A_{\\mathrm{listed}} = \\lambda\\, A_{\\mathrm{shares}}', 'A_listed: listed shares; A_shares: all shares of households; λ: the middle of countries that tell them apart'],
  ['m_wealth_large_homes', 'What households own, where the worth of homes is a guess', 'Money, shares, bonds, insurance and pensions are published. What homes with their land are worth is not.\n\nOnly the houses are published\nWe add the land: the middle of similar countries says how much more a home is worth with it. Tried on the ' + land.size + ' countries that publish both, half are off by less than ' + percent(offLand) + ' and nine in ten by less than ' + percent(offLandMost) + '. Ireland publishes only the land, and there we add the houses in the same way: half are off by less than ' + percent(offHouses) + ', nine in ten by less than ' + percent(offHousesMost) + '.\n\nNothing is published\nWe take the middle of similar countries, in years of what a country makes. Tried on ' + worth.size + ' countries, half are off by less than ' + percent(offWorth) + ' and nine in ten by less than ' + percent(offWorthMost) + '.\n\nWhat it touches\nAll parts move with this guess, because they are parts of the same whole. What people own in money, shares, bonds and pensions, in years of what the country makes, doesn’t: there the guess cancels out.', 'homes = GDP x middle of similar countries, or houses x middle of (houses and land / houses)', 'A_{\\mathrm{homes}} = h\\, Y \\quad \\text{or} \\quad A_{\\mathrm{homes}} = l\\, A_{\\mathrm{houses}}', 'A_homes: homes with their land; Y: GDP; h: the middle of homes over GDP in similar countries; A_houses: the houses without land; l: the middle of what both are worth over the houses'],
];
const sources = [
  { source_id: 'oecd_household_accounts', title: 'Balance sheets of households in national accounts: money, shares, insurance, homes and land', publisher: 'OECD', url: 'https://data-explorer.oecd.org/', accessed: READ, licence: 'OECD terms: free to use with attribution' },
  { source_id: 'dgbas_national_wealth', title: 'Statistics on national wealth, balance sheets by sector, end of 2024', publisher: 'Directorate-General of Budget, Accounting and Statistics, Taiwan', url: 'https://www.stat.gov.tw/cp.aspx?n=2773', accessed: READ, licence: 'Open Government Data License, version 1.0 (Taiwan): free to use with attribution' },
  { source_id: 'singstat_household_sheet', title: 'Household sector balance sheet, end of period, quarterly', publisher: 'Singapore Department of Statistics', url: 'https://tablebuilder.singstat.gov.sg/table/TS/M700981', accessed: READ, licence: 'Singapore Open Data Licence 1.0' },
];
if (process.env.DRY !== '1') {
  const names = new Set(countries.map((c) => c.iso3));
  const taken = (await records('facts')).filter((f) => ['wealth_by_asset', 'household_wealth'].includes(f.indicator) && names.has(f.iso3) && !/^m_wealth_large/.test(f.method_id));
  if (taken.length > 0) {
    throw new Error('Somebody else has figures for ' + [...new Set(taken.map((f) => f.iso3))].join(', '));
  }
  await keep({
    by: WHO, mine: (row) => ['wealth_by_asset', 'household_wealth'].includes(row.indicator) && names.has(row.iso3), facts, checks, sources,
    methods: ways.map(([method_id, title, explanation, formula]) => ({ method_id, title, explanation, formula, inputs: 'wealth_by_asset' })),
    formulas: ways.map(([method_id, , , , formula_tex, where]) => ({ method_id, formula_tex, where, numbers_tex: '', values: '' })),
  });
}
