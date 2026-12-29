import { expect, test } from 'vitest';
import { methodParts, shortSteps } from './methodParts';

test('a long method shrinks to one sentence for each step', () => {
  expect(
    shortSteps(
      'Step 1: the ILO counts workers (ISCO-08, major groups). It does so yearly. Step 2: we divide by the total, 1.5 million.',
    ),
  ).toEqual(['The ILO counts workers.', 'We divide by the total, 1.5 million.']);
  expect(shortSteps('Taken from the source as it is.')).toEqual([
    'Taken from the source as it is.',
  ]);
});

test('a blank line begins a paragraph, and a line of its own is its title', () => {
  const text =
    'What is counted\nThe ILO counts workers. It does so yearly.\n\nLimits\nOnly employees.\n\nNothing here is a guess.';
  expect(methodParts(text)).toEqual([
    { title: 'What is counted', text: 'The ILO counts workers. It does so yearly.' },
    { title: 'Limits', text: 'Only employees.' },
    { text: 'Nothing here is a guess.' },
  ]);
  expect(shortSteps(text)).toEqual(['The ILO counts workers.']);
});

test('steps set by the data are the short steps too', () => {
  const text = 'Step 1: Count\nWe count people. All of them.\n\nStep 2: Divide\nWe divide by all.';
  expect(shortSteps(text)).toEqual(['We count people.', 'We divide by all.']);
});

test('a long text without breaks is cut between sentences, and nothing is lost', () => {
  const text = Array.from(
    { length: 12 },
    (_, k) => `Sentence number ${k + 1} says what we did with the figures.`,
  ).join(' ');
  const parts = methodParts(text);
  expect(parts.length).toBeGreaterThan(1);
  expect(Math.max(...parts.map(part => part.text.length))).toBeLessThanOrEqual(300);
  expect(parts.map(part => part.text).join(' ')).toBe(text);
});
