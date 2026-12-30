/**
 * Money: prices, and what the rate of the central bank does. A country's currency is an object that brings its bank's rule along
 * (currency.ts, centralBank.ts). Prices move along a flat Phillips curve, the bank says what rate it wishes, and spending and
 * investment feel the change in the real rate. Every number is a change from the start, so a run without a shock moves nothing and no
 * neutral rate is needed. See docs/model/money.md and docs/MONEY.md.
 */
import type { Cause, RunMoney } from '../../contract';
import type { Book } from './book';
import { CLOSE_WITHIN, FELT_WITHIN, type BankRule } from './centralBank';
import type { Currency } from './currency';
import type { Effects } from './effects';
import type { MoneyNow, Work } from './month';

/**
 * What a bank hears from abroad, by month. Each entry is of the month before, as with all that comes from other countries. In a run
 * of one country there is nothing to hear, and the others stay as they were.
 */
export interface BankAbroad {
  /** All countries of the run that share this money, seen together: each by its part of their GDP. */
  readonly together?: {
    /** Their part of the GDP of all who share it. */
    readonly weight: number;
    readonly inflation: ArrayLike<number>;
    readonly outputGap: ArrayLike<number>;
    readonly above: ArrayLike<number>;
    readonly felt: ArrayLike<number>;
  };
  /** The bank whose rate holds here too. */
  readonly anchor?: {
    /** Its rate at the start, for a country whose own isn't known. */
    readonly rate?: number;
    /** Its rate against its start, and how much more its bonds do, each a share a year. */
    readonly change: ArrayLike<number>;
    readonly bonds: ArrayLike<number>;
    /** Months until its gap closes, as people expect. */
    readonly lasts: ArrayLike<number>;
  };
}
/** What a country's money tells other countries after a month. */
export interface MoneyTold {
  readonly inflation: number;
  readonly outputGap: number;
  /** Inflation above what people expect, 0 where that isn't known. */
  readonly above: number;
  /** The part of a change of the rate that is felt, less than 1 in a slump. */
  readonly felt: number;
  readonly change: number;
  readonly bonds: number;
  readonly lasts: number;
}
const QUIET: MoneyTold = {
  inflation: 0,
  outputGap: 0,
  above: 0,
  felt: 1,
  change: 0,
  bonds: 0,
  lasts: 0,
};

export interface MoneySetup {
  readonly effects?: Effects;
  readonly gdp0?: number;
  readonly consumption0?: number;
  readonly investment0?: number;
  /**
   * Inflation at the start above what people expect for the years ahead, a share a year: where it is far above, the bank leans
   * less on unemployment. Read only when asked for; without it the bank leans in full.
   */
  readonly inflationAbove0?: () => number | undefined;
  /** What this country's bank hears from abroad, asked for each month. */
  readonly abroad?: () => BankAbroad | undefined;
  /** Months in the run, for the series that finish returns. Without it, finish returns nothing. */
  readonly months?: number;
  /** Pay that companies no longer pay for what they still make, dollars a year, as of last month. Without it nothing gets cheaper. */
  readonly savedPay?: () => number;
  /** Of what households buy, the share made at home, 1 without it. Only that part gets cheaper when costs here fall. */
  readonly madeAtHome?: number;
  /** For proofs only: every price this much of what it is, from the start, and nothing else. Nothing real may change by it. */
  readonly pricesTimes?: number;
}

export interface Money {
  step(month: number, work: Work, book: Book): MoneyNow;
  /** What other countries hear of the last month. */
  told(): MoneyTold;
  /** After the last month: the rate and prices for the run. Absent under 'none', where both stay as they were. */
  finish?(): RunMoney;
}

/** The money effects, read only where something is known of how a country's money works. */
export function readMoneyRules(effects: Effects) {
  return {
    slope: effects.of('phillips_slope'),
    kink: effects.of('phillips_kink'),
    anchoring: effects.of('inflation_anchoring'),
    onInflation: effects.of('rate_rule_inflation'),
    /** The rule's weight on last quarter's rate, per month. */
    smoothing: effects.of('rate_smoothing') ** (1 / 3),
    floor: effects.of('rate_floor'),
    bonds: effects.of('qe_points') / 100,
    onGdp: effects.of('rate_on_gdp'),
    inSlump: effects.of('rate_on_gdp_slump'),
    fade: effects.of('rate_unemployment_fade'),
    passOn: effects.of('cost_price_pass_through'),
    /** The share of its gap to unemployment that normal unemployment closes in a month. */
    follow: 1 - (1 - effects.of('nairu_follow_speed')) ** (1 / 12),
  };
}
export type MoneyRules = ReturnType<typeof readMoneyRules>;

/** Months in which a saving in costs comes to reach prices: the lag of cost_price_pass_through, "after some years". */
export const PASSED_WITHIN = 24;
/** Months after which normal unemployment begins to follow a rise that lasts: the lag of nairu_follow_speed. */
export const NORMAL_AFTER = 12;
/** A rise of unemployment over a year, as a share, from which money pushes as in a slump in full. Ours: a choice, below any recession. */
export const SLUMP_FROM = 0.005;
/**
 * The push of one point of real rate, felt in full, as a share of GDP, for each share of GDP that rate_on_gdp says it costs. With
 * it, a rate held a point higher costs rate_on_gdp of GDP after 18 months in the United States: what a household or company
 * spends less, the model makes into fewer jobs, less pay and less spending again. Measured with .tmp/money/calibrate.mjs.
 */
export const PUSH_PER_EFFECT = 0.6;
/** The words of the causes of the rate and of prices. */
const RATE_CAUSES = {
  prices: {
    up: 'Prices rise faster, so the central bank raises its rate',
    down: 'Prices rise more slowly, so the central bank lowers its rate',
    effects: ['rate_rule_inflation', 'rate_smoothing'],
  },
  sales: {
    up: 'Companies sell more than they can make, so the central bank raises its rate',
    down: 'Companies sell less than they could make, so the central bank lowers its rate until they sell it',
    effects: ['rate_on_gdp', 'rate_unemployment_fade', 'rate_on_gdp_slump', 'qe_points'],
  },
  floor: {
    up: 'The rate cannot go lower than its floor',
    down: 'The rate is held lower',
    effects: ['rate_floor'],
  },
  anchor: {
    up: 'The central bank that sets the rate for this country too raises it',
    down: 'The central bank that sets the rate for this country too lowers it',
    effects: [],
  },
} as const;
const PRICE_CAUSES = {
  slack: {
    up: 'Fewer people are out of work, so prices rise faster',
    down: 'People out of work buy less, so prices rise more slowly',
    effects: ['phillips_slope', 'phillips_kink'],
  },
  expectations: {
    up: 'People expect prices to rise faster',
    down: 'People expect prices to rise more slowly',
    effects: ['inflation_anchoring'],
  },
  costs: {
    up: 'Companies pay more to make what they sell, so prices rise',
    down: 'Companies make the same with fewer people, so they can sell it for less',
    effects: ['cost_price_pass_through'],
  },
} as const;

/** Prices stand still and the rate stays at its start. The same answer every month, so it costs nothing. */
function still(currency: Currency): Money {
  const { rate = 0 } = currency;
  const now: MoneyNow = Object.freeze({
    inflation: 0,
    priceLevel: 1,
    policyRate: rate,
    realRate: 0,
    ratePush: 0,
    spendingPush: 0,
    investmentPush: 0,
    cheaper: 0,
    costLevel: 1,
    expectedRate: () => currency.rate,
  });
  return { step: () => now, told: () => QUIET };
}

function moving(
  { kind, rate: known, decides }: Currency & { readonly kind: RunMoney['regime'] },
  rule: BankRule,
  setup: MoneySetup,
  e: MoneyRules,
): Money {
  const above0 = setup.inflationAbove0?.();
  const bank = rule({ rules: e, inflationAbove0: above0 });
  const gdp0 = setup.gdp0 ?? 0;
  const consumption0 = Math.max(0, setup.consumption0 ?? 0);
  const investment0 = Math.max(0, setup.investment0 ?? 0);
  const toHomes = consumption0 + investment0 > 0 ? consumption0 / (consumption0 + investment0) : 1;
  const at = {
    inflation: 0,
    expected: 0,
    felt: 0,
    priceLevel: 1,
    cheaper: 0,
    /** How far normal unemployment has followed the rise since the start. */
    normal: 0,
    /** What buyers paid people in informal work last month instead of companies, dollars a year. */
    informal: 0,
  };
  const months = setup.months ?? 0;
  const line = () => new Float64Array(months + 1);
  /** Where the rate isn't known, that of the bank it follows, from the first month on, and it isn't shown. */
  let rate0 = known ?? 0;
  const rates = line().fill(rate0);
  const prices = line().fill(setup.pricesTimes ?? 1);
  const costLevels = line().fill(1);
  const gaps: number[] = [];
  /** The output gap of each month, for what people expect of the rate. */
  const gapsOut: number[] = [];
  /** Months until the gap closes. How fast it has closed over the past year says it: where it hasn't, people expect the rate to stay where it is. */
  function closesWithin(gapNow: number, gapBefore: number): number {
    const closedAMonth = (Math.sign(-gapNow) * (gapNow - gapBefore)) / 12;
    return Math.abs(gapNow) < 1e-9
      ? 0
      : closedAMonth > 0
        ? Math.abs(gapNow) / closedAMonth
        : Infinity;
  }
  function expectedMean(years: number, away: number, lasts: number): number {
    const months = Math.max(1, Math.round(years * 12));
    let sum = 0;
    for (let t = 0; t < months; t++) {
      const back = t < lasts ? 1 : Math.max(0, 1 - (t - lasts) / CLOSE_WITHIN);
      sum += away * back;
    }
    return Math.max(e.floor, rate0 + sum / months);
  }
  const parts = {
    prices: line(),
    sales: line(),
    floor: line(),
    anchor: line(),
    slack: line(),
    expectations: line(),
    costs: line(),
  };
  const sums = { slack: 0, expectations: 0, costs: 0 };
  let told = QUIET;

  function step(month: number, { informalNet }: Work, book: Book): MoneyNow {
    // Slack as the literature and the rules measure it: unemployment above its start, written by the labour market this month.
    const gap = book.change('unemploymentRate', month);
    gaps[month] = gap;
    // Where unemployment stays high, what counts as normal follows it a little each year (hysteresis, Ball 1999): people long out
    // of work push pay and prices down less, and the push fades.
    at.normal += e.follow * ((gaps[month - NORMAL_AFTER] ?? 0) - at.normal);
    // What the rule leans on, as the Fed writes it: last month's GDP against what companies could make, the output gap. Jobs gone
    // because companies need fewer people leave what can be made as it was and no rate brings them back; jobs gone because
    // customers are missing leave goods unsold, and once sales are back at what companies can make the bank stops cutting.
    // What people in informal work make for buyers is no sale of companies, and no part of what companies could make.
    const sold = book.change('gdp', month - 1) - at.informal;
    // People hired beyond the start because sales rose make more this month, but that is the boom itself and not what companies
    // can make in normal times. Were they counted, GDP could never stand above it, and the bank would only ever cut.
    // And those of them whose old place waits for customers are counted there again: in normal times they work in it.
    const normally =
      book.change('capacity', month - 1) -
      book.part('capacity', 'grown', month - 1) -
      book.part('capacity', 'moved', month - 1);
    const outputGap = month > 1 && gdp0 > 0 ? (sold - normally) / gdp0 : 0;
    at.informal = informalNet;
    // Expectations hold most of a change in inflation at the target, and follow the rest within about a year.
    at.expected += ((1 - e.anchoring) * at.inflation - at.expected) / 12;
    // A flat Phillips curve: people out of work push prices down a little, and beyond the kink no further, because pay is
    // seldom cut in money terms.
    const pushed = e.slope * Math.min(gap - at.normal, e.kink);
    // Companies that make the same with fewer people pass a part of the pay they save on to their buyers, over some years. Prices
    // fall by it against what is made, and the fall is inflation like any other for those who buy and for the bank.
    // Prices as households pay them: what they buy from abroad is made at costs that didn't fall.
    const home = setup.madeAtHome ?? 1;
    const costsBefore = gdp0 > 0 ? 1 - (home * at.cheaper) / gdp0 : 1;
    if (setup.savedPay !== undefined) {
      at.cheaper += (e.passOn * Math.max(0, setup.savedPay()) - at.cheaper) / PASSED_WITHIN;
    }
    const costsNow = gdp0 > 0 ? Math.max(0.01, 1 - (home * at.cheaper) / gdp0) : 1;
    const costs = (costsNow / Math.max(0.01, costsBefore)) ** 12 - 1;
    at.inflation = at.expected + pushed + costs;
    const before = at.priceLevel;
    at.priceLevel *= (1 + at.inflation) ** (1 / 12);
    // This month's rise of prices, shared between its two parts by their parts of inflation.
    if (at.inflation !== 0) {
      const rise = at.priceLevel - before;
      sums.slack += (rise * pushed) / at.inflation;
      sums.expectations += (rise * at.expected) / at.inflation;
      sums.costs += (rise * costs) / at.inflation;
    }
    const { together, anchor } = setup.abroad?.() ?? {};
    rate0 = known ?? anchor?.rate ?? 0;
    // A bank of several countries looks at all of them. Each country has a copy of that bank, and all copies see the same, so they
    // set one rate.
    const seen =
      together === undefined
        ? { inflation: at.inflation, outputGap }
        : {
            weight: together.weight,
            inflation: together.inflation[month]!,
            outputGap: together.outputGap[month]!,
            above: together.above[month]!,
          };
    gapsOut[month] = seen.outputGap;
    const { forPrices, forGap } = bank.wish(seen);
    const ruled = forPrices + forGap;
    // Who holds on to other money, or uses it, has its bank's rate: the change arrives in full, or the money would leave.
    const wished = rate0 + ruled + (anchor?.change[month] ?? 0);
    const policyRate = Math.max(e.floor, wished);
    if (month <= months) {
      rates[month] = policyRate;
      prices[month] = at.priceLevel * (setup.pricesTimes ?? 1);
      parts.prices[month] = forPrices;
      parts.sales[month] = forGap;
      // What the floor adds: the rest, so that the parts add up to the rate's change.
      parts.floor[month] = policyRate - wished;
      parts.anchor[month] = anchor?.change[month] ?? 0;
      parts.slack[month] = sums.slack;
      parts.expectations[month] = sums.expectations;
      parts.costs[month] = sums.costs;
      costLevels[month] = costsNow;
    }
    // Below the floor, buying bonds stands in for part of the cut, up to qe_points.
    const bonds = anchor?.bonds[month] ?? Math.min(Math.max(0, e.floor - wished), e.bonds);
    const realRate = policyRate - bonds - rate0 - at.expected;
    // Money pushes less in a slump (Tenreyro and Thwaites): where unemployment has risen over the past year, a change of the real
    // rate comes to be felt only in part. Gradually, in full from half a point more out of work, so that a tiny rise doesn't flip
    // it and start a cycle of its own.
    const risen = month > 12 ? gap - book.change('unemploymentRate', month - 12) : gap;
    const sinking = Math.min(1, Math.max(0, risen / SLUMP_FROM));
    const felt = 1 - (1 - e.inSlump) * sinking;
    at.felt += (realRate * 100 * felt - at.felt) / FELT_WITHIN;
    bank.gave?.(policyRate - bonds - rate0, together?.felt[month] ?? felt);
    const lasts = anchor?.lasts[month] ?? closesWithin(seen.outputGap, gapsOut[month - 12] ?? 0);
    told = {
      inflation: at.inflation,
      outputGap,
      above: above0 === undefined ? 0 : above0 + at.inflation,
      felt,
      change: policyRate - rate0,
      bonds,
      lasts,
    };
    const push = PUSH_PER_EFFECT * e.onGdp * at.felt * gdp0;
    return {
      inflation: at.inflation,
      // What the rest of the model reads is never scaled by the probe: only the series it shows are.
      priceLevel: at.priceLevel,
      policyRate,
      realRate,
      ratePush: at.felt,
      spendingPush: push * toHomes,
      investmentPush: push * (1 - toHomes),
      cheaper: at.cheaper,
      costLevel: costsNow,
      expectedRate: (years: number) =>
        (known ?? anchor?.rate) === undefined
          ? undefined
          : expectedMean(years, policyRate - rate0, lasts),
    };
  }
  function finish(): RunMoney {
    const cause = (
      id: string,
      words: { up: string; down: string; effects: readonly string[] },
      values: Float64Array,
      from?: 'unemploymentRate',
    ): Cause => ({
      id,
      up: words.up,
      down: words.down,
      effects: words.effects,
      values,
      ...(from === undefined ? {} : { from, moves: 'opposite' as const }),
    });
    return {
      regime: kind,
      ...decides,
      ...(known !== undefined && {
        policyRate: {
          values: rates,
          baseline: rate0,
          causes: bank.moves
            ? [
                cause('prices', RATE_CAUSES.prices, parts.prices),
                cause('sales', RATE_CAUSES.sales, parts.sales),
                cause('floor', RATE_CAUSES.floor, parts.floor),
              ]
            : setup.abroad?.()?.anchor === undefined
              ? []
              : [
                  cause('anchor', RATE_CAUSES.anchor, parts.anchor),
                  cause('floor', RATE_CAUSES.floor, parts.floor),
                ],
        },
      }),
      costLevel: costLevels,
      priceLevel: {
        values: prices,
        baseline: 1,
        causes: [
          cause('slack', PRICE_CAUSES.slack, parts.slack, 'unemploymentRate'),
          cause('expectations', PRICE_CAUSES.expectations, parts.expectations),
          cause('costs', PRICE_CAUSES.costs, parts.costs),
        ],
      },
    };
  }
  // Without the months of a run, as in tests of one step, there is nothing to finish.
  return months === 0 ? { step, told: () => told } : { step, told: () => told, finish };
}

export function beginMoney(currency: Currency, setup: MoneySetup): Money {
  const { kind, bank } = currency;
  if (kind === 'none' || bank === undefined) {
    return still(currency);
  }
  if (setup.effects === undefined) {
    throw new Error(`Money "${kind}" needs the effects`);
  }
  return moving({ ...currency, kind }, bank, setup, readMoneyRules(setup.effects));
}
