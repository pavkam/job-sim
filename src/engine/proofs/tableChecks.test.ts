import { describe, expect, it } from 'vitest';
import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { definitionOf } from '../model/define';
import { openProofs } from './cases';
import {
  bankHere,
  byCountry,
  cannotBe,
  gaveUp,
  lastMoves,
  moreAtWork,
  moreThanAdded,
  overheats,
  runsAway,
  stillMoving,
  type Told,
} from './tableChecks';

const { library } = openProofs(path =>
  Promise.resolve(
    JSON.parse(
      readFileSync(join(import.meta.dirname, '../../../public/data', path), 'utf8'),
    ) as unknown,
  ),
);

const FINE: Told = {
  gdp: [-0.01, -0.02, -0.01],
  unemploymentRate: [0.01, 0.02, 0.01],
  employed: [-0.01, -0.02, -0.01],
  unemployed0: 0.05,
  added: 0.04,
  canMake: 0.05,
  lost: 0.1,
  created: 0.04,
};

describe('what cannot be in a story of lost jobs', () => {
  it('finds nothing in a run where jobs and output fall', () => {
    expect(cannotBe(FINE)).toEqual([]);
  });

  it('finds more people at work than at the start, but not for a single year', () => {
    expect(cannotBe({ ...FINE, employed: [-0.01, 0.02, -0.01] })).toEqual([]);
    const boom = { ...FINE, employed: [-0.01, 0.02, 0.03] };
    const said = 'more people at work than at the start at the end of 2 years, by up to 3.0%';
    expect(cannotBe(boom)).toEqual([said]);
    expect(moreAtWork(boom)).toBe(said);
    // Where the reason is known the page says it, and only what can never be is left.
    expect(cannotBe(boom, { boomExplained: true })).toEqual([]);
    expect(
      cannotBe({ ...boom, unemploymentRate: [0, -0.02, -0.045] }, { boomExplained: true }),
    ).toEqual(['only 0.5% out of work, 5.0% at the start']);
  });

  it('stops at a country whose own bank answers, and only names one where the engine has no bank that would', async () => {
    const boom = { ...FINE, employed: [-0.01, 0.02, 0.03], unemploymentRate: [0, -0.02, -0.045] };
    expect(overheats(boom)).toHaveLength(2);
    const bankIn = async (where: string) =>
      bankHere(definitionOf(await library.country(where)).money.currency);
    // A bank of its own, and one that a country shares with others: both look at it.
    for (const where of ['USA', 'IND', 'DEU']) {
      const bank = await bankIn(where);
      expect(bank, where).toBe('answers');
      expect(cannotBe(boom, { bank }), where).toEqual(overheats(boom));
    }
    // Ecuador pays in dollars. For China the engine has no rule, for Vietnam it doesn't know whose money it follows.
    for (const [where, whose] of [
      ['ECU', 'from abroad'],
      ['CHN', 'none'],
      ['VNM', 'none'],
    ] as const) {
      const bank = await bankIn(where);
      expect(bank, where).toBe(whose);
      expect(cannotBe(boom, { bank }), where).toEqual([]);
      // What no bank could make true stops it there too.
      expect(cannotBe({ ...boom, canMake: -0.05 }, { bank }), where).toHaveLength(1);
    }
  });

  it('puts what was found into one line a country, the largest first', () => {
    const found = [
      { where: 'AAA', run: 'one', size: 0.01 },
      { where: 'BBB', run: 'one', size: -0.05 },
      { where: 'AAA', run: 'two', size: 0.02 },
    ];
    expect(byCountry(found)).toEqual([
      { where: 'BBB', runs: ['one'], most: -0.05 },
      { where: 'AAA', runs: ['two', 'one'], most: 0.02 },
    ]);
  });

  it('takes fewer people out of work with fewer jobs for people who gave up looking', () => {
    const fewer = { ...FINE, unemploymentRate: [0.01, -0.02, -0.02] };
    expect(cannotBe(fewer)).toEqual([]);
    // Of 100, 95 had work. Now 94.05 have, and 3% of those who work or look are out of work, so 96.96 are left.
    expect(gaveUp(fewer)).toBeCloseTo(1 - 0.9405 / 0.97, 12);
    expect(gaveUp(FINE)).toBeUndefined();
    expect(gaveUp({ ...fewer, employed: [0, 0.02, 0.02] })).toBeUndefined();
  });

  it('finds a country where nobody is left to hire, unless it began that way', () => {
    const last = { ...FINE, unemploymentRate: [0.01, 0.01, -0.042] };
    expect(cannotBe(last)).toEqual(['only 0.8% out of work, 5.0% at the start']);
    expect(cannotBe({ ...FINE, unemployed0: 0.005, unemploymentRate: [0, 0, 0] })).toEqual([]);
  });

  it('names a country that ends with more output than the story itself adds', () => {
    expect(moreThanAdded({ ...FINE, gdp: [0, 0.02, 0.04] })).toBeUndefined();
    expect(moreThanAdded({ ...FINE, gdp: [0, 0.02, 0.06] })).toBe(
      'GDP ends 6.0% above the start, the story itself adds 4.0%',
    );
    expect(moreThanAdded({ ...FINE, added: -0.02, gdp: [0, 0, 0.01] })).toBe(
      'GDP ends 1.0% above the start, the story itself adds 0.0%',
    );
  });

  it('names debt and a rate that rise ever faster, but not what rises evenly or slows down', () => {
    const years = Array.from({ length: 19 }, (_, year) => year + 1);
    const evenly = years.map(year => 0.03 * year);
    const slower = years.map(year => 0.3 * Math.sqrt(year));
    const faster = years.map(year => 0.01 * 1.3 ** year);
    expect(runsAway({ publicDebt: slower, rate: slower })).toEqual([]);
    expect(runsAway({ publicDebt: evenly.map(value => -value), rate: undefined })).toEqual([]);
    expect(runsAway({ publicDebt: [0.1, 0.9] })).toEqual([]);
    const [debt, rate] = [
      runsAway({ publicDebt: faster, rate: slower }),
      runsAway({ publicDebt: slower, rate: faster }),
    ];
    expect(debt).toHaveLength(1);
    expect(debt[0]).toContain('debt rises by');
    expect(rate).toHaveLength(1);
    expect(rate[0]).toContain('rate rises by');
  });

  it('finds a country that ends with more than its machines and people can make', () => {
    expect(cannotBe({ ...FINE, gdp: [0, 0.02, 0.05] })).toEqual([]);
    expect(cannotBe({ ...FINE, gdp: [0, 0.02, 0.08] })).toEqual([
      'GDP ends at 8.0% against the start, machines and people can make 5.0%',
    ]);
    expect(cannotBe({ ...FINE, canMake: -0.05 })).toHaveLength(1);
  });

  it('tells a number that stays from one caught on the way or in a swing', () => {
    const years = Array.from({ length: 19 }, (_, year) => year);
    expect(stillMoving(years.map(() => 0.08))).toBe(false);
    expect(stillMoving(years.map(year => 0.002 * year))).toBe(false);
    expect(stillMoving(years.map(year => 0.005 * year))).toBe(true);
    expect(stillMoving(years.map(year => 0.02 * Math.sin((2 * Math.PI * year) / 5)))).toBe(true);
    // One that falls only in its last years, after a long climb.
    const crash = years.map(year => (year < 15 ? 0.01 * year : 0.14 - 0.03 * (year - 14)));
    expect(stillMoving(crash)).toBe(true);
    expect(lastMoves(crash).last).toBeCloseTo(-0.11, 12);
    expect(lastMoves(crash).before).toBeCloseTo(0.05, 12);
  });

  it('finds a story that opens more jobs than it takes', () => {
    expect(cannotBe({ ...FINE, lost: 0.03 })).toEqual([
      'the story opens 4.0% of the jobs and takes 3.0%',
    ]);
  });
});
