import { expect, test } from 'vitest';
import type { Bill } from './bill';
import { debtCell, debtWords, paidShort, paidWords } from './words';

const bill: Bill = {
  paid: 435e9,
  back: 218e9,
  interest: 16e9,
  banks: 0,
  prices: 0,
  debt: 233e9,
  until: 2045,
};
const text = (pieces: ReturnType<typeof paidWords>) =>
  pieces.map(piece => (typeof piece === 'string' ? piece : piece.strong)).join('');

test('the bill is one sum over the run, never an amount a year', () => {
  expect(text(paidWords('training', bill, { low: 100e9, high: 300e9 }))).toBe(
    '$435bn paid by 2045, $218bn comes back.',
  );
  expect(text(debtWords(bill, { low: 100e9, high: 300e9 }))).toBe('$233bn more debt in the end.');
  expect(text(debtWords({ ...bill, interest: 30e9 }, { low: 1, high: 2 }))).toBe(
    '$233bn more debt in the end, $30.0bn of it interest.',
  );
  expect(paidShort('training', bill, { low: 1, high: 2 })).toBe('$435bn paid, $218bn back');
});

test('a debt that may go either way gives the range and no best guess, never "pays for itself"', () => {
  const open = { low: -205e9, high: 103e9 };
  expect(text(paidWords('shortTime', bill, open))).toBe(
    '$435bn paid by 2045. What comes back is open.',
  );
  expect(text(debtWords(bill, open))).toBe('Debt then: $205bn less to $103bn more.');
  expect(paidShort('shortTime', bill, open)).toBe('$435bn paid, back: open');
});

test('the profit tax is paid by companies, and the tax itself never counts as coming back', () => {
  expect(text(paidWords('profitTax', bill, undefined))).toBe('$435bn paid by 2045, by companies.');
  expect(paidShort('profitTax', bill, undefined)).toBe('$435bn, companies pay');
});

test('until the ranges are there, the debt waits instead of standing and being taken back', () => {
  expect(text(debtWords(bill, undefined))).toBe('Working out the debt');
});

test('a debt whose whole range says less is open too, never a saving to count on', () => {
  const less = { low: -3899e9, high: -385e9 };
  expect(text(debtWords({ ...bill, debt: -885e9 }, less))).toBe(
    'Debt then: open. Our model says less, but it is too hopeful here.',
  );
  expect(paidShort('cheaperHiring', bill, less)).toBe('$435bn paid, back: open');
});

test('in the table an unsure debt shows both ends, the same amounts as in the list, and "open" only for a saving', () => {
  expect(debtCell({ low: 100e9, high: 300e9 }, '+$233bn')).toBe('+$233bn');
  expect(debtCell({ low: -205e9, high: 103e9 }, '−$20bn')).toBe('−$205bn to +$103bn');
  expect(debtCell({ low: -3899e9, high: -385e9 }, '−$885bn')).toBe('open');
  expect(debtCell(undefined, '+$233bn')).toBe('…');
});
