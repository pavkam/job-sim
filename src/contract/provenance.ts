/**
 * Where numbers come from. Mirrors the CSV files described in AGENTS.md, Data rules.
 * The app loads values with their quality; the full records below are fetched only when someone opens an (i).
 */
import type { Iso3 } from './ids';

/** measured: published for that country. modelled: a publisher's own estimate. estimated: ours, by a stated method. */
export type Quality = 'measured' | 'modelled' | 'estimated';

/** Result of the second check. 'unchecked' only occurs until model/checks has something on the record. */
export type CheckResult =
  'agrees' | 'differs_explained' | 'differs_open' | 'no_second_source' | 'unchecked';

/** `indicator` or `indicator:category`. Two-part categories are joined by `|`, as in `income_source_by_band:d1|wages`. */
export type FactKey = string;

/** One number as the app loads it. Enough to show it and to mark an estimate in place. */
export interface Fact {
  readonly value: number;
  readonly year: number;
  readonly quality: Quality;
  /** Set where the survey counted what people spend, not what they get. Spending is shared more evenly, so the two can't be compared. */
  /** Or lowered: a published count that we made smaller, so that it fits into the whole it is a part of. */
  readonly counts?: 'spending' | 'lowered';
}

export interface SourceRecord {
  readonly id: string;
  readonly title: string;
  readonly publisher: string;
  readonly url: string;
  /** Day it was read, as YYYY-MM-DD. */
  readonly accessed: string;
  readonly licence: string;
}

/** A MathML element as [tag, attributes, ...children], or text. Built from model/methods.ts, drawn by React. */
export type MathNode = string | readonly [string, Readonly<Record<string, string>>, ...MathNode[]];

export interface MethodRecord {
  readonly id: string;
  readonly title: string;
  /** Plain words, shown in the app. A blank line begins a paragraph, a first line of its own is its title. */
  readonly explanation: string;
  readonly formula: string;
  /** Indicators or effect IDs that went in. */
  readonly inputs: readonly string[];
  /** The formula as MathML, made from model/methods.ts when the data is built. The plain formula stays what is read aloud. */
  readonly formulaMath?: MathNode;
  /** What each part of the formula means, where its name isn't plain. */
  readonly where?: readonly FormulaPart[];
  /** A second line with the numbers in: each \text{⟨X⟩} stands for a value, which `values` says where to find. */
  readonly numbersMath?: MathNode;
  readonly values?: readonly NumberSource[];
}

/** Where the number for a placeholder of a formula comes from. */
export interface NumberSource {
  readonly symbol: string;
  /** A fact key, with {category} for the category of the record shown. */
  readonly key?: string;
  /** Or a sum over all categories of one indicator times another. */
  readonly sum?: readonly [string, string];
}

/** What a part of a formula means. */
export interface FormulaPart {
  /** In plain characters, as it is read aloud. */
  readonly name: string;
  readonly what: string;
  /** The name as maths, where it has an index or a Greek letter. */
  readonly math?: MathNode;
}

/** A rule of the model as maths, read from docs/model/equations.md when the data is built. */
export interface EquationRecord {
  /** As on that page: C4. */
  readonly label: string;
  /** "Unemployment is out of work over the workforce". */
  readonly title: string;
  /** The rule in plain characters, read aloud. */
  readonly spoken: string;
  readonly math: MathNode;
  readonly where: readonly FormulaPart[];
}

export interface CheckRecord {
  /** source_reread: a published number read again. recalculated: one of ours worked out again from its method and inputs. */
  readonly check: 'second_source' | 'total' | 'range' | 'source_reread' | 'recalculated';
  readonly result: CheckResult;
  readonly secondSource?: SourceRecord;
  readonly secondValue?: number;
  /** The year of the second value, where it isn't the year of the record. */
  readonly secondYear?: number;
  /** Our number that it was compared with, in our unit, where it isn't the value of the record: ours of that other year. */
  readonly comparedValue?: number;
  /** Our number when somebody looked, only where it is another one now: then the check no longer holds and counts for nothing. */
  readonly seenValue?: number;
  /** Observation year behind a superseded value. */
  readonly seenYear?: number;
  readonly differencePct?: number;
  /** Done by the person who entered the number, so it is no second pair of eyes. */
  readonly own?: true;
  readonly checkedBy: string;
  readonly checkedOn: string;
  readonly note: string;
}

/** What a publisher says about how far off its number may be, in the unit of the number. */
export interface PublishedRange {
  readonly low: number;
  readonly high: number;
  /** In how many of all cases the truth lies between them. */
  readonly covers: 0.9 | 0.95 | 0.99;
  /** Exact place in the source. */
  readonly locator: string;
}

/** Between which two ends we think an estimate of ours lies, in the unit of the number. Never to be shown as a publisher's. */
export interface OwnRange {
  readonly low: number;
  readonly high: number;
  /** Where the two ends come from. */
  readonly why: string;
}

export interface StepReference {
  readonly title: string;
  readonly url: string;
  readonly at: string;
  readonly read: string;
}

/** One step of an estimate. Values and formulas use the units in which it was worked out. */
export interface FactStep {
  readonly countries?: readonly string[];
  readonly number: number;
  readonly name: string;
  readonly kind: 'statistic' | 'assumption' | 'definition' | 'calculated';
  readonly value: string;
  readonly error: string;
  readonly source?: StepReference;
  readonly errorSource?: StepReference;
  readonly formula?: string;
  readonly numbers?: string;
  readonly math?: { readonly formula: MathNode; readonly numbers: MathNode };
}

/** The full record behind a Fact. */
export interface FactRecord extends Fact {
  readonly working?: readonly FactStep[];
  readonly iso3: Iso3;
  readonly key: FactKey;
  readonly indicator: string;
  readonly category: string;
  readonly label: string;
  readonly unit: Unit;
  readonly source?: SourceRecord;
  /** Exact place in the source: indicator code, table, page. */
  readonly locator: string;
  readonly method?: MethodRecord;
  readonly checks: readonly CheckRecord[];
  readonly note: string;
  /** Only where the publisher states it. Where the range has a source of its own, that is given too. */
  readonly error?: PublishedRange & { readonly source?: SourceRecord };
  /** Only for an estimate, where we say how far off it may be. */
  readonly range?: OwnRange;
}

export type Confidence = 'high' | 'medium' | 'low';

/** One row of model/effects: how strongly one thing moves another. */
export interface EffectRecord {
  readonly id: string;
  readonly cause: string;
  readonly outcome: string;
  /** How the number is used: elasticity, points per point, monthly rate, ratio, share. */
  readonly form: string;
  readonly default: number;
  readonly low: number;
  readonly high: number;
  readonly unit: string;
  readonly lagMonths: number;
  readonly appliesTo: string;
  readonly sources: readonly SourceRecord[];
  readonly locator: string;
  readonly confidence: Confidence;
  readonly note: string;
  /** The study is about other countries than the one asked about. Say so beside it. Only set in explanations. */
  readonly borrowed?: true;
}

/**
 * Units are always whole: people, not thousands; dollars, not millions; shares from 0 to 1, not percent.
 * The interface formats them.
 */
export type Unit =
  | 'people'
  | 'usd'
  | 'usd_per_year'
  | 'share'
  | 'share_of_gdp'
  | 'ratio'
  | 'index'
  | 'months'
  | 'years'
  /** A year of the calendar, such as the one in which an agreement began. */
  | 'calendar_year'
  | 'per_100k'
  | 'per_million'
  | 'per_year'
  | 'count';
