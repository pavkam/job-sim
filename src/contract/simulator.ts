/** The only way the interface talks to data and engine. `createSimulator` in src/engine/client.ts makes one. */
import type { Country, Taxonomy } from './country';
import type { GroupId, Iso3, NodeId } from './ids';
import type { MetricId } from './metrics';
import type { CrisisComparison, PriceCrisis } from './comparison';
import type { Contrast } from './contrast';
import type {
  EffectRecord,
  EquationRecord,
  FactKey,
  FactRecord,
  FormulaPart,
  MathNode,
  Quality,
  Unit,
} from './provenance';
import type { DifferenceRanges, Ranges } from './range';
import type { CauseShare, KindLine, Run, WorldRun } from './run';
import type { Scenario } from './scenario';

/** How far a slow answer has come. */
export interface Progress {
  /** Of the whole answer, 0 to 1. */
  readonly part: number;
  /** What is being worked through now: the months of the run, the countries of the world after its months, or the draws of a range. */
  readonly doing: 'months' | 'countries' | 'draws';
  /** How many of those are done, and how many there are. */
  readonly done: number;
  readonly of: number;
}

export interface Simulator {
  taxonomy(): Promise<Taxonomy>;
  /** Every country that can be simulated with its summary facts, and WORLD. */
  countries(): Promise<readonly Country[]>;
  /** One country, or WORLD, with all its facts. Also places with `cannotRun`. */
  country(iso3: Iso3): Promise<Country>;
  /**
   * Call it as often as you like while someone drags. One run is computed at a time and only the newest call waits behind
   * it: a call that a newer one replaces while it waits resolves to undefined. So results keep coming during a drag, in order.
   */
  run(scenario: Scenario, onProgress?: (progress: Progress) => void): Promise<Run | undefined>;
  /**
   * How far the lines of `run(scenario)` may be off. Takes a few seconds in small pieces, which wait while anything else is asked
   * for, so a drag stays fast. Undefined when a newer range was asked for, and for WORLD on a phone or
   * a computer with few cores. For WORLD it is a rough one, see `Ranges.rough`.
   */
  range(scenario: Scenario): Promise<Ranges | undefined>;
  /**
   * How sure the difference between two runs of one country is, such as the same shock with and without a policy. Ask for as many
   * scenarios against the same `other` as you like, they are answered in turn and share its runs. Undefined once a call with a
   * different `other` came, and for WORLD. Waits behind everything else, like `range`.
   */
  rangeOfDifference(scenario: Scenario, other: Scenario): Promise<DifferenceRanges | undefined>;
  /**
   * Why the same shock hits `scenario.where` harder than another country, or less. Holds every month, so ask once per scenario and
   * read it with `contrastAt`, also while playing. Waits behind everything else, like `range`. Undefined once a newer call came, and
   * for WORLD.
   */
  contrast(scenario: Scenario, other: Iso3): Promise<Contrast | undefined>;
  /** Every country at once, with trade between them. If `scenario.where` is one country, only that one is hit directly. */
  world(
    scenario: Scenario,
    /** Told now and then how far the work is. Equal calls share one answer and all hear it. Not told when the answer is already there or another scenario was asked for. */
    onProgress?: (progress: Progress) => void,
    /**
     * Hears the months that are done, long before the last one is. Each time it is a shorter run whose numbers no longer change:
     * `total.months` is its last month, all arrays end there, and `total.scenario` is the whole one. Who asks later hears the
     * newest one at once. Not told once the whole run is there.
     */
    onPart?: (world: WorldRun) => void,
  ): Promise<WorldRun | undefined>;
  /** The full run of one country inside `world(scenario)`. Undefined when it was cancelled. Told how far the world is, if it has to run. */
  runInWorld(
    scenario: Scenario,
    iso3: Iso3,
    onProgress?: (progress: Progress) => void,
  ): Promise<Run | undefined>;
  /**
   * Nobody waits any more for `run`, `world` or `runInWorld` of this scenario: each call that waits for it resolves to undefined
   * at once, and the next call of the same scenario starts it again. The worker stops the work it began at its next pause, a few
   * hundredths of a second later.
   */
  cancel(scenario: Scenario): void;
  /** Everything behind a number, for the (i). Loaded only when asked. */
  explain(question: Question): Promise<Explanation>;
  /** Every effect in use, with its range and sources. Our own rules have the source `team_model`. */
  effects(): Promise<readonly EffectRecord[]>;
  /** The model against real crises. Takes a second or two the first time, so ask only where it is shown. */
  comparison(): Promise<readonly CrisisComparison[]>;
  /** How prices alone do against real crises. */
  priceCrises(): Promise<readonly PriceCrisis[]>;
  dispose(): void;
}

/** A number, chart or table on screen that someone opens the (i) of. */
export type Question =
  /** One fact or, for a chart or a table, all facts in it. */
  | { readonly kind: 'facts'; readonly iso3: Iso3; readonly keys: readonly FactKey[] }
  /** A number out of a run at a month. `inWorld` when it is shown as part of a world run. */
  | {
      readonly kind: 'simulated';
      /** Replay just the figure the reader opened. Other questions may follow many causes or collect records. */
      readonly calculation?: true;
      readonly scenario: Scenario;
      readonly inWorld?: Iso3;
      readonly month: number;
      readonly figure: SimulatedFigure;
    };

export type SimulatedFigure =
  | { readonly of: 'metric'; readonly id: MetricId }
  | { readonly of: 'people'; readonly id: NodeId }
  | { readonly of: 'pay'; readonly id: GroupId }
  /** How many times as much the highest fifth of the people gets as the lowest: `fifthsRatio`. */
  | { readonly of: 'gap'; readonly id: 'fifths' }
  /**
   * Prices and the central bank's rate, in `run.money`, and what one kind of thing costs, in `run.money.kinds`. Only where they are
   * there.
   */
  | { readonly of: 'money'; readonly id: 'priceLevel' | 'policyRate' | KindLine }
  /** What people at work earn, and who is poor, in `run.earn`. Only for one country, and only where it is there. */
  | {
      readonly of: 'earn';
      readonly id: 'medianPay' | 'topTenthPay' | 'povertyLine' | 'belowPovertyLine';
    }
  | { readonly of: 'occupation' | 'sectorSales' | 'sectorPeople'; readonly id: string }
  /** Sales of the cheap or the dear places of one kind of business, SectorSeries.tiers. */
  | { readonly of: 'cheapPlaces' | 'dearPlaces'; readonly id: string };

export interface ExplanationStep {
  /** Plain words. */
  readonly text: string;
  readonly formula?: string;
  /** The formula as maths, where the data build made it. The plain formula stays what is read aloud. */
  readonly formulaMath?: MathNode;
  /** What each part of the formula means. */
  readonly where?: readonly FormulaPart[];
  /** The formula again with the numbers in, for one record where several used it. */
  readonly numbers?: {
    readonly math: MathNode;
    readonly values: Readonly<Record<string, { readonly value: number; readonly unit: Unit }>>;
    /** The record the numbers are of, where the step stands for several: "Farming and fishing". */
    readonly of?: string;
  };
  readonly value?: number;
  readonly unit?: Unit;
  /** The value stands by itself. The others between the first and the last step are changes. */
  readonly whole?: true;
}

/** How a number was worked out before a run, read back from the number itself. */
export interface Traced {
  /** Recomputed with one comparable source changed at a time. Separate from the publisher's stated error. */
  readonly alternatives?: readonly {
    readonly label: string;
    readonly publisher: string;
    readonly value: number;
    readonly unit: Unit;
    readonly result: number;
  }[];
  /** What was worked out on the way, each after what it needs. The number itself is last. */
  readonly steps: readonly {
    /** What it is. It stands under this name in the formulas after it. */
    readonly name: string;
    /** "Everyone × share aged 65 and over" */
    readonly formula: string;
    /** The same with ⟨name⟩ where the amount of that name belongs. */
    readonly numbers: string;
  }[];
  /** All of it in one formula, with ⟨name⟩ where a number belongs that it began with. */
  readonly whole: { readonly text: string; readonly math: MathNode };
  /** What was worked out and what it began with, by name. */
  readonly amounts: Readonly<Record<string, { readonly value: number; readonly unit: Unit }>>;
  /** One standard error, in the unit of the number, from all inputs that state theirs: about two times in three it is no further off. */
  readonly error: number;
  /** How many numbers it began with, and how many of them state no error. With any of those the true error is larger. */
  readonly inputs: number;
  readonly withoutError: number;
}

export interface CalculationTerm {
  /** Present only for an operand read directly from this country's data. */
  readonly fact?: FactKey;
  readonly name: string;
  readonly value: number;
  readonly unit: Unit;
}

export interface CalculationStep extends CalculationTerm {
  /** Plain arithmetic symbols and indexes into the terms, in evaluation order. */
  readonly formula: readonly (string | number)[];
  readonly terms: readonly CalculationTerm[];
  readonly rule?: string;
}

export interface Calculation {
  readonly month: number;
  readonly steps: readonly CalculationStep[];
  readonly note: string;
  readonly world?: boolean;
  /** A particular group's tax shows how the brackets feed into the sum over all workers. */
  readonly example?: CalculationStep;
}

export interface Explanation {
  readonly calculation?: Calculation;
  readonly title: string;
  /** What this number is, in plain words. */
  readonly what: string;
  /** Absent for a chart or a table with several values. */
  readonly value?: number;
  readonly unit?: Unit;
  /** Where the number itself is too unsure to stand alone, as with unrest: both ends of what it can be. */
  readonly between?: { readonly low: number; readonly high: number };
  /** The weakest quality among the records used, or 'simulated' for a number out of a run. */
  readonly quality: Quality | 'simulated';
  /** The calculation, step by step. */
  readonly steps: readonly ExplanationStep[];
  readonly facts: readonly FactRecord[];
  /** The effects that drove it, with their ranges. */
  readonly effects: readonly EffectRecord[];
  readonly causes: readonly CauseShare[];
  /** What the number can't tell. */
  readonly limits: string;
  /** The rules of the model that make this number what it is, as maths. */
  readonly equations?: readonly EquationRecord[];
  /** For a number that was worked out before the run and stands still in it. */
  readonly traced?: Traced;
}
