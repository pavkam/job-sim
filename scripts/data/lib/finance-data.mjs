// Helpers for reading local editions only. A missing series or dimension is never zero.
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { pdfText } from './pdf.mjs';
export const raw = path => readFileSync('data/raw/' + path, 'utf8');
export const json = path => JSON.parse(raw(path));
export const pdf = (path, rows = false) => pdfText(resolve('data/raw', path), rows);
export function observation(table, selection) {
  const at = table.id.reduce((z, d, i) => {
    const choices = table.dimension[d].category.index;
    const code = selection[d] ?? (table.size[i] === 1 ? Object.keys(choices)[0] : undefined);
    assert(Object.hasOwn(choices, code), 'No ' + d + ' ' + code);
    return z * table.size[i] + choices[code];
  }, 0);
  return table.value[at];
}
export const clean = text =>
  text
    .normalize('NFKD')
    .replace(/\p{Diacritic}/gu, '')
    .toLowerCase()
    .replace(/[^a-z0-9%]/g, '');
export function holds(text, ...excerpts) {
  const all = clean(text);
  for (const excerpt of excerpts) {
    assert(all.includes(clean(excerpt)), 'Passage missing: ' + excerpt);
  }
}
export function html(text) {
  return text
    .replace(/<script[\s\S]*?<\/script>/gi, ' ')
    .replace(/<style[\s\S]*?<\/style>/gi, ' ')
    .replace(/<[^>]+>/g, ' ')
    .replace(/&nbsp;|&#160;/g, ' ')
    .replace(/&amp;/g, '&')
    .replace(/&#(\d+);/g, (_, n) => String.fromCodePoint(+n))
    .replace(/\s+/g, ' ')
    .trim();
}
