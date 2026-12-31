import { expect, it } from 'vitest';
import type { Row } from '../scripts/build-data/data';
import { tablesOfModel } from './rows';

const keyOf = ({ cells }: Row): string => [cells.iso3, cells.indicator, cells.category].join(' ');

it('errors that publishers state stand beside published numbers, ranges of ours beside estimates', () => {
  const { facts, errors, sources } = tablesOfModel();
  const numbers = new Map(facts.map(row => [keyOf(row), row.cells]));
  const known = new Set(sources.map(({ cells }) => cells.source_id));
  const wrong = errors.filter(row => {
    const fact = numbers.get(keyOf(row));
    // Without `covers` it is ours.
    const ours = row.cells.covers === '';
    const [value, low, high] = [fact?.value, row.cells.low, row.cells.high].map(Number);
    return (
      fact === undefined ||
      (fact.quality === 'estimated') !== ours ||
      !(low! <= value! && value! <= high!) ||
      (ours ? row.cells.source_id !== '' : !known.has(row.cells.source_id)) ||
      row.cells.locator === ''
    );
  });
  expect(errors.length).toBeGreaterThan(0);
  expect(wrong.map(keyOf)).toEqual([]);
  expect(new Set(errors.map(keyOf)).size).toBe(errors.length);
});
