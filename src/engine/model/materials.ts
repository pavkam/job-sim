/**
 * What the world prices of fuel, ores and food do inside one country. Who makes them here loses what the price falls, first the state
 * by its part. Who uses them pays that much less: a part reaches the prices that households pay, the rest stays in profits. What is
 * used is what is made here less what is sold abroad on balance, so together all gain exactly what the country's trade gains.
 */
import type { Country, KindLine, Taxonomy } from '../../contract';
import { MATERIALS, type ByMaterial, type Material } from '../commodities';
import { KIND_LINES, type Budgets } from './kindPrices';
import { clamp, sumOf } from './numbers';
import { readFacts } from './readFacts';
import type { Start } from './start';

/**
 * The kinds of business that work these materials up, by which a line of what households buy holds some of each. Refineries belong to
 * the chemical industry.
 */
const WORKED_UP_BY: Readonly<Record<Material, readonly string[]>> = {
  fuel: ['utilities', 'mfg_process', 'transport'],
  metals: ['mfg_metal', 'mfg_elec_veh', 'construction'],
  food: ['agri', 'mfg_food'],
};

export interface MaterialsHere {
  /** Dollars a year at the start. */
  readonly made: ByMaterial;
  readonly used: ByMaterial;
  /** The state's part of what is made. Farming pays taxes like any other business. */
  readonly toState: ByMaterial;
  /** Of what is used, the part in what households buy. */
  readonly inHomes: number;
  /** Of what of it is in all that households buy, the part in each line. Adds up to 1. */
  readonly inLine: (material: Material) => Readonly<Record<KindLine, number>>;
}

export function productionOf(
  start: Start,
  taxonomy: Taxonomy,
  net: ByMaterial,
  inputs: ReturnType<typeof readFacts>,
) {
  const ids = taxonomy.sectors.map(({ id }) => id);
  const sales = (id: string): number => (start.sectors.sales[ids.indexOf(id)] ?? 0) * start.gdp;
  const fuel = clamp(inputs.or(0, 'mining_fuel_share'), 0, 1);
  const state = clamp(inputs.or(0, 'mining_state_share'), 0, 1);
  // What a country sells abroad on balance it has to make, though refineries and smelters may add to what its mines dig.
  const make = (own: number, sold: number): number => Math.max(own, sold, 0);
  const made = {
    fuel: make(fuel * sales('mining'), net.fuel),
    metals: make((1 - fuel) * sales('mining'), net.metals),
    food: make(sales('agri'), net.food),
  };

  return { made, state, ids };
}

/** `net` is what the country sells abroad less what it buys there, dollars a year. */
export function materialsOf(
  country: Country,
  start: Start,
  taxonomy: Taxonomy,
  net: ByMaterial,
  budgets: Budgets | undefined,
  inputs = readFacts(country),
): MaterialsHere {
  const { made, state, ids } = productionOf(start, taxonomy, net, inputs);
  const bought = start.consumption + start.investment + start.state;
  return {
    made,
    used: {
      fuel: made.fuel - net.fuel,
      metals: made.metals - net.metals,
      food: made.food - net.food,
    },
    toState: { fuel: state, metals: state, food: 0 },
    inHomes: bought > 0 ? start.consumption / bought : 0,
    inLine: material => {
      const parts = KIND_LINES.map(id => {
        const line = budgets?.lines[id];
        return line
          ? line.weight *
              sumOf(WORKED_UP_BY[material].map(sector => line.byCost[ids.indexOf(sector)] ?? 0))
          : 0;
      });
      const all = sumOf(parts);
      return Object.fromEntries(
        KIND_LINES.map((id, p) => [id, all > 0 ? parts[p]! / all : 1 / KIND_LINES.length]),
      ) as Record<KindLine, number>;
    },
  };
}

/** What cheaper materials do this month, dollars a year. Below zero where they got dearer. */
export interface MaterialsNow {
  /** What all here gain together: less for what is bought abroad, or below zero less from what is sold there. */
  readonly gain: number;
  /** What the state gets less from mines and wells. */
  readonly stateLoses: number;
  /** What companies that make them lose after that. The state's part holds their taxes, so no more tax falls on it. */
  readonly makersLose: number;
  /**
   * What companies that use them pay less. All of it: what they pass on is in what pay buys, and profits are GDP less pay, so they
   * lose that part there.
   */
  readonly usersSave: number;
  /** What households pay less, in all and by line, as a share of what they spend at the start. */
  readonly cheaper: number;
  readonly cheaperBy: Readonly<Record<KindLine, number>>;
}
const NO_LINES: MaterialsNow['cheaperBy'] = { necessities: 0, homes: 0, goods: 0, services: 0 };
export const MATERIALS_AS_BEFORE: MaterialsNow = Object.freeze({
  gain: 0,
  stateLoses: 0,
  makersLose: 0,
  usersSave: 0,
  cheaper: 0,
  cheaperBy: NO_LINES,
});

export interface Materials {
  /** `fall` is by how much what the world buys of each got cheaper, a share of it, in this country's prices of the start. */
  step(fall: ByMaterial): MaterialsNow;
}

export function beginMaterials(
  here: MaterialsHere,
  setup: {
    /** What households spend at the start, dollars a year. */
    readonly consumption: number;
    /** The part of a saving that companies pass on, and the months it takes, as for all other costs. */
    readonly passOn: number;
    readonly within: number;
  },
): Materials {
  /** Dollars a year by which households pay less for what holds each. */
  const passed = { fuel: 0, metals: 0, food: 0 };
  const lines = Object.fromEntries(MATERIALS.map(id => [id, here.inLine(id)])) as Record<
    Material,
    Readonly<Record<KindLine, number>>
  >;
  return {
    step(fall) {
      const by = { ...NO_LINES } as Record<KindLine, number>;
      let [stateLoses, makersLose, usersSave, toHomes] = [0, 0, 0, 0];
      for (const id of MATERIALS) {
        const lost = here.made[id] * fall[id];
        stateLoses += here.toState[id] * lost;
        makersLose += (1 - here.toState[id]) * lost;
        const saved = here.used[id] * fall[id];
        usersSave += saved;
        passed[id] += (setup.passOn * here.inHomes * saved - passed[id]) / setup.within;
        toHomes += passed[id];
        for (const line of KIND_LINES) {
          by[line] +=
            setup.consumption > 0 ? (passed[id] * lines[id][line]) / setup.consumption : 0;
        }
      }
      return {
        gain: usersSave - stateLoses - makersLose,
        stateLoses,
        makersLose,
        usersSave,
        cheaper: setup.consumption > 0 ? toHomes / setup.consumption : 0,
        cheaperBy: by,
      };
    },
  };
}
