// Loans that people and companies in Brazil already have, and how their rate moves. The figures are for Brazil alone and never feed a
// figure for another country. See docs/research/running_loans.md. Run: node scripts/data/running_loans_brazil.mjs. It reads 151 MB.
// Writes data/{facts,checks,sources,methods}/economy_running_loans_brazil.csv.
import { spawn } from 'node:child_process';
import { mkdirSync } from 'node:fs';
import { createInterface } from 'node:readline';
import { existsSync, save, writeTable } from './lib/tables.mjs';
import { curl } from './lib/download.mjs';

const RAW = 'data/raw/running_loans';
const OUT = 'economy_running_loans_brazil.csv';
/** The day the files were fetched. It changes when they are fetched again, not when this runs again. */
const today = '2026-12-30';
mkdirSync(RAW, { recursive: true });
const percent = (v) => (v * 100).toFixed(1) + '%';
const facts = [];
const checks = [];
const add = (iso3, indicator, value, source_id, locator, quality, method_id, note, check, category = '') => {
  facts.push({ iso3, indicator, category, value: value === 0 ? '0' : value.toPrecision(3), unit: 'share', year: '2026', source_id, locator, quality, method_id, note });
  checks.push({ iso3, indicator, category, check: 'range', result: 'no_second_source', checked_by: 'researcher-1', checked_on: today, ...check });
};
/** Twelve times the part that must get a new rate every month, so that this part of the old rates is left after a year. */
const yearly = (leftAfterYear) => 12 * (1 - leftAfterYear ** (1 / 12));

// Every loan in the credit register of the central bank of Brazil, added up by what its rate is tied to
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
/** Loans for trade with other countries that aren't tied to a rate of Brazil. The register doesn't name the currency, so we count these as foreign money. */
const TRADE = new Set(['Financiamentos à exportação', 'Financiamentos à importação']);
/** An advance on a contract to exchange money. It is in foreign money by its nature. */
const ADVANCE = 'Adiantamento sobre contratos de câmbio';
/** The part in foreign money of all loans of the banks (IMF, financial soundness indicators, 2025), loans abroad included. */
const ALL_BANKS = 0.1203;
const brazil = { PF: { owed: 0, abroad: 0, advance: 0, follow: 0, reference: 0, rest: 0, soon: 0, year: 0 }, PJ: { owed: 0, abroad: 0, advance: 0, follow: 0, reference: 0, rest: 0, soon: 0, year: 0 } };
/** Lent for a purpose that the law or a program of the state sets, such as homes, farms or the state's development bank. */
const SET_PURPOSE = 'Com destinação específica';
const HOMES = 'Financiamentos imobiliários';
/** Reais lent at home, and of them at a rate that the law or a program sets. */
const nothing = () => ({ owed: 0, byLaw: 0, fixed: 0, reference: 0, free: 0, freeSoon: 0, freeYear: 0 });
const lent = { homes: nothing(), other: nothing(), companies: nothing() };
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
  const forHomes = cell('modalidade').trim() === HOMES;
  const kind = lent[cell('cliente') === 'PJ' ? 'companies' : forHomes ? 'homes' : 'other'];
  if (cell('indexador') === 'Flutuantes') {
    sum.follow += owed;
    kind.owed += owed;
    continue;
  }
  if (TRADE.has(cell('modalidade').trim())) {
    sum.abroad += owed;
    sum.advance += cell('submodalidade').trim() === ADVANCE ? owed : 0;
    continue;
  }
  kind.owed += owed;
  // Home loans of people outside the state's scheme are tied to the same reference rate.
  const byLaw = cell('origem').trim() === SET_PURPOSE || (kind === lent.homes && cell('indexador') === 'Pós-fixado');
  if (byLaw) {
    kind.byLaw += owed;
    kind.fixed += cell('indexador') === 'Prefixado' ? owed : 0;
    kind.reference += cell('indexador') === 'Pós-fixado' ? owed : 0;
  }
  if (cell('indexador') === 'Pós-fixado') {
    sum.reference += owed;
  }
  if (cell('submodalidade').trim() !== NO_INTEREST) {
    const [due, soon, later] = ['carteira_a_vencer', 'a_vencer_ate_90_dias', 'a_vencer_de_91_ate_360_dias'].map((name) => amount(cell(name)));
    sum.rest += due;
    sum.soon += soon;
    sum.year += soon + later;
    if (!byLaw) {
      kind.free += due;
      kind.freeSoon += soon;
      kind.freeYear += soon + later;
    }
  }
}
for (const [who, name, moving, anew, else_] of [
  ['PF', 'people', 'household_loans_moving_rate', 'household_loans_set_anew', 'almost all of them home loans. By law their rate moves by much less than the bank’s'],
  ['PJ', 'companies', 'company_loans_moving_rate', 'company_loans_set_anew', 'such as those of the state bank for development or rates abroad. The file doesn’t say which'],
]) {
  const b = brazil[who];
  const gap = (b.owed / NOTE[who] - 1) * 100;
  const home = b.owed - b.abroad;
  add('BRA', moving, b.follow / home, 'bcb_scr_data', 'scrdata_' + MONTH + '.csv, cliente ' + who + ', indexador Flutuantes over all but loans for trade abroad with another indexador, carteira_ativa', who === 'PF' ? 'measured' : 'estimated', 'm_loans_moving_rate_contract', 'Loans of ' + name + ' tied to the rate of the central bank or to the rate between banks for a day. Another ' + percent(b.reference / home) + ' is tied to other rates, ' + else_, {
    check: 'total',
    second_source_id: 'bcb_credit_note_2026_10',
    second_value: String(NOTE[who] / 1e12),
    compared_value: (b.owed / 1e12).toFixed(2),
    difference_pct: gap.toFixed(1),
    result: Math.abs(gap) < 5 ? 'agrees' : 'differs_open',
    note: 'All loans of ' + name + ' that the part was taken from, in trillions of reais, against the monthly note of the central bank. The file has every lender that reports single loans, and its publisher says that it can differ from the note' + (Math.abs(gap) < 5 ? '' : '. How much of the gap comes from that is not published'),
  });
  add('BRA', anew, yearly(1 - b.year / b.rest), 'bcb_scr_data', 'scrdata_' + MONTH + '.csv, cliente ' + who + ', all but indexador Flutuantes and loans for trade abroad, a_vencer_ate_90_dias and a_vencer_de_91_ate_360_dias over carteira_a_vencer', 'estimated', 'm_loans_set_anew_due', percent(b.year / b.rest) + ' of what is owed at other rates is due within a year, ' + percent(b.soon / b.rest) + ' within 90 days. Purchases by card that cost no interest are left out', {
    note: 'It can’t be less than what is due within a year, ' + percent(b.year / b.rest) + ', and not more than four times what is due within 90 days, ' + percent(Math.min(1, (4 * b.soon) / b.rest)) + '. No other publisher has it',
  });
}
for (const [name, indicator, note] of [
  ['homes', 'home_loans_rate_by_law', 'They pay the reference rate TR, which follows from a formula in the law, and a margin fixed in the contract. A few follow prices'],
  ['other', 'other_household_loans_rate_by_law', 'Mostly loans to farmers, at a fixed rate that the National Monetary Council sets each year for new loans'],
  ['companies', 'company_loans_rate_by_law', 'Loans of the state’s development bank, for farms, homes and exports. Those with a set purpose that follow the rate of the bank aren’t in it'],
]) {
  const { owed, byLaw, fixed, reference } = lent[name];
  add('BRA', indicator, byLaw / owed, 'bcb_scr_data', 'scrdata_' + MONTH + '.csv, cliente ' + (name === 'companies' ? 'PJ' : 'PF') + (name === 'homes' ? ', modalidade ' + HOMES : ''), 'estimated', 'm_loans_rate_by_law', note + '. Of all these loans ' + percent(reference / owed) + ' pay such a reference rate and ' + percent(fixed / owed) + ' stay fixed until they are repaid', {
    note: 'The register says for which purpose a loan is, not who set its rate. No other publisher has the part of what is owed',
  });
}
for (const [name, indicator, who, words] of [
  ['other', 'other_household_loans_free_set_anew', 'PF, all but modalidade ' + HOMES, 'people, homes left out,'],
  ['companies', 'company_loans_free_set_anew', 'PJ', 'companies'],
]) {
  const { free, freeSoon, freeYear } = lent[name];
  add('BRA', indicator, yearly(1 - freeYear / free), 'bcb_scr_data', 'scrdata_' + MONTH + '.csv, cliente ' + who + ', all but indexador Flutuantes, loans for trade abroad and origem ' + SET_PURPOSE + ', a_vencer_ate_90_dias and a_vencer_de_91_ate_360_dias over carteira_a_vencer', 'estimated', 'm_loans_set_anew_due', 'Of what ' + words + ' owe at a rate that neither follows the central bank nor is set by law, ' + percent(freeYear / free) + ' is due within a year, ' + percent(freeSoon / free) + ' within 90 days. Purchases by card that cost no interest are left out', {
    note: 'It can’t be less than what is due within a year, ' + percent(freeYear / free) + ', and not more than four times what is due within 90 days, ' + percent(Math.min(1, (4 * freeSoon) / free)) + '. No other publisher has it',
  });
}
const firms = brazil.PJ;
add('BRA', 'loans_in_foreign_currency_by_borrower', firms.abroad / firms.owed, 'bcb_scr_data', 'scrdata_' + MONTH + '.csv, cliente PJ, modalidade Financiamentos à exportação and à importação, all but indexador Flutuantes, over all, carteira_ativa', 'estimated', 'm_loans_foreign_money_trade', 'The register doesn’t name the currency. We count loans for exports and imports that aren’t tied to a rate of Brazil', {
  check: 'second_source',
  second_source_id: 'imf_fsi_loans',
  second_value: String(ALL_BANKS),
  difference_pct: ((firms.abroad / firms.owed / ALL_BANKS - 1) * 100).toFixed(1),
  result: 'differs_explained',
  note: 'The second value is for all loans of the banks, those abroad included. At least ' + percent(firms.advance / firms.owed) + ' is in foreign money: advances on contracts to exchange it',
}, 'companies');

writeTable('data/facts/' + OUT, ['iso3', 'indicator', 'category', 'value', 'unit', 'year', 'source_id', 'locator', 'quality', 'method_id', 'note'], facts);
writeTable('data/checks/' + OUT, ['iso3', 'indicator', 'category', 'check', 'second_source_id', 'second_value', 'compared_value', 'difference_pct', 'result', 'checked_by', 'checked_on', 'note'], checks);
writeTable('data/sources/' + OUT, ['source_id', 'title', 'publisher', 'url', 'accessed', 'licence'], [
  { source_id: 'bcb_scr_data', title: 'SCR.data: loans in the credit register of Brazil, October 2026', publisher: 'Banco Central do Brasil, SCR.data', url: 'https://dadosabertos.bcb.gov.br/dataset/scr_data', accessed: today, licence: 'Open Database License (ODbL) 1.0. For Brazil alone: no figure for another country is made from it' },
  { source_id: 'bcb_credit_note_2026_10', title: 'Note to the press on money and credit, 27 November 2026', publisher: 'Banco Central do Brasil', url: 'https://www.bcb.gov.br/content/estatisticas/hist_estatisticasmonetariascredito/202611_Texto_de_estatisticas_monetarias_e_de_credito.pdf', accessed: today, licence: 'quoted for a single figure; the central bank keeps all rights' },
]);
writeTable('data/methods/' + OUT, ['method_id', 'title', 'explanation', 'formula', 'inputs'], [
  { method_id: 'm_loans_moving_rate_contract', title: 'Which part of running loans follows the bank’s rate, by contract', explanation: 'The central bank keeps a register of single loans, which says for each what its rate is tied to. We add up the loans that are tied to the rate of the central bank, or to the rate between banks for a day, which stays next to it. We divide them by all loans in the money of the country.\n\nLoans tied to another rate aren’t counted. Loans made for less than a year aren’t added either, unlike in the euro area: the register shows when a loan is due but not for how long it was made. They are in the part that gets a new rate soon.', formula: 'follow = loans tied to the bank’s rate / loans in home money', inputs: 'household_loans_moving_rate|company_loans_moving_rate' },
  { method_id: 'm_loans_rate_by_law', title: 'Which part of running loans has a rate that the law or a program sets', explanation: 'Some states decide what a loan may cost: loans for homes, for farms or from a state bank. Such a rate hardly moves when the central bank moves its own, or it moves by a rule of its own.\n\nThe register of Brazil marks every loan that is made for a purpose set by law or by a program. We add up those that aren’t tied to the rate of the central bank, and the home loans tied to the reference rate TR. We divide by all loans of that kind in the money of the country.\n\nThe TR follows from a formula (National Monetary Council, Resolution 4,624, article 6). From a market rate for a month, T, it takes (1 + T) / (a + b x T) - 1, and never less than zero. The law lists a and b for five ranges of T. So it is zero while the central bank’s rate is below about 8% a year, and about 2% a year when that rate is at 14 or 17%.', formula: 'by law = loans for a set purpose that don’t follow the bank / all loans of that kind in home money', inputs: 'home_loans_rate_by_law|other_household_loans_rate_by_law|company_loans_rate_by_law' },
  { method_id: 'm_loans_foreign_money_trade', title: 'Loans of companies in foreign money, from a register that doesn’t name the currency', explanation: 'The register of Brazil says what a loan is for and what its rate is tied to, but not in which currency it is. Companies there borrow foreign money mostly to export or import. So we count loans for exports and imports, less those tied to the rate of the central bank or between banks at home, because these are in reais. We divide by all loans of companies.\n\nIt is a guess: some of these loans may be in reais, and some others in foreign money.', formula: 'in foreign money = loans for trade abroad not tied to a rate at home / all loans of companies', inputs: 'loans_in_foreign_currency_by_borrower' },
  { method_id: 'm_loans_set_anew_due', title: 'Which part of the other loans gets a new rate in a year, by when they are due', explanation: 'A loan that is paid back is mostly replaced by a new one at the rate of the day. So what comes due tells how fast new rates reach what is owed. We calculate which part of today’s loans is left after a year, and then the equal part that has to get a new rate each month to leave just that. Twelve of these are the yearly part.\n\nWhere a register shows how much is due within a year, we take that. Where only the average time that is left is known, we take the loans to be repaid in equal parts. Such a loan has a third of its whole time left on average.\n\nThis is a guess of ours, since nobody publishes what is really lent again.', formula: 'set anew = 12 x (1 - left^(1/12)); left = 1 - due within a year / owed, or (1 - 12 / (3 x months left))^2', inputs: 'household_loans_set_anew|company_loans_set_anew|other_household_loans_free_set_anew|company_loans_free_set_anew' },
]);
writeTable('data/formulas/' + OUT, ['method_id', 'formula_tex', 'where', 'numbers_tex', 'values'], [
  { method_id: 'm_loans_rate_by_law', formula_tex: String.raw`f = \dfrac{S - V + H}{L}`, where: 'f: part whose rate the law or a program sets [home_loans_rate_by_law] | S: loans for a set purpose | V: of these, loans tied to the rate of the central bank | H: other home loans tied to the reference rate | L: all loans of that kind in home money', numbers_tex: '', values: '' },
]);
for (const f of facts) {
  console.log(f.iso3, f.indicator, f.value, f.note);
}
await save();
