import { describe, expect, it } from 'vitest';
import {
  boughtWithoutLoan,
  loanToPrice,
  type LoanEvidence,
} from '../src/engine/model/loanEvidence';
import { JAPANESE_BUYERS } from './homeSurveys';
import { boughtWithCash, loanYears } from './estimates/homes';
import { tablesOfModel } from './rows';

const middle = (all: readonly number[]): number => [...all].sort((a, b) => a - b)[2]!;
const buyers = JAPANESE_BUYERS.map(({ answers }) =>
  boughtWithoutLoan({
    withLoan: answers.withLoan.value,
    without: answers.without.value,
    noAnswer: answers.noAnswer.value,
  }),
);

describe('what Japan’s survey of buyers measures', () => {
  it('asks five groups, one in the whole country and four in three city regions', () => {
    expect(JAPANESE_BUYERS.map(({ where }) => where === 'whole country')).toEqual([
      true,
      false,
      false,
      false,
      false,
    ]);
    for (const { home, answers } of JAPANESE_BUYERS) {
      const all = answers.withLoan.value + answers.without.value + answers.noAnswer.value;
      expect(all, home).toBeCloseTo(1, 9);
    }
  });
  it('gives the 44.1% and the 32.4 years of the model as the middle of the five', () => {
    expect(middle(buyers.map(({ atMost }) => atMost))).toBeCloseTo(boughtWithCash.JPN.value, 9);
    expect(middle(JAPANESE_BUYERS.map(one => one.loanYears.value))).toBe(loanYears.JPN.value);
  });
  it('counts silence as cash in the 44.1%: among those who answered the middle is 22.6%', () => {
    expect(middle(buyers.map(({ said }) => said))).toBeCloseTo(0.186, 9);
    expect(middle(buyers.map(({ ofAnswers }) => ofAnswers))).toBeCloseTo(0.2258, 4);
    for (const { said, ofAnswers, atMost } of buyers) {
      expect(said).toBeLessThan(ofAnswers);
      expect(ofAnswers).toBeLessThan(atMost);
    }
  });
});

describe('a loan over the price', () => {
  const mean = {
    kind: 'average of each loan over its price',
    of: 'home loan',
    sameBuyers: true,
    value: 0.7,
  } as const;
  it('comes only from each buyer’s home loan over their own price', () => {
    expect(loanToPrice(mean)).toBe(0.7);
    const others: readonly LoanEvidence[] = [
      { ...mean, of: 'all borrowed money' },
      { ...mean, of: 'one product' },
      { ...mean, sameBuyers: false },
      { kind: 'share of the money', of: 'all borrowed money', value: 0.733 },
      // Shares of money over shares of households pass 100% and mix two groups of people.
      { kind: 'share of the money', of: 'home loan', value: 0.733 / 0.668 },
      { kind: 'share of households', value: 0.668 },
      { kind: 'band', over: 0.9, upTo: 1, share: 0.2 },
      { kind: 'most that a lender offers', value: 1 },
    ];
    for (const one of others) {
      expect(loanToPrice(one), one.kind).toHaveProperty('why');
    }
  });
  it('isn’t known for Japan, so seven countries have one, fewer than the ten that filling needs', () => {
    const { facts } = tablesOfModel();
    const ratios = facts.filter(({ cells }) => cells.indicator === 'home_loan_to_price');
    expect(ratios.map(({ cells }) => cells.iso3)).not.toContain('JPN');
    expect(ratios).toHaveLength(7);
    expect(ratios.every(({ cells }) => cells.quality === 'measured')).toBe(true);
  });
});
