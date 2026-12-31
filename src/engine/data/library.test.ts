import { readFile } from 'node:fs/promises';
import { isDeepStrictEqual } from 'node:util';
import { expect, it } from 'vitest';
import { openLibrary, withShared } from './library';

it('lends the table of the world to a country without one, and never mixes two tables', () => {
  const world = { 'sector_inputs:food:energy': 0.1, 'sector_inputs:food:trade': 0.2, gdp: 9 };
  expect(withShared({ gdp: 1 }, world)).toEqual({ ...world, gdp: 1 });
  const own = { gdp: 1, 'sector_inputs:food:energy': 0.3 };
  expect(withShared(own, world)).toBe(own);
  expect(withShared({ gdp: 1 }, { gdp: 9 })).toEqual({ gdp: 1 });
});

it('lends the world tables of AI and robot exposure, which no country has of its own', () => {
  const world = { 'automation_exposure:clerks_gen': 0.6, 'robot_exposure:assemblers': 0.8, 'sector_inputs:a|b': 0.1 };
  expect(withShared({ gdp: 1 }, world)).toEqual({ gdp: 1, ...world });
});

it('lends how companies close kind by kind, and keeps what a country has', () => {
  const world = { 'cash_months:retail': 1.2, 'cash_months:hotels': 0.9, 'people_per_place:retail': 5 };
  expect(withShared({ 'cash_months:retail': 2 }, world)).toEqual({
    'cash_months:retail': 2,
    'cash_months:hotels': 0.9,
  });
  const own = { 'cash_months:retail': 2, 'cash_months:hotels': 1 };
  expect(withShared(own, world)).toBe(own);
});

it('opens a place where nobody counted the working people with what is known, and invents nothing', async () => {
  const place = (iso3: string, facts: object) => ({
    iso3,
    name: iso3,
    region: 'Example region',
    incomeLevel: 'Low income',
    detail: 'filled',
    facts,
  });
  const known = { gdp: [5, 2024, 'measured'] };
  const files: Readonly<Record<string, unknown>> = {
    'countries.json': [place('CAF', known), place('USA', { workforce: [9, 2024, 'measured'] })],
    'country/CAF.json': known,
    'country/WLD.json': {},
  };
  const library = openLibrary(path => Promise.resolve(files[path]));
  const { cannotRun, facts } = await library.country('CAF');
  expect([cannotRun, Object.keys(facts)]).toEqual([true, ['gdp']]);
  expect((await library.list()).map(({ iso3 }) => iso3)).toEqual(['USA']);
  await expect(library.country('XXX')).rejects.toThrow('No country with the code XXX');
});

it('opens all countries of a world run from one file, each as it is on its own', async () => {
  const load = async (path: string): Promise<unknown> =>
    JSON.parse(await readFile(`public/data/${path}`, 'utf8'));
  const asked: string[] = [];
  const all = await openLibrary(path => {
    asked.push(path);
    return load(path);
  }).all();
  expect(asked.sort()).toEqual(['countries.json', 'country/all.json']);
  const single = openLibrary(load);
  expect(all).toHaveLength((await single.list()).length - 1);
  // One comparison for each country: looking at all 100,000 facts one by one takes too long.
  const own = await Promise.all(all.map(({ iso3 }) => single.country(iso3)));
  const differ = all.filter((country, c) => !isDeepStrictEqual(country, own[c]));
  expect(differ.map(({ iso3 }) => iso3)).toEqual([]);
});
