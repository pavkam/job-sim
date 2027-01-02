import { describe, expect, it } from 'vitest';
import * as money from './money-review.mjs';
import { AIMS, DOUBTS, LAWS, NUMBERS } from './money-passages.mjs';
import { FUND_RULES, FUND_SUMS, NO_FUND, SIZES } from './fund-passages.mjs';

const word = (text: string, x: number, y: number, tall = 9) => ({ text, x, y, right: x + 5 * text.length, bottom: y + tall });
const heads = [{ column: 'dollar', count: 37 }, { column: 'euro', count: 25 }];
const rows = [{ row: 'peg', first: 'Peg', last: '(2)' }, { row: 'float', first: 'Float', last: '(3)' }];
const page = [
  word('(37)', 150, 200),
  word('(25)', 250, 200),
  word('Peg', 90, 240),
  word('(2)', 90, 250),
  word('Float', 90, 300),
  word('(3)', 90, 310),
  word('Guinea', 150, 220),
  word('5', 180.5, 220, 5),
  word('Equatorial', 250, 220),
  word('Guinea', 250, 230),
  word('Timor-', 150, 300),
  word('Leste', 150, 310),
  word('Dem.', 250, 320),
  word('Congo', 273, 320),
  word('Source:', 90, 400),
  word('Guinea', 150, 420),
];

describe('a table read by place', () => {
  const at = money.tablePage(page, rows, heads);
  it('finds the row, the column and the notes of a name', () => {
    expect(at('Guinea')).toEqual([{ row: 'peg', column: 'dollar', marks: [5] }]);
  });
  it('tells names apart that hold one another', () => {
    expect(at('Equatorial Guinea')).toEqual([{ row: 'peg', column: 'euro', marks: [] }]);
    expect(at('Congo')).toEqual([]);
  });
  it('follows a name over the end of a line', () => {
    expect(at('Timor-Leste')).toEqual([{ row: 'float', column: 'dollar', marks: [] }]);
  });
  it('ends each row as far below its name as it began above', () => {
    expect(money.rowEnds(0, [10, 25])).toEqual([20, 30]);
  });
  it('reads words with their places', () => {
    const [first] = money.wordsOf('<word xMin="1.5" yMin="2" xMax="3" yMax="4">A &amp; B</word>');
    expect(first).toEqual({ x: 1.5, y: 2, right: 3, bottom: 4, text: 'A & B' });
  });
});

describe('rates and prices', () => {
  it('turns years of prices into one rate', () => {
    expect(money.yearly([0.1, 0.1])).toBeCloseTo(0.1, 12);
    expect(money.yearly([0.21, 0])).toBeCloseTo(0.1, 12);
  });
  it('finds how far loans follow the bank over twelve months', () => {
    const bank = { '2020-M01': 1, '2021-M01': 3, '2022-M01': 2 };
    const loans = { '2020-M01': 10, '2021-M01': 11, '2022-M01': 10.5 };
    const { points, pairs } = money.follows(bank, loans);
    expect(points).toBeCloseTo(0.5, 12);
    expect(pairs).toBe(2);
  });
  it('leaves out a month that one of both lacks', () => {
    expect(money.follows({ '2020-M01': 1, '2021-M01': 2 }, { '2021-M01': 4 }).pairs).toBe(0);
  });
  it('weighs the rates of other moneys by trade and counts each money once', () => {
    const places = [
      { money: 'EUR', trade: 1, rate: 0.02 },
      { money: 'EUR', trade: 1, rate: 0.02 },
      { money: 'USA', trade: 2, rate: 0.04 },
      { money: 'JPN', trade: 9, rate: 0.5 },
    ];
    const { rate, moneys } = money.ratesElsewhere(places, 'JPN');
    expect(rate).toBeCloseTo(0.03, 12);
    expect(moneys).toBe(2);
  });
  it('measures how far an anchor drifts, and what was bought in a year', () => {
    expect(money.drift([1, 1.1, 0.9]).most).toBeCloseTo(0.1, 12);
    expect(money.boughtYearly([1, 2, 3])).toBe(24);
  });
});

describe('passages', () => {
  it('ties every doubt to a record that the passages know', () => {
    for (const id of Object.keys(DOUBTS)) {
      expect(AIMS[id.split('/')[0] ?? '']).toBeDefined();
    }
  });
  it('gives every answer a passage long enough to decide it', () => {
    const all = [AIMS, ...Object.values(LAWS), ...Object.values(FUND_RULES)].flatMap(list => Object.values(list));
    expect(all.length).toBeGreaterThan(100);
    expect(all.filter(([, file, passage]) => !file || passage.length < 20)).toEqual([]);
  });
  it('captures a number in every pattern', () => {
    const all = [...Object.values(NUMBERS).flatMap(list => Object.values(list)), ...Object.values(SIZES)];
    expect(all.filter(([, pattern]) => !/\((?!\?)/.test(pattern.source.replace(/\\\(/g, '')))).toEqual([]);
  });
  it('knows a report that denies a fund from one that describes it', () => {
    expect(NO_FUND.test('Austria has no sovereign wealth fund.')).toBe(true);
    expect(NO_FUND.test('Neither the government nor any entity maintains a sovereign wealth fund.')).toBe(true);
    expect(NO_FUND.test('The sovereign wealth fund does not publish its size.')).toBe(false);
  });
  it('takes both planned transfers together for Kazakhstan', () => {
    expect(FUND_SUMS.swf_out_per_in?.KAZ?.[2]([2, 1], 2)).toBe(1.5);
  });
});
