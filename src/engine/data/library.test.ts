import { expect, it } from 'vitest';
import { openLibrary, withShared } from './library';

it('lends the table of the world to a country without one, and never mixes two tables', () => {
  const world = { 'sector_inputs:food:energy': 0.1, 'sector_inputs:food:trade': 0.2, gdp: 9 };
  expect(withShared({ gdp: 1 }, world)).toEqual({ ...world, gdp: 1 });
  const own = { gdp: 1, 'sector_inputs:food:energy': 0.3 };
  expect(withShared(own, world)).toBe(own);
  expect(withShared({ gdp: 1 }, { gdp: 9 })).toEqual({ gdp: 1 });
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
