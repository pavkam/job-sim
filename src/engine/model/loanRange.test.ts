import { describe, expect, it } from 'vitest';
import { buyersPay, loanPerPayment } from './homeMoney';
import { holdsFor, loanRange, type Borrower, type LoanRule } from './loanRange';

const one: Borrower = {
  name: 'Made up',
  kind: 'new',
  price: 100_000,
  appraisal: 90_000,
  use: 'own',
  netAMonth: 2000,
  grossAYear: 36_000,
  otherPayments: 300,
  otherDebt: 10_000,
  rate: 0.04,
  years: 35,
};
const rule = (
  own: Partial<LoanRule<number>> & Pick<LoanRule<number>, 'id' | 'test'>,
): LoanRule<number> => ({
  iso3: 'AAA',
  force: 'binding',
  evidence: 'text read',
  from: '2020',
  ...own,
});
const only = (own: LoanRule<number>, borrower = one) =>
  loanRange(borrower, [own], '2027').tests[0]!;

describe('the loan that rules allow one borrower', () => {
  it('works out each test in money', () => {
    const value = rule({
      id: 'v',
      test: 'value',
      limit: 0.8,
      worth: 'lower of price and appraisal',
    });
    expect(only(value).most).toBeCloseTo(72_000, 6);
    expect(only({ ...value, worth: 'price' }).most).toBeCloseTo(80_000, 6);
    expect(only(rule({ id: 'i', test: 'income', limit: 4, income: 'gross' })).most).toBeCloseTo(
      144_000,
      6,
    );
    expect(only(rule({ id: 'd', test: 'debt', limit: 5, income: 'net' })).most).toBeCloseTo(
      110_000,
      6,
    );
    const payment = rule({ id: 'p', test: 'payment', limit: 0.4, income: 'net' });
    expect(only(payment).most).toBeCloseTo(500 * loanPerPayment(0.04 / 12, 420), 6);
    const left = rule({ id: 'l', test: 'left', limit: 1800, income: 'net' });
    expect(only(left).most).toBe(0);
  });
  it('tests a payment at a higher rate and over fewer years', () => {
    const stress = { add: [{ over: 0, points: 0.01 }], floor: 0.06, years: 25 };
    const payment = rule({ id: 'p', test: 'payment', limit: 0.4, income: 'net', stress });
    expect(only(payment).most).toBeCloseTo(500 * loanPerPayment(0.06 / 12, 300), 6);
    expect(only(payment, { ...one, rate: 0.07 }).most).toBeCloseTo(
      500 * loanPerPayment(0.08 / 12, 300),
      6,
    );
  });
  it('a limit on the years makes the loan smaller, if it binds', () => {
    const payment = rule({ id: 'p', test: 'payment', limit: 0.4, income: 'net' });
    const term = rule({ id: 't', test: 'term', limit: 30 });
    expect(loanRange(one, [payment, term], '2027').years).toBe(30);
    expect(loanRange(one, [payment, { ...term, force: 'recommended' }], '2027').years).toBe(35);
  });
  it('says what is missing, and never takes it for zero', () => {
    const { otherPayments: paid, otherDebt: owed, ...silent } = one;
    expect([paid, owed]).toEqual([300, 10_000]);
    const rules = [
      rule({ id: 'p', test: 'payment', limit: 0.4, income: 'net' }),
      rule({ id: 'd', test: 'debt', limit: 5, income: 'net' }),
      rule({ id: 'v', test: 'value', limit: 0.8 }),
      rule({ id: 'n', test: 'payment', income: 'net' }),
      rule({ id: 'x', test: 'value', limit: 0.1, worth: 'price', evidence: 'disputed' }),
    ];
    const range = loanRange(silent, rules, '2027');
    expect(range.binding).toEqual({});
    expect(range.unknown).toEqual([
      'p: payments on other loans',
      'd: other debts',
      'v: whether price or appraisal counts',
      'n: the limit',
      'x: texts of authorities disagree',
    ]);
  });
  it('keeps advice and exceptions apart from what binds', () => {
    const allowance = { share: 0.1, of: 'amount lent', per: 'year' } as const;
    const rules = [
      rule({
        id: 'law',
        test: 'value',
        limit: 0.9,
        worth: 'price',
        allowance: { ...allowance, upTo: 0.95 },
      }),
      rule({ id: 'advice', test: 'value', limit: 0.7, worth: 'price', force: 'recommended' }),
      rule({ id: 'income', test: 'income', limit: 3, income: 'gross', allowance }),
    ];
    const range = loanRange(one, rules, '2027');
    expect(range.binding.most).toBeCloseTo(90_000, 6);
    expect(range.advised).toMatchObject({ by: 'advice' });
    expect(range.advised.most).toBeCloseTo(70_000, 6);
    expect(range.excepted.most).toBeCloseTo(95_000, 6);
  });
  it('recomputes payments at the advised or excepted term, excluding register-only limits', () => {
    const payment = rule({ id: 'p', test: 'payment', limit: 0.4, income: 'net' });
    const advice = rule({ id: 'advice', test: 'term', limit: 20, force: 'recommended' });
    const term = rule({
      id: 'term',
      test: 'term',
      limit: 25,
      allowance: { share: 0.1, of: 'number of loans', per: 'quarter' },
    });
    const unconfirmed = rule({
      id: 'open',
      test: 'income',
      limit: 1,
      income: 'gross',
      evidence: 'register only',
    });
    const found = loanRange(one, [payment, term, advice, unconfirmed], '2027');
    expect(found.tests[1]!.registerOnly).toBe(true);
    expect(found.advised.most).toBeCloseTo(500 * loanPerPayment(0.04 / 12, 240), 6);
    expect(found.binding.most).toBeCloseTo(500 * loanPerPayment(0.04 / 12, 300), 6);
    expect(found.excepted.most).toBeCloseTo(500 * loanPerPayment(0.04 / 12, 420), 6);
  });
  it('asks about a borrower only where the rule depends on it', () => {
    expect(holdsFor({ first: true }, one)).toBe('first buyer');
    expect(holdsFor({ first: true, use: 'other' }, one)).toBe(false);
    expect(holdsFor({ use: 'own' }, one)).toBe(true);
    expect(holdsFor({ age: { under: 35, unsure: 35 } }, { ...one, age: 35 })).toContain('unclear');
  });
  it('a rule gives way only to one that holds', () => {
    const rules = [
      rule({ id: 'usual', test: 'value', limit: 0.8, worth: 'price', givesWayTo: 'young' }),
      rule({ id: 'young', test: 'value', limit: 0.9, worth: 'price', who: { age: { under: 36 } } }),
    ];
    const by = (age: number) => loanRange({ ...one, age }, rules, '2027').binding.by;
    expect([by(35), by(36)]).toEqual(['young', 'usual']);
    expect(loanRange(one, rules, '2027').binding).toEqual({});
  });
  it('refuses amounts that can’t be', () => {
    expect(() => loanRange({ ...one, price: -1 }, [], '2027')).toThrow();
    expect(() => loanRange({ ...one, years: 0 }, [], '2027')).toThrow();
    for (const bad of [
      { homesOwned: -1 },
      { homesOwned: 1.5 },
      { otherLoans: [1.1] },
      { age: Number.NaN },
      { coBorrowerAges: [-1] },
    ]) {
      expect(() => loanRange({ ...one, ...bad }, [], '2027')).toThrow();
    }
  });
  it('leaves the rule for all buyers together as it was', () => {
    const facts = { cash: 0.2, deposit: 0.25, rate: 0.04, years: 25 };
    const now = { atWork: 1, pay: 1, savings: 1, rate: 0.04, forced: 0 };
    const before = buyersPay(facts, now);
    loanRange(one, [rule({ id: 'v', test: 'value', limit: 0.1, worth: 'price' })], '2027');
    expect([before, buyersPay(facts, now)]).toEqual([1, 1]);
  });
});
