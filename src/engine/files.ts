/** The shape of the files in public/data that scripts/build-data writes and the worker loads. */
import type {
  CheckRecord,
  Confidence,
  Country,
  EffectRecord,
  Fact,
  FactStep,
  IndicatorId,
  Iso3,
  MethodRecord,
  EquationRecord,
  OwnRange,
  PublishedRange,
  Quality,
  SourceRecord,
} from '../contract';

/** Value, year, quality, and what was counted where that isn't what the name says. */
export type PackedFact = readonly [
  value: number,
  year: number,
  quality: Quality,
  counts?: Fact['counts'],
];

/** country/ISO.json: all facts of one country. */
export type CountryFile = Readonly<Record<string, PackedFact>>;

/** country/all.json: the same for every country that can run, in one file, for a run of the whole world. */
export type AllCountriesFile = Readonly<Record<Iso3, CountryFile>>;
export const ALL_COUNTRIES = 'country/all.json';

/** One entry of countries.json, with its summary facts. */
export interface PackedCountry extends Omit<Country, 'facts'> {
  readonly facts: CountryFile;
}

export interface PackedCheck extends Pick<
  CheckRecord,
  | 'check'
  | 'result'
  | 'secondYear'
  | 'comparedValue'
  | 'seenValue'
  | 'seenYear'
  | 'differencePct'
  | 'note'
  | 'own'
> {
  /** ID of the second source. */
  readonly source?: string;
  readonly value?: number;
  readonly by: string;
  readonly on: string;
}

/** records/ISO.json: where each fact of a country comes from. Loaded when someone opens an (i). */
export interface PackedRecord {
  readonly working?: readonly FactStep[];
  readonly source: string;
  readonly locator: string;
  readonly method?: string;
  readonly note: string;
  readonly checks: readonly PackedCheck[];
  /** `source` is an ID, only where it isn't that of the number. */
  readonly error?: PublishedRange & { readonly source?: string };
  readonly range?: OwnRange;
}

/** One entry of episodes.json: a record of a real crisis. */
export interface PackedEpisode extends PackedRecord {
  readonly iso3: string;
  readonly indicator: string;
  readonly year: number;
  readonly value: number;
  readonly quality: Quality;
}

/** crisis-kinds.json: the kinds of business of the last year before a crisis. Only tests read it, the app never does. */
export interface PackedKind {
  readonly iso3: string;
  readonly indicator: IndicatorId;
  readonly category: string;
  readonly year: number;
  readonly value: number;
  readonly quality: Quality;
}

/** library.json: every source and method by ID. */
export interface LibraryFile {
  readonly sources: Readonly<Record<string, SourceRecord>>;
  readonly methods: Readonly<Record<string, MethodRecord>>;
  /** The rules of docs/model/equations.md by label. Absent in older files. */
  readonly equations?: Readonly<Record<string, EquationRecord>>;
}

/** An effect as effects.json holds it: with the IDs of its sources. */
export interface PackedEffect extends Omit<EffectRecord, 'sources'> {
  readonly sources: readonly string[];
}

/** IDs in one field of a CSV file, separated by | or ;. */
export function listOf(text = ''): string[] {
  return text
    .split(/[|;]/)
    .map(part => part.trim())
    .filter(part => part !== '');
}

/** Reads a row of model/effects. */
export function toEffect(row: Readonly<Record<string, string>>): PackedEffect {
  const text = (column: string): string => row[column] ?? '';
  return {
    id: text('effect_id'),
    cause: text('cause'),
    outcome: text('outcome'),
    form: text('form'),
    default: Number(text('default')),
    low: Number(text('low')),
    high: Number(text('high')),
    unit: text('unit'),
    lagMonths: Number(text('lag_months')),
    appliesTo: text('applies_to'),
    sources: listOf(text('source_ids')),
    locator: text('locator'),
    confidence: text('confidence') as Confidence,
    note: text('note'),
  };
}
