import { cleanup, render, screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { afterEach, beforeEach, expect, test } from 'vitest';
import { SimulatorContext } from '../app/simulator';
import type { DifferenceRanges, Scenario, Simulator } from '../contract';
import { STORIES } from '../curves/stories';
import { scenarioFor } from '../curves/useScenario';
import { exampleHost } from '../engine/example';
import { SheetContext } from '../provenance/openSheet';
import { StageClock } from '../stage/clock';
import { worstEntry } from './overview';
import { usePanel } from './panel';
import { PolicyTable } from './PolicyTable';

/** Invented: the debt surely grows with longer benefits, with every other answer it could go either way. */
function rangesOf(scenario: Scenario, other: Scenario, months: number): DifferenceRanges {
  const band = (low: number, high: number) => ({
    low: Array.from({ length: months + 1 }, () => low),
    high: Array.from({ length: months + 1 }, () => high),
  });
  const debt = scenario.policy === 'benefits' ? band(0.6e12, 1.5e12) : band(-0.9e12, 1.2e12);
  return {
    scenario,
    other,
    draws: 10,
    share: 0.9,
    metrics: { gdp: band(-1e9, 1e9), debtOwed: debt },
    places: { noIncome: band(-1000, 1000) },
    outOfWork: band(-1000, 1000),
    fifthsRatio: band(-0.1, 0.1),
  } as unknown as DifferenceRanges;
}

beforeEach(() => usePanel.getState().openTable());
afterEach(cleanup);

test('Escape closes the (i) that is open over the table first, and the table only after it', async () => {
  const host = exampleHost();
  const run = await host.run(
    scenarioFor('USA', { draft: STORIES[0]!.draft, outputKept: 0.8, benefits: 1 }),
  );
  const clock = new StageClock(run.months, { calm: true });
  const page = (sheet: boolean) => (
    <SimulatorContext value={host as unknown as Simulator}>
      <SheetContext value={() => undefined}>
        <PolicyTable run={run} clock={clock} left={0} />
        {sheet && <dialog open>How to read it</dialog>}
      </SheetContext>
    </SimulatorContext>
  );
  const { rerender } = render(page(true));
  expect(screen.getByRole('heading', { name: /All side by side/ })).toBeTruthy();
  await userEvent.keyboard('{Escape}');
  expect(usePanel.getState().table).toBe(true);
  rerender(page(false));
  await userEvent.keyboard('{Escape}');
  expect(usePanel.getState().table).toBe(false);
});

test('where both ends of the debt stand in words there is no bar beside them, and everywhere else there is one', async () => {
  const host = exampleHost();
  const run = await host.run(
    scenarioFor('DEU', { draft: STORIES[0]!.draft, outputKept: 0.8, benefits: 1 }),
  );
  const simulator = {
    ...host,
    rangeOfDifference: (one: Scenario, two: Scenario) =>
      Promise.resolve(rangesOf(one, two, run.months)),
  } as unknown as Simulator;
  render(
    <SimulatorContext value={simulator}>
      <SheetContext value={() => undefined}>
        <PolicyTable run={run} clock={new StageClock(run.months, { calm: true })} left={0} />
      </SheetContext>
    </SimulatorContext>,
  );
  const debts = () => [...document.querySelectorAll('tbody tr:not(:first-child) td:last-child')];
  await waitFor(
    () => {
      expect(debts().length).toBeGreaterThan(0);
      expect(debts().every(cell => cell.textContent !== '…')).toBe(true);
    },
    { timeout: 20_000 },
  );
  const both = debts().filter(cell => cell.textContent.includes(' to '));
  expect(both.length).toBeGreaterThan(0);
  for (const cell of debts()) {
    expect(cell.querySelector('[aria-hidden="true"]') === null).toBe(both.includes(cell));
  }
}, 30_000);

test('two moments to choose from only where they differ, and a word for as long as the ranges are missing', async () => {
  const host = exampleHost();
  // Nobody gives an answer about the ranges. Answers are kept, so the scenarios are others than above.
  const simulator = {
    ...host,
    rangeOfDifference: () => new Promise(() => undefined),
  } as unknown as Simulator;
  const seen = new Set<boolean>();
  for (const { draft } of STORIES) {
    const run = await host.run(scenarioFor('DEU', { draft, outputKept: 0.9, benefits: 1 }));
    const isWorstAtEnd = worstEntry(run) === run.months;
    seen.add(isWorstAtEnd);
    render(
      <SimulatorContext value={simulator}>
        <SheetContext value={() => undefined}>
          <PolicyTable run={run} clock={new StageClock(run.months, { calm: true })} left={0} />
        </SheetContext>
      </SimulatorContext>,
    );
    await screen.findByText(/^Still working out the debt/, undefined, { timeout: 20_000 });
    expect(screen.queryAllByRole('group', { name: 'When' })).toHaveLength(isWorstAtEnd ? 0 : 1);
    expect(screen.queryAllByText(/^Most out of work at the end/)).toHaveLength(
      isWorstAtEnd ? 1 : 0,
    );
    cleanup();
  }
  expect(seen).toEqual(new Set([true, false]));
}, 60_000);
