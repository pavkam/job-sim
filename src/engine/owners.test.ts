import { describe, expect, it } from 'vitest';
import { emptyScenario, GROUP_IDS, presetYears, WORLD, type Run, type Scenario } from '../contract';
import { EXAMPLE_EFFECTS, exampleCountry, exampleRun } from './example';
import { explainRun } from './explain';
import { beginRun } from './model/run';
import { linkOwners } from './owners';
import { TAXONOMY } from './taxonomy';
import { runWorld } from './world';

const countryWith = (profit_owned_abroad: number) => exampleCountry('PRT', { profit_owned_abroad });
const sum = (values: readonly number[]) => values.reduce((a, b) => a + b, 0);

describe('profits that go to owners abroad', () => {
  const countries = [0.05, 0.3, 1, 0.1].map((owned, k) =>
    exampleCountry(['USA', 'DEU', 'PRT', 'ETH'][k]!, { profit_owned_abroad: owned }),
  );
  const pass = linkOwners(countries);

  it('arrive in other countries, dollar for dollar, also when they fall', () => {
    for (const sent of [
      [5, 7, 11, 13],
      [-5, 7, 0, -13],
    ]) {
      expect(sum(pass(sent))).toBeCloseTo(sum(sent), 9);
    }
  });

  it('never arrive where they came from, nor in a country whose companies all belong to others', () => {
    expect(pass([5, 0, 0, 0])[0]).toBe(0);
    expect(pass([5, 7, 11, 13])[2]).toBe(0);
  });
});

describe('a country whose companies belong to owners abroad', () => {
  const quiet = emptyScenario('PRT', 2027, 2036);
  const lost = presetYears('steady', quiet, 2027, 2031, 0.05);
  const shock = { lost, created: lost.map(() => 0), pay: lost.map(() => 1) };
  const scenario: Scenario = {
    ...quiet,
    groups: { ...quiet.groups, ...Object.fromEntries(GROUP_IDS.map(id => [id, shock])) },
    outputKept: 1,
  };
  const [none, half, all] = [0, 0.5, 1].map(owned => exampleRun(countryWith(owned), scenario));
  const last = (run: typeof none, id: string) =>
    run!.metrics.consumption.causes.find(cause => cause.id === id)!.values.at(-1)!;

  it('spends less of a higher profit', () => {
    expect(last(none, 'owners')).toBeGreaterThan(0);
    expect(last(none, 'ownersAbroad')).toBeCloseTo(0, 9);
    expect(last(half, 'ownersAbroad') / last(half, 'owners')).toBeCloseTo(-0.5, 9);
    expect(last(all, 'ownersAbroad') / last(all, 'owners')).toBeCloseTo(-1, 9);
  });

  it('sees less of the higher profits in its inequality', () => {
    const byOwners = [none, half, all].map(run =>
      run!.metrics.gini.causes.find(({ id }) => id === 'owners')!.values.at(-1)!,
    );
    expect(byOwners[0]).toBeGreaterThan(byOwners[1]!);
    expect(byOwners[1]).toBeGreaterThan(byOwners[2]!);
    expect(byOwners[2]).toBeCloseTo(0, 9);
  });

  it('spends what its owners get from companies abroad', () => {
    const months = none!.months + 1;
    const profitsReceived = new Float64Array(months).fill(1e9);
    const abroad = { exportsLost: new Float64Array(months), profitsReceived };
    const run = exampleRun(countryWith(0), scenario, abroad);
    expect(last(run, 'profitsAbroad')).toBeGreaterThan(0);
    expect(last(run, 'profitsAbroad')).toBeLessThan(0.5e9);
  });

  it('names who gets profits from abroad only where some arrived', () => {
    const country = countryWith(0.2);
    const months = none!.months + 1;
    const abroad = {
      exportsLost: new Float64Array(months),
      profitsReceived: new Float64Array(months).fill(1e9),
    };
    const nothing = { records: {}, library: { sources: {}, methods: {}, equations: {} } };
    const named = [undefined, abroad].map(from =>
      explainRun(
        country,
        exampleRun(country, scenario, from),
        { kind: 'simulated', scenario, month: 60, figure: { of: 'metric', id: 'consumption' } },
        EXAMPLE_EFFECTS,
        nothing,
      ).facts.map(({ indicator }) => indicator),
    );
    expect(named[0]).toContain('profit_owned_abroad');
    expect(named[0]).not.toContain('profit_received_abroad');
    expect(named[1]).toContain('profit_received_abroad');
  });

  it('has one line for all owners in the sum of the world, where nobody lives abroad', () => {
    const countries = [0.1, 0.5].map((owned, k) =>
      exampleCountry(['USA', 'PRT'][k]!, { profit_owned_abroad: owned }),
    );
    const everywhere = { ...scenario, where: WORLD };
    const runs = new Map<string, Run>();
    const { world } = runWorld(everywhere, countries, (country, own, abroad) => {
      const simulation = beginRun(country, own, EXAMPLE_EFFECTS, TAXONOMY, abroad);
      return {
        ...simulation,
        finish: () => {
          const run = simulation.finish();
          runs.set(country.iso3, run);
          return run;
        },
      };
    });
    const { causes, values, baseline } = world.total.metrics.consumption;
    const names = causes.map(({ id }) => id);
    expect(names).toContain('owners');
    expect(names).not.toContain('ownersAbroad');
    expect(names).not.toContain('profitsAbroad');
    const all = [...runs.values()].flatMap(run =>
      ['owners', 'ownersAbroad', 'profitsAbroad'].map(id => last(run, id)),
    );
    expect(last(world.total, 'owners') / sum(all)).toBeCloseTo(1, 9);
    const moved = values.at(-1)! - baseline;
    expect(sum(causes.map(cause => cause.values.at(-1)!)) / moved).toBeCloseTo(1, 6);
  });
});
