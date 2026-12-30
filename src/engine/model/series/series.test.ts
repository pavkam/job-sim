import { expect, it } from 'vitest';
import { INDICATORS } from '../../../contract';
import { COMPANIES_CAUSES, COMPANIES_FACTS } from './companies';
import { HOMES_CAUSES, HOMES_FACTS } from './homes';
import { HOUSEHOLDS_CAUSES, HOUSEHOLDS_FACTS } from './households';
import { SOCIETY_CAUSES, SOCIETY_FACTS } from './society';
import { STATE_CAUSES, STATE_FACTS } from './state';
import { WORK_CAUSES, WORK_FACTS } from './work';

const twice = (ids: readonly string[]) => ids.filter((id, i) => ids.indexOf(id) !== i);

// Each part has a file of its own. When they are joined, the later of two with the same name would win without a word.
it('describes each indicator once', () => {
  expect(twice(INDICATORS.map(({ id }) => id))).toEqual([]);
});

it('gives each series its causes and its facts in one part only', () => {
  const parts = [
    [WORK_CAUSES, WORK_FACTS],
    [COMPANIES_CAUSES, COMPANIES_FACTS],
    [HOUSEHOLDS_CAUSES, HOUSEHOLDS_FACTS],
    [HOMES_CAUSES, HOMES_FACTS],
    [STATE_CAUSES, STATE_FACTS],
    [SOCIETY_CAUSES, SOCIETY_FACTS],
  ] as const;
  for (const [causes, facts] of parts) {
    expect(Object.keys(facts).sort()).toEqual(Object.keys(causes).sort());
  }
  expect(twice(parts.flatMap(([causes]) => Object.keys(causes)))).toEqual([]);
});
