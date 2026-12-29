import { expect, test } from 'vitest';
import {
  dealCoins,
  peopleByFifth,
  peopleByWork,
  placeCoins,
  type Places,
  coinsOnPhone,
  fifthsOnPhone,
  PHONE,
  peopleInBlock,
  workRows,
} from './hundred';

const rows = { left: 200, right: 630, height: 400 };
const ROW = 80;
const apart = ({ x, y }: Places) =>
  new Set(Array.from(x, (value, k) => `${value.toFixed(1)} ${y[k]!.toFixed(1)}`)).size;

test('people are as high as the room allows, up to 56, the same in every row', () => {
  const counts = [20, 13, 13, 13, 13, 13, 8, 7];
  const low = peopleByWork(counts, rows);
  const high = peopleByWork(counts, { ...rows, right: 1000, height: 760 });
  expect(low.figureHeight).toBeLessThan(high.figureHeight);
  expect(high.figureHeight).toBe(56);
  expect(apart(low)).toBe(100);
  expect(apart(high)).toBe(100);
});

test('rows are as high as their lines need and fill the room together', () => {
  const counts = [85, 3, 3, 3, 2, 2, 1, 1];
  const { heights, tops, figureHeight } = peopleByWork(counts, rows);
  expect(figureHeight).toBeGreaterThanOrEqual(16);
  expect(heights[0]).toBeGreaterThan(2 * heights[1]!);
  expect(heights.reduce((a, b) => a + b, 0)).toBeCloseTo(400);
  expect(tops[1]).toBeCloseTo(heights[0]!);
});

test('a very full row gets several lines and stays inside its row', () => {
  const full = peopleByWork([72, 4, 4, 4, 4, 4, 4, 4], rows);
  const { heights } = full;
  expect(Math.max(...full.x)).toBeLessThan(630);
  expect(Math.max(...full.y.slice(0, 72))).toBeLessThanOrEqual(heights[0]!);
  expect(Math.min(...full.y.slice(72, 76))).toBeGreaterThan(heights[0]!);
  expect(apart(full)).toBe(100);
});

test('every fifth has twenty people, each in a place of their own', () => {
  const places = peopleByFifth(ROW);
  const inRow = Array<number>(5).fill(0);
  places.y.forEach(y => inRow[Math.floor((y - 1) / ROW)]!++);
  expect(inRow).toEqual([20, 20, 20, 20, 20]);
  expect(apart(places)).toBe(100);
});

test('only the surplus coins move from one question to the next', () => {
  const income = dealCoins([5, 10, 15, 22, 48], null);
  const wealth = dealCoins([0, 2, 6, 14, 78], income);
  expect(wealth.map(coins => coins.length)).toEqual([0, 2, 6, 14, 78]);
  expect(new Set(wealth.flat()).size).toBe(100);
  expect(wealth[4]!.slice(0, 48)).toEqual(income[4]);
});

test('even a row with every coin stays inside its height', () => {
  const { y } = placeCoins(dealCoins([0, 0, 0, 0, 100], null), ROW, 664);
  expect(Math.min(...y)).toBeGreaterThanOrEqual(4 * ROW);
  expect(Math.max(...y)).toBeLessThanOrEqual(5 * ROW);
});

test('coins never run under the amount, also on a narrow screen', () => {
  const { x } = placeCoins(dealCoins([4, 11, 19, 28, 38], null), ROW, 584);
  expect(Math.max(...x)).toBeLessThan(584 - 60);
});

test('on a phone everybody and every coin has a place of their own inside the width', () => {
  for (const width of [288, 358, 608]) {
    const block = peopleInBlock(width);
    const fifths = fifthsOnPhone(width);
    const coins = coinsOnPhone(dealCoins([0, 0, 2, 11, 87], null), width);
    for (const places of [block, fifths, coins]) {
      expect(apart(places)).toBe(100);
      expect(Math.min(...places.x)).toBeGreaterThan(0);
      expect(Math.max(...places.x)).toBeLessThan(width);
    }
    expect(Math.max(...block.y)).toBeLessThanOrEqual(5 * PHONE.line);
    expect(Math.max(...coins.y) + PHONE.coin / 2).toBeLessThanOrEqual(5 * PHONE.moneyRow);
  }
});

test('in a low window the rows close up, so that nobody stands below the room', () => {
  // The room at 1280 x 800, for the United States and for a country of farmers.
  for (const counts of [
    [1, 5, 15, 14, 18, 8, 27, 12],
    [85, 2, 3, 4, 2, 1, 2, 1],
  ]) {
    const { heights, figureHeight } = workRows(counts, 170, 296);
    expect(heights.reduce((sum, one) => sum + one, 0)).toBeLessThanOrEqual(297);
    expect(figureHeight).toBeGreaterThanOrEqual(16);
  }
});
