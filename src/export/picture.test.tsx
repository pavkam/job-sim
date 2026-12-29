import { cleanup, render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { MemoryRouter } from 'react-router';
import { afterEach, expect, test, vi } from 'vitest';
import { SimulatorContext } from '../app/simulator';
import { emptyScenario } from '../contract';
import type { Simulator } from '../contract';
import { exampleCountry, exampleHost, exampleRun } from '../engine/example';
import { useCurrentRun } from './current';
import { SaveRun } from './SaveRun';
import { drawSlide } from './slide';
import type { SlideText } from './slide';

const run = exampleRun(exampleCountry('IND'), emptyScenario('IND', 2027, 2045));

afterEach(() => {
  cleanup();
  vi.unstubAllGlobals();
  useCurrentRun.setState({ run: null });
});

/** Every text that the picture says, in the order it is drawn. */
function said(text: Partial<SlideText>): string[] {
  const words: string[] = [];
  const known: Record<string, unknown> = {
    fillText: (one: string) => words.push(one),
    measureText: () => ({ width: 100 }),
  };
  const ctx = new Proxy(known, {
    get: (target, name) => target[String(name)] ?? (() => undefined),
    set: () => true,
  }) as unknown as CanvasRenderingContext2D;
  drawSlide(ctx, run, 100, {
    place: 'India',
    shock: 'No jobs lost',
    saved: '2026-12-29',
    dataVersion: 'x',
    ...text,
  });
  return words;
}

test('the gap in a saved picture says "by spending" where the survey counts spending, and nowhere else', () => {
  expect(said({ bySpending: true }).filter(words => words.endsWith(', by spending'))).toHaveLength(
    1,
  );
  expect(said({}).join(' ')).not.toContain('by spending');
});

test('while the picture is made, the menu says so and a second click starts nothing', async () => {
  const load = vi.fn(() => new Promise(() => undefined));
  Object.defineProperty(document, 'fonts', { value: { load }, configurable: true });
  useCurrentRun.setState({ run });
  render(
    <SimulatorContext value={exampleHost() as unknown as Simulator}>
      <MemoryRouter initialEntries={['/country/IND/watch']}>
        <SaveRun />
      </MemoryRouter>
    </SimulatorContext>,
  );
  await userEvent.click(screen.getByRole('button', { name: 'Save this run' }));
  await userEvent.click(screen.getByRole('button', { name: /This month as a picture/ }));
  const busy = await screen.findByRole('button', { name: /Making the picture/ });
  expect(busy.getAttribute('aria-busy')).toBe('true');
  const asked = load.mock.calls.length;
  await userEvent.click(busy);
  expect(load.mock.calls.length).toBe(asked);
});
