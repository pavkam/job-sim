import { beforeAll, expect, test } from 'vitest';
import { emptyScenario } from '../contract';
import type { Run } from '../contract';
import { scenarioFor } from '../curves/useScenario';
import { STORIES } from '../curves/stories';
import { exampleCountry, exampleHost, exampleRun } from '../engine/example';
import {
  differenceWords,
  FUTURE_ROWS,
  placesFor,
  COUNTRY_ROWS,
  countryDifferenceWords,
  isOtherCountry,
} from './futures';

let desk: Run;
let inTime: Run;

beforeAll(async () => {
  const host = exampleHost();
  const run = (k: number) =>
    host.run(scenarioFor('USA', { draft: STORIES[k]!.draft, outputKept: 0.8, benefits: 1 }));
  desk = await run(0);
  inTime = await run(1);
});

test('every place lies between no change and the worst month of the two', () => {
  for (const row of FUTURE_ROWS) {
    const places = placesFor(row, [desk, inTime]);
    let worst = 0;
    for (let entry = 0; entry <= desk.months; entry += 1) {
      for (const place of [...places(desk, entry), ...places(inTime, entry)]) {
        expect(place).toBeGreaterThanOrEqual(0);
        expect(place).toBeLessThanOrEqual(1);
        worst = Math.max(worst, place);
      }
    }
    expect(worst, row.name).toBeCloseTo(1);
  }
});

test('the sentence says which future has more work', () => {
  const entry = 150;
  const more = inTime.metrics.employed.values[entry]! > desk.metrics.employed.values[entry]!;
  expect(more).toBe(true);
  expect(differenceWords(inTime, { run: desk, name: 'Desk' }, entry)).toMatch(
    /more people .* “Desk”\.$/,
  );
  expect(differenceWords(desk, { run: inTime, name: 'In time' }, entry)).toMatch(/fewer people/);
  expect(differenceWords(desk, { run: desk, name: 'Desk' }, entry)).toMatch(/^About as many/);
});

test('two countries are compared only in shares: parts of the workers, changes in percent', () => {
  const own = exampleRun(exampleCountry('USA'), emptyScenario('USA', 2027, 2045));
  const other = exampleRun(exampleCountry('DEU'), emptyScenario('DEU', 2027, 2045));
  expect(isOtherCountry(own, other)).toBe(true);
  expect(isOtherCountry(own, own)).toBe(false);
  const words = COUNTRY_ROWS.map(row => row.words(other, 0));
  expect(words[0]).toBe('100% of the start');
  for (const said of words) {
    expect(said).not.toMatch(/million|billion|trillion|\$/);
  }
  expect(countryDifferenceWords(own, { run: other, name: 'Germany' }, 'the United States', 0)).toBe(
    'About the same share of jobs is gone in the United States as in Germany.',
  );
  // Who does informal work since lost their job too, as on the world map.
  const start = own.metrics.employed.values[0]!;
  const turned = { ...own, informal: own.informal.map(() => start * 0.06) };
  expect(countryDifferenceWords(turned, { run: other, name: 'Germany' }, 'India', 0)).toBe(
    '6% of jobs are gone in India, 0% in Germany. Of the people who lost them, 100% in India now do informal work.',
  );
});
