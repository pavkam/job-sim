/**
 * Prices of what households buy, in four lines: necessities, homes, goods and services. Each follows what it costs to make, through
 * all suppliers, and the price level of the run is their sum. See docs/model/money.md, What things cost.
 */
import {
  factOf,
  type Cause,
  type Country,
  type KindLine,
  type Series,
  type Taxonomy,
} from '../../contract';
import { SPENDING_KINDS } from '../spendingKinds';
import { sumOf } from './numbers';
import type { Start } from './start';

export const KIND_LINES: readonly KindLine[] = ['necessities', 'homes', 'goods', 'services'];
const TENTHS = Array.from({ length: 10 }, (_, k) => `d${k + 1}`);
const FIFTHS = 5;
const GROUPS = 8;
/** Of the budgets, what is a line of its own whoever sells it. The rest ('other') goes by who sells it. */
const LINE_OF: Readonly<Record<string, KindLine>> = {
  food_home: 'necessities',
  energy: 'necessities',
  rent: 'homes',
  home_repair: 'homes',
  goods_everyday: 'goods',
  goods_durable: 'goods',
  eat_out: 'services',
  travel: 'services',
  leisure: 'services',
  care: 'services',
};
const lineOfSeller = (sector: string): KindLine =>
  sector === 'utilities'
    ? 'necessities'
    : /^(mfg_|retail$|wholesale$|agri$|mining$)/.test(sector)
      ? 'goods'
      : 'services';

/** One thing to buy or a whole basket. */
export interface Basket {
  /** Share of all that households spend. */
  readonly weight: number;
  /** What each kind of business here sells for a dollar of it, suppliers included. */
  readonly byCost: Float64Array;
  /** Pay inside a dollar of it, suppliers included. */
  readonly pay: number;
  /** Of a dollar of it, what is made abroad. The rest beyond what is made here is tax. */
  readonly abroad: number;
}

export interface Budgets {
  readonly lines: Readonly<Record<KindLine, Basket>>;
  readonly fifths: readonly Basket[];
  readonly all: Basket;
}

/**
 * What households buy at the start, by line and by fifth of income. How much they buy from each kind of business here is what the
 * run's own table says; the budgets only split it. What they spend beyond that is made abroad or is tax on goods, and gets no
 * cheaper when costs here fall. `madeAbroad` is the part of all their spending that is made abroad. Undefined where the budgets or
 * the table aren't known.
 */
export function budgetsOf(
  country: Country,
  start: Start,
  taxonomy: Taxonomy,
  madeAbroad: number,
): Budgets | undefined {
  const { sectors, gdp } = start;
  const ids = taxonomy.sectors.map(({ id }) => id);
  const at = (indicator: Parameters<typeof factOf>[1], ...category: string[]): number =>
    Math.max(0, factOf(country, indicator, ...category)?.value ?? 0);
  /** Of all that households spend, by what they spend it on: in all, and with each kind of business. */
  const empty = () => ({ spent: 0, from: new Float64Array(ids.length) });
  const lines = { necessities: empty(), homes: empty(), goods: empty(), services: empty() };
  const fifths = Array.from({ length: FIFTHS }, empty);
  const all = empty();
  TENTHS.forEach((tenth, k) => {
    const spends = at('consumption_share_by_band', tenth);
    for (const [kind, parts] of SPENDING_KINDS) {
      // The budgets count eating out as one. Both classes of restaurants are the same kind of business.
      if (kind === 'eat_out_cheap') {
        continue;
      }
      const budget = kind === 'eat_out_full' ? 'eat_out' : kind;
      const spent = spends * at('spending_share_by_band', tenth, budget);
      for (const { sector, share } of parts) {
        const s = ids.indexOf(sector);
        const line = lines[LINE_OF[budget] ?? lineOfSeller(sector)];
        for (const into of [line, fifths[Math.floor(k / 2)]!, all]) {
          into.spent += spent * share;
          into.from[s]! += spent * share;
        }
      }
    }
  });
  const hasTable = ids.some(buyer => ids.some(seller => at('sector_inputs', buyer, seller) > 0));
  // Without the table of who buys from whom, what a supplier saves would reach nobody.
  if (all.spent <= 0 || !hasTable) {
    return undefined;
  }
  const sales = sectors.sales.map(share => share * gdp);
  const atHome = sumOf(sectors.household.map((share, s) => share * sales[s]!));
  const spending = Math.max(start.consumption, atHome);
  /** Of what they spend beyond what is made here, the part that is made abroad. */
  const imported =
    spending > atHome ? Math.min(1, (madeAbroad * spending) / (spending - atHome)) : 0;
  const pay = ids.map((_, s) => {
    let sum = 0;
    for (let g = 0; g < GROUPS; g++) {
      sum += sectors.jobs[s * GROUPS + g]! * start.income[g]!;
    }
    // A business can't pay more than it adds itself. Where the sources on jobs and on value added disagree, it pays all of that.
    return Math.min(sum, sectors.valueAdded[s]! * gdp);
  });
  type Part = ReturnType<typeof empty>;
  /** Splits all that is bought between these baskets. `other` says who gets what no budget names. */
  const split = (parts: readonly Part[], other: (part: number, s: number) => number): Basket[] => {
    const bought = parts.map((part, p) => {
      const first = sectors.household.map((share, s) =>
        all.from[s]! > 0 ? (share * part.from[s]!) / all.from[s]! : share * other(p, s),
      );
      return { first, here: sumOf(first.map((share, s) => share * sales[s]!)) };
    });
    // What the budget holds beyond what is made here, so that all of it together is what is spent beyond that.
    const beyond = parts.map(({ spent }, p) =>
      Math.max(0, (spent / all.spent) * spending - bought[p]!.here),
    );
    const tooMuch = sumOf(beyond) > 0 ? (spending - atHome) / sumOf(beyond) : 0;
    return bought.map(({ first, here }, p) => {
      const dollars = here + beyond[p]! * tooMuch;
      const byCost = sectors
        .behind(first)
        .map((share, s) => (dollars > 0 ? (share * sales[s]!) / dollars : 0));
      return {
        weight: dollars / spending,
        abroad: dollars > 0 ? ((dollars - here) * imported) / dollars : 0,
        byCost,
        pay: sumOf(byCost.map((part, s) => (sales[s]! > 0 ? (part * pay[s]!) / sales[s]! : 0))),
      };
    });
  };
  const byLine = split(
    KIND_LINES.map(id => lines[id]),
    (p, s) => (lineOfSeller(ids[s]!) === KIND_LINES[p] ? 1 : 0),
  );
  return {
    lines: Object.fromEntries(KIND_LINES.map((id, p) => [id, byLine[p]!])) as Record<
      KindLine,
      Basket
    >,
    fifths: split(fifths, p => fifths[p]!.spent / all.spent),
    all: split([all], () => 1)[0]!,
  };
}

/** What moves the lines apart, as shares of what they cost at the start. */
interface Fallen {
  machines: number;
  pay: number;
}

export interface KindPrices {
  /**
   * One month of what companies save: `saved` by kind of business with fewer people, in dollars a year, and `lowerPay`, by how much
   * all pay is lower, as a share of it. Gives how much a dollar of what households buy costs less to make, by the two.
   */
  save(
    saved: ArrayLike<number>,
    lowerPay: number,
  ): { readonly machines: number; readonly pay: number };
  /** Notes the month: `passed` of each saving reaches the shops, a part each month. */
  note(month: number, importsDearer: number): void;
  finish(priceLevel: Series, costLevel: Float64Array): Readonly<Record<KindLine, Series>>;
}

export function beginKindPrices(
  budgets: Budgets,
  setup: {
    /** Sales of each kind of business at the start, dollars a year. */
    readonly sales: ArrayLike<number>;
    readonly months: number;
    /** The part of a saving that companies pass on, and the months it takes, as for the price level. */
    readonly passOn: number;
    readonly within: number;
  },
): KindPrices {
  const lines = KIND_LINES.map(id => ({
    id,
    basket: budgets.lines[id],
    now: { machines: 0, pay: 0 } satisfies Fallen,
    asked: { machines: 0, pay: 0 } satisfies Fallen,
    machines: new Float64Array(setup.months + 1),
    pay: new Float64Array(setup.months + 1),
  }));
  const savedIn = ({ byCost }: Basket, saved: ArrayLike<number>): number =>
    byCost.reduce(
      (sum, part, s) => sum + (setup.sales[s]! > 0 ? (part * saved[s]!) / setup.sales[s]! : 0),
      0,
    );
  function save(saved: ArrayLike<number>, lowerPay: number) {
    const machines = savedIn(budgets.all, saved);
    for (const { basket, asked } of lines) {
      // Where machines cost all companies together more than they save, prices don't follow them, as for the price level.
      asked.machines = machines > 0 ? savedIn(basket, saved) : 0;
      asked.pay = basket.pay * lowerPay;
    }
    return { machines: Math.max(0, machines), pay: budgets.all.pay * lowerPay };
  }
  const dearer = new Float64Array(setup.months + 1);
  function note(month: number, importsDearer: number): void {
    dearer[month] = importsDearer;
    for (const { now, asked, machines, pay } of lines) {
      now.machines += (setup.passOn * asked.machines - now.machines) / setup.within;
      now.pay += (setup.passOn * asked.pay - now.pay) / setup.within;
      machines[month] = now.machines;
      pay[month] = now.pay;
    }
  }
  function finish(priceLevel: Series, costLevel: Float64Array): Readonly<Record<KindLine, Series>> {
    const total = (id: string): Cause => priceLevel.causes.find(cause => cause.id === id)!;
    const slack = total('slack');
    const series = ({ basket, machines, pay }: (typeof lines)[number]): Series => {
      const values = new Float64Array(priceLevel.values.length);
      const line = () => new Float64Array(values.length);
      const by = {
        slack: line(),
        pay: line(),
        expectations: line(),
        costs: line(),
        imports: line(),
      };
      values.forEach((_, m) => {
        by.costs[m] = -machines[m]!;
        by.pay[m] = -pay[m]!;
        by.imports[m] = basket.abroad * dearer[m]!;
        const cost = Math.max(0.01, 1 + by.costs[m] + by.pay[m] + by.imports[m]);
        // What moves all prices alike: goods that nobody buys, and what people expect.
        values[m] = (cost * priceLevel.values[m]!) / costLevel[m]!;
        by.slack[m] = slack.values[m]! * cost;
        by.expectations[m] = values[m] - 1 - by.costs[m] - by.pay[m] - by.imports[m] - by.slack[m];
      });
      return {
        values,
        baseline: 1,
        causes: [
          { ...slack, values: by.slack },
          { ...total('pay'), values: by.pay },
          { ...total('expectations'), values: by.expectations },
          { ...total('costs'), values: by.costs },
          { ...total('imports'), values: by.imports },
        ],
      };
    };
    return Object.fromEntries(lines.map(line => [line.id, series(line)])) as Record<
      KindLine,
      Series
    >;
  }
  return { save, note, finish };
}
