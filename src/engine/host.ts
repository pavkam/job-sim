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
import { storyBuyers, type SavedStory } from './storyBuyers';
import type { Abroad } from './model/simulation';
import { keepLast } from './keepLast';
import { paceFor } from './pace';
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

export function createHost(load: Load, saved?: SavedStory): Host {
  const library = openLibrary(load);
  const buyers = storyBuyers(library, saved);
  // A quick result, a saved story and the finished world can coexist. Keep the actual inputs of each
  // result until it is evicted. Looking up the latest buyers on a later click could change the answer.
  const heardBy = new WeakMap<Run, Abroad>();
  /** The strengths of every draw of the world, the same for every scenario. */
  let worldDraws: ReturnType<typeof worldDrawsOf> | undefined;
  const linked = keepLast<LinkedWorld, Progress | WorldRun>(async (scenario, tell, pace) => {
    const [effects, countries] = await Promise.all([library.effects(), library.all()]);
    await pace(0);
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
    await pace(0);
    if (!scenario.buyers) {
      return simulatePaced(country, scenario, effects, TAXONOMY, report, pace);
    }
    const heard = await buyers.of(scenario, report, pace);
    await pace(0);
    const result = await simulatePaced(
      country,
      { ...scenario, buyers: heard.buyers },
      effects,
      TAXONOMY,
      () => undefined,
      pace,
      heard.abroad,
    );
    if (heard.abroad) {
      heardBy.set(result, heard.abroad);
    }
    return result;
  }, 5);
  const ranged = keepLast(async (scenario: Scenario): Promise<RangeWork> => {
    const [country, effects, ties] = await Promise.all([
      library.country(scenario.where),
      library.effects(),
      library.ties(),
    ]);
    const { abroad } = await buyers.of(scenario);
    return beginRange(
      country,
      scenario,
      effects,
      records => simulate(country, scenario, records, TAXONOMY, abroad),
      tiesFrom(ties),
    );
  });
  const compared = keepLast(async (other: Scenario) => {
    const [country, effects, ties] = await Promise.all([
      library.country(other.where),
      library.effects(),
      library.ties(),
    ]);
    const foreign = new Map<string, Abroad | undefined>();
    foreign.set(JSON.stringify(other), (await buyers.of(other)).abroad);
    const begin = differencesFrom(
      country,
      other,
      effects,
      (scenario, records) =>
        simulateForRange(
          country,
          scenario,
          records,
          TAXONOMY,
          foreign.get(JSON.stringify(scenario)),
        ),
      tiesFrom(ties),
    );
    const works = new Map<string, DifferenceWork>();
    return async (scenario: Scenario): Promise<DifferenceWork> => {
      const key = JSON.stringify(scenario);
      if (!foreign.has(key)) {
        foreign.set(key, (await buyers.of(scenario)).abroad);
      }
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
        buyers.of(scenario),
        buyers.of({ ...scenario, where: other }),
      ]).then(([here, there, effects, home, away]) =>
        beginContrast(here, there, effects, (country, records) =>
          simulateForRange(
            country,
            { ...scenario, where: country.iso3 },
            records,
            TAXONOMY,
            country.iso3 === other ? away.abroad : home.abroad,
          ),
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
    const inputs = abroad.get(iso3);
    const result = simulate(country, scenarioIn(scenario, iso3), effects, TAXONOMY, inputs);
    if (inputs) {
      heardBy.set(result, inputs);
    }
    return result;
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
      return other.where === WORLD ? undefined : (await (await compared(other))(scenario)).next();
    },
    contrastPart: async (scenario, other) =>
      [scenario.where, other].includes(WORLD)
        ? undefined
        : (await contrastOf(scenario, other)).next(),
    world,
    runInWorld,
    cancel: scenario => {
      const key = JSON.stringify(scenario);
      buyers.forget(key);
      ranged.forget(key);
      compared.forget(key);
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
      const explanation = explainRun(country, result, question, effects, sources);
      if (
        !question.calculation ||
        explanation.traced ||
        explanation.value === undefined ||
        question.month < 0 ||
        question.month > result.months
      ) {
        return explanation;
      }
      const { figure, month } = question;
      try {
        const { describe } = await import('./trace/describe');
        const abroad = heardBy.get(result);
        const context =
          iso3 === WORLD || inWorld !== undefined || result.scenario.buyers === 'world';
        const noted =
          iso3 === WORLD
            ? { result, named: new Map<never, never>() }
            : (await import('./trace/replay')).replay(
                {
                  country,
                  scenario: result.scenario,
                  effects,
                  taxonomy: TAXONOMY,
                  abroad,
                },
                month,
                figure.of === 'earn',
              );
        const calculation = describe(
          noted.result,
          figure,
          month,
          explanation,
          noted.named,
          context,
        );
        if (calculation) {
          return { ...explanation, calculation };
        }
      } catch {
        // A missing offline chunk must not hide the original figure, its causes or the sources.
        return {
          ...explanation,
          limits: [
            explanation.limits,
            'The monthly calculation could not be loaded. The original result is shown.',
          ]
            .filter(Boolean)
            .join(' '),
        };
      }
      return explanation;
    },
  };
}
