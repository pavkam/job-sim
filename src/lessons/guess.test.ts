import { describe, expect, test } from 'vitest';
import { drawTo, finished, valueInYear, withYear } from './guess';
import { MONTHS } from './questions';

const at = (month: number, value: number) => ({ month, value });

describe('drawing by hand', () => {
  test('starts at the beginning, wherever the hand comes down, and runs on level', () => {
    const { values, upTo } = drawTo(undefined, undefined, at(60, -0.06));
    expect(upTo).toBe(60);
    expect([values[0], values[30], values[60], values[MONTHS]]).toEqual([0, -0.03, -0.06, -0.06]);
  });

  test('follows the hand on and back', () => {
    const on = drawTo(drawTo(undefined, undefined, at(40, -0.04)), at(40, -0.04), at(80, 0));
    expect([on.values[60], on.values[MONTHS], on.upTo]).toEqual([-0.02, 0, 80]);
    const back = drawTo(on, at(80, 0), at(60, 0.02));
    expect([back.values[59], back.values[60], back.values[80]]).toEqual([on.values[59], 0.02, 0]);
    expect(back.upTo).toBe(80);
  });

  test('has no steps when the hand is between two months', () => {
    const slope = (month: number) => -0.001 * month;
    let guess = drawTo(undefined, undefined, at(0.7, slope(0.7)));
    for (let month = 0.7; month < 50; month += 0.7) {
      guess = drawTo(guess, at(month, slope(month)), at(month + 0.7, slope(month + 0.7)));
    }
    guess.values.slice(0, 50).forEach((value, month) => expect(value).toBeCloseTo(slope(month), 9));
  });

  test('a second stroke changes only the part it passes, and a mere click nothing', () => {
    const first = finished(drawTo(undefined, undefined, at(MONTHS, -0.12)));
    const down = drawTo(first, undefined, at(50, 0.05));
    expect(down).toEqual(first);
    const second = drawTo(down, at(50, 0.05), at(60, 0.05));
    expect(second.values.slice(0, 50)).toEqual(first.values.slice(0, 50));
    expect(second.values.slice(50, 61)).toEqual(Array(11).fill(0.05));
    expect(second.values.slice(61)).toEqual(first.values.slice(61));
  });

  test('the start stays where it is', () => {
    expect(drawTo(undefined, undefined, at(0, 0.1)).values[0]).toBe(0);
  });
});

test('by keyboard one year changes and the later ones follow', () => {
  const one = withYear(undefined, 2, -0.03);
  expect([0, 1, 2, 3, 9].map(year => valueInYear(one, year))).toEqual([0, 0, -0.03, -0.03, -0.03]);
  const two = withYear(one, 5, 0.01);
  expect([2, 4, 5, 9].map(year => valueInYear(two, year))).toEqual([-0.03, -0.03, 0.01, 0.01]);
});
