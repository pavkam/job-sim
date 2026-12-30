import { cleanup, fireEvent, render, screen } from '@testing-library/react';
import { afterEach, beforeAll, expect, test, vi } from 'vitest';
import { SimulatorContext } from '../app/simulator';
import type { BeyondLimit, Ranges, Run, Simulator } from '../contract';
import { STORIES } from '../curves/stories';
import { scenarioFor } from '../curves/useScenario';
import { exampleCountry, exampleHost } from '../engine/example';
import { SheetContext } from '../provenance/openSheet';
import { StageClock } from './clock';
import { OtherContext, type OtherFuture } from './other';
import { roughChange, roughMoney } from './rough';
import { Together } from './Together';
import { metricChange, metricWords } from './words';

const host = {
  country: (iso3: string) => Promise.resolve(exampleCountry(iso3)),
} as unknown as Simulator;
let run: Run;

beforeAll(async () => {
  run = await exampleHost().run(
    scenarioFor('USA', { draft: STORIES[0]!.draft, outputKept: 0.8, benefits: 1 }),
  );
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

const MONTH = 200;
const open = vi.fn();
function show(
  one: Run,
  ranges?: Ranges,
  other: OtherFuture | null = null,
  size: 'wide' | 'phone' = 'wide',
) {
  const clock = new StageClock(one.months, { calm: true });
  clock.seek(MONTH);
  render(
    <SimulatorContext value={host}>
      <SheetContext value={open}>
        <OtherContext value={other}>
          <Together run={one} clock={clock} ranges={ranges} size={size} />
        </OtherContext>
      </SheetContext>
    </SimulatorContext>,
  );
}
const row = (name: string) => screen.getByText(name).closest('li')!;
const number = (name: string) => screen.getByRole('button', { name: new RegExp(`^${name}, `) });

test('each line has its name, how much it is now, how far from the start, and its (i)', () => {
  show(run);
  for (const [id, name] of [
    ['gdp', 'GDP'],
    ['taxRevenue', 'Tax income'],
    ['welfareCost', 'Welfare costs'],
  ] as const) {
    const { values, baseline } = run.metrics[id];
    const now = values[MONTH]!;
    const words = (value: number) => metricWords(id, value);
    expect(row(name).textContent).toContain(words(now));
    expect(row(name).textContent).toContain(metricChange(id, now, baseline, words));
    expect(row(name).querySelectorAll('button')).toHaveLength(2);
  }
  // Debt is a share of GDP here as everywhere.
  const debt = run.metrics.publicDebt.values[MONTH]!;
  expect(row('State debt').textContent).toContain(`${Math.round(debt * 100)}% of GDP`);
});

test('the number opens why it moved', () => {
  show(run);
  fireEvent.click(number('GDP'));
  expect(open.mock.lastCall?.[0]).toMatchObject({
    tab: 'why',
    question: { month: MONTH, figure: { of: 'metric', id: 'gdp' } },
  });
});

test('read aloud, a number says which line it is, what it is now and what a press does', () => {
  show(run);
  const { values, baseline } = run.metrics.gdp;
  const words = (value: number) => metricWords('gdp', value);
  const now = values[MONTH]!;
  const said = `${words(now)} ${metricChange('gdp', now, baseline, words)}`;
  expect(
    screen.getByRole('button', {
      name: name => name.startsWith('GDP, why it moved: ') && name.endsWith(said),
    }),
  ).toBeTruthy();
  // Said once, and still there under the pointer.
  expect(number('GDP').title).toBe('');
  expect(number('GDP').querySelector('[title="Why it moved"]')).toBeTruthy();
});

test('in dollars the debt is in dollars too, and its panel is about what the state owes', async () => {
  const beside = await exampleHost().run(
    scenarioFor('USA', { draft: STORIES[1]!.draft, outputKept: 0.8, benefits: 1 }),
  );
  show(run, undefined, { name: 'Another future', run: beside });
  fireEvent.click(screen.getByRole('button', { name: 'All in dollars' }));
  const { values, baseline } = run.metrics.debtOwed;
  const words = (value: number) => metricWords('debtOwed', value);
  expect(row('State debt').textContent).toContain(words(values[MONTH]!));
  expect(row('State debt').textContent).toContain(
    metricChange('debtOwed', values[MONTH]!, baseline, words),
  );
  expect(row('State debt').textContent).not.toContain('of GDP');
  fireEvent.click(number('State debt'));
  expect(open.mock.lastCall?.[0]).toMatchObject({
    question: { month: MONTH, figure: { of: 'metric', id: 'debtOwed' } },
  });
  fireEvent.click(screen.getByRole('button', { name: 'Each against its start, in percent' }));
});

test('dollars are one click away, and the choice stays for the next run', () => {
  show(run);
  expect(screen.getByRole('heading').textContent).toContain('each against its start');
  fireEvent.click(screen.getByRole('button', { name: 'All in dollars' }));
  expect(screen.getByRole('heading').textContent).toContain('in dollars');
  cleanup();
  show(run);
  expect(screen.getByRole('heading').textContent).toContain('in dollars');
  fireEvent.click(screen.getByRole('button', { name: 'Each against its start, in percent' }));
});

test('pointing at a name says how far off its line may be', () => {
  const { values } = run.metrics.gdp;
  const part = (factor: number) => Float32Array.from(values, value => value * factor);
  show(run, {
    metrics: { gdp: { low: part(0.9), high: part(1.02) } },
  } as unknown as Ranges);
  expect(screen.getByRole('heading').textContent).not.toContain('GDP');
  fireEvent.pointerEnter(row('GDP'));
  expect(screen.getByRole('heading').textContent).toMatch(/GDP .*\(.* to .*\)/);
});

test('beyond all experience welfare costs are said roughly', () => {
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
  show({ ...run, beyondAll: [tooFew] });
  const { values, baseline } = run.metrics.welfareCost;
  expect(row('Welfare costs').textContent).toContain(roughMoney(values[MONTH]!));
  expect(row('Welfare costs').textContent).toContain(roughChange(values[MONTH]!, baseline));
});

test('a run beside it says how far it went there, in a second line of each pair', async () => {
  const beside = await exampleHost().run(
    scenarioFor('USA', { draft: STORIES[1]!.draft, outputKept: 0.8, benefits: 1 }),
  );
  show(run, undefined, { name: 'Another future', run: beside });
  const { values, baseline } = beside.metrics.gdp;
  expect(row('GDP').textContent).toContain(
    `in the other: ${metricChange('gdp', values[MONTH]!, baseline, undefined, false)}`,
  );
  const debt = beside.metrics.publicDebt.values[MONTH]!;
  expect(row('State debt').textContent).toContain(
    `in the other: ${Math.round(debt * 100)}% of GDP`,
  );
  expect(screen.getByRole('button', { name: 'All in dollars' })).toBeTruthy();
});

test('beside another country only changes are compared, so there are no dollars to choose', () => {
  show(run, undefined, { name: 'Germany', iso3: 'DEU', run });
  expect(row('GDP').textContent).toContain('in Germany: ');
  expect(screen.queryByRole('button', { name: 'All in dollars' })).toBeNull();
});

test('on a phone each row says one thing: the change, or with $ the amount, of the debt how large it is', () => {
  show(run, undefined, null, 'phone');
  const { values, baseline } = run.metrics.gdp;
  const words = (value: number) => metricWords('gdp', value);
  const [amount, change] = [
    words(values[MONTH]!),
    metricChange('gdp', values[MONTH]!, baseline, words),
  ];
  expect(row('GDP').textContent).toContain(change);
  expect(row('GDP').textContent).not.toContain(amount);
  expect(row('State debt').textContent).toMatch(/\d+% of GDP/);
  expect(row('State debt').textContent).not.toContain('was');
  fireEvent.click(screen.getByRole('button', { name: 'All in dollars' }));
  expect(row('GDP').textContent).toContain(amount);
  expect(row('GDP').textContent).not.toContain(change);
  expect(row('State debt').textContent).toContain(
    metricWords('debtOwed', run.metrics.debtOwed.values[MONTH]!),
  );
  fireEvent.click(screen.getByRole('button', { name: 'Each against its start, in percent' }));
});
