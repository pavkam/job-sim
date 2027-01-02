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
    meaning: 'Of what the lost workers made',
  });
  expect(outputWords(1.5).meaning).toBe('Of what the lost workers made, if people buy it');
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

test('shows the starting rate and full duration when payment steps are known', () => {
  const estimated = exampleCountry('OMN', {
    benefit_paid_months: 12,
    benefit_months: 6,
    benefit_replacement: 0.5,
    benefit_coverage: 1,
    'benefit_steps:m1': 0.6,
    'benefit_steps:m7': 0.5,
    'benefit_steps:m13': 0,
  });
  expect(benefitWords(1, estimated)).toMatchObject({
    meaning: 'Payments for ≈ 12 months. The amount can change.',
    isGuess: true,
  });
  const stepped: Country = {
    ...estimated,
    facts: {
      ...estimated.facts,
      benefit_paid_months: { ...estimated.facts.benefit_paid_months!, quality: 'measured' },
      'benefit_steps:m1': { ...estimated.facts['benefit_steps:m1']!, quality: 'measured' },
    },
  };
  expect(benefitWords(1, stepped)).toMatchObject({
    isGuess: false,
    value: '60% at first',
    meaning: 'Payments for 12 months. The amount can change.',
  });
  expect(benefitWords(2, stepped).meaning).toContain('24 months');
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
  expect(guessed.meaning).toBe('For ≈ 9 months. Only 3% get them');
});
