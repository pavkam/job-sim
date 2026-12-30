import { cleanup, render, screen } from '@testing-library/react';
import { afterEach, expect, test } from 'vitest';
import type { CheckRecord, FactRecord } from '../contract';
import { RecordEntry } from './RecordEntry';

afterEach(cleanup);

const bank = {
  id: 'wb',
  title: 'World Bank',
  publisher: 'World Bank',
  url: 'https://example.org',
  accessed: '2026-12-28',
  licence: 'CC BY 4.0',
};
const range = (checkedOn: string): CheckRecord => ({
  check: 'range',
  result: 'agrees',
  checkedBy: '',
  checkedOn,
  note: 'Plausible range 0 to 1',
});
const second: CheckRecord = {
  check: 'second_source',
  result: 'agrees',
  secondSource: { ...bank, id: 'imf', title: 'IMF', publisher: 'IMF' },
  secondValue: 0.21,
  differencePct: 1,
  checkedBy: '',
  checkedOn: '2026-12-29',
  note: 'Same year. Difference in percentage points.',
};
const record = (checks: readonly CheckRecord[]): FactRecord => ({
  iso3: 'USA',
  key: 'investment',
  indicator: 'investment',
  category: '',
  label: 'Investment',
  unit: 'share',
  value: 0.2,
  year: 2025,
  quality: 'measured',
  source: bank,
  locator: 'NE.GDI.TOTL.ZS',
  note: '',
  checks,
});

test('a record lists its properties, and each check with its source, value and year', () => {
  render(<RecordEntry record={record([second, range('2026-12-29'), range('2026-12-29')])} />);
  const names = screen.getAllByRole('term', { hidden: true }).map(term => term.textContent);
  expect(names).toEqual(['Source', 'Place in it', 'Year', 'Read on', 'Licence']);
  expect(screen.getByRole('link', { name: 'IMF', hidden: true })).toBeDefined();
  expect(screen.getByText('Agrees: 1 percentage point higher than ours.')).toBeDefined();
  expect(screen.getByText('21%')).toBeDefined();
  expect(screen.getAllByText('Between 0 and 100%.')).toHaveLength(1);
  // The day once for all of them.
  expect(screen.getAllByText(/29 December 2026/)).toHaveLength(1);
});

test('checks of different days say their own', () => {
  render(<RecordEntry record={record([second, range('2026-12-28')])} />);
  expect(screen.getByText('Checked on 29 December 2026')).toBeDefined();
  expect(screen.getByText('Checked on 28 December 2026')).toBeDefined();
});

test('a record of a kind says the kind in words, and not the 1 that stands for it', () => {
  render(
    <RecordEntry
      record={{
        ...record([]),
        key: 'monetary_regime:none|none|none',
        indicator: 'monetary_regime',
        category: 'none|none|none',
        value: 1,
      }}
    />,
  );
  expect(screen.getByText('How its money works: none of the kinds that we can model')).toBeTruthy();
  expect(screen.queryByText('100%')).toBeNull();
});
