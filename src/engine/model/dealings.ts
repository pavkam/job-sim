/**
 * What a country has to do with all others: what its money is worth, what it sells, buys, owns and owes there, and, in a run of one
 * country, what the others do about the same.
 */
import { outsideCountry } from './named';
import { factOf, type Country, type IndicatorId } from '../../contract';
import { readFacts, type ReadFacts } from './readFacts';
import { sharesOf, timesOf, weighs, yieldLessGrowth } from './claims';
import { ownCode, type Currency } from './currency';
import type { Effects } from './effects';
import type { MoneyTold } from './money';
import type { MoneyNow } from './month';
import { clamp } from './numbers';
import { oneWorldPrice } from './pull';
import { LOSS_COUNTED, mostThatPays } from './holdsMoney';
import type { RateNow } from './ratePath';
import type { Rules } from './rules';
import type { Abroad, Probe, Simulation } from './simulation';
import type { Start } from './start';
import { beginReserves, holdingNow, NOTHING_HELD, type HoldingNow } from './reserves';
import {
  beginAccount,
  gainByMoney,
  NOTHING_MOVED,
  settled,
  sumOfWorth,
  worthOf,
  type WorthNow,
  type WorthTold,
} from './worth';

export interface DealingsSetup {
  readonly inputs?: ReadFacts;
  readonly country: Country;
  readonly start: Start;
  readonly e: Rules;
  readonly effects: Effects;
  readonly fact: (indicator: IndicatorId, ...category: readonly string[]) => number;
  readonly currency: Currency;
  /** Part of what is bought that is made at home. */
  readonly kept: number;
  /** Whether what happens here happens in this country alone. */
  readonly alone: boolean;
  readonly abroad: Abroad | undefined;
  readonly probe: Probe | undefined;
  /** What the country's bank tells of the last month. */
  readonly told: () => MoneyTold;
  readonly atSettlement: (month: number, normal: boolean) => number;
  /** Share by which the country buys less abroad: because people buy less, and in all (state.ts). */
  readonly importsLost: () => { readonly byDemand: number; readonly inAll: number };
  /** What leaves for owners abroad, compared with the start, dollars a year. */
  readonly profitsSent: () => number;
  readonly sentHome?: ArrayLike<number>;
  readonly paidNormally: number;
  /** A country like this one in which the same happens, to ask what its bank does. */
  readonly likeThis: () => Simulation;
}

export function beginDealings({
  country,
  inputs = readFacts(country),
  start,
  e,
  effects,
  fact,
  currency,
  kept,
  alone,
  abroad,
  probe,
  told,
  atSettlement,
  importsLost,
  profitsSent,
  sentHome,
  paidNormally,
  likeThis,
}: DealingsSetup) {
  const { gdp: gdp0 } = start;
  const missing = probe?.missing;
  const moneyCode = ownCode(currency);
  /** This month's: why the money is worth what it is, and what debts in each money weigh. */
  let worthNow = NOTHING_MOVED;
  /**
   * How much more of what is made abroad a dollar of what is made here buys. What prices did where the money is decided is in its worth
   * too and cancels against them. Who holds on to the money of others keeps what its own prices did apart from theirs.
   */
  const buysAbroad = (): number =>
    Math.exp(sumOfWorth({ ...worthNow, prices: 0 }) + (worthNow.pricesApart ?? 0));
  const onePrice = {
    exports: oneWorldPrice(country, 'world_price_share_exports', inputs),
    imports: oneWorldPrice(country, 'world_price_share_imports', inputs),
  };
  /** What companies gain this month because its money is worth more, dollars a year. */
  let gained = 0;
  let weighNow = weighs({ own: 1, dollar: 1, euro: 1, homePrice: 1 });
  /** What other banks do about the same, month by month, from the first month in which they are asked. */
  let others: Simulation | undefined;
  let othersDone = 0;
  /** How far this country and the others were apart when they parted: they count from there. */
  let whenParted: WorthTold | undefined;
  const wishedAbroad = outsideCountry((month: number): number => {
    others ??= likeThis();
    while (othersDone < month) {
      others.step(++othersDone);
    }
    return others.moneyTold().wished;
  });
  const bankAbroad = (month: number): RateNow => {
    wishedAbroad(month);
    return others!.moneyTold().bankNow;
  };
  const priceAbroad = (homePrice: number): number =>
    others === undefined
      ? homePrice
      : Math.exp(others.worthTold().prices + (whenParted?.prices ?? 0));
  const rateOnDebt = clamp(fact('interest_rate_debt'), 0, 1);
  const ownedIn = sharesOf(country, 'foreign_owned_in_currency', moneyCode, inputs);
  const owedIn = sharesOf(country, 'foreign_owed_in_currency', moneyCode, inputs);
  const account = beginAccount({
    gdp: gdp0,
    exports: start.exports,
    imports: Math.max(0, start.imports),
    kept,
    onePrice,
    moves: e.tradeInTheEnd,
    earnsLessGrowth: yieldLessGrowth(country, 'foreign_assets_share_gdp', ownedIn, inputs) ?? 0,
    // Where nobody publishes what foreigners get, what the state pays on its debt stands for it.
    paysLessGrowth:
      yieldLessGrowth(country, 'foreign_liabilities_share_gdp', owedIn, inputs) ??
      rateOnDebt - inputs.or(0, 'trend_growth_real') - inputs.or(0, 'trend_growth_prices'),
    owns: timesOf(inputs.or(0, 'foreign_assets_share_gdp', 'all') * gdp0, ownedIn),
    owes: timesOf(inputs.or(0, 'foreign_liabilities_share_gdp', 'all') * gdp0, owedIn),
  });
  const { heldTo } = currency;
  const reserves =
    heldTo === undefined
      ? undefined
      : beginReserves(inputs.or(0, 'trend_growth_real') + inputs.or(0, 'trend_growth_prices'));
  /** What the other bank pays: as the run says, else as it stands today. */
  const rateThere = (month: number): number | undefined => {
    const there = abroad?.bank?.heldTo;
    const today = there?.rate ?? factOf(country, 'policy_rate_abroad')?.value;
    return today === undefined ? undefined : today + (there?.change[month] ?? 0);
  };
  let holding: HoldingNow | undefined;
  const worthTold = (): WorthTold => {
    const { interest, homePrices, heldBack } = told();
    const asks =
      ((effects.of('debt_abroad_premium') / 100) * effects.lag('trade_price_years')) / 12 / gdp0;
    return {
      gdp: gdp0,
      interest,
      prices: homePrices,
      // It does this way what its rate can't do any more, and no more than it did in the past.
      holds: account.room > 0 ? Math.min(heldBack, (soldToHold * gdp0) / account.room) : 0,
      ...(probe?.newRules?.ownMoney && {
        sells: {
          // Where the state steers what the money is worth, no floor of a rate holds anything back.
          cut: moneyKind === 'target' || moneyKind === 'union' ? heldBack : 0,
          premium:
            (LOSS_COUNTED[probe.newRules.ownMoney] * effects.of('debt_abroad_premium')) / 100,
          years: effects.lag('trade_price_years') / 12,
        },
      }),
      surplus: account.surplus(),
      room: account.room,
      asked: -asks * account.owned(),
      askedLess: asks * account.inForeignMoney(),
      gap: Math.max(0, start.imports) - start.exports,
      reach: 1 / (e.tradeInTheEnd * kept),
    };
  };
  const { kind: moneyKind } = currency;
  // Only a bank that is known to have done it when its rate was near zero, and no more a year than it bought then.
  const soldToHold =
    factOf(country, 'money_held_down', 'yes') === undefined
      ? 0
      : inputs.or(0, 'money_held_down_bought');
  /**
   * What happens everywhere moves the prices, the trade and the debts of the others alike. Only what came between this country and them
   * since their banks could no longer do the same moves its money.
   */
  const againstOthers = (ours: WorthTold): WorthTold => {
    const theirs = others?.worthTold() ?? ours;
    const less = (of: (one: WorthTold) => number): number => of(ours) - of(theirs);
    const now = {
      ...ours,
      prices: less(one => one.prices),
      surplus: less(one => one.surplus),
      asked: less(one => one.asked),
    };
    if (others !== undefined) {
      whenParted ??= now;
    }
    return {
      ...now,
      prices: now.prices - (whenParted?.prices ?? 0),
      surplus: now.surplus - (whenParted?.surplus ?? 0),
      asked: now.asked - (whenParted?.asked ?? 0),
    };
  };
  const worthAlone = (): WorthNow => {
    if (
      probe?.others ||
      currency.heldTo !== undefined ||
      (moneyKind !== 'target' && moneyKind !== 'none')
    ) {
      return NOTHING_MOVED;
    }
    const ours = alone ? worthTold() : againstOthers(worthTold());
    const now = worthOf([ours], moneyKind === 'target' || currency.answersRate === true);
    const { sells } = ours;
    const held = sells
      ? -Math.max(
          0,
          Math.min(
            sells.cut,
            mostThatPays(ours.room / ours.gdp, sells.premium, sells.years),
            (now.interest ?? 0) + (now.debts ?? 0),
          ),
        )
      : Math.min(0, Math.max(-ours.holds, -sumOfWorth(now)));
    return settled(sumOfWorth(worthNow), held < 0 ? { ...now, held } : now, ours.askedLess);
  };
  const allMakeWhatTheyCan = probe?.newRules?.importsReturn === 'at usual output';
  if (allMakeWhatTheyCan && !(probe?.newRules?.hiring && probe.newRules.bankCounts)) {
    throw new Error(
      'What all could make is known only where companies hire: turn on `hiring` and `bankCounts` with `importsReturn`',
    );
  }
  // Of each dollar that people and companies ask for, the part that isn't kept is bought abroad.
  let waiting = 0;
  let owedLater = 0;
  const withheld = () => Math.min(Math.max(0, owedLater), Math.max(0, -profitsSent()));
  const importsInSlump = () => waiting;
  const trade = (
    month: number,
    lostAbroad: number,
    machinesPaid: number,
    interestFromAbroad: number,
    extraTrade = 0,
    rawGain = 0,
    fundReleases = 0,
    materialRate = 1,
  ): void => {
    const exportsLost =
      missing && start.exports > 0
        ? (-missing.exports[month]! * gdp0) / start.exports
        : (abroad?.exportsLost[month] ?? 0);
    const { byDemand, inAll } = importsLost();
    const missingImports = -atSettlement(month, allMakeWhatTheyCan);
    waiting =
      start.imports > 0 && kept > 0
        ? (missingImports * gdp0 * (1 - kept)) / kept / start.imports
        : 0;
    // Lost sales also temporarily reduce the profits paid to owners abroad.
    // Carry the normal after-tax share on the payout schedule. Never assume
    // more comes back than actually went missing. Cash still moves in full.
    if (allMakeWhatTheyCan) {
      owedLater += (paidNormally * missingImports - owedLater) / e.payoutMonths;
    }
    const parts = start.imports > 0 ? (start.exports * (1 - kept)) / start.imports : 0;
    const slump = abroad?.exportsInSlump?.[month] ?? 0;
    const lasts = exportsLost > 0 ? clamp(1 - slump / exportsLost, 0, 1) : 1;
    account.step({
      rawGain,
      // Wealth is booked at home prices. The supply of foreign currency depends on
      // the original foreign invoices, less savings kept abroad. Undo the conversion
      // at the rate used on those invoices, before this month's bank decision.
      toExchange: (rawGain + fundReleases) * materialRate * lasts,
      exportsLost,
      // The parts from abroad in what is sold more or less because of prices.
      importsLost: byDemand + (exportsLost - lostAbroad) * parts,
      exportsInSlump: slump,
      importsInSlump: importsInSlump(),
      exportsLostInAll: lostAbroad,
      extraTrade,
      importsLostInAll: inAll,
      machinesPaid,
      interestFromAbroad,
      sentHome: sentHome?.[month] ?? 0,
      profitsFromAbroad: (abroad?.profitsReceived?.[month] ?? 0) - profitsSent(),
      ...(allMakeWhatTheyCan && {
        profitsReturning: (abroad?.profitsInSlump?.[month] ?? 0) - withheld(),
      }),
      byMoney: gained,
      weigh: weighNow,
    });
    if (reserves !== undefined) {
      reserves.step({
        surplus: account.surplus(),
        room: account.room,
        dearer: Math.log(buysAbroad()),
      });
      const there = rateThere(month);
      // Where nobody publishes its own rate, what holding costs isn't known, and nothing is booked.
      holding =
        currency.rate === undefined || there === undefined
          ? NOTHING_HELD
          : holdingNow(reserves.bought(), { here: currency.rate + told().change, there });
    }
  };

  return {
    onePrice,
    buysAbroad,
    wishedAbroad,
    bankAbroad,
    priceAbroad,
    worthTold,
    importsInSlump,
    ...(allMakeWhatTheyCan && { withheld }),
    trade,
    /** What the bank brings the state by holding its money, and pays here for it, after the last month. Absent where it holds none. */
    holding: (): HoldingNow | undefined => holding,
    bought: (): number => reserves?.bought() ?? 0,
    worthNow: (): WorthNow => worthNow,
    /** What the money is worth this month. In a run of the world it is held against all others, else against others that stand still. */
    worth: (month: number): number => {
      worthNow = abroad?.worth?.[month] ?? worthAlone();
      return Math.exp(sumOfWorth(worthNow));
    },
    /** What companies gain this month by what the money is worth, dollars a year. */
    gain(lostAbroad: number, onBills: number, lostSales = 0): number {
      gained = gainByMoney({
        // The books of the state count what is bought abroad after this, so it is last month's.
        bought: Math.max(0, start.imports) * (1 - importsLost().inAll) - (1 - kept) * lostSales,
        sold: start.exports * (1 - lostAbroad) - lostSales,
        kept,
        buysAbroad: buysAbroad(),
        onBills,
        onePrice: onePrice.exports,
      });
      return gained;
    },
    /** What debts in each money weigh now. */
    weigh: () => weighNow,
    weighAgain(month: number, money: MoneyNow | undefined): void {
      weighNow = weighs({
        own: money?.value ?? 1,
        dollar: abroad?.moneys?.dollar[month] ?? 1,
        euro: abroad?.moneys?.euro[month] ?? 1,
        homePrice: money?.homePrice ?? 1,
      });
    },
  };
}
