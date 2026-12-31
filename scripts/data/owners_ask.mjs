// What a company has to pay for its money: a safe return after inflation, and what owners and lenders ask on top for the risk.
// See docs/research/owners_ask.md. Run: node scripts/data/owners_ask.mjs. Writes data/{facts,checks,sources,methods}/economy_owners_ask.csv.
import { mkdirSync } from 'node:fs';
import { parseLine } from './lib/csv.mjs';
import { readdirSync, readFileSync, readTable, save, writeTable } from './lib/tables.mjs';
import { curl } from './lib/download.mjs';
import { donors, median } from './lib/fill.mjs';

const RAW = 'data/raw/owners_ask';
const OUT = 'economy_owners_ask.csv';
const today = new Date().toISOString().slice(0, 10);
mkdirSync(RAW, { recursive: true });
const load = (name, url) => {
  curl(['-sSL', '--fail', '-m', '300', '-o', RAW + '/' + name, url]);
  return readFileSync(RAW + '/' + name, 'utf8');
};
const percent = (v) => (v * 100).toFixed(1) + '%';
const places = readTable('data/taxonomy/countries.csv');
const meta = new Map(places.map((c) => [c.iso3, { region: c.region, income: c.income_level }]));

// 1. What owners ask on top of a safe loan, by country, January 2026
const text = (cell) => cell.replace(/<[^>]+>/g, '').replace(/&nbsp;/g, ' ').replace(/&amp;/g, '&').replace(/&ocirc;/g, 'ô').replace(/\s+/g, ' ').trim();
const table = [...load('ctryprem.html', 'https://pages.stern.nyu.edu/~adamodar/New_Home_Page/datafile/ctryprem.html').matchAll(/<tr[^>]*>([\s\S]*?)<\/tr>/gi)].map((row) => [...row[1].matchAll(/<t[dh][^>]*>([\s\S]*?)<\/t[dh]>/gi)].map((cell) => text(cell[1])));
const head = table.find((row) => row[0] === 'Country');
const column = head.indexOf('Equity Risk Premium');
const stateColumn = head.indexOf('Adj. Default Spread');
if (column < 0 || stateColumn < 0) {
  throw new Error('The table has changed: ' + head.join(' | '));
}
const names = new Map([
  ...JSON.parse(load('countries.json', 'https://api.worldbank.org/v2/country?format=json&per_page=400'))[1].map((c) => [c.name.toLowerCase(), c.id]),
  ...places.map((c) => [c.name.toLowerCase(), c.iso3]),
  ...Object.entries({
    'andorra (principality of)': 'AND', brunei: 'BRN', 'cape verde': 'CPV', 'congo (democratic republic of)': 'COD', 'congo (republic of)': 'COG', "côte d'ivoire": 'CIV', gambia: 'GMB', korea: 'KOR', 'korea, d.p.r.': 'PRK',
    laos: 'LAO', macedonia: 'MKD', russia: 'RUS', 'st. maarten': 'SXM', 'st. vincent & the grenadines': 'VCT', swaziland: 'SWZ', turkey: 'TUR', 'yemen, republic': 'YEM',
  }),
]);
const premium = new Map();
const state = new Map();
const rowOf = new Map();
const unknown = [];
for (const row of table.slice(table.indexOf(head) + 1)) {
  if (!/^[\d.]+%$/.test(row[column] ?? '')) {
    continue;
  }
  const iso3 = names.get(row[0].toLowerCase().replace(/ \(updated.*/, ''));
  if (iso3 && meta.has(iso3)) {
    premium.set(iso3, Number.parseFloat(row[column]) / 100);
    state.set(iso3, Number.parseFloat(row[stateColumn]) / 100);
    rowOf.set(iso3, row[0]);
  } else {
    unknown.push(row[0]);
  }
}

// 2. What a safe loan for ten years pays after inflation: the bond of the United States whose value moves with prices, same day
const [bondHead, ...bondDays] = load('us_real_2026.csv', 'https://home.treasury.gov/resource-center/data-chart-center/interest-rates/daily-treasury-rates.csv/2026/all?type=daily_treasury_real_yield_curve&field_tdr_date_value=2026&page&_format=csv').trim().split('\n').map(parseLine);
const DAY = '01/05/2026';
const yieldOf = (day) => Number(day[bondHead.indexOf('10 YR')]) / 100;
const bond = yieldOf(bondDays.find((d) => d[0] === DAY));
/** The author takes the risk that the United States doesn't pay out of the safe return and puts it into the risk. So do we. */
const safe = bond - state.get('USA');

// 3. What lenders ask of a company in the middle on top of what they ask of its state: the spread for the rating Baa2/BBB.
// It is the one in the author's cost of debt for all listed companies outside finance (wacc.html: 5.29%).
const ratings = load('ratings.html', 'https://pages.stern.nyu.edu/~adamodar/New_Home_Page/datafile/ratings.html').replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ');
const company = Number(/Baa2\/BBB ([\d.]+)%/.exec(ratings)?.[1]) / 100;
if (!(company > 0)) {
  throw new Error('The table of ratings has changed');
}

// 4. Tests only: a year's profit over the price of the shares, and what companies in the euro area pay on new loans less inflation
const read = (indicator, keep) => {
  const found = new Map();
  for (const name of readdirSync('data/facts')) {
    if (readFileSync('data/facts/' + name, 'utf8').includes(',' + indicator + ',')) {
      for (const r of readTable('data/facts/' + name)) {
        if (r.indicator === indicator && keep(r)) {
          found.set(r.iso3, Number(r.value));
        }
      }
    }
  }
  return found;
};
const shares = new Map([...read('equity_price_per_profit', (r) => r.quality === 'measured')].map(([c, v]) => [c, 1 / v]));
const expected = read('inflation_expected', () => true);
const loans = new Map([...read('lending_rate_companies', (r) => r.source_id === 'ecb_mir_companies' && r.quality === 'measured')].filter(([c]) => expected.has(c)).map(([c, v]) => [c, (1 + v) / (1 + expected.get(c)) - 1]));

const facts = [];
const checks = [];
const add = (iso3, indicator, value, source_id, locator, quality, method_id, note, check) => {
  facts.push({ iso3, indicator, category: '', value: Number(value.toPrecision(3)), unit: 'share', year: 2026, source_id, locator, quality, method_id, note });
  checks.push({ iso3, indicator, category: '', check: 'range', result: 'no_second_source', checked_by: 'researcher-1', checked_on: today, ...check });
};
/** How far the median of similar places misses the places that we know. */
const misses = (known) => {
  const off = [...known.keys()].map((c) => Math.abs(median(donors(c, known, meta).d.map((x) => x.v)) - known.get(c))).sort((a, b) => a - b);
  return { half: median(off), most: off[Math.floor(off.length * 0.9)], tried: off.length };
};
const tried = (m) => 'Tried on ' + m.tried + ' countries as if we did not know them: half are off by less than ' + (m.half * 100).toFixed(1) + ' points, nine in ten by less than ' + (m.most * 100).toFixed(1);
const missOwners = misses(premium);
const missState = misses(state);
const owners = new Map();
const lenders = new Map();
const TABLE = 'Damodaran, Country Default Spreads and Risk Premiums, January 5, 2026, ';
const against = (total, other, near, source, explained, why) => ({ check: 'second_source', second_source_id: source, second_value: other.toPrecision(3), compared_value: total.toPrecision(3), difference_pct: ((total / other - 1) * 100).toFixed(1), result: Math.abs(total - other) <= near ? 'agrees' : explained ? 'differs_explained' : 'differs_open', note: why });
for (const { iso3 } of places) {
  add(iso3, 'safe_return', safe, 'us_real_bond', 'Ten-year real yield of ' + DAY + ', ' + percent(bond) + ', less ' + percent(state.get('USA')) + ' for the risk of the United States', 'estimated', 'm_safe_return', 'The same everywhere, because money can go to the safest place', { note: 'On ' + bondDays[0][0] + ' the bond paid ' + percent(yieldOf(bondDays[0])) + '. We keep the day of the table with the risks, since the two belong together' });
  const s = shares.get(iso3);
  const l = loans.get(iso3);
  const known = premium.has(iso3);
  const from = known ? null : { owners: donors(iso3, premium, meta), state: donors(iso3, state, meta) };
  const own = known ? premium.get(iso3) : median(from.owners.d.map((x) => x.v));
  const spread = known ? state.get(iso3) : median(from.state.d.map((x) => x.v));
  owners.set(iso3, own);
  lenders.set(iso3, spread + company);
  const quality = known ? 'modelled' : 'estimated';
  add(iso3, 'owners_ask_for_risk', own, 'damodaran_country_risk', known ? TABLE + 'column Equity Risk Premium, row ' + rowOf.get(iso3) : 'Median of ' + from.owners.d.length + ' countries: ' + from.owners.label, quality, known ? 'm_owners_ask_risk' : 'm_fill_median', known ? 'On top of the safe return. From the rating of the state’s debt, so it says more about the country than about its companies' : 'Nobody publishes it for this place',
    known && s ? against(safe + own, s, 0.015, 'damodaran_country_averages', safe + own > s, 'With the safe return, against last year’s profit over the price of the shares, the middle one of all listed companies. That is lower where buyers expect profits to grow') : { note: known ? 'Nobody else publishes it openly for so many countries' : tried(missOwners) });
  add(iso3, 'lenders_ask_for_risk', spread + company, 'damodaran_country_risk', (known ? TABLE + 'column Adj. Default Spread, row ' + rowOf.get(iso3) : 'Median of ' + from.state.d.length + ' countries: ' + from.state.label) + ', ' + percent(spread) + ', plus ' + percent(company) + ' for a company rated Baa2/BBB', 'estimated', 'm_lenders_ask_risk', 'On top of the safe return, for a company in the middle. Small ones pay more',
    l === undefined ? { note: known ? 'No rate on loans to companies alone that we could hold it against' : tried(missState) } : against(safe + spread + company, l, 0.01, 'ecb_mir_companies', false, 'With the safe return, against what companies paid on new loans in 2025 less the inflation expected for the next six years. Ours is higher in all 20 countries of the euro area that we could test. The safe return is an American one for ten years, and we have not shown that this is the whole reason'));
}

const write = (kind, header, rows) => writeTable('data/' + kind + '/' + OUT, header, rows);
write('facts', ['iso3', 'indicator', 'category', 'value', 'unit', 'year', 'source_id', 'locator', 'quality', 'method_id', 'note'], facts);
write('checks', ['iso3', 'indicator', 'category', 'check', 'second_source_id', 'second_value', 'compared_value', 'difference_pct', 'result', 'checked_by', 'checked_on', 'note'], checks);
const NYU = 'Aswath Damodaran (NYU Stern School of Business)';
const RULES = 'quoted for figures; free to pass on: his usage rules (datahistory.html#rules) say he wants the data widely used, with an acknowledgement welcome but not required';
write('sources', ['source_id', 'title', 'publisher', 'url', 'accessed', 'licence'], [
  { source_id: 'damodaran_country_risk', title: 'Country Default Spreads and Risk Premiums, January 2026', publisher: NYU, url: 'https://pages.stern.nyu.edu/~adamodar/New_Home_Page/datafile/ctryprem.html', accessed: today, licence: RULES },
  { source_id: 'damodaran_ratings', title: 'Ratings, Interest Coverage Ratios and Default Spread, January 2026', publisher: NYU, url: 'https://pages.stern.nyu.edu/~adamodar/New_Home_Page/datafile/ratings.html', accessed: today, licence: RULES },
  { source_id: 'us_real_bond', title: 'Daily par real yields of US government bonds that move with prices, 2026', publisher: 'U.S. Department of the Treasury', url: 'https://home.treasury.gov/resource-center/data-chart-center/interest-rates/TextView?type=daily_treasury_real_yield_curve&field_tdr_date_value=2026', accessed: today, licence: 'Public domain (work of the US government)' },
]);
write('methods', ['method_id', 'title', 'explanation', 'formula', 'inputs'], [
  {
    method_id: 'm_safe_return',
    title: 'What a safe loan pays after inflation',
    explanation: `What a bond of the United States for ten years pays above rising prices, less a little because even that state might not pay. We take it on the day of the table with the risks.

It is the same for every country. That assumes two things: owners can take their money elsewhere, and moneys keep their worth once prices are taken into account. The risk of a country is counted once, in what owners and lenders ask on top.`,
    formula: 'safe return = real yield of the bond - extra rate for the risk of the United States',
    inputs: 'safe_return',
  },
  {
    method_id: 'm_owners_ask_risk',
    title: 'What owners ask for the risk',
    explanation: `Who owns a part of a company can lose it, so owners ask for more than a safe loan pays. Aswath Damodaran works out how much. For the largest companies of the United States he takes the price of their shares and the money they are expected to pay out, and looks for the return at which the two fit.

For another country he adds what lenders ask because its state might not pay, times about one and a half, because shares swing more than bonds. It comes from the rating of the state’s debt, so it says more about the country than about its companies.

It counts for the part of a company that its owners paid for. For the part that is borrowed there is what lenders ask.`,
    formula: 'premium = premium of the safest countries + extra rate of the state x how much more shares swing than bonds',
    inputs: 'owners_ask_for_risk',
  },
  {
    method_id: 'm_lenders_ask_risk',
    title: 'What lenders ask a company for the risk',
    explanation: `Two parts. The first is what lenders ask because the state of the country might not pay, from the rating of its debt. The second is what they ask of a company in the middle, with the rating Baa2 or BBB, on top of that. It is measured on bonds of companies in the United States, and we take it for every country.

The rate that companies pay at their bank isn’t used, because in many countries it is published only together with loans to people, or only for the best customers.`,
    formula: 'risk = extra rate of the state + extra rate of a company rated Baa2/BBB',
    inputs: 'lenders_ask_for_risk',
  },
]);
const compare = (mine, other) => {
  const both = [...other.keys()].filter((c) => premium.has(c));
  const gaps = both.map((c) => safe + mine.get(c) - other.get(c));
  const sizes = gaps.map(Math.abs).sort((a, b) => a - b);
  return { tested: both.length, half: percent(median(sizes)), most: percent(sizes[Math.floor(sizes.length * 0.9)]), middle: percent(median(gaps)) };
};
console.log({ countries: premium.size, places: places.length, unknown, bond, safe, company, missOwners, missState, shares: compare(owners, shares), loans: compare(lenders, loans) });
console.log(['USA', 'DEU', 'FRA', 'ITA', 'GBR', 'JPN', 'CHN', 'IND', 'BRA', 'TUR', 'ZAF', 'NGA', 'ARG', 'RUS'].map((c) => c + ' owners ' + percent(safe + owners.get(c)) + ' (' + (shares.has(c) ? percent(shares.get(c)) : '-') + '), lenders ' + percent(safe + lenders.get(c)) + ' (' + (loans.has(c) ? percent(loans.get(c)) : '-') + ')').join('\n'));
await save();
