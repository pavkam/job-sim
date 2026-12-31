// Loans that people and companies in Turkey already have, how their rate moves and which are in foreign money. The figures are for Turkey
// alone and never feed a figure for another country. See docs/research/running_loans.md. Run: node scripts/data/running_loans_turkey.mjs.
// It downloads nothing. Writes data/{facts,checks,sources,methods}/economy_running_loans_turkey.csv.
import { save, writeTable } from './lib/tables.mjs';

const OUT = 'economy_running_loans_turkey.csv';
const today = new Date().toISOString().slice(0, 10);
const percent = (v) => (v * 100).toFixed(1) + '%';
const facts = [];
const checks = [];
const add = (iso3, indicator, value, source_id, locator, quality, method_id, note, check, category = '') => {
  facts.push({ iso3, indicator, category, value: value === 0 ? '0' : value.toPrecision(3), unit: 'share', year: '2026', source_id, locator, quality, method_id, note });
  checks.push({ iso3, indicator, category, check: 'range', result: 'no_second_source', checked_by: 'researcher-1', checked_on: today, ...check });
};
/** Twelve times the part that must get a new rate every month, so that this part of the old rates is left after a year. */
const yearly = (leftAfterYear) => 12 * (1 - leftAfterYear ** (1 / 12));

// Single figures quoted from the report of the central bank on financial stability, 2026-II
const fixedLira = 0.469; // p. 63, part of loans in lira with a rate that stays, September 2026
const monthsLeft = 11.7; // p. 63, how long they still run, weighted by the payments
const people = { cards: 47.0, overdrafts: 13.2, banks: 93.8 }; // p. 9, table III.1.1, percent of what households owe, September 2026
const companies = { lira: 35.7, foreign: 34.2 }; // p. 19, table III.2.1, percent of what companies owe, owed to banks here, August 2026
const COVERED = 0.3; // p. 22, part of the loans in foreign money of large companies, September 2026
/** The part in foreign money of all loans of the banks (IMF, financial soundness indicators, 2025). */
const ALL_BANKS = 0.3552;
/** A loan repaid in equal parts has a third of its time left on average, weighted by what is still owed. After t of T months (1 - t/T)^2 is left. */
const left = (1 - 12 / (3 * monthsLeft)) ** 2;
const report = 'Finansal İstikrar Raporu 2026-II, ';
add('TUR', 'household_loans_moving_rate', (people.cards + people.overdrafts) / people.banks, 'tcmb_fsr_2026_2', report + 'p. 9, table III.1.1: cards 47.0%, overdrafts 13.2%, all from banks and finance companies 93.8% of what households owe, September 2026; p. 30 on their rates', 'estimated', 'm_loans_moving_rate_rule', 'Cards and overdrafts, whose highest rate moves with the bank’s by rule. Loans for homes, cars and other needs count as fixed', {
  note: 'The part of purchases by card that costs no interest isn’t published, so the part that really pays a moving rate is lower. No other publisher has it',
});
add('TUR', 'household_loans_set_anew', yearly(left), 'tcmb_fsr_2026_2', report + 'p. 63: loans in lira with a fixed rate still run for 11.7 months on average, September 2026', 'estimated', 'm_loans_set_anew_due', 'The report has one figure for people and companies together. We take the loans to be repaid in equal parts', {
  note: 'If all were repaid at once at their end it would be ' + percent(yearly(1 - 12 / (2 * monthsLeft))) + ', and at most ' + percent(1) + '. No other publisher has it',
});
add('TUR', 'company_loans_moving_rate', 1 - fixedLira, 'tcmb_fsr_2026_2', report + 'p. 63: 46.9% of loans in lira have a fixed rate, September 2026', 'estimated', 'm_loans_moving_rate_rule', 'The part of loans in lira without a fixed rate, for people and companies together', {
  note: 'People owe much on cards and overdrafts, so the part of companies alone may be lower. No other publisher has it',
});
add('TUR', 'company_loans_set_anew', yearly(left), 'tcmb_fsr_2026_2', report + 'p. 63: loans in lira with a fixed rate still run for 11.7 months on average, September 2026', 'estimated', 'm_loans_set_anew_due', 'The report has one figure for people and companies together. We take the loans to be repaid in equal parts', {
  note: 'If all were repaid at once at their end it would be ' + percent(yearly(1 - 12 / (2 * monthsLeft))) + ', and at most ' + percent(1) + '. No other publisher has it',
});
add('TUR', 'loans_in_foreign_currency_by_borrower', companies.foreign / (companies.lira + companies.foreign), 'tcmb_fsr_2026_2', report + 'p. 19, table III.2.1: banks here lent companies 35.7% of all they owe in lira and 34.2% in foreign money, August 2026', 'measured', '', 'Of what companies owe to banks here. ' + percent(COVERED) + ' of these loans belong to companies whose exports of three years and own foreign money cover them in full, among the large ones (p. 22)', {
  check: 'second_source',
  second_source_id: 'imf_fsi_loans',
  second_value: String(ALL_BANKS),
  difference_pct: ((companies.foreign / (companies.lira + companies.foreign) / ALL_BANKS - 1) * 100).toFixed(1),
  result: 'differs_explained',
  note: 'The second value is for all loans of the banks. Those of people are in it, and people may not borrow foreign money',
}, 'companies');
add('TUR', 'loans_in_foreign_currency_by_borrower', 0, 'tur_decree_32', 'Decree 32, article 17/A(6): people who live in Turkey may not use a loan in foreign money from inside the country; article 17(6): nor from abroad', 'estimated', 'm_loans_foreign_money_ban', 'By law. Old loans from before the ban may still run and aren’t counted', { note: 'No published figure read. The report on stability names none for people' }, 'households');

writeTable('data/facts/' + OUT, ['iso3', 'indicator', 'category', 'value', 'unit', 'year', 'source_id', 'locator', 'quality', 'method_id', 'note'], facts);
writeTable('data/checks/' + OUT, ['iso3', 'indicator', 'category', 'check', 'second_source_id', 'second_value', 'compared_value', 'difference_pct', 'result', 'checked_by', 'checked_on', 'note'], checks);
writeTable('data/sources/' + OUT, ['source_id', 'title', 'publisher', 'url', 'accessed', 'licence'], [
  { source_id: 'tcmb_fsr_2026_2', title: 'Report on financial stability (Finansal İstikrar Raporu) 2026-II', publisher: 'Central Bank of the Republic of Türkiye', url: 'https://www.tcmb.gov.tr/wps/wcm/connect/98a5dec3-9498-47ef-89b4-0fa2bb4235c2/Tam+Metin.pdf?MOD=AJPERES', accessed: today, licence: 'quoted for single figures with the source named, as its terms allow; not for business use' },
  { source_id: 'tur_decree_32', title: 'Decree No. 32 on the protection of the value of the Turkish currency, as in force in July 2025', publisher: 'Ministry of Treasury and Finance of Türkiye', url: 'https://ms.hmb.gov.tr/uploads/2025/07/Turk-Parasi-Kiymetini-Koruma-Hakkinda-32-Sayili-Karar-dd7747872eb324d4.pdf', accessed: today, licence: 'quoted for a figure; the publisher keeps its rights' },
]);
writeTable('data/methods/' + OUT, ['method_id', 'title', 'explanation', 'formula', 'inputs'], [
  { method_id: 'm_loans_moving_rate_rule', title: 'Which part of running loans follows the bank’s rate, put together from a report', explanation: 'The central bank doesn’t publish this part for people and for companies. We put it together from single figures in its report.\n\nPeople: the highest rate on cards and overdrafts is set by a rule that moves with the bank’s rate, and the report says that their rates follow it. So we count both as following, and all other loans as fixed.\n\nCompanies: the report says which part of all loans in lira has a fixed rate. We take the rest as following, and the same part for companies. Their loans in foreign money follow rates abroad and aren’t counted at all.', formula: 'people = (cards + overdrafts) / all loans; companies = 1 - part of loans in lira with a fixed rate', inputs: 'household_loans_moving_rate|company_loans_moving_rate' },
  { method_id: 'm_loans_foreign_money_ban', title: 'Loans in foreign money where the law forbids them', explanation: 'Where the law doesn’t let people borrow in foreign money, we take none. Loans from before the ban may still run, and nobody publishes how much is left of them.', formula: 'in foreign money = 0', inputs: 'loans_in_foreign_currency_by_borrower' },
]);
for (const f of facts) {
  console.log(f.iso3, f.indicator, f.category, f.value, f.note);
}
await save();
