// Loans that people and companies already have in countries where only a single publisher says how their rate moves: Brazil and
// Turkey. These figures are for the country itself and never feed a figure for another one. See docs/research/running_loans.md.
// Run: node scripts/data/running_loans_single.mjs. Reads 151 MB for Brazil, which can be deleted afterwards.
// Writes data/{facts,checks,sources,methods}/economy_running_loans_single.csv.
import { spawn } from 'node:child_process';
import { existsSync, mkdirSync } from 'node:fs';
import { createInterface } from 'node:readline';
import { writeTable } from './lib/csv.mjs';
import { curl } from './lib/download.mjs';

const RAW = 'data/raw/running_loans';
const OUT = 'economy_running_loans_single.csv';
const today = new Date().toISOString().slice(0, 10);
mkdirSync(RAW, { recursive: true });
const percent = (v) => (v * 100).toFixed(1) + '%';
const facts = [];
const checks = [];
const add = (iso3, indicator, value, source_id, locator, quality, method_id, note, check) => {
  facts.push({ iso3, indicator, category: '', value: value.toPrecision(3), unit: 'share', year: '2026', source_id, locator, quality, method_id, note });
  checks.push({ iso3, indicator, category: '', check: 'range', result: 'no_second_source', checked_by: 'researcher-1', checked_on: today, ...check });
};
/** Twelve times the part that must get a new rate every month, so that this part of the old rates is left after a year. */
const yearly = (leftAfterYear) => 12 * (1 - leftAfterYear ** (1 / 12));

// 1. Brazil: every loan in the credit register of the central bank, added up by what its rate is tied to
const MONTH = '202610';
const zip = RAW + '/scrdata_2026.zip';
if (!existsSync(zip)) {
  curl(['-sSL', '--fail', '-m', '900', '-o', zip, 'https://www.bcb.gov.br/pda/desig/scrdata_2026.zip']);
}
/** What people buy by card and pay at the end of the month costs no interest, so no new rate reaches it. */
const NO_INTEREST = 'Cartão de crédito - compra à vista e parcelado lojista';
/** What the central bank's own note says was owed in October 2026, reais. */
const NOTE = { PF: 4.7e12, PJ: 2.7e12 };
const amount = (text) => Number(text.replaceAll('.', '').replace(',', '.'));
const brazil = { PF: { owed: 0, follow: 0, reference: 0, rest: 0, soon: 0, year: 0 }, PJ: { owed: 0, follow: 0, reference: 0, rest: 0, soon: 0, year: 0 } };
let names;
for await (const line of createInterface({ input: spawn('unzip', ['-p', zip, 'scrdata_' + MONTH + '.csv']).stdout })) {
  if (!names) {
    names = Object.fromEntries(line.replace(/^\uFEFF/, '').split(';').map((c, i) => [c, i]));
    continue;
  }
  const cells = line.slice(1, -1).split('";"');
  if (cells.length !== Object.keys(names).length) {
    throw new Error('A row of Brazil has ' + cells.length + ' cells');
  }
  const cell = (name) => cells[names[name]];
  const sum = brazil[cell('cliente')];
  const owed = amount(cell('carteira_ativa'));
  sum.owed += owed;
  if (cell('indexador') === 'Flutuantes') {
    sum.follow += owed;
    continue;
  }
  if (cell('indexador') === 'Pós-fixado') {
    sum.reference += owed;
  }
  if (cell('submodalidade').trim() !== NO_INTEREST) {
    sum.rest += amount(cell('carteira_a_vencer'));
    sum.soon += amount(cell('a_vencer_ate_90_dias'));
    sum.year += amount(cell('a_vencer_ate_90_dias')) + amount(cell('a_vencer_de_91_ate_360_dias'));
  }
}
for (const [who, name, moving, anew, else_] of [
  ['PF', 'people', 'household_loans_moving_rate', 'household_loans_set_anew', 'almost all of them home loans. By law their rate moves by much less than the bank’s'],
  ['PJ', 'companies', 'company_loans_moving_rate', 'company_loans_set_anew', 'such as those of the state bank for development or rates abroad. The file doesn’t say which'],
]) {
  const b = brazil[who];
  const gap = (b.owed / NOTE[who] - 1) * 100;
  add('BRA', moving, b.follow / b.owed, 'bcb_scr_data', 'scrdata_' + MONTH + '.csv, cliente ' + who + ', indexador Flutuantes over all, carteira_ativa', 'measured', 'm_loans_moving_rate_contract', 'Loans of ' + name + ' tied to the rate of the central bank or to the rate between banks for a day. Another ' + percent(b.reference / b.owed) + ' is tied to other rates, ' + else_, {
    check: 'total',
    second_source_id: 'bcb_credit_note_2026_10',
    second_value: String(NOTE[who] / 1e12),
    compared_value: (b.owed / 1e12).toFixed(2),
    difference_pct: gap.toFixed(1),
    result: Math.abs(gap) < 5 ? 'agrees' : 'differs_open',
    note: 'All loans of ' + name + ' that the part was taken from, in trillions of reais, against the monthly note of the central bank. The file has every lender that reports single loans, and its publisher says that it can differ from the note' + (Math.abs(gap) < 5 ? '' : '. How much of the gap comes from that is not published'),
  });
  add('BRA', anew, yearly(1 - b.year / b.rest), 'bcb_scr_data', 'scrdata_' + MONTH + '.csv, cliente ' + who + ', all but indexador Flutuantes, a_vencer_ate_90_dias and a_vencer_de_91_ate_360_dias over carteira_a_vencer', 'estimated', 'm_loans_set_anew_due', percent(b.year / b.rest) + ' of what is owed at other rates is due within a year, ' + percent(b.soon / b.rest) + ' within 90 days. Purchases by card that cost no interest are left out', {
    note: 'It can’t be less than what is due within a year, ' + percent(b.year / b.rest) + ', and not more than four times what is due within 90 days, ' + percent(Math.min(1, (4 * b.soon) / b.rest)) + '. No other publisher has it',
  });
}

// 2. Turkey: single figures quoted from the report of the central bank on financial stability, 2026-II
const fixedLira = 0.469; // p. 63, part of loans in lira with a rate that stays, September 2026
const monthsLeft = 11.7; // p. 63, how long they still run, weighted by the payments
const people = { cards: 47.0, overdrafts: 13.2, banks: 93.8 }; // p. 9, table III.1.1, percent of what households owe, September 2026
const companies = { lira: 35.7, foreign: 34.2 }; // p. 19, table III.2.1, percent of what companies owe, owed to banks here, August 2026
const inLira = companies.lira / (companies.lira + companies.foreign);
/** A loan repaid in equal parts has a third of its time left on average, weighted by what is still owed. After t of T months (1 - t/T)^2 is left. */
const left = (1 - 12 / (3 * monthsLeft)) ** 2;
const report = 'Finansal İstikrar Raporu 2026-II, ';
add('TUR', 'household_loans_moving_rate', (people.cards + people.overdrafts) / people.banks, 'tcmb_fsr_2026_2', report + 'p. 9, table III.1.1: cards 47.0%, overdrafts 13.2%, all from banks and finance companies 93.8% of what households owe, September 2026; p. 30 on their rates', 'estimated', 'm_loans_moving_rate_rule', 'Cards and overdrafts, whose highest rate moves with the bank’s by rule. Loans for homes, cars and other needs count as fixed', {
  note: 'The part of purchases by card that costs no interest isn’t published, so the part that really pays a moving rate is lower. No other publisher has it',
});
add('TUR', 'household_loans_set_anew', yearly(left), 'tcmb_fsr_2026_2', report + 'p. 63: loans in lira with a fixed rate still run for 11.7 months on average, September 2026', 'estimated', 'm_loans_set_anew_due', 'The report has one figure for people and companies together. We take the loans to be repaid in equal parts', {
  note: 'If all were repaid at once at their end it would be ' + percent(yearly(1 - 12 / (2 * monthsLeft))) + ', and at most ' + percent(1) + '. No other publisher has it',
});
add('TUR', 'company_loans_moving_rate', (1 - fixedLira) * inLira, 'tcmb_fsr_2026_2', report + 'p. 63: 46.9% of loans in lira have a fixed rate, September 2026; p. 19, table III.2.1: banks here lent companies 35.7% of all they owe in lira and 34.2% in foreign money, August 2026', 'estimated', 'm_loans_moving_rate_rule', 'The part with a fixed rate is for people and companies together. ' + percent(1 - inLira) + ' of what companies owe to banks here is in foreign money, which doesn’t follow the bank here', {
  note: 'It can’t be more than all that is owed in lira, ' + percent(inLira) + '. No other publisher has it',
});
const others = 1 - (1 - fixedLira) * inLira;
add('TUR', 'company_loans_set_anew', (yearly(left) * fixedLira * inLira) / others, 'tcmb_fsr_2026_2', report + 'p. 63: loans in lira with a fixed rate still run for 11.7 months on average; p. 19, table III.2.1', 'estimated', 'm_loans_set_anew_due', 'Loans in lira with a fixed rate get a new rate as those of people do, ' + percent(yearly(left)) + ' a year. Loans in foreign money are in the rest too, and the bank here doesn’t set their rate', {
  note: 'It can’t be more than the part of these loans that is in lira, ' + percent((fixedLira * inLira) / others) + '. No other publisher has it',
});

writeTable('data/facts/' + OUT, ['iso3', 'indicator', 'category', 'value', 'unit', 'year', 'source_id', 'locator', 'quality', 'method_id', 'note'], facts);
writeTable('data/checks/' + OUT, ['iso3', 'indicator', 'category', 'check', 'second_source_id', 'second_value', 'compared_value', 'difference_pct', 'result', 'checked_by', 'checked_on', 'note'], checks);
const quoted = 'quoted for single figures with the source named, as its terms allow; not for business use';
writeTable('data/sources/' + OUT, ['source_id', 'title', 'publisher', 'url', 'accessed', 'licence'], [
  { source_id: 'bcb_scr_data', title: 'SCR.data: loans in the credit register of Brazil, October 2026', publisher: 'Banco Central do Brasil, SCR.data', url: 'https://dadosabertos.bcb.gov.br/dataset/scr_data', accessed: today, licence: 'Open Database License (ODbL) 1.0. For Brazil alone: no figure for another country is made from it' },
  { source_id: 'bcb_credit_note_2026_10', title: 'Note to the press on money and credit, 27 November 2026', publisher: 'Banco Central do Brasil', url: 'https://www.bcb.gov.br/content/estatisticas/hist_estatisticasmonetariascredito/202611_Texto_de_estatisticas_monetarias_e_de_credito.pdf', accessed: today, licence: 'quoted for a single figure; the central bank keeps all rights' },
  { source_id: 'tcmb_fsr_2026_2', title: 'Report on financial stability (Finansal İstikrar Raporu) 2026-II', publisher: 'Central Bank of the Republic of Türkiye', url: 'https://www.tcmb.gov.tr/wps/wcm/connect/98a5dec3-9498-47ef-89b4-0fa2bb4235c2/Tam+Metin.pdf?MOD=AJPERES', accessed: today, licence: quoted },
]);
writeTable('data/methods/' + OUT, ['method_id', 'title', 'explanation', 'formula', 'inputs'], [
  { method_id: 'm_loans_moving_rate_contract', title: 'Which part of running loans follows the bank’s rate, by contract', explanation: 'The central bank keeps a register of single loans, which says for each what its rate is tied to. We add up the loans that are tied to the rate of the central bank, or to the rate between banks for a day, which stays next to it. We divide them by all loans.\n\nLoans tied to another rate aren’t counted. Loans made for less than a year aren’t added either, unlike in the euro area: the register shows when a loan is due but not for how long it was made. They are in the part that gets a new rate soon.', formula: 'follow = loans tied to the bank’s rate / all loans', inputs: 'household_loans_moving_rate|company_loans_moving_rate' },
  { method_id: 'm_loans_moving_rate_rule', title: 'Which part of running loans follows the bank’s rate, put together from a report', explanation: 'The central bank doesn’t publish this part for people and for companies. We put it together from single figures in its report.\n\nPeople: the highest rate on cards and overdrafts is set by a rule that moves with the bank’s rate, and the report says that their rates follow it. So we count both as following, and all other loans as fixed.\n\nCompanies: the report says which part of all loans in lira has a fixed rate. We take the same part for companies. Their loans in foreign money follow rates abroad, so they count among the loans that don’t follow.', formula: 'people = (cards + overdrafts) / all loans; companies = (1 - fixed part) x loans in lira / all loans', inputs: 'household_loans_moving_rate|company_loans_moving_rate' },
  { method_id: 'm_loans_set_anew_due', title: 'Which part of the other loans gets a new rate in a year, by when they are due', explanation: 'A loan that is paid back is mostly replaced by a new one at the rate of the day. So what comes due tells how fast new rates reach what is owed. We calculate which part of today’s loans is left after a year, and then the equal part that has to get a new rate each month to leave just that. Twelve of these are the yearly part.\n\nWhere a register shows how much is due within a year, we take that. Where only the average time that is left is known, we take the loans to be repaid in equal parts. Such a loan has a third of its whole time left on average.\n\nThis is a guess of ours, since nobody publishes what is really lent again.', formula: 'set anew = 12 x (1 - left^(1/12)); left = 1 - due within a year / owed, or (1 - 12 / (3 x months left))^2', inputs: 'household_loans_set_anew|company_loans_set_anew' },
]);
for (const f of facts) {
  console.log(f.iso3, f.indicator, f.value, f.note);
}
for (const [who, b] of Object.entries(brazil)) {
  console.log(who, 'owed', (b.owed / 1e12).toFixed(3), 'other rates', percent(b.reference / b.owed));
}
