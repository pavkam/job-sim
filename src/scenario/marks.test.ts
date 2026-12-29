import { expect, test } from 'vitest';
import { marksOf, placeMark } from './marks';
import { READY } from './ready';

test('the picture names the years in which something changes, in their order', () => {
  const [stops, leap, robots] = READY.map(({ answers }) =>
    marksOf(answers).map(({ year }) => year),
  );
  expect([stops, leap, robots]).toEqual([[2027], [2030], [2029]]);
  const all = { ...READY[2]!.answers, stops: 2040, leap: { year: 2035, times: 2 } };
  expect(marksOf(all).map(({ year }) => year)).toEqual([2029, 2035, 2040]);
  expect(marksOf({ ...READY[2]!.answers, robots: null })).toEqual([]);
});

test('words that find no room stand before their line, or become fewer', () => {
  const [mark] = marksOf(READY[0]!.answers);
  const wide = { from: 40, to: 800, letter: 8 };
  expect(placeMark(mark!, { ...wide, at: 40 })).toEqual({ said: mark!.words, before: false });
  expect(placeMark(mark!, { ...wide, at: 700 })).toEqual({ said: mark!.words, before: true });
  const phone = { from: 44, to: 168, letter: 6.2 };
  expect(placeMark(mark!, { ...phone, at: 68 })).toEqual({ said: 'AI stops', before: false });
  expect(placeMark(mark!, { ...phone, at: 160 })).toEqual({ said: 'AI stops', before: true });
});
