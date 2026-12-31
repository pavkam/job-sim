/** For checks by someone who did not enter the data: reads the tables of data/ and nothing else. */
import { readFileSync, readdirSync } from '../lib/tables.mjs';

export function parse(text) {
  const rows = [];
  let row = [];
  let cell = '';
  let quoted = false;
  for (let i = 0; i < text.length; i += 1) {
    const c = text[i];
    if (quoted) {
      if (c !== '"') {
        cell += c;
      } else if (text[i + 1] === '"') {
        cell += '"';
        i += 1;
      } else {
        quoted = false;
      }
    } else if (c === '"') {
      quoted = true;
    } else if (c === ',') {
      row.push(cell);
      cell = '';
    } else if (c === '\n') {
      rows.push([...row, cell]);
      row = [];
      cell = '';
    } else if (c !== '\r') {
      cell += c;
    }
  }
  if (cell || row.length > 0) {
    rows.push([...row, cell]);
  }
  const [head, ...body] = rows;
  return body
    .filter(cells => cells.length > 1)
    .map(cells => Object.fromEntries(head.map((name, i) => [name, cells[i] ?? ''])));
}

export const table = path => parse(readFileSync(`data/${path}`, 'utf8'));

/** Every fact, with the file it stands in. */
export const facts = readdirSync('data/facts')
  .filter(name => name.endsWith('.csv'))
  .flatMap(file => table(`facts/${file}`).map(row => ({ ...row, file, value: Number(row.value), text: row.value })));

export const countries = new Map(table('taxonomy/countries.csv').map(row => [row.iso3, row]));

export function median(values) {
  const sorted = [...values].sort((a, b) => a - b);
  const half = sorted.length >> 1;
  return sorted.length % 2 ? sorted[half] : (sorted[half - 1] + sorted[half]) / 2;
}

export const sum = values => values.reduce((a, b) => a + b, 0);

/** Half a unit of the last digit that was written down. */
export function rounding(text) {
  const [mantissa, power] = text.toLowerCase().split('e');
  return (0.5 * 10 ** Number(power ?? 0)) / 10 ** (mantissa.split('.')[1]?.length ?? 0);
}

/** The same up to 0.5% or the rounding of the fact. */
export const agrees = (fact, value) =>
  Math.abs(fact.value - value) <= Math.max(Math.abs(value) * 0.005, rounding(fact.text) * 1.001);
