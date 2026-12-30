import { cleanup, render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { afterEach, beforeEach, expect, test } from 'vitest';
import { SimulatorContext } from '../app/simulator';
import type { Simulator } from '../contract';
import { STORIES } from '../curves/stories';
import { scenarioFor } from '../curves/useScenario';
import { exampleHost } from '../engine/example';
import { SheetContext } from '../provenance/openSheet';
import { StageClock } from '../stage/clock';
import { usePanel } from './panel';
import { PolicyList } from './PolicyList';
import { OFFERED } from './answers';
import { SHORT } from './words';

beforeEach(() => usePanel.getState().openList());
afterEach(cleanup);

test('Escape closes the list also when the focus is somewhere else, but not under an open panel', async () => {
  const host = exampleHost();
  const run = await host.run(
    scenarioFor('USA', { draft: STORIES[0]!.draft, outputKept: 0.8, benefits: 1 }),
  );
  const clock = new StageClock(run.months, { calm: true });
  const page = (panel: boolean) => (
    <SimulatorContext value={host as unknown as Simulator}>
      <SheetContext value={() => undefined}>
        <button type="button">Pause</button>
        <PolicyList run={run} clock={clock} place="United States" caption={null} sheet />
        {panel && <dialog open>One number</dialog>}
      </SheetContext>
    </SimulatorContext>
  );
  const { rerender } = render(page(true));
  // Before any choice each answer says what it is, and its name stays the name of the button.
  for (const { id, name } of OFFERED) {
    expect(screen.getByRole('radio', { name }).textContent).toBe(name + SHORT[id].what);
  }
  screen.getByRole('button', { name: 'Pause' }).focus();
  await userEvent.keyboard('{Escape}');
  expect(usePanel.getState().list).toBe(true);
  rerender(page(false));
  await userEvent.keyboard('{Escape}');
  expect(usePanel.getState().list).toBe(false);
});
