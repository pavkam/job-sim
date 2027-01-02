// Loans of companies in foreign money where only a single report of the central bank says it: Egypt, Kazakhstan and Uzbekistan.
// Single figures typed in from pages that were opened, for these countries alone. It downloads nothing. See docs/research/bank_currency.md.
// Run: node scripts/data/foreign_money_single.mjs. Writes data/{facts,checks,sources,methods}/economy_foreign_money_single.csv.
import { save, writeTable } from './lib/tables.mjs';

const OUT = 'economy_foreign_money_single.csv';
const today = new Date().toISOString().slice(0, 10);
const facts = [];
const checks = [];
const add = (iso3, value, source_id, locator, quality, method_id, note, check) => {
  const row = { iso3, indicator: 'loans_in_foreign_currency_by_borrower', category: 'companies' };
  facts.push({ ...row, value: value.toPrecision(3), unit: 'share', year: '2026', source_id, locator, quality, method_id, note });
  checks.push({ ...row, checked_by: 'researcher-1', checked_on: today, ...check });
};

// Trillions of soum, 1 January 2026
const uzb = { foreign: 236.8, own: 146.9, all: 383.7 };
add('UZB', uzb.foreign / uzb.all, 'cbu_fsr_2025', 'Loans of companies in foreign money, 236.8 trillion soum, over all loans of companies, 383.7 trillion, 1 January 2026', 'measured', '', 'Loans of the state’s own companies are in it', {
  check: 'total',
  second_source_id: 'cbu_fsr_2025',
  second_value: String(uzb.all),
  compared_value: (uzb.foreign + uzb.own).toFixed(1),
  difference_pct: ((100 * (uzb.foreign + uzb.own - uzb.all)) / uzb.all).toFixed(1),
  result: 'agrees',
  note: 'Loans in foreign money and in soum add up to all loans of companies in the same report, in trillions of soum',
});

// Billions of tenge, end of October 2026
const kaz = { foreign: 5924.2, business: 18208.6 };
add('KAZ', kaz.foreign / kaz.business, 'nbk_bank_loans', 'Loans to economy from second-tier banks, end of November 2026: foreign currency 5,924 billion tenge, business 18,209 billion', 'estimated', 'm_loans_foreign_money_parts', 'The file doesn’t say who owes the loans in foreign money. We count all as loans of companies, so the true part can’t be higher. People without income in foreign money can’t get a home loan in it', {
  check: 'range',
  result: 'no_second_source',
  note: 'At most this. No second publisher has it',
});

// Billions of pounds, end of May 2026, without the state
const egy = { foreign: 700.7, all: 5330, peopleForeign: 28.98, people: 1560 };
add('EGY', (egy.foreign - egy.peopleForeign) / (egy.all - egy.people), 'banky_cbe_2026_05', 'Monthly bulletin of the central bank as reported by Banky, end of May 2026: loans outside the state 5.33 trillion pounds, 700.7 billion of them in foreign money; households 1.56 trillion and 28.98 billion', 'estimated', 'm_loans_foreign_money_parts', 'Two reports on the same bulletin, from rounded sums. Companies of the state are in it', {
  check: 'range',
  result: 'no_second_source',
  note: 'One report counts loans and the other credit in all. The central bank’s own page couldn’t be read by a program',
});

writeTable('data/facts/' + OUT, ['iso3', 'indicator', 'category', 'value', 'unit', 'year', 'source_id', 'locator', 'quality', 'method_id', 'note'], facts);
writeTable('data/checks/' + OUT, ['iso3', 'indicator', 'category', 'check', 'second_source_id', 'second_value', 'compared_value', 'difference_pct', 'result', 'checked_by', 'checked_on', 'note'], checks);
const licence = 'quoted for single figures; the central bank keeps all rights';
writeTable('data/sources/' + OUT, ['source_id', 'title', 'publisher', 'url', 'accessed', 'licence'], [
  { source_id: 'cbu_fsr_2025', title: 'Financial stability report for 2025', publisher: 'Central Bank of Uzbekistan', url: 'https://cbu.uz/upload/medialibrary/f5f/iqjyfmdh69h9yaojzm1dd16q7dyxeh0q/Financial-Stability-Report-for-2025.pdf', accessed: today, licence },
  { source_id: 'nbk_bank_loans', title: 'Loans to the economy from second-tier banks', publisher: 'National Bank of Kazakhstan', url: 'https://nationalbank.kz/en/news/loans-to-economy-from-second-tier-banks/rubrics/1839', accessed: today, licence },
  { source_id: 'banky_cbe_2026_05', title: 'Loans and credit in Egypt at the end of May 2026, from the monthly bulletin of the central bank', publisher: 'Banky, quoting the Central Bank of Egypt', url: 'https://www.bankygate.com/en/77641', accessed: today, licence: 'quoted for single figures from a news report' },
]);
writeTable('data/methods/' + OUT, ['method_id', 'title', 'explanation', 'formula', 'inputs'], [
  { method_id: 'm_loans_foreign_money_parts', title: 'Loans of companies in foreign money, from sums for all borrowers', explanation: 'The central bank says how much of all loans is in foreign money and how much all companies owe, but not both together. Where it also says what people owe in foreign money, we take that off. Where it doesn’t, we count all of it as loans of companies, and the result is the most it can be.', formula: 'part = (loans in foreign money - those of people) / (all loans - those of people)', inputs: 'loans_in_foreign_currency_by_borrower' },
]);
for (const f of facts) {
  console.log(f.iso3, f.value, f.quality, f.note);
}
await save();
