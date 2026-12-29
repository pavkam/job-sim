/**
 * Money: prices and the central bank's rate. A country picks its kind of money in its definition; 'none' is the model as it was,
 * where prices stand still and the rate stays where it started. The others move prices along a flat Phillips curve and the rate
 * by the central bank's rule, and push spending and investment by the change in the real rate. Every number is a change from the
 * start, so a run without a shock moves nothing and no neutral rate is needed. See docs/model/money.md and docs/MONEY.md.
 */
import type { RunMoney } from '../../contract';
import type { Book } from './book';
import type { Implementation } from './define';
import type { Effects } from './effects';
import type { MoneyNow, Work } from './month';

export interface MoneySetup {
  /** The central bank's rate at the start, a share a year. Read only when asked for, so that a run names only facts it uses. */
  readonly policyRate0: () => number;
  /** The country's part of the GDP of its currency union. Read only for a union. */
  readonly unionWeight?: () => number;
  readonly effects?: Effects;
  readonly gdp0?: number;
  readonly consumption0?: number;
  readonly investment0?: number;
  /** Holds the rate this far above its start, a share a year: 0 for "what if the central bank did nothing", and to calibrate. */
  readonly heldAt?: number;
}

export interface Money {
  step(month: number, work: Work, book: Book): MoneyNow;
  /** After the last month: the rate and prices for the run. Absent under 'none', where both stay as they were. */
  finish?(): RunMoney;
}

/** The money effects, read only where a country's money isn't 'none'. */
export function readMoneyRules(effects: Effects) {
  return {
    slope: effects.of('phillips_slope'),
    kink: effects.of('phillips_kink'),
    anchoring: effects.of('inflation_anchoring'),
    onInflation: effects.of('rate_rule_inflation'),
    onWithout: effects.of('rate_rule_unemployment'),
    /** The rule's weight on last quarter's rate, per month. */
    smoothing: effects.of('rate_smoothing') ** (1 / 3),
    floor: effects.of('rate_floor'),
    bonds: effects.of('qe_points') / 100,
    onGdp: effects.of('rate_on_gdp'),
  };
}
export type MoneyRules = ReturnType<typeof readMoneyRules>;

/** Months in which a change in the real rate comes to be felt in full by those who borrow and spend. */
export const FELT_WITHIN = 6;
/**
 * The push of one point of real rate, felt in full, as a share of GDP, for each share of GDP that rate_on_gdp says it costs. With
 * it, a rate held a point higher costs rate_on_gdp of GDP after 18 months in the United States: what a household or company
 * spends less, the model makes into fewer jobs, less pay and less spending again. Measured with .tmp/money/calibrate.mjs.
 */
export const PUSH_PER_EFFECT = 0.6;

/** Prices stand still and the rate stays at its start. The same answer every month, so it costs nothing. */
function none(setup: MoneySetup): Money {
  const now: MoneyNow = Object.freeze({
    inflation: 0,
    priceLevel: 1,
    get policyRate() {
      return setup.policyRate0();
    },
    realRate: 0,
    ratePush: 0,
    spendingPush: 0,
    investmentPush: 0,
  });
  return { step: () => now };
}

/** How much of the bank's rule the country's own slump moves. */
function weightOf(use: Implementation<'money'>, setup: MoneySetup): number {
  if (use === 'target') {
    return 1;
  }
  if (use === 'union') {
    // A union's bank looks at all members together; one member moves it by its part of their GDP.
    return setup.unionWeight?.() ?? 0;
  }
  // A peg imports the rate of its anchor, which a slump here doesn't move.
  return 0;
}

function moving(use: Implementation<'money'>, setup: MoneySetup, e: MoneyRules): Money {
  const rate0 = setup.policyRate0();
  const weight = weightOf(use, setup);
  const gdp0 = setup.gdp0 ?? 0;
  const consumption0 = Math.max(0, setup.consumption0 ?? 0);
  const investment0 = Math.max(0, setup.investment0 ?? 0);
  const toHomes = consumption0 + investment0 > 0 ? consumption0 / (consumption0 + investment0) : 1;
  const at = { inflation: 0, expected: 0, wished: 0, felt: 0, priceLevel: 1 };

  function step(month: number, _work: Work, book: Book): MoneyNow {
    // Slack as the literature and the rules measure it: unemployment above its start, written by the labour market this month.
    const gap = book.change('unemploymentRate', month);
    // Expectations hold most of a change in inflation at the target, and follow the rest within about a year.
    at.expected += ((1 - e.anchoring) * at.inflation - at.expected) / 12;
    // A flat Phillips curve: people out of work push prices down a little, and beyond the kink no further, because pay is
    // seldom cut in money terms.
    at.inflation = at.expected + e.slope * Math.min(gap, e.kink);
    at.priceLevel *= (1 + at.inflation) ** (1 / 12);
    // The bank's rule on its own slump, smoothed. Below the floor it is kept as a wish, so the rate stays low for longer after.
    const rule = e.onInflation * at.inflation + e.onWithout * gap;
    at.wished = e.smoothing * at.wished + (1 - e.smoothing) * weight * rule;
    const wished = rate0 + (setup.heldAt ?? at.wished);
    const policyRate = Math.max(e.floor, wished);
    // Below the floor, buying bonds stands in for part of the cut, up to qe_points.
    const bonds = Math.min(Math.max(0, e.floor - wished), e.bonds);
    const realRate = policyRate - bonds - rate0 - at.expected;
    at.felt += (realRate * 100 - at.felt) / FELT_WITHIN;
    const push = PUSH_PER_EFFECT * e.onGdp * at.felt * gdp0;
    return {
      inflation: at.inflation,
      priceLevel: at.priceLevel,
      policyRate,
      realRate,
      ratePush: at.felt,
      spendingPush: push * toHomes,
      investmentPush: push * (1 - toHomes),
    };
  }
  return { step };
}

export function beginMoney(use: Implementation<'money'>, setup: MoneySetup): Money {
  if (use === 'none') {
    return none(setup);
  }
  if (use !== 'target' && use !== 'union' && use !== 'peg') {
    throw new Error(`Money "${use}" does not run yet`);
  }
  if (setup.effects === undefined) {
    throw new Error(`Money "${use}" needs the effects`);
  }
  return moving(use, setup, readMoneyRules(setup.effects));
}
