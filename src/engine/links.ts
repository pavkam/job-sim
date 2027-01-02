/**
 * Lets countries that run together feel each other, month by month: what one no longer buys is missing in the sales of the others in the
 * next month, profits that leave arrive elsewhere, and prices, moneys and banks are heard. The order of the countries doesn't matter.
 */
import { factOf, type Country } from '../contract';
import { linkMaterials, MATERIALS, netSales, type ByMaterial } from './commodities';
import { linkBanks } from './banks';
import type { Currency } from './model/currency';
import type { BankAbroad, MoneyTold } from './model/money';
import type { Away } from './model/pull';
import type { Abroad, Simulation } from './model/simulation';
import { NOTHING_MOVED, sumOfWorth, type WorthTold } from './model/worth';
import { linkMakers } from './makers';
import { linkMoneys } from './moneys';
import { linkPayments } from './payments';
import { linkOwners } from './owners';
import { linkPrices, linkTrade, type Trader } from './trade';

/** What a country lets the others know after a month. Nothing else crosses a border. */
export interface Told {
  readonly importsLost: number;
  readonly importsInSlump: number;
  readonly away: Away;
  readonly profitsSent: number;
  readonly withheld?: number;
  readonly interestSent?: number;
  readonly machinesPaid: number;
  readonly materials?: ByMaterial;
  readonly worth: WorthTold;
  readonly money: MoneyTold;
}

/** A country as the others see it. */
export interface Neighbour extends Trader {
  readonly materials?: Pick<NonNullable<Simulation['materials']>, 'used' | 'rules'>;
  readonly payments?: Simulation['payments'];
  readonly currency: Currency;
}

/** A world that has been run: what each country told, by month from 1. */
export interface KeptWorld {
  readonly countries: readonly Neighbour[];
  readonly months: number;
  readonly told: readonly (readonly Told[])[];
}

const wordsOf = (one: Simulation): Told => ({
  importsLost: one.importsLost(),
  importsInSlump: one.importsInSlump(),
  away: one.away(),
  profitsSent: one.profitsSent(),
  ...(one.withheld && { withheld: one.withheld() }),
  ...(one.interestSent && { interestSent: one.interestSent() }),
  machinesPaid: one.machinesPaid(),
  ...(one.materials && { materials: one.materials.wanted() }),
  worth: one.worthTold(),
  money: one.moneyTold(),
});

const asNeighbour = (country: Country, one: Simulation): Neighbour => ({
  country,
  exports: one.exports,
  imports: one.imports,
  ...(one.materials && { materials: { used: one.materials.used, rules: one.materials.rules } }),
  currency: one.currency,
  ...(one.payments && { payments: one.payments }),
});

export interface Links {
  readonly running: readonly Simulation[];
  /** What each country hears from the others, by month. The months fill as the run goes on. */
  readonly abroad: readonly Abroad[];
  /** Of what each sells abroad at the start, the part that goes to countries that are run. */
  readonly known: readonly number[];
  /** Months in order, from 1. */
  step(month: number): void;
  /** All that was told, once the last month is done. */
  keep(): KeptWorld;
}

/** What countries hear, by month. It is there before they begin, and fills as they tell. */
function beginHearing(countries: readonly Country[], months: number) {
  const count = countries.length;
  const line = (): Float64Array => new Float64Array(months + 1);
  const moneys = { dollar: line().fill(1), euro: line().fill(1) };
  // No world market in an isolated country or a fixture without commodity accounts.
  const trades =
    count > 1 &&
    countries.every(c => factOf(c, 'imports') && factOf(c, 'exports') && factOf(c, 'gdp')) &&
    countries.some(c => MATERIALS.some(id => factOf(c, 'world_price_share_exports', id)));
  const net = trades ? netSales(countries) : undefined;
  const fall = { fuel: line(), metals: line(), food: line() };
  const prices = { fuel: line().fill(1), metals: line().fill(1), food: line().fill(1) };
  return {
    moneys,
    fall,
    prices,
    abroad: Array.from({ length: count }, (_, i) => ({
      ...(net && { materials: { net: net[i]!, fall, prices } }),
      moneys,
      exportsLost: line(),
      exportsInSlump: line(),
      profitsReceived: line(),
      profitsInSlump: undefined as Float64Array | undefined,
      interestReceived: undefined as Float64Array | undefined,
      recipients: undefined as Abroad['recipients'],
      moved: { exports: line(), replaced: line() },
      worth: Array.from({ length: months + 1 }, () => NOTHING_MOVED),
      bank: undefined as BankAbroad | undefined,
    })),
  };
}

/** Turns what everybody told after a month into what each hears in the next. */
function beginPassing(
  { moneys, abroad, fall, prices }: ReturnType<typeof beginHearing>,
  traders: readonly Neighbour[],
  others: readonly Trader[],
  months: number,
) {
  const everybody = [...traders, ...others];
  const passOn = linkTrade(everybody, traders.length);
  const byPrices = linkPrices(everybody);
  const market = traders[0]?.materials;
  const materials =
    market &&
    linkMaterials(
      traders.map(({ materials: here }) => {
        if (!here) {
          throw new Error('Countries in the same market need the same price rules');
        }
        return here.used;
      }),
      market.rules,
    );
  const payments = traders[0]?.payments;
  if (
    traders.some(
      one =>
        one.payments?.profits !== payments?.profits ||
        one.payments?.oneStep !== payments?.oneStep ||
        one.payments?.interest !== payments?.interest,
    )
  ) {
    throw new Error('All countries in a world must use the same rules for cross-border payments');
  }
  const countries = everybody.map(({ country }) => country);
  const routes = payments && linkPayments(countries, payments);
  const passProfits = routes?.profits?.pass ?? linkOwners(countries);
  if (routes) {
    abroad.forEach((one, c) => {
      one.recipients = {
        ...(routes.profits && { profits: routes.profits.recipients[c]! }),
        ...(routes.interest && { interest: routes.interest.recipients[c]! }),
      };
      if (routes.interest) {
        one.interestReceived = new Float64Array(months + 1);
      }
    });
  }
  const payMakers = linkMakers(everybody.map(({ country }) => country));
  /** What those that are run say, and for each of the others the mean of it. */
  const withOthers = meanOf(traders, others);
  const currencies = traders.map(({ currency }) => currency);
  /** A country whose own money it is, so that its worth can be read there. */
  const homeOf = (money: string): number =>
    currencies.findIndex(({ code, follows }) => code === money && follows === undefined);
  const homes = { dollar: homeOf('USD'), euro: homeOf('EUR') };
  const passWorth = linkMoneys(
    currencies,
    traders.map(({ exports, imports }) => exports + imports),
  );
  const banks = linkBanks(currencies, months);
  banks.heard.forEach((bank, c) => (abroad[c]!.bank = bank));
  const pass = (told: readonly Told[], next: number): void => {
    if (materials) {
      const news = materials.step(told.map(one => one.materials!));
      for (const id of MATERIALS) {
        fall[id][next] = news.fall[id];
        prices[id][next] = news.prices[id];
      }
    }
    const lost = passOn(told.map(one => one.importsLost));
    // What others pay for its machines is a sale abroad like any other, on top of what they no longer buy.
    const forMachines = payMakers(withOthers.paid(told.map(one => one.machinesPaid)));
    lost.forEach((share, c) => {
      const { exports } = traders[c]!;
      abroad[c]!.exportsLost[next] = share - (exports > 0 ? forMachines[c]! / exports : 0);
    });
    const inSlump = passOn(told.map(one => one.importsInSlump));
    inSlump.forEach((share, c) => (abroad[c]!.exportsInSlump[next] = share));
    const away = told.map(one => one.away);
    const moves = byPrices([...away, ...withOthers.away(away)]);
    const received = passProfits(withOthers.sent(told.map(one => one.profitsSent)));
    if (told.some(one => one.withheld !== undefined)) {
      const returns = passProfits(withOthers.sent(told.map(one => one.withheld ?? 0)));
      abroad.forEach((one, c) => {
        one.profitsInSlump ??= new Float64Array(months + 1);
        one.profitsInSlump[next] = returns[c]!;
      });
    }
    const interest = routes?.interest?.pass(
      withOthers.interest(told.map(one => one.interestSent ?? 0)),
    );
    abroad.forEach(({ moved, profitsReceived, interestReceived }, c) => {
      if (interestReceived && interest) {
        interestReceived[next] = interest[c]!;
      }
      moved.exports[next] = moves.exports[c]!;
      moved.replaced[next] = moves.replaced[c]!;
      profitsReceived[next] = received[c]!;
    });
    passWorth(told.map(one => one.worth)).forEach((worth, c) => (abroad[c]!.worth[next] = worth));
    for (const money of ['dollar', 'euro'] as const) {
      const worth = abroad[homes[money]]?.worth[next];
      if (worth !== undefined) {
        moneys[money][next] = Math.exp(sumOfWorth(worth));
      }
    }
    banks.pass(
      told.map(one => one.money),
      next,
    );
  };
  return { known: passOn.known, pass };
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
  history: 'keep' | 'discard' = 'keep',
): Links {
  const hearing = beginHearing(countries, months);
  const running = countries.map((country, c) => begin(country, hearing.abroad[c]!));
  const traders = running.map((one, c) => asNeighbour(countries[c]!, one));
  const { known, pass } = beginPassing(hearing, traders, others, months);
  const told: Told[][] = [];
  const step = (month: number): void => {
    running.forEach(one => one.step(month));
    if (month < months) {
      const now = running.map(wordsOf);
      if (history === 'keep') {
        told[month] = now;
      }
      pass(now, month + 1);
    }
  };
  return {
    running,
    abroad: hearing.abroad,
    known,
    step,
    keep: () => {
      if (history === 'discard') {
        throw new Error('Messages were discarded after delivery');
      }
      return { countries: traders, months, told };
    },
  };
}

/**
 * One country among a world that has been run. The others say again what they said then, and the country speaks for itself, so its own
 * prices, its money and its bank go on moving its trade. With the story it had there it is the same run, to the last bit. With another
 * answer of its state all is there but what the others would do about it in return.
 */
export function beginInWorld(
  iso3: string,
  world: KeptWorld,
  begin: (country: Country, abroad: Abroad) => Simulation,
): {
  readonly run: Simulation;
  /** What it hears from the others, by month. The months fill as the run goes on. */
  readonly abroad: Abroad;
  step(month: number): void;
} {
  const at = world.countries.findIndex(({ country }) => country.iso3 === iso3);
  if (at < 0) {
    throw new Error(`${iso3} isn't in this world`);
  }
  const hearing = beginHearing(
    world.countries.map(one => one.country),
    world.months,
  );
  const run = begin(world.countries[at]!.country, hearing.abroad[at]!);
  const { pass } = beginPassing(hearing, world.countries, [], world.months);
  return {
    run,
    abroad: hearing.abroad[at]!,
    step(month) {
      run.step(month);
      if (month < world.months) {
        pass(world.told[month]!.with(at, wordsOf(run)), month + 1);
      }
    },
  };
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
    /** What is paid for machines goes by what a country buys abroad. */
    paid(told: readonly number[]): number[] {
      const perDollar = all > 0 ? told.reduce((a, b) => a + b, 0) / all : 0;
      return [...told, ...others.map(one => Math.max(0, one.imports) * perDollar)];
    },
    /** In a short run that leaves some countries out, use their stock of debt to lenders abroad. */
    interest(told: readonly number[]): number[] {
      if (!others.length) {
        return [...told];
      }
      const owes = ({ country }: Trader) =>
        Math.max(
          0,
          (factOf(country, 'public_debt_held_by', 'abroad')?.value ?? 0) *
            (factOf(country, 'public_debt')?.value ?? 0) *
            (factOf(country, 'gdp')?.value ?? 0),
        );
      const debt = traders.reduce((sum, one) => sum + owes(one), 0);
      const perDollar = debt > 0 ? told.reduce((a, b) => a + b, 0) / debt : 0;
      return [...told, ...others.map(one => owes(one) * perDollar)];
    },
    /** Profits go by what companies export: that is the size which a trader brings along. */
    sent(told: readonly number[]): number[] {
      const exports = traders.reduce((sum, one) => sum + one.exports, 0);
      const perDollar = exports > 0 ? told.reduce((a, b) => a + b, 0) / exports : 0;
      return [...told, ...others.map(one => one.exports * perDollar)];
    },
  };
}
