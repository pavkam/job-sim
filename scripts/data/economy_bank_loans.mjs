// Which country's banks lent to which country: bank_loans_to, iso3 = the country where the bank stands, category = the borrower's
// country (iso3), and owes_banks_abroad, all that banks abroad lent to a country. US dollars, end of the year.
// From the Bank for International Settlements, Locational Banking Statistics: loans and deposits across borders, all currencies,
// all borrowers (banks, companies, households, states). Bonds that banks hold are not in it: they are in holds_bonds_in.
// 46 countries report. Most publish the pairs. Germany's are public only with bonds, so its loans are shared out by them
// (estimated). Japan and Saudi Arabia keep even the total of loans secret: it is what the total of all lenders leaves (estimated).
// The others publish a total alone, which stands in one row 'other'.
// Pairs below 0.1% of the lender's GDP are in 'other' too. RESUME=1 uses the saved downloads, parsed and never executed.
import { execSync } from 'node:child_process';
import { mkdirSync } from 'node:fs';
import { parseLine, toCsv } from './lib/csv.mjs';
import { curl } from './lib/download.mjs';
import { existsSync, readFileSync, readTable, save, writeFileSync } from './lib/tables.mjs';

const RAW = 'data/raw/bank_claims';
const READ = '2026-12-30';
const UA = 'Mozilla/5.0 (X11; Linux x86_64) research-data-reader';
const BULK = 'https://data.bis.org/static/bulk/WS_LBS_D_PUB_csv_flat.zip';
const QUARTER = '2025-Q4';
const YEAR = '2025';
const FLOOR = 0.001;
mkdirSync(RAW, { recursive: true });

// The table has 18 gigabytes of text, so the lines that count are kept in a small file.
const small = RAW + '/lbs_small.csv';
if (process.env.RESUME !== '1' || !existsSync(small)) {
  const zip = RAW + '/lbs.zip';
  if (process.env.RESUME !== '1' || !existsSync(zip)) {
    curl(['-s', '-f', '-L', '-m', '3000', '-A', UA, '-o', zip, BULK]);
  }
  const keep = [
    "grep -F 'S: Amounts outstanding / Stocks,C: Total claims,'",
    "grep -E ',(A: All instruments|G: [^,]*),TO1: All currencies,A: All currencies \\(=D\\+F\\+U\\),5J: All countries,\"?A: '",
    "grep -F ',N: Cross-border,'",
    "grep -F ',2025-Q4,'",
  ];
  execSync('unzip -p ' + zip + ' | ' + keep.join(' | ') + ' > ' + small, { env: { ...process.env, LC_ALL: 'C' }, shell: '/bin/sh' });
}
const amount = new Map();
for (const l of readFileSync(small, 'utf8').trim().split('\n')) {
  const c = parseLine(l);
  const [instrument, lender, sector, borrower] = [c[6], c[11], c[12], c[13]].map((x) => x.split(': ')[0]);
  // Q: the office does not publish the number
  if (sector === 'A' && c[15] === QUARTER && c[16] !== '' && c[16] !== 'NaN' && !(c[24] ?? '').startsWith('Q')) {
    amount.set([instrument, lender, borrower].join('|'), Number(c[16]) * 1e6);
  }
}
const list = readTable('data/taxonomy/countries.csv').filter((c) => c.iso3 !== 'WLD');
const two = new Map(JSON.parse(readFileSync('data/raw/debt_holders/wb_countries.json', 'utf8'))[1].map((c) => [c.id, c.iso2Code]));
for (const [iso3, code] of Object.entries({ TWN: 'TW', JEY: 'JE', GGY: 'GG' })) {
  two.set(iso3, code);
}
const countries = list.map((c) => ({ iso3: c.iso3, code: two.get(c.iso3) })).filter((c) => c.code);
const gdp = new Map();
for (const f of ['economy', 'economy_taiwan']) {
  readTable('data/facts/' + f + '.csv').filter((r) => r.indicator === 'gdp').forEach((r) => gdp.set(r.iso3, Number(r.value)));
}
const frame = new Map(readTable('data/facts/economy_foreign_positions.csv').filter((r) => r.category === 'loans' && Number(r.value) > 0).map((r) => [r.iso3 + '|' + r.indicator, r]));

const facts = [];
const checks = [];
const CHK = { checked_by: 'researcher-3', checked_on: READ, second_source_id: '', second_value: '', difference_pct: '', second_year: '' };
const sig = (x) => Number(x.toPrecision(4));
const bn = (x) => (x / 1e9).toLocaleString('en', { maximumFractionDigits: 1 }) + ' billion dollars';
const loansOf = (iso3, indicator) => {
  const r = frame.get(iso3 + '|' + indicator);
  return r && gdp.has(iso3) ? { v: Number(r.value) * gdp.get(iso3), year: r.year } : undefined;
};
// What the total of all lenders leaves for those whose own total of loans is secret, shared out by all their claims
const lenders = countries.filter((c) => amount.has('A|' + c.code + '|5J'));
const secret = lenders.filter((c) => !amount.has('G|' + c.code + '|5J'));
const sum = (group, instrument) => group.reduce((a, c) => a + (amount.get(instrument + '|' + c.code + '|5J') ?? 0), 0);
const unsaid = (amount.get('G|5A|5J') - sum(lenders, 'G')) / sum(secret, 'A');
if (!(unsaid > 0 && unsaid < 0.6)) {
  throw new Error('Locational banking statistics: the total leaves a strange rest, ' + unsaid);
}
const report = [];
let pairs = 0;
for (const { iso3, code } of countries) {
  const all = amount.get('A|' + code + '|5J');
  const hidden = !amount.has('G|' + code + '|5J');
  const total = hidden ? all * unsaid : amount.get('G|' + code + '|5J');
  if (!(total > 0)) {
    continue;
  }
  const own = countries.filter((c) => c.iso3 !== iso3 && amount.has(['G', code, c.code].join('|')));
  const withBonds = countries.filter((c) => c.iso3 !== iso3 && amount.has(['A', code, c.code].join('|')));
  const guess = own.length === 0 && withBonds.length > 0 && all > 0;
  const partners = guess ? withBonds : own;
  const value = (c) => (guess ? (amount.get(['A', code, c.code].join('|')) * total) / all : amount.get(['G', code, c.code].join('|')));
  const floor = FLOOR * (gdp.get(iso3) ?? total);
  let named = 0;
  let shown = 0;
  for (const c of partners.filter((x) => value(x) >= floor)) {
    const v = value(c);
    named += v;
    shown++;
    facts.push({ iso3, indicator: 'bank_loans_to', category: c.iso3, value: sig(v), unit: 'usd', year: YEAR, source_id: 'bis_lbs', quality: guess ? 'estimated' : 'measured', method_id: hidden ? 'm_bank_loans_rest' : guess ? 'm_bank_loans_split' : '',
      locator: 'WS_LBS_D_PUB, ' + QUARTER + ', stocks, claims, ' + (guess ? 'all instruments (A) x G / A of all countries' : 'loans and deposits (G)') + ', all currencies, reporting ' + code + ', counterparty ' + c.code + ', all sectors, cross-border',
      note: 'What banks in this country, also branches of foreign banks, lent to or keep with anyone there.' + (guess ? ' The pair is published only together with bonds, so we took the share of loans in the total.' : '') + (hidden ? ' Very unsure: that total is our estimate too, and a country whose bonds these banks like, such as the USA, gets too much.' : '') });
    const whole = amount.get(['A', code, c.code].join('|'));
    checks.push({ iso3, indicator: 'bank_loans_to', category: c.iso3, ...CHK, check: 'total', result: whole === undefined || guess ? 'no_second_source' : v <= whole * 1.001 ? 'agrees' : 'differs_open', note: whole === undefined || guess ? 'No second table by pair is public.' : 'Loans are ' + ((100 * v) / whole).toFixed(0) + '% of all that these banks have there, bonds and the rest with them.' });
  }
  pairs += shown;
  const f = loansOf(iso3, 'foreign_assets_share_gdp');
  facts.push({ iso3, indicator: 'bank_loans_to', category: 'other', value: sig(total - named), unit: 'usd', year: YEAR, source_id: 'bis_lbs', quality: hidden || guess ? 'estimated' : 'measured', method_id: hidden ? 'm_bank_loans_rest' : 'm_bank_loans_other',
    locator: 'WS_LBS_D_PUB, ' + QUARTER + ', stocks, claims, loans and deposits (G), reporting ' + code + ', all countries (5J)' + (shown ? ' less the pairs shown' : '') + (hidden ? '; G of all lenders (5A) less G of the lenders that publish it, shared by A' : ''),
    note: (hidden ? 'The total of loans is our estimate, as this country keeps it secret. ' : '') + (shown ? '' : 'This country publishes only the total, not the borrowers. ') + 'All pairs come to ' + bn(total) + '.' + (f ? ' All loans and deposits abroad of the whole country, not only of banks, are ' + bn(f.v) + ' in the record by kind (' + f.year + ').' : '') });
  checks.push({ iso3, indicator: 'bank_loans_to', category: 'other', ...CHK, check: 'total', result: hidden ? 'no_second_source' : total - named > -0.001 * total ? 'agrees' : 'differs_open', note: hidden ? 'The country keeps its total secret, so there is nothing to compare our estimate with.' : 'With this row the pairs add up to the total that the source gives, ' + bn(total) + '.' });
  report.push(iso3 + ' ' + shown + ' ' + (total / 1e9).toFixed(0) + ' rest ' + ((100 * (total - named)) / total).toFixed(0) + '%' + (guess ? ' est' : ''));
}
let borrowers = 0;
for (const { iso3, code } of countries) {
  const v = amount.get('G|5A|' + code);
  if (v === undefined) {
    continue;
  }
  borrowers++;
  const f = loansOf(iso3, 'foreign_liabilities_share_gdp');
  facts.push({ iso3, indicator: 'owes_banks_abroad', category: '', value: sig(v), unit: 'usd', year: YEAR, source_id: 'bis_lbs', quality: 'measured', method_id: '',
    locator: 'WS_LBS_D_PUB, ' + QUARTER + ', stocks, claims, loans and deposits (G), all reporting countries (5A), counterparty ' + code,
    note: 'Loans and deposits that banks in 46 countries have given to banks, companies, households and the state here.' });
  checks.push({ iso3, indicator: 'owes_banks_abroad', category: '', ...CHK, ...(f ? { check: 'second_source', second_source_id: 'imf_iip_kinds', second_value: sig(f.v), second_year: f.year, difference_pct: v ? +((f.v / v - 1) * 100).toFixed(1) : '', result: f.v >= v * 0.9 ? 'agrees' : 'differs_open', note: f.v >= v * 0.9 ? 'All loans and deposits owed abroad, to banks and to others, are ' + bn(f.v) + ' by the count of the country itself, so this part fits into them.' : 'The country itself counts less, ' + bn(f.v) + ' owed to banks and to all others. The reason was not found.' } : { check: 'second_source', result: 'no_second_source', note: 'The country does not tell the IMF what loans it owes abroad.' }) });
}

const out = (kind, head, rows) => writeFileSync('data/' + kind + '/economy_bank_loans.csv', toCsv(head, rows));
out('facts', ['iso3', 'indicator', 'category', 'value', 'unit', 'year', 'source_id', 'locator', 'quality', 'method_id', 'note'], facts);
out('checks', ['iso3', 'indicator', 'category', 'check', 'second_source_id', 'second_value', 'difference_pct', 'result', 'checked_by', 'checked_on', 'note', 'second_year'], checks);
out('methods', ['method_id', 'title', 'explanation', 'formula', 'inputs'], [
  { method_id: 'm_bank_loans_other', title: 'Bank loans to all other countries', explanation: "Loans to a country that are worth less than 0.1% of the lender's GDP are not shown on their own. This line is all loans abroad less those shown. It also holds what the lender's central bank keeps secret, because a single bank could be recognised.", formula: 'other = total - countries shown', inputs: 'bank_loans_to;gdp' },
  { method_id: 'm_bank_loans_split', title: 'Bank loans by country, where only loans and bonds together are published', explanation: "For this lender the figure by country counts loans and bonds together. Loans alone are published only for all countries at once. We take the share of loans in that total and apply it to every country. A country whose bonds are popular gets too much, and one that borrows only from banks too little.", formula: 'loans to a country = loans and bonds there * all loans / all loans and bonds', inputs: 'bank_loans_to' },
  { method_id: 'm_bank_loans_rest', title: 'Bank loans of Japan and Saudi Arabia', explanation: "These two publish what their banks have abroad only with loans and bonds together. The source also gives the loans of all lenders at once. We take off the loans of every lender that publishes them. The rest belongs to these two, and we share it by all that their banks have abroad.\n\nThen each country gets the same share of it as of loans and bonds together. The total should be close. The split by country is rough, because banks in Japan hold many bonds of some countries and few of others.", formula: 'loans = (loans of all lenders - loans of those that publish them) * own loans and bonds / loans and bonds of both', inputs: 'bank_loans_to' },
]);
out('sources', ['source_id', 'title', 'publisher', 'url', 'accessed', 'licence'], [
  { source_id: 'bis_lbs', title: 'Locational banking statistics', publisher: 'Bank for International Settlements', url: 'https://data.bis.org/topics/LBS', accessed: READ, licence: 'Terms of permitted use of BIS statistics (https://data.bis.org/help/legal): free to use with the BIS named, no extra charge for it in a commercial work' },
]);
console.log(facts.length, 'facts;', pairs, 'pairs;', borrowers, 'borrowers;', checks.filter((c) => c.result === 'differs_open').map((c) => c.iso3 + ' ' + c.category + ' ' + c.difference_pct).join(', '));
console.log(report.join(' | '));
await save();
