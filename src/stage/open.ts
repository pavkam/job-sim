/**
 * A group opened into its occupations. Everyone keeps their walks and the time they leave, only the seats inside the group
 * are given anew: each occupation is a node of its own, after all others. So nothing else on the stage changes.
 */
import { GROUP_IDS, NODE_COUNT, shareOut } from '../contract';
import type { GroupId, Occupation, Run } from '../contract';
import { MOVE_OVER_MONTHS, Seats } from './choreography';
import type { Choreography } from './choreography';

/** One row of an opened group. */
export interface Team {
  /** An occupation, or several small ones together. */
  readonly ids: readonly string[];
  /** Absent for several together. */
  readonly name?: string;
  readonly people: Float64Array;
}

/** Rows where nobody says how many there is room for, as in the sheet of a phone. */
const ROWS = 6;

/**
 * The largest occupations of a group at the start, and everyone else in the last of the rows. Those that a country doesn't
 * have are left out.
 */
export function teamsOf(
  run: Pick<Run, 'occupations'>,
  occupations: readonly Occupation[],
  group: GroupId,
  rows = ROWS,
): Team[] {
  const all = occupations
    .filter(one => one.group === group && one.parent === undefined)
    .map(({ id, name }) => ({
      ids: [id],
      name,
      people: run.occupations.find(one => one.id === id)?.people ?? new Float64Array(1),
    }))
    .filter(({ people }) => people.some(count => count > 0))
    .sort((a, b) => b.people[0]! - a.people[0]!);
  if (all.length <= rows) {
    return all;
  }
  const rest = all.slice(rows - 1);
  return [
    ...all.slice(0, rows - 1),
    {
      ids: rest.flatMap(({ ids }) => ids),
      people: rest[0]!.people.map((_, m) => rest.reduce((sum, { people }) => sum + people[m]!, 0)),
    },
  ];
}

interface Crossing {
  readonly leg: number;
  readonly figure: number;
  readonly depart: number;
  /** When it sits down on the other side, or gets up here. */
  readonly at: number;
  readonly settles: number;
  readonly leaves: boolean;
}

interface NewLeg {
  readonly figure: number;
  readonly depart: number;
  readonly arrive: number;
  readonly fromNode: number;
  readonly fromSeat: number;
  readonly toNode: number;
  readonly toSeat: number;
  readonly lane: number;
  readonly walks: number;
}

/** Everyone who comes to or leaves the group, in order of time. */
function crossingsOf(plan: Choreography, group: number): Crossing[] {
  const crossings: Crossing[] = [];
  for (let figure = 0; figure < plan.figures; figure += 1) {
    for (let leg = plan.legs[figure]!; leg < plan.legs[figure + 1]!; leg += 1) {
      const leaves = plan.fromNode[leg] === group;
      if (leaves !== (plan.toNode[leg] === group)) {
        const [depart, arrive] = [plan.depart[leg]!, plan.arrive[leg]!];
        const at = leaves || plan.walks[leg] === 0 ? depart : arrive;
        crossings.push({ leg, figure, depart, at, settles: arrive, leaves });
      }
    }
  }
  return crossings.sort((a, b) => a.depart - b.depart);
}

/** Position of the largest value among those allowed. */
function largest(count: number, value: (k: number) => number, allowed: (k: number) => boolean) {
  let best = -1;
  for (let k = 0; k < count; k += 1) {
    if (allowed(k) && (best < 0 || value(k) > value(best))) {
      best = k;
    }
  }
  return best;
}

/**
 * Which occupation each figure belongs to while it is in the group. The model knows how many people an occupation has, not
 * who. So whoever leaves comes from the one with most figures too many, and whoever comes goes to the one that lacks most.
 */
function shareFigures(
  plan: Choreography,
  group: number,
  teams: readonly Team[],
  each: number,
  crossings: readonly Crossing[],
) {
  const wanted = (k: number, time: number) => {
    const { people } = teams[k]!;
    return people[Math.min(people.length - 1, Math.floor(time) + 1)]! / each;
  };
  const starters: number[] = [];
  plan.startNode.forEach((node, figure) => node === group && starters.push(figure));
  /** Those there from the start whose occupation nobody has had to know yet. */
  const open = shareOut(
    teams.map(({ people }) => people[0]!),
    starters.length,
  );
  const startSeats = [...open];
  const bound = [...open];
  const most = [...open];
  const startTeam = new Int8Array(plan.figures).fill(-1);
  const teamNow = new Int8Array(plan.figures).fill(-1);
  const teamOfLeg = new Map<number, number>();
  for (const { leg, figure, depart, leaves } of crossings) {
    let team = teamNow[figure]!;
    if (leaves) {
      if (team < 0) {
        team = largest(
          teams.length,
          k => bound[k]! - wanted(k, depart),
          k => open[k]! > 0,
        );
        open[team]! -= 1;
        startTeam[figure] = team;
      }
      bound[team]! -= 1;
      teamNow[figure] = -1;
    } else {
      team = largest(
        teams.length,
        k => wanted(k, depart) - bound[k]!,
        () => true,
      );
      bound[team]! += 1;
      most[team] = Math.max(most[team]!, bound[team]!);
      teamNow[figure] = team;
    }
    teamOfLeg.set(leg, team);
  }
  for (const figure of starters) {
    if (startTeam[figure]! < 0) {
      const team = open.findIndex(count => count > 0);
      open[team]! -= 1;
      startTeam[figure] = team;
    }
  }
  return { starters, startTeam, teamOfLeg, startSeats, most };
}

export function openGroup(
  plan: Choreography,
  id: GroupId,
  teams: readonly Team[],
  each: number,
): Choreography {
  const group = GROUP_IDS.indexOf(id);
  const crossings = crossingsOf(plan, group);
  const { starters, startTeam, teamOfLeg, startSeats, most } = shareFigures(
    plan,
    group,
    teams,
    each,
    crossings,
  );

  /** When each figure gets up to leave the group, the next time first. */
  const leaves = new Map<number, number[]>();
  for (const { figure, depart, leaves: goes } of crossings) {
    if (goes) {
      leaves.set(figure, [...(leaves.get(figure) ?? []), depart]);
    }
  }
  const nextLeave = (figure: number) => leaves.get(figure)?.[0] ?? Infinity;

  // Whoever leaves first sits at the edge, so that a row shrinks from there.
  const seats = teams.map(() => new Seats());
  const startNode = plan.startNode.slice();
  const startSeat = plan.startSeat.slice();
  const seatOf = new Int32Array(plan.figures).fill(-1);
  const settled = new Float64Array(plan.figures);
  const sit = (team: number, figure: number) => {
    const seat = seats[team]!.lowest();
    seats[team]!.take(seat, figure);
    seatOf[figure] = seat;
    return seat;
  };
  for (const figure of starters.toSorted((a, b) => nextLeave(b) - nextLeave(a) || a - b)) {
    const team = startTeam[figure]!;
    startNode[figure] = NODE_COUNT + team;
    startSeat[figure] = sit(team, figure);
  }

  const slides: NewLeg[] = [];
  const ends: { readonly time: number; readonly team: number }[] = [];
  let nextEnd = 0;
  const closeRanks = (team: number, time: number) => {
    const row = seats[team]!;
    for (;;) {
      const gap = row.lowest();
      const figure = row.by.findLast(
        someone =>
          someone !== undefined &&
          settled[someone]! <= time &&
          // Nobody moves over who gets up in the same moment.
          nextLeave(someone) >= time + MOVE_OVER_MONTHS,
      );
      if (gap >= row.by.length || figure === undefined || seatOf[figure]! < gap) {
        return;
      }
      const fromSeat = seatOf[figure]!;
      row.leave(fromSeat);
      row.take(gap, figure);
      seatOf[figure] = gap;
      settled[figure] = time + MOVE_OVER_MONTHS;
      ends.push({ time: settled[figure], team });
      slides.push({
        figure,
        depart: time,
        arrive: settled[figure],
        fromNode: NODE_COUNT + team,
        fromSeat,
        toNode: NODE_COUNT + team,
        toSeat: gap,
        lane: 0,
        walks: 0,
      });
    }
  };
  const moveOverUntil = (time: number) => {
    while (nextEnd < ends.length && ends[nextEnd]!.time <= time) {
      const { time: end, team } = ends[nextEnd]!;
      nextEnd += 1;
      closeRanks(team, end);
    }
  };

  const seatOfLeg = new Map<number, number>();
  const events = crossings
    .flatMap(crossing =>
      crossing.leaves || crossing.settles === crossing.at
        ? [{ time: crossing.at, crossing, settles: false }]
        : [
            { time: crossing.at, crossing, settles: false },
            { time: crossing.settles, crossing, settles: true },
          ],
    )
    // Who arrives sits down before the next one gets up.
    .sort((a, b) => a.time - b.time || Number(a.crossing.leaves) - Number(b.crossing.leaves));
  for (const { time, crossing, settles } of events) {
    moveOverUntil(time);
    const { leg, figure } = crossing;
    const team = teamOfLeg.get(leg)!;
    if (crossing.leaves) {
      seatOfLeg.set(leg, seatOf[figure]!);
      seats[team]!.leave(seatOf[figure]!);
      seatOf[figure] = -1;
      leaves.get(figure)!.shift();
    } else if (!settles) {
      settled[figure] = crossing.settles;
      seatOfLeg.set(leg, sit(team, figure));
    }
    closeRanks(team, time);
  }
  moveOverUntil(Infinity);

  // All legs again, with the new seats, and other people sliding over.
  const legsOf: NewLeg[][] = Array.from({ length: plan.figures }, () => []);
  for (let figure = 0; figure < plan.figures; figure += 1) {
    for (let leg = plan.legs[figure]!; leg < plan.legs[figure + 1]!; leg += 1) {
      const [from, to] = [plan.fromNode[leg]!, plan.toNode[leg]!];
      if (from === group && to === group) {
        continue;
      }
      const node = NODE_COUNT + (teamOfLeg.get(leg) ?? 0);
      const seat = seatOfLeg.get(leg) ?? 0;
      legsOf[figure]!.push({
        figure,
        depart: plan.depart[leg]!,
        arrive: plan.arrive[leg]!,
        fromNode: from === group ? node : from,
        fromSeat: from === group ? seat : plan.fromSeat[leg]!,
        toNode: to === group ? node : to,
        toSeat: to === group ? seat : plan.toSeat[leg]!,
        lane: plan.lane[leg]!,
        walks: plan.walks[leg]!,
      });
    }
  }
  slides.forEach(slide => legsOf[slide.figure]!.push(slide));
  const all = legsOf.flatMap(list => list.sort((a, b) => a.depart - b.depart));
  const legs = new Uint32Array(plan.figures + 1);
  legsOf.forEach((list, figure) => (legs[figure + 1] = legs[figure]! + list.length));
  const without = (counts: readonly number[]) =>
    counts.map((count, node) => (node === group ? 0 : count));
  return {
    figures: plan.figures,
    origin: plan.origin,
    startNode,
    startSeat,
    legs,
    depart: Float32Array.from(all, ({ depart }) => depart),
    arrive: Float32Array.from(all, ({ arrive }) => arrive),
    fromNode: Uint8Array.from(all, ({ fromNode }) => fromNode),
    fromSeat: Uint16Array.from(all, ({ fromSeat }) => fromSeat),
    toNode: Uint8Array.from(all, ({ toNode }) => toNode),
    toSeat: Uint16Array.from(all, ({ toSeat }) => toSeat),
    lane: Float32Array.from(all, ({ lane }) => lane),
    walks: Uint8Array.from(all, ({ walks }) => walks),
    startSeats: [...without(plan.startSeats), ...startSeats],
    mostSeats: [
      ...without(plan.mostSeats),
      ...seats.map((row, team) => Math.max(row.most, most[team]!)),
    ],
  };
}

/** Cheap and expensive restaurants, for the group whose people work there. Undefined for the others, and where a run has none. */
export const restaurantsIn = ({ sectors }: Pick<Run, 'sectors'>, group: GroupId) =>
  group === 'services' ? sectors.find(({ id }) => id === 'food_service')?.tiers : undefined;
