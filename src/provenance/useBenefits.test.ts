import { readFile } from 'node:fs/promises';
import { expect, test } from 'vitest';
import type { Simulator } from '../contract';
import { createHost } from '../engine/host';
import { STORIES } from '../curves/stories';
import { scenarioFor } from '../curves/useScenario';
import { benefitsWords } from './useBenefits';

/** `npm test` writes the data first. */
const host = createHost(
  async path => JSON.parse(await readFile(`public/data/${path}`, 'utf8')) as unknown,
) as Pick<Simulator, 'explain' | 'country'>;
const { draft } = STORIES.find(({ id }) => id === 'hardYears')!;
const said = (iso3: string, benefits: number, month: number) =>
  benefitsWords(host, scenarioFor(iso3, { draft, outputKept: 0.8, benefits }), month, 'gdp');

test('a dial that hardly moves the number says why, and whom it did move', async () => {
  // Not at the end: by then output in Sweden is almost back where it was, and there is nothing to explain.
  const sweden = await said('SWE', 0, 60);
  expect(sweden).toMatch(/almost the same\. They end after \d+ months here\. After that \d+% get/);
  expect(sweden).toMatch(/[\d,]+ more people are out of work without an income\.$/);
  expect(await said('IND', 2, 228)).toMatch(/Almost nobody out of work gets them here/);
  // Not Japan any more: its central bank sits at its floor there, so what benefits pay is felt in full. Greece shares its bank.
  expect(await said('GRC', 0, 228)).toMatch(/Only \d+% of people out of work get them here/);
}, 30_000);

test('where it matters, nothing is said', async () => {
  expect(await said('USA', 0, 24)).toBeUndefined();
}, 30_000);
