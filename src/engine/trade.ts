/** Who sells to whom, so that what one country no longer buys is missing in the sales of the others. */
import { needFact } from './model/readFacts';
import { type Country } from '../contract';
import { billedIn, oneWorldPrice, throughCosts, type Away } from './model/pull';

export interface Trader {
  readonly country: Country;
  /** Dollars a year at the start. */
  readonly exports: number;
  readonly imports: number;
}

/**
 * Turns the share of its imports that each country no longer buys into the share of its exports that each can no longer sell.
 * Every dollar not bought is a dollar not sold by someone.
 */
export type PassOn = (importsLost: readonly number[]) => number[];

/**
 * The 15 largest buyers of each country's goods are known. The rest (services and smaller partners) is spread over what the
 * others import beyond that, in proportion.
 */
function whoBuys(traders: readonly Trader[]): { sold: Float64Array[]; bought: number[] } {
  const place = new Map(traders.map(({ country }, k) => [country.iso3, k]));
  const sold = traders.map(({ country, exports }) => {
    const known = new Float64Array(traders.length);
    const gdp = needFact(country, 'gdp');
    for (const [key, { value }] of Object.entries(country.facts)) {
      const buyer = key.startsWith('exports_to:') ? place.get(key.slice(11)) : undefined;
      if (buyer !== undefined && traders[buyer]!.country !== country) {
        known[buyer] = Math.max(0, value) * gdp;
      }
    }
    // Goods that only pass through a country can be more than what it counts as its own exports.
    const sum = known.reduce((a, b) => a + b, 0);
    return sum > exports ? known.map(value => (value * exports) / sum) : known;
  });
  const total = (values: Float64Array): number => values.reduce((a, b) => a + b, 0);
  const unclaimed = traders.map(({ imports }, buyer) =>
    Math.max(0, imports - sold.reduce((sum, row) => sum + row[buyer]!, 0)),
  );
  const allUnclaimed = unclaimed.reduce((a, b) => a + b, 0);
  sold.forEach((row, seller) => {
    const rest = Math.max(0, traders[seller]!.exports - total(row));
    const others = allUnclaimed - unclaimed[seller]!;
    if (others > 0) {
      row.forEach((value, buyer) => {
        row[buyer] = value + (buyer === seller ? 0 : (rest * unclaimed[buyer]!) / others);
      });
    }
  });
  // Sellers and buyers never report quite the same, so each buyer's loss is shared out by who sells to it.
  const bought = traders.map((_, buyer) => sold.reduce((sum, row) => sum + row[buyer]!, 0));
  return { sold, bought };
}

/**
 * Only the first `runs` traders say what they no longer buy. Of the others each does as those do on average, by what they import, the
 * seller left out: no country is its own customer.
 */
export function linkTrade(
  traders: readonly Trader[],
  runs = traders.length,
): PassOn & { readonly known: readonly number[] } {
  const { sold, bought } = whoBuys(traders);
  const told = traders.slice(0, runs);
  const buys = told.map(({ imports }) => Math.max(0, imports));
  const all = buys.reduce((a, b) => a + b, 0);
  /** What each seller sells to those who don't say, in dollars that they import. */
  const toOthers = told.map((_, seller) =>
    traders.reduce(
      (sum, { imports }, buyer) =>
        buyer >= runs && bought[buyer]! > 0
          ? sum + (sold[seller]![buyer]! * Math.max(0, imports)) / bought[buyer]!
          : sum,
      0,
    ),
  );
  const passOn: PassOn = importsLost => {
    const perDollar = buys.map((imports, buyer) =>
      bought[buyer]! > 0 ? (importsLost[buyer]! * imports) / bought[buyer]! : 0,
    );
    const allLost = buys.reduce((sum, imports, buyer) => sum + imports * importsLost[buyer]!, 0);
    return told.map(({ exports }, seller) => {
      let lost = perDollar.reduce((sum, one, buyer) => sum + sold[seller]![buyer]! * one, 0);
      const without = all - buys[seller]!;
      if (runs < traders.length && without > 0) {
        lost += (toOthers[seller]! * (allLost - buys[seller]! * importsLost[seller]!)) / without;
      }
      return exports > 0 ? lost / exports : 0;
    });
  };
  /** Of what each seller sells, the part that goes to buyers who say themselves what they no longer buy. */
  const known = told.map((_, seller) => {
    const all = sold[seller]!.reduce((a, b) => a + b, 0);
    return all > 0 ? sold[seller]!.slice(0, runs).reduce((a, b) => a + b, 0) / all : 1;
  });
  return Object.assign(passOn, { known });
}

/** What prices do to the trade of each country, as shares of its exports and of its imports at the start. */
export interface Moves {
  /** How much more it sells abroad. */
  readonly exports: number[];
  /** How much of its imports goods from home replace. */
  readonly replaced: number[];
}

/** A country that uses each of the two moneys the world bills in, to read what they are worth. */
const HOME_OF: Readonly<Record<'USD' | 'EUR', string>> = { USD: 'USA', EUR: 'DEU' };

/**
 * How far each country's exports got dearer because moneys are worth more or less. A bill is written in a money and its amount is set
 * anew only now and then, so at first the money of the bill counts, whoever sells. Once prices are set anew, only the seller's own
 * money does.
 */
function billing(traders: readonly Trader[]): (away: readonly Away[]) => number[] {
  const place = new Map(traders.map(({ country }, k) => [country.iso3, k]));
  const [dollar, euro] = [place.get(HOME_OF.USD), place.get(HOME_OF.EUR)];
  const shares = traders.map(({ country }) => billedIn(country));
  return away => {
    const unbilled = (at: number | undefined): number =>
      at === undefined ? 0 : away[at]!.unbilled;
    return away.map(({ price, money, unbilled: own }, seller) => {
      const billed = shares[seller]!;
      const moves =
        billed.own * own + billed.dollar * unbilled(dollar) + billed.euro * unbilled(euro);
      return price + money - own + moves;
    });
  };
}

/** Solves `matrix` times x = `right` for each column of `right`, both square, by elimination. Both are used up. */
function solve(matrix: Float64Array[], right: Float64Array[]): Float64Array[] {
  matrix.forEach((row, k) => {
    // Every row says 1 on its diagonal and takes off less than that in all, so the pivot never gets near 0.
    const pivot = row[k]!;
    matrix.forEach((other, j) => {
      const times = j === k ? 0 : other[k]! / pivot;
      if (times !== 0) {
        for (let c = 0; c < row.length; c++) {
          other[c] = other[c]! - times * row[c]!;
          right[j]![c] = right[j]![c]! - times * right[k]![c]!;
        }
      }
    });
  });
  return right.map((row, k) => row.map(value => value / matrix[k]![k]!));
}

/**
 * What each country's goods cost abroad, from what its own work costs: the rest of the price is parts from other countries, whose
 * price holds parts of others again. Solved once, since who buys where stays as it was at the start.
 */
function withParts(
  sold: readonly Float64Array[],
  bought: readonly number[],
  kept: readonly number[],
): {
  parts(prices: readonly number[], buyer: number): number;
  all(own: readonly number[]): number[];
} {
  const from = kept.map((_, buyer) =>
    Float64Array.from(sold, row => (bought[buyer]! > 0 ? row[buyer]! / bought[buyer]! : 0)),
  );
  const parts = (prices: readonly number[], buyer: number): number =>
    from[buyer]!.reduce((sum, share, seller) => sum + share * prices[seller]!, 0);
  const one = (at: number): Float64Array => Float64Array.from(kept, (_, k) => (k === at ? 1 : 0));
  const costs = solve(
    kept.map((share, k) => one(k).map((value, c) => value - (1 - share) * from[k]![c]!)),
    kept.map((share, k) => one(k).map(value => value * share)),
  );
  return {
    parts,
    all: own => costs.map(row => row.reduce((sum, share, k) => sum + share * own[k]!, 0)),
  };
}

/**
 * Turns how far buyers move away from what each country makes (its costs against the start and what its money is worth, times how
 * easily buyers move) into who sells more and who sells less. Only the part made there moves its price. Each buyer weighs a seller against all it buys from, itself among them, so its
 * moves add up to nothing: every dollar that one seller gains is lost by another.
 */
export function linkPrices(traders: readonly Trader[]): (away: readonly Away[]) => Moves {
  const { sold: all, bought } = whoBuys(traders);
  // Fuel, ores and food cost the same whoever sells them, so nobody moves to a cheaper seller, and no costs of a seller are in them.
  const sold = all.map((row, seller) => {
    const priced = 1 - oneWorldPrice(traders[seller]!.country, 'world_price_share_exports');
    return row.map(value => value * priced);
  });
  const inBills = billing(traders);
  const gdp = traders.map(({ country }) => Math.max(0, needFact(country, 'gdp')));
  const scale = traders.map(({ imports }, buyer) =>
    bought[buyer]! > 0 ? Math.max(0, imports) / bought[buyer]! : 0,
  );
  // As in each country's own run: of each dollar bought there, this much is made there.
  const kept = traders.map(({ imports }, k) =>
    bought[k]! > 0 && gdp[k]! > 0 ? gdp[k]! / (gdp[k]! + Math.max(0, imports)) : 1,
  );
  const costs = withParts(sold, bought, kept);
  return away => {
    const abroad = costs.all(inBills(away));
    // What people buy at home is priced and paid in their own money. It holds parts from abroad too.
    const atHome = away.map(({ price, money }, k) =>
      throughCosts(price + money, costs.parts(abroad, k), kept[k]!),
    );
    const average = traders.map((_, buyer) => {
      let all = gdp[buyer]!;
      let sum = all * atHome[buyer]!;
      sold.forEach((row, seller) => {
        const value = row[buyer]! * scale[buyer]!;
        all += value;
        sum += value * abroad[seller]!;
      });
      return all > 0 ? sum / all : 0;
    });
    return {
      exports: traders.map(({ exports }, seller) => {
        let gained = 0;
        sold[seller]!.forEach((value, buyer) => {
          gained += value * scale[buyer]! * (average[buyer]! - abroad[seller]!);
        });
        return exports > 0 ? gained / exports : 0;
      }),
      replaced: traders.map(({ imports }, buyer) =>
        imports > 0 ? (gdp[buyer]! * (average[buyer]! - atHome[buyer]!)) / imports : 0,
      ),
    };
  };
}
