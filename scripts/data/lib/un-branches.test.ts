import { describe, expect, it } from 'vitest';
import {
  cutToFit,
  earnedByTheGround,
  minesAndPower,
  sectionsIn,
  spread,
  valueOf,
  withFood,
} from './un-branches.ts';

describe('the sections that a country reports', () => {
  const lines = new Map([
    ['B+C+D+E', 100],
    ['B', 10],
    ['C', 60],
    ['D', 20],
    ['R+S+T', 7],
  ]);
  it('finds a section that is missing in what is left of the sum', () => {
    expect(valueOf(lines, ['D', 'E'])).toBe(30);
    expect(valueOf(lines, ['R', 'S', 'T'])).toBe(7);
  });
  it('takes the printed line where a sum is smaller than its parts', () => {
    expect(
      valueOf(
        new Map([
          ['B+C+D+E', 80],
          ['B', 30],
          ['C', 40],
          ['E', 15],
        ]),
        ['D', 'E'],
      ),
    ).toBe(15);
  });
  it('says nothing about a section that nobody reports', () => {
    expect(valueOf(lines, ['A'])).toBeUndefined();
  });
  it('reads the lines that a record names', () => {
    expect(sectionsIn('D and E')).toEqual({ plus: ['D', 'E'], less: [] });
    expect(sectionsIn('R+S+T less S and T')).toEqual({ plus: ['R', 'S', 'T'], less: ['S', 'T'] });
  });
});

describe('inside a branch', () => {
  const sum = (shares: Map<string, number>) => [...shares.values()].reduce((a, b) => a + b, 0);
  it('keeps the whole, and what a kind has for certain', () => {
    const shares = spread(
      10,
      new Map([
        ['mining', 1],
        ['utilities', 3],
      ]),
      new Map([['utilities', 2]]),
    );
    expect(shares).toEqual(
      new Map([
        ['mining', 2],
        ['utilities', 8],
      ]),
    );
  });
  it('gives food its published part of the factories and leaves mining alone', () => {
    const shares = withFood(
      new Map([
        ['mining', 5],
        ['mfg_food', 2],
        ['mfg_light', 2],
        ['mfg_metal', 6],
      ]),
      0.5,
    );
    expect(shares).toEqual(
      new Map([
        ['mining', 5],
        ['mfg_food', 5],
        ['mfg_light', 1.25],
        ['mfg_metal', 3.75],
      ]),
    );
  });
  it('gives what is left over to the mines only where the ground earns much', () => {
    const usual = { mining: 0.002, utilities: 0.02 };
    expect(minesAndPower(0.1, 0.05, usual).get('mining')).toBeCloseTo(0.08);
    expect(minesAndPower(0.1, 0.001, usual).get('mining')).toBeCloseTo(0.002);
    expect(sum(minesAndPower(0.01, 0.05, usual))).toBeCloseTo(0.01);
  });
  it('takes the last three years in which the ground earned something', () => {
    const oil = new Map([
      [2021, 0],
      [2020, 0.03],
      [2019, 0.01],
      [2018, 0.02],
      [2017, 0.9],
    ]);
    expect(earnedByTheGround([oil])).toBeCloseTo(0.02);
    expect(earnedByTheGround([new Map()])).toBeUndefined();
  });
  it('cuts branches that add up to more than there is', () => {
    expect(cutToFit([60, 60], 120, 100)).toBeCloseTo(100 / 120);
    expect(cutToFit([40, 50], 90, 100)).toBe(1);
  });
});
