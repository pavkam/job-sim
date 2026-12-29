import { readFile } from 'node:fs/promises';
import { expect, test } from 'vitest';
import type { FactKey } from '../contract';
import { createHost } from '../engine/host';

/** `npm test` writes the data first. */
const host = createHost(
  async path => JSON.parse(await readFile(`public/data/${path}`, 'utf8')) as unknown,
);

test('tenths, kinds of income, taxes and ages have names, not codes', async () => {
  const wanted =
    /^(income_share_by_band|income_source_by_(band|group)|tax_by_type|wealth_share_by_band|population_by_age):/;
  const records = JSON.parse(await readFile('public/data/records/DEU.json', 'utf8')) as Readonly<
    Record<FactKey, unknown>
  >;
  const keys = Object.keys(records).filter(key => wanted.test(key));
  expect(keys.length).toBeGreaterThan(50);
  const { facts } = await host.explain({ kind: 'facts', iso3: 'DEU', keys });
  const codes = facts.filter(({ category, label }) =>
    category.split('|').some(part => label.split(', ').includes(part)),
  );
  expect(codes.map(({ key }) => key)).toEqual([]);
  expect(facts.filter(({ label }) => /[a-z\d]_[a-z\d]/.test(label))).toEqual([]);
});
