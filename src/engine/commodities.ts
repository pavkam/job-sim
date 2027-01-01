/**
 * World prices of fuel, ores and food. Each has one price for all, set by what the whole world wants and offers. When less is wanted
 * the price falls until buyers take more and sellers offer less: at first they hardly can, since wells run on and nobody changes the
 * car, and over years they do.
 */
import type { Country, IndicatorId } from '../contract';
import { readFacts } from './model/readFacts';

export const MATERIALS = ['fuel', 'metals', 'food'] as const;
export type Material = (typeof MATERIALS)[number];
export type ByMaterial = Readonly<Record<Material, number>>;
export interface MaterialTrade {
  readonly net: ByMaterial;
  readonly fall: Readonly<Record<Material, ArrayLike<number>>>;
  readonly prices: Readonly<Record<Material, ArrayLike<number>>>;
}
/** All that decides how far the three prices move. */
export const MATERIAL_EFFECTS: readonly string[] = [
  ...MATERIALS.flatMap(id => [
    `${id}_supply_by_price`,
    `${id}_demand_by_price`,
    `${id}_supply_by_price_years`,
    `${id}_demand_by_price_years`,
  ]),
  'commodity_price_years',
];

/** How far sellers and buyers move per 1% of the price: in the first year, and in the end. */
export interface Gives {
  readonly supply: number;
  readonly demand: number;
  readonly supplyInTheEnd: number;
  readonly demandInTheEnd: number;
}
export interface MaterialRules {
  readonly gives: Readonly<Record<Material, Gives>>;
  /** Years until half of the way to the end is gone. */
  readonly halfWayYears: number;
}

export interface MaterialMarkets {
  /** Prices against all other goods, 1 at the start. */
  readonly prices: ByMaterial;
  /** By how much what the world still buys of each got cheaper, as a share of what it paid at the start. */
  readonly fall: ByMaterial;
}
export interface MaterialWorld {
  /**
   * Turns the share of each material that each country no longer wants at the prices of the start into the prices of the world. To be
   * asked once a month, in order.
   */
  step(lessWanted: readonly ByMaterial[]): MaterialMarkets;
}

/** So little of what was wanted is always wanted. It only keeps the logarithm finite. */
const LEAST_WANTED = 0.02;

/**
 * The price at which as much is wanted as is offered, as a log against the start. With s and d for how far sellers and buyers move at
 * first and S and D in the end, what is offered is s p + (S - s) slow, and what is wanted is w - d p - (D - d) slow. The slow part
 * follows the price over years. Both are equal at (s + d) p = w - (S - s + D - d) slow. Gives the price and the amount sold, as logs.
 */
export function beginPrice(
  gives: Gives,
  halfWayYears: number,
): { step(wanted: number): { readonly price: number; readonly sold: number } } {
  const atFirst = gives.supply + gives.demand;
  if (!(atFirst > 0)) {
    throw new Error('A world price needs a response from buyers or sellers');
  }
  const later = Math.max(0, gives.supplyInTheEnd + gives.demandInTheEnd - atFirst);
  const perMonth = 1 - 0.5 ** (1 / (12 * Math.max(1 / 12, halfWayYears)));
  let slow = 0;
  return {
    step(wanted) {
      // The slow part moves within the month too, so that a long step can't overshoot.
      const price = (wanted - later * (1 - perMonth) * slow) / (atFirst + later * perMonth);
      slow += (price - slow) * perMonth;
      return { price, sold: gives.supply * price + (gives.supplyInTheEnd - gives.supply) * slow };
    },
  };
}

/**
 * What the country sells abroad of each less what it buys there, dollars a year. From the same shares by which linkPrices leaves these
 * goods out, so that each dollar of trade follows one of the two rules.
 */
export const netOf = (country: Country): ByMaterial => {
  const inputs = readFacts(country);
  const at = (id: IndicatorId, material?: Material): number =>
    material ? inputs.or(0, id, material) : inputs.need(id);
  const of = (id: Material): number =>
    (at('world_price_share_exports', id) * at('exports') -
      at('world_price_share_imports', id) * at('imports')) *
    at('gdp');
  return { fuel: of('fuel'), metals: of('metals'), food: of('food') };
};

/** The same for all that run together. What some sell the others buy, so buyers are scaled until it adds up to nothing. */
export function netSales(countries: readonly Country[]): ByMaterial[] {
  const own = countries.map(netOf);
  const scaled = MATERIALS.map(id => balanced(own.map(net => net[id])));
  return countries.map((_, c) => ({
    fuel: scaled[0]![c]!,
    metals: scaled[1]![c]!,
    food: scaled[2]![c]!,
  }));
}
function balanced(net: readonly number[]): number[] {
  const sold = net.reduce((sum, value) => sum + Math.max(0, value), 0);
  const bought = net.reduce((sum, value) => sum + Math.max(0, -value), 0);
  return net.map(value =>
    value < 0 ? (bought > 0 ? (value * sold) / bought : 0) : bought > 0 ? value : 0,
  );
}

export function linkMaterials(
  /** What each country uses of each a year at the start, dollars. */
  used: readonly ByMaterial[],
  rules: MaterialRules,
): MaterialWorld {
  const markets = MATERIALS.map(id => {
    const uses = used.map(own => Math.max(0, own[id]));
    return {
      id,
      uses,
      all: uses.reduce((a, b) => a + b, 0),
      price: beginPrice(rules.gives[id], rules.halfWayYears),
    };
  });
  return {
    step(lessWanted) {
      const prices = { fuel: 1, metals: 1, food: 1 };
      const fall = { fuel: 0, metals: 0, food: 0 };
      for (const { id, uses, all, price } of markets) {
        const less =
          all > 0 ? uses.reduce((sum, use, c) => sum + use * lessWanted[c]![id], 0) / all : 0;
        const now = price.step(Math.log(Math.max(LEAST_WANTED, 1 - less)));
        prices[id] = Math.exp(now.price);
        fall[id] = Math.exp(now.sold) * (1 - prices[id]);
      }
      return { prices, fall };
    },
  };
}

/** The rules from the effects. In the long run nobody moves less than at first, also where a range is tried out. */
export function readMaterialRules(of: (id: string) => number): MaterialRules {
  const gives = (
    supply: number,
    demand: number,
    longSupply: number,
    longDemand: number,
  ): Gives => ({
    supply,
    demand,
    supplyInTheEnd: Math.max(supply, longSupply),
    demandInTheEnd: Math.max(demand, longDemand),
  });
  return {
    gives: {
      fuel: gives(
        of('fuel_supply_by_price'),
        of('fuel_demand_by_price'),
        of('fuel_supply_by_price_years'),
        of('fuel_demand_by_price_years'),
      ),
      metals: gives(
        of('metals_supply_by_price'),
        of('metals_demand_by_price'),
        of('metals_supply_by_price_years'),
        of('metals_demand_by_price_years'),
      ),
      food: gives(
        of('food_supply_by_price'),
        of('food_demand_by_price'),
        of('food_supply_by_price_years'),
        of('food_demand_by_price_years'),
      ),
    },
    halfWayYears: of('commodity_price_years'),
  };
}
