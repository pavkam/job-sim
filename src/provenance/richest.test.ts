import { readFile } from 'node:fs/promises';
import { expect, test } from 'vitest';
import { factKey, type FactKey } from '../contract';
import { createHost } from '../engine/host';
import { richestWords } from './richest';

/** `npm test` writes the data first. */
const host = createHost(
  async path => JSON.parse(await readFile(`public/data/${path}`, 'utf8')) as unknown,
);
const bands = Array.from({ length: 10 }, (_, k) => factKey('income_share_by_band', `d${k + 1}`));
const wordsFor = async (iso3: string, keys: readonly FactKey[] = bands) =>
  richestWords((await host.explain({ kind: 'facts', iso3, keys })).facts);

test('income shares say that surveys miss the richest, with both numbers of the country', async () => {
  const germany = await wordsFor('DEU');
  expect(germany).toMatch(
    /^Surveys miss the richest\. Here the highest 10% of people have \d+% of all income/,
  );
  const [ours, theirs] = [...germany!.matchAll(/(\d+)% of all/g)].map(([, share]) => Number(share));
  expect(theirs).toBeGreaterThan(ours!);
  expect(await wordsFor('IND')).toMatch(/^This counts what people spend/);
});

test('without a second number it says so without one, and elsewhere it says nothing', async () => {
  expect(await wordsFor('WLD')).toBe(
    'Surveys miss the richest. So the real gap is probably wider.',
  );
  expect(await wordsFor('DEU', ['gdp'])).toBeUndefined();
});
