import { test, expect } from 'vitest';
import { customsRows, customsFact } from '../data/lib/us-customs.mjs';
import { worldDemand } from '../data/lib/tiva-demand.mjs';
import { content, households } from '../data/lib/figaro-review.mjs';
import { isMined, miningShare } from '../data/lib/mining-review.mjs';

test('read both customs columns by name, retaining scientific notation and genuine zeroes', () => {
  const page = (rows: unknown[]) =>
    '(August 2026 and 2025) "metadata":["Country","Recent month","2025"]}},"data":{"regions":' +
    JSON.stringify(rows) +
    '}';
  const sample = [
    { Country: 'Holy See', 'Recent month': '0', '2025': '0.0' },
    { Country: "Cote d'Ivoire", '2025': '0.0', 'Recent month': '3.2574E-4' },
    { Country: 'Sao Tome and Principe', 'Recent month': '2.2e-6', '2025': '3E-4' },
    { Country: 'Iran', 'Recent month': '', '2025': '0.15' },
  ];
  const rates = customsRows(page(sample), []);
  expect([...rates.keys()]).toEqual(['VAT', 'CIV', 'STP']);
  expect(customsFact('VAT', rates.get('VAT')!).value).toBe(0);
  expect(customsFact('CIV', rates.get('CIV')!).value).toBe(0.00033);
  expect(customsFact('STP', rates.get('STP')!).value).toBe(0.0000022);
  expect(() => customsRows(page([...sample, sample[0]]), [])).toThrow('duplicated');
  expect(() => customsRows(page([{ Country: 'Holy See', 'Recent month': 'unknown' }]), [])).toThrow(
    'Invalid',
  );
  expect(() => customsRows(page(sample).replace('August', 'September'), [])).toThrow('August');
});
test('TiVA uses the world total even when the last record covers a single partner', () => {
  const seed = {
    REF_AREA: 'BGD',
    COUNTERPART_AREA: 'W',
    ACTIVITY: '_T',
    UNIT_MEASURE: 'USD',
    UNIT_MULT: '6',
    TIME_PERIOD: '2022',
    MEASURE: 'FD_VA',
    OBS_VALUE: '100',
  };
  const part = { ...seed, MEASURE: 'DFD_FVA', OBS_VALUE: '24' };
  const bilateral = { ...part, COUNTERPART_AREA: 'NLD', OBS_VALUE: '2' };
  const rows = [seed, part, bilateral, { ...part, TIME_PERIOD: '2021', OBS_VALUE: '30' }];
  expect(worldDemand(rows).get('BGD')).toBe(0.24);
  expect(worldDemand(rows.toReversed()).get('BGD')).toBe(0.24);
  expect(() => worldDemand([...rows, part])).toThrow('Duplicate');
  expect(() => worldDemand([seed, bilateral])).toThrow('Missing world');
});
test('trace embodied imports through domestic supply and adjust for residents and visitors separately', () => {
  const [first, second] = content(
    [100, 100],
    [20, 10],
    [
      [0, 50],
      [30, 0],
    ],
  );
  expect(first).toBeCloseTo(0.25 / 0.85, 11);
  expect(second).toBeCloseTo(0.1 + (0.3 * 0.25) / 0.85, 11);
  const share = households(
    {
      uses: ['A', 'P3_S14'],
      visit: visit => {
        visit('A', 'A', 'US', 20);
        visit('A', 'A', 'CA', 30);
        visit('D1', 'A', 'DOM', 50);
        visit('A', 'P3_S14', 'US', 90);
        visit('A', 'P3_S14', 'CA', 15);
        visit('OP_NRES', 'P3_S14', 'DOM', -10);
        visit('OP_RES', 'P3_S14', 'DOM', 5);
      },
    },
    'US',
  );
  expect(share).toBeCloseTo((20 + (80 * 0.3) / 0.8) / 100);
});
test('only the selected mining headings and rough stones count, and the raw ratio survives the cap', () => {
  for (const item of [
    '250100',
    '251900',
    '252400',
    '253000',
    '261700',
    '270100',
    '271100',
    '710231',
    '710310',
    '710811',
  ]) {
    expect(isMined(item)).toBe(true);
  }
  for (const item of ['252000', '252300', '261800', '271000', '710239', '710399', '7108']) {
    expect(isMined(item)).toBe(false);
  }
  expect(miningShare(1, 10000, 0.1, 0.1).limited).toBe(0.9);
  expect(miningShare(1.5, 10000, 0.1, 0)).toEqual({
    raw: 1.5,
    limited: 0.95,
    result: 'differs_explained',
  });
  expect(miningShare(2, 10000, 0.1, 0)).toEqual({ raw: 2, limited: 0.95, result: 'differs_open' });
  expect(() => miningShare(2, 10000, 0, 0)).toThrow();
});
