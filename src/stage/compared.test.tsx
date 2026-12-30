import { act, cleanup, render, screen } from '@testing-library/react';
import type { ReactElement, ReactNode } from 'react';
import userEvent from '@testing-library/user-event';
import { MemoryRouter, Route, Routes } from 'react-router';
import { afterEach, beforeAll, beforeEach, expect, test, vi } from 'vitest';
import { fifthsRatio, WORLD } from '../contract';
import type { BeyondLimit, Country, Run, Simulator } from '../contract';
import { SimulatorContext } from '../app/simulator';
import { STORIES } from '../curves/stories';
import { SheetContext } from '../provenance/openSheet';
import { scenarioFor, useScenario } from '../curves/useScenario';
import { exampleCountry, exampleHost } from '../engine/example';
import { StageClock } from './clock';
import { ComparedWith } from './ComparedWith';
import { useComparing } from './comparing';
import { MoneyChart } from './MoneyChart';
import { OtherContext } from './other';
import { roughChange, roughMoney } from './rough';
import { Timeline } from './Transport';
import { scaledTo } from '../world/twoCountries';
import { changeWords, metricChange, metricWords } from './words';

const start = useScenario.getState();
const [desk, inTime] = STORIES.map(({ draft }) => ({ draft, outputKept: 0.8, benefits: 1 }));
const never = () => Promise.reject(new Error('not used here'));
const example = exampleHost();
const host: Simulator = {
  taxonomy: never,
  countries: () => Promise.resolve([exampleCountry('USA'), exampleCountry('DEU')]),
  country: iso3 => Promise.resolve(exampleCountry(iso3)),
  run: never,
  world: never,
  runInWorld: never,
  explain: never,
  effects: never,
  range: never,
  rangeOfDifference: never,
  comparison: never,
  priceCrises: never,
  contrast: never,
  cancel: () => undefined,
  dispose: () => undefined,
};
let run: Run;
let other: Run;

/** Tiles ask for the records of the country, to mark what begins with an estimate. */
const show = (ui: ReactElement) =>
  render(ui, {
    wrapper: ({ children }: { readonly children: ReactNode }) => (
      <SimulatorContext value={host}>{children}</SimulatorContext>
    ),
  });

beforeAll(async () => {
  run = await example.run(scenarioFor('USA', desk!));
  other = await example.run(scenarioFor('USA', inTime!));
});
beforeEach(() => {
  useScenario.setState(start, true);
  vi.stubGlobal('matchMedia', () => ({ matches: true }));
  vi.stubGlobal(
    'ResizeObserver',
    class {
      observe = () => undefined;
      disconnect = () => undefined;
    },
  );
});
afterEach(cleanup);

test('a tile says the number of the other future, for the month that is shown', () => {
  const clock = new StageClock(run.months, { calm: true });
  clock.seek(200);
  const tile = (
    <MemoryRouter>
      <SheetContext value={() => undefined}>
        <OtherContext value={{ name: 'New jobs come in time', run: other }}>
          <MoneyChart id="gdp" run={run} clock={clock} />
        </OtherContext>
      </SheetContext>
    </MemoryRouter>
  );
  show(tile);
  const { baseline } = run.metrics.gdp;
  const said = changeWords(other.metrics.gdp.values[200]!, baseline);
  expect(said).not.toBe(changeWords(run.metrics.gdp.values[200]!, baseline));
  expect(document.body.textContent).toContain(`${said} in the other`);
  // Heard with the name of the run, and in the text of the page only once.
  expect(screen.getByRole('img', { name: `${said} in New jobs come in time` })).toBeTruthy();
  expect(document.body.textContent.split(said)).toHaveLength(2);
});

test('household spending within one percent of the start says no direction, and welfare says what an answer leaves out', () => {
  expect(metricChange('consumption', 100.9, 100)).toBe('about as before');
  expect(metricChange('consumption', 99.1, 100)).toBe('about as before');
  expect(metricChange('consumption', 98.9, 100)).toBe('1.1% lower');
  expect(metricChange('consumption', 100, 100)).toBe('no change yet');
  expect(metricChange('gdp', 100.9, 100)).toBe('0.9% higher');

  const clock = new StageClock(run.months, { calm: true });
  const answered: Run = { ...run, scenario: { ...run.scenario, policy: 'training' } };
  show(
    <SheetContext value={() => undefined}>
      <MoneyChart id="welfareCost" run={answered} clock={clock} />
    </SheetContext>,
  );
  expect(screen.getByTitle('Welfare costs, without what the answer costs').textContent).toBe(
    'Other welfare costs',
  );
});

test('another country starts where this one does, and its name stands behind the number', () => {
  const clock = new StageClock(run.months, { calm: true });
  clock.seek(200);
  render(
    <SimulatorContext value={host}>
      <SheetContext value={() => undefined}>
        <OtherContext value={{ name: 'Germany', run: scaledTo(run, other), iso3: 'DEU' }}>
          <MoneyChart id="gini" run={run} clock={clock} />
        </OtherContext>
      </SheetContext>
    </SimulatorContext>,
  );
  const [start, now] = [fifthsRatio(other)[0]!, fifthsRatio(other)[200]!];
  expect(
    screen.getByRole('img', { name: `${changeWords(now, start, undefined, false)} in Germany` }),
  ).toBeTruthy();
});

test('a number that has doubled in the other future is that number, not the one from the start', () => {
  const { gdp } = other.metrics;
  const twice: Run = {
    ...other,
    metrics: {
      ...other.metrics,
      gdp: { ...gdp, values: gdp.values.map(() => gdp.baseline * 2.5) },
    },
  };
  show(
    <SheetContext value={() => undefined}>
      <OtherContext value={{ name: 'New jobs come in time', run: twice }}>
        <MoneyChart id="gdp" run={run} clock={new StageClock(run.months, { calm: true })} />
      </OtherContext>
    </SheetContext>,
  );
  expect(document.body.textContent).toContain(
    `${metricWords('gdp', gdp.baseline * 2.5)} in the other`,
  );
});

/** A simulator that knows only how the gap of this country was counted. */
const counting = (counts?: 'spending') =>
  ({
    country: () =>
      Promise.resolve({
        facts: { gini: { value: 0.3, year: 2023, quality: 'measured', ...(counts && { counts }) } },
      } as unknown as Country),
  }) as unknown as Simulator;

const gapTile = (one: Run, simulator: Simulator) =>
  show(
    <SimulatorContext value={simulator}>
      <SheetContext value={() => undefined}>
        <MoneyChart id="gini" run={one} clock={new StageClock(run.months, { calm: true })} />
      </SheetContext>
    </SimulatorContext>,
  );

test('the gap of the whole world is that of a typical country, and says so', () => {
  const world: Run = { ...run, scenario: { ...run.scenario, where: WORLD } };
  gapTile(world, counting());
  expect(document.body.textContent).toContain('typical country');
  cleanup();
  gapTile(run, counting());
  expect(document.body.textContent).not.toContain('typical country');
});

test('a gap that was counted by spending says so where it stands', async () => {
  gapTile(run, counting('spending'));
  expect(await screen.findByText(', by spending')).toBeTruthy();
  cleanup();
  gapTile(run, counting());
  expect(await screen.findByText(/\(Gini /)).toBeTruthy();
  expect(document.body.textContent).not.toContain('spend');
});

const tooFew: BeyondLimit = {
  from: 100,
  why: 'jobs',
  measure: 'fall',
  value: 0.22,
  limit: 0.2,
  measuredIn: 'Somewhere, 2008 to 2013',
  iso3: 'ABC',
  years: [2008, 2013],
};

// An exact amount with "too extreme to say" under it contradicted itself. Now both are said roughly.
test('beyond all experience, welfare costs are said roughly, with a sign that is read out', () => {
  const extreme: Run = { ...run, beyondAll: [tooFew] };
  const said = (month: number) => {
    const clock = new StageClock(run.months, { calm: true });
    clock.seek(month);
    show(
      <SheetContext value={() => undefined}>
        <MoneyChart id="welfareCost" run={extreme} clock={clock} />
      </SheetContext>,
    );
    const text = document.body.textContent;
    cleanup();
    return text;
  };
  const { values, baseline } = run.metrics.welfareCost;
  expect(said(99)).not.toContain('about $');
  expect(said(100)).toContain(roughMoney(values[100]!));
  expect(said(100)).toContain(roughChange(values[100]!, baseline));
  expect(said(100)).not.toContain('too extreme');
});

test('what the state owes says nothing about welfare costs', () => {
  const indebted: Run = { ...run, beyondAll: [{ ...tooFew, why: 'publicDebt', measure: 'rise' }] };
  const clock = new StageClock(run.months, { calm: true });
  clock.seek(100);
  show(
    <SheetContext value={() => undefined}>
      <MoneyChart id="welfareCost" run={indebted} clock={clock} />
    </SheetContext>,
  );
  expect(document.body.textContent).not.toContain('about $');
  expect(screen.queryByRole('img', { name: 'Very unsure:' })).toBeNull();
});

test('beyond all experience the other future says its welfare costs roughly too', () => {
  const clock = new StageClock(run.months, { calm: true });
  clock.seek(100);
  const extreme: Run = { ...other, beyondAll: [tooFew] };
  show(
    <SheetContext value={() => undefined}>
      <OtherContext value={{ name: 'Robots', run: extreme }}>
        <MoneyChart id="welfareCost" run={run} clock={clock} />
      </OtherContext>
    </SheetContext>,
  );
  const { values, baseline } = other.metrics.welfareCost;
  expect(document.body.textContent).toContain(
    `${roughChange(values[100]!, baseline)} in the other`,
  );
});

test('the time axis shows from which month on a run is too extreme', () => {
  const clock = new StageClock(run.months, { calm: true });
  const slider = () => screen.getByRole('slider', { name: 'Month' });
  clock.seek(100);
  show(<Timeline run={{ ...run, beyondAll: [tooFew] }} clock={clock} />);
  expect(slider().style.getPropertyValue('--beyond')).toBe(String(100 / run.months));
  expect(slider().getAttribute('aria-valuetext')).toContain('too extreme for this model');
  cleanup();
  show(<Timeline run={run} clock={clock} />);
  expect(slider().style.getPropertyValue('--beyond')).toBe('');
  expect(slider().getAttribute('aria-valuetext')).not.toContain('too extreme');
});

const menu = async (name: RegExp) => {
  show(
    <MemoryRouter initialEntries={['/country/USA/watch']}>
      <Routes>
        <Route path="*" element={<ComparedWith />} />
      </Routes>
    </MemoryRouter>,
  );
  await userEvent.click(screen.getByRole('button', { name }));
  return screen.getAllByRole('listitem').map(item => item.textContent);
};

test('the menu offers to stop only while something is compared, and never "Nothing"', async () => {
  useScenario.getState().watch();
  expect(await menu(/Compare with/)).not.toContain('Stop comparing');
  cleanup();
  useScenario.getState().open(desk!, inTime);
  const offered = await menu(/Compared with/);
  expect(offered.at(-1)).toBe('Stop comparing');
  expect(offered).not.toContain('Nothing');
});

test('opened from the menu of a phone, the list takes the focus and gives it back', async () => {
  useScenario.getState().watch();
  show(
    <MemoryRouter initialEntries={['/country/USA/watch']}>
      <button type="button">Menu</button>
      <ComparedWith />
    </MemoryRouter>,
  );
  const opener = screen.getByRole('button', { name: 'Menu' });
  act(() => useComparing.getState().openFrom(opener));
  const list = screen.getByRole('list', { name: 'Other futures' });
  expect(list.contains(document.activeElement)).toBe(true);
  await userEvent.keyboard('{Escape}');
  expect(screen.queryByRole('list', { name: 'Other futures' })).toBeNull();
  expect(document.activeElement).toBe(opener);
});

test('an answer is only named where it is in force: not over the world, and again back in the country', () => {
  useScenario.setState({ policy: 'benefits' as never });
  const bar = (path: string) =>
    show(
      <MemoryRouter initialEntries={[path]}>
        <ComparedWith />
      </MemoryRouter>,
    );
  bar(`/country/${WORLD}/watch`);
  expect(screen.getByRole('button', { name: 'Compare with' })).toBeTruthy();
  expect(screen.queryByRole('button', { name: 'Take the answer back' })).toBeNull();
  cleanup();
  bar('/country/USA/watch');
  expect(screen.getByRole('button', { name: 'Take the answer back' })).toBeTruthy();
});
