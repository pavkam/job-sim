// Who works where and earns what, worked out a second time. Shares no code with labour_facts.mjs, pay_of_rich_countries.mjs or pay_offices.mjs.
type Amounts = ReadonlyMap<string, number>;
const sum = (list: Iterable<number>) => [...list].reduce((a, b) => a + b, 0);

/** A part of a labour group: how many work in it, and what one of them earns. */
export interface Piece {
  readonly group: string;
  readonly people: number;
  readonly pay: number;
}

/**
 * What each group earns against the average of everybody. `people` says how many are in each group, where the pieces don't hold all of them:
 * a survey of companies misses some jobs, and those count with the pay of their group.
 */
export function payAgainstAverage(pieces: readonly Piece[], people?: Amounts): Map<string, number> {
  const groups = [...new Set(pieces.map(({ group }) => group))];
  const own = new Map(
    groups.map(group => {
      const inside = pieces.filter(one => one.group === group);
      return [
        group,
        sum(inside.map(one => one.people * one.pay)) / sum(inside.map(one => one.people)),
      ];
    }),
  );
  const size = (group: string) =>
    people?.get(group) ?? sum(pieces.filter(one => one.group === group).map(one => one.people));
  const average =
    sum(groups.map(g => size(g) * own.get(g)!)) / (people ? 1 : sum(groups.map(size)));
  return new Map(groups.map(group => [group, own.get(group)! / average]));
}

/**
 * People of one major group, known by kind of business, divided among our labour groups. How large each part is over the whole country is
 * known, and not where it works. So each part in `first` fills up its own kinds of business, in that order, each in the same proportion. What
 * is left of all parts is spread over all room that is left.
 */
export function placed(
  byKind: Amounts,
  parts: Amounts,
  first: readonly (readonly [group: string, kinds: readonly string[]])[],
): Map<string, Map<string, number>> {
  const everybody = sum(byKind.values());
  const whole = sum(parts.values());
  const waiting = new Map([...parts].map(([group, part]) => [group, (everybody * part) / whole]));
  const room = new Map(byKind);
  const result = new Map([...byKind.keys()].map(kind => [kind, new Map<string, number>()]));
  const put = (kind: string, group: string, people: number) => {
    const there = result.get(kind)!;
    there.set(group, (there.get(group) ?? 0) + people);
  };
  for (const [group, kinds] of first) {
    const all = sum(kinds.map(kind => room.get(kind) ?? 0));
    const fits = Math.min(all, waiting.get(group) ?? 0);
    if (fits > 0) {
      for (const kind of kinds.filter(one => (room.get(one) ?? 0) > 0)) {
        const here = (fits * room.get(kind)!) / all;
        put(kind, group, here);
        room.set(kind, room.get(kind)! - here);
      }
      waiting.set(group, waiting.get(group)! - fits);
    }
  }
  const still = sum(waiting.values());
  for (const [kind, free] of room) {
    for (const [group, people] of waiting) {
      if (still > 0 && free > 0 && people > 0) {
        put(kind, group, (free * people) / still);
      }
    }
  }
  return result;
}
