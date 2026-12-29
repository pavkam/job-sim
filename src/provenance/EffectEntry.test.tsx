import { render, screen } from '@testing-library/react';
import { expect, test } from 'vitest';
import type { EffectRecord } from '../contract';
import { EffectEntry } from './EffectEntry';

const report = (id: string, publisher: string) => ({
  id,
  title: `Report ${id}`,
  publisher,
  url: `https://example.org/${id}`,
  accessed: '2026-12-29',
  licence: 'CC BY',
});
const effect: EffectRecord = {
  id: 'ai_ability_growth',
  cause: 'ai_ability',
  outcome: 'technology_use',
  form: 'growth',
  default: 0.77,
  low: 0.35,
  high: 2.26,
  unit: 'a year',
  lagMonths: 0,
  appliesTo: 'WLD',
  sources: [report('a', 'One House'), report('b', 'One House'), report('c', 'Another')],
  locator: 'page 1',
  confidence: 'low',
  note: '',
};

test('a publisher of several reports is named once, and each report has its exact place', () => {
  const { container } = render(<EffectEntry parts={[effect]} />);
  expect(container.textContent).toContain(', from One House, Another.');
  expect(screen.getAllByText(/Report [abc]/, { ignore: false })).toHaveLength(3);
});
