/**
 * When a change in the price of a home reaches its tax bill. The day that a value refers to, the notice and the first bill are three dates,
 * and none of them follows from another. Until the first bill of a new assessment, the one before it holds. What nobody knows stays unknown.
 */

/** A day, a month or a year of the calendar: 2025-11-01, 2017-07 or 2029. Where only the year is known, it counts from its first day. */
export type Day = string;
export type Every = `${number} year` | `${number} years`;

/** What sets the new base. Prices count on the day that the round goes by. A factor or a value that nobody has given is unknown. */
export type BaseChange =
  | { readonly by: 'prices'; readonly of: 'home' | 'land' }
  | { readonly by: 'index'; readonly factor?: number }
  | { readonly by: 'value'; readonly value?: number }
  | { readonly by: 'nothing' };

export interface AssessmentRound {
  readonly id: string;
  /**
   * In force: on bills already. Provisional: on bills, and a final value is still to come. Decided: the value is set, and its first bill is
   * still to come or not on record. Planned: announced or due by law.
   */
  readonly status: 'in force' | 'provisional' | 'decided' | 'planned';
  /** Which prices it goes by, in words, and their day where that isn't the day of the assessment. */
  readonly prices?: string;
  readonly priceDay?: Day;
  readonly assessed?: Day;
  readonly notified?: Day;
  readonly firstBill?: Day;
  /** When it is announced for, where nobody has said what will be assessed or billed on which day. */
  readonly expected?: Day;
  readonly sets: BaseChange;
  /** The round that this one corrects, which has to be the one on the bill. It then counts from what held before that one. */
  readonly corrects?: string;
  /** A new rate from the first bill of this round on. */
  readonly rate?: number;
}

/** One dated rule as its authority states it. What isn't known is left out, and `unknown` says what was looked for and not found. */
export interface AssessmentRecord {
  readonly id: string;
  readonly iso3: string;
  readonly jurisdiction: string;
  readonly level: 'country' | 'state' | 'locality';
  /** Which homes it holds for. */
  readonly population: string;
  readonly base: string;
  /** How often the law asks for each of these. None of them says when it was last done. */
  readonly every?: {
    readonly value?: Every;
    readonly revaluation?: Every;
    readonly visit?: Every;
    /** The prices of land or of an area behind a factor, without a new valuation of each home. */
    readonly factor?: Every;
  };
  /** What a place may do only with approval or by a decision of its own. It is no part of the usual cycle. */
  readonly options?: readonly string[];
  /** A rule that the law replaces, and from when. */
  readonly changes?: readonly { readonly from: Day; readonly what: string }[];
  /** Places whose own pages are the evidence. Then the state's other places can differ. */
  readonly only?: string;
  /** From when the law lets a new general valuation begin, and from when it asks for one. Neither says that one took place. */
  readonly next?: { readonly may: Day; readonly must: Day };
  readonly rounds: readonly AssessmentRound[];
  readonly rate?: string;
  readonly cap?: string;
  readonly note?: string;
  readonly unknown?: readonly string[];
  readonly sources: readonly LawSource[];
}
export interface LawSource {
  readonly url: string;
  readonly at: string;
  readonly read: Day;
}

export interface DatedHome {
  /** What the bill rests on before the first of the rounds: the value and the day whose prices it goes by. */
  readonly prior: { readonly base: number; readonly rate: number; readonly priceDay?: Day };
  readonly rounds: readonly AssessmentRound[];
  /** By which share one round may raise the base at most. A lower value counts in full. */
  readonly mostRise?: number;
  /** The part of a rise that counts in the first, second and each later year. Afterwards all of it does. A lower value counts at once. */
  readonly phases?: readonly number[];
  /** No bill is higher. */
  readonly ceiling?: number;
  /** Count planned rounds as if they will happen as announced. */
  readonly withPlanned?: true;
}

/** A record with the numbers that it leaves open, by the name of the round: the value that an authority set, or its index. */
export function homeOf(
  { rounds }: Pick<AssessmentRecord, 'rounds'>,
  prior: DatedHome['prior'],
  given: Readonly<Record<string, number>> = {},
): DatedHome {
  return {
    prior,
    rounds: rounds.map(round => {
      const number = given[round.id];
      if (number === undefined || round.sets.by === 'nothing' || round.sets.by === 'prices') {
        return round;
      }
      const sets: BaseChange =
        round.sets.by === 'index'
          ? { by: 'index', factor: number }
          : { by: 'value', value: number };
      return { ...round, sets };
    }),
  };
}

/** The price of a home or of land on a day, in the same unit on all days. Undefined where nobody knows. */
export type PriceOn = (day: Day, of: 'home' | 'land') => number | undefined;

export interface Bill {
  readonly amount: number;
  readonly base: number;
  readonly rate: number;
  /** The round that it rests on. None: still the assessment before all of them. */
  readonly round?: string;
  readonly provisional?: true;
  /** Planned rounds that may have reached this bill. They aren't in the amount. */
  readonly planned: readonly string[];
  readonly unknown?: undefined;
}
export interface UnknownBill {
  readonly unknown: readonly string[];
}

const DAY = /^\d{4}(-\d{2}(-\d{2})?)?$/;
/** The first day of what is known of a date. */
export function firstDay(day: Day): string {
  const full = day + '-01-01'.slice(day.length - 4);
  const read = new Date(full + 'T00:00:00Z');
  if (!DAY.test(day) || Number.isNaN(read.getTime()) || !read.toISOString().startsWith(full)) {
    throw new Error(`No day of the calendar: ${day}`);
  }
  return full;
}

/** The same day some years later. The start is the event that the law counts from, and without it there is no day. */
export function dueAfter(start: Day | undefined, every: Every): string | undefined {
  if (start === undefined) {
    return undefined;
  }
  const from = firstDay(start);
  return String(Number(from.slice(0, 4)) + Number.parseInt(every, 10)) + from.slice(4);
}

/** Full years from one day to another. */
function yearsBetween(from: string, to: string): number {
  const years = Number(to.slice(0, 4)) - Number(from.slice(0, 4));
  return to.slice(4) < from.slice(4) ? years - 1 : years;
}

interface Held {
  /** The value on the roll. */
  readonly base: number;
  /** What was taxed before it, where a rise counts little by little. */
  readonly taxedBefore: number;
  readonly since?: string;
  readonly priceDay?: Day;
  readonly rate: number;
  readonly round?: AssessmentRound;
}

const share = (x: number): boolean => x >= 0 && x <= 1;
function checked({ prior, rounds, mostRise, phases, ceiling }: DatedHome): void {
  const amounts = [prior.base, prior.rate, mostRise ?? 0, ceiling ?? 0];
  if (!amounts.every(x => x >= 0 && Number.isFinite(x)) || !(phases ?? []).every(share)) {
    throw new Error('Invalid base, rate, cap or phase of a home tax');
  }
  if (new Set(rounds.map(({ id }) => id)).size !== rounds.length) {
    throw new Error('Two rounds of an assessment have the same name');
  }
  for (const { id, assessed, firstBill, corrects, rate, sets } of rounds) {
    if (assessed && firstBill && !corrects && firstDay(firstBill) < firstDay(assessed)) {
      throw new Error(`${id} reaches a bill before its assessment`);
    }
    if (corrects !== undefined && (corrects === id || !rounds.some(one => one.id === corrects))) {
      throw new Error(`${id} corrects no other round`);
    }
    const given = sets.by === 'index' ? sets.factor : sets.by === 'value' ? sets.value : undefined;
    if (![given, rate].every(x => x === undefined || (x >= 0 && Number.isFinite(x)))) {
      throw new Error(`${id} has an invalid value, factor or rate`);
    }
  }
}

/** What is taxed on a day: a rise counts by its phases, a lower value at once. */
function taxed(held: Held, day: string, phases: readonly number[]): number {
  if (held.since === undefined || held.base <= held.taxedBefore) {
    return held.base;
  }
  const part = phases[yearsBetween(held.since, day)] ?? 1;
  return held.taxedBefore + (held.base - held.taxedBefore) * part;
}

const priceDayOf = ({ priceDay, assessed }: AssessmentRound): Day | undefined =>
  priceDay ?? assessed;

/** The new value on the roll, or what is missing for it. */
function valued(round: AssessmentRound, before: Held, priceOn: PriceOn): number | string {
  const { id, sets } = round;
  switch (sets.by) {
    case 'nothing':
      return before.base;
    case 'value':
      return sets.value ?? `value of ${id}`;
    case 'index':
      return sets.factor === undefined ? `factor of ${id}` : before.base * sets.factor;
    case 'prices': {
      const goesBy = priceDayOf(round);
      if (goesBy === undefined) {
        return `assessment date of ${id}`;
      }
      if (before.priceDay === undefined) {
        return `earlier assessment date for ${id}`;
      }
      const now = priceOn(firstDay(goesBy), sets.of);
      const then = priceOn(firstDay(before.priceDay), sets.of);
      if (
        now === undefined ||
        then === undefined ||
        !Number.isFinite(now) ||
        !Number.isFinite(then) ||
        now < 0 ||
        !(then > 0)
      ) {
        return `${sets.of} prices for ${id}`;
      }
      return (before.base * now) / then;
    }
  }
}

/** The yearly bill by what is on the roll on a day. */
export function billOn(home: DatedHome, on: Day, priceOn: PriceOn): Bill | UnknownBill {
  checked(home);
  const day = firstDay(on);
  const { prior, mostRise, phases = [], ceiling = Infinity } = home;
  const counted = home.rounds.filter(round => round.status !== 'planned' || home.withPlanned);
  // Without its first bill nobody can say from when a round counts, only that it can't before its other dates.
  const mayCount = ({ firstBill, assessed, notified, expected }: AssessmentRound): boolean =>
    firstBill === undefined
      ? ![assessed, notified, expected].some(known => known !== undefined && firstDay(known) > day)
      : firstDay(firstBill) <= day;
  const reached = counted.filter(mayCount);
  const undated = reached.filter(({ firstBill }) => firstBill === undefined);
  if (undated.length > 0) {
    return { unknown: undated.map(({ id }) => `first bill of ${id}`) };
  }
  const due = reached.sort((a, b) => firstDay(a.firstBill!).localeCompare(firstDay(b.firstBill!)));
  let held: Held = {
    base: prior.base,
    taxedBefore: prior.base,
    rate: prior.rate,
    ...(prior.priceDay !== undefined && { priceDay: prior.priceDay }),
  };
  const heldBefore = new Map<string, Held>();
  for (const round of due) {
    const since = firstDay(round.firstBill!);
    // What was built on a corrected value needs a correction of its own.
    if (round.corrects !== undefined && held.round?.id !== round.corrects) {
      return { unknown: [`bill after ${round.id} corrects ${round.corrects}`] };
    }
    const before = round.corrects === undefined ? held : heldBefore.get(round.corrects)!;
    heldBefore.set(round.id, before);
    const value = valued(round, before, priceOn);
    if (typeof value === 'string') {
      return { unknown: [value] };
    }
    // A value that is carried forward or indexed still goes by its old prices.
    const priceDay =
      round.sets.by === 'nothing' || round.sets.by === 'index'
        ? before.priceDay
        : priceDayOf(round);
    held = {
      base: mostRise === undefined ? value : Math.min(value, before.base * (1 + mostRise)),
      taxedBefore: taxed(before, since, phases),
      since,
      rate: round.rate ?? held.rate,
      round,
      ...(priceDay !== undefined && { priceDay }),
    };
  }
  const base = taxed(held, day, phases);
  return {
    amount: Math.min(ceiling, base * held.rate),
    base,
    rate: held.rate,
    ...(held.round && { round: held.round.id }),
    ...(held.round?.status === 'provisional' && { provisional: true }),
    planned: home.withPlanned
      ? []
      : home.rounds
          .filter(round => round.status === 'planned' && mayCount(round))
          .map(({ id }) => id),
  };
}
