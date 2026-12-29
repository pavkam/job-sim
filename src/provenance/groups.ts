/** Many records of one kind become one entry, so that nobody has to scroll through 900 of them. */
import { INDICATORS, type FactRecord } from '../contract';
import { originName } from './plain';

export interface RecordKind {
  readonly indicator: string;
  /** "What each kind of business buys from the others" */
  readonly name: string;
  readonly records: readonly FactRecord[];
  /** "784 numbers, OECD, Supply and use tables, 2022" */
  readonly line: string;
}

/** Up to so many stand there one by one. */
export const FEW = 3;

const NAMES = new Map<string, string>(INDICATORS.map(({ id, what }) => [id, what]));

/** Where the name of a single number doesn't fit all of them. */
const TITLES: Readonly<Record<string, string>> = {
  sector_inputs: 'What each kind of business buys from the others, for each dollar it sells',
};

export function kindsOf(records: readonly FactRecord[]): RecordKind[] {
  const kinds = new Map<string, FactRecord[]>();
  for (const record of records) {
    kinds.set(record.indicator, [...(kinds.get(record.indicator) ?? []), record]);
  }
  return [...kinds].map(([indicator, of]) => ({
    indicator,
    name: TITLES[indicator] ?? NAMES.get(indicator) ?? of[0]!.label,
    records: of,
    line: lineOf(of),
  }));
}

function lineOf(records: readonly FactRecord[]): string {
  const sources = [...new Set(records.flatMap(record => originName(record) ?? []))];
  const years = records.map(({ year }) => year);
  const [first, last] = [Math.min(...years), Math.max(...years)];
  const guessed = records.filter(({ quality }) => quality === 'estimated').length;
  return [
    `${records.length} numbers`,
    ...(guessed > 0
      ? [guessed === records.length ? 'our estimates' : `${guessed} our estimates`]
      : []),
    ...sources.slice(0, 1),
    ...(sources.length > 1
      ? [`${sources.length - 1} more source${sources.length > 2 ? 's' : ''}`]
      : []),
    first === last ? String(first) : `${first} to ${last}`,
  ].join(', ');
}

/** What tells a record from the others of its kind: "Care, health and teaching". */
export function partName({ indicator, name }: RecordKind, { label }: FactRecord): string {
  const known = NAMES.get(indicator) ?? name;
  return label.startsWith(`${known}, `) ? label.slice(known.length + 2) : label;
}
