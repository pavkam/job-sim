/** Child care by who is at work, in whole runs. Equations: docs/model/equations.md, "Need of child care", ND10 to ND18. */
import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { describe, expect, it } from 'vitest';
import { emptyScenario, factOf, type Scenario } from '../../contract';
import { beginCareBought, beginCareInRun, STAYS_HOME, type StaysHome } from '../model/careBought';
import { childCareOf } from '../model/childCareOf';
import { readEffects } from '../model/effects';
import { sumOf } from '../model/numbers';
import { beginOpenDoors } from '../model/openDoors';
import { employedOf, splitOwnWork } from '../model/ownWork';
import { prepare, type Start } from '../model/start';
import { TAXONOMY } from '../taxonomy';
import { byGroup, NEW_RULES, openProofs } from './cases';

const ROOT = join(import.meta.dirname, '../../..');
const { library, runOf } = openProofs(path =>
  Promise.resolve(JSON.parse(readFileSync(join(ROOT, 'public/data', path), 'utf8')) as unknown),
);
/** The only country so far with every fact. */
const HERE = 'USA';
const ENDS = Object.keys(STAYS_HOME) as StaysHome[];
const SECTOR = TAXONOMY.sectors.findIndex(({ id }) => id === 'social_care');
const machines = (where: string, part: number): Scenario => {
  const quiet = emptyScenario(where, 2027, 2036);
  return {
    ...quiet,
    outputKept: 1,
    groups: byGroup(id => ({
      ...quiet.groups[id],
      lost: quiet.groups[id].lost.map((_, year) => (year < 2 ? part : 0)),
    })),
  };
};
async function here(staysHome: StaysHome) {
  const country = await library.country(HERE);
  const start = prepare(country, readEffects(await library.effects(), country), TAXONOMY);
  const care = childCareOf(country)!;
  const setup = { care, staysHome, sector: SECTOR, start };
  /** A dollar of child care needs so many dollars of sales in all of social care, since places there buy from each other. */
  const first = TAXONOMY.sectors.map((_, s) => (s === SECTOR ? 1 / start.sectors.sales[s]! : 0));
  const spent = care.sales / start.sectors.behind(first)[SECTOR]!;
  return { bought: beginCareBought(setup), start, care, spent };
}
/** The same start in a country where the state buys this part of social care, and households the rest. */
const withState = (start: Start, part: number): Start => {
  const of = (value: number) =>
    start.sectors.sold.state.map((one, s) => (s === SECTOR ? value : one));
  const whole = start.sectors.sold.state[SECTOR]! + start.sectors.sold.households[SECTOR]!;
  const sold = {
    ...start.sectors.sold,
    state: of(whole * part),
    households: of(whole * (1 - part)),
  };
  return { ...start, sectors: { ...start.sectors, sold } };
};
/** What social care sells less when a buyer buys this part less, suppliers included. */
const lessBy = (start: Start, buyer: 'households' | 'state', part: number): number =>
  part *
  start.sectors.behind(start.sectors.sold[buyer].map((one, s) => (s === SECTOR ? one : 0)))[
    SECTOR
  ]!;

describe('child care in a run', () => {
  it.each(ENDS)('ND10 where nothing happens nothing moves: %s', async childCare => {
    for (const rules of [{}, ...NEW_RULES]) {
      const run = await runOf(emptyScenario(HERE, 2027, 2036), undefined, { ...rules, childCare });
      expect(Math.max(...run.childCare!.places!.map(value => Math.abs(value - 1)))).toBeLessThan(
        1e-6,
      );
      const { values, baseline } = run.metrics.gdp;
      expect(Math.max(...values.map(value => Math.abs(value / baseline - 1)))).toBeLessThan(1e-6);
    }
  });

  // Accounting: a dollar that isn't paid for a place is with the family or with the state.
  it('ND11 what isn’t paid for places families spend on other things, and the state keeps its part', async () => {
    const { bought, care, spent } = await here('all stay home');
    for (const atWork of [0.99, 0.9, 0.5]) {
      const now = bought({ atWork, sold: 1, byHouseholds: 0, byState: 0 });
      expect(now.places + now.atHome).toBeCloseTo(1, 12);
      expect(now.familiesMove / (spent * now.atHome * (1 - care.statePays))).toBeCloseTo(1, 9);
      expect(now.stateKeeps / (spent * now.atHome * care.statePays)).toBeCloseTo(1, 9);
    }
  });

  // Accounting: only a child who stays at home moves money. Whoever pays for the places, without that social care sells what it does today.
  it('ND12 where nobody stays at home social care sells as today, whoever pays and whoever buys less', async () => {
    const { start, care } = await here('none stays home');
    for (const statePays of [0, 0.4, 0.9]) {
      for (const stateBuys of [0, 0.4, 0.9]) {
        const mixed = withState(start, stateBuys);
        const bought = beginCareBought({
          care: { ...care, statePays },
          staysHome: 'none stays home',
          sector: SECTOR,
          start: mixed,
        });
        for (const [households, state] of [
          [0.07, 0],
          [0, 0.1],
          [0.07, 0.1],
        ] as const) {
          const byHouseholds = -lessBy(mixed, 'households', households);
          const sold = 1 + byHouseholds - lessBy(mixed, 'state', state);
          const now = bought({ atWork: 0.8, sold, byHouseholds, byState: -state });
          expect(now.sales).toBeCloseTo(sold, 12);
          expect(sumOf(now.others.map(Math.abs))).toBeCloseTo(0, 12);
          expect(now.familiesMove).toBeCloseTo(0, 12);
          expect(now.stateKeeps).toBeCloseTo(0, 12);
        }
      }
    }
  });

  // Theory: what the state buys less is no reason for a family to pay for fewer places.
  it('ND19 a cut by the state takes its own part of the places and nothing of what families buy', async () => {
    const { start, care } = await here('all stay home');
    for (const part of [0.2, 0.5]) {
      const mixed = withState(start, part);
      const bought = beginCareBought({
        care: { ...care, statePays: part },
        staysHome: 'all stay home',
        sector: SECTOR,
        start: mixed,
      });
      const now = bought({
        atWork: 1,
        sold: 1 - lessBy(mixed, 'state', 0.1),
        byHouseholds: 0,
        byState: -0.1,
      });
      // The rest that is bought by companies there isn't a hundredth of it.
      expect((1 - now.places) / (0.1 * part)).toBeCloseTo(1, 1);
      expect(now.familiesMove).toBeCloseTo(0, 12);
      expect(now.atHome).toBe(0);
    }
  });

  // Theory: a couple has two jobs to lose, so child care loses more than one for one.
  it.each([{}, ...NEW_RULES])(
    'ND13 child care loses more than all jobs do where the child stays at home',
    async rules => {
      const [home, none] = await Promise.all(
        ENDS.map(childCare => runOf(machines(HERE, 0.05), undefined, { ...rules, childCare })),
      );
      for (const month of [12, 24, 60]) {
        const { values, baseline } = home!.metrics.employed;
        const jobs = values[month]! / baseline - 1;
        const [stay, come] = [home!, none!].map(run => run.childCare!.places![month]! - 1);
        expect(jobs).toBeLessThan(-0.01);
        expect(stay!, `month ${month}`).toBeLessThan(1.3 * jobs);
        expect(stay!, `month ${month}`).toBeLessThan(come!);
        expect(none!.childCare!.atHome![month]!).toBe(0);
      }
    },
  );

  // Consequence: a child needs one place, however much its parents have to spend. The rest of the money buys other things.
  it('ND16 never more places than at the start, and all of what families spend is spent', async () => {
    const { bought, spent, care, start } = await here('none stays home');
    const byHouseholds = lessBy(start, 'households', 0.2);
    const now = bought({ atWork: 1, sold: 1 + byHouseholds, byHouseholds, byState: 0 });
    expect(now.places).toBeCloseTo(1, 12);
    expect(now.familiesMove / (spent * 0.2 * (1 - care.statePays))).toBeCloseTo(1, 9);
  });

  // Accounting: the same dollar in the budget and in what is bought.
  it('ND14 what the state no longer pays is in its budget and not in GDP', async () => {
    const { care, spent, start } = await here('all stay home');
    const { metrics, childCare } = await runOf(machines(HERE, 0.05), undefined, {
      childCare: 'all stay home',
    });
    for (const month of [12, 60, 120]) {
      const keeps = spent * start.gdp * care.statePays * childCare!.atHome![month]!;
      const { causes } = metrics.otherStateSpending;
      expect(-causes.find(({ id }) => id === 'bought')!.values[month]! / keeps).toBeCloseTo(1, 6);
      expect(
        -metrics.gdp.causes.find(({ id }) => id === 'state')!.values[month]! / keeps,
      ).toBeCloseTo(1, 6);
    }
  });

  // A country without the facts says which it lacks, and its run is the one without the rule.
  it('ND15 where a fact is missing nothing moves, and the run names it', async () => {
    const whole = await library.country(HERE);
    const facts = Object.fromEntries(
      Object.entries(whole.facts).filter(([key]) => key !== 'child_care_paid_by_state'),
    );
    const country = { ...whole, facts };
    const story = machines(HERE, 0.05);
    const [on, off] = [
      await runOf(story, country, { childCare: 'all stay home' }),
      await runOf(story, country),
    ];
    expect(on.childCare!.missing).toContain('child_care_paid_by_state');
    expect(on.childCare!.places).toBeUndefined();
    expect(on.metrics.gdp.values).toEqual(off.metrics.gdp.values);
    expect(off.childCare).toBeUndefined();
  });

  // Identity: two sorts of places with the same customers are one.
  it('ND17 with the same customers child care and the rest have the staff that social care has as one', async () => {
    const { start, care } = await here('all stay home');
    const country = await library.country(HERE);
    const alone = TAXONOMY.sectors.map(
      ({ id }) => factOf(country, 'sector_self_employed_share', id)?.value ?? 0,
    );
    const employed = employedOf(
      start.sectors.jobs,
      alone,
      start.jobs,
      splitOwnWork(start.sectors, start.gdp, alone),
    );
    const months = 60;
    const setup = {
      country,
      start,
      taxonomy: TAXONOMY,
      months,
      employed,
      expectMonths: 6,
      buildMonths: 36,
      lostOfDebt: 0.4,
    };
    let sold = 1;
    const now = () => ({ rest: sold, places: sold });
    const childCare = {
      ...beginCareInRun({ care, staysHome: 'all stay home', sector: SECTOR, start, months }),
      now,
    };
    const [one, two] = [beginOpenDoors(setup), beginOpenDoors({ ...setup, childCare })];
    for (let month = 1; month <= months; month++) {
      sold = month < 30 ? 0.8 : 0.95;
      const sales = TAXONOMY.sectors.map(() => sold);
      const left = TAXONOMY.sectors.map(() => 1);
      one.step(month, sales, left);
      two.step(month, sales, left);
      for (const part of ['byDoors', 'bySales'] as const) {
        const [a, b] = [one, two].map(doors => doors.jobsMoved(SECTOR, month)![part]);
        expect(a! - b!, `${part}, month ${month}`).toBeCloseTo(0, 12);
      }
    }
    expect(one.jobsMoved(SECTOR, 24)!.byDoors).toBeLessThan(0);
  });

  // What the user described: the parents are at home, and one day the centre closes with everybody in it.
  it('ND18 more centres for child care close than places in the rest of social care, where children stay home', async () => {
    for (const rules of NEW_RULES) {
      const run = await runOf(machines(HERE, 0.05), undefined, {
        ...rules,
        closing: 'whole places',
        childCare: 'all stay home',
      });
      const [centres, rest] = [run.childCare!.open!, run.places!.open.social_care!];
      for (const month of [24, 60]) {
        expect(centres[month]!, `month ${month}`).toBeLessThan(rest[month]!);
        expect(centres[month]!, `month ${month}`).toBeLessThan(0.98);
      }
    }
  });
});
