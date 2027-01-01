/** Prices paid on the local part of a purchase, including everything its suppliers make here. */
import { beginBuys, pricesThatClear } from './buysByPrice';
import { sumOf } from './numbers';

export interface Orders {
  readonly households: number;
  readonly investors: number;
  readonly state: number;
  readonly abroad: number;
}
type Buyer = keyof Orders;
const orders = (get: (buyer: Buyer) => number): Orders => ({
  households: get('households'),
  investors: get('investors'),
  state: get('state'),
  abroad: get('abroad'),
});
export const totalOrders = (v: Orders): number => v.households + v.investors + v.state + v.abroad;

export interface Product {
  /** The shares sold directly to the four buyers, before bought-in inputs. */
  readonly final: Orders;
  /** Of one dollar this industry adds, how much is sold through each final product. Sums to one. */
  readonly through: readonly number[];
  /** Part made for sale. A queue for a public service is never a higher price. */
  readonly market: number;
  /** No premium on a traded good or a service without a market. */
  readonly priced: boolean;
  /** With a shortage in one country only, domestic buyers can pay the world price. */
  readonly traded?: boolean;
  /** The running cost of a dollar sold, or 1 where sellers hold the usual price while there is room. */
  readonly least: number;
  /** How easily households let go of this purchase. */
  readonly follows: number;
}

export interface BuyersAtPrices {
  readonly ready: number;
  readonly exports: number;
  readonly investment?: ((price: number) => number) | undefined;
}

export interface LocalSale {
  /** Volume at the clearing price, including orders that stay in a queue. */
  readonly wanted: readonly number[];
  /** The price per dollar each industry adds and the price of each final good with its suppliers. */
  readonly price: readonly number[];
  readonly finalPrice: readonly number[];
  /** Additional money paid, by industry and by final buyer. Below zero for a discount. */
  readonly premium: readonly number[];
  /** How much is bought by domestic buyers at a price set abroad. */
  readonly atHome: readonly number[];
  readonly paid: Orders;
  /** Change in volume at prices of the start. Includes what buyers switch to instead. */
  readonly volume: Orders;
}

/**
 * A country's industry tables and final accounts can disagree. A buyer can only bring the budget it has.
 * Leave a row alone where all fit. Otherwise reassign just the excess in proportion to the unclaimed budgets.
 */
function funded(products: readonly Product[], cost: readonly number[], budgets: Orders): Orders[] {
  const sums = products.map(({ final }) => totalOrders(final));
  const all = totalOrders(budgets);
  const claims = products.map(({ final }, k) =>
    orders(b => cost[k]! * (sums[k]! > 0 ? final[b] / sums[k]! : budgets[b] / all)),
  );
  const asked = orders(b => claims.reduce((sum, c) => sum + c[b], 0));
  const keep = orders(b => (asked[b] > budgets[b] ? budgets[b] / asked[b] : 1));
  const room = orders(b => Math.max(0, budgets[b] - asked[b]));
  const spare = totalOrders(room);
  return claims.map((row, k) => {
    const take = orders(b => row[b] * keep[b]);
    const rest = Math.max(0, cost[k]! - totalOrders(take));
    return rest > 0 && spare > 0 ? orders(b => take[b] + (rest * room[b]) / spare) : take;
  });
}

/**
 * One price per industry, even when it sells through several suppliers. All values are at the prices of
 * the start until the buyer pays. A higher price on a supplier's dollar reaches the buyer of the finished
 * product exactly once. Those who work there still hear the original order when deciding whom to hire.
 */
export function clearLocal(
  products: readonly Product[],
  asked: ArrayLike<number>,
  capacity: ArrayLike<number>,
  budgets: Orders,
  response: BuyersAtPrices,
  world = 1,
): LocalSale | undefined {
  const total = totalOrders(budgets);
  if (!(total > 0)) {
    return undefined;
  }
  const eligible = products.map(({ market }, s) => market * Math.max(0, asked[s]!));
  const volume = sumOf(eligible);
  if (!(volume > 0)) {
    return undefined;
  }
  // An order that has no buyer or cannot be filled at any finite price stays in the queue.
  const part = Math.min(1, total / volume);
  const amount = eligible.map(v => v * part);
  const priced = products.flatMap(({ priced }, s) =>
    priced && amount[s]! > 0 && capacity[s]! > 0 ? [s] : [],
  );
  if (
    world === 1 &&
    !priced.some(
      s =>
        asked[s]! > capacity[s]! * (1 + 1e-12) ||
        (products[s]!.least < 1 && asked[s]! < capacity[s]! * (1 - 1e-12)),
    )
  ) {
    return undefined;
  }
  const cost = products.map((_, k) =>
    products.reduce((sum, p, s) => sum + amount[s]! * p.through[k]!, 0),
  );
  const from = funded(products, cost, budgets);
  const spending = from.reduce((sum, x) => sum + x.households, 0);
  const household =
    spending > 0 && response.ready > 0
      ? beginBuys(
          products.map((p, k) => ({
            part: from[k]!.households,
            follows: p.follows,
          })),
          response.ready,
        )
      : undefined;
  const fixed = (p: number) => 1 / p;
  const invests = response.investment ?? fixed;
  // Export demand has already answered to the exchange rate in pull. The foreign buyer
  // answers here only to the non-traded inputs in the finished product.
  const abroad = products.map(({ traded }) => (traded ? world : 1));
  const markup = cost.map((base, k) =>
    base > 0
      ? products.reduce(
          (sum, product, s) => sum + amount[s]! * product.through[k]! * (abroad[s]! - 1),
          0,
        ) / base
      : 0,
  );
  const quantities = (p: readonly number[]) => {
    const exportPrice = products.map((_, k) => {
      if (!(cost[k]! > 0)) {
        return 1;
      }
      let extra = 0;
      for (let j = 0; j < priced.length; j++) {
        const s = priced[j]!;
        extra += amount[s]! * products[s]!.through[k]! * (p[j]! - 1);
      }
      return 1 + extra / cost[k]!;
    });
    const finalPrice = world === 1 ? exportPrice : exportPrice.map((v, k) => v + markup[k]!);
    const buys = household?.(1, finalPrice).buys;
    const takes = from.map(({ households, investors, state, abroad }, k) => {
      const price = finalPrice[k]!;
      return {
        households: households * (buys?.[k] ?? fixed(price)),
        investors: investors * invests(price),
        state: state / price,
        abroad: abroad * exportPrice[k]! ** -response.exports,
      };
    });
    const sold = takes.map((v, k) => (cost[k]! > 0 ? totalOrders(v) / cost[k]! : 1));
    const units = products.map(({ through }) =>
      through.reduce((sum, share, k) => sum + share * sold[k]!, 0),
    );
    return { finalPrice, exportPrice, takes, units };
  };
  const full = priced.map(s => capacity[s]! / asked[s]!);
  const result = pricesThatClear(
    priced.map(s => products[s]!.least),
    full,
    p => {
      const { units } = quantities(p);
      return priced.map(s => units[s]!);
    },
    priced.map(s =>
      products[s]!.through.reduce(
        (sum, share, k) => sum + (cost[k]! > 0 ? (amount[s]! * share * share) / cost[k]! : 0),
        0,
      ),
    ),
  );
  const { finalPrice, exportPrice, takes, units } = quantities(result);
  const price: number[] = abroad;
  priced.forEach((s, j) => {
    price[s] = result[j]!;
  });
  const atHome = products.map(({ traded, through }, s) =>
    traded
      ? amount[s]! *
        through.reduce((sum, share, k) => {
          const row = takes[k]!;
          return (
            sum +
            (cost[k]! > 0 ? (share * (row.households + row.investors + row.state)) / cost[k]! : 0)
          );
        }, 0)
      : 0,
  );
  const premium = price.map(
    (one, s) => (products[s]!.traded ? atHome[s]! : amount[s]! * units[s]!) * (one - 1),
  );
  const wanted = units.map((one, s) => Math.max(0, asked[s]! + amount[s]! * (one - 1)));
  const paid = orders(b =>
    takes.reduce(
      (sum, row, k) => sum + row[b] * ((b === 'abroad' ? exportPrice : finalPrice)[k]! - 1),
      0,
    ),
  );
  const change = orders(b => takes.reduce((sum, row, k) => sum + (row[b] - from[k]![b]), 0));
  return { price, finalPrice, premium, paid, volume: change, wanted, atHome };
}
