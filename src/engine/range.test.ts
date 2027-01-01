import { readFileSync } from 'node:fs';
import { describe, expect, it } from 'vitest';
import {
  emptyScenario,
  fifthsRatio,
  GROUP_IDS,
  WORLD,
  yearCount,
  type DifferenceRanges,
  type Ranges,
  type Scenario,
} from '../contract';
import { MATERIAL_EFFECTS, readMaterialRules } from './commodities';
import { createSimulator } from './client';
import { openLibrary } from './data/library';
import { EXAMPLE_EFFECTS, exampleCountry, exampleHost, examplePort } from './example';
import { EVIDENCE_ONLY } from './model/effects';
import { readMoneyRules } from './model/money';
import { INFANT_EFFECTS } from './model/society';
import { simulate } from './model/run';
import { beginRange, differencesFrom, positionsOf, strengthAt } from './range';
import { TAXONOMY } from './taxonomy';

function losing(share: number, where = 'USA'): Scenario {
  const quiet = emptyScenario(where, 2027, 2028);
  const lost = Array<number>(yearCount(quiet)).fill(share);
  return {
    ...quiet,
    groups: {
      ...quiet.groups,
      ...Object.fromEntries(GROUP_IDS.map(id => [id, { ...quiet.groups[id], lost }])),
    },
  };
}

const country = exampleCountry('USA', { informal_share: 0.7 });
const runWith = (scenario: Scenario, records = EXAMPLE_EFFECTS) =>
  simulate(country, scenario, records, TAXONOMY);

function rangesOf(scenario: Scenario): Ranges {
  const work = beginRange(country, scenario, EXAMPLE_EFFECTS, records =>
    runWith(scenario, records),
  );
  for (;;) {
    const part = work.next();
    if (typeof part !== 'number') {
      return part;
    }
  }
}

/** What the rules of money read. The example country's money stands still, so they are checked with real countries below. */
const READ_BY_MONEY = new Set<string>();
readMoneyRules({
  of: id => (READ_BY_MONEY.add(id), 1),
  maybe: id => (READ_BY_MONEY.add(id), 1),
  range: id => (READ_BY_MONEY.add(id), { low: 1, default: 1, high: 1 }),
  ofBand: id => (READ_BY_MONEY.add(id), 1),
  lag: id => (READ_BY_MONEY.add(id), 0),
});

// The single-country example has no world market. Read the actual world-price rules
// too, and check that every effect named for the information panel is used.
const READ_BY_TRADE = new Set<string>();
readMaterialRules(id => {
  READ_BY_TRADE.add(id);
  return 1;
});
it('leaves out exactly the effects that no run reads', () => {
  const scenario = losing(0.05);
  expect(READ_BY_TRADE).toEqual(new Set(MATERIAL_EFFECTS));
  // Without a row that it reads, the model says so. These may be missing: the infant deaths are read only in the countries of
  // their study, and this example isn't one.
  const reads = (id: string): boolean => {
    try {
      runWith(
        scenario,
        EXAMPLE_EFFECTS.filter(one => one.id !== id),
      );
      return INFANT_EFFECTS.includes(id);
    } catch {
      return true;
    }
  };
  const ids = new Set(EXAMPLE_EFFECTS.filter(({ form }) => form !== 'note').map(({ id }) => id));
  expect(
    [...ids].filter(
      id =>
        !reads(id) &&
        !EVIDENCE_ONLY.includes(id) &&
        !READ_BY_MONEY.has(id) &&
        !READ_BY_TRADE.has(id),
    ),
  ).toEqual([]);
  expect(EVIDENCE_ONLY.filter(id => ids.has(id) && reads(id))).toEqual([]);
});

it('leaves out no effect that moves a run of a real country, whose money may react', async () => {
  // `npm test` writes the data first.
  const library = openLibrary(path =>
    Promise.resolve(JSON.parse(readFileSync(`public/data/${path}`, 'utf8')) as unknown),
  );
  const records = await library.effects();
  const moving: string[] = [];
  for (const iso3 of ['USA', 'BRA', 'DEU', 'THA', 'NGA']) {
    const place = await library.country(iso3);
    const scenario = losing(0.05, iso3);
    const { gdp, unemploymentRate } = simulate(place, scenario, records, TAXONOMY).metrics;
    for (const id of EVIDENCE_ONLY.filter(one => !moving.includes(one))) {
      const stronger = records.map(one =>
        one.id === id ? { ...one, default: one.default === 0 ? 0.1 : one.default * 1.5 } : one,
      );
      const other = simulate(place, scenario, stronger, TAXONOMY).metrics;
      const differs = (a: Float64Array, b: Float64Array) =>
        a.some((value, m) => Math.abs(value - b[m]!) > 1e-9 * Math.max(1, Math.abs(value)));
      if (
        differs(gdp.values, other.gdp.values) ||
        differs(unemploymentRate.values, other.unemploymentRate.values)
      ) {
        moving.push(id);
      }
    }
  }
  expect(moving, 'these move runs, so their ranges count').toEqual([]);
});

describe('drawing a strength', () => {
  const effect = { low: -0.07, default: -0.1, high: -0.2 };

  it('stays between the ends, reaches both and is mostly near the best guess', () => {
    expect(strengthAt(effect, 0)).toBeCloseTo(-0.07);
    expect(strengthAt(effect, 1)).toBeCloseTo(-0.2);
    const drawn = [...positionsOf('USA', 'x', 1000)].map(position => strengthAt(effect, position));
    const near = drawn.filter(value => Math.abs(value + 0.1) < 0.02).length;
    const far = drawn.filter(value => Math.abs(value + 0.18) < 0.02).length;
    expect(near).toBeGreaterThan(2 * far);
  });

  it('works when the best guess is one of the ends, or the only value', () => {
    expect(strengthAt({ low: 0, default: 1, high: 1 }, 0.25)).toBeCloseTo(0.5);
    expect(strengthAt({ low: 0, default: 0, high: 1 }, 0.75)).toBeCloseTo(0.5);
    expect(strengthAt({ low: 3, default: 3, high: 3 }, 0.9)).toBe(3);
  });

  it('spreads the draws evenly, the same way every time', () => {
    const positions = positionsOf('USA', 'x', 10);
    expect([...positions].sort((a, b) => a - b).map(value => Math.floor(value * 10))).toEqual([
      0, 1, 2, 3, 4, 5, 6, 7, 8, 9,
    ]);
    expect(positionsOf('USA', 'x', 10)).toEqual(positions);
    expect(positionsOf('USA', 'y', 10)).not.toEqual(positions);
  });
});

describe('the range around a run', () => {
  const scenario = losing(0.05);
  const ranges = rangesOf(scenario);

  it('holds the main line in every month and is open once jobs are lost', () => {
    const run = runWith(scenario);
    const all = [
      ...Object.entries(ranges.metrics).map(
        ([id, range]) => [run.metrics[id as keyof typeof ranges.metrics].values, range] as const,
      ),
      [fifthsRatio(run), ranges.fifthsRatio] as const,
    ];
    for (const [values, { low, high }] of all) {
      values.forEach((value, m) => {
        expect(low[m]!).toBeLessThanOrEqual(Math.fround(value));
        expect(high[m]!).toBeGreaterThanOrEqual(Math.fround(value));
      });
    }
    const { low, high } = ranges.metrics.gdp;
    expect(low[0]).toBe(high[0]);
    expect(low.at(-1)!).toBeLessThan(high.at(-1)!);
  });

  it('names the effects that move a line most, strongest first', () => {
    const { drivers } = ranges.metrics.gdp;
    expect(drivers).toHaveLength(3);
    const widths = drivers.map(({ atLow, atHigh }) =>
      atLow.reduce((sum, value, m) => sum + Math.abs(atHigh[m]! - value), 0),
    );
    expect(widths).toEqual([...widths].sort((a, b) => b - a));
    expect(ranges.effects).toEqual(expect.arrayContaining(drivers.map(({ effect }) => effect)));
    // What only we decide by drawing isn't in doubt.
    expect(ranges.metrics.jobsLostShock.drivers).toEqual([]);
  });

  it('shows a driver exactly where the model goes with only that effect at its end', () => {
    const { effect, atHigh } = ranges.metrics.gdp.drivers[0]!;
    const moved = EXAMPLE_EFFECTS.map(record =>
      record.id === effect ? { ...record, default: record.high } : record,
    );
    expect(atHigh).toEqual(Float32Array.from(runWith(scenario, moved).metrics.gdp.values));
  });

  it('is the same every time', () => {
    expect(rangesOf(scenario)).toEqual(ranges);
    // As below.
  });

  it('has no width where nothing happens', () => {
    const { low, high, drivers } = rangesOf(losing(0)).metrics.gdp;
    expect(low).toEqual(high);
    expect(drivers).toEqual([]);
    // Hundreds of runs, on a computer that others use too.
  });
});

/** The real engine behind the messages of a worker, which answers one call after the other. */
function connect() {
  const host = exampleHost();
  const calls: string[] = [];
  let last: Promise<unknown> = Promise.resolve();
  const { port, answer } = examplePort(({ id, call, args }) => {
    calls.push(call);
    last = last
      .then(() => (host[call] as (...all: readonly unknown[]) => unknown)(...args))
      // Messages of a worker arrive one at a time, never within the same task.
      .then(value => new Promise(resolve => setTimeout(resolve, 0, value)))
      .then(value => answer({ id, ok: true, value }));
  });
  return { simulator: createSimulator(port), calls };
}

describe('asking for a range', () => {
  it('lets a run go first, and gives up when a newer range is asked for', async () => {
    const { simulator, calls } = connect();
    const old = simulator.range(losing(0.05));
    while (calls.length < 5) {
      await new Promise(resolve => setTimeout(resolve, 1));
    }
    const before = calls.length;
    expect((await simulator.run(losing(0.01)))?.months).toBe(24);
    // At most the piece that was already on its way came before it.
    expect(calls.slice(before)).toEqual(['run']);
    const newer = simulator.range(losing(0.01));
    expect(await old).toBeUndefined();
    expect((await newer)?.scenario).toEqual(losing(0.01));
    // Hundreds of runs, on a computer that others use too.
  });

  it('gives none for the whole world', async () => {
    expect(await connect().simulator.range(losing(0.05, WORLD))).toBeUndefined();
  });
});

// Hundreds of runs, on a computer that others use too.
describe('the range of a difference', { timeout: 30_000 }, () => {
  const [more, less] = [losing(0.06), losing(0.05)];
  const differenceOf = (scenario: Scenario, other: Scenario): DifferenceRanges => {
    const work = differencesFrom(country, other, EXAMPLE_EFFECTS, runWith)(scenario);
    for (;;) {
      const part = work.next();
      if (typeof part !== 'number') {
        return part;
      }
    }
  };

  it('is nothing between a run and itself, although each has a wide range', () => {
    const { metrics, places, outOfWork, fifthsRatio: ratio } = differenceOf(less, less);
    for (const { low, high } of [
      ...Object.values(metrics),
      ...Object.values(places),
      outOfWork,
      ratio,
    ]) {
      expect([...low, ...high].every(value => value === 0)).toBe(true);
    }
    const { low, high } = rangesOf(less).metrics.gdp;
    expect(high.at(-1)! - low.at(-1)!).toBeGreaterThan(0);
  });

  it('holds the difference of the two main runs and is narrower than their two ranges', () => {
    const { metrics, outOfWork } = differenceOf(more, less);
    const gap = runWith(more).metrics.gdp.values.at(-1)! - runWith(less).metrics.gdp.values.at(-1)!;
    const [low, high] = [metrics.gdp.low.at(-1)!, metrics.gdp.high.at(-1)!];
    expect(low).toBeLessThanOrEqual(gap * (1 - 1e-6));
    expect(high).toBeGreaterThanOrEqual(gap * (1 + 1e-6));
    const alone = rangesOf(less).metrics.gdp;
    expect(high - low).toBeLessThan(alone.high.at(-1)! - alone.low.at(-1)!);
    expect(outOfWork.low.at(-1)!).toBeGreaterThan(0);
  });

  it('comes for several scenarios against the same other one, beside the range of the lines', async () => {
    const { simulator } = connect();
    const [range, first, second] = await Promise.all([
      simulator.range(less),
      simulator.rangeOfDifference(more, less),
      simulator.rangeOfDifference(losing(0.07), less),
    ]);
    expect(range?.scenario).toEqual(less);
    expect(first?.scenario).toEqual(more);
    expect(second?.scenario).toEqual(losing(0.07));
  });

  it('gives up when the other scenario changes, and there is none for the world', async () => {
    const { simulator } = connect();
    const old = simulator.rangeOfDifference(more, less);
    const newer = simulator.rangeOfDifference(more, losing(0.04));
    expect(await old).toBeUndefined();
    expect((await newer)?.other).toEqual(losing(0.04));
    expect(
      await simulator.rangeOfDifference(losing(0.05, WORLD), losing(0.04, WORLD)),
    ).toBeUndefined();
  });
});

it('keeps price and earnings ranges aligned with the same draws and withholds an incomplete series', async () => {
  const library = openLibrary(path =>
    Promise.resolve(JSON.parse(readFileSync('public/data/' + path, 'utf8')) as unknown),
  );
  const usa = await library.country('USA');
  const records = await library.effects();
  const scenario = losing(0.03);
  const base = simulate(usa, scenario, records, TAXONOMY);
  expect(base.earn?.medianPay.values[12]).toBeGreaterThan(0);
  expect(base.money?.priceLevel.values[12]).toBeGreaterThan(0);
  let i = 0;
  const work = beginRange(usa, scenario, records, () => {
    i++;
    if (i === 2) {
      const { money, ...other } = base;
      expect(money).toBeDefined();
      return other;
    }
    const earn = base.earn!;
    const medianPay = earn.medianPay;
    return {
      ...base,
      earn: {
        ...earn,
        medianPay: {
          ...medianPay,
          values: medianPay.values.map(v => v * (i === 1 ? 1 : i % 2 === 0 ? 0.9 : 1.1)),
        },
      },
    };
  });
  let result = work.next();
  while (typeof result === 'number') {
    result = work.next();
  }
  expect(result.details?.priceLevel).toBeUndefined();
  expect(result.details?.policyRate).toBeUndefined();
  const middle = result.details!.medianPay!;
  const normal = base.earn!.medianPay.values[12]!;
  expect(middle.low[12]).toBe(Math.fround(normal * 0.9));
  expect(middle.high[12]).toBe(Math.fround(normal * 1.1));
  expect(result.details!.topTenthPay!.high[12]).toBe(
    Math.fround(base.earn!.topTenthPay.values[12]!),
  );
  expect(result.metrics.averagePay.low[12]).toBe(Math.fround(base.metrics.averagePay.values[12]!));
});
