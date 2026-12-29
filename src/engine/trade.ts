/** Who sells to whom, so that what one country no longer buys is missing in the sales of the others. */
import { factOf, type Country } from '../contract';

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
export function linkTrade(traders: readonly Trader[]): PassOn {
  const place = new Map(traders.map(({ country }, k) => [country.iso3, k]));
  const sold = traders.map(({ country, exports }) => {
    const known = new Float64Array(traders.length);
    const gdp = factOf(country, 'gdp')?.value ?? 0;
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
  return importsLost => {
    const perDollar = traders.map(({ imports }, buyer) =>
      bought[buyer]! > 0 ? (importsLost[buyer]! * Math.max(0, imports)) / bought[buyer]! : 0,
    );
    return traders.map(({ exports }, seller) => {
      const lost = sold[seller]!.reduce((sum, value, buyer) => sum + value * perDollar[buyer]!, 0);
      return exports > 0 ? lost / exports : 0;
    });
  };
}
