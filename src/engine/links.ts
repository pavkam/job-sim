/**
 * Lets countries that run together feel each other, month by month: what one no longer buys is missing in the sales of the others in the
 * next month, profits that leave arrive elsewhere, and prices, moneys and banks are heard. The order of the countries doesn't matter.
 */
import type { Country } from '../contract';
import { linkBanks } from './banks';
import type { BankAbroad } from './model/money';
import type { Away } from './model/pull';
import type { Abroad, Simulation } from './model/simulation';
import { NOTHING_MOVED, sumOfWorth, type WorthNow } from './model/worth';
import { linkMoneys } from './moneys';
import { linkOwners } from './owners';
import { linkPrices, linkTrade, type Trader } from './trade';

export interface Links {
  readonly running: readonly Simulation[];
  /** What each country hears from the others, by month. The months fill as the run goes on. */
  readonly abroad: readonly Abroad[];
  /** Of what each sells abroad at the start, the part that goes to countries that are run. */
  readonly known: readonly number[];
  /** Months in order, from 1. */
  step(month: number): void;
}

/**
 * `others` are countries that trade but aren't run. As buyers they do what those that are run do on average, each by what it imports, and
 * the same holds for their prices and for the profits that they send. Without them it is a world of its own.
 */
export function linkCountries(
  countries: readonly Country[],
  months: number,
  begin: (country: Country, abroad: Abroad) => Simulation,
  others: readonly Trader[] = [],
): Links {
  const moneys = {
    dollar: new Float64Array(months + 1).fill(1),
    euro: new Float64Array(months + 1).fill(1),
  };
  const abroad: {
    exportsLost: Float64Array;
    exportsInSlump: Float64Array;
    profitsReceived: Float64Array;
    moved: { exports: Float64Array; replaced: Float64Array };
    worth: WorthNow[];
    moneys: typeof moneys;
    bank?: BankAbroad;
  }[] = countries.map(() => ({
    moneys,
    exportsLost: new Float64Array(months + 1),
    exportsInSlump: new Float64Array(months + 1),
    profitsReceived: new Float64Array(months + 1),
    moved: { exports: new Float64Array(months + 1), replaced: new Float64Array(months + 1) },
    worth: Array.from({ length: months + 1 }, () => NOTHING_MOVED),
  }));
  const running = countries.map((country, c) => begin(country, abroad[c]!));
  const traders = countries.map((country, c) => ({
    country,
    exports: running[c]!.exports,
    imports: running[c]!.imports,
  }));
  const everybody = [...traders, ...others];
  const passOn = linkTrade(everybody, traders.length);
  const byPrices = linkPrices(everybody);
  const passProfits = linkOwners(everybody.map(({ country }) => country));
  /** What those that are run say, and for each of the others the mean of it. */
  const withOthers = meanOf(traders, others);
  const currencies = running.map(({ currency }) => currency);
  /** A country whose own money it is, so that its worth can be read there. */
  const homeOf = (money: string): number =>
    currencies.findIndex(({ code, follows }) => code === money && follows === undefined);
  const homes = { dollar: homeOf('USD'), euro: homeOf('EUR') };
  const passWorth = linkMoneys(
    currencies,
    traders.map(({ exports, imports }) => exports + imports),
  );
  const banks = linkBanks(currencies, months);
  banks.heard.forEach((bank, c) => {
    if (bank !== undefined) {
      abroad[c]!.bank = bank;
    }
  });
  const step = (month: number): void => {
    running.forEach(one => one.step(month));
    if (month < months) {
      const lost = passOn(running.map(one => one.importsLost()));
      lost.forEach((share, c) => (abroad[c]!.exportsLost[month + 1] = share));
      const inSlump = passOn(running.map(one => one.importsInSlump()));
      inSlump.forEach((share, c) => (abroad[c]!.exportsInSlump[month + 1] = share));
      const moves = byPrices([
        ...running.map(one => one.away()),
        ...withOthers.away(running.map(one => one.away())),
      ]);
      running.forEach((_, c) => {
        abroad[c]!.moved.exports[month + 1] = moves.exports[c]!;
        abroad[c]!.moved.replaced[month + 1] = moves.replaced[c]!;
      });
      const received = passProfits(withOthers.sent(running.map(one => one.profitsSent())));
      running.forEach((_, c) => (abroad[c]!.profitsReceived[month + 1] = received[c]!));
      passWorth(running.map(one => one.worthTold())).forEach(
        (worth, c) => (abroad[c]!.worth[month + 1] = worth),
      );
      for (const money of ['dollar', 'euro'] as const) {
        const worth = abroad[homes[money]]?.worth[month + 1];
        if (worth !== undefined) {
          moneys[money][month + 1] = Math.exp(sumOfWorth(worth));
        }
      }
      banks.pass(
        running.map(one => one.moneyTold()),
        month + 1,
      );
    }
  };
  return { running, abroad, known: passOn.known, step };
}

function meanOf(traders: readonly Trader[], others: readonly Trader[]) {
  const imports = traders.map(one => Math.max(0, one.imports));
  const all = imports.reduce((a, b) => a + b, 0);
  const mean = (values: readonly number[]): number =>
    all > 0 ? values.reduce((sum, value, k) => sum + value * imports[k]!, 0) / all : 0;
  return {
    away(told: readonly Away[]): Away[] {
      if (others.length === 0) {
        return [];
      }
      const one: Away = {
        price: mean(told.map(({ price }) => price)),
        money: mean(told.map(({ money }) => money)),
        unbilled: mean(told.map(({ unbilled }) => unbilled)),
      };
      return others.map(() => one);
    },
    /** Profits go by what companies export: that is the size which a trader brings along. */
    sent(told: readonly number[]): number[] {
      const exports = traders.reduce((sum, one) => sum + one.exports, 0);
      const perDollar = exports > 0 ? told.reduce((a, b) => a + b, 0) / exports : 0;
      return [...told, ...others.map(one => one.exports * perDollar)];
    },
  };
}
