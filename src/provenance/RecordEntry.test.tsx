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
  expect(names).toEqual(['Source', 'Place in it', 'Margin of error', 'Year', 'Read on', 'Licence']);
  expect(screen.getByText(/No published margin of error/)).toBeDefined();
  expect(screen.getByText(/No confidence level follows/)).toBeDefined();
  const imf = screen.getAllByRole('link', { name: 'IMF', hidden: true });
  expect(imf).toHaveLength(2);
  expect(imf.every(link => link.getAttribute('href') === second.secondSource?.url)).toBe(true);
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

test('a range of the publisher stands with the number, as finely as it takes to tell them apart', () => {
  const said = (value: number, low: number, high: number) => {
    render(
      <RecordEntry
        record={{ ...record([]), value, error: { low, high, covers: 0.9, locator: 'Table 4' } }}
      />,
    );
    const words = screen.getByText(/The publisher is/).textContent;
    cleanup();
    return words;
  };
  expect(said(0.657, 0.652, 0.662)).toBe(
    '65.7%. The publisher is 90% sure that it lies between 65.2% and 66.2%.',
  );
  expect(said(0.00753, 0.006083, 0.009847)).toBe(
    '0.75%. The publisher is 90% sure that it lies between 0.61% and 0.98%.',
  );
  expect(said(0.4, 0.2, 0.6)).toBe('The publisher is 90% sure that it lies between 20% and 60%.');
  render(<RecordEntry record={record([])} />);
  expect(screen.queryByText(/The publisher is/)).toBeNull();
});

test('a range of ours is never said to be a publisher’s, and says where its ends come from', () => {
  const range = { low: 0.79, high: 0.98, why: 'The largest miss where the number is known' };
  render(<RecordEntry record={{ ...record([]), value: 0.9, quality: 'estimated', range }} />);
  expect(screen.getByText('We think that it lies between 79% and 98%.')).toBeDefined();
  expect(screen.getByText(/The largest miss where the number is known/)).toBeDefined();
  expect(screen.queryByText(/publisher is/)).toBeNull();
});

test('a range of somebody else than the publisher of the number says whose it is', () => {
  const who = { ...bank, id: 'who', title: 'Observatory', publisher: 'World Health Organization' };
  const error = {
    low: 0.1,
    high: 0.4,
    covers: 0.95,
    locator: 'Low and High',
    source: who,
  } as const;
  render(<RecordEntry record={{ ...record([]), error }} />);
  expect(
    screen.getByText('World Health Organization: 95% sure that it lies between 10% and 40%.'),
  ).toBeDefined();
  expect(screen.getByRole('link', { name: /Observatory/, hidden: true })).toBeDefined();
});

test('shows the dated inputs and the arithmetic of an estimate in the record', () => {
  const source = {
    title: 'Investment survey',
    url: 'https://example.org/investment',
    at: 'Table 3',
    read: '2026-12-28',
  };
  render(
    <RecordEntry
      record={{
        ...record([]),
        quality: 'estimated',
        working: [
          {
            number: 1,
            name: 'Before costs',
            kind: 'statistic',
            value: '25%',
            error: '± 1%',
            source,
            errorSource: { ...source, title: 'Appendix', at: 'Table 9', url: 'javascript:bad()' },
          },
          { number: 2, name: 'What remains', kind: 'assumption', value: '80%', error: '± 3%' },
          {
            number: 3,
            name: 'After costs',
            countries: ['CAN', 'MEX'],
            kind: 'calculated',
            value: '20%',
            error: '± 1.1%',
            formula: 'total × kept',
            numbers: '25% × 0.8',
          },
        ],
      }}
    />,
  );
  expect(
    screen.getByRole('link', { name: 'Investment survey', hidden: true }).getAttribute('href'),
  ).toBe(source.url);
  expect(screen.getByText(/Table 9/)).toBeDefined();
  expect(screen.queryByRole('link', { name: 'Appendix', hidden: true })).toBeNull();
  expect(screen.getByText(/Our assumption. Standard error ± 3%/)).toBeDefined();
  expect(screen.getByText(/CAN, MEX/)).toBeDefined();
  expect(screen.getByText(/After costs · 20%/)).toBeDefined();
  expect(screen.getByText(/25% × 0.8/)).toBeDefined();
});

test('unavailable sources keep the original citations and the comparison date', () => {
  const law = { ...bank, title: 'Act', url: 'https://www.legislation.gov.uk/act' };
  const survey = { ...bank, title: 'Survey', url: 'https://portal.census.gov/pulse/data/' };
  const item = { ...record([{ ...second, secondSource: survey }]), source: law };
  render(<RecordEntry record={item} />);
  expect(screen.getByText(/could not read this site’s access rules/)).toBeDefined();
  expect(screen.getByText(/in place of its access rules/)).toBeDefined();
  expect(screen.getByText('29 December 2026')).toBeDefined();
  expect(screen.getByText('Agrees: 1 percentage point higher than ours.')).toBeDefined();
  expect(
    screen.getAllByRole('link', { hidden: true }).some(a => a.getAttribute('href') === survey.url),
  ).toBe(true);
});
