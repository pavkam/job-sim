/**
 * The one door to the engine: countries, and what happens in them.
 *
 *   simulation({ countries: [brazil], scenario })
 *
 * One country runs alone. Several run together: what one no longer buys, the others no longer sell.
 */
import {
  monthCount,
  type Country as EngineCountry,
  type Run,
  type Scenario,
} from '../src/contract';
import { parseCsv } from '../src/engine/csv';
import { toEffect, type PackedEffect } from '../src/engine/files';
import { withOwnRules } from '../src/engine/model/define';
import { beginRun } from '../src/engine/model/run';
import type { Abroad, Simulation } from '../src/engine/model/simulation';
import { TAXONOMY } from '../src/engine/taxonomy';
import { runWorld, scenarioIn } from '../src/engine/world';
import type { Country } from './kit/country';
import type { Code } from './kit/names';
import { forEngine } from './pack';

const files = import.meta.glob<string>('../data/effects/*.csv', {
  query: '?raw',
  import: 'default',
  eager: true,
});
/** The behaviour numbers, each with its range. They stay in data/ until the countries have moved. */
export const EFFECTS: readonly PackedEffect[] = Object.keys(files)
  .sort()
  .flatMap(path => parseCsv(files[path]!).map(toEffect));

const WHY = { judgement: 'The country brings its own rule, see its file in model/countries' };

export function simulation({
  countries,
  scenario,
  effects = EFFECTS,
}: {
  readonly countries: readonly Country[];
  readonly scenario: Scenario;
  readonly effects?: readonly PackedEffect[];
}): ReadonlyMap<Code, Run> {
  const all = countries.map(own => ({ own, engine: forEngine(own) }));
  const ruled = new Map(
    all.map(({ own, engine }) => [
      engine,
      withOwnRules(engine, {
        currency: own.currency.usedIn(own.code),
        taxation: own.taxation.rule,
        why: WHY,
      }),
    ]),
  );
  const begin = (country: EngineCountry, own: Scenario, abroad?: Abroad): Simulation =>
    beginRun(country, own, effects, TAXONOMY, abroad, undefined, ruled.get(country));
  const linked =
    all.length > 1
      ? runWorld(
          scenario,
          all.map(({ engine }) => engine),
          begin,
        ).abroad
      : undefined;
  return new Map(
    all.map(({ own, engine }) => {
      const run = begin(engine, scenarioIn(scenario, own.code), linked?.get(own.code));
      for (let month = 1; month <= monthCount(scenario); month++) {
        run.step(month);
      }
      const done = run.finish();
      // What people earn takes time that a world of countries doesn't have, as in simulate().
      const earn = all.length === 1 ? run.earn(done) : undefined;
      return [own.code, earn === undefined ? done : { ...done, earn }];
    }),
  );
}
