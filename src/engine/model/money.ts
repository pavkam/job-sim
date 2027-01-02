import { equation } from './named';
import { MATERIAL_EFFECTS } from '../commodities';
/**
 * Money: prices, and what the rate of the central bank does. A country's currency is an object that brings its bank's rule along
 * (currency.ts, centralBank.ts). Prices move along a flat Phillips curve, the bank says what rate it wishes, and spending and
 * investment feel the change in the real rate. Every number is a change from the start, so a run without a shock moves nothing and no
 * neutral rate is needed. See docs/model/money.md and docs/MONEY.md.
 */
import type { Cause, PriceGoal, RunMoney } from '../../contract';
import type { Book } from './book';
import type { Calming } from './calming';
import { CLOSE_WITHIN, FELT_WITHIN, type BankRule } from './centralBank';
import type { Currency } from './currency';
import type { Effects } from './effects';
import { gapAhead } from './gapAhead';
import { importsAhead } from './importsAhead';
import { gapSeen, withFellBack } from './gapSeen';
import { againstUsual } from './usualOutput';
import type { MoneyNow, Work } from './month';
import type { Output } from './output';
import type { ExpectedNow } from './capitalCost';
import { inWhatItBuys, type ExpectPrices, type PricesNow } from './pricePath';
import { learnsToStay, type ExpectRate, type RateNow, type RatePath } from './ratePath';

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
    readonly short: ArrayLike<number>;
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
    /** What people expect of its rate. Nothing where they go by `lasts`. */
    readonly paths?: readonly (RatePath | undefined)[];
  };
  /** The bank whose money this one holds its own close to, with a rate of its own. */
  readonly heldTo?: { readonly rate?: number; readonly change: ArrayLike<number> };
}
/** What a country's money tells other countries after a month. */
export interface MoneyTold {
  readonly inflation: number;
  /** What its bank leans on: people out of work, or goods that are short. */
  readonly outputGap: number;
  /** What companies made against what they could make. */
  readonly unsold: number;
  /** What is asked for against what all here would make, each as much as they can (usualOutput.ts). Absent where nobody hires for customers. */
  readonly fromUsual?: number;
  /** What is asked for beyond what can be made, as its bank sees it. */
  readonly short: number;
  /** Inflation above what people expect, 0 where that isn't known. */
  readonly above: number;
  /** The part of a change of the rate that is felt, less than 1 in a slump. */
  readonly felt: number;
  readonly change: number;
  readonly bonds: number;
  readonly lasts: number;
  /** What people expect of its bank's rate, under the new rules. */
  readonly path?: RatePath;
  /** Where its bank stands, from which that path begins. */
  readonly bankNow: RateNow;
  /** What money earns more here than at the start until people expect that to end, after inflation, as a share of it. */
  readonly interest: number;
  /** What is made here against the start, as a log. */
  readonly homePrices: number;
  /** What the cut that the floor holds back would have made its money worth less, as a share, like `interest`. */
  readonly heldBack: number;
  /** By how much its bank would change its rate, if there were no floor. */
  readonly wished: number;
}
const QUIET: MoneyTold = {
  inflation: 0,
  outputGap: 0,
  unsold: 0,
  short: 0,
  above: 0,
  felt: 1,
  change: 0,
  bonds: 0,
  lasts: 0,
  bankNow: { needed: 0, forGap: 0, forPrices: 0 },
  interest: 0,
  homePrices: 0,
  heldBack: 0,
  wished: 0,
};

export interface MoneySetup {
  readonly effects?: Effects;
  readonly gdp0?: number;
  readonly consumption0?: number;
  readonly investment0?: number;
  /**
   * How prices calm down by themselves: while they rise far faster than people expect for the years ahead, the bank leans less on
   * unemployment. Without it the bank leans in full.
   */
  readonly calming?: Calming | undefined;
  /** What this country's bank hears from abroad, asked for each month. */
  readonly abroad?: () => BankAbroad | undefined;
  /** Whether what happens here happens in this country alone, and not to the other members of its union. True without it. */
  readonly alone?: boolean;
  /** How much pay usually rises a year, with prices. It can fall behind them by as much without a cut in money. */
  readonly usualRise?: number;
  /** The mean rate of the other banks at the start, where the same happens in their countries. Without it they stand still. */
  readonly rateAbroad?: number;
  /** By how much those banks would change their rates in a month. Asked for only once a floor makes them differ from this one. */
  readonly wishedAbroad?: (month: number) => number;
  /** Where those banks stand, for the path of their rate that everybody expects. Asked for as `wishedAbroad` is. */
  readonly bankAbroad?: (month: number) => RateNow;
  /**
   * Months that trade needs to answer prices. With it, and only with `expects`, a gap between rates counts along the path that everybody
   * expects (gapAhead.ts). Without it the gap of the day counts for the same time in every month.
   */
  readonly tradeMonths?: number;
  /** What people are paid, as a share of GDP at the start. */
  readonly payShare?: number;
  /** Unemployment at the start, a share of all who could work. */
  readonly unemployment0?: number;
  /** Months in the run, for the series that finish returns. Without it, finish returns nothing. */
  readonly months?: number;
  /** Pay that companies no longer pay for what they still make, dollars a year, as of last month. Without it nothing gets cheaper. */
  readonly savedPay?: () => number;
  /** What companies made last month against what they could make in normal times, a share of GDP at the start (output.ts). */
  readonly gap?: () => number;
  /**
   * What was asked for last month against all that its people could make, whether machines stand ready for them or not (output.ts). Where
   * it is given, the bank goes by it: machines can be bought, and a low rate is what gets them bought. Without it the bank goes by
   * `gap`, forgets who is idle once machines have worn out, and never sees a shortage that its own low rate brings.
   */
  readonly unmade?: Output['unmade'];
  /** Whether the bank counts those as idle who fell back on informal work. Only with `unmade`. */
  readonly seesInformal?: boolean;
  /**
   * Whether the bank answers how prices will move when its rate works: by then the gap is closed, so what is left is what people expect.
   * Without it, it answers how they moved in the last month, a part of which it has ended already.
   */
  readonly looksAhead?: boolean;
  /** A one-off change in the price on local sales last month. */
  readonly marketInflation?: (month: number) => number;
  readonly priceGoal?: PriceGoal;
  readonly aim?: NonNullable<RunMoney['aim']>;
  /**
   * By how much of its price a dollar of what households buy costs less to make than at the start, before companies keep a part:
   * because fewer people make it, and because pay is lower by `paySaved` dollars a year in all. Without it, by the size of GDP.
   */
  readonly materials?: () => number;
  readonly inPrices?: (paySaved: number) => { readonly machines: number; readonly pay: number };
  /** Of what households buy, the share made at home, 1 without it. Only that part gets cheaper when costs here fall. */
  readonly madeAtHome?: number;
  /** What the country's money is worth this month against the start, from the news of the month before (worth.ts). */
  readonly worth?: (month: number) => number;
  /** How much more it buys abroad against what is made here, once `worth` was asked. Its worth where nobody tells. */
  readonly buysAbroad?: () => number;
  /** How far prices here moved from those where the money is decided, as a logarithm, as of last month. 0 where they are the same. */
  readonly pricesApart?: () => number;
  /** What lenders pay more for the money for what it earns more, as a logarithm, less what its bank sells of it against that. */
  readonly forInterest?: () => number;
  /**
   * What tenants pay less, after inflation, as of last month: a share of all that households spend. Undefined where nobody knows what
   * they pay.
   */
  readonly savedOnRent?: () => number;
  /**
   * What people make of where the bank and prices stand, and the months in which the country's slumps faded. Without it they expect a
   * rate to stay as long again as it already has.
   */
  readonly expects?: {
    readonly rate: ExpectRate;
    readonly prices: ExpectPrices;
    readonly gapFades: number;
  };
  /** For proofs only: every price this much of what it is, from the start, and nothing else. Nothing real may change by it. */
  readonly pricesTimes?: number;
  readonly shopPrices?: (month: number) => { readonly perDollar: number };
}

export interface Money {
  step(month: number, work: Work, book: Book): MoneyNow;
  /** What other countries hear of the last month. */
  told(): MoneyTold;
  /** After the last month: the rate and prices for the run. Absent under 'none', where both stay as they were. */
  finish?(): RunMoney;
}

/** All three prices are expressed as changes from the initial path, in the same units. */
export function expectedNextMonth(
  expected: number,
  inflation: number,
  goal: number,
  anchoring: number,
): number {
  return expected + ((1 - anchoring) * inflation + anchoring * goal - expected) / 12;
}

/** The money effects, read only where something is known of how a country's money works. */
export function readMoneyRules(effects: Effects) {
  return {
    slope: effects.of('phillips_slope'),
    anchoring: effects.of('inflation_anchoring'),
    onInflation: effects.of('rate_rule_inflation'),
    /** The rule's weight on last quarter's rate, per month. */
    smoothing: effects.of('rate_smoothing') ** (1 / 3),
    floor: effects.of('rate_floor'),
    bonds: effects.of('qe_points') / 100,
    onGdp: effects.of('rate_on_gdp'),
    inSlump: effects.of('rate_on_gdp_slump'),
    fade: effects.of('rate_unemployment_fade'),
    /** How far off a bank's own reading of unsold goods may be, as a share of GDP. */
    gapUnsure: Math.max(1e-6, effects.of('bank_gap_unsure')),
    passOn: effects.of('cost_price_pass_through'),
    /** Months until pay has followed what it follows. */
    payMonths: Math.max(1, effects.of('pay_adjust_months')),
    /** Months of a gap between the rates of two banks that people reckon with, all added up while it fades. */
    gapLasts: effects.of('rate_gap_lasts_months'),
    /** The share of cuts of pay in money that never come. */
    neverCut: effects.of('pay_never_cut'),
    /** The part of what households owe that is repaid in a month and lent anew. */
    loansRepaid: 1 / Math.max(1, 12 * effects.of('household_loan_years')),
  };
}
export type MoneyRules = ReturnType<typeof readMoneyRules>;

/** Months in which a saving in costs comes to reach prices: the lag of cost_price_pass_through, "after some years". */
export const PASSED_WITHIN = 24;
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
    effects: [
      'rate_on_gdp',
      'rate_unemployment_fade',
      'bank_gap_unsure',
      'rate_on_gdp_slump',
      'qe_points',
    ],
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
  materials: {
    up: 'Fuel, ores and food cost more in the world',
    down: 'Fuel, ores and food cost less in the world',
    effects: [...MATERIAL_EFFECTS, 'cost_price_pass_through'],
  },
  shop: {
    up: 'Taxes raise the price buyers pay',
    down: 'Tax cuts lower the price buyers pay',
    effects: [],
  },
  slack: {
    up: 'Companies are asked for more than they can make, so they ask higher prices',
    down: 'Companies can’t sell all they could make, so they ask lower prices',
    effects: ['phillips_slope'],
  },
  expectations: {
    up: 'People expect prices to rise faster',
    down: 'People expect prices to rise more slowly',
    effects: ['inflation_anchoring'],
  },
  pay: {
    up: 'Fewer people look for work, so pay rises and things cost more to make',
    down: 'More people look for work, so pay is lower and things cost less to make',
    effects: ['wage_curve', 'pay_adjust_months', 'cost_price_pass_through'],
  },
  costs: {
    up: 'Companies pay more to make what they sell, so prices rise',
    down: 'Companies make the same with fewer people, so they can sell it for less',
    effects: ['cost_price_pass_through'],
  },
  imports: {
    up: 'The country’s money is worth less, so what comes from abroad costs more',
    down: 'The country’s money is worth more, so what comes from abroad costs less',
    effects: ['cost_price_pass_through', 'trade_price_years'],
  },
  level: {
    up: 'Prices fell behind those of the countries that share this money or set its worth, so pay and prices catch up',
    down: 'Prices got ahead of those of the countries that share this money or set its worth, so pay and prices follow them down',
    effects: ['pay_adjust_months', 'pay_never_cut'],
  },
  rents: {
    up: 'Rents rise more, or fall less, than other prices',
    down: 'Tenants can pay less, so new leases cost less',
    effects: ['rent_new_contract_income'],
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
    costLevel: 1,
    pricesAgainstLoans: 0,
    value: 1,
    homePrice: 1,
    homeCost: 1,
    importsDearer: 0,
    expectedRate: () => currency.rate,
    rateMoved: 0,
    expectedMoved: () => 0,
  });
  return { step: () => now, told: () => QUIET };
}

function moving(
  { kind, rate: known, decides }: Currency & { readonly kind: RunMoney['regime'] },
  rule: BankRule,
  setup: MoneySetup,
  e: MoneyRules,
): Money {
  const bank = rule({
    rules: e,
    ...(setup.alone !== undefined && { alone: setup.alone }),
  });
  const gdp0 = setup.gdp0 ?? 0;
  const payShare = Math.min(1, Math.max(0, setup.payShare ?? 0));
  const consumption0 = Math.max(0, setup.consumption0 ?? 0);
  const investment0 = Math.max(0, setup.investment0 ?? 0);
  const toHomes = consumption0 + investment0 > 0 ? consumption0 / (consumption0 + investment0) : 1;
  const at = {
    inflation: 0,
    expected: 0,
    /** The inflation that people reckoned with when they took the loans they still owe, on average. */
    inLoans: 0,
    /** How far prices, as a logarithm, have moved away from what those loans reckoned with. */
    unexpected: 0,
    felt: 0,
    /** Of everything but rent. */
    priceLevel: 1,
    /** All prices against those without rent. */
    withRents: 1,
    cheaper: 0,
    /** How much dearer what is bought abroad is by now in the shops, because the money is worth less. */
    dearer: 0,
    /** The same because pay is lower. */
    cheaperByPay: 0,
    materials: 0,
    /** Whether a floor has made this bank and the others differ. */
    parted: false,
  };
  const months = setup.months ?? 0;
  const line = () => new Float64Array(months + 1);
  /** Where the rate isn't known, that of the bank it follows, from the first month on, and it isn't shown. */
  let rate0 = known ?? 0;
  const rates = line().fill(rate0);
  const prices = line().fill(setup.pricesTimes ?? 1);
  const costLevels = line().fill(1);
  const homePrices = line().fill(1);
  const worth = line().fill(1);
  /**
   * How long something has been away from its start, as the mean age of the distance in months: what is new in it is young, and what
   * closes takes its age along. Who knows only how long it has lasted can do no better than to expect that it lasts as long again.
   */
  function beginAge(): (distance: number) => number {
    let [age, last] = [0, 0];
    return distance => {
      const stayed = distance * last > 0 ? Math.min(Math.abs(distance), Math.abs(last)) : 0;
      age = stayed > 0 ? ((age + 1) * stayed) / Math.abs(distance) : 0;
      last = distance;
      return age;
    };
  }
  const ageOfRate = beginAge();
  /** What of the gap, and of what it does to prices, people take to stay. Read only where that is learned. */
  const learnsOver = setup.expects?.gapFades ?? 1;
  const rateStays = learnsToStay(learnsOver);
  const pushStays = learnsToStay(learnsOver);
  function expectedMean(years: number, away: number, lasts: number, normal: number): number {
    const months = Math.max(1, Math.round(years * 12));
    let sum = 0;
    for (let t = 0; t < months; t++) {
      const back = t < lasts ? 1 : Math.max(0, 1 - (t - lasts) / CLOSE_WITHIN);
      sum += normal + (away - normal) * back;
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
    pay: line(),
    costs: line(),
    imports: line(),
    materials: line(),
    level: line(),
    rents: line(),
    shop: line(),
  };
  const sums = { slack: 0, expectations: 0, pay: 0, costs: 0, imports: 0, materials: 0, level: 0 };
  let told = QUIET;
  let previousPay = 1;
  const proposal = kind === 'target' && bank.moves ? setup.priceGoal : undefined;
  if (proposal && (!Number.isFinite(proposal.by) || proposal.by < 0)) {
    throw new Error('The rise in the price goal must be a non-negative annual share');
  }
  let announced: RunMoney['priceGoal'];
  let atFloor = false;

  function step(month: number, { paySaved, skillLoss, payIndex }: Work, book: Book): MoneyNow {
    const fixedPay = previousPay;
    previousPay = payIndex ?? 1;
    const gap = book.change('unemploymentRate', month);
    // Two gaps. A company asks less for goods that it could really make and can't sell. A bank looks at people (gapSeen.ts).
    const outputGap = month > 1 ? (setup.gap?.() ?? 0) : 0;
    const people = -gap / (1 - (setup.unemployment0 ?? 0));
    const wantedOfPeople = (month > 1 ? setup.unmade?.() : undefined) ?? {
      goods: outputGap,
      byHired: 0,
      byLetGo: 0,
      waiting: 0,
      hires: false,
      perPerson: 1,
      fuller: 0,
      informal: 0,
    };
    // Only where a rule asks for it.
    const fellBack = () => ({
      people: book.part('employed', 'informal', month) / book.series.employed.baseline,
      sells: wantedOfPeople.informal,
    });
    const asSeen = { ...wantedOfPeople, people };
    const counted = setup.seesInformal ? withFellBack(asSeen, fellBack()) : asSeen;
    // At most the extra idle people. Skill loss by itself never makes the economy overheat.
    const unavailable =
      skillLoss && book.series.employed.baseline > 0
        ? Math.min(Math.max(0, -counted.people), skillLoss / book.series.employed.baseline)
        : 0;
    const { gap: forBank, short } = gapSeen({
      ...counted,
      people: unavailable > 0 ? counted.people + unavailable : counted.people,
      unsure: e.gapUnsure,
      idleCanMakeIt: setup.unmade !== undefined,
    });
    const fromUsual = wantedOfPeople.hires ? againstUsual(asSeen, fellBack()) : undefined;
    // Expectations hold most of a change in inflation at the target, and follow the rest within about a year.
    // The announcement follows the first blocked cut. A credible change shifts the anchor immediately,
    // just once. Later surprises matter only relative to the new anchor.
    const previous = announced?.believed === 'everybody' ? announced.by : 0;
    const aim = setup.aim;
    const anchoring =
      aim &&
      (aim.basis === 'observed prices' || month < aim.month) &&
      announced?.believed !== 'everybody'
        ? 0
        : e.anchoring;
    at.expected = expectedNextMonth(at.expected, at.inflation, previous, anchoring);
    if (proposal && proposal.by > 0 && !announced && atFloor) {
      announced = { ...proposal, month };
      if (proposal.believed === 'everybody') {
        at.expected += proposal.by;
      }
    }
    const goal = announced?.by ?? 0;
    const believed = announced?.believed === 'everybody' ? goal : 0;
    // Companies that make the same with fewer people pass a part of the pay they save on to their buyers, over some years. Where more
    // people look for work, pay is lower for all, and that gets to prices the same way. Prices fall by both against what is made, and
    // the fall is inflation like any other for those who buy and for the bank.
    // Prices as households pay them: what they buy from abroad is made at costs that didn't fall.
    const home = setup.madeAtHome ?? 1;
    const levelAt = (cheaper: number, dearer = 0): number =>
      Math.max(0.01, 1 - cheaper + (1 - home) * dearer);
    const levelNow = (): number => levelAt(at.cheaper + at.cheaperByPay + at.materials, at.dearer);
    const share = (dollars: number): number => (gdp0 > 0 ? (home * dollars) / gdp0 : 0);
    const less = setup.inPrices?.(paySaved) ?? {
      machines: share(Math.max(0, setup.savedPay?.() ?? 0)),
      pay: share(paySaved),
    };
    const before0 = levelNow();
    at.cheaper += (e.passOn * less.machines - at.cheaper) / PASSED_WITHIN;
    const withMachines = levelNow();
    at.cheaperByPay += (e.passOn * less.pay - at.cheaperByPay) / PASSED_WITHIN;
    const costsNow = levelNow();
    const costs = (withMachines / before0) ** 12 - 1;
    const byPay = (costsNow / withMachines) ** 12 - 1;
    // Companies that can't sell what they could make ask less for it. The slope is measured per person out of work, so what is unsold
    // counts as the people who would make it. Where machines do the work of those out of work, nothing is unsold.
    const unsold = -outputGap * (1 - (setup.unemployment0 ?? 0));
    // The slope was measured on all that happens to prices in a slump, lower pay among it. Pay is this part of what things cost and
    // moves prices on its own above, also for people whose work machines do.
    const asked = (1 - e.passOn * payShare) * e.slope * unsold;
    // Pay follows these prices, or companies would sell for less than it costs them to make things. It can fall behind by as much as
    // it usually rises and nobody gets less money. Beyond that it takes cuts, and a part of those never comes, nor does that part of
    // the fall of prices. Prices that already fall for lower pay use up the same room.
    // Pay also follows what people live on, a part of which is made abroad. Where prices here got ahead of those where the money is
    // decided, that part got cheaper for them, so pay and prices here come down until they are level again. With a money of its own
    // that is never so: what prices do here is in what the money is worth.
    const living = ((1 - home) * (Math.exp(-(setup.pricesApart?.() ?? 0)) - 1) * 12) / e.payMonths;
    const wanted = asked + living;
    const cuts = Math.max(0, -(at.expected + wanted + byPay) - Math.max(0, setup.usualRise ?? 0));
    const kept = wanted < 0 ? Math.min(-wanted, e.neverCut * cuts) : 0;
    const pushed = asked + (asked < 0 ? (kept * asked) / Math.min(asked, wanted) : 0);
    const follows = wanted + kept - pushed;
    // What is bought abroad is paid in other moneys. Where this one is worth less, it costs more, and that reaches the shops as
    // any cost does.
    const value = setup.worth?.(month) ?? 1;
    // What prices did here is in its worth too, and those are paid with money of the same worth, so only the rest counts.
    const buysAbroad = setup.buysAbroad?.() ?? value;
    at.dearer += (e.passOn * (1 / buysAbroad - 1) - at.dearer) / PASSED_WITHIN;
    const withImports = levelNow();
    const imports = (withImports / costsNow) ** 12 - 1;
    at.materials = setup.materials?.() ?? 0;
    const costLevel = levelNow();
    const materials = (costLevel / withImports) ** 12 - 1;
    /** What is made here alone costs this much of the start to make. */
    const homeCost = levelAt(at.cheaper + at.cheaperByPay);
    /** The rise of everything but rent. */
    const inflation = at.expected + pushed + follows + byPay + costs + imports + materials;
    const before = at.priceLevel;
    const allBefore = before * at.withRents;
    at.priceLevel = equation(
      'beforeRent',
      equation('previousPrices', at.priceLevel) *
        equation('monthFactor', (1 + equation('inflation', inflation)) ** (1 / 12)),
    );
    // What people and the bank see holds the rents too. Those of this month come after prices, so it is last month's.
    const withRents = Math.max(0.01, 1 - (setup.savedOnRent?.() ?? 0));
    at.inflation = (1 + inflation) * (withRents / at.withRents) ** 12 - 1;
    at.withRents = withRents;
    // A loan is owed in money, and its rate already holds the inflation that people expected that day. So it only weighs more or less
    // by what nobody expected. Each month a part of all loans is repaid, and new ones are made at the prices and hopes of the day.
    // Rents are left out: what a tenant saves on one is counted as such, and an owner's pay isn't lower for it.
    at.unexpected += Math.log((1 + inflation) / (1 + at.inLoans)) / 12;
    at.unexpected *= 1 - e.loansRepaid;
    at.inLoans += e.loansRepaid * (at.expected - at.inLoans);
    // This month's rise of prices, shared between its two parts by their parts of inflation.
    if (inflation !== 0) {
      const rise = at.priceLevel - before;
      sums.slack += (rise * pushed) / inflation;
      sums.expectations += (rise * at.expected) / inflation;
      sums.pay += (rise * byPay) / inflation;
      sums.costs += (rise * costs) / inflation;
      sums.imports += (rise * imports) / inflation;
      sums.materials += (rise * materials) / inflation;
      sums.level += (rise * follows) / inflation;
    }
    const { together, anchor } = setup.abroad?.() ?? {};
    rate0 = known ?? anchor?.rate ?? 0;
    // A premium reflects a shortage that has already cleared. It enters today's price news only.
    const pricesForBank = setup.looksAhead
      ? at.expected
      : at.inflation + (setup.marketInflation?.(month) ?? 0);
    // A bank of several countries looks at all of them. Each country has a copy of that bank, and all copies see the same, so they
    // set one rate.
    const above =
      setup.calming === undefined ? 0 : setup.calming.above(month) + at.inflation - goal;
    const seen =
      together === undefined
        ? {
            inflation: pricesForBank,
            ...(goal && { goal }),
            outputGap: forBank,
            short,
            above,
            levels: () => ({
              prices: allBefore,
              output: 1 + (month > 1 ? book.change('gdp', month - 1) / gdp0 : 0),
              // What last month's pay for the starting mix of jobs bought at last month's prices.
              realPay: fixedPay / before0,
            }),
          }
        : {
            weight: together.weight,
            inflation: together.inflation[month]!,
            outputGap: together.outputGap[month]!,
            short: together.short[month]!,
            above: together.above[month]!,
          };
    const { forPrices, forGap, needed } = bank.wish(seen);
    const ruled = forPrices + forGap;
    // Who holds on to other money, or uses it, has its bank's rate: the change arrives in full, or the money would leave.
    const wished = rate0 + ruled + (anchor?.change[month] ?? 0);
    // The rate is shown against its path without the shock, as prices are. Where that path comes down as prices calm down, there is
    // less room above the floor. Only for a bank of its own: the path of one member says nothing of a union's bank.
    const usual = kind === 'target' ? (setup.calming?.usualRate(month) ?? 0) : 0;
    const floor = Math.max(e.floor, Math.min(rate0, e.floor - usual));
    const policyRate = equation(
      'interest',
      Math.max(equation('floor', floor), equation('wish', wished)),
    );
    atFloor = wished < floor;
    if (month <= months) {
      rates[month] = policyRate;
      prices[month] = equation(
        'priceLevel',
        at.priceLevel *
          equation('rentFactor', withRents) *
          equation('baseFactor', setup.pricesTimes ?? 1),
      );
      // A step in a tax changes the price at the till. It is not expected to repeat in wages or next year's inflation.
      if (setup.shopPrices) {
        parts.shop[month] = prices[month] * setup.shopPrices(month).perDollar;
        prices[month] = equation(
          'priceWithTax',
          prices[month] + equation('shopPrices', parts.shop[month]),
        );
      }
      parts.prices[month] = forPrices;
      parts.sales[month] = forGap;
      // What the floor adds: the rest, so that the parts add up to the rate's change.
      parts.floor[month] = policyRate - wished;
      parts.anchor[month] = anchor?.change[month] ?? 0;
      parts.slack[month] = sums.slack;
      parts.expectations[month] = sums.expectations;
      parts.pay[month] = sums.pay;
      parts.costs[month] = sums.costs;
      parts.imports[month] = sums.imports;
      parts.materials[month] = sums.materials;
      parts.level[month] = sums.level;
      parts.rents[month] = at.priceLevel * (withRents - 1) * (setup.pricesTimes ?? 1);
      costLevels[month] = costLevel;
      homePrices[month] = (at.priceLevel * homeCost) / costLevel;
      worth[month] = value;
    }
    // Below the floor, buying bonds stands in for part of the cut, up to qe_points.
    const bonds = anchor?.bonds[month] ?? Math.min(Math.max(0, floor - wished), e.bonds);
    const realRate = policyRate - bonds - rate0 - at.expected;
    // Money pushes less in a slump (Tenreyro and Thwaites): where unemployment has risen over the past year, a change of the real
    // rate comes to be felt only in part. Gradually, in full from half a point more out of work, so that a tiny rise doesn't flip
    // it and start a cycle of its own.
    const risen = month > 12 ? gap - book.change('unemploymentRate', month - 12) : gap;
    const sinking = Math.min(1, Math.max(0, risen / SLUMP_FROM));
    const felt = 1 - (1 - e.inSlump) * sinking;
    at.felt += (realRate * 100 * felt - at.felt) / FELT_WITHIN;
    bank.gave?.(policyRate - bonds - rate0, together?.felt[month] ?? felt);
    const ownLasts = ageOfRate(policyRate - rate0);
    const lasts = anchor?.lasts[month] ?? ownLasts;
    // Who follows another bank reads that bank's path, a month later like all that comes from there. Outside a run of the world it
    // stands still.
    const lowestOwn = Math.min(rate0, floor);
    const bankNow: RateNow = {
      needed,
      forGap,
      forPrices,
      lasting: rateStays.lasting(needed),
      ...(believed && { normal: believed }),
    };
    /** The path of a bank that goes by the same rule, from its own rate and floor. */
    const pathFrom = (from: number, lowestRate: number, now: RateNow): RatePath | undefined =>
      setup.expects?.rate({
        rate0: from,
        floor: lowestRate,
        gapFades: setup.expects.gapFades,
        closesWithin: CLOSE_WITHIN,
        smoothing: e.smoothing,
      })(now);
    const path = anchor?.paths?.[month] ?? pathFrom(rate0, lowestOwn, bankNow);
    rateStays.step(needed);
    const expectedMoved = (years: number): number =>
      path === undefined
        ? // The larger of the two, so that a rate below the floor at the start isn't expected to rise for that.
          expectedMean(years, policyRate - rate0, lasts, believed) - Math.max(e.floor, rate0)
        : Math.max(lowestOwn - rate0, path.moved(years));
    // Against the same month without the shock, in which prices may still calm down, and the bank's usual rate with them.
    const { tradeMonths } = setup;
    const inGoods = (prices: Pick<PricesNow, 'byCosts' | 'byImports'>): ExpectedNow | undefined =>
      path &&
      setup.expects &&
      inWhatItBuys(
        {
          inflation: ahead => setup.calming?.inflation(month + ahead) ?? setup.usualRise ?? 0,
          rate: ahead =>
            rate0 + (kind === 'target' ? (setup.calming?.usualRate(month + ahead) ?? 0) : 0),
          floor: Math.min(rate0, e.floor),
        },
        path,
        setup.expects.prices({
          anchoring,
          gapFades: setup.expects.gapFades,
          costsReach: PASSED_WITHIN,
        })({
          expected: at.expected,
          ...(believed && { goal: believed }),
          byGap: pushed,
          gapLasts: pushed === 0 ? 0 : pushStays.lasting(pushed) / pushed,
          ...prices,
        }),
      );
    // Where a money goes by the path, everybody also knows that what lenders pay for its interest comes down again.
    const expectedReal = inGoods(
      tradeMonths === undefined
        ? { byCosts: follows + byPay + costs + imports + materials }
        : {
            byCosts: follows + byPay + costs + materials,
            byImports: importsAhead({
              buysAbroad,
              forInterest: setup.forInterest?.() ?? 0,
              tradeMonths,
              passOn: e.passOn,
              passedWithin: PASSED_WITHIN,
              reached: at.dearer,
              part: (1 - home) / costLevel,
              push: imports,
            }),
          },
    );
    pushStays.step(pushed);
    // Where the same happens everywhere, others cut as this bank does, from their own rate down to the floor. Only what is left
    // between them moves money.
    const lowest = setup.rateAbroad === undefined ? undefined : e.floor - setup.rateAbroad;
    // By the path everybody sees that coming, so there they are asked from the first month on.
    if (
      lowest !== undefined &&
      (setup.tradeMonths !== undefined || ruled < Math.max(lowest, floor - rate0))
    ) {
      at.parted = true;
    }
    // Until then all banks do the same. After it, what this country loses by its money is no news for the others.
    const others = at.parted ? (setup.wishedAbroad?.(month) ?? ruled) : ruled;
    const apart =
      lowest === undefined
        ? realRate
        : policyRate -
          bonds -
          rate0 -
          (Math.max(others, lowest) - Math.min(Math.max(0, lowest - others), e.bonds));
    let interest = (apart * e.gapLasts) / 12;
    let heldBack = (Math.max(0, floor - wished - bonds) * e.gapLasts) / 12;
    if (tradeMonths !== undefined && path && expectedReal) {
      // Whatever the floor will hold back, bonds do a part of, up to what they can. The rest no rate can do.
      const held = (way: RatePath, ahead: number): number => way.away(ahead) - way.wanted(ahead);
      const byBonds = (way: RatePath, ahead: number): number => Math.min(e.bonds, held(way, ahead));
      const reached = (way: RatePath, ahead: number): number =>
        way.away(ahead) - byBonds(way, ahead);
      heldBack = gapAhead(ahead => held(path, ahead) - byBonds(path, ahead), tradeMonths);
      if (lowest === undefined) {
        // Against what is made here. What imports do to prices follows from the money: counted here, a dearer money would make itself
        // dearer still.
        const { rateMoved, inflationMoved } = inGoods({
          byCosts: follows + byPay + costs + materials,
        })!;
        const upTo = (month: number): number =>
          month === 0 ? 0 : month * (rateMoved(month / 12) - inflationMoved(month / 12));
        interest = gapAhead(
          ahead => upTo(ahead + 1) - upTo(ahead) - byBonds(path, ahead),
          tradeMonths,
        );
      } else {
        // The others go by the same rule from their own rate. What prices are expected to do is taken to be the same there. Where it
        // isn't, that is in what the money is worth by itself.
        const from = setup.rateAbroad!;
        const theirs = pathFrom(from, Math.min(from, e.floor), setup.bankAbroad!(month))!;
        interest = gapAhead(ahead => reached(path, ahead) - reached(theirs, ahead), tradeMonths);
      }
    }
    told = {
      inflation: pricesForBank,
      outputGap: forBank,
      unsold: outputGap,
      ...(fromUsual !== undefined && { fromUsual }),
      short,
      above,
      felt,
      change: policyRate - rate0,
      bonds,
      lasts,
      ...(path && { path }),
      bankNow,
      // What holding this money brings more, over all the months that people expect the gap to last.
      interest,
      homePrices: Math.log(Math.max(0.01, (at.priceLevel * homeCost) / costLevel)),
      heldBack,
      wished: ruled,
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
      costLevel,
      importsDearer: at.dearer,
      pricesAgainstLoans: Math.exp(at.unexpected) - 1,
      value,
      homePrice: (at.priceLevel * homeCost) / costLevel,
      homeCost,
      expectedRate: (years: number) =>
        (known ?? anchor?.rate) === undefined
          ? undefined
          : path === undefined
            ? expectedMean(years, policyRate - rate0, lasts, believed)
            : rate0 + expectedMoved(years),
      rateMoved: policyRate - rate0,
      expectedMoved,
      ...(expectedReal && { expectedReal }),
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
      ...(setup.aim && { aim: setup.aim }),
      ...(announced && { priceGoal: announced }),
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
      homePrice: homePrices,
      worth,
      priceLevel: {
        values: prices,
        baseline: 1,
        causes: [
          cause('slack', PRICE_CAUSES.slack, parts.slack),
          cause('pay', PRICE_CAUSES.pay, parts.pay, 'unemploymentRate'),
          cause('expectations', PRICE_CAUSES.expectations, parts.expectations),
          cause('costs', PRICE_CAUSES.costs, parts.costs),
          cause('imports', PRICE_CAUSES.imports, parts.imports),
          ...(setup.materials ? [cause('materials', PRICE_CAUSES.materials, parts.materials)] : []),
          // A country with a money for itself has nobody to be level with.
          ...(kind === 'target' || kind === 'unknown'
            ? []
            : [cause('level', PRICE_CAUSES.level, parts.level)]),
          ...(setup.shopPrices ? [cause('shop', PRICE_CAUSES.shop, parts.shop)] : []),
          ...(setup.savedOnRent ? [cause('rents', PRICE_CAUSES.rents, parts.rents)] : []),
        ],
      },
    };
  }
  // Without the months of a run, as in tests of one step, there is nothing to finish.
  return months === 0 ? { step, told: () => told } : { step, told: () => told, finish };
}

export function beginMoney(currency: Currency, setup: MoneySetup): Money {
  const { kind, bank } = currency;
  if (bank === undefined) {
    return still(currency);
  }
  if (setup.effects === undefined) {
    throw new Error(`Money "${kind}" needs the effects`);
  }
  const rules = readMoneyRules(setup.effects);
  if (kind === 'none') {
    // Prices move all the same. The rate has no value here, so the run has none to show.
    return moving({ ...currency, kind: 'unknown' }, bank, setup, rules);
  }
  return moving({ ...currency, kind }, bank, setup, rules);
}
