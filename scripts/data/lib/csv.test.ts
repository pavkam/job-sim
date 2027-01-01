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


it('accepts a legacy table address without keeping a second copy, including filtered rows with commas',()=>{
  const path='data/taxonomy/sectors.csv';
  const all=readTable(path);
  const farms=readTable(path,line=>line.startsWith('agri,'));
  expect(farms).toEqual(all.filter(({id})=>id==='agri'));
  expect(farms[0]).toMatchObject({name:'Farming, forestry and fishing',isic4:'A01;A02;A03'});
  farms[0]!.name='changed';
  expect(readTable(path)).toEqual(all);
  expect(readTable('/tmp/data/taxonomy/occupations.csv').find(o=>o.id==='doctors')).toMatchObject({level:'3',isco08:'221'});
});
