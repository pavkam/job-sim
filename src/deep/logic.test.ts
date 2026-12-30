import { expect, test } from 'vitest';
import { POLICIES, causesAt, emptyScenario, WORLD } from '../contract';
import { toShocks } from '../curves/shape';
import { FIRST_STORY } from '../curves/stories';
import { exampleCountry, exampleRun } from '../engine/example';
import {
  budgetAt,
  coinFor,
  coinValue,
  fifthCoins,
  hardestFirst,
  inequalityWords,
  mostOfStart,
  reasonFor,
  sectorsAt,
  shareOut,
  shuffled,
  businessPlaces,
  rowsOf,
} from './logic';

const draft = FIRST_STORY.draft;
const run = exampleRun(exampleCountry('USA'), {
  ...emptyScenario('USA', draft.from, draft.to),
  groups: toShocks(draft),
});

test('a coin is 1, 2 or 5 times a power of ten, and the larger side has 60 to 140 coins', () => {
  for (const largest of [1, 57, 139, 141, 2.9e12, 4.4e12, 7e12, 1.23e9]) {
    const coin = coinValue(largest);
    const mantissa = coin / 10 ** Math.floor(Math.log10(coin) + 1e-9);
    expect([1, 2, 5]).toContain(Math.round(mantissa));
    expect(largest / coin).toBeLessThanOrEqual(140);
    if (largest > 140) {
      expect(largest / coin).toBeGreaterThanOrEqual(56);
    }
  }
});

test('shares come out as whole coins that add up to exactly the total', () => {
  expect(shareOut([1, 1, 1], 100)).toEqual([34, 33, 33]);
  expect(shareOut([0.05, 0.1, 0.15, 0.22, 0.48], 100).reduce((a, b) => a + b)).toBe(100);
  expect(shareOut([0, 0], 10)).toEqual([0, 0]);
  expect(shareOut([5, -3, 5], 7)).toEqual([4, 0, 3]);
});

test('the order of the businesses fits the numbers of every month, not of last January', () => {
  for (let entry = 1; entry <= run.months; entry += 1) {
    const now = new Map(sectorsAt(run, entry).map(({ id, jobs }) => [id, jobs]));
    const values = hardestFirst(run, entry).map(id => now.get(id)!);
    expect(values).toEqual([...values].sort((a, b) => a - b));
  }
});

test('houses and windows go dark in a fixed order that holds every number once', () => {
  const order = shuffled(100, 11);
  expect(order).toEqual(shuffled(100, 11));
  expect([...order].sort((a, b) => a - b)).toEqual(Array.from({ length: 100 }, (_, k) => k));
  expect(order.slice(0, 10)).not.toEqual([0, 1, 2, 3, 4, 5, 6, 7, 8, 9]);
});

test('inequality is said in words', () => {
  const fifths = [0.05, 0.1, 0.15, 0.25, 0.45].map(share => new Float64Array([share]));
  const run = { fifths } as unknown as Parameters<typeof inequalityWords>[0];
  expect(inequalityWords(run, 0)).toBe('The highest 20% earn 9 times as much as the lowest 20%.');
});

test('both sides of the state hold the same number of coins in every month, with borrowing as rings', () => {
  const coin = coinFor(run);
  let borrowedSomewhere = false;
  for (let entry = 0; entry <= run.months; entry += 1) {
    const { comesIn, goesOut, coins } = budgetAt(run, entry, coin);
    const count = (rows: typeof comesIn) => rows.reduce((all, row) => all + row.coins, 0);
    expect(count(comesIn)).toBe(coins);
    expect(count(goesOut)).toBe(coins);
    expect(coins).toBeLessThanOrEqual(140);
    borrowedSomewhere ||= comesIn.at(-1)!.coins > 0;
  }
  expect(borrowedSomewhere).toBe(true);
});

test('every kind of business is ranked once, and every month has 100 coins over the fifths', () => {
  const order = hardestFirst(run, run.months);
  expect(new Set(order).size).toBe(run.sectors.length);
  for (const entry of [0, 60, run.months]) {
    expect(fifthCoins(run, entry).reduce((a, b) => a + b)).toBe(100);
  }
});

test('the sentence names no cause before the losses start, and the main cause later', () => {
  expect(reasonFor('state', run, 0)).toMatch(/Nothing has changed/);
  expect(reasonFor('business', run, 120, 'Shops')).toMatch(/mostly because [a-z][^,]*\.$/);
  // One reason, never a second "because".
  expect(reasonFor('business', run, 120).match(/because/g)).toHaveLength(1);
  expect(reasonFor('state', run, 120)).toMatch(
    /^The state (borrows more|has less to spend), mostly because /,
  );
});

test('the whole world has many states', () => {
  const world = { ...run, scenario: { ...run.scenario, where: WORLD } };
  const said = reasonFor('state', world, 120);
  expect(said).toMatch(/^All states together (borrow more|have less to spend), mostly because /);
  expect(said).not.toMatch(/the state /i);
});

test('business gives the same reason as the (i) of the GDP', () => {
  const [main] = causesAt(run.metrics.gdp, 120);
  const words = main!.name.charAt(0).toLowerCase() + main!.name.slice(1);
  expect(reasonFor('business', run, 120)).toBe(`Business shrinks, mostly because ${words}.`);
  const still = exampleRun(exampleCountry('USA'), emptyScenario('USA', 2027, 2030));
  expect(reasonFor('business', still, 12)).toBe('No jobs are lost or created in these curves.');
});

test('on a phone every kind of business stands in one column, one under the other', () => {
  const kinds = sectorsAt(run, 0).map(sector => ({ id: sector.id, rows: rowsOf(sector, 'sales') }));
  const { rows, at } = businessPlaces(kinds, true);
  expect(new Set([...at.values()].map(({ column }) => column))).toEqual(new Set([0]));
  expect(rows).toBe(kinds.reduce((sum, kind) => sum + kind.rows, 0));
});

test('beside each other a kind of business and its cheap and dear places stay together, wherever it ranks', () => {
  const kinds = Array.from({ length: 28 }, (_, k) => ({ id: `${k}`, rows: 1 }));
  for (let a = 0; a < 28; a++) {
    for (let b = a + 1; b < 28; b++) {
      const mixed = kinds.map((kind, k) => (k === a || k === b ? { ...kind, rows: 3 } : kind));
      const { rows, at } = businessPlaces(mixed, false);
      const taken = mixed.flatMap(({ id, rows: own }) => {
        const { column, row } = at.get(id)!;
        expect(row + own).toBeLessThanOrEqual(rows);
        return Array.from({ length: own }, (_, k) => `${column} ${row + k}`);
      });
      expect(new Set(taken).size).toBe(32);
      expect(at.size).toBe(28);
      expect(rows).toBeLessThanOrEqual(17);
    }
  }
});

test('only restaurants and shops tell their cheap and dear places apart, and the bars leave room for them', () => {
  const apart = sectorsAt(run, run.months).filter(({ tiers }) => tiers);
  expect(apart.map(({ id }) => id).sort()).toEqual(['food_service', 'retail']);
  for (const sector of apart) {
    const { cheap, dear } = sector.tiers!;
    expect(mostOfStart(run, 'sales')).toBeGreaterThanOrEqual(Math.max(cheap, dear));
    // They count sales, so among the jobs they have no lines.
    expect(rowsOf(sector, 'sales')).toBe(3);
    expect(rowsOf(sector, 'jobs')).toBe(1);
  }
});

test('a kind of business without any people is left out, it never lost all of them', () => {
  const [first, ...rest] = run.sectors;
  const nobody = { ...first!, people: new Float64Array(run.months + 1) };
  const with0 = { ...run, sectors: [nobody, ...rest] };
  expect(hardestFirst(with0, run.months)).not.toContain(first!.id);
  expect(hardestFirst(with0, run.months)).toHaveLength(rest.length);
});

test('what an answer costs is a row of "Goes out" only in a run that has one', () => {
  const coin = coinFor(run);
  expect(budgetAt(run, 60, coin).goesOut.map(row => row.id)).not.toContain('policyCost');
  const cost = new Float64Array(run.months + 1).fill(run.metrics.welfareCost.baseline / 4);
  const answered = {
    ...run,
    scenario: { ...run.scenario, policy: 'shortTime' as const },
    metrics: { ...run.metrics, policyCost: { ...run.metrics.policyCost, values: cost } },
  };
  const row = budgetAt(answered, 60, coin).goesOut.find(one => one.id === 'policyCost');
  expect(row?.name).toBe(POLICIES.find(({ id }) => id === 'shortTime')!.name);
  expect(row?.coins).toBeGreaterThan(0);
});

test('the bars of all businesses start together: they leave room for the largest rise of the run', () => {
  const tiny = {
    ...run,
    sectors: run.sectors.map(sector => ({
      id: sector.id,
      sales: Float64Array.from(sector.sales, (_, m) => (m === 0 ? 1 : 0.999)),
      people: Float64Array.from(sector.people, (_, m) => sector.people[0]! * (m === 1 ? 1.05 : 1)),
    })),
  };
  expect(mostOfStart(tiny, 'sales')).toBe(1);
  expect(mostOfStart(tiny, 'jobs')).toBeCloseTo(1.05, 9);
});

test('the list of businesses begins with the largest fall of what it shows', () => {
  for (const shown of ['jobs', 'sales'] as const) {
    const now = new Map(sectorsAt(run, run.months).map(sector => [sector.id, sector[shown]]));
    const values = hardestFirst(run, run.months, shown).map(id => now.get(id)!);
    expect(values).toEqual([...values].sort((a, b) => a - b));
  }
});
