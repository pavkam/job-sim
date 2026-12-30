import { expect, test } from 'vitest';
import { formatPercent } from '../app/format';
import { sayLevel } from '../design/values';
import { changeInWords } from './change';

test('a share moves by points, as in its sheet, and money by a percentage', () => {
  const debt = { of: 'metric', id: 'publicDebt' } as const;
  const ofGdp = (value: number) => `${formatPercent(value)} of GDP`;
  expect(changeInWords(debt, 1, 0.9, ofGdp)).toBe('10 percentage points higher');
  expect(changeInWords(debt, 0.9002, 0.9, ofGdp)).toBe('no change yet');
  expect(changeInWords(debt, 0.9002, 0.9, ofGdp, false)).toBe('no change');
  expect(changeInWords(debt, 1.9, 0.9, ofGdp)).toBe('was 90% of GDP');
  const resentment = { of: 'metric', id: 'resentment' } as const;
  expect(changeInWords(resentment, 0.786, 0.685, sayLevel)).toBe('was 69%');
  expect(changeInWords({ of: 'metric', id: 'profits' }, 110, 100, String)).toBe('10.0% higher');
});
