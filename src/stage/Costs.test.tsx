import { readFile } from 'node:fs/promises';
import { cleanup, fireEvent, render, screen } from '@testing-library/react';
import { afterEach, beforeAll, beforeEach, expect, test, vi } from 'vitest';
import { SimulatorContext } from '../app/simulator';
import {
  pricesSinceStart,
  usualInflation,
  type Country,
  type Run,
  type Simulator,
} from '../contract';
import { STORIES } from '../curves/stories';
import { scenarioFor } from '../curves/useScenario';
import { createHost } from '../engine/host';
import { SheetContext } from '../provenance/openSheet';
import { StageClock } from './clock';
import { Costs } from './Costs';
import {
  costAt,
  costFigure,
  costLine,
  costsIn,
  costWords,
  reachCosts,
  sinceWords,
  useAgainst,
  usualAt,
} from './costLines';

/** `npm test` writes the data first. The example country has no table of who buys from whom. */
const host = createHost(
  async path => JSON.parse(await readFile(`public/data/${path}`, 'utf8')) as unknown,
);
const sceneOf = (iso3: string) =>
  scenarioFor(iso3, { draft: STORIES[0]!.draft, outputKept: 0.8, benefits: 1 });
const MONTH = 200;
let run: Run;
let country: Country;

beforeAll(async () => {
  run = await host.run(sceneOf('USA'));
  country = await host.country('USA');
  vi.stubGlobal('matchMedia', () => ({ matches: true }));
  vi.stubGlobal(
    'ResizeObserver',
    class {
      observe = () => undefined;
      disconnect = () => undefined;
    },
  );
});
beforeEach(() => useAgainst.setState({ against: 'without' }));
afterEach(cleanup);

const open = vi.fn();
async function show(one: Run, place: Country = country) {
  const clock = new StageClock(one.months, { calm: true });
  clock.seek(MONTH);
  const simulator = { country: () => Promise.resolve(place) } as unknown as Simulator;
  const shown = render(
    <SimulatorContext value={simulator}>
      <SheetContext value={open}>
        <Costs run={one} clock={clock} />
      </SheetContext>
    </SimulatorContext>,
  );
  if (costsIn(one).length > 0) {
    await screen.findAllByText(/lower|higher|no change/);
  }
  return shown;
}
const row = (name: string) => screen.getByText(name).closest('li')!;
const said = (change: number) =>
  `${(Math.abs(change) * 100).toFixed(1)}% ${change < 0 ? 'lower' : 'higher'}`;

test('says how much cheaper or dearer each is than in the same month without the shock', async () => {
  await show(run);
  const { values } = run.money!.kinds!.goods;
  expect(row('Goods').textContent).toContain(said(values[MONTH]! - 1));
  expect(row('Goods').querySelectorAll('button')).toHaveLength(2);
  // That is the line at nought, so it needs no name.
  expect(screen.queryByText('No shock')).toBeNull();
});

test('against the first year prices rise as usual too, and it says how far they would have come', async () => {
  await show(run);
  const noShock = await screen.findByRole('button', { name: /^No shock,/i });
  expect(noShock.textContent).toBe('no shock');
  expect(noShock.getAttribute('aria-pressed')).toBe('true');
  fireEvent.click(await screen.findByText(String(run.scenario.from)));
  expect(noShock.getAttribute('aria-pressed')).toBe('false');
  const { now, without } = pricesSinceStart(run, country, MONTH, 'services')!;
  expect(row('Services').textContent).toContain(sinceWords(now - 1));
  expect(row('No shock').textContent).toContain(`${Math.round((without - 1) * 100)}% higher`);
  expect(row('No shock').querySelectorAll('button')).toHaveLength(1);
});

test('the (i) of each says the same number, against both', async () => {
  for (const id of costsIn(run)) {
    const { value, what } = await host.explain({
      kind: 'simulated',
      scenario: run.scenario,
      month: MONTH,
      figure: costFigure(id),
    });
    expect(value! - 1, id).toBeCloseTo(costAt(run, id, MONTH), 6);
    const since = costAt(run, id, MONTH, country);
    const [amount] = sinceWords(since).split(' ');
    expect(what, id).toContain(`${amount} ${since < 0 ? 'less' : 'more'} than at the start`);
  }
});

test('homes stand among them as soon as the run knows what they cost', async () => {
  const kinds = run.money!.kinds!;
  expect(costsIn({ money: { ...run.money!, kinds: { ...kinds, homes: kinds.goods } } })).toEqual([
    'necessities',
    'homes',
    'goods',
    'services',
  ]);
  const others = { ...kinds };
  delete others.homes;
  await show({ ...run, money: { ...run.money!, kinds: others } });
  expect(screen.queryByText('Homes')).toBeNull();
  expect(screen.getByText(/All prices also include homes/)).toBeTruthy();
  cleanup();
  await show({ ...run, money: { ...run.money!, kinds: { ...kinds, homes: kinds.goods } } });
  expect(row('Homes')).toBeTruthy();
  expect(screen.queryByText(/All prices also include homes/)).toBeNull();
});

test('lines that lie close look close: nought is always in the graph', () => {
  const lines = costsIn(run).map(id => costLine(run, entry => costAt(run, id, entry)));
  const usual = costLine(run, entry => usualAt(run, country, entry));
  const [low, high] = reachCosts([...lines, usual]);
  expect(low).toBeLessThanOrEqual(0);
  expect(high).toBeCloseTo((1 + usualInflation(country)!) ** (run.months / 12) - 1);
});

test('where prices double it counts in times', () => {
  expect(costWords(0.999, false)).toBe('99.9% higher');
  expect(costWords(2.2, false)).toBe('3.2 times');
  expect(costWords(-0.18, false)).toBe('18.0% lower');
  expect(sinceWords(2.2)).toBe('3.2 times');
  expect(sinceWords(0.334)).toBe('33% higher');
});

test('opens why the price moved', async () => {
  await show(run);
  fireEvent.click(screen.getByRole('button', { name: /^Goods, why it moved: / }));
  expect(open.mock.lastCall?.[0]).toMatchObject({
    tab: 'why',
    question: { figure: { of: 'money', id: 'goods' }, month: MONTH },
  });
});

test('without the usual rise there is nothing to switch, and without prices by kind no graph', async () => {
  const facts = Object.fromEntries(
    Object.entries(country.facts).filter(([key]) => !key.startsWith('inflation_')),
  );
  const { unmount } = await show(run, { ...country, facts });
  expect(screen.queryByText(String(run.scenario.from))).toBeNull();
  unmount();
  const bare = { ...run.money! };
  delete bare.kinds;
  expect((await show({ ...run, money: bare })).container.textContent).toBe('');
});
