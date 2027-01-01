import { sectors } from '../../model/kit/taxonomy/sectors.ts';
import { expect, test } from 'vitest';
import { sectorShortName } from '../../src/design/sectorNames.ts';

test('every kind of business has a short name', () => {
  const ids = sectors.map(row => row.id);
  expect(Object.keys(sectorShortName).sort()).toEqual(ids.sort());
});
