/**
 * How much one named borrower may borrow by the rules for lenders: an experiment beside a run. No run reads it. A ceiling says nothing about
 * what people borrow, and the part of its loans that a lender may grant above a ceiling is not the chance of getting one.
 * See docs/model/loan-rules.md.
 */
import { firstDay, type Day } from './homeAssessment';
import { loanPerPayment } from './homeMoney';

/** An end of a range. At `unsure` the texts disagree or don't say, so nobody can tell on which side it falls. */
export interface Range<N> {
  readonly under?: N;
  readonly upTo?: N;
  readonly over?: N;
  readonly from?: N;
  readonly unsure?: N;
}
export type LoanKind = 'new' | 'top-up' | 'bridging';

/** Whom a rule holds for. Without an entry it holds for all. */
export interface Who<N> {
  readonly first?: boolean;
  readonly use?: 'own' | 'other';
  readonly kinds?: readonly LoanKind[];
  readonly age?: Range<N>;
  /** Homes that the borrowers together own before this one. */
  readonly homesOwned?: Range<N>;
  /** Some laws specify a fallback when a lender attempted verification without success. */
  readonly countUnverified?: boolean;
  readonly allAges?: true;
  /** Years since any of the borrowers last owned a home. */
  readonly yearsSinceOwned?: Range<N>;
  /** Other home loans that still run, and whether over half of each has been paid back. */
  readonly otherLoans?: 'none' | 'over half repaid' | 'less repaid';
  readonly guaranteed?: boolean;
  readonly green?: boolean;
  readonly indexed?: boolean;
  /** Income after tax a month, in the money of the country. */
  readonly net?: Range<N>;
  /** Years for which the rate is fixed. */
  readonly fixedYears?: Range<N>;
}

export interface Allowance<N> {
  /** Part of all new loans of a lender that may go beyond the limit. */
  readonly share: N;
  readonly of: 'number of loans' | 'amount lent' | 'not stated';
  readonly per: 'quarter' | 'half year' | 'year' | 'not stated';
  readonly also?: { readonly per: 'quarter' | 'half year'; readonly share: N };
  /** What the part is taken of, where the rule says more. */
  readonly base?: string;
  /** How far such a loan may go. Without it the rule gives no end. */
  readonly upTo?: N;
  /** Parts of it that are kept for own homes and for first buyers. They can overlap. */
  readonly reserved?: { readonly own?: N; readonly first?: N; readonly disputed?: string };
}

export interface LoanRule<N> {
  readonly id: string;
  readonly iso3: string;
  /**
   * value: loan over the worth of the home. payment: all loan payments over income. income: this loan over a year's income. debt: all debts
   * over a year's income. term: years to repay. left: what stays each month after all payments, in the money of the country. flow: a
   * line that only part of all new loans may cross, and no limit for a person.
   */
  readonly test: 'value' | 'payment' | 'income' | 'debt' | 'term' | 'left' | 'flow';
  /** Left out where a test exists and its limit isn't known or isn't one number. */
  readonly limit?: N;
  readonly force: 'binding' | 'recommended' | 'comply or explain' | 'supervisors expect it';
  /** Register only: the national text wasn't read. Disputed: two texts of authorities disagree, so it isn't used. */
  readonly evidence: 'text read' | 'register only' | 'disputed';
  readonly from?: Day;
  /** The last day on which it holds. */
  readonly until?: Day;
  readonly who?: Who<N>;
  /** The rule that takes the place of this one for those whom it holds for. */
  readonly givesWayTo?: string;
  /** What the loan is measured against, for `value`. */
  readonly worth?:
    | 'price'
    | 'appraisal'
    | 'lower of price and appraisal'
    | 'home that is sold'
    | 'purchase and both valuations';
  /** Which income counts. */
  readonly income?: 'gross' | 'net' | 'net before tax' | 'net after basic living costs';
  /** The payment that is tested isn't the one in the contract. */
  readonly stress?: {
    /** Points on top of the rate, by how many years the loan runs: the last entry whose `over` is below them. */
    readonly add?: readonly { readonly over: N; readonly points: N }[];
    /** Only for a rate that can change before the loan is repaid. */
    readonly onlyIfMoving?: true;
    readonly floor?: N;
    /** The payment is reckoned over at most so many years. */
    readonly years?: N;
  };
  readonly allowance?: Allowance<N>;
  readonly unknown?: readonly string[];
}

/** What isn't known stays out, and tests that need it then have no answer. Money is in one currency. */
export interface Borrower {
  readonly name: string;
  readonly kind: LoanKind;
  readonly price?: number;
  readonly appraisal?: number;
  readonly lenderValuation?: number;
  /** Outstanding principal secured by this property, distinct from all other debt. */
  readonly onThisHome?: number;
  /** For a bridging loan. */
  readonly oldHome?: number;
  readonly use: 'own' | 'other';
  readonly first?: boolean;
  readonly age?: number;
  readonly homesOwned?: number | 'not established';
  readonly coBorrowerAges?: readonly number[];
  /** Infinity where none of them ever did. */
  readonly yearsSinceOwned?: number;
  /** For each other home loan, the part that has been paid back. */
  readonly otherLoans?: readonly number[];
  readonly guaranteed?: boolean;
  readonly green?: boolean;
  readonly indexed?: boolean;
  readonly grossAYear?: number;
  readonly netBeforeTaxAYear?: number;
  readonly netAMonth?: number;
  readonly basicCosts?: number;
  /** What they pay each month for loans that they already have, and what they still owe. */
  readonly otherPayments?: number;
  readonly otherDebt?: number;
  readonly rate?: number;
  readonly years?: number;
  /** As many as `years` where the rate never changes. */
  readonly fixedYears?: number;
}

const inRange = (range: Range<number>, x: number): boolean | undefined =>
  x === range.unsure
    ? undefined
    : (range.under === undefined || x < range.under) &&
      x <= (range.upTo ?? Infinity) &&
      (range.over === undefined || x > range.over) &&
      x >= (range.from ?? -Infinity);
const repaidOf = (loans: readonly number[]): Who<number>['otherLoans'] =>
  loans.length === 0
    ? 'none'
    : loans.every(part => part > 0.5)
      ? 'over half repaid'
      : 'less repaid';

/** Whether a rule holds for a borrower: true, false, or what is missing to say so. */
export function holdsFor(who: Who<number>, one: Borrower): boolean | string {
  const unsure: string[] = [];
  const same = (wanted: unknown, is: unknown, name: string): boolean => {
    if (wanted !== undefined && is === undefined) {
      unsure.push(name);
    }
    return wanted === undefined || is === undefined || wanted === is;
  };
  const within = (range: Range<number> | undefined, x: number | undefined, name: string) => {
    const found = range && x !== undefined ? inRange(range, x) : undefined;
    if (range && found === undefined) {
      unsure.push(x === undefined ? name : `${name}: the rule is unclear at ${x}`);
    }
    return found !== false;
  };
  const holds = [
    same(who.first, one.first, 'first buyer'),
    same(who.use, one.use, 'use'),
    !who.kinds || who.kinds.includes(one.kind),
    within(who.age, one.age, 'age'),
    !who.allAges ||
      (one.coBorrowerAges ?? []).every(age => within(who.age, age, 'age of another borrower')),
    same(
      who.countUnverified,
      one.homesOwned === undefined ? undefined : one.homesOwned === 'not established',
      'verification of homes owned',
    ),
    one.homesOwned === 'not established'
      ? !who.homesOwned
      : within(who.homesOwned, one.homesOwned, 'homes owned'),
    within(who.yearsSinceOwned, one.yearsSinceOwned, 'years since a home was owned'),
    same(who.otherLoans, one.otherLoans && repaidOf(one.otherLoans), 'other home loans'),
    same(who.guaranteed, one.guaranteed, 'guarantee'),
    same(who.green, one.green, 'energy class'),
    same(who.indexed, one.indexed, 'indexed loan'),
    within(who.net, one.netAMonth, 'net income'),
    within(who.fixedYears, one.fixedYears, 'years with a fixed rate'),
  ].every(Boolean);
  return holds && unsure.length > 0 ? unsure.join(', ') : holds;
}

const isAmount = (x: number | undefined): x is number => x !== undefined && x >= 0;
type Found = number | string;

function worthOf(rule: LoanRule<number>, one: Borrower): Found {
  const { price, appraisal, oldHome } = one;
  switch (rule.worth) {
    case 'price':
      return price ?? 'price';
    case 'appraisal':
      return appraisal ?? 'appraisal';
    case 'lower of price and appraisal':
      return price === undefined || appraisal === undefined
        ? 'price and appraisal'
        : Math.min(price, appraisal);
    case 'purchase and both valuations':
      return price === undefined || appraisal === undefined || one.lenderValuation === undefined
        ? 'price and both the external and lender valuations'
        : Math.min(price, appraisal, one.lenderValuation);
    case 'home that is sold':
      return oldHome ?? 'worth of the home that is sold';
    case undefined:
      // Where the rule isn't known, it doesn't matter as long as both are the same.
      return price !== undefined && price === appraisal
        ? price
        : 'whether price or appraisal counts';
  }
}
function incomeAMonth(rule: LoanRule<number>, one: Borrower): Found {
  switch (rule.income) {
    case 'gross':
      return one.grossAYear === undefined ? 'gross income' : one.grossAYear / 12;
    case 'net':
      return one.netAMonth ?? 'net income';
    case 'net before tax':
      return one.netBeforeTaxAYear === undefined
        ? 'net income before tax'
        : one.netBeforeTaxAYear / 12;
    case 'net after basic living costs':
      return one.netAMonth === undefined || one.basicCosts === undefined
        ? 'net income and basic living costs'
        : Math.max(0, one.netAMonth - one.basicCosts);
    case undefined:
      return 'which income counts';
  }
}
/** The loan that a payment a month carries, at the rate and over the years of the test. */
function loanFor(payment: number, rule: LoanRule<number>, one: Borrower, years: number): Found {
  const { rate, fixedYears } = one;
  if (rate === undefined) {
    return 'interest rate';
  }
  const { add, onlyIfMoving, floor = 0, years: most = Infinity } = rule.stress ?? {};
  if (onlyIfMoving && fixedYears === undefined) {
    return 'years with a fixed rate';
  }
  const moves = !onlyIfMoving || fixedYears! < years;
  const points = moves ? (add?.findLast(({ over }) => years > over)?.points ?? 0) : 0;
  const tested = moves ? Math.max(floor, rate + points) : rate;
  return Math.max(0, payment) * loanPerPayment(tested / 12, 12 * Math.min(years, most));
}

/** The largest loan under one test, or what is missing. */
function amountBy(
  rule: LoanRule<number>,
  limit: number | undefined,
  one: Borrower,
  years: number | undefined,
): Found {
  if (limit === undefined) {
    return 'the limit';
  }
  if (rule.test === 'value') {
    const worth = worthOf(rule, one);
    if (typeof worth === 'string') {
      return worth;
    }
    if (rule.worth === 'purchase and both valuations') {
      const secured = one.onThisHome ?? (one.otherDebt === 0 ? 0 : undefined);
      return secured === undefined
        ? 'existing loans on the same property'
        : Math.max(0, limit * worth - secured);
    }
    return limit * worth;
  }
  const income = incomeAMonth(rule, one);
  if (typeof income === 'string') {
    return income;
  }
  if (rule.test === 'income') {
    return limit * income * 12;
  }
  if (rule.test === 'debt') {
    return one.otherDebt === undefined
      ? 'other debts'
      : Math.max(0, limit * income * 12 - one.otherDebt);
  }
  if (one.otherPayments === undefined || years === undefined) {
    return one.otherPayments === undefined ? 'payments on other loans' : 'years to repay';
  }
  const free = rule.test === 'left' ? income - limit : limit * income;
  return loanFor(free - one.otherPayments, rule, one, years);
}

export interface TestResult {
  readonly id: string;
  readonly test: LoanRule<number>['test'];
  readonly force: LoanRule<number>['force'];
  /** The largest loan that passes. */
  readonly most?: number;
  /** The same for a loan that the lender counts against its allowance. 'no limit' where the rule gives no end. */
  readonly excepted?: number | 'no limit';
  readonly unknown?: string;
  readonly registerOnly?: true;
}
export interface Largest {
  /** The largest loan under the tests that have an answer. Undefined where none has. */
  readonly most?: number;
  /** The test that gives it. */
  readonly by?: string;
}
export interface LoanRange {
  readonly borrower: string;
  readonly on: Day;
  /** Years that the tests count, after the limit on the term. */
  readonly years?: number;
  readonly advisedYears?: number;
  readonly exceptedYears?: number;
  readonly tests: readonly TestResult[];
  /** By binding rules alone, and with those that are only recommended or expected. */
  readonly binding: Largest;
  readonly advised: Largest;
  /** The binding rules again, if the lender uses its allowance wherever there is one. */
  readonly excepted: Largest;
  /** Tests without an answer. While there are any, the amounts are at most, not exactly. */
  readonly unknown: readonly string[];
  /** Lines that only part of a lender's loans may cross. They don't bind a person. */
  readonly flows: readonly string[];
}

const isOn = ({ from, until }: LoanRule<number>, day: string): boolean | undefined =>
  until !== undefined && firstDay(until) < day
    ? false
    : from === undefined
      ? undefined
      : firstDay(from) <= day;
function least(all: readonly (readonly [string, number | undefined])[]): Largest {
  const known = all.filter((one): one is readonly [string, number] => one[1] !== undefined);
  const [first] = [...known].sort((a, b) => a[1] - b[1]);
  return first ? { by: first[0], most: first[1] } : {};
}

export function loanRange(one: Borrower, rules: readonly LoanRule<number>[], on: Day): LoanRange {
  const amounts = [one.price, one.appraisal, one.grossAYear, one.netAMonth, one.rate, one.years];
  const debts = [one.otherPayments, one.otherDebt, one.basicCosts, one.oldHome, one.onThisHome];
  amounts.push(
    one.netBeforeTaxAYear,
    one.lenderValuation,
    one.age,
    one.fixedYears,
    ...(one.coBorrowerAges ?? []),
  );
  if (
    typeof one.homesOwned === 'number' &&
    (!Number.isInteger(one.homesOwned) || one.homesOwned < 0)
  ) {
    throw new Error('Count the homes as whole properties');
  }
  if (one.otherLoans?.some(part => !(part >= 0 && part <= 1))) {
    throw new Error('The repaid share must be between zero and one');
  }
  if (one.yearsSinceOwned !== undefined && !(one.yearsSinceOwned >= 0)) {
    throw new Error('Years since ownership cannot be negative');
  }
  if (![...amounts, ...debts].every(x => x === undefined || (isAmount(x) && x < Infinity))) {
    throw new Error(`${one.name} has an amount below zero or without end`);
  }
  if (one.years === 0) {
    throw new Error(`${one.name} needs time to repay`);
  }
  const day = firstDay(on);
  const unclear = new Map<string, string>();
  const holding = rules.filter(rule => {
    const dated = isOn(rule, day);
    const holds = dated === false ? false : holdsFor(rule.who ?? {}, one);
    if (holds === false) {
      return false;
    }
    if (dated === undefined || typeof holds === 'string') {
      unclear.set(rule.id, dated === undefined ? 'from when it holds' : String(holds));
    } else if (rule.evidence === 'disputed') {
      unclear.set(rule.id, 'texts of authorities disagree');
    }
    return true;
  });
  const here = holding.filter(({ id, givesWayTo }) => {
    if (!holding.some(other => other.id === givesWayTo)) {
      return true;
    }
    if (unclear.has(givesWayTo!)) {
      unclear.set(id, `whether ${givesWayTo!} takes its place`);
      return true;
    }
    return false;
  });
  const terms = here.filter(
    rule =>
      rule.test === 'term' &&
      rule.limit !== undefined &&
      !unclear.has(rule.id) &&
      rule.evidence !== 'register only',
  );
  const duration = (cases: readonly LoanRule<number>[], allowExceptions = false) =>
    one.years === undefined
      ? undefined
      : Math.min(
          one.years,
          ...cases.map(({ limit, allowance }) =>
            allowExceptions && allowance ? (allowance.upTo ?? Infinity) : (limit ?? Infinity),
          ),
        );
  const bindingTerms = terms.filter(rule => rule.force === 'binding');
  const years = duration(bindingTerms);
  const advisedYears = duration(terms);
  const exceptedYears = duration(bindingTerms, true);
  const advisedAmounts: [string, number][] = [];
  const tests = here
    .filter(({ test }) => test !== 'term' && test !== 'flow')
    .map((rule): TestResult => {
      const { id, test, force, allowance, evidence } = rule;
      const most = unclear.get(id) ?? amountBy(rule, rule.limit, one, years);
      const told = {
        id,
        test,
        force,
        ...(evidence === 'register only' && { registerOnly: true as const }),
      };
      if (typeof most === 'string') {
        return { ...told, unknown: most };
      }
      const withAdvice = amountBy(rule, rule.limit, one, advisedYears);
      if (typeof withAdvice === 'number' && evidence !== 'register only') {
        advisedAmounts.push([id, withAdvice]);
      }
      const beyond =
        allowance && allowance.upTo === undefined
          ? 'no limit'
          : amountBy(rule, allowance?.upTo ?? rule.limit, one, exceptedYears);
      return {
        ...told,
        most,
        ...(typeof beyond === 'number' || beyond === 'no limit'
          ? { excepted: beyond }
          : { unknown: beyond }),
      };
    });
  const bind = tests.filter(({ force, registerOnly }) => force === 'binding' && !registerOnly);
  return {
    borrower: one.name,
    on,
    ...(years !== undefined && { years, advisedYears, exceptedYears }),
    tests,
    binding: least(bind.map(({ id, most }) => [id, most])),
    advised: least(advisedAmounts),
    excepted: least(
      bind.map(({ id, excepted }) => [id, excepted === 'no limit' ? undefined : excepted]),
    ),
    unknown: [
      ...tests.flatMap(({ id, unknown }) => (unknown === undefined ? [] : [`${id}: ${unknown}`])),
      ...here
        .filter(({ id, test }) => (test === 'term' || test === 'flow') && unclear.has(id))
        .map(({ id }) => `${id}: ${unclear.get(id)!}`),
    ],
    flows: here.filter(({ id, test }) => test === 'flow' && !unclear.has(id)).map(({ id }) => id),
  };
}
