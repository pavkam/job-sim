// How a second reader works out how far pay spreads within an occupation. It adds up the distribution itself, where
// labour_pay_spread.mjs uses a closed form for each pair of occupations. Shares no code with it.

export interface Job {
  share: number;
  pay: number;
}

/** The normal distribution: the share below x. A power series near the middle and a continued fraction far out, to some 14 digits. */
export function shareUnder(x: number): number {
  const density = Math.exp((-x * x) / 2) / Math.sqrt(2 * Math.PI);
  if (Math.abs(x) < 4) {
    let [term, total] = [x, x];
    for (let n = 3; Math.abs(term) > 1e-17; n += 2) {
      term *= (x * x) / n;
      total += term;
    }
    return 0.5 + density * total;
  }
  let rest = Math.abs(x);
  for (let n = 40; n > 0; n--) {
    rest = Math.abs(x) + n / rest;
  }
  return x > 0 ? 1 - density / rest : density / rest;
}

/** Where a rising function crosses zero. */
function crossing(rising: (x: number) => number, from: number, to: number): number {
  let [low, high] = [from, to];
  while (high - low > 1e-12 * Math.max(1, Math.abs(high))) {
    const mid = (low + high) / 2;
    if (mid === low || mid === high) {
      break;
    }
    if (rising(mid) < 0) {
      low = mid;
    } else {
      high = mid;
    }
  }
  return (low + high) / 2;
}
/** The point of the normal distribution with this share below it. */
export const pointWith = (share: number) => crossing(x => shareUnder(x) - share, -9, 9);

/** The Gini index of one lognormal amount, from its median over its average. */
export function giniOfMedian(median: number): number {
  const spread = Math.sqrt(-2 * Math.log(median));
  return 2 * shareUnder(spread / Math.SQRT2) - 1;
}
/** The spread of one lognormal amount with this Gini index. */
export const spreadOfGini = (gini: number) => Math.SQRT2 * pointWith((1 + gini) / 2);

/** The pay at the border between two neighbouring tenths over the average, from their shares: one lognormal curve goes through both. */
export function borderOfTenths(below: number, above: number, border: number): number {
  const [left, at, right] = [border - 0.1, border, border + 0.1].map(share =>
    share > 0.999 ? Number.POSITIVE_INFINITY : pointWith(share),
  ) as [number, number, number];
  const partOf = (spread: number, from: number, to: number) =>
    (to === Number.POSITIVE_INFINITY ? 1 : shareUnder(to - spread)) - shareUnder(from - spread);
  const spread = crossing(
    s => Math.log(partOf(s, at, right) / partOf(s, left, at)) - Math.log(above / below),
    0.001,
    6,
  );
  return (above / partOf(spread, at, right)) * Math.exp(spread * at - (spread * spread) / 2);
}
/** Where the best paid tenth begins, over the average, when all pay is lognormal with this median over the average. */
export function topTenthFrom(median: number): number {
  const spread = Math.sqrt(-2 * Math.log(median));
  return median * Math.exp(pointWith(0.9) * spread);
}

/** The Gini index of all pay, when pay within every occupation is lognormal with the same spread around its average. */
export function giniOfAll(jobs: readonly Job[], spread: number): number {
  const people = jobs.reduce((sum, job) => sum + job.share, 0);
  const average = jobs.reduce((sum, job) => sum + job.share * job.pay, 0) / people;
  const middles = jobs.map(job => ({
    share: job.share / people,
    at: Math.log(job.pay / average) - (spread * spread) / 2,
  }));
  // G = 1 - the integral of (share that earns more)^2 over pay in units of the average, here along the logarithm of pay.
  const low = Math.min(...middles.map(({ at }) => at)) - 9 * spread;
  const high = Math.max(...middles.map(({ at }) => at)) + 9 * spread;
  const steps = Math.ceil(Math.max(400, (12 * (high - low)) / spread));
  const width = (high - low) / steps;
  let sum = 0;
  for (let i = 0; i <= steps; i++) {
    const x = low + i * width;
    const more = middles.reduce(
      (all, { share, at }) => all + share * shareUnder((at - x) / spread),
      0,
    );
    sum += (i === 0 || i === steps ? 0.5 : 1) * more * more * Math.exp(x);
  }
  // Below the first step everybody earns more. The last term is what straight lines between the steps miss at that end.
  return 1 - Math.exp(low) * (1 + width ** 2 / 12) - sum * width;
}

/** The spread within occupations that gives all pay this Gini index. Undefined where the occupations alone lie as far apart. */
export function spreadWithin(jobs: readonly Job[], gini: number): number | undefined {
  return giniOfAll(jobs, 0.02) >= gini
    ? undefined
    : crossing(spread => giniOfAll(jobs, spread) - gini, 0.02, 3);
}
