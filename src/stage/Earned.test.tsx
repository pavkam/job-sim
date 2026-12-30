import { readFile } from 'node:fs/promises';
import { cleanup, fireEvent, render, screen } from '@testing-library/react';
import { afterEach, beforeAll, beforeEach, expect, test, vi } from 'vitest';
import { formatPercent } from '../app/format';
import { SimulatorContext } from '../app/simulator';
import type { Run, Simulator } from '../contract';
import { STORIES } from '../curves/stories';
import { scenarioFor } from '../curves/useScenario';
import { createHost } from '../engine/host';
import { SheetContext } from '../provenance/openSheet';
import { StageClock } from './clock';
import { Earned } from './Earned';
import { EARNED, earnedIn, reachEarned, useEarnedIn } from './earnLines';
import { metricChange, metricWords } from './words';

/** `npm test` writes the data first. The example country has no facts about the spread of pay. */
const host = createHost(
  async path => JSON.parse(await readFile(`public/data/${path}`, 'utf8')) as unknown,
);
const runOf = (iso3: string) =>
  host.run(scenarioFor(iso3, { draft: STORIES[0]!.draft, outputKept: 0.8, benefits: 1 }));
let run: Run;

beforeAll(async () => {
  run = await runOf('USA');
  vi.stubGlobal('matchMedia', () => ({ matches: true }));
  vi.stubGlobal(
    'ResizeObserver',
    class {
      observe = () => undefined;
      disconnect = () => undefined;
    },
  );
});
beforeEach(() => useEarnedIn.setState({ inWhat: 'money' }));
afterEach(cleanup);

const MONTH = 200;
const open = vi.fn();
function show(one: Run, size: 'wide' | 'compact' = 'wide') {
  const clock = new StageClock(one.months, { calm: true });
  clock.seek(MONTH);
  return render(
    <SimulatorContext value={host as unknown as Simulator}>
      <SheetContext value={open}>
        <Earned run={one} clock={clock} size={size} />
      </SheetContext>
    </SimulatorContext>,
  );
}
const row = (name: string) => screen.getByText(name).closest('li')!;
const dollars = (value: number) => metricWords('averagePay', value).replace(' a year', '');

test('all lines stand on one scale: the middle person below the average, both below the best paid tenth', async () => {
  for (const iso3 of ['USA', 'DEU', 'ROU', 'IND', 'BRA', 'NGA']) {
    const all = earnedIn(await runOf(iso3))!;
    for (const month of [0, MONTH]) {
      const [tenth, average, middle] = EARNED.map(id => all[id].values[month]!);
      expect(middle, iso3).toBeLessThan(average!);
      expect(average, iso3).toBeLessThan(tenth!);
    }
  }
  // In dollars from nothing, so that twice as high is twice the pay.
  const all = earnedIn(run)!;
  const lines = EARNED.map(id => all[id].values);
  expect(reachEarned(lines, 'money')[0]).toBe(0);
});

test('each row says how much it is and how far that is from the start, and has its (i)', () => {
  show(run);
  const all = earnedIn(run)!;
  for (const [id, name] of [
    ['topTenthPay', 'Best paid tenth'],
    ['averagePay', 'Average'],
    ['medianPay', 'Middle person'],
  ] as const) {
    const { values, baseline } = all[id];
    expect(row(name).textContent).toContain(dollars(values[MONTH]!));
    expect(row(name).textContent).toContain(
      metricChange('averagePay', values[MONTH]!, baseline, undefined),
    );
    expect(row(name).querySelectorAll('button')).toHaveLength(2);
  }
});

test('with little room each row says what the switch asks for, and keeps its (i)', () => {
  show(run, 'compact');
  const { values, baseline } = earnedIn(run)!.medianPay;
  const amount = dollars(values[MONTH]!);
  const change = metricChange('averagePay', values[MONTH]!, baseline, undefined);
  expect(row('Middle person').textContent).toContain(amount);
  expect(row('Middle person').textContent).not.toContain(change);
  fireEvent.click(screen.getByText('%'));
  expect(row('Middle person').textContent).toContain(change);
  expect(row('Middle person').textContent).not.toContain(amount);
  expect(row('Middle person').querySelectorAll('button')).toHaveLength(2);
  // The line itself has no change to tell.
  const poor = run.earn!.belowPovertyLine!.values[MONTH]!;
  expect(row('Poverty line').textContent).toContain(`${formatPercent(poor)} below it`);
});

test('the poverty line says how many live below it, where the run knows', () => {
  const below = { values: new Float64Array(run.months + 1).fill(0.213), baseline: 0.2, causes: [] };
  const known = { ...run, earn: { ...run.earn!, belowPovertyLine: below } };
  const { unmount } = show(known);
  expect(row('Poverty line').textContent).toContain(`${formatPercent(0.213)} live below it`);
  expect(row('Poverty line').textContent).not.toMatch(/lower|higher/);
  unmount();
  const { medianPay, topTenthPay, povertyLine } = run.earn!;
  show({ ...run, earn: { medianPay, topTenthPay, povertyLine } });
  expect(row('Poverty line').textContent).not.toContain('below');
});

test('only average pay has causes, so only its number opens why it moved', () => {
  show(run);
  fireEvent.click(screen.getByRole('button', { name: /^Average, why it moved: / }));
  expect(open.mock.lastCall?.[0]).toMatchObject({
    tab: 'why',
    question: { figure: { of: 'metric', id: 'averagePay' }, month: MONTH },
  });
  fireEvent.click(screen.getByRole('button', { name: /^Middle person, what this number is: / }));
  expect(open.mock.lastCall?.[0]).toMatchObject({
    tab: 'origin',
    question: { figure: { of: 'earn', id: 'medianPay' }, month: MONTH },
  });
});

test('where a run doesn’t know what people earn there is no graph', () => {
  const without = { ...run };
  delete without.earn;
  expect(show(without).container.textContent).toBe('');
});
