type Cells = Readonly<Record<string, string | undefined>>;
/** What tells the records of a name apart, by the columns that do. */
export type Entry = Readonly<Record<string, readonly string[] | Readonly<Record<string, string>>>>;
export function partOf(entry?: Entry): (cells: Cells) => boolean;
export function partsAfter(
  parts: Readonly<Record<string, Entry>>,
  tables: ReadonlyMap<string, readonly Cells[]>,
  all: readonly Cells[],
  numberOf: (cells: Cells) => string,
): Record<string, Entry>;
export type MayBeOf = (cells: Cells, person: string) => boolean | undefined;
export function enteredBy(
  parts: Readonly<Record<string, Entry>>,
  entered: Readonly<Record<string, readonly string[]>>,
): MayBeOf;
export function ownLooks(given: {
  readonly numbers: readonly Cells[];
  readonly looks: readonly Cells[];
  readonly mayBeOf: MayBeOf;
  readonly numberOf: (cells: Cells) => string;
}): (look: Cells) => boolean;
