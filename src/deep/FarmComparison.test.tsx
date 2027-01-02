import { cleanup, render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { afterEach, expect, test, vi } from 'vitest';
import type { Country } from '../contract';
import { SheetContext, type OpenSheet } from '../provenance/openSheet';
import { FarmFigures } from './FarmComparison';

afterEach(cleanup);
function show(iso3: string, facts: Country['facts'] = {}) {
  const open = vi.fn<OpenSheet>();
  const country: Country = {
    iso3,
    name: iso3,
    region: '',
    incomeLevel: '',
    detail: 'standard',
    facts,
  };
  const { container } = render(
    <SheetContext value={open}>
      <FarmFigures country={country} />
    </SheetContext>,
  );
  return { open, container };
}

test('two sensitivity examples show their separate years, denominators and original sources', async () => {
  const { open } = show('ITA');
  const user = userEvent.setup();
  await user.click(screen.getByText('How much do family farms produce?'));
  expect(screen.getAllByRole('definition').map(cell => cell.textContent)).toEqual([
    '25.59%',
    '47.68%',
  ]);
  await user.click(screen.getByRole('button', { name: /Family labour/ }));
  const answer = open.mock.calls[0]![0].known!;
  expect(answer.facts.map(f => f.year)).toEqual([2020, 2023]);
  for (const f of answer.facts) {
    expect(f.source?.id).toBe('eurostat_farm_labour');
    expect(f.checks[0]?.secondSource?.id).toBe('eurostat_farm_form');
    expect(f.locator).toContain('PC100');
  }
  expect(answer.steps[0]!.text).toContain('÷');
});
test.each(['IRL', 'ESP', 'SWE'])('%s keeps conflicting totals unresolved', iso => {
  const { container } = show(iso);
  expect(container.querySelector('dl div:last-child')?.textContent).toBe(
    '2023Unresolved · totals disagree',
  );
  expect(container.textContent).not.toContain('Sensitivity examples');
});
test.each(['ISL', 'LUX', 'CYP'])(
  '%s labels the earlier example and never fills in withheld cells',
  iso => {
    const { container } = show(iso);
    expect(container.querySelector('dt')?.textContent).toBe('2020');
    if (iso === 'ISL') {
      expect(container.querySelector('dl')?.textContent).toBe('202016.60%');
    } else {
      expect(container.querySelector('dl div:last-child')?.textContent).toBe(
        '2023Missing or withheld',
      );
    }
    expect(container.textContent).toContain('Only the older survey');
  },
);
test('a headcount can only stand for output on an explicit assumption', async () => {
  const facts = Object.fromEntries(
    ['employees', 'employers', 'alone', 'helping'].map((k, i) => [
      'farm_workers_by_status:' + k,
      { value: [0.011, 0.007, 0.64, 0.342][i]!, quality: 'measured' as const, year: 2021 },
    ]),
  );
  const { open, container } = show('ETH', facts);
  const user = userEvent.setup();
  await user.click(screen.getByText('How much do family farms produce?'));
  expect(container.textContent).toContain('98.20% of workers');
  expect(container.textContent).toContain('only if everyone produces equally');
  expect(container.querySelector('dl')).toBeNull();
  await user.click(screen.getByRole('button', { name: /Farm workers/ }));
  expect(open.mock.calls[0]![0].question).toEqual({
    kind: 'facts',
    iso3: 'ETH',
    keys: Object.keys(facts),
  });
});
test('a farm that hires can be family-owned, with a different share', () => {
  const { container } = show('FRA', {
    farm_family_output_share: { year: 2023, quality: 'measured', value: 0.446 },
  });
  expect(container.textContent).toContain('44.60% of output');
  expect(container.textContent).toContain('can hire');
  expect(container.textContent).toContain('3.45%');
});
test('a country with neither workers nor survey data has no invented comparison', () => {
  expect(show('USA').container.childElementCount).toBe(0);
});
