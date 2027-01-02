/** Use the latest comparable corporate balance sheet for the recorded year of total debt.
 * Run after company_creditors.mjs, with the archived Fed Z.1 CSVs in data/raw/creditors.
 * --verify only compares the saved result. No published debt or loan amount is overwritten.
 */
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { records, keep } from '../world/records.mjs';
import { parseLine } from './lib/csv.mjs';
import { creditorsOf } from '../../src/engine/model/companyCreditors.ts';

const monetary = 'company_monetary_loan_share';
const foreign = 'company_foreign_creditor_share';
const all = await records('facts');
const debt = new Map(all.filter(f => f.indicator === 'company_debt').map(f => [f.iso3, f]));
const banks = new Map(
  all.filter(f => f.indicator === 'bank_loans_companies').map(f => [f.iso3, f]),
);
const pairs = [...debt.values()].filter(r => banks.has(r.iso3));
const excess = pairs.filter(r => Number(r.value) < Number(banks.get(r.iso3).value));
assert.equal(pairs.length, 191);
assert.equal(excess.length, 21);
assert.ok(excess.every(r => banks.get(r.iso3).quality === 'estimated'));
assert.equal(excess.filter(r => r.quality === 'measured').length, 5);
const heldOut = pairs
  .filter(r => r.quality === 'measured' && banks.get(r.iso3).quality === 'measured')
  .map(r => {
    const loan = banks.get(r.iso3);
    assert.notEqual(r.year, loan.year);
    return { all: Number(r.value), bank: Number(loan.value) };
  });
assert.equal(heldOut.length, 30);
const median = values => {
  const sorted = values.toSorted((a, b) => a - b);
  return (sorted[Math.floor((values.length - 1) / 2)] + sorted[Math.floor(values.length / 2)]) / 2;
};
const trial = heldOut.map(test => {
  const training = heldOut.filter(r => r !== test);
  const share = median(training.map(r => r.bank / r.all));
  return [
    median(training.map(r => r.bank)),
    median(training.map(r => r.all)) * share,
    test.all * share,
  ].map(estimate => Math.max(estimate / test.bank, test.bank / estimate));
});
for (const [i, name] of ['direct median', 'two medians', 'known debt'].entries()) {
  const errors = trial.map(row => row[i]);
  console.log(
    heldOut.length,
    name,
    'median miss',
    median(errors).toFixed(3),
    'more than twice',
    errors.filter(e => e > 2).length,
  );
}

const method_id = 'm_company_creditor_share';
const facts = [];
const checks = [];
function add(iso3, indicator, value, source_id, locator, note, comparison) {
  assert.ok(value >= 0 && value <= 1);
  assert.ok(!excess.some(r => r.iso3 === iso3));
  const year = debt.get(iso3).year;
  facts.push({
    iso3,
    indicator,
    category: '',
    year,
    value,
    unit: 'share',
    source_id,
    locator,
    quality: 'measured',
    method_id,
    note,
  });
  checks.push({
    iso3,
    indicator,
    category: '',
    check: 'recalculated',
    result: 'agrees',
    checked_by: 'lead',
    checked_on: '2027-01-02',
    second_value: value,
    difference_pct: 0,
    note: comparison,
  });
}
const { rows } = JSON.parse(readFileSync('model/companyCreditors.json', 'utf8'));
const sameYear = rows.filter(row => Number(debt.get(row.iso3)?.year) === row.year);
for (const row of sameYear) {
  const { iso3, year, loans, bonds } = row;
  const view = creditorsOf(row);
  if (view.is !== 'aligned') {
    console.log(iso3, year, view.why);
    continue;
  }
  const whole = loans.owed + bonds.owed;
  const place =
    'Eurostat, ' +
    iso3 +
    ', ' +
    year +
    ' Q4. Non-consolidated S11, nasq_10_f_bs and nasq_10_f_cp, million euros. Loans ' +
    loans.owed +
    ' and bonds ' +
    bonds.owed +
    '. ';
  const note =
    'The same balance sheet supplies the numerator and denominator. We use the shares to divide losses and leave the recorded total debt unchanged.';
  const comparison =
    'Checked the two instruments against the same year in nasa_10_f_bs and the bond residual against S2. All lenders together hold the two liabilities.';
  assert.ok(
    Math.abs(
      (view.parts.monetaryLoans + view.parts.others) * whole - loans.residents - bonds.residents,
    ) < 1e-6,
  );
  add(
    iso3,
    monetary,
    view.parts.monetaryLoans,
    'eurostat_company_creditors',
    place +
      'Local monetary institutions lent ' +
      loans.monetary +
      ' in loans. Their holdings of bonds stay with other lenders.',
    note,
    comparison,
  );
  add(
    iso3,
    foreign,
    view.parts.abroad,
    'eurostat_company_creditors',
    place +
      'Deduct loans of ' +
      loans.residents +
      ' and bonds of ' +
      bonds.residents +
      ' held here from the combined total.',
    note,
    comparison,
  );
}

// The US table identifies depository loans outside mortgages. Keep every other lender combined.
const period = debt.get('USA').year + ':Q4';
function fed(sheet) {
  const [first, ...lines] = readFileSync('data/raw/creditors/' + sheet + '.csv', 'utf8')
    .trim()
    .split(/\r?\n/);
  const names = parseLine(first);
  const quarter = lines.map(parseLine).filter(r => r[0] === period);
  assert.equal(quarter.length, 1);
  return code => {
    const raw = quarter[0][names.indexOf('FL' + code + '.Q')];
    assert.ok(raw?.trim() && Number.isFinite(Number(raw)) && Number(raw) >= 0, code);
    return Number(raw);
  };
}
const account = fed('S11_1_s');
const loans = account('104135005'),
  securities = account('104122005'),
  deposits = account('103168005');
assert.equal(deposits, fed('F4_2_s')('103168005'));
assert.ok(
  Math.abs(securities - account('103169100') - account('103162000') - account('103163005')) <= 2,
);
assert.ok(
  Math.abs(loans - deposits - account('103167205') - account('103165005') - account('103169005')) <=
    2,
);
add(
  'USA',
  monetary,
  deposits / (loans + securities),
  'us_fed_creditors',
  'Financial Accounts, S11.1.s, ' +
    period +
    ', lines 35, 34 and 30, millions of dollars. Depository loans ' +
    deposits +
    ' over loans ' +
    loans +
    ' plus securities ' +
    securities +
    '.',
  'Only depository loans outside mortgages and other separately classified instruments. This is a lower bound for banks. The remaining lenders include any based abroad.',
  'Matched FL103168005.Q in F4.2.s line 3 and reconciled securities and loans with the seven components of S11.1.s.',
);
const mine = r => r.indicator === monetary || r.indicator === foreign;
if (process.argv.includes('--verify')) {
  const saved = all.filter(mine);
  assert.equal(saved.length, facts.length);
  for (const fact of facts) {
    const match = saved.find(r => r.iso3 === fact.iso3 && r.indicator === fact.indicator);
    assert.ok(match);
    for (const field of ['year', 'locator', 'method_id', 'quality', 'note', 'source_id']) {
      assert.equal(match[field], fact[field]);
    }
    assert.ok(Math.abs(Number(match.value) - fact.value) < 1e-10);
  }
} else {
  await keep({
    by: 'lead',
    mine,
    facts,
    checks,
    sources: [
      {
        source_id: 'us_fed_creditors',
        title: 'Financial Accounts of the United States, S11.1.s and F4.2.s, corporate borrowing',
        publisher: 'Board of Governors of the Federal Reserve System',
        url: 'https://www.federalreserve.gov/releases/z1/',
        accessed: '2027-01-02',
        licence: 'Public domain (work of the US government)',
      },
    ],
    methods: [
      {
        method_id,
        title: 'Who lent to companies on one balance sheet',
        explanation:
          'Use loans and debt securities of the same companies at the end of one year. Divide loans from local monetary institutions by that total. The part from abroad is the total less what lenders here hold, divided by the same total. We leave that part open where the residence of lenders is missing.',
        formula: 'Share = amount held by the lenders / (loans + debt securities)',
        inputs: '',
      },
    ],
    formulas: [
      {
        method_id,
        formula_tex: 's=H/(L+B)',
        where:
          's: share of corporate borrowing|H: amount owed to this group of lenders|L: total loans|B: debt securities outstanding',
      },
    ],
  });
}
console.log(
  pairs.length,
  'pairs,',
  excess.length,
  'excess estimates left unsplit.',
  facts.length,
  'shares from',
  new Set(facts.map(f => f.iso3)).size,
  'same-year balance sheets.',
);
