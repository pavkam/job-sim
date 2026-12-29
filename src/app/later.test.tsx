import { act, cleanup, render, screen } from '@testing-library/react';
import { Suspense, useState } from 'react';
import { afterEach, expect, test } from 'vitest';
import { later } from './later';

afterEach(cleanup);

let begun = 0;
function Part() {
  const [nth] = useState(() => ++begun);
  return <p>part {nth}</p>;
}

test('a screen whose code comes late stands without a complaint, and does not begin anew', async () => {
  const { Screen } = later(() => Promise.resolve(Part));
  const page = () => (
    <Suspense>
      <Screen />
    </Suspense>
  );
  const root = document.body.appendChild(document.createElement('div'));
  await act(async () => {
    render(page(), { container: root });
    await Promise.resolve();
  });
  const first = screen.getByText(/part/).textContent;
  render(page(), { container: root });
  expect(screen.getByText(/part/).textContent).toBe(first);
});

test('code that is there already is in the first picture', async () => {
  const { Screen, load } = later(() => Promise.resolve(Part));
  await load();
  render(<Screen />);
  expect(screen.getByText(/part/)).toBeDefined();
});
