/** Answers every call of the Simulator. The worker is a thin shell around it, tests call it directly. */
import {
  WORLD,
  type Contrast,
  type Country,
  type CrisisComparison,
  type DifferenceRanges,
  type EffectRecord,
  type Explanation,
  type Question,
  type Ranges,
  type Run,
  type Scenario,
  type Taxonomy,
  type WorldRun,
} from '../contract';
import { openLibrary, summaryFrom, type Load } from './data/library';
import { compareCrisis, CRISES } from './compare';
import { beginContrast, type ContrastWork } from './contrast';
import { explainFacts, explainRun, withSources, type Sources } from './explain';
import { beginRun, simulate } from './model/run';
import { beginRange, differencesFrom, type DifferenceWork, type RangeWork } from './range';
import { TAXONOMY } from './taxonomy';
import { runWorld, scenarioIn, type LinkedWorld, type Report } from './world';

export interface Host {
  readonly taxonomy: () => Taxonomy;
  readonly countries: () => Promise<Country[]>;
  readonly country: (iso3: string) => Promise<Country>;
  readonly run: (scenario: Scenario) => Promise<Run>;
  /** The next piece of the ranges: how much is done, or all of them. Undefined for WORLD, which has none. */
  readonly rangePart: (scenario: Scenario) => Promise<Ranges | number | undefined>;
  /** The next piece of the ranges of a difference, in the same way. */
  readonly differencePart: (
    scenario: Scenario,
    other: Scenario,
  ) => Promise<DifferenceRanges | number | undefined>;
  /** The next piece of why one country is hit harder than another, in the same way. */
  readonly contrastPart: (
    scenario: Scenario,
    other: string,
  ) => Promise<Contrast | number | undefined>;
  readonly world: (scenario: Scenario, report?: Report) => Promise<WorldRun>;
  readonly runInWorld: (scenario: Scenario, iso3: string) => Promise<Run>;
  readonly explain: (question: Question) => Promise<Explanation>;
  readonly effects: () => Promise<EffectRecord[]>;
  readonly comparison: () => Promise<CrisisComparison[]>;
}

/**
 * Remembers the newest answers, because the (i) asks several questions about the run on screen, and about the same run without
 * an answer to the job losses. All who wait hear progress.
 */
function keepLast<T>(
  work: (scenario: Scenario, report?: Report) => Promise<T>,
  most = 1,
): (scenario: Scenario, report?: Report) => Promise<T> {
  interface Kept {
    readonly answer: Promise<T>;
    readonly reports: Set<Report>;
  }
  const kept = new Map<string, Kept>();
  const begin = (scenario: Scenario, key: string): Kept => {
    const reports = new Set<Report>();
    const answer = work(scenario, part => reports.forEach(tell => tell(part)));
    answer.catch(() => {
      // A failed download may work the next time.
      if (kept.get(key)?.answer === answer) {
        kept.delete(key);
      }
    });
    return { answer, reports };
  };
  return (scenario, report) => {
    const key = JSON.stringify(scenario);
    const one = kept.get(key) ?? begin(scenario, key);
    // The last one asked for is the last one to go.
    kept.delete(key);
    kept.set(key, one);
    const [oldest] = kept.keys();
    if (kept.size > most && oldest !== undefined) {
      kept.delete(oldest);
    }
    if (report !== undefined) {
      one.reports.add(report);
    }
    return one.answer;
  };
}

export function createHost(load: Load): Host {
  const library = openLibrary(load);
  const linked = keepLast(async (scenario: Scenario, report?: Report): Promise<LinkedWorld> => {
    const list = await library.list();
    const [effects, ...countries] = await Promise.all([
      library.effects(),
      ...list.filter(({ iso3 }) => iso3 !== WORLD).map(({ iso3 }) => library.country(iso3)),
    ]);
    return runWorld(
      scenario,
      countries,
      (country, own, abroad) => beginRun(country, own, effects, TAXONOMY, abroad),
      report,
    );
  });
  const world = (scenario: Scenario, report?: Report): Promise<WorldRun> =>
    linked(scenario, report).then(({ world: all }) => all);
  const run = keepLast(async (scenario: Scenario): Promise<Run> => {
    if (scenario.where === WORLD) {
      return (await world(scenario)).total;
    }
    const [country, effects] = await Promise.all([
      library.country(scenario.where),
      library.effects(),
    ]);
    return simulate(country, scenario, effects, TAXONOMY);
  }, 2);
  const ranged = keepLast(async (scenario: Scenario): Promise<RangeWork> => {
    const [country, effects] = await Promise.all([
      library.country(scenario.where),
      library.effects(),
    ]);
    return beginRange(country, scenario, effects, records =>
      simulate(country, scenario, records, TAXONOMY),
    );
  });
  const compared = keepLast(async (other: Scenario) => {
    const [country, effects] = await Promise.all([library.country(other.where), library.effects()]);
    const begin = differencesFrom(country, other, effects, (scenario, records) =>
      simulate(country, scenario, records, TAXONOMY),
    );
    const works = new Map<string, DifferenceWork>();
    return (scenario: Scenario): DifferenceWork => {
      const key = JSON.stringify(scenario);
      const work = works.get(key) ?? begin(scenario);
      works.set(key, work);
      return work;
    };
  });
  let contrasted: { readonly key: string; readonly work: Promise<ContrastWork> } | undefined;
  const contrastOf = (scenario: Scenario, other: string): Promise<ContrastWork> => {
    const key = JSON.stringify([scenario, other]);
    if (contrasted?.key !== key) {
      const work = Promise.all([
        library.country(scenario.where),
        library.country(other),
        library.effects(),
      ]).then(([here, there, effects]) =>
        beginContrast(here, there, effects, (country, records) =>
          simulate(country, { ...scenario, where: country.iso3 }, records, TAXONOMY),
        ),
      );
      contrasted = { key, work };
      work.catch(() => (contrasted = undefined));
    }
    return contrasted.work;
  };
  const runInWorld = async (scenario: Scenario, iso3: string): Promise<Run> => {
    const { world: all, abroad } = await linked(scenario);
    if (iso3 === WORLD) {
      return all.total;
    }
    const [country, effects] = await Promise.all([library.country(iso3), library.effects()]);
    return simulate(country, scenarioIn(scenario, iso3), effects, TAXONOMY, abroad.get(iso3));
  };
  const sourcesOf = async (iso3: string): Promise<Sources> => {
    const [records, file] = await Promise.all([library.records(iso3), library.sources()]);
    return { records, library: file };
  };
  return {
    taxonomy: () => TAXONOMY,
    countries: async () => (await library.list()).map(summaryFrom),
    country: iso3 => library.country(iso3),
    run,
    rangePart: async scenario =>
      scenario.where === WORLD ? undefined : (await ranged(scenario)).next(),
    differencePart: async (scenario, other) => {
      if (scenario.where !== other.where) {
        throw new Error('A difference needs two runs of the same country');
      }
      return other.where === WORLD ? undefined : (await compared(other))(scenario).next();
    },
    contrastPart: async (scenario, other) =>
      [scenario.where, other].includes(WORLD)
        ? undefined
        : (await contrastOf(scenario, other)).next(),
    world,
    runInWorld,
    effects: async () => {
      const [effects, file] = await Promise.all([library.effects(), library.sources()]);
      return effects.map(effect => withSources(effect, file));
    },
    comparison: async () => {
      const [effects, episodes, file, ...countries] = await Promise.all([
        library.effects(),
        library.episodes(),
        library.sources(),
        ...CRISES.map(({ iso3 }) => library.country(iso3)),
      ]);
      return CRISES.map((crisis, k) =>
        compareCrisis(countries[k]!, crisis, episodes, effects, file),
      );
    },
    explain: async question => {
      if (question.kind === 'facts') {
        const { iso3, keys } = question;
        const [country, sources] = await Promise.all([library.country(iso3), sourcesOf(iso3)]);
        return explainFacts(country, keys, sources);
      }
      const { scenario, inWorld } = question;
      const iso3 = inWorld ?? scenario.where;
      const [country, sources, effects, result] = await Promise.all([
        library.country(iso3),
        sourcesOf(iso3),
        library.effects(),
        inWorld === undefined ? run(scenario) : runInWorld(scenario, inWorld),
      ]);
      return explainRun(country, result, question, effects, sources);
    },
  };
}
