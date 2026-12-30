/** The whole world plays its first months while the later ones are still worked out. */
import { act, cleanup, render, screen } from '@testing-library/react';
import { MemoryRouter } from 'react-router';
import { afterEach, beforeAll, beforeEach, expect, test, vi } from 'vitest';
import { WORLD, type WorldRun } from '../contract';
import { STORIES } from '../curves/stories';
import { scenarioFor } from '../curves/useScenario';
import { exampleHost } from '../engine/example';
import { SheetContext } from '../provenance/openSheet';
import { behindScale } from '../world/listSheet';
import { stepLabels } from '../world/legend';
import { stepsAhead, stepsFor, WORLD_FACTS } from '../world/facts';
import { Caption } from './Caption';
import { StageClock } from './clock';
import { quietMonths } from './quiet';
import { Speaking } from './Speaking';
import { Timeline } from './Transport';
import { isWhole, wholeMonths } from './whole';
import { dateWords } from './words';

const parts: WorldRun[] = [];
let whole: WorldRun;

beforeAll(async () => {
  const [desk] = STORIES;
  const scenario = scenarioFor(WORLD, { draft: desk!.draft, outputKept: 0.8, benefits: 1 });
  whole = await exampleHost().world(scenario, undefined, part => parts.push(part));
}, 60_000);
beforeEach(() => {
  vi.stubGlobal(
    'ResizeObserver',
    class {
      observe = () => undefined;
      disconnect = () => undefined;
    },
  );
});
afterEach(cleanup);

const play = (clock: StageClock, ms: number) => {
  for (let passed = 0; passed < ms; passed += 16) {
    clock.advance(16);
  }
  return clock.now();
};

test('playing waits at the last month that is there, and goes on from it without a jump', () => {
  const clock = new StageClock(200, { playing: true, ready: 12 });
  expect(play(clock, 3000)).toBeLessThan(12);
  expect(clock.waits()).toBe(false);
  expect(play(clock, 6000)).toBe(12);
  expect(clock.waits()).toBe(true);
  expect(clock.state().playing).toBe(true);
  // Nobody can pull it further.
  clock.seek(100);
  expect(clock.now()).toBe(12);
  clock.setReady(36);
  expect(clock.waits()).toBe(false);
  expect(play(clock, 1000)).toBeCloseTo(15, 0);
  // Someone who paused stays where they are when more months come.
  clock.pause();
  const stood = clock.now();
  clock.setReady(200);
  expect(play(clock, 1000)).toBe(stood);
  // The end is the end of the whole run.
  clock.play();
  play(clock, 70_000);
  expect(clock.now()).toBe(200);
  expect(clock.state().playing).toBe(false);
});

test('the quiet months of a beginning go by fast, also where they are longer than what is there', () => {
  const [first] = parts;
  const { total } = first!;
  const nothing = { ...total, metrics: { ...total.metrics } };
  nothing.metrics.jobsLostShock = {
    ...total.metrics.jobsLostShock,
    values: new Float64Array(total.months + 1),
  };
  nothing.metrics.jobsLostKnockOn = nothing.metrics.jobsLostShock;
  expect(quietMonths(nothing)).toBe(total.months);
  expect(
    quietMonths({ ...nothing, scenario: { ...total.scenario, to: total.scenario.from } }),
  ).toBe(0);
});

test('a part says neither what the run comes to nor what its worst month was', () => {
  const [{ total: part }] = parts as [WorldRun];
  const { total } = whole;
  expect(isWhole(part)).toBe(false);
  expect(isWhole(total)).toBe(true);
  expect(wholeMonths(part)).toBe(total.months);
  // The month under way, as the whole run names it.
  expect(dateWords(part, part.months)).toEqual(dateWords(total, part.months));

  const clock = new StageClock(total.months, { ready: part.months });
  const at = (run: typeof total) => (
    <MemoryRouter>
      <SheetContext value={() => undefined}>
        <Speaking run={run} clock={clock} silent={false}>
          <Caption run={run} clock={clock} />
          <Timeline run={run} clock={clock} />
        </Speaking>
      </SheetContext>
    </MemoryRouter>
  );
  const { rerender } = render(at(part));
  const slider = () => screen.getByRole<HTMLInputElement>('slider', { name: 'Month' });
  act(() => clock.seek(part.months));
  expect(screen.queryByTitle('Why it moved')).toBeNull();
  expect(slider().max).toBe(String(total.months));
  expect(slider().getAttribute('aria-valuetext')).toContain(
    'Later months are still being worked out',
  );
  act(() => clock.setReady(total.months));
  rerender(at(total));
  // The same month, on the same timeline.
  expect(slider().value).toBe(String(part.months));
  expect(slider().getAttribute('aria-valuetext')).not.toContain('still being worked out');
  act(() => clock.seek(total.months));
  expect(screen.getByTitle('Why it moved').textContent).toMatch(/jobs lost/);
});

test('the colours of the map mean the same from the first months to the last', () => {
  const steps = stepsAhead(whole);
  expect(parts.length).toBeGreaterThan(1);
  parts.forEach(part => expect(stepsAhead(part)).toEqual(steps));
  // From the highest value of what is there, each part would have a scale of its own.
  const [shareGone] = WORLD_FACTS;
  expect(stepsFor(parts[0]!, shareGone!).breaks).not.toEqual(stepsFor(whole, shareGone!).breaks);
  // Four equal steps, and nobody knows yet how high the last one goes.
  expect(steps.breaks.map(value => value / steps.breaks[0]!)).toEqual(
    [1, 2, 3, 4].map(Math.fround),
  );
  expect(stepLabels(shareGone!.format, steps).at(-1)).toMatch(/%\+$/);
  const { steps: said } = behindScale({
    fact: shareGone!,
    steps,
    when: 'May 2030',
    nameOf: iso3 => iso3,
  });
  expect(said[0]!.formula).toMatch(/and more$/);
});
