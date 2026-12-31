import { expect, it } from 'vitest';
import { readTable, toCsv } from './csv.mjs';

const HEADER = ['id', 'text', 'last'];
const read = (text: string) => readTable('any.csv', undefined, () => text);

it('reads back what it wrote, also a text of several paragraphs', () => {
  const rows = [
    { id: 'a', text: 'One.\n\nTwo, with "quotes".', last: '' },
    { id: 'b', text: 'plain', last: '"' },
    { id: 'c', text: '', last: 'ends\nhere' },
  ];
  expect(read(toCsv(HEADER, rows))).toEqual(rows);
});

it('stops at a quote that is never closed, since the rest would be read as one text', () => {
  expect(() => read('id,text\na,"open\nb,plain\n')).toThrow('never closed');
});
