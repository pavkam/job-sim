import { expect, test } from 'vitest';
import { readGuesses } from './guesses';
import { MONTHS } from './questions';

const line = Array<number>(MONTHS + 1).fill(-0.02);
const guessed = { guess: line, model: line, stamp: 'a' };

test('guesses come back as they were kept', () => {
  expect(readGuesses(JSON.stringify({ shops: guessed }))).toEqual({ shops: guessed });
});

test('what is damaged, unknown or from other years is left out', () => {
  const stored = {
    shops: guessed,
    nonsense: guessed,
    profits: { ...guessed, guess: line.slice(1) },
    spending: { ...guessed, model: line.map(() => 'x') },
  };
  expect(Object.keys(readGuesses(JSON.stringify(stored)))).toEqual(['shops']);
  for (const text of [null, '', 'null', '[]', '{"shops":null}', '7']) {
    expect(readGuesses(text)).toEqual({});
  }
});
