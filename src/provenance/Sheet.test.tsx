import { cleanup, fireEvent, render, screen, within } from '@testing-library/react';
import { Link, MemoryRouter, useLocation } from 'react-router';
import { afterEach, beforeAll, expect, test, vi } from 'vitest';
import {
  emptyScenario,
  type Explanation,
  type MetricId,
  type Question,
  type Simulator,
} from '../contract';
import { SimulatorContext } from '../app/simulator';
import { InfoButton } from './InfoButton';
import { useSheet } from './openSheet';
import { SheetHost } from './SheetHost';

beforeAll(() => {
  // jsdom knows the dialog element but can't open it.
  Object.assign(HTMLDialogElement.prototype, {
    showModal(this: HTMLDialogElement) {
      this.open = true;
    },
    close(this: HTMLDialogElement) {
      this.open = false;
    },
    show(this: HTMLDialogElement) {
      this.open = true;
    },
  });
  vi.stubGlobal('matchMedia', () => ({ matches: true }));
});

afterEach(cleanup);

const never = () => Promise.reject(new Error('not used here'));

const nothing: Explanation = {
  title: '',
  what: '',
  quality: 'measured',
  steps: [],
  facts: [],
  effects: [],
  causes: [],
  limits: '',
};

function Address() {
  return <output>{useLocation().pathname}</output>;
}

function show(explain: (question: Question) => Explanation, content: React.ReactNode) {
  const simulator: Simulator = {
    taxonomy: never,
    countries: never,
    // Never settles: what needs a country does without it until then.
    country: () => new Promise(() => undefined),
    run: never,
    world: never,
    runInWorld: never,
    explain: question => Promise.resolve(explain(question)),
    effects: never,
    range: never,
    rangeOfDifference: never,
    comparison: never,
    priceCrises: never,
    contrast: never,
    cancel: () => undefined,
    dispose: () => undefined,
  };
  render(
    <SimulatorContext value={simulator}>
      <MemoryRouter>
        <SheetHost>{content}</SheetHost>
        <Address />
      </MemoryRouter>
    </SimulatorContext>,
  );
}

test('one click shows the record with its source, quality and check, and Close puts it away', async () => {
  const source = {
    id: 'ilo',
    title: 'ILOSTAT',
    publisher: 'ILO',
    url: 'https://ilostat.ilo.org/',
    accessed: '2026-12-28',
    licence: 'CC BY 4.0',
  };
  show(
    () => ({
      ...nothing,
      title: 'Out of work',
      value: 0.043,
      unit: 'share',
      facts: [
        {
          iso3: 'USA',
          key: 'unemployment_rate',
          indicator: 'unemployment_rate',
          category: '',
          label: 'Unemployed as a share of the workforce',
          unit: 'share',
          value: 0.043,
          year: 2025,
          quality: 'modelled',
          source,
          locator: 'SDG_0852',
          checks: [
            {
              check: 'second_source',
              result: 'agrees',
              differencePct: 0.4,
              checkedBy: 'review',
              checkedOn: '2026-12-28',
              note: 'Difference in percentage points.',
            },
          ],
          note: '',
        },
      ],
    }),
    <InfoButton
      name="Out of work"
      question={{ kind: 'facts', iso3: 'USA', keys: ['unemployment_rate'] }}
    />,
  );
  fireEvent.click(screen.getByRole('button', { name: 'Where this comes from: Out of work' }));
  const sheet = within(await screen.findByRole('dialog', { name: 'About Out of work' }));
  const [link] = await sheet.findAllByRole('link', { name: 'ILOSTAT' });
  expect(link?.getAttribute('target')).toBe('_blank');
  expect(sheet.getByText(/Modelled by the publisher/)).toBeDefined();
  expect(
    sheet.getAllByText(/Second source agrees within 0.4 percentage points/).length,
  ).toBeGreaterThan(0);
  expect(sheet.queryByRole('tab')).toBeNull();

  fireEvent.click(sheet.getByRole('button', { name: 'Close' }));
  await vi.waitFor(() => expect(screen.queryByRole('dialog')).toBeNull());
});

function Open({ question }: { readonly question: Question }) {
  const open = useSheet();
  return (
    <button type="button" onClick={() => open({ question, name: 'Economy', tab: 'why' })}>
      open
    </button>
  );
}

test('the whole chain stands there at once, and another cause takes another way', async () => {
  const cause = (id: string, name: string, share: number, from?: MetricId) => ({
    cause: {
      id,
      up: name,
      down: name,
      effects: [],
      values: new Float64Array(),
      ...(from && { from }),
    },
    name,
    amount: -10 * share,
    share,
  });
  const answers: Partial<Record<MetricId, Partial<Explanation>>> = {
    gdp: {
      title: 'The economy',
      causes: [
        cause('spend', 'Households spend less', 0.7, 'consumption'),
        cause('invest', 'Companies invest less', 0.3, 'investment'),
      ],
    },
    consumption: { title: 'Spending', causes: [] },
    investment: { title: 'Investment', causes: [] },
  };
  const question: Question = {
    kind: 'simulated',
    scenario: emptyScenario('USA', 2027, 2035),
    month: 12,
    figure: { of: 'metric', id: 'gdp' },
  };
  show(
    asked => ({
      ...nothing,
      quality: 'simulated',
      value: 90,
      unit: 'usd',
      ...(asked.kind === 'simulated' && asked.figure.of === 'metric' && answers[asked.figure.id]),
    }),
    <Open question={question} />,
  );
  fireEvent.click(screen.getByRole('button', { name: 'open' }));
  await screen.findByRole('heading', { name: 'The economy: 10% lower' });
  await screen.findByRole('heading', { name: 'Households spend less' });
  const other = screen.getByRole('button', { name: 'Companies invest less 30%' });
  fireEvent.click(other);
  await screen.findByRole('heading', { name: 'Companies invest less' });
  expect(screen.queryByRole('heading', { name: 'Households spend less' })).toBeNull();

  fireEvent.keyDown(screen.getByRole('button', { name: 'Households spend less 70%' }), {
    key: 'ArrowLeft',
  });
  await screen.findByRole('heading', { name: 'Households spend less' });
});

test('a chain ends at the drawn curve, with a way to change it', async () => {
  const empty = emptyScenario('USA', 2027, 2029);
  const care = { ...empty.groups.care, lost: [0.1, 0.06, 0] };
  const question: Question = {
    kind: 'simulated',
    scenario: { ...empty, groups: { ...empty.groups, care } },
    month: 12,
    figure: { of: 'metric', id: 'jobsLostShock' },
  };
  const cause = {
    id: 'drawn',
    up: 'The job losses in your scenario',
    down: 'The job losses in your scenario',
    effects: [],
    values: new Float64Array(),
  };
  show(
    () => ({
      ...nothing,
      title: 'Jobs lost',
      quality: 'simulated',
      causes: [{ cause, name: cause.up, amount: 5, share: 1 }],
    }),
    <Open question={question} />,
  );
  fireEvent.click(screen.getByRole('button', { name: 'open' }));
  await screen.findByText('Most of them: Care, health and teaching, 16% of its jobs lost by 2028');
  fireEvent.click(await screen.findByRole('button', { name: 'Change this curve' }));
  await screen.findByText('/country/USA/shape');
  await vi.waitFor(() => expect(screen.queryByRole('dialog')).toBeNull());
});

test('a number without causes of its own leads to the one it moves with', async () => {
  const question: Question = {
    kind: 'simulated',
    scenario: emptyScenario('USA', 2027, 2035),
    month: 12,
    figure: { of: 'people', id: 'office' },
  };
  show(
    () => ({
      ...nothing,
      title: 'Office and clerical',
      quality: 'simulated',
      value: 80,
      unit: 'people',
      steps: [{ text: 'Before the shock', value: 100, unit: 'people' }],
    }),
    <Open question={question} />,
  );
  fireEvent.click(screen.getByRole('button', { name: 'open' }));
  await screen.findByRole('heading', { name: 'Office and clerical: 20% lower' });
  await screen.findByText('moves with');
});

function GdpAndAway() {
  const open = useSheet();
  return (
    <>
      <button
        type="button"
        onClick={() =>
          open({
            name: 'GDP',
            question: { kind: 'facts', iso3: 'PRT', keys: [] },
            tab: 'origin',
            known: nothing,
          })
        }
      >
        Open
      </button>
      <Link to="/country/DEU">Germany</Link>
    </>
  );
}

test('the sheet goes when the screen under it changes', async () => {
  show(() => nothing, <GdpAndAway />);
  fireEvent.click(screen.getByRole('button', { name: 'Open' }));
  expect(await screen.findByRole('dialog')).toBeDefined();
  fireEvent.click(screen.getByText('Germany'));
  expect(screen.queryByRole('dialog')).toBeNull();
});
