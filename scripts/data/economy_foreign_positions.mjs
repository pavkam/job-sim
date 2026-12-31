// All that a country owns and owes abroad, and what it earned and paid on it, by kind, over GDP.
// Positions at the end of the year from the IMF's International Investment Position, income of the same year from its
// Balance of Payments. Kinds: direct (direct investment, shares and loans between companies of one group), shares, bonds
// (portfolio), loans (loans, deposits, trade credit: the IMF's "other investment"), reserves (of the central bank), and
// derivatives, which earn no income in these statistics. The category all is the IMF's own total.
// GDP in US dollars from the IMF's World Economic Outlook, else from the World Bank. RESUME=1 uses the saved downloads.
import { mkdirSync } from 'node:fs';
import { toCsv } from './lib/csv.mjs';
import { curl } from './lib/download.mjs';
import { existsSync, readFileSync, readTable, save, writeFileSync } from './lib/tables.mjs';

const RAW = 'data/raw/positions';
const READ = '2026-12-30';
const UA = 'Mozilla/5.0 (X11; Linux x86_64) research-data-reader';
const API = 'https://api.imf.org/external/sdmx/2.1/data/';
mkdirSync(RAW, { recursive: true });
const get = (name, path) => {
  const to = RAW + '/' + name;
  if (process.env.RESUME !== '1' || !existsSync(to)) {
    curl(['-s', '-f', '-L', '-m', '900', '-A', UA, '-H', 'Accept: application/vnd.sdmx.data+csv;version=1.0.0', '-o', to, API + path]);
  }
  return readFileSync(to, 'utf8').split('\n').slice(1).map((l) => l.split(',')).filter((c) => c[0]?.startsWith('IMF.'));
};
// kind: [position, income]
const KINDS = {
  all: ['IIP', '_T_F_D4P'],
  direct: ['D', 'D_F_D4P'],
  shares: ['P_F5_MV', 'P_F5_D4S'],
  bonds: ['P_F3_MV', 'P_F3_D41'],
  loans: ['O', 'O_F_D4P'],
  reserves: ['R', 'R_F_D4P'],
  derivatives: ['F_F7_T', ''],
};
const positions = Object.values(KINDS).map((k) => k[0]).join('+');
const incomes = Object.values(KINDS).map((k) => k[1]).filter(Boolean).join('+');
const read = (rows) => {
  const out = new Map();
  for (const [, iso3, entry, item, , , year, value] of rows) {
    if (value !== '' && Number.isFinite(Number(value))) {
      out.set([iso3, entry, item, year].join('|'), Number(value));
    }
  }
  return out;
};
const stock = read(get('iip_by_kind.csv', 'IMF.STA,IIP/*.A_P+L_P.' + positions + '.USD.A?startPeriod=2022'));
const flow = read(get('bop_by_kind.csv', 'IMF.STA,BOP/*.CD_T+DB_T.' + incomes + '.USD.A?startPeriod=2022'));
const gdp = new Map(); // World Bank first, so that the IMF's figure stands where both have one
for (const f of ['economy', 'economy_taiwan']) {
  readTable('data/facts/' + f + '.csv').filter((r) => r.indicator === 'gdp').forEach((r) => gdp.set(r.iso3 + '|' + r.year, Number(r.value)));
}
for (const [, iso3, , , year, value] of get('weo_gdp.csv', 'IMF.RES,WEO/*.NGDPD.A?startPeriod=2022&endPeriod=2025')) {
  if (Number(value) > 0) {
    gdp.set(iso3 + '|' + year, Number(value));
  }
}

const facts = [];
const checks = [];
const CHK = { checked_by: 'researcher-3', checked_on: READ, second_source_id: '', second_value: '', difference_pct: '' };
const sig = (x) => Number(x.toPrecision(4));
const pct = (x) => (100 * x).toFixed(1) + '%';
const HUB = new Set(['LUX', 'NLD', 'IRL', 'CYP', 'MLT', 'BMU', 'CYM', 'CUW', 'MUS', 'HKG', 'SGP', 'CHE', 'BEL', 'HUN', 'BHS', 'PAN', 'GBR']);
const SIDES = {
  foreign_assets_share_gdp: { entry: 'A_P', from: stock, at: 0, flow: 'IIP', word: 'owns abroad', method: 'm_foreign_position' },
  foreign_liabilities_share_gdp: { entry: 'L_P', from: stock, at: 0, flow: 'IIP', word: 'owes abroad', method: 'm_foreign_position' },
  investment_income_received_share_gdp: { entry: 'CD_T', from: flow, at: 1, flow: 'BOP', word: 'earned abroad', method: 'm_foreign_income' },
  investment_income_paid_share_gdp: { entry: 'DB_T', from: flow, at: 1, flow: 'BOP', word: 'paid abroad', method: 'm_foreign_income' },
};
const countries = readTable('data/taxonomy/countries.csv').map((c) => c.iso3).sort();
const seen = new Map();
const lost = [];
for (const iso3 of countries) {
  // One year for all four sides where there is one, so that income can be set against what earned it.
  const has = (year, side) => side.from.has([iso3, side.entry, KINDS.all[side.at], year].join('|'));
  const newest = (sides) => ['2025', '2024', '2023', '2022'].find((y) => gdp.has(iso3 + '|' + y) && sides.every((s) => has(y, s)));
  const sides = Object.values(SIDES);
  const together = newest(sides);
  if (!together) {
    lost.push(iso3);
  }
  for (const [indicator, side] of Object.entries(SIDES)) {
    // Some countries report only what they own and owe, or only the income.
    const year = together ?? newest(sides.filter((s) => s.from === side.from));
    if (!year) {
      continue;
    }
    const g = gdp.get(iso3 + '|' + year);
    const value = (kind) => (KINDS[kind][side.at] ? side.from.get([iso3, side.entry, KINDS[kind][side.at], year].join('|')) : undefined);
    const kinds = Object.keys(KINDS).filter((k) => k !== 'all' && value(k) !== undefined);
    const all = value('all');
    const left = all - kinds.reduce((a, k) => a + value(k), 0);
    const fits = Math.abs(left) <= Math.max(0.01 * Math.abs(all), 0.001 * g);
    for (const kind of ['all', ...kinds]) {
      const v = value(kind) / g;
      seen.set([iso3, indicator, kind].join('|'), v);
      facts.push({ iso3, indicator, category: kind, value: sig(v), unit: 'share_of_gdp', year, source_id: side.flow === 'IIP' ? 'imf_iip_kinds' : 'imf_bop_income', quality: 'measured', method_id: side.method,
        locator: 'IMF ' + side.flow + ', ' + iso3 + ', ' + side.entry + ', ' + KINDS[kind][side.at] + ', US dollars, ' + year,
        note: [kind === 'all' && !fits ? 'The kinds given leave ' + pct(left / g) + ' of GDP without a name.' : '', kind === 'all' && HUB.has(iso3) ? 'A financial centre: much of this belongs to companies and funds that only pass money through.' : '', value(kind) < 0 ? 'Below zero, as losses or loans the other way round are taken off.' : ''].filter(Boolean).join(' ') });
      checks.push({ iso3, indicator, category: kind, ...CHK, check: 'total', result: fits ? 'agrees' : 'differs_explained', note: fits ? 'The kinds add up to the total of the IMF.' : 'The kinds leave ' + pct(left / g) + ' of GDP: the country does not tell the IMF everything by kind.' });
    }
  }
}

// Nobody earns more than a quarter of what a holding is worth, year after year. Where the books say so, one side is not whole.
const PAIRS = [['foreign_assets_share_gdp', 'investment_income_received_share_gdp'], ['foreign_liabilities_share_gdp', 'investment_income_paid_share_gdp']];
const strange = new Set();
for (const [held, income] of PAIRS) {
  for (const iso3 of countries) {
    for (const kind of Object.keys(KINDS)) {
      const [h, i] = [seen.get([iso3, held, kind].join('|')), seen.get([iso3, income, kind].join('|'))];
      if (h !== undefined && i !== undefined && i > 0.005 && i > 0.25 * h) {
        strange.add(iso3);
        checks.push({ iso3, indicator: held, category: kind, ...CHK, checked_by: 'researcher-2', check: 'range', result: iso3 === 'KWT' ? 'differs_explained' : 'differs_open', note: 'The income of the year is ' + pct(i / h) + ' of what is held. Above a quarter, so the holding is counted too low, for example at what was once paid for it, or a part of it is missing.' + (iso3 === 'KWT' ? ' Here it is the state fund, and we reckon it back.' : '') });
      }
    }
  }
}
// Kuwait counts what its state fund earns abroad, but not what the fund owns. So we reckon back from the income, with the middle return of the other places.
const MISSING_FUND = 'KWT';
const [HELD, EARNED] = PAIRS[0];
const factOf = (kind) => facts.find((f) => f.iso3 === MISSING_FUND && f.indicator === HELD && f.category === kind);
const published = seen.get([MISSING_FUND, HELD, 'all'].join('|'));
let whole = published;
for (const kind of ['shares', 'bonds']) {
  const returns = countries
    .filter((c) => !strange.has(c) && seen.get([c, HELD, kind].join('|')) > 0.001 && seen.has([c, EARNED, kind].join('|')))
    .map((c) => seen.get([c, EARNED, kind].join('|')) / seen.get([c, HELD, kind].join('|')))
    .sort((a, b) => a - b);
  const middle = returns[Math.floor((returns.length - 1) / 2)];
  const before = seen.get([MISSING_FUND, HELD, kind].join('|'));
  const earned = seen.get([MISSING_FUND, EARNED, kind].join('|'));
  const value = earned / middle;
  whole += value - before;
  Object.assign(factOf(kind), { value: sig(value), quality: 'estimated', method_id: 'm_foreign_reckoned', source_id: 'imf_bop_income', locator: 'IMF BOP, KWT, CD_T, ' + KINDS[kind][1] + ', US dollars, ' + factOf(kind).year + ', over the middle return', note: 'Earned ' + pct(earned) + ' of GDP, at the middle return of ' + returns.length + ' places, ' + pct(middle) + '. The published ' + pct(before) + ' leave out the Kuwait Investment Authority. The fund also stands in swf_assets_share_gdp: never add the two.' });
}
const fund = Number(readTable('data/facts/economy_state_wealth.csv').find((r) => r.iso3 === MISSING_FUND && r.indicator === 'swf_assets_share_gdp').value);
Object.assign(factOf('all'), { value: sig(whole), quality: 'estimated', method_id: 'm_foreign_reckoned', note: 'Published are ' + pct(published) + ' of GDP, without the Kuwait Investment Authority. Shares and bonds are reckoned back from what they earned. The fund also stands in swf_assets_share_gdp: never add the two.' });
const other = published + fund;
checks.push({ iso3: MISSING_FUND, indicator: HELD, category: 'all', ...CHK, checked_by: 'researcher-2', check: 'second_source', second_source_id: 'us_ics_2025', second_value: sig(other), difference_pct: Number((100 * (other / whole - 1)).toFixed(1)), result: Math.abs(other / whole - 1) < 0.1 ? 'agrees' : 'differs_explained', note: 'The published position and the size of the fund as the U.S. State Department gives it, more than 1 trillion dollars, over GDP. That is a floor, of February 2025, and ours is of the end of the year. The middle return may also be lower than what the fund earns, which would make ours too high.' });
console.log('Kuwait', published, '->', sig(whole), 'against', sig(other), '| strange', [...strange].join(' '));

const out = (kind, head, rows) => writeFileSync('data/' + kind + '/economy_foreign_positions.csv', toCsv(head, rows));
out('facts', ['iso3', 'indicator', 'category', 'value', 'unit', 'year', 'source_id', 'locator', 'quality', 'method_id', 'note'], facts);
out('checks', ['iso3', 'indicator', 'category', 'check', 'second_source_id', 'second_value', 'difference_pct', 'result', 'checked_by', 'checked_on', 'note'], checks);
const src = (source_id, title, url) => ({ source_id, title, publisher: 'International Monetary Fund', url, accessed: READ, licence: 'IMF data terms: free to use with attribution' });
out('sources', ['source_id', 'title', 'publisher', 'url', 'accessed', 'licence'], [
  src('imf_iip_kinds', 'International Investment Position, assets and liabilities by kind, US dollars, end of year', API + 'IMF.STA,IIP/'),
  src('imf_bop_income', 'Balance of Payments, investment income by kind, US dollars, annual', API + 'IMF.STA,BOP/'),
]);
out('methods', ['method_id', 'title', 'explanation', 'formula', 'inputs'], [
  { method_id: 'm_foreign_position', title: 'What a country owns and owes abroad', explanation: 'Each country tells the IMF what its people, companies, banks and state own in other countries at the end of the year, and what the rest of the world owns in it, at market value where there is one. We divide it by what the country makes in a year.\n\nDirect investment is a company or a lasting stake in one. Shares and bonds are holdings without a say in the company. Loans include deposits in banks abroad and unpaid bills. Reserves are what the central bank keeps.', formula: 'position at the end of the year / GDP', inputs: Object.keys(SIDES).slice(0, 2).join(';') },
  { method_id: 'm_foreign_income', title: 'What a country earns and pays on it', explanation: "Interest, dividends and profits that came in from abroad in the year, or went out, by the kind of holding that earned them, divided by GDP. Profits that a company keeps count as paid to its owner and invested again. Set against what is owned, it gives the return.", formula: 'investment income of the year / GDP', inputs: Object.keys(SIDES).slice(2).join(';') },
  { method_id: 'm_foreign_reckoned', title: 'What Kuwait owns abroad, with its state fund', explanation: 'Kuwait tells the IMF what it earns abroad, with the income of its state fund, the Kuwait Investment Authority. What the fund owns is not in what the country reports, since the law forbids to say how much it has. So in the books the country would earn more on its shares in a year than they are worth.\n\nWe turn it round. We take what Kuwait earned on shares and on bonds and divide it by the return that the middle one of all other places earned on the same kind. Loans, reserves and stakes in companies stay as published.\n\nThe result is about a fifth above the published property and the size of the fund taken together. The U.S. State Department gives that size only as "more than 1 trillion dollars", early in the year. If the fund earns more than the middle place on what it owns, our number is too high.', formula: 'income of the year / middle return of the other places', inputs: 'investment_income_received_share_gdp;foreign_assets_share_gdp' },
]);
const show = (iso3) => iso3 + ' ' + Object.keys(SIDES).map((s) => (seen.get(iso3 + '|' + s + '|all') ?? NaN).toFixed(3)).join('/');
console.log(facts.length, 'facts,', new Set(facts.map((f) => f.iso3)).size, 'countries;', checks.filter((c) => c.category === 'all' && c.result !== 'agrees').length, 'totals of', checks.filter((c) => c.category === 'all').length, 'leave a rest');
console.log(['USA', 'DEU', 'ROU', 'NOR', 'BRA', 'CHN', 'JPN', 'IRL', 'LUX', 'IND', 'NGA'].map(show).join(' | '));
console.log('only one side or nothing', lost.map((c) => c + (seen.has(c + '|foreign_assets_share_gdp|all') ? ' positions' : seen.has(c + '|investment_income_paid_share_gdp|all') ? ' income' : '')).join(', '));
await save();
