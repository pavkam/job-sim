/** The household tables of the ILO, kept apart by survey and year, with the marks it puts on numbers. docs/research/household_comparison.md */
export interface Cell {
  readonly value: number;
  /** What the ILO says of this number: U is unreliable, B a break in the series. Empty where it says nothing. */
  readonly status: string;
}
/** One survey in one year. Two of them are never mixed. */
export interface Edition {
  readonly iso3: string;
  /** Such as BA:7423. Another number is another survey. */
  readonly survey: string;
  readonly year: number;
  /** People aged 25 to 54 in thousands, by kind of household. TOTAL is all of them. */
  readonly people: Readonly<Record<string, Cell>>;
  /** The part of them at work, by sex and kind, as in women|K. */
  readonly atWork: Readonly<Record<string, Cell>>;
}
export const KINDS = {
  O: 'alone',
  C: 'couple',
  K: 'couple_children',
  L: 'parent_alone',
  E: 'wider',
} as const;
const SEX: Readonly<Record<string, string>> = { SEX_F: 'women', SEX_M: 'men', SEX_T: 'all' };
export type Row = Readonly<Record<string, string>>;

const placeOf = (row: Row): string => (row.ref_area === 'KOS' ? 'XKX' : row.ref_area!);
const kindOf = (row: Row): string => row.classif1!.replace('HHT_AGGREGATE_', '');

/** A row without a number still says something: the ILO withheld it, mostly because too few were asked. So it isn't here, and nothing stands in for it. */
export function editionsOf(people: Iterable<Row>, atWork: Iterable<Row>): Edition[] {
  const out = new Map<
    string,
    {
      iso3: string;
      survey: string;
      year: number;
      people: Record<string, Cell>;
      atWork: Record<string, Cell>;
    }
  >();
  const into = (row: Row) => {
    const key = [placeOf(row), row.source, row.time].join('|');
    const found = out.get(key) ?? {
      iso3: placeOf(row),
      survey: row.source!,
      year: Number(row.time),
      people: {},
      atWork: {},
    };
    out.set(key, found);
    return found;
  };
  for (const row of people) {
    if (row.obs_value !== '') {
      into(row).people[kindOf(row)] = {
        value: Number(row.obs_value),
        status: row.obs_status ?? '',
      };
    }
  }
  for (const row of atWork) {
    const sex = SEX[row.sex!];
    if (row.obs_value !== '' && row.classif2 === 'CHL_AGET6_TOTAL' && sex) {
      into(row).atWork[`${sex}|${kindOf(row)}`] = {
        value: Number(row.obs_value) / 100,
        status: row.obs_status ?? '',
      };
    }
  }
  return [...out.values()];
}

const NEEDED = ['women|K', 'men|K', 'women|C', 'men|C', 'all|O', 'all|L', 'all|E'];
/**
 * Whether an edition tells people apart by who they live with. Norway's puts everybody alone, and Finland's last one shows no couples with
 * children, so neither says anything here.
 */
export function usable({ people, atWork }: Edition): boolean {
  const of = (kind: string): number => people[kind]?.value ?? 0;
  return (
    Object.keys(KINDS).every(kind => of(kind) > 0) &&
    of('O') + of('C') + of('K') > 0.1 * of('TOTAL') &&
    NEEDED.every(key => (atWork[key]?.value ?? 0) > 0)
  );
}

/**
 * The newest edition, and the fullest one of the years before it, from the same survey or another. The older one is for a comparison that says
 * its year. It never fills a gap in the newer one.
 */
export function editionsFor(
  all: readonly Edition[],
  iso3: string,
): { now?: Edition; before?: Edition } {
  const good = all
    .filter(one => one.iso3 === iso3 && usable(one))
    .sort((a, b) => b.year - a.year || (a.survey < b.survey ? 1 : -1));
  const now = good[0];
  const covered = (one: Edition): number => one.people.TOTAL?.value ?? 0;
  const before = good
    .filter(({ year }) => now && year < now.year)
    .sort((a, b) => covered(b) - covered(a))[0];
  return { ...(now && { now }), ...(before && { before }) };
}
/** How much fewer people an edition stands for than an earlier one, as a part of the earlier one. */
export const coverageLost = (now: Edition, before: Edition): number =>
  1 - (now.people.TOTAL?.value ?? 0) / (before.people.TOTAL?.value ?? NaN);
/** Above this we take it that something other than the country changed. Our own line, not the ILO's. */
const HALF = 0.5;
/** What to say beside every number of a country whose newest edition stands for far fewer people. Empty where it doesn't. */
export function breakOf(now: Edition, before: Edition | undefined): string {
  if (!before || !(coverageLost(now, before) > HALF)) {
    return '';
  }
  const people = ({ people: { TOTAL } }: Edition): string =>
    `${Math.round(TOTAL!.value * 1000).toLocaleString('en-US')} people`;
  return `Handle with care: this edition (${now.survey}, ${now.year}) stands for ${people(now)}, the one of ${before.year} (${before.survey}) for ${people(before)}. We don't know why`;
}
export const markOf = (cell: Cell | undefined): string =>
  cell?.status === 'U' ? 'The ILO marks it as unreliable (U)' : '';
