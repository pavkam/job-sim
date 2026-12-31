// What every recalculation needs: the facts and the taxonomy as they stand, medians and the comparison.
import { join } from 'node:path';
import { readFileSync, readdirSync } from '../lib/tables.mjs';

export const root = join(import.meta.dirname, '../../..');

/** Rows of a CSV text as objects. */
export function parse(text) {
  const rows = [];
  let row = [];
  let cell = '';
  let quoted = false;
  for (let i = 0; i < text.length; i++) {
    const char = text[i];
    if (quoted) {
      if (char !== '"') {cell += char;}
      else if (text[i + 1] === '"') {cell += text[++i];}
      else {quoted = false;}
    } else if (char === '"') {quoted = true;}
    else if (char === ',' || char === '\n') {
      row.push(cell);
      cell = '';
      if (char === '\n') {
        rows.push(row);
        row = [];
      }
    } else if (char !== '\r') {cell += char;}
  }
  if (cell !== '' || row.length > 0) {rows.push([...row, cell]);}
  const [head, ...body] = rows;
  return body.map(cells => Object.fromEntries(head.map((name, at) => [name, cells[at] ?? ''])));
}

export const table = path => parse(readFileSync(join(root, path), 'utf8'));

export const facts = readdirSync(join(root, 'data/facts'))
  .filter(name => name.endsWith('.csv'))
  .flatMap(name => table(`data/facts/${name}`).map(row => ({ ...row, file: name })))
  .map(row => ({ ...row, value: Number(row.value) }));

/** indicator -> country -> category -> fact */
export const known = new Map();
for (const fact of facts) {
  const places = known.get(fact.indicator) ?? new Map();
  known.set(fact.indicator, places);
  const categories = places.get(fact.iso3) ?? new Map();
  places.set(fact.iso3, categories);
  categories.set(fact.category, fact);
}
export const valueOf = (indicator, iso3, category = '') =>
  known.get(indicator)?.get(iso3)?.get(category)?.value;

export const countries = new Map(table('data/taxonomy/countries.csv').map(row => [row.iso3, row]));
export const groups = table('data/taxonomy/groups.csv').map(({ id }) => id);
export const occupations = table('data/taxonomy/occupations.csv');
export const sectors = table('data/taxonomy/sectors.csv');

export function median(values) {
  const sorted = [...values].sort((a, b) => a - b);
  const half = sorted.length / 2;
  return sorted.length % 2 === 1 ? sorted[Math.floor(half)] : (sorted[half - 1] + sorted[half]) / 2;
}
export const sum = values => values.reduce((total, value) => total + value, 0);

/** The countries of a list that are like this one: income level and region, income level, all. Three at least. */
export function similar(iso3, among) {
  const own = countries.get(iso3);
  const level = among.filter(other => countries.get(other)?.income_level === own?.income_level);
  const both = level.filter(other => countries.get(other)?.region === own?.region);
  return [both, level].find(list => list.length >= 3) ?? among;
}

/** Up to half a percent, or what rounding the inputs and the result can do. */
export const agrees = (mine, theirs, rounding) =>
  Math.abs(mine - theirs) <= Math.max(rounding, 0.005 * Math.abs(theirs));
