import { cleanup, render, screen } from '@testing-library/react';
import { afterEach, expect, test } from 'vitest';
import type { Traced as Calculation } from '../contract';
import { errorWords } from './errorWords';
import { Traced } from './Traced';

afterEach(cleanup);

const traced: Calculation = {
  steps: [{ name: 'Kept', formula: 'Pay − tax', numbers: '⟨Pay⟩ − ⟨tax⟩' }],
  whole: {
    text: '⟨Pay⟩ − ⟨tax⟩',
    math: ['mrow', {}, ['mn', {}, '⟨Pay⟩'], ['mo', {}, '−'], ['mn', {}, '⟨tax⟩']],
  },
  amounts: {
    Pay: { value: 0.556, unit: 'share_of_gdp' },
    tax: { value: 0.104, unit: 'share_of_gdp' },
    Kept: { value: 0.452, unit: 'share_of_gdp' },
  },
  error: 0.01,
  inputs: 2,
  withoutError: 1,
};

test('each step stands with its words, its numbers and what comes out, and once all of it as one formula', () => {
  const { container } = render(<Traced traced={traced} />);
  expect(screen.getByRole('listitem').textContent).toBe('Kept45.2%Pay − tax55.6% − 10.4%');
  expect(container.querySelector('math')!.textContent).toBe('55.6%−10.4%');
});

test('says how far off a number may be, and never that it is exact when nobody states an error', () => {
  const of = (withoutError: number) =>
    errorWords({ ...traced, error: 1200, withoutError }, 'usd_per_year');
  expect(of(0)).toMatch(/^About \$1,200 more or less\. Two times in three/);
  expect(of(1)).toMatch(/^At least \$1,200 .* 1 of the 2 numbers/);
  expect(of(2)).toMatch(/^Nobody can say yet/);
});
