/**
 * What families and the state buy of child care in a month, and what that moves elsewhere. Child care is a part of the kind of business
 * social care. How many children come follows who is at work (needOfCare.ts), and no longer what everybody spends on social care. A dollar
 * that a family no longer pays for a place buys what families buy otherwise. A dollar that the state no longer pays stays in its budget.
 * Behind the switch `childCare`. Equations: docs/model/equations.md, "Need of child care".
 */
import type { ChildCareHere } from './childCareOf';
import { EVERYONE } from './month';
import { beginChildCare } from './needOfCare';
import type { Start } from './start';

/** Of the children with a parent at home since the start, how many stay there. No fact says it, so there are two ends. */
export const STAYS_HOME = { 'all stay home': 1, 'none stays home': 0 } as const;
export type StaysHome = keyof typeof STAYS_HOME;

export interface CareNews {
  /** People at work against the start. */
  readonly atWork: number;
  /** What is sold in social care against the start as all other spending has it. */
  readonly sold: number;
  /** How far households buy more or less of it, a part of all its sales at the start, and the state of all that it buys. */
  readonly byHouseholds: number;
  readonly byState: number;
}

export interface CareBought {
  /** What social care sells against the start, and the same weighted by the people whom each dollar pays. */
  readonly sales: number;
  readonly jobSales: number;
  /** What the other kinds of business sell more, against the start, for each of them. 0 for social care. */
  readonly others: Float64Array;
  /** What the state pays less, and what families spend on other things instead, shares of GDP at the start. */
  readonly stateKeeps: number;
  readonly familiesMove: number;
  /** Places in child care that are paid for, and children who stay at home with a parent, parts of the places at the start. */
  readonly places: number;
  readonly atHome: number;
  /** What the rest of social care sells, against its start. */
  readonly rest: number;
}

/** The rule in a run: a month at a time, and what it told. */
export interface CareInRun {
  readonly care: ChildCareHere;
  readonly sector: number;
  step(month: number, news: CareNews): CareBought;
  /** Last month: what the rest of social care sold, and the places in child care that were paid for, against the start. */
  now(): { readonly rest: number; readonly places: number };
  /** What the state kept in a month that is done, a share of GDP at the start. */
  stateKeeps(month: number): number;
  told(until: number): { readonly places: Float64Array; readonly atHome: Float64Array };
}

export function beginCareInRun(
  setup: Parameters<typeof beginCareBought>[0] & { readonly months: number },
): CareInRun {
  const bought = beginCareBought(setup);
  const places = new Float64Array(setup.months + 1).fill(1);
  const atHome = new Float64Array(setup.months + 1);
  const kept = new Float64Array(setup.months + 1);
  let last = { rest: 1, places: 1 };
  return {
    care: setup.care,
    sector: setup.sector,
    now: () => last,
    step(month, news) {
      const now = bought(news);
      last = { rest: now.rest, places: now.places };
      places[month] = now.places;
      atHome[month] = now.atHome;
      kept[month] = now.stateKeeps;
      return now;
    },
    stateKeeps: month => kept[month]!,
    told: until => ({ places: places.slice(0, until + 1), atHome: atHome.slice(0, until + 1) }),
  };
}

export function beginCareBought(setup: {
  readonly care: ChildCareHere;
  readonly staysHome: StaysHome;
  /** The place of social care among the kinds of business. */
  readonly sector: number;
  readonly start: Pick<Start, 'byBuyer' | 'gdp'> & {
    readonly sectors: Pick<Start['sectors'], 'sales' | 'behind' | 'sold'>;
  };
}): (news: CareNews) => CareBought {
  const { care, sector, start } = setup;
  const { sectors, gdp } = start;
  const need = beginChildCare({
    families: care.families,
    staysHome: STAYS_HOME[setup.staysHome],
    statePays: care.statePays,
  });
  /** What each kind sells, against its start, for a dollar of GDP that is spent on social care, suppliers included. */
  const byCare = sectors.behind(
    Array.from(sectors.sales, (sales, s) => (s === sector ? 1 / sales : 0)),
  );
  /** The part of all that social care sells which a buyer pays for, with what places there buy from each other for it. */
  const partOf = (buyer: 'households' | 'state'): number =>
    sectors.behind(Array.from(sectors.sold[buyer], (part, s) => (s === sector ? part : 0)))[
      sector
    ]!;
  const byHouseholds0 = partOf('households');
  // The state may pay for a place without buying it, by giving money to families. What it saves on what it buys doesn't touch that part.
  const cuts = care.statePays > 0 ? Math.min(1, partOf('state') / care.statePays) : 0;
  /** What is spent on child care at the start, a share of GDP: what its sales come from. */
  const spent0 = care.sales / byCare[sector]!;
  // What families buy with a dollar otherwise: what everyone does, less all of it that is social care.
  const everyone = Array.from(start.byBuyer[EVERYONE]!, move => move * gdp);
  const toCare = everyone[sector]! / byCare[sector]!;
  const otherwise = everyone.map((move, s) => (move - toCare * byCare[s]!) / (1 - toCare));
  return ({ atWork, sold, byHouseholds, byState }) => {
    const buy = Math.max(0, 1 + (byHouseholds0 > 0 ? byHouseholds / byHouseholds0 : 0));
    const state = Math.max(0, 1 + cuts * byState);
    const { places, atHome, paid } = need({
      jobs: { men: atWork, women: atWork, parentAlone: atWork },
      state,
      // A child needs one place. Who has more to spend buys other things with it, and nobody who did without a place begins to pay for one.
      buy: Math.min(1, buy),
    });
    // What child care would sell by the same spending with every child in its place, and what is left for the rest of social care.
    const usual = (1 - care.statePays) * buy + care.statePays * state;
    const rest = Math.max(0, (sold - care.sales * usual) / (1 - care.sales));
    // All shares of GDP. What people spend in all stays what their income says, so what child care gets more they spend less elsewhere.
    const more = spent0 * (places - usual);
    const stateKeeps = spent0 * (care.statePays * state - paid.state);
    const familiesMove = -more - stateKeeps;
    const others = Float64Array.from(otherwise, (move, s) =>
      s === sector ? 0 : familiesMove * move + more * byCare[s]!,
    );
    return {
      sales: (1 - care.sales) * rest + care.sales * places,
      jobSales: (1 - care.jobs) * rest + care.jobs * places,
      rest,
      others,
      stateKeeps,
      familiesMove,
      places,
      atHome,
    };
  };
}
