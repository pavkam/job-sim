/** Where to look now: the moments of a run that are worth a sentence. First what happens, then what follows from it. */
import { formatPeople } from '../app/format';
import { figuresAt, GROUP_IDS, nodeIndex, trackFigures, WORLD } from '../contract';
import type { GroupId, MetricId, NodeId, Run, SimulatedFigure } from '../contract';

export interface Moment {
  readonly entry: number;
  /** At most 16 words, true from this month on. */
  readonly text: string;
  /** What a click explains, and its name. */
  readonly figure: SimulatedFigure;
  readonly name: string;
  /** The row, place or chart that gets the outline. */
  readonly mark: SimulatedFigure;
  /** How much it changes the picture. The largest are kept when there is no time for all. */
  readonly weight: number;
  /** The last month in which it is still true. Without one it tells of an event, which is over soon. */
  readonly until?: number;
  /** Where another sentence has its place, it may come a little later instead of not at all. */
  readonly canWait?: true;
  /** At the end of the run it offers to draw new jobs. */
  readonly wantsJobs?: true;
}

/** A sentence stays at least this long, so that it can be read. */
const SECONDS = 4;
/** And at most this long, so that it never speaks of what was years ago. */
const LONGEST_SECONDS = 8;
/** Worry is news once it is this high: unemployment has then risen by almost 2 points within a year. */
const MUCH_WORRY = 0.15;
/** And it is still true while people worry clearly more than before. */
const SOME_WORRY = 0.05;
const MOST = 10;

const WORK: Readonly<Record<GroupId, string>> = {
  farming: 'Farm work',
  factory: 'Factory work',
  trades: 'Building and transport',
  services: 'Work in shops and hotels',
  care: 'Care and teaching',
  office: 'Office work',
  knowledge: 'Professional work',
  executive: 'Management',
};
const WORKERS: Readonly<Record<GroupId, string>> = {
  farming: 'farm workers',
  factory: 'factory workers',
  trades: 'builders and drivers',
  services: 'shop and hotel workers',
  care: 'carers and teachers',
  office: 'office workers',
  knowledge: 'professionals',
  executive: 'managers',
};
const JOBS: Readonly<Record<GroupId, string>> = {
  farming: 'farm jobs',
  factory: 'factory jobs',
  trades: 'building and transport jobs',
  services: 'shop and hotel jobs',
  care: 'care and teaching jobs',
  office: 'office jobs',
  knowledge: 'professional jobs',
  executive: 'management jobs',
};

const metric = (id: MetricId): SimulatedFigure => ({ of: 'metric', id });
const people = (id: NodeId): SimulatedFigure => ({ of: 'people', id });

/** All moments that this run has, in no order. */
export function findMoments(run: Run): Moment[] {
  const found: Moment[] = [];
  const first = (holds: (entry: number) => boolean) => {
    for (let entry = 1; entry <= run.months; entry += 1) {
      if (holds(entry)) {
        return entry;
      }
    }
    return null;
  };
  const add = (entry: number | null, moment: Omit<Moment, 'entry' | 'until'>) => {
    if (entry !== null) {
      found.push({ entry, ...moment });
    }
  };
  /** For what lasts: it is said for as long as it stays true. */
  const addWhile = (
    entry: number | null,
    stays: (entry: number) => boolean,
    moment: Omit<Moment, 'entry' | 'until'>,
  ) => {
    if (entry !== null) {
      const over = first(later => later > entry && !stays(later));
      found.push({ entry, until: over === null ? Infinity : over - 1, ...moment });
    }
  };
  const at = (id: NodeId, entry: number) => run.people[nodeIndex(id)]![entry]!;
  const value = (id: MetricId, entry: number) => run.metrics[id].values[entry]!;
  const start = (id: MetricId) => run.metrics[id].baseline;
  /** Small groups move first and most, but few people are in them. */
  const large = GROUP_IDS.filter(id => at(id, 0) >= start('employed') * 0.04);
  /** The first group that gets there, or null. */
  const firstGroup = (holds: (group: GroupId, entry: number) => boolean) => {
    const entry = first(month => large.some(id => holds(id, month)));
    const group = entry === null ? undefined : large.find(id => holds(id, entry));
    return entry === null || !group ? null : { entry, group };
  };

  const without = (entry: number) => at('benefits', entry) + at('noIncome', entry);
  /** Hardship is no news while fewer people are in it than at the start. Informal work is what some of them do instead. */
  const harder = (entry: number) =>
    without(entry) + run.informal[entry]! > without(0) + run.informal[0]!;

  const begins = first(entry => value('jobsLostShock', entry) >= start('employed') * 0.002);
  if (begins !== null) {
    const lost = (id: GroupId) => at(id, 0) - at(id, begins);
    const hardest = GROUP_IDS.toSorted((a, b) => lost(b) - lost(a))[0]!;
    if (value('jobsCreated', begins) >= value('jobsLostShock', begins)) {
      add(begins, {
        text: 'The first jobs disappear, and at least as many new ones are filled.',
        figure: metric('jobsCreated'),
        name: 'New jobs filled',
        mark: people(GROUP_IDS.toSorted((a, b) => lost(a) - lost(b))[0]!),
        weight: 10,
      });
    } else if (lost(hardest) > 0) {
      add(begins, {
        text: `The first jobs disappear. ${WORK[hardest]} loses the most people.`,
        figure: people(hardest),
        name: `People working: ${WORK[hardest]}`,
        mark: people(hardest),
        weight: 10,
      });
    }
  }

  const gone = (entry: number) => value('jobsLostShock', entry) + value('jobsLostKnockOn', entry);
  const grownMost = (entry: number) => {
    const gained = (id: GroupId) => at(id, entry) - at(id, 0);
    return GROUP_IDS.toSorted((a, b) => gained(b) - gained(a))[0]!;
  };
  let behind = false;
  const catchesUp = first(entry => {
    behind ||= value('jobsCreated', entry) < gone(entry) * 0.95;
    return (
      behind && gone(entry) > start('employed') * 0.01 && value('jobsCreated', entry) >= gone(entry)
    );
  });
  addWhile(catchesUp, entry => value('jobsCreated', entry) >= gone(entry), {
    text: 'New jobs have caught up: more were filled by now than have disappeared.',
    figure: metric('jobsCreated'),
    name: 'New jobs filled',
    mark: people(grownMost(catchesUp ?? 0)),
    weight: 8,
  });
  const grown = firstGroup((id, entry) => at(id, entry) >= at(id, 0) * 1.1);
  if (grown) {
    const size = (entry: number) => at(grown.group, entry) / at(grown.group, 0);
    addWhile(grown.entry, entry => size(entry) >= 1.1, {
      text: `${WORK[grown.group]} has grown by more than 10%.`,
      figure: people(grown.group),
      name: `People working: ${WORK[grown.group]}`,
      mark: people(grown.group),
      weight: 5,
    });
  }
  const produces = (entry: number) => value('gdp', entry) / start('gdp');
  addWhile(
    first(entry => produces(entry) >= 1.01),
    entry => produces(entry) >= 1.01,
    {
      text: 'The country now produces over 1% more than without the change.',
      figure: metric('gdp'),
      name: 'GDP',
      mark: metric('gdp'),
      weight: 4,
    },
  );

  for (const [left, words, weight] of [
    [0.9, '10%', 3],
    [0.75, '25%', 5],
    [0.5, 'half', 8],
  ] as const) {
    const low = firstGroup((id, entry) => at(id, entry) <= at(id, 0) * left);
    if (low) {
      const size = (entry: number) => at(low.group, entry) / at(low.group, 0);
      addWhile(low.entry, entry => size(entry) <= left, {
        text: `${WORK[low.group]} has lost more than ${words} of its people.`,
        figure: people(low.group),
        name: `People working: ${WORK[low.group]}`,
        mark: people(low.group),
        weight,
      });
    }
  }

  const taken = firstTaking(run);
  if (taken) {
    const { pay } = run.groups[taken.to];
    const slips = pay[Math.min(run.months, taken.entry + 6)]! < pay[taken.entry]! * 0.999;
    add(taken.entry, {
      text: `Some ${WORKERS[taken.from]} now take ${JOBS[taken.to]}.${slips ? ' Pay there slips.' : ''}`,
      figure: slips ? { of: 'pay', id: taken.to } : people(taken.to),
      name: slips ? `Pay: ${WORK[taken.to]}` : `People working: ${WORK[taken.to]}`,
      mark: people(taken.to),
      weight: 6,
    });
  }

  for (const [left, words, weight] of [
    [0.97, '3%', 2],
    [0.9, '10%', 5],
  ] as const) {
    const low = firstGroup(
      (id, entry) => run.groups[id].pay[entry]! <= run.groups[id].pay[0]! * left,
    );
    if (low) {
      const { pay } = run.groups[low.group];
      addWhile(low.entry, entry => pay[entry]! <= pay[0]! * left, {
        text: `Pay for ${WORKERS[low.group]} is now more than ${words} lower than at the start.`,
        figure: { of: 'pay', id: low.group },
        name: `Pay: ${WORK[low.group]}`,
        mark: people(low.group),
        weight,
      });
    }
  }

  if (at('noIncome', 0) <= at('benefits', 0)) {
    const runsOut = (entry: number) =>
      harder(entry) && at('noIncome', entry) > at('benefits', entry);
    addWhile(first(runsOut), runsOut, {
      text: 'Benefits run out. More people are now out of work without an income than with support.',
      figure: people('noIncome'),
      name: 'Out of work, no income',
      mark: people('noIncome'),
      weight: 6,
    });
  }

  const worries = (entry: number) => value('worry', entry) >= MUCH_WORRY;
  addWhile(first(worries), entry => value('worry', entry) >= SOME_WORRY, {
    text: 'More people fear for their jobs. Those who still work save more and buy less.',
    figure: metric('worry'),
    name: 'Worry about losing the job',
    mark: metric('consumption'),
    weight: 9.5,
    canWait: true,
  });

  const saves = first(entry => value('consumption', entry) <= start('consumption') * 0.97);
  const follows =
    saves !== null &&
    value('jobsLostKnockOn', Math.min(run.months, saves + 6)) - value('jobsLostKnockOn', saves) >
      start('employed') * 0.0005;
  const spends = (entry: number) => value('consumption', entry) / start('consumption');
  addWhile(saves, entry => spends(entry) <= 0.97, {
    text: `Households spend over 3% less.${follows ? ' Companies sell less and need fewer people.' : ''}`,
    figure: metric('consumption'),
    name: 'Household spending',
    mark: metric('consumption'),
    weight: 7,
  });
  add(
    first(
      entry =>
        value('jobsLostKnockOn', entry) > value('jobsLostShock', entry) &&
        value('jobsLostKnockOn', entry) > start('employed') * 0.005,
    ),
    {
      text: 'More jobs now go because people buy less than from the losses in your scenario.',
      figure: metric('jobsLostKnockOn'),
      name: 'Jobs lost as a result',
      mark: metric('consumption'),
      weight: 7,
    },
  );

  let most = 0;
  for (let entry = 1; entry <= run.months; entry += 1) {
    if (without(entry) > without(most)) {
      most = entry;
    }
  }
  if (without(most) > without(0) * 1.2 && without(run.months) < without(most) * 0.97) {
    addWhile(most, () => true, {
      text: `In the worst month, ${formatPeople(without(most))} people were out of work.`,
      figure: metric('unemploymentRate'),
      name: 'Unemployment',
      mark: people('noIncome'),
      weight: 9,
    });
  }

  const half = first(entry => entry > most && without(entry) <= without(most) / 2);
  if (without(most) > without(0) * 1.2) {
    addWhile(half, entry => without(entry) <= without(most) / 2, {
      text: 'Fewer than half as many people are out of work as in the worst month.',
      figure: metric('unemploymentRate'),
      name: 'Unemployment',
      mark: people('noIncome'),
      weight: 8,
    });
  }

  const stuck = staysWithout(run, { without, gone, most });
  if (stuck) {
    const moment = {
      text: 'No more jobs disappear, but few new ones appear. So many people stay without work.',
      figure: metric('unemploymentRate'),
      name: 'Unemployment',
      mark: people('noIncome'),
      wantsJobs: true,
    } as const;
    addWhile(stuck.entry, () => true, { ...moment, weight: 9 });
    // It has the last word, because it says what to try next.
    if (stuck.entry < run.months) {
      // Only the last month can name a number that agrees with the places beside it.
      const people = formatPeople(without(run.months));
      addWhile(run.months, () => true, {
        ...moment,
        text: `No more jobs disappear, but few new ones appear. So ${people} people stay without work.`,
        weight: 11,
      });
    }
  }
  if (run.scenario.where !== WORLD) {
    /** How many of those who lost their job live from informal work, while it is enough of them to show. */
    const fallsBack = (entry: number) => {
      const informal = run.informal[entry]!;
      const lost = start('employed') - value('employed', entry) + informal;
      return harder(entry) && informal >= start('employed') * 0.005 ? informal / lost : 0;
    };
    const say = (who: string, holds: (entry: number) => boolean) =>
      addWhile(first(holds), holds, {
        text: `${who} who lost their job here take informal work, for less pay.`,
        figure: people('noIncome'),
        name: 'Out of work, no income',
        mark: people('noIncome'),
        // Without it the small number out of work looks like a mistake.
        weight: 10.5,
      });
    say('Some people', entry => fallsBack(entry) >= 0.1 && fallsBack(entry) < 0.5);
    say('Most people', entry => fallsBack(entry) >= 0.5);
  }

  const isWorld = run.scenario.where === WORLD;
  const balance = start('budgetBalance');
  const lessTax = (entry: number) => value('taxRevenue', entry) < start('taxRevenue') * 0.99;
  addWhile(
    balance < 0
      ? first(entry => value('budgetBalance', entry) <= balance * 2 && lessTax(entry))
      : first(entry => value('budgetBalance', entry) < 0 && lessTax(entry)),
    entry =>
      lessTax(entry) &&
      (balance < 0
        ? value('budgetBalance', entry) <= balance * 2
        : value('budgetBalance', entry) < 0),
    {
      text:
        balance < 0
          ? `Less tax comes in. ${isWorld ? 'States now borrow' : 'The state now borrows'} more than twice as much as before.`
          : `Less tax comes in. ${isWorld ? 'States now spend more than they have' : 'The state now spends more than it has'}.`,
      figure: metric('budgetBalance'),
      name: 'State budget',
      mark: metric('taxRevenue'),
      weight: 6,
    },
  );
  if (start('officeVacancy') < 0.2) {
    addWhile(
      first(entry => value('officeVacancy', entry) >= 0.2),
      entry => value('officeVacancy', entry) >= 0.2,
      {
        text: 'More than 20% of offices now stand empty.',
        figure: metric('officeVacancy'),
        name: 'Empty offices',
        mark: people('office'),
        weight: 3,
      },
    );
  }
  return found;
}

/** When all losses are over and at least half of those out of work in the worst month never get back, or null. */
function staysWithout(
  { metrics, months }: Run,
  {
    without,
    gone,
    most,
  }: { without: (entry: number) => number; gone: (entry: number) => number; most: number },
): { entry: number; people: number } | null {
  const employed = metrics.employed.baseline;
  const drawn = metrics.jobsLostShock.values;
  const created = metrics.jobsCreated.values;
  if (drawn[months]! <= 0 || without(most) - without(0) < employed * 0.005) {
    return null;
  }
  for (let entry = Math.max(1, most); entry <= months; entry += 1) {
    const over =
      drawn[months]! - drawn[entry]! <= employed * 1e-6 &&
      gone(months) - gone(entry) <= employed * 0.002;
    if (over) {
      let people = Infinity;
      for (let later = entry; later <= months; later += 1) {
        people = Math.min(people, without(later));
      }
      const few = created[months]! - created[entry]! < people / 2;
      return entry < months && few && people >= without(most) / 2 ? { entry, people } : null;
    }
  }
  return null;
}

/** When people who used to do one kind of work first fill another in numbers that can be seen: 2 in 100 of its people. */
function firstTaking(run: Run): { entry: number; from: GroupId; to: GroupId } | null {
  const track = trackFigures(run);
  const count = GROUP_IDS.length;
  const newcomers = new Int32Array(count * count);
  const nodes = figuresAt(track, 0);
  for (let entry = 1; entry <= run.months; entry += 1) {
    for (let k = track.offsets[entry]!; k < track.offsets[entry + 1]!; k += 1) {
      const origin = track.origin[track.figure[k]!]!;
      const [from, to] = [nodes[track.figure[k]!]!, track.to[k]!];
      nodes[track.figure[k]!] = to;
      if (origin >= count) {
        continue;
      }
      if (from < count && from !== origin) {
        newcomers[origin * count + from]! -= 1;
      }
      if (to < count && to !== origin) {
        const now = (newcomers[origin * count + to]! += 1);
        if (now >= 3 && now * track.peoplePerFigure >= run.people[to]![0]! * 0.02) {
          return { entry, from: GROUP_IDS[origin]!, to: GROUP_IDS[to]! };
        }
      }
    }
  }
  return null;
}

/** The moments that fit when each one has its time at this speed, in order of time. */
export function pickMoments(found: readonly Moment[], monthsPerSecond: number): readonly Moment[] {
  const gap = SECONDS * monthsPerSecond;
  const picked: Moment[] = [];
  for (const moment of found.toSorted((a, b) => b.weight - a.weight || a.entry - b.entry)) {
    const { entry: from, until = Infinity, canWait } = moment;
    const later = canWait ? picked.map(({ entry }) => entry + gap) : [];
    const entry = [from, ...later.filter(month => month > from && month <= from + gap)]
      .toSorted((a, b) => a - b)
      // What stops being true sooner would only flash.
      .find(
        month =>
          until - month >= gap && picked.every(other => Math.abs(other.entry - month) >= gap),
      );
    if (entry !== undefined && picked.length < MOST) {
      picked.push({ ...moment, entry });
    }
  }
  return picked.toSorted((a, b) => a.entry - b.entry);
}

/** The last moment up to this month, while it is true and for as long as people need to read it. The last one of a run may stay. */
export function momentAt(
  moments: readonly Moment[],
  entry: number,
  monthsPerSecond: number,
): Moment | null {
  const last = moments.findLast(moment => moment.entry <= entry);
  if (!last || entry > (last.until ?? Infinity)) {
    return null;
  }
  const stays = last.until !== undefined && last === moments.at(-1);
  return stays || entry - last.entry <= LONGEST_SECONDS * monthsPerSecond ? last : null;
}
