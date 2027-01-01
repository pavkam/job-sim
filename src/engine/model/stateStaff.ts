/**
 * Whom the state employs, when it buys less. What the state makes itself is counted by what it costs, so a dollar less for its schools is a
 * dollar less for those who work there: their jobs go one for one. What it buys from others are customers of companies, and there jobs follow
 * sales as everywhere. See docs/model/work.md.
 */
import { factOf, type Country, type Taxonomy } from '../../contract';
import { readFacts } from './readFacts';
import type { Start } from './start';

/** Its offices, police and army live from its budget by what they are, whoever employs the people there. */
const ITS_OFFICES = 'public_admin';
/** Kinds that it runs beside others, with the section that says which part of the people there it employs. */
const BESIDE_OTHERS: Readonly<Record<string, string>> = {
  education: 'P',
  health: 'Q',
  social_care: 'Q',
};
const EMPLOYED = 'state_employed_by_isic';

/**
 * The sections for which nobody has counted whom the state employs. There all of the staff is taken as a company's, as nothing better is known,
 * until research has filled the fact.
 */
export const stateStaffLacks = (country: Country): string[] =>
  [...new Set(Object.values(BESIDE_OTHERS))].filter(
    section => factOf(country, EMPLOYED, section) === undefined,
  );

/** Of each kind of business, the part that the state makes with its own staff. Never more than what it buys there. */
export function madeByState(
  country: Country,
  { sectors }: Pick<Taxonomy, 'sectors'>,
  { byState, stateBuys }: Pick<Start['sectors'], 'byState' | 'stateBuys'>,
  inputs = readFacts(country),
): Float64Array {
  return Float64Array.from(sectors, ({ id }, s) => {
    const section = BESIDE_OTHERS[id];
    const counted = section === undefined ? 0 : inputs.or(0, EMPLOYED, section);
    const employs = id === ITS_OFFICES ? 1 : counted;
    // If the state bought nothing at all, sales would fall by `byState`.
    return stateBuys > 0 ? Math.min(employs, byState[s]!) : 0;
  });
}

export type StateStaff = ReturnType<typeof beginStateStaff>;

/**
 * Remembers, month by month, by how much the state cut its own staff's work in each kind. `madeBy` is asked only once the state buys more or
 * less, so that a story in which it doesn't names no fact that it never used.
 */
export function beginStateStaff(madeBy: () => ArrayLike<number>, months: number) {
  const cuts = new Float64Array(months + 1);
  let last = 0;
  let made: ArrayLike<number> | undefined;
  return {
    /** Of all that the state buys, the part that it doesn't this month. Below 0 where it buys more. */
    cut(month: number, part: number): void {
      cuts[month] = part;
      last = month;
    },
    /** Of all that a kind makes, what the state's own staff there makes less. Without a month the last one that is known. */
    less(sector: number, month = last): number {
      const cut = cuts[month]!;
      return cut === 0 ? 0 : (made ??= madeBy())[sector]! * cut;
    },
  };
}

/**
 * The part of its jobs that a kind loses on top of what follows from its sales at the usual `strength`, where the state's own staff makes
 * `less`: theirs go one for one, and the usual strength has counted a part of them already. Below 0 where the state hires.
 */
export const alsoGone = (strength: number, less: number): number => (1 - strength) * less;
