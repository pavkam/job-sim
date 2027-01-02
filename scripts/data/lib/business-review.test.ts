import { describe, expect, it } from 'vitest';
import {
  automatableShare,
  bandShares,
  broadShares,
  detailedShares,
  exposureOf,
  leftAfterCosts,
  lifeShare,
  livesOf,
  partOfFive,
  returnsOf,
  surveysOf,
} from './business-review.mjs';
import {
  QUIET,
  aliveAfter,
  cashShares,
  cashWeek,
  claimsOf,
  closingBySize,
  forMoney,
  indexOf,
  middleOfClasses,
  monthsOfCash,
  reasonsOf,
  startOfYear,
  turnover,
} from './business-review-more.mjs';

const ilo = (place: string, kind: string, sizes: Record<string, number>) =>
  Object.entries(sizes).map(([size, n]) => ({
    ref_area: place,
    source: 'BA:1',
    time: '2020',
    sex: 'SEX_T',
    classif1: 'ECO_AGGREGATE_MAN',
    classif2: `EST_${kind}_${size}`,
    obs_value: String(n),
  }));
const only = (rows: Record<string, string>[]) => {
  const [survey] = [...surveysOf(rows).values()];
  if (!survey) {
    throw new Error('no survey');
  }
  return survey;
};

describe('people by the size of their workplace', () => {
  const full = { S1: 10, 'S2-4': 10, 'S5-9': 20, 'S10-19': 20, 'S20-49': 10, SGE50: 30 };

  it('adds detailed sizes into three bands, and leaves the unknown out', () => {
    expect(detailedShares(only(ilo('KOS', 'DETAILS', { ...full, X: 20 })))).toEqual({ small: 0.4, middle: 0.3, large: 0.3 });
    expect(only(ilo('KOS', 'DETAILS', full)).place).toBe('XKX');
  });
  it('uses no survey where too many sizes are unknown, or where 5–9 is missing', () => {
    expect(detailedShares(only(ilo('AAA', 'DETAILS', { ...full, X: 34 })))).toBeUndefined();
    const { 'S5-9': _, ...without } = full;
    expect(_ > 0 && detailedShares(only(ilo('AAA', 'DETAILS', without)))).toBeUndefined();
  });
  it('splits 5–49 where a survey shows only three sizes', () => {
    const part = partOfFive(only(ilo('AAA', 'DETAILS', full)));
    expect(part).toBe(0.4);
    const broad = broadShares(only(ilo('BBB', 'AGGREGATE', { 'S1-4': 20, 'S5-49': 50, SGE50: 30 })), 0.4);
    expect(broad?.small).toBeCloseTo(0.4);
    expect(broad?.middle).toBeCloseTo(0.3);
    expect(broad?.large).toBeCloseTo(0.3);
  });
  it('takes no share of a table with a size kept back', () => {
    const count = (size: string) => ({ a: 1, b: 2 })[size];
    expect(bandShares(count, { small: ['a'], middle: ['b'], large: ['c'] })).toBeUndefined();
  });
});

describe('openings, closings and survival', () => {
  const quiet = (firms: number, gone: string) =>
    indexOf(
      QUIET.flatMap(year => [
        { year: String(year), code: '1111', firms: String(firms), firmdeath_firms: gone },
        { year: String(year), code: '2222', firms: '10', firmdeath_firms: 'D' },
      ]),
      'code',
    );
  const asked = { there: 'firms', gone: 'firmdeath_firms' };

  it('divides those that went by all that were there, and leaves a small hidden branch out', () => {
    expect(turnover(quiet(900, '100'), ['1111', '2222'], asked)).toBeCloseTo(0.1);
  });
  it('gives no number where too much is hidden', () => {
    expect(turnover(quiet(100, '10'), ['1111', '2222'], asked)).toBeUndefined();
  });
  it('follows the companies of one year to their age later on', () => {
    const rows = [
      { year: '2014', code: '1111', fage: 'a) 0', firms: '200' },
      { year: '2017', code: '1111', fage: 'd) 3', firms: '120' },
    ];
    expect(aliveAfter(indexOf(rows, 'code', 'fage'), ['1111'], 2014, 3)).toBe(0.6);
  });
  it('keeps companies and their staff apart', () => {
    const row = { firms: '90', firmdeath_firms: '10', emp: '990', firmdeath_emp: '10' };
    expect(closingBySize(() => [{ row }])).toEqual({ companies: 0.1, staff: 0.01 });
  });
  it('goes back from March to the start of the year', () => {
    const row = { estabs: '100', estabs_entry: '10', estabs_exit: '5', emp: '1000', net_job_creation: '50', job_destruction_deaths: '19' };
    expect(startOfYear([row])).toEqual({ places: 95, went: 5, staff: 950, hit: 19 });
    expect(startOfYear([row, undefined])).toBeUndefined();
  });
  it('needs the years elapsed to fit the age that a record names', () => {
    expect(livesOf('KOR, C13_14, YS3_R of 2022 for entrants of 2019')).toMatchObject({reported:true,age:3,born:2019});
    expect(()=>livesOf('KOR, C13_14, YS3_R of 2022 for entrants of 2017')).toThrow();
    expect(livesOf('KOR, C13_14, YS3 of 2022 over B of 2019')).toMatchObject({ branches: ['C13_14'], age: 3, born: 2019 });
    expect(() => livesOf('KOR, C13_14, YS3 of 2022 over B of 2018')).toThrow();
  });
  it('adds the parts of a branch that is shown only in parts', () => {
    const cells: Record<string, number> = { 'C13 YS3 2022': 30, 'C14 YS3 2022': 30, 'C13_14 B 2019': 100 };
    const found = lifeShare((branch, name, _type, year) => cells[`${branch} ${name} ${year}`], livesOf('KOR, C13_14, YS3 of 2022 over B of 2019'), 'ENT_EMP');
    expect(found?.value).toBe(0.6);
  });
});

describe('cash, start money and reasons', () => {
  it('places the middle on a straight line in the lowest class and on ratios above it', () => {
    const classes = [
      { from: 0, to: 100, n: 1 },
      { from: 100, to: 400, n: 2 },
      { from: 400, to: Infinity, n: 1 },
    ];
    expect(middleOfClasses(classes)).toBeCloseTo(200);
    expect(middleOfClasses([{ from: 0, to: 100, n: 4 }])).toBe(50);
    expect(() => middleOfClasses([{ from: 100, to: Infinity, n: 1 }])).toThrow();
  });
  it('leaves those who do not know out and weighs branches by their companies', () => {
    const week = cashWeek([
      [],
      ['111', '', 'How would you describe the cash on hand', '', 'Do not know', '20%'],
      ['111', '', 'How would you describe the cash on hand', '', '1-2 months of business operations', '20%'],
      ['111', '', 'How would you describe the cash on hand', '', '3 or more months of business operations', '40%'],
    ]);
    const shares = cashShares([week, week, week], ['111'], () => 5);
    expect(shares?.long).toBeCloseTo(0.5);
    expect(shares?.short).toBeCloseTo(0.25);
    expect(cashShares([week, week], ['111'], () => 5)).toBeUndefined();
    expect(monthsOfCash({ short: 0.5, long: 0.2 })).toBeCloseTo((28 * 12) / 365.25);
    expect(monthsOfCash({ short: 0.2, long: 0.5 })).toBeCloseTo(2.5);
  });
  it('counts several reasons of one owner, over all that stopped', () => {
    const named = (cells: Record<string, number>) => reasonsOf((_, answer) => cells[answer], '00');
    const late = named({ LS: 110, LI: 10, LM: 30, LJ: 20 });
    expect([late.stopped, late.share('LM'), late.share('LK')]).toEqual([100, 0.3, undefined]);
    const early = named({ LS: 100, LI: 0, LM: 20, LJ: 10, LK: 10 });
    // What the later survey hides, LK, comes from the earlier one.
    expect(forMoney(late, early)).toBeCloseTo(50 / 100);
  });
});

describe('costs of companies', () => {
  it('bounds what is left where the line is kept back', () => {
    const blank = ['', '', ''];
    const sheet = [
      blank,
      blank,
      blank,
      blank,
      ['Item', 'All', 'Shops', ''],
      ['', 'Total', 'Total', 'Food'],
      ['Business receipts', '300', '200', '100'],
      ['Total receipts', '300', '200', '100'],
      ['Total deductions', '250', '160', '[d]'],
      ['Rents paid', '100', '60', '40'],
      ['Interest paid', '150', '100', '[d]'],
      ['Total receipts less total deductions', '50', '40', '[d]'],
      ['Net income (less deficit)', '50', '40', '12'],
      ['Foreign deemed income', '0', '0', '0'],
      ['Tax-exempt interest', '0', '0', '0'],
    ];
    const food = returnsOf(sheet).columns.filter(c => c.name === 'Food');
    expect(leftAfterCosts(sheet, food)).toEqual({ low: 0.12, high: 0.12, middle: 0.12 });
  });
  it('counts a task that both AI and robots could do once', () => {
    const exposure = exposureOf([
      { group: '4', people: 3, ai: 0.4, robots: 0 },
      { group: '4', people: 1, ai: 0.8, robots: 0.4 },
    ]);
    expect(exposure['4']?.ai).toBeCloseTo(0.5);
    const found = automatableShare(0.2, { 4: 10 }, { 4: { ai: 0.5, robots: 0.5 } });
    expect(found.value).toBeCloseTo(0.15);
  });
});

describe('loans between countries', () => {
  it('gives lenders that keep loans back what the others leave', () => {
    const line = (instrument: string, lender: string, borrower: string, value: string) => {
      const cells = Array.from({ length: 17 }, () => '');
      [instrument, 'TO1', 'A', '5J', 'A', lender, 'A', borrower, 'N'].forEach((cell, i) => {
        cells[6 + i] = `${cell}: words`;
      });
      cells[16] = value;
      return cells;
    };
    const claims = claimsOf([
      line('A', 'DE', '5J', '100'),
      line('G', 'DE', '5J', '80'),
      line('A', 'JP', '5J', '200'),
      line('A', 'SA', '5J', '50'),
      line('G', '5A', '5J', '205'),
      line('A', 'JP', 'US', '60'),
    ]);
    expect(claims.secret).toEqual(['JP', 'SA']);
    expect(claims.share('JP')).toBe(0.5);
    expect(claims.loans('DE')).toBe(80e6);
    expect(claims.at('A', 'JP', 'US')).toBe(60e6);
  });
});
