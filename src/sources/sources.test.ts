import { readFile } from 'node:fs/promises';
import { expect, test } from 'vitest';
import { isOwn } from '../provenance/plain';
import type { SourcesFile } from './file';
import { TERMS, termsOf } from './terms';

/** `npm test` writes the data first. */
const { sources, packages } = JSON.parse(
  await readFile('public/data/sources.json', 'utf8'),
) as SourcesFile;

test('a publisher whose numbers stand for many countries has its terms on the page', () => {
  const without = sources.filter(
    source =>
      source.numbers > 0 &&
      !isOwn(source) &&
      !termsOf(source) &&
      !source.licence.startsWith('quoted'),
  );
  expect(without.map(({ id }) => id)).toEqual([]);
});

/** One whose last number has gone may stay in the list: the page leaves it out. */
test('every publisher says how it wants to be named', () => {
  expect(TERMS.filter(({ credit, asks }) => credit === '' || asks === '')).toEqual([]);
});

test('the libraries inside the app may be passed on, with their licence texts beside them', async () => {
  expect(packages.length).toBeGreaterThan(10);
  expect(packages.filter(({ licence }) => !/^(?:MIT|ISC|BSD-\d-Clause)$/.test(licence))).toEqual(
    [],
  );
  const notices = await readFile('public/data/notices.txt', 'utf8');
  for (const { name } of packages) {
    expect(notices).toContain(`${name} `);
  }
  expect(notices).toContain('SIL OPEN FONT LICENSE');
});
