import { cleanup, render, screen } from '@testing-library/react';
import type { ComponentProps } from 'react';
import { MemoryRouter } from 'react-router';
import { afterEach, expect, test } from 'vitest';
import { emptyScenario, WORLD, type Ranges } from '../contract';
import { HowSure, SureLine } from './HowSure';
import { sureOf } from './sure';

afterEach(cleanup);

const place = { value: 93, baseline: 100, unit: 'usd_per_year', month: 0 } as const;
const sure = sureOf(
  { low: new Float32Array([89]), high: new Float32Array([96]), drivers: [] },
  place,
);
const scenario = emptyScenario(WORLD, 2027, 2036);
const ranges = { scenario, draws: 16, share: 1, rough: true } as Ranges;

const show = (props: Partial<ComponentProps<typeof HowSure>>) =>
  render(
    <MemoryRouter>
      <HowSure
        question={{ kind: 'simulated', scenario, month: 0, figure: { of: 'metric', id: 'gdp' } }}
        ranges={undefined}
        sure={undefined}
        failed={false}
        isMissing={false}
        wanted={false}
        settled
        {...props}
      />
    </MemoryRouter>,
  );
const text = () => document.body.textContent;

test('the range of the whole world says how it was made, and that it is rough', () => {
  show({ ranges, sure });
  expect(text()).toContain(
    'we ran the whole world 16 times, and in these runs it is 4% to 11% lower',
  );
  expect(text()).toContain('from the lowest to the highest of those runs. It is rough.');
  // All of 16 runs are no 100% of what may happen.
  expect(text()).not.toContain('100%');
  cleanup();
  render(<SureLine ranges={ranges} sure={sure} />);
  expect(text()).toBe('about 4% to 11% lower in 16 runs');
});

test('until it is there it says so, and where nobody works it out it says that', () => {
  show({});
  expect(text()).toContain('The range is still being worked out.');
  cleanup();
  show({ isMissing: true });
  expect(screen.getByText(/too much for this device/)).toBeDefined();
  // No word about a range that isn't there.
  expect(text()).not.toContain('this range');
});
