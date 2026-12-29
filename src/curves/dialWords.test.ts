import { expect, test } from 'vitest';
import type { Country, Quality } from '../contract';
import { exampleCountry } from '../engine/example';
import { benefitWords, outputWords } from './dialWords';

const country = (covered = 0.5, months = 34.5, quality: Quality = 'modelled'): Country => {
  const one = exampleCountry('USA');
  const fact = (value: number) => ({ value, year: 2025, quality });
  return {
    ...one,
    facts: {
      ...one.facts,
      benefit_replacement: fact(0.6),
      benefit_months: fact(months),
      benefit_coverage: fact(covered),
    },
  };
};

test('what companies make without the workers is said in dollars, also when it is more than before', () => {
  expect(outputWords(0.8)).toEqual({
    value: '80%',
    meaning: '$80 for every $100 they made',
  });
  expect(outputWords(1.5).meaning).toBe('$150 for every $100 they made, if people buy it');
  expect(outputWords(1).meaning).toBe('As much is made as with the lost workers');
  expect(outputWords(0).meaning).toMatch(/^Nothing/);
});

test('benefits are said as this country pays them, never above the whole pay or five years', () => {
  expect(benefitWords(1, country())).toEqual({
    value: '60% of pay',
    meaning: 'For 35 months, as today',
    isGuess: false,
  });
  expect(benefitWords(2, country())).toEqual({
    value: '100% of pay',
    meaning: 'For 5 years or more. Today 60% for 35 months',
    isGuess: false,
  });
  expect(benefitWords(0, country()).value).toBe('None');
});

test('where nobody gets benefits the dial says that it changes little, and in the world it counts from today', () => {
  expect(benefitWords(1.5, country(0)).meaning).toMatch(/changes little/);
  expect(benefitWords(1.5, { ...country(), iso3: 'WLD' }).value).toBe('150%');
  expect(benefitWords(1, undefined).value).toBe('100%');
});

test('five years are the end of what the source looks at, not of the benefits', () => {
  expect(benefitWords(1, country(0.5, 60)).meaning).toBe('For 5 years or more, as today');
  expect(benefitWords(1.25, country(0.5, 60)).meaning).toBe('For 5 years or more. Today 60%');
});

test('estimates are marked, and it says so where only a few get benefits', () => {
  const guessed = benefitWords(1, country(0.025, 9, 'estimated'));
  expect(guessed.isGuess).toBe(true);
  expect(guessed.meaning).toBe('For ≈ 9 months. Only 3 of 100 get them');
});
