/**
 * What people earn in a year: the pay of the middle person at work, the pay at which the best paid tenth begins, and how many
 * people live below the poverty line. See docs/model/equations.md, What people earn.
 *
 * The model knows the average pay of each group. Inside a group the occupations keep their distance to each other, and inside an
 * occupation pay is spread like a lognormal curve around its average (pay_spread_within). So nothing here moves the run: it only
 * reads what the labour market came to.
 */
import { equation } from './named';
import { readFacts, type ReadFacts } from './readFacts';
import {
  factOf,
  GROUP_IDS,
  type Country,
  type OccupationSeries,
  type RunEarn,
  type Series,
  type Taxonomy,
} from '../../contract';
import type { PeopleNow } from './month';
import { belowNormal, clamp, sumOf } from './numbers';
import { takenOf } from './payTax';
import type { Start } from './start';

/** People who each get about the same: how many, and their average a year. */
export interface Kind {
  readonly count: number;
  readonly pay: number;
  /** The group whose tax they pay. */
  readonly group?: number;
}

/** Part of the people who get less than `limit`. Each kind is spread around its own average, which the spread doesn't move. */
export function partBelow(kinds: readonly Kind[], spread: number, limit: number): number {
  let all = 0;
  let below = 0;
  for (const { count, pay } of kinds) {
    all += count;
    if (pay <= 0) {
      below += limit > 0 ? count : 0;
    } else if (limit > 0) {
      below += count * belowNormal(Math.log(limit / pay) / spread + spread / 2);
    }
  }
  return all > 0 ? below / all : 0;
}

/** The search below ends when the pay is known to this part of itself. */
const EXACT = 1e-11;
const MOST_STEPS = 200;

/**
 * The pay that a part of all people stay below: the middle one for 0.5, where the best paid tenth begins for 0.9. Newton's steps
 * along the logarithm of pay, from `near` (last month's answer), kept between the pays known to be too low and too high.
 */
export function payAt(kinds: readonly Kind[], spread: number, part: number, near?: number): number {
  const paid = kinds.filter(({ count, pay }) => count > 0 && pay > 0);
  if (paid.length === 0) {
    return 0;
  }
  const all = sumOf(paid.map(({ count }) => count));
  const average = sumOf(paid.map(({ count, pay }) => count * pay)) / all;
  let at = Math.log(near !== undefined && near > 0 ? near : average);
  let [low, high] = [-Infinity, Infinity];
  for (let k = 0; k < MOST_STEPS; k++) {
    let below = 0;
    let slope = 0;
    for (const { count, pay } of paid) {
      const z = (at - Math.log(pay)) / spread + spread / 2;
      below += count * belowNormal(z);
      slope += (count * 0.3989422804014327 * Math.exp((-z * z) / 2)) / spread;
    }
    const off = below / all - part;
    [low, high] = off < 0 ? [at, high] : [low, at];
    const step = clamp((-off * all) / Math.max(slope, 1e-300), -spread, spread);
    const next = at + step;
    // A step out of what is left of the range goes to its middle.
    const inside = next > low && next < high ? next : (low + high) / 2;
    if (Math.abs(inside - at) < EXACT || !Number.isFinite(inside)) {
      break;
    }
    at = inside;
  }
  return Math.exp(at);
}

export interface EarningsSetup {
  readonly inputs?: ReadFacts;
  readonly country: Country;
  readonly taxonomy: Taxonomy;
  readonly start: Start;
  readonly working0: number;
  /** Pay of each group by month: what it buys, and as the labour market sets it. */
  readonly groupPay: readonly Float64Array[];
  readonly groupMarketPay: readonly Float64Array[];
  /** Pay after tax at the start by group, of which benefits are a part. */
  readonly afterTax: readonly number[];
  readonly benefitFloor: number;
  readonly supportPay: number;
  /** The part of all benefits, pensions and support that the state still pays in a month. */
  readonly benefitsPart: (month: number) => number;
  readonly statePay: number;
  readonly total: number;
  /** People who fell back on informal work, by group, and what all of them there earn a year. Labour's own arrays. */
  readonly informal: Float64Array;
  readonly informalEarned: Float64Array;
}

/**
 * Furthest that the model's own share below the line at the start may be from the published one, for its moves to be shown: 10 of
 * 100 people. A judgement. Beyond it lie most poor countries, where many live from farms and family work that pay doesn't show.
 */
const MOST_OFF = 0.1;

/** What one month came to. */
interface Month {
  /** People at work by group in jobs of companies, and their average pay as shown. */
  readonly inJobs: readonly Kind[];
  /** Informal work by group, and jobs from the state. */
  readonly others: readonly Kind[];
  /** Out of work since the shock and what they get after tax, by the group whose pay it is a part of. */
  readonly out: readonly Kind[];
  /** What everyone gets alike. */
  readonly alike: number;
}

export interface Earnings {
  record(month: number, now: PeopleNow): void;
  finish(occupations: readonly OccupationSeries[]): RunEarn | undefined;
  /** For proofs: who is counted in a month. Pay of those at work before tax, of those out of work since the shock after tax. */
  kinds(
    occupations: readonly OccupationSeries[],
    month: number,
  ): { readonly working: readonly Kind[]; readonly out: readonly Kind[] };
}

const still = (value: number, entries: number): Series => ({
  values: new Float64Array(entries).fill(value),
  baseline: value,
  causes: [],
});

export function beginEarnings(setup: EarningsSetup): Earnings {
  const { country, taxonomy, start, groupPay, groupMarketPay, afterTax } = setup;
  const own = (id: Parameters<typeof factOf>[1]): number | undefined => factOf(country, id)?.value;
  const spread = own('pay_spread_within');
  const median = own('pay_median');
  const topTenth = own('pay_top_tenth_from');
  const line = own('poverty_line');
  const belowLine = own('below_poverty_line');
  /**
   * People who get an old-age pension live on it, not on someone's pay, and the shock doesn't touch it. Everyone else lives from
   * someone at work at the start.
   */
  const inputs = setup.inputs ?? readFacts(country);
  const pensioners = clamp(
    inputs.or(0, 'population_by_age', '65_plus') * inputs.or(0, 'pension_coverage'),
    0,
    0.9,
  );
  const population = own('population');
  const perPay = (1 - start.taxOnPay) / start.payPart;
  /** What people in each group have after tax for each dollar of pay, as at the start. */
  const perPayOf = afterTax.map((own, g) =>
    groupPay[g]![0]! > 0 ? own / groupPay[g]![0]! : perPay,
  );
  const kept: Month[] = [
    {
      inJobs: GROUP_IDS.map((_, group) => ({
        group,
        count: start.jobs[group]!,
        pay: groupPay[group]![0]!,
      })),
      others: [],
      out: [],
      alike: 0,
    },
  ];

  function record(month: number, now: PeopleNow): void {
    const { informal, informalEarned } = setup;
    const others: Kind[] = [];
    const inJobs = GROUP_IDS.map((_, g) => {
      const pay = groupPay[g]![month]!;
      const buysMore = groupMarketPay[g]![month]! > 0 ? pay / groupMarketPay[g]![month]! : 1;
      const earned = informalEarned[g]! * start.payPart * buysMore;
      const count = Math.max(0, now.atWork[g]! - informal[g]!);
      if (informal[g]! > 0) {
        others.push({ group: g, count: informal[g]!, pay: earned / informal[g]! });
      }
      const rest = pay * now.atWork[g]! - earned;
      return { group: g, count, pay: count > 1e-6 ? Math.max(0, rest / count) : 0 };
    });
    const hired = sumOf(now.hiredByState);
    if (hired > 0) {
      // What prices add is the same part for everyone, so any group tells it.
      const g = groupMarketPay.findIndex(pay => pay[month]! > 0);
      const buysMore = g < 0 ? 1 : groupPay[g]![month]! / groupMarketPay[g]![month]!;
      others.push({ count: hired, pay: setup.statePay * start.payPart * buysMore });
    }
    const { onPension, onDisability, pensionPay, disabilityPay } = now.leftForGood;
    const still = setup.benefitsPart(month);
    const out = GROUP_IDS.flatMap((_, group) => [
      { group, count: now.onBenefits[group]!, pay: afterTax[group]! * now.benefitRate * still },
      { group, count: now.onLonger[group]!, pay: afterTax[group]! * setup.benefitFloor * still },
      { group, count: onPension[group]!, pay: pensionPay[group]! * still },
      { group, count: onDisability[group]!, pay: disabilityPay[group]! * still },
    ]).filter(({ count }) => count > 0);
    const paid = sumOf(out.map(({ count }) => count));
    const onSupport = sumOf(now.onSupport);
    const nothing =
      sumOf(now.stillLooking) +
      sumOf(now.away.leftWorkforce) +
      sumOf(now.away.ill) +
      sumOf(now.away.crime) -
      paid -
      onSupport;
    kept[month] = {
      inJobs,
      others,
      out: [
        ...out,
        { count: onSupport, pay: setup.supportPay * still },
        { count: Math.max(0, nothing), pay: 0 },
      ],
      alike: now.levy / setup.total,
    };
  }

  const inside = GROUP_IDS.map(group =>
    taxonomy.occupations.flatMap((one, k) =>
      one.group === group && one.parent === undefined
        ? [{ k, ratio: factOf(country, 'pay_by_occupation', one.id)?.value }]
        : [],
    ),
  );
  /** The people of a group split over its occupations as they are that month. All together they get the pay of the group. */
  const split = (
    occupations: readonly OccupationSeries[],
    g: number,
    month: number,
    { count, pay, group }: Kind,
  ): Kind[] => {
    const own = group === undefined ? {} : { group };
    const known = inside[g]!.filter(({ ratio }) => ratio !== undefined && ratio > 0);
    const people = known.map(({ k }) => occupations[k]!.people[month]!);
    const all = sumOf(people);
    const paid = sumOf(people.map((one, j) => one * known[j]!.ratio!));
    return all > 0 && paid > 0
      ? people.map((one, j) => ({
          ...own,
          count: (count * one) / all,
          pay: (pay * known[j]!.ratio! * all) / paid,
        }))
      : [{ ...own, count, pay }];
  };
  const kinds = (occupations: readonly OccupationSeries[], month: number) => {
    const { inJobs, others, out } = kept[month]!;
    return {
      working: [...inJobs.flatMap((kind, g) => split(occupations, g, month, kind)), ...others],
      // Who lost a job is taken for one of the people who were in the group at the start.
      out: out.flatMap(({ group, ...kind }) =>
        group === undefined ? [kind] : split(occupations, group, 0, kind),
      ),
    };
  };

  function finish(occupations: readonly OccupationSeries[]): RunEarn | undefined {
    if (
      spread === undefined ||
      spread <= 0 ||
      median === undefined ||
      topTenth === undefined ||
      line === undefined ||
      population === undefined
    ) {
      return undefined;
    }
    const entries = kept.length;
    /** What one person at work must have after tax so that they and all who live from it reach the line. */
    const needed = (line * population * (1 - pensioners)) / setup.working0;
    const [middle, best, poor] = [0, 1, 2].map(() => new Float64Array(entries)) as [
      Float64Array,
      Float64Array,
      Float64Array,
    ];
    for (let m = 0; m < entries; m++) {
      const { working, out } = kinds(occupations, m);
      const families = [
        ...working.map(({ count, pay, group }) => ({
          count,
          pay: pay * (group === undefined ? perPay : perPayOf[group]!),
        })),
        ...out,
      ];
      middle[m] = payAt(working, spread, 0.5, middle[m - 1]);
      best[m] = payAt(working, spread, 0.9, best[m - 1]);
      poor[m] = partBelow(families, spread, needed - kept[m]!.alike);
    }
    // The curve is a rough one. What is published stands at the start, and the model says how it moves.
    const average =
      sumOf(kinds(occupations, 0).working.map(({ count, pay }) => count * pay)) / setup.working0;
    const moved = (published: number, model: Float64Array): Series => ({
      values: model.map((value, month) =>
        model === middle
          ? equation(
              'middle',
              (published * equation('middleNow', value, month)) /
                equation('middleBefore', model[0]!, month),
              month,
            )
          : equation(
              'high',
              (published * equation('highNow', value, month)) /
                equation('highBefore', model[0]!, month),
              month,
            ),
      ),
      baseline: published,
      causes: [],
    });
    const startOff = poor[0]! - (belowLine ?? 0);
    return {
      medianPay: moved(
        equation(
          'publishedMiddle',
          equation('middleShare', median) * equation('measuredAverage', average),
        ),
        middle,
      ),
      topTenthPay: moved(
        equation(
          'publishedHigh',
          equation('highShare', topTenth) * equation('measuredAverage', average),
        ),
        best,
      ),
      // Who needs just this much pays the tax of low pay, not that of the average.
      povertyLine: still(
        (needed * start.payPart) / (1 - (takenOf(start.payTax, needed) ?? start.taxOnPay)),
        entries,
      ),
      // Where even the start is far off, the way from pay to people is wrong for this country, and its moves would be too.
      ...(belowLine !== undefined &&
        Math.abs(startOff) <= MOST_OFF && {
          belowPovertyLine: {
            values: poor.map((share, month) =>
              equation(
                'poverty',
                clamp(
                  equation('povertyStart', belowLine, month) +
                    equation('nonPensioners', 1 - pensioners, month) *
                      (equation('povertyToday', share, month) -
                        equation('povertyBase', poor[0]!, month)),
                  0,
                  1,
                ),
                month,
              ),
            ),
            baseline: belowLine,
            causes: [],
          },
        }),
    };
  }

  return { record, finish, kinds };
}
