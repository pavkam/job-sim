import { readFileSync } from 'node:fs';
import { expect, test } from 'vitest';
import { sectorShortName } from '../../src/design/sectorNames.ts';

test('every kind of business has a short name', () => {
  const csv = readFileSync(new URL('../../data/taxonomy/sectors.csv', import.meta.url), 'utf8');
  const ids = csv
    .trim()
    .split('\n')
    .slice(1)
    .map(line => line.split(',')[0]);
  expect(Object.keys(sectorShortName).sort()).toEqual(ids.sort());
});
