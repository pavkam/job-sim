/** The rough range of the world: on spare workers, never on a phone or with fewer than four cores, and out of the way at once. */
import { describe, expect, it } from 'vitest';
import { emptyScenario, GROUP_IDS, WORLD, yearCount, type Scenario } from '../contract';
import { createSimulator, type Port, type Spares } from './client';
import { EXAMPLE_EFFECTS, exampleCountry, exampleHost, examplePort } from './example';
import { worldDrawsOf } from './range';
import { roughRanges, WORLD_DRAWS } from './rough';

function losing(share: number): Scenario {
  const quiet = emptyScenario(WORLD, 2027, 2028);
  const lost = Array<number>(yearCount(quiet)).fill(share);
  return {
    ...quiet,
    groups: {
      ...quiet.groups,
      ...Object.fromEntries(GROUP_IDS.map(id => [id, { ...quiet.groups[id], lost }])),
    },
  };
}

/** A worker over the example engine, answering one call after the other, that knows whether it was ended. */
function workerOf(host: ReturnType<typeof exampleHost>, calls: string[]) {
  let last: Promise<unknown> = Promise.resolve();
  let ended = false;
  const { port, answer } = examplePort(({ id, call, args }) => {
    calls.push(call === 'worldDraw' ? `worldDraw ${String(args[1])}` : call);
    last = last
      .then(() => (host[call] as (...all: readonly unknown[]) => unknown)(...args))
      .then(value => new Promise(resolve => setTimeout(resolve, 0, value)))
      .then(value => {
        if (!ended) {
          answer({ id, ok: true, value });
        }
      });
  });
  const ending: Port = {
    ...port,
    terminate: () => {
      ended = true;
    },
  };
  return { port: ending, ended: () => ended };
}

function connect(cores: number, phone = false) {
  const host = exampleHost();
  const calls: string[] = [];
  const spares: { readonly ended: () => boolean }[] = [];
  const spare: Spares = {
    cores,
    phone,
    start: () => {
      const worker = workerOf(exampleHost(), calls);
      spares.push(worker);
      return worker.port;
    },
  };
  const live = () => spares.filter(worker => !worker.ended()).length;
  return {
    simulator: createSimulator(workerOf(host, calls).port, spare),
    host,
    calls,
    spares,
    live,
  };
}

describe('the rough range of the world', () => {
  it('is none on a phone or with fewer than four cores, and starts no worker there', async () => {
    for (const [cores, phone] of [
      [2, false],
      [3, false],
      [8, true],
    ] as const) {
      const { simulator, spares } = connect(cores, phone);
      expect(await simulator.range(losing(0.05))).toBeUndefined();
      expect(spares).toEqual([]);
    }
  });

  it('runs 16 whole worlds on at most half of the cores, and spans their lowest to their highest', async () => {
    const { simulator, host, calls, spares, live } = connect(8);
    let most = 0;
    const watch = setInterval(() => (most = Math.max(most, live())), 1);
    const scenario = losing(0.05);
    const ranges = await simulator.range(scenario);
    clearInterval(watch);
    expect(most).toBeLessThanOrEqual(4);
    expect(spares.length).toBeLessThanOrEqual(4);
    expect(live(), 'every spare worker gives its core back').toBe(0);
    expect(calls.filter(call => call.startsWith('worldDraw')).toSorted()).toEqual(
      Array.from({ length: WORLD_DRAWS }, (_, k) => `worldDraw ${k}`).toSorted(),
    );
    const draws = await Promise.all(
      Array.from({ length: WORLD_DRAWS }, (_, k) => host.worldDraw(scenario, k)),
    );
    const main = await host.run(scenario);
    expect(ranges).toEqual(roughRanges(scenario, main, draws));
    expect(ranges).toMatchObject({ rough: true, draws: WORLD_DRAWS, share: 1 });
    const gdp = ranges!.metrics.gdp;
    const spread = gdp.high.reduce((sum, high, m) => sum + high - gdp.low[m]!, 0);
    expect(spread, 'the draws differ').toBeGreaterThan(0);
    main.metrics.gdp.values.forEach((value, m) => {
      expect(gdp.low[m]).toBeLessThanOrEqual(Math.fround(value));
      expect(gdp.high[m]).toBeGreaterThanOrEqual(Math.fround(value));
    });
  }, 60_000);

  it('goes on while small questions are asked, as by someone who opens one (i) after another', async () => {
    const { simulator, calls, spares } = connect(8);
    const scenario = losing(0.05);
    await simulator.world(scenario);
    const ranges = simulator.range(scenario);
    while (!calls.some(call => call.startsWith('worldDraw'))) {
      await new Promise(resolve => setTimeout(resolve, 1));
    }
    for (let k = 0; k < 5; k++) {
      await simulator.countries();
      await simulator.runInWorld(scenario, 'USA');
    }
    expect((await ranges)?.rough).toBe(true);
    expect(spares.length, 'no worker had to begin again').toBeLessThanOrEqual(4);
    expect(calls.filter(call => call.startsWith('worldDraw')).length).toBe(WORLD_DRAWS);
  }, 60_000);

  it('gives every core back at once when another run is asked for, and goes on where it was', async () => {
    const { simulator, calls, spares, live } = connect(8);
    const scenario = losing(0.05);
    const ranges = simulator.range(scenario);
    while (!calls.some(call => call.startsWith('worldDraw'))) {
      await new Promise(resolve => setTimeout(resolve, 1));
    }
    expect(live()).toBeGreaterThan(0);
    const asked = simulator.run(losing(0.01));
    expect(live(), 'ended within the same task as the call').toBe(0);
    await asked;
    expect((await ranges)?.rough).toBe(true);
    expect(spares.length, 'workers were started again').toBeGreaterThan(1);
  }, 60_000);

  it('puts an effect at the same place within its range in every country of a draw', () => {
    const countries = ['USA', 'DEU', 'BRA'].map(iso3 => exampleCountry(iso3));
    const draw = worldDrawsOf(countries, EXAMPLE_EFFECTS, WORLD_DRAWS);
    for (let k = 0; k < WORLD_DRAWS; k++) {
      const places = countries.map(country =>
        draw(k, country).map((record, i) => {
          const { low, high } = EXAMPLE_EFFECTS[i]!;
          return low === high ? 0 : (record.default - low) / (high - low);
        }),
      );
      // Ends that a country borrows may differ; where they don't, the strength is the same.
      places.slice(1).forEach(place =>
        place.forEach((value, i) => {
          const same = countries.every(
            country =>
              draw(k, country)[i]!.low === draw(k, countries[0]!)[i]!.low &&
              draw(k, country)[i]!.high === draw(k, countries[0]!)[i]!.high,
          );
          if (same) {
            expect(value).toBe(places[0]![i]);
          }
        }),
      );
    }
  });
});
