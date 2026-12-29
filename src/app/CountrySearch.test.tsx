import { cleanup, render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { afterEach, expect, test, vi } from 'vitest';
import type { Country } from '../contract';
import { CountrySearch } from './CountrySearch';
import { findCountries } from './findCountries';

afterEach(cleanup);

const countries = [
  'CIV Côte d’Ivoire',
  'TUR Türkiye',
  'NER Niger',
  'NGA Nigeria',
  'GNB Guinea-Bissau',
].map((entry): Country => ({
  iso3: entry.slice(0, 3),
  name: entry.slice(4),
  region: '',
  incomeLevel: '',
  detail: 'standard',
  facts: {},
}));
const names = (typed: string) => findCountries(countries, typed).map(({ name }) => name);

test('finds names without accents, by code and by later words', () => {
  expect(names("cote d'iv")).toEqual(['Côte d’Ivoire']);
  expect(names('turk')).toEqual(['Türkiye']);
  expect(names('nga')).toEqual(['Nigeria']);
  expect(names('bis')).toEqual(['Guinea-Bissau']);
  expect(names('')).toEqual([]);
});

test('works with the keyboard alone', async () => {
  const onPick = vi.fn();
  render(<CountrySearch countries={countries} onPick={onPick} opens="down" />);
  const user = userEvent.setup();
  await user.type(screen.getByRole('combobox', { name: 'Find a country' }), 'nig');
  expect(screen.getAllByRole('option').map(option => option.textContent)).toEqual([
    'Niger',
    'Nigeria',
  ]);
  await user.keyboard('{ArrowDown}{Enter}');
  expect(onPick).toHaveBeenCalledWith('NGA');
});

test('on a phone it lists every country at once, and Enter waits until something is typed', async () => {
  const onPick = vi.fn();
  render(<CountrySearch countries={countries} onPick={onPick} opens="screen" />);
  await userEvent.click(screen.getByRole('combobox'));
  expect(screen.getAllByRole('option')).toHaveLength(countries.length);
  await userEvent.keyboard('{Enter}');
  expect(onPick).not.toHaveBeenCalled();
  await userEvent.click(screen.getByRole('button', { name: 'Cancel' }));
  expect(screen.queryAllByRole('option')).toHaveLength(0);
});
