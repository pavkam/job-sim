import { expect, test } from 'vitest';
import { factKey, WORLD, type Explanation } from '../contract';
import { drawScenario, type Work } from './draw';
import { explained } from './explained';
import { AI_START, startAt } from './judgements';
import { FIRST_READY } from './ready';

const work: readonly Work[] = [
  { id: 'clerks_gen', group: 'office', people: 1, exposure: 0.5, hands: 0.1, robots: 0.1 },
];

/** What the (i) says about the start of AI in a place with this index. */
function said(iso3: string, readiness: number | undefined): string {
  const facts =
    readiness === undefined ? [] : [{ iso3, key: factKey('ai_preparedness'), value: readiness }];
  const found = { facts, effects: [], steps: [] } as unknown as Explanation;
  const { answers } = FIRST_READY;
  const drawn = drawScenario(answers, work, startAt(readiness));
  return explained(found, answers, drawn, [])
    .steps.map(({ text }) => text)
    .join(' ');
}

test('the (i) says where the use of AI begins: as counted in the US, by the index elsewhere, as an average for the world', () => {
  expect(said('USA', 0.771)).toContain('In the US it is 32%. For robots');
  expect(said('USA', 0.771)).not.toContain('later start');
  expect(said('IND', 0.493)).toContain('By how ready this country is, we begin with 7%.');
  expect(said('IND', 0.493)).toContain('5 years in the US takes about 9 here');
  const world = said(WORLD, 0.574);
  expect(world).toContain('the average of all countries, by how many people work in each: 11%.');
  expect(world).not.toContain('this country');
  expect(startAt(undefined)).toBe(AI_START);
  expect(said('ABC', undefined)).toContain('take that of the US');
});
