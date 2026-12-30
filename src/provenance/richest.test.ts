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

test('income shares say that surveys miss the richest', async () => {
  expect(await wordsFor('DEU')).toBe(
    'Surveys miss the richest. So the real gap is probably wider.',
  );
  expect(await wordsFor('IND')).toMatch(/^This counts what people spend/);
});

test('where no record is about income shares it says nothing', async () => {
  expect(await wordsFor('DEU', ['gdp'])).toBeUndefined();
});
