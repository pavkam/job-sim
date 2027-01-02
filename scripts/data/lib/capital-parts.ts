// Business capital by kind, added up from the assets that aren't homes, where the record takes all assets less homes.
// Shares no code with labour_capital.mjs.
import assert from 'node:assert/strict';

/** What a country's businesses and state use besides homes: other buildings, machines, animals and plants, software and research. */
export const PARTS = ['N112N', 'N11MN', 'N115N', 'N117N'];
const SECTIONS = 'ABCDEFGHIJKLMNOPQRST'.split('');
/** The industries behind each kind of business, as letters of the industry list. */
export const LETTERS: Readonly<Record<string, string>> = {
  agri: 'A',
  mining: 'B',
  ...Object.fromEntries(
    ['food', 'light', 'process', 'metal', 'elec_veh'].map(k => ['mfg_' + k, 'C']),
  ),
  utilities: 'DE',
  construction: 'F',
  wholesale: 'G',
  retail: 'G',
  transport: 'H',
  logistics: 'H',
  hotels: 'I',
  food_service: 'I',
  info_comms: 'J',
  banking: 'K',
  insurance: 'K',
  real_estate: 'L',
  legal_account: 'M',
  prof_other: 'M',
  admin_support: 'N',
  public_admin: 'O',
  education: 'P',
  health: 'Q',
  social_care: 'Q',
  arts_sport: 'R',
  personal_household: 'ST',
};
const sum = (list: readonly number[]) => list.reduce((a, b) => a + b, 0);
type Cell = number | undefined;
/** A table as Eurostat sends it: the names of the dimensions, how long each is, and the cells counted through. */
export interface Cube {
  readonly id: readonly string[];
  readonly size: readonly number[];
  readonly dimension: Readonly<
    Record<string, { readonly category: { readonly index: Readonly<Record<string, number>> } }>
  >;
  readonly value: Readonly<Record<string, number>>;
}

/** Reads a table of Eurostat by the names of its dimensions. */
export function tableOf({ id, size, dimension, value }: Cube) {
  const index = id.map(name => dimension[name]!.category.index);
  return (wanted: Readonly<Record<string, string>>): Cell => {
    let at = 0;
    for (const [d, name] of id.entries()) {
      const places = index[d]!;
      const code = wanted[name] ?? (size[d] === 1 ? Object.keys(places)[0] : undefined);
      assert(code !== undefined, 'Say which ' + name);
      const place = places[code];
      if (place === undefined) {
        return undefined;
      }
      at = at * size[d]! + place;
    }
    return value[at];
  };
}

/**
 * Capital over value added of some industries, from the parts. `capital(asset, industry)` and `added(industry)` give amounts of one place and
 * year. Nothing where a cell isn't published. An empty cell is never taken as 0.
 */
export function ratioOfParts(
  industries: readonly string[],
  capital: (asset: string, industry: string) => Cell,
  added: (industry: string) => Cell,
): Cell {
  const cells = industries.flatMap(one => PARTS.map(part => capital(part, one)));
  const below = industries.map(one => added(one));
  const known = (list: readonly Cell[]) => list.filter(one => one !== undefined);
  const [top, bottom] = [known(cells), known(below)];
  return top.length === cells.length && bottom.length === below.length && sum(bottom) > 0
    ? sum(top) / sum(bottom)
    : undefined;
}

/**
 * Where a publisher gives homes only for the whole country: are there any in property? No, if all building there is building other than
 * homes. Yes or unknown if it doesn't say.
 */
export const noHomesIn = (allBuilding: Cell, otherBuilding: Cell): boolean | undefined =>
  allBuilding !== undefined && otherBuilding !== undefined
    ? Math.abs(allBuilding - otherBuilding) <= 1e-9 * allBuilding
    : undefined;

/** How much of all homes is missing from the sum of the industries: 1 where homes stand outside of them, 0 where they are inside. */
export const homesOutside = (
  whole: number,
  homes: number,
  industry: (letter: string) => Cell,
): number => (whole - sum(SECTIONS.map(letter => industry(letter) ?? 0))) / homes;
