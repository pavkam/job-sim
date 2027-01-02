// How a second reader spreads workers from abroad over kinds of work. Written from the method texts m_migrants_by_group, m_migrants_fill and
// m_migrants_permits. Shares no code with migrants.mjs.
import { middle } from './middle.ts';

type Shares = ReadonlyMap<string, number>;
const sum = (values: Iterable<number>) => [...values].reduce((a, b) => a + b, 0);

/** The ten large groups of occupations, and the level of skill that stands in where a country publishes only that. */
const SKILL: Record<string, string> = { '1': 'L34', '2': 'L34', '3': 'L34', '9': 'L1' };
export const skillOf = (major: string): string | undefined =>
  major === '0' ? undefined : (SKILL[major] ?? 'L2');

/** People of each of our groups, by large group of occupations. The first digit of an occupation is its large group. */
export function peopleIn(byOccupation: Shares, groupOf: ReadonlyMap<string, string>) {
  const result = new Map<string, Map<string, number>>();
  for (const [code, people] of byOccupation) {
    const group = groupOf.get(code);
    if (group === undefined) {
      throw new Error('No group holds occupation ' + code);
    }
    const inside = result.get(group) ?? new Map<string, number>();
    inside.set(code[0]!, (inside.get(code[0]!) ?? 0) + people);
    result.set(group, inside);
  }
  return result;
}

/** The share of a group: the mean of its large groups, by people. */
export function shareOfGroup(
  people: Shares | undefined,
  shareOf: (major: string) => number,
  all: number,
) {
  const workers = sum(people?.values() ?? []);
  return workers > 0 ? sum([...people!].map(([major, n]) => n * shareOf(major))) / workers : all;
}

const EDGE = 0.0005;
/** The log of the odds. Shares of nothing and of everybody have none, so they stop just before. */
export function logOdds(share: number) {
  const held = Math.min(1 - EDGE, Math.max(EDGE, share));
  return Math.log(held / (1 - held));
}

/** Moves the odds of all groups by one common factor until the groups together, by people, give back the whole. */
export function pulledTo(whole: number, odds: Shares, people: Shares): Map<string, number> {
  const everybody = sum(people.values());
  const at = (move: number) =>
    new Map([...odds].map(([group, one]) => [group, 1 / (1 + Math.exp(-one - move))]));
  let low = -40;
  let high = 40;
  while (high - low > 1e-12) {
    const mid = (low + high) / 2;
    const shares = at(mid);
    const found = sum([...people].map(([group, n]) => n * shares.get(group)!)) / everybody;
    if (found < whole) {
      low = mid;
    } else {
      high = mid;
    }
    if (mid === low && mid === high) {
      break;
    }
  }
  return at((low + high) / 2);
}

/** How much more often than all workers those of each group are from abroad, in the middle country, as log odds. */
export function usualOdds(
  countries: readonly { all: number; groups: Shares }[],
): Map<string, number> {
  const names = [...countries[0]!.groups.keys()];
  return new Map(
    names.map(group => [
      group,
      middle(countries.map(({ all, groups }) => logOdds(groups.get(group)!) - logOdds(all))),
    ]),
  );
}
