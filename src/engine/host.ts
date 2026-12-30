/** Answers every call of the Simulator. The worker is a thin shell around it, tests call it directly. */
import {
  WORLD,
  type Contrast,
  type Country,
  type CrisisComparison,
  type DifferenceRanges,
  type EffectRecord,
  type Explanation,
  type PriceCrisis,
  type Progress,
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
import { comparePrices, PRICE_SLUMPS } from './priceCrises';
import { beginRun, simulate, simulateForRange, simulatePaced } from './model/run';
import {
  beginRange,
  differencesFrom,
  worldDrawsOf,
  type DifferenceWork,
  type RangeWork,
} from './range';
import { TAXONOMY } from './taxonomy';
import { tiesFrom } from './ties';
import { roughSeriesOf, WORLD_DRAWS } from './rough';
import { paceFor, type Pace } from './pace';
import { runWorldPaced, scenarioIn, type LinkedWorld, type OnPart, type Report } from './world';

export interface Host {
  readonly taxonomy: () => Taxonomy;
  readonly countries: () => Promise<Country[]>;
  readonly country: (iso3: string) => Promise<Country>;
  readonly run: (scenario: Scenario, report?: Report) => Promise<Run>;
  /** The next piece of the ranges: how much is done, or all of them. Undefined for WORLD, which has none. */
  readonly rangePart: (scenario: Scenario) => Promise<Ranges | number | undefined>;
  /**
   * One of the WORLD_DRAWS whole world runs of the rough range of the world: every series of the world's total, as
   * `roughSeriesOf`. Minutes of work, so a pool of spare workers runs these, one draw at a time.
   */
  readonly worldDraw: (scenario: Scenario, k: number) => Promise<Float32Array[]>;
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
  readonly world: (scenario: Scenario, report?: Report, onPart?: OnPart) => Promise<WorldRun>;
  readonly runInWorld: (scenario: Scenario, iso3: string, report?: Report) => Promise<Run>;
  readonly explain: (question: Question) => Promise<Explanation>;
  readonly effects: () => Promise<EffectRecord[]>;
  readonly comparison: () => Promise<CrisisComparison[]>;
  readonly priceCrises: () => Promise<PriceCrisis[]>;
  /** Stops the run or world of this scenario at its next pause. Whoever waits for it hears an error, the client has already let go. */
  readonly cancel: (scenario: Scenario) => void;
}

/**
 * Remembers the newest answers, because the (i) asks several questions about the run on screen, and about the same run without
 * an answer to the job losses. All who wait hear what is told on the way: progress, and from the world its first months too.
 */
function keepLast<T, Heard = Progress>(
  work: (scenario: Scenario, tell: (heard: Heard) => void, pace: Pace) => Promise<T>,
  most = 1,
): ((scenario: Scenario, hear?: (heard: Heard) => void) => Promise<T>) & {
  forget(key: string): void;
} {
  interface Kept {
    readonly answer: Promise<T>;
    readonly listeners: Set<(heard: Heard) => void>;
    readonly stop: { cancelled: boolean };
  }
  const kept = new Map<string, Kept>();
  const begin = (scenario: Scenario, key: string): Kept => {
    const listeners = new Set<(heard: Heard) => void>();
    const stop = { cancelled: false };
    const answer = work(
      scenario,
      heard => listeners.forEach(hear => hear(heard)),
      paceFor(() => stop.cancelled),
    );
    answer.catch(() => {
      // A failed download may work the next time.
      if (kept.get(key)?.answer === answer) {
        kept.delete(key);
      }
    });
    return { answer, listeners, stop };
  };
  const ask = (scenario: Scenario, hear?: (heard: Heard) => void): Promise<T> => {
    const key = JSON.stringify(scenario);
    const one = kept.get(key) ?? begin(scenario, key);
    // The last one asked for is the last one to go.
    kept.delete(key);
    kept.set(key, one);
    const [oldest] = kept.keys();
    if (kept.size > most && oldest !== undefined) {
      kept.delete(oldest);
    }
    if (hear !== undefined) {
      one.listeners.add(hear);
    }
    return one.answer;
  };
  /** The work stops at its next pause, and the next call begins again. */
  const forget = (key: string): void => {
    const one = kept.get(key);
    if (one !== undefined) {
      one.stop.cancelled = true;
      kept.delete(key);
    }
  };
  return Object.assign(ask, { forget });
}

export function createHost(load: Load): Host {
  const library = openLibrary(load);
  /** The strengths of every draw of the world, the same for every scenario. */
  let worldDraws: ReturnType<typeof worldDrawsOf> | undefined;
  const linked = keepLast<LinkedWorld, Progress | WorldRun>(async (scenario, tell, pace) => {
    const [effects, countries] = await Promise.all([library.effects(), library.all()]);
    return runWorldPaced(
      scenario,
      countries,
      (country, own, abroad) => beginRun(country, own, effects, TAXONOMY, abroad),
      tell,
      pace,
      tell,
    );
  });
  const world = (scenario: Scenario, report?: Report, onPart?: OnPart): Promise<WorldRun> =>
    linked(scenario, heard => ('countries' in heard ? onPart?.(heard) : report?.(heard))).then(
      ({ world: all }) => all,
    );
  const run = keepLast(async (scenario, report, pace): Promise<Run> => {
    if (scenario.where === WORLD) {
      return (await world(scenario, report)).total;
    }
    const [country, effects] = await Promise.all([
      library.country(scenario.where),
      library.effects(),
    ]);
    return simulatePaced(country, scenario, effects, TAXONOMY, report, pace);
  }, 2);
  const ranged = keepLast(async (scenario: Scenario): Promise<RangeWork> => {
    const [country, effects, ties] = await Promise.all([
      library.country(scenario.where),
      library.effects(),
      library.ties(),
    ]);
    return beginRange(
      country,
      scenario,
      effects,
      records => simulateForRange(country, scenario, records, TAXONOMY),
      tiesFrom(ties),
    );
  });
  const compared = keepLast(async (other: Scenario) => {
    const [country, effects, ties] = await Promise.all([
      library.country(other.where),
      library.effects(),
      library.ties(),
    ]);
    const begin = differencesFrom(
      country,
      other,
      effects,
      (scenario, records) => simulateForRange(country, scenario, records, TAXONOMY),
      tiesFrom(ties),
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
          simulateForRange(country, { ...scenario, where: country.iso3 }, records, TAXONOMY),
        ),
      );
      contrasted = { key, work };
      work.catch(() => (contrasted = undefined));
    }
    return contrasted.work;
  };
  const runInWorld = async (scenario: Scenario, iso3: string, report?: Report): Promise<Run> => {
    const { world: all, abroad } = await linked(
      scenario,
      heard => 'countries' in heard || report?.(heard),
    );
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
    worldDraw: async (scenario, k) => {
      const [effects, countries, ties] = await Promise.all([
        library.effects(),
        library.all(),
        library.ties(),
      ]);
      worldDraws ??= worldDrawsOf(countries, effects, WORLD_DRAWS, tiesFrom(ties));
      const draw = worldDraws;
      const { world: all } = await runWorldPaced(
        scenario,
        countries,
        (country, own, abroad) => beginRun(country, own, draw(k, country), TAXONOMY, abroad),
        () => undefined,
        paceFor(() => false),
      );
      return roughSeriesOf(all.total);
    },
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
    cancel: scenario => {
      const key = JSON.stringify(scenario);
      run.forget(key);
      linked.forget(key);
    },
    effects: async () => {
      const [effects, file] = await Promise.all([library.effects(), library.sources()]);
      return effects.map(effect => withSources(effect, file));
    },
    priceCrises: async () => {
      const [effects, episodes, file] = await Promise.all([
        library.effects(),
        library.episodes(),
        library.sources(),
      ]);
      return Promise.all(
        PRICE_SLUMPS.map(async slump => {
          const [country, records] = await Promise.all([
            library.country(slump.iso3),
            library.records(slump.iso3),
          ]);
          return comparePrices(country, slump, episodes, effects, { records, library: file });
        }),
      );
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
