/** Dated limits on home loans at their boundaries. The borrowers and their money are made up. */
import { describe, expect, it } from 'vitest';
import { loanPerPayment } from '../../src/engine/model/homeMoney';
import { loanRange, type Borrower, type LoanRange } from '../../src/engine/model/loanRange';
import { tablesOfModel } from '../rows';
import { legalLoan, LIMITS, NO_LIMIT } from './index';
import { REGISTER } from './register';
import { plain } from './rule';

const ana: Borrower = {
  name: 'Ana, first home',
  kind: 'new',
  price: 200_000,
  appraisal: 200_000,
  lenderValuation: 200_000,
  use: 'own',
  first: true,
  age: 30,
  homesOwned: 0,
  yearsSinceOwned: Infinity,
  otherLoans: [],
  guaranteed: false,
  green: false,
  indexed: false,
  grossAYear: 48_000,
  netAMonth: 3000,
  basicCosts: 500,
  otherPayments: 0,
  otherDebt: 0,
  rate: 0.03,
  years: 30,
  fixedYears: 30,
};
const ben: Borrower = {
  ...ana,
  name: 'Ben, next home',
  first: false,
  homesOwned: 1,
  yearsSinceOwned: 0,
};
const test = (range: LoanRange, id: string) => range.tests.find(one => one.id === id);
const valueOf = (iso3: string, one: Borrower, on: string) =>
  legalLoan(iso3, one, on).tests.find(
    ({ test: of, force }) => of === 'value' && force === 'binding',
  )?.most;
const ids = (range: LoanRange): string[] => range.tests.map(({ id }) => id);
const limit = (id: string) => LIMITS.find(rule => rule.id === id)!;

describe('the list of the European Systemic Risk Board', () => {
  it('has 200 lines, 114 of them active, in 27 places', () => {
    const active = REGISTER.filter(line => line[5] === 'active');
    expect([REGISTER.length, active.length]).toEqual([200, 114]);
    expect(new Set(active.map(([, iso3]) => iso3)).size).toBe(27);
    expect(new Set(REGISTER.map(([name]) => name)).size).toBe(200);
  });
  it('ended four Swedish lines the day before the law that follows them', () => {
    const swedish = REGISTER.filter(([, iso3]) => iso3 === 'SWE');
    expect(swedish.map(line => [line[5], line[6]])).toEqual(
      Array.from({ length: 4 }, () => ['ended', '2026-03-31']),
    );
    const law = LIMITS.filter(({ iso3 }) => iso3 === 'SWE');
    expect(law.every(({ from, register }) => from === '2026-04-01' && !register)).toBe(true);
  });
});

describe('every limit', () => {
  it('covers the 27 places and Sweden, has a name of its own and names real lines of the list', () => {
    const places = new Set(LIMITS.map(({ iso3 }) => iso3));
    const listed = new Set(REGISTER.map(([, iso3]) => iso3));
    expect([...places].sort()).toEqual([...listed].sort());
    expect(new Set(LIMITS.map(({ id }) => id)).size).toBe(LIMITS.length);
    for (const { id, iso3, register = [], givesWayTo } of LIMITS) {
      for (const name of register) {
        expect(REGISTER.find(line => line[0] === name)?.slice(1, 2), `${id} ${name}`).toEqual([
          iso3,
        ]);
      }
      expect(givesWayTo === undefined || limit(givesWayTo).iso3 === iso3, id).toBe(true);
    }
  });
  it('says what is missing where it has no first day or no number', () => {
    for (const { id, limit: most, from, unknown } of LIMITS) {
      if (most === undefined || from === undefined) {
        expect(unknown?.length, id).toBeGreaterThan(0);
      }
    }
  });
  it('begins no earlier than the lines that it names', () => {
    for (const { id, from, register = [] } of LIMITS.filter(rule => rule.from && rule.register)) {
      const days = REGISTER.filter(([name]) => register.includes(name)).map(line => line[3]);
      expect(from! >= days.sort()[0]!, id).toBe(true);
    }
  });
  it('keeps what was only read on the list apart: Poland, Romania, Malta and Bulgaria', () => {
    for (const iso3 of ['POL', 'ROU', 'MLT', 'BGR']) {
      const own = LIMITS.filter(rule => rule.iso3 === iso3);
      expect(
        own.every(({ evidence }) => evidence === 'register only'),
        iso3,
      ).toBe(true);
    }
    expect(test(legalLoan('ROU', ana, '2027'), 'ROU-value-own')).toMatchObject({
      registerOnly: true,
    });
    expect(test(legalLoan('GRC', ana, '2027'), 'GRC-value-first')!.registerOnly).toBeUndefined();
  });
  it('tells a power from a limit', () => {
    expect(Object.keys(NO_LIMIT)).toEqual(['DEU', 'ESP', 'ITA']);
    for (const iso3 of Object.keys(NO_LIMIT)) {
      expect(LIMITS.some(rule => rule.iso3 === iso3)).toBe(false);
      expect(legalLoan(iso3, ana, '2027').binding).toEqual({});
    }
  });
  it('fills no observed loan ratio', () => {
    const seen = tablesOfModel().facts.filter(
      ({ cells }) => cells.indicator === 'home_loan_to_price',
    );
    expect(seen.map(({ cells }) => cells.iso3).sort()).toEqual(
      ['FRA', 'IRL', 'ITA', 'LVA', 'PRT', 'SVN', 'USA'].sort(),
    );
    const laws = new Set(LIMITS.map(({ at }) => at.source.id));
    laws.delete('acpr_lending_2025');
    expect(seen.filter(({ cells }) => laws.has(cells.source_id!))).toEqual([]);
  });
});

describe('the changes of 2026 and 2027', () => {
  it('Sweden: 90% for a new loan and 80% for a top-up, from April 2026', () => {
    expect(valueOf('SWE', ana, '2026-04-01')).toBeCloseTo(180_000, 6);
    expect(valueOf('SWE', { ...ana, kind: 'top-up' }, '2026-04-01')).toBeCloseTo(160_000, 6);
    expect(ids(legalLoan('SWE', ana, '2026-03-31'))).toEqual([]);
  });
  it('Finland: 95% for next buyers from July 2026, and 40 years from June', () => {
    expect(valueOf('FIN', ben, '2026-06-30')).toBeCloseTo(180_000, 6);
    expect(valueOf('FIN', ben, '2026-07-01')).toBeCloseTo(190_000, 6);
    const long = { ...ben, years: 50 };
    expect(legalLoan('FIN', long, '2026-05-31').years).toBe(30);
    expect(legalLoan('FIN', long, '2026-06-01').years).toBe(40);
  });
  it('Lithuania: who owned a home in the last five years is no first buyer', () => {
    const on = '2026-08-01';
    expect(valueOf('LTU', ana, on)).toBeCloseTo(180_000, 6);
    expect(valueOf('LTU', { ...ana, yearsSinceOwned: 4.9 }, on)).toBeCloseTo(170_000, 6);
    expect(valueOf('LTU', { ...ana, yearsSinceOwned: 5.1 }, on)).toBeCloseTo(180_000, 6);
    expect(legalLoan('LTU', { ...ana, yearsSinceOwned: 5 }, on).binding).toEqual({});
    expect(valueOf('LTU', { ...ben, otherLoans: [0.5] }, on)).toBeCloseTo(140_000, 6);
    expect(valueOf('LTU', { ...ben, otherLoans: [0.51, 0.9] }, on)).toBeCloseTo(170_000, 6);
    expect(valueOf('LTU', { ...ana, appraisal: 150_000 }, on)).toBeCloseTo(135_000, 6);
  });
  it('Portugal: 45% from August 2026, including age 35 on the longer term', () => {
    const share = (on: string) => {
      const range = legalLoan('PRT', { ...ana, otherPayments: 0 }, on);
      const paid = range.tests.find(({ test: of }) => of === 'payment')!.most!;
      return paid / loanPerPayment(0.03 / 12, 360) / 3000;
    };
    expect(share('2026-07-31')).toBeCloseTo(0.5, 9);
    expect(share('2026-08-01')).toBeCloseTo(0.45, 9);
    // Its limits are 'comply or explain', so they shorten no loan by force.
    const terms = (age: number) =>
      LIMITS.filter(
        ({ iso3, test: of, from }) => iso3 === 'PRT' && of === 'term' && from === '2026-08-01',
      )
        .map(plain)
        .map(rule => ({ ...rule, force: 'binding' as const }))
        .map(rule => loanRange({ ...ana, age, years: 45 }, [rule], '2027'));
    expect(terms(34).map(({ years }) => years)).toEqual([40, 45]);
    expect(terms(36).map(({ years }) => years)).toEqual([45, 35]);
    expect(terms(35).map(({ years }) => years)).toEqual([40, 45]);
    expect(legalLoan('PRT', { ...ana, age: 35, years: 45 }, '2027').advisedYears).toBe(40);
    expect(legalLoan('PRT', { ...ana, age: 36, years: 45 }, '2027').advisedYears).toBe(35);
  });
  it('Portugal: points on top go by the years, 5 and 10 on the lower side, and only where the rate moves', () => {
    const rule = { ...plain(limit('PRT-payment')), limit: 1 };
    const rateAt = (years: number, fixedYears: number): number => {
      const one = { ...ana, years, fixedYears };
      const most = loanRange(one, [rule], '2027').tests[0]!.most!;
      return [0, 0.005, 0.01, 0.015].find(
        points => Math.abs(3000 * loanPerPayment((0.03 + points) / 12, 12 * years) - most) < 1e-6,
      )!;
    };
    expect([4, 5, 6, 10, 11].map(years => rateAt(years, 0))).toEqual([
      0.005, 0.005, 0.01, 0.01, 0.015,
    ]);
    expect(rateAt(20, 20)).toBe(0);
  });
  it('Slovenia: 840 euros have to stay from January 2027', () => {
    const poor = { ...ana, netAMonth: 1200 };
    const left = test(legalLoan('SVN', poor, '2027-01-01'), 'SVN-left')!;
    expect(left.most).toBeCloseTo(360 * loanPerPayment(0.03 / 12, 360), 6);
    expect(test(legalLoan('SVN', { ...poor, netAMonth: 840 }, '2027'), 'SVN-left')!.most).toBe(0);
    expect(test(legalLoan('SVN', poor, '2026-12-31'), 'SVN-left')).toBeUndefined();
  });
  it('Luxembourg: 95% for a part of the homes to let, for 2027 alone', () => {
    const landlord = { ...ben, use: 'other' } as const;
    for (const [on, excepted] of [
      ['2026-12-31', 160_000],
      ['2027-01-01', 190_000],
      ['2027-12-31', 190_000],
      ['2028-01-01', 160_000],
    ] as const) {
      const range = legalLoan('LUX', landlord, on);
      expect(range.binding.most, on).toBeCloseTo(160_000, 6);
      expect(range.excepted.most, on).toBeCloseTo(excepted, 6);
    }
    expect(valueOf('LUX', ana, '2027')).toBe(200_000);
    expect(valueOf('LUX', ben, '2027')).toBeCloseTo(180_000, 6);
  });
  it('Slovakia starts the first-home treatment in January and the third-home limit in July', () => {
    const third = { ...ben, homesOwned: 2 };
    expect(valueOf('SVK', ana, '2026-12-31')).toBeUndefined();
    expect(valueOf('SVK', { ...ana, age: 35 }, '2027-01-01')).toBeCloseTo(180_000, 6);
    expect(valueOf('SVK', { ...ana, age: 36 }, '2027-01-01')).toBeCloseTo(160_000, 6);
    expect(valueOf('SVK', { ...ana, coBorrowerAges: [35, 36] }, '2027-01-01')).toBeCloseTo(
      160_000,
      6,
    );
    expect(valueOf('SVK', third, '2027-06-30')).toBeCloseTo(160_000, 6);
    expect(valueOf('SVK', third, '2027-07-01')).toBeCloseTo(140_000, 6);
    expect(valueOf('SVK', { ...ben, homesOwned: 'not established' }, '2027-07-01')).toBeCloseTo(
      140_000,
      6,
    );
    const { homesOwned, ...absent } = ben;
    expect(homesOwned).toBe(1);
    expect(valueOf('SVK', absent, '2027-07-01')).toBeUndefined();
    const parts = ['2027-06-30', '2027-07-01', '2028-01-01'].map(day => {
      const [id] = ids(legalLoan('SVK', third, day));
      return limit(id!).allowance!;
    });
    expect(parts.map(part => [part.of, part.per, part.share.value])).toEqual([
      ['amount lent', 'quarter', 0.2],
      ['amount lent', 'quarter', 0.1],
      ['amount lent', 'half year', 0.07],
    ]);
    expect(parts[2]!.also!.share.value).toBe(0.09);
    expect(parts[2]!.also!.per).toBe('quarter');
  });
  it('Slovakia deducts prior secured debt after taking the lowest of the three amounts', () => {
    const lower = { ...ben, lenderValuation: 160_000, otherDebt: 35_000, onThisHome: 20_000 };
    expect(valueOf('SVK', lower, '2028')).toBeCloseTo(108_000, 6);
    expect(legalLoan('SVK', lower, '2028').tests[0]!.excepted).toBeCloseTo(124_000, 6);
    const { lenderValuation, ...missing } = lower;
    expect(lenderValuation).toBe(160_000);
    expect(valueOf('SVK', missing, '2028')).toBeUndefined();
  });
  it('United Kingdom: 4.5 incomes is a line for lenders, by number of loans, and for nobody alone', () => {
    const before = legalLoan('GBR', ana, '2026-10-27');
    const after = legalLoan('GBR', ana, '2026-10-28');
    expect([before.flows, after.flows]).toEqual([['GBR-flow-by lender'], ['GBR-flow-all lenders']]);
    expect([after.binding, after.advised, after.tests]).toEqual([{}, {}, []]);
    expect(limit('GBR-flow-all lenders').allowance).toMatchObject({ of: 'number of loans' });
    expect(limit('GBR-flow-all lenders').allowance!.base).toContain('all lenders together');
  });
  it('Estonia: 6% is tested only where the rate can change', () => {
    const most = (fixedYears: number) =>
      test(legalLoan('EST', { ...ana, fixedYears }, '2027'), 'EST-payment')!.most!;
    expect(most(5)).toBeCloseTo(1500 * loanPerPayment(0.06 / 12, 360), 6);
    expect(most(30)).toBeCloseTo(1500 * loanPerPayment(0.03 / 12, 360), 6);
  });
  it('Ireland: a bridging loan goes by the old home and by no multiple of income', () => {
    const bridging: Borrower = { ...ben, kind: 'bridging', oldHome: 100_000 };
    const range = legalLoan('IRL', bridging, '2027');
    expect(ids(range)).toEqual(['IRL-value-bridging']);
    expect(range.binding.most).toBeCloseTo(90_000, 6);
  });
  it('France reserves 70% of the margin from first disbursement in July 2023', () => {
    const before = legalLoan('FRA', ana, '2023-06-30');
    const after = legalLoan('FRA', ana, '2023-07-01');
    expect(limit(ids(before)[0]!).allowance!.reserved!.own!.value).toBe(0.8);
    const { allowance } = limit(ids(after)[0]!);
    expect(allowance!.reserved!.first!.value).toBe(0.3);
    expect(allowance!.share.value * (1 - allowance!.reserved!.own!.value)).toBeCloseTo(0.06, 12);
    expect(test(after, 'FRA-payment')!.unknown).toBe('net income before tax');
    const stated = legalLoan('FRA', { ...ana, netBeforeTaxAYear: 36_000 }, '2027');
    expect(stated.binding.most).toBeCloseTo(1050 * loanPerPayment(0.03 / 12, 300), 6);
  });
});

describe('one borrower in Ireland', () => {
  it('a first buyer gets four incomes and the next one three and a half', () => {
    const rich = { price: 400_000, appraisal: 400_000 };
    const [first, next] = [ana, ben].map(one => legalLoan('IRL', { ...one, ...rich }, '2027'));
    expect(first!.binding).toEqual({ by: 'IRL-income-first', most: 192_000 });
    expect(next!.binding).toEqual({ by: 'IRL-income-next', most: 168_000 });
    // An exception has no end by the rule, and no run says how many get one.
    expect(first!.excepted).toEqual({});
    expect(test(first!, 'IRL-income-first')!.excepted).toBe('no limit');
    expect(first!.borrower).toBe('Ana, first home');
  });
  it('the home binds instead where it is cheap', () => {
    expect(legalLoan('IRL', ana, '2027').binding).toEqual({ by: 'IRL-value', most: 180_000 });
  });
});
