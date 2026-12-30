import { cleanup, fireEvent, render, screen, waitFor, within } from '@testing-library/react';
import { MemoryRouter } from 'react-router';
import { afterEach, beforeAll, expect, test, vi } from 'vitest';
import { SimulatorContext } from '../app/simulator';
import type { Country, Fact, Simulator } from '../contract';
import { SheetHost } from '../provenance/SheetHost';
import type { StageClock } from '../stage/clock';
import type { DifferencesFile } from './choose';
import { DifferentButton } from './DifferentButton';
import { DifferentPanel } from './DifferentPanel';

const fact = (value: number): Fact => ({ value, year: 2025, quality: 'measured' });
const place = (iso3: string, name: string, facts: Country['facts']): Country => ({
  iso3,
  name,
  region: '',
  incomeLevel: 'High income',
  detail: 'rich',
  facts: { informal_share: fact(0.03), 'monetary_regime:target|none|none': fact(1), ...facts },
});
const COUNTRIES = [
  place('NOR', 'Norway', {
    government_balance: fact(0.11),
    net_fuel_exports_gdp: fact(0.19),
    profit_received_abroad: fact(0.068),
  }),
  place('ROU', 'Romania', {
    government_balance: fact(-0.076),
    net_fuel_exports_gdp: fact(-0.013),
  }),
];
const one = { rank: 2, of: 175, middle: -0.028, alike: 1 };
const FILE: DifferencesFile = {
  NOR: [
    { ...one, id: 'government_balance', isMore: true },
    { ...one, id: 'net_fuel_exports_gdp', isMore: true },
    { ...one, id: 'profit_received_abroad', isMore: true },
    { ...one, id: 'informal_share', isMore: false },
  ],
  ROU: [
    { ...one, id: 'government_balance', isMore: false },
    { ...one, id: 'rate_own', isMore: true },
    { ...one, id: 'informal_share', isMore: false },
  ],
};

beforeAll(() => {
  // jsdom knows the dialog element but can't open it.
  Object.assign(HTMLDialogElement.prototype, {
    showModal(this: HTMLDialogElement) {
      this.open = true;
    },
    close(this: HTMLDialogElement) {
      this.open = false;
    },
  });
  vi.stubGlobal('matchMedia', () => ({ matches: true }));
  vi.stubGlobal('fetch', () => Promise.resolve(new Response(JSON.stringify(FILE))));
});
afterEach(cleanup);

const pause = vi.fn();
function show(other?: string) {
  const simulator = {
    country: (iso3: string) => Promise.resolve(COUNTRIES.find(country => country.iso3 === iso3)!),
  } as unknown as Simulator;
  render(
    <SimulatorContext value={simulator}>
      <MemoryRouter>
        <SheetHost>
          <DifferentButton isPair={other !== undefined} />
          <DifferentPanel iso3="NOR" other={other} clock={{ pause } as unknown as StageClock} />
        </SheetHost>
      </MemoryRouter>
    </SimulatorContext>,
  );
  fireEvent.click(screen.getByRole('button', { name: /^What makes/ }));
}

test('one country: its list in a sheet, while the run waits', async () => {
  show();
  expect(pause).toHaveBeenCalled();
  const list = await screen.findByRole('region', { name: 'What makes Norway different' });
  expect(
    within(list)
      .getAllByRole('listitem')
      .map(line => line.textContent),
  ).toEqual([
    'Its state takes in more than it spends, by 11% of GDP.',
    'It sells more oil, gas and coal abroad than it buys, by 19% of GDP.○',
    'Its owners get profits from companies abroad worth 6.8% of GDP.',
    'Only 3% of those at work have informal work. So few who lose a job can turn to it.',
  ]);
  fireEvent.click(screen.getByRole('button', { name: 'Close' }));
  await waitFor(() => expect(screen.queryByRole('dialog')).toBeNull());
});

test('two countries: each line says what it is in the other, and what is alike in both is left out', async () => {
  show('ROU');
  const said = async (name: string) =>
    within(await screen.findByRole('region', { name: `What makes ${name} different` }))
      .getAllByRole('listitem')
      .map(line => line.textContent);
  expect(await said('Norway')).toEqual([
    'Its state takes in more than it spends, by 11% of GDP.Romania: spends 7.6% of GDP more than it takes in',
    'It sells more oil, gas and coal abroad than it buys, by 19% of GDP.○Romania: buys 1.3% of GDP more than it sells',
    'Its owners get profits from companies abroad worth 6.8% of GDP.Romania: nobody publishes it',
  ]);
  expect(await said('Romania')).toEqual([
    'Its state spends more than it takes in, by 7.6% of GDP.Norway: takes in 11% of GDP more than it spends',
    'It is in the European Union but sets its own interest rate.Norway: not in the European Union, sets its own',
  ]);
});
