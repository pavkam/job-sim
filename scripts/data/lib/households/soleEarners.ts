/**
 * Who works, lives where nobody else earns, and would be short of money when the job goes. No survey that we may read asks the same people both,
 * so the American count is moved by what a country has: its homes and its savings. Always a guess with two ends.
 * docs/research/sole_earners_europe.md
 */
export interface Between {
  readonly low: number;
  readonly value: number;
  readonly high: number;
}
/** People in thousands. `working` by home: in all, alone, in couples, in homes of other adults. */
export interface Homes {
  readonly working: {
    readonly all: number;
    readonly alone: number;
    readonly couples: number;
    readonly others: number;
  };
  /** People in homes where everybody works, and where some do. */
  readonly everybody: { readonly couples: number; readonly others: number };
  readonly some: { readonly couples: number; readonly others: number };
}
const ALLOWED = 0.005;
/** By how much people at work in couples differ from what the other table gives: everybody in the one kind, and half of those in the other. */
export const countsApart = ({ working, everybody, some }: Homes): number =>
  (everybody.couples + some.couples / 2) / working.couples - 1;

/**
 * Of all who work, who lives where nobody else earns. Alone and as one of a couple of which one works: for certain. In homes of other adults
 * nobody tells how many earn: nobody is the only one at the least, one for each who doesn't work at the most, and between them homes of three.
 */
export function soleEarners(homes: Homes): Between {
  const apart = countsApart(homes);
  if (!(Math.abs(apart) <= ALLOWED)) {
    throw new Error(`Couples don't add up: ${(100 * apart).toFixed(2)}% apart`);
  }
  const { working, everybody, some } = homes;
  const surely = working.alone + some.couples / 2;
  const earners = working.others - everybody.others;
  const without = some.others - earners;
  return {
    low: surely / working.all,
    value: (surely + Math.max(0, (2 * without - earners) / 3)) / working.all,
    high: (surely + Math.min(without, earners)) / working.all,
  };
}

/** The part of a normal curve below x (Zelen and Severo), and the way back. */
export function below(x: number): number {
  const t = 1 / (1 + 0.2316419 * Math.abs(x));
  const tail =
    (Math.exp((-x * x) / 2) / Math.sqrt(2 * Math.PI)) *
    t *
    (0.31938153 + t * (-0.356563782 + t * (1.781477937 + t * (-1.821255978 + t * 1.330274429))));
  return x > 0 ? 1 - tail : tail;
}
export function at(share: number): number {
  let [low, high] = [-8, 8];
  for (let i = 0; i < 60; i++) {
    const middle = (low + high) / 2;
    if (below(middle) < share) {
      low = middle;
    } else {
      high = middle;
    }
  }
  return (low + high) / 2;
}

/** Of all people, who has less within reach than so many months at the line of poverty. */
export interface Savings {
  readonly year: number;
  readonly three?: number;
  readonly six?: number;
  /** What the OECD says of the year: D is another definition, B a break, P provisional. Empty where it says nothing. */
  readonly status: string;
}
export const MONTHS = [1, 3, 6, 12, 24] as const;
export type Months = (typeof MONTHS)[number];
/** The OECD asks about three and six months. Beyond six it is drawn out. */
const askedAt = (months: Months): 'three' | 'six' => (months <= 3 ? 'three' : 'six');
/** The newest year with both, which is the one that a country goes by. */
export function newest(
  years: readonly Savings[],
): (Savings & { readonly three: number; readonly six: number }) | undefined {
  const whole = years.flatMap(({ three, six, ...one }) =>
    three !== undefined && six !== undefined ? [{ ...one, three, six }] : [],
  );
  return whole.sort((a, b) => b.year - a.year)[0];
}
/** How much less often people are short of money than in America, as a step on the normal curve: now, and the lowest and highest of all years. */
export function stepOf(
  years: readonly Savings[],
  america: readonly Savings[],
  months: Months,
): Between {
  const line = askedAt(months);
  const [now, there] = [newest(years), newest(america)];
  if (!now || !there) {
    throw new Error('No year with three and six months');
  }
  const step = (share: number): number => at(share) - at(there[line]);
  const seen = years.flatMap(one => (one[line] === undefined ? [] : [step(one[line])]));
  return { low: Math.min(...seen), value: step(now[line]), high: Math.max(...seen) };
}
/** The same step tried on what is known: six months guessed from three, less what the OECD counts. */
export function missOf(years: readonly Savings[], america: readonly Savings[]): number {
  const [now, there] = [newest(years)!, newest(america)!];
  return below(at(there.six) + at(now.three) - at(there.three)) - now.six;
}

/** The American count at one level of work: who has nobody else who earns, and who of all is short after so many months too. */
export interface Level {
  readonly alone: number;
  readonly after: Readonly<Record<Months, Between>>;
}
/** In America, of all who work. no_choice.mjs prints it. */
export const AMERICA_ALONE = 0.319;
/** By schooling no country tells, so the four levels are as far apart as in America. */
export const aloneAt = (homes: Between, level: Level): Between =>
  ends(homes, share => (share * level.alone) / AMERICA_ALONE);
const ends = ({ low, value, high }: Between, move: (share: number) => number): Between => ({
  low: move(low),
  value: move(value),
  high: move(high),
});

export function shortAfter(homes: Between, level: Level, step: Between, months: Months): Between {
  const here = aloneAt(homes, level);
  const moved = (end: keyof Between): number =>
    here[end] * below(at(level.after[months][end] / level.alone) + step[end]);
  const out = { low: moved('low'), value: moved('value'), high: moved('high') };
  if (!(0 <= out.low && out.low <= out.value && out.value <= out.high && out.high <= here.high)) {
    throw new Error(`After ${months} months: ${out.low} ${out.value} ${out.high}`);
  }
  return out;
}
