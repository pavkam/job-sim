import { act, cleanup, fireEvent, render, screen, waitFor, within } from '@testing-library/react';
import { Link, MemoryRouter, Route, Routes } from 'react-router';
import { afterEach, beforeEach, expect, test } from 'vitest';
import { SimulatorContext } from '../app/simulator';
import type { Simulator } from '../contract';
import { StoryMenu } from '../curves/StoryMenu';
import { STORIES } from '../curves/stories';
import { totalOf } from '../curves/shape';
import { useScenario } from '../curves/useScenario';
import { exampleCountry } from '../engine/example';
import { TAXONOMY } from '../engine/taxonomy';
import { toSearch } from '../share/address';
import { SharedLink } from '../share/SharedLink';
import { READY } from './ready';
import { useBuilder, whereOf } from './useBuilder';
import { workOf } from './workOf';

const [settings, builder] = [useScenario.getState(), useBuilder.getState()];
beforeEach(() => {
  useScenario.setState(settings, true);
  useBuilder.setState(builder, true);
});
afterEach(cleanup);

/** AI can do more of the work in Germany here. */
const scoresIn = (iso3: string) =>
  Object.fromEntries(
    TAXONOMY.occupations.map(({ id }) => [`automation_exposure:${id}`, iso3 === 'DEU' ? 0.3 : 0.1]),
  );

const simulator = {
  taxonomy: () => Promise.resolve(TAXONOMY),
  countries: () => Promise.resolve([exampleCountry('USA')]),
  country: (iso3: string) => Promise.resolve(exampleCountry(iso3, scoresIn(iso3))),
} as unknown as Simulator;

function Menu() {
  return <StoryMenu curves={useScenario(state => state.curves)} iso3="USA" workers={undefined} />;
}

const open = (address: string) =>
  render(
    <SimulatorContext value={simulator}>
      <MemoryRouter initialEntries={[address]}>
        <Routes>
          <Route element={<SharedLink />}>
            <Route
              path="/country/:iso3/shape"
              element={
                <>
                  <Menu />
                  <Link to="/country/DEU/shape">Germany</Link>
                  <Link to="/country/DEU/shape?month=7">Germany in the world</Link>
                </>
              }
            />
          </Route>
        </Routes>
      </MemoryRouter>
    </SimulatorContext>,
  );

test('without a link the curves are those of the first ready-made answers, and the menu offers the three', async () => {
  open('/country/USA/shape');
  fireEvent.click(await screen.findByRole('button', { name: 'AI stops improving in 2027' }));
  const menu = within(screen.getByRole('region', { name: 'Scenarios to start from' }));
  const offered = menu.getAllByRole('button').map(({ textContent }) => textContent);
  expect(offered).toHaveLength(READY.length);
  fireEvent.click(menu.getByRole('button', { name: /Robots join in/ }));
  expect(screen.getByRole('heading', { name: 'Robots join in' })).toBeDefined();
  expect(useBuilder.getState().answers).toBe(READY[2]!.answers);
});

test('an old link still opens its story, and a new one brings its answers along', async () => {
  const [desk] = STORIES;
  open(`/country/USA/shape${toSearch({ draft: desk!.draft, outputKept: 0.8, benefits: 1 })}`);
  expect(await screen.findByRole('heading', { name: desk!.name })).toBeDefined();
  cleanup();

  const answers = { ...READY[1]!.answers, useYears: 9 };
  const setup = { draft: { ...desk!.draft, to: desk!.draft.to }, outputKept: 1, benefits: 1 };
  open(
    `/country/USA/shape${toSearch(setup, 0, undefined, undefined, undefined, undefined, answers)}`,
  );
  await screen.findByRole('button', { name: desk!.name });
  expect(useBuilder.getState().answers).toEqual(answers);
});

const present = () => useScenario.getState().curves.draft;
const office = () => totalOf(present().groups.office.lost.values);

test('in another country the same answers draw its own curves, and the future beside it comes along', async () => {
  open('/country/USA/shape');
  await screen.findByRole('button', { name: READY[0]!.name });
  const before = office();
  useScenario.getState().watch();
  fireEvent.click(screen.getByRole('link', { name: 'Germany' }));
  await waitFor(() => expect(whereOf(present())).toBe('DEU'));
  expect(office()).toBeGreaterThan(2 * before);
  useScenario.getState().watch();
  // The same scenario before and after is one future, not two to compare.
  expect(useScenario.getState().compared.watched).toHaveLength(1);
  expect(useScenario.getState().compared.other).toBeNull();
});

test('curves drawn by hand, and those of a world run, stay as they are in another country', async () => {
  open('/country/USA/shape');
  await screen.findByRole('button', { name: READY[0]!.name });
  const drawn = present();
  fireEvent.click(screen.getByRole('link', { name: 'Germany in the world' }));
  await screen.findByRole('button', { name: READY[0]!.name });
  expect(present()).toBe(drawn);

  const own = { ...drawn };
  act(() => useScenario.getState().dispatch({ type: 'change', change: () => own }));
  fireEvent.click(screen.getByRole('link', { name: 'Germany' }));
  await screen.findByRole('link', { name: 'Germany' });
  expect(present()).toBe(own);
});

test('the judgement on how a score becomes a share of the work counts for every occupation', () => {
  const country = exampleCountry('USA', scoresIn('USA'));
  const [whole, half] = [workOf(country, TAXONOMY, 1), workOf(country, TAXONOMY, 0.5)];
  expect(half.map(({ exposure }) => exposure)).toEqual(whole.map(({ exposure }) => exposure / 2));
  expect(whole.every(({ exposure }) => exposure > 0)).toBe(true);
});
