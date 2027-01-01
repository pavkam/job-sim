/**
 * Prices of what households buy, in four lines: necessities, homes, goods and services. Each follows what it costs to make, through
 * all suppliers, and the price level of the run is their sum. A rent doesn't: it follows what tenants can pay and the law
 * (tenants.ts). See docs/model/money.md, What things cost.
 */
import { readFacts } from './readFacts';
import {
  type IndicatorId,
  type Cause,
  type Country,
  type KindLine,
  type Series,
  type Taxonomy,
} from '../../contract';
import { RENT, SPENDING_KINDS } from '../spendingKinds';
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
  /**
   * What is really paid. The homes line is repairs and what tenants pay at the market, and nothing where nobody knows what they pay
   * but repairs. What owners would pay themselves and rents set by law stand in no line. They move as the whole basket does, so the
   * lines by their weights and `unpaid` times the whole add up to it.
   */
  readonly lines: Readonly<Record<KindLine, Basket>>;
  readonly unpaid: number;
  readonly fifths: readonly Basket[];
  /** All of it. As rent counts as any other dollar here, this is also what everything but rent costs. */
  readonly all: Basket;
  /** The part of all spending that is rent for a home, also what owners would pay themselves. */
  readonly rent: number;
  /** All that households spend, dollars a year. */
  readonly spending: number;
}

/**
 * What households buy at the start, by line and by fifth of income. How much they buy from each kind of business here is what the
 * run's own table says; the budgets only split it. What they spend beyond that is made abroad or is tax on goods, and gets no
 * cheaper when costs here fall. `madeAbroad` is the part of all their spending that is made abroad. Undefined where the budgets or
 * the table aren't known.
 *
 * Nobody makes a home anew each month for its rent, so what it costs to run a property company is in no basket. An owner pays no rent
 * at all, and what a tenant pays is counted apart. Both stand here as a dollar of everything else, which leaves them out of what moves
 * prices.
 */
export function budgetsOf(
  country: Country,
  start: Start,
  taxonomy: Taxonomy,
  madeAbroad: number,
  /** What tenants pay at the market, dollars a year. */
  tenantsPay = 0,
  inputs = readFacts(country),
): Budgets | undefined {
  const { sectors, gdp } = start;
  const ids = taxonomy.sectors.map(({ id }) => id);
  const at = (indicator: IndicatorId, ...category: string[]): number =>
    Math.max(0, inputs.or(0, indicator, ...category));
  /** Of all that households spend, by what they spend it on: in all, and with each kind of business. */
  const empty = () => ({ spent: 0, from: new Float64Array(ids.length) });
  const lines = { necessities: empty(), homes: empty(), goods: empty(), services: empty() };
  /** Rent, and all that is made for them. */
  const [rent, rest] = [empty(), empty()];
  const rentOf = Array.from({ length: FIFTHS }, empty);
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
        const fifth = Math.floor(k / 2);
        const own =
          budget === RENT
            ? [rent, rentOf[fifth]!]
            : [lines[LINE_OF[budget] ?? lineOfSeller(sector)], fifths[fifth]!, rest];
        for (const into of [...own, all]) {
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
  // Sector shares come from other years or similar economies. Reconcile them to
  // what households spent before splitting rent from the rest of the basket.
  const spending = start.consumption;
  if (!(spending > 0)) {
    return undefined;
  }
  const firstAtHome =
    atHome > spending
      ? sectors.household.map(part => (part * spending) / atHome)
      : sectors.household;
  const pay = ids.map((_, s) => {
    let sum = 0;
    for (let g = 0; g < GROUPS; g++) {
      sum += sectors.jobs[s * GROUPS + g]! * sectors.pay[s * GROUPS + g]!;
    }
    // Where the accounts say that a business pays more than it adds itself, it makes a loss or lives on subsidies, and buyers pay
    // no more than all it adds.
    return Math.min(sum, sectors.valueAdded[s]! * gdp);
  });
  type Part = ReturnType<typeof empty>;
  /** What is bought: as the budgets name it, the part of each kind of business's sales that it is, and its dollars. */
  interface Bought {
    readonly part: Part;
    readonly first: Float64Array;
    readonly dollars: number;
  }
  const madeHere = (first: Float64Array): number =>
    sumOf(first.map((share, s) => share * sales[s]!));
  /** Splits what is bought between these parts. `other` says who gets what no budget names. */
  const split = (
    whole: Bought,
    parts: readonly Part[],
    other: (part: number, s: number) => number,
  ): Bought[] => {
    const { from, spent } = whole.part;
    const bought = parts.map((part, p) => {
      const first = whole.first.map((share, s) =>
        from[s]! > 0 ? (share * part.from[s]!) / from[s]! : share * other(p, s),
      );
      return { part, first, here: madeHere(first) };
    });
    // What the budget holds beyond what is made here, so that all of it together is what is spent beyond that.
    const beyond = bought.map(({ part, here }) =>
      Math.max(0, (part.spent / spent) * whole.dollars - here),
    );
    const left = Math.max(0, whole.dollars - madeHere(whole.first));
    const tooMuch = sumOf(beyond) > 0 ? left / sumOf(beyond) : 0;
    return bought.map(({ part, first, here }, p) => ({
      part,
      first,
      dollars: here + beyond[p]! * tooMuch,
    }));
  };
  const basketOf = ({ first, dollars }: Bought): Basket => {
    const domestic = shareHere === 1 ? first : first.map(x => x * shareHere);
    const byCost = sectors
      .behind(domestic)
      .map((share, s) => (dollars > 0 ? (share * sales[s]!) / dollars : 0));
    return {
      weight: dollars / spending,
      abroad: dollars > 0 ? (Math.max(0, dollars - madeHere(domestic)) * imported) / dollars : 0,
      byCost,
      pay: sumOf(byCost.map((part, s) => (sales[s]! > 0 ? (part * pay[s]!) / sales[s]! : 0))),
    };
  };
  const everything: Bought = { part: all, first: firstAtHome, dollars: spending };
  const [rents, nonRent] = split(everything, [rent, rest], p => p) as [Bought, Bought];
  // Rent is priced separately. For common changes it moves as a dollar of the rest,
  // so the remainder must carry the import share observed for the whole basket.
  // Reserve that share within the orders at each seller. Even an industry table
  // assigning all spending to domestic firms cannot erase imported inputs.
  const dollars = spending - rents.dollars;
  const local = madeHere(nonRent.first);
  const ceiling = dollars * (1 - madeAbroad);
  // The split of spending between goods and services (and between income
  // groups) is independent of the import content within each purchase.
  const shareHere = local > ceiling ? ceiling / local : 1;
  const made: Bought = { ...nonRent, dollars };
  const beyond = dollars - shareHere * local;
  const imported = beyond > 0 ? Math.min(1, (madeAbroad * dollars) / beyond) : 0;
  const byLine = split(
    made,
    KIND_LINES.map(id => lines[id]),
    (p, s) => (lineOfSeller(ids[s]!) === KIND_LINES[p] ? 1 : 0),
  );
  const byFifth = split(made, fifths, p => fifths[p]!.spent / rest.spent);
  const madeBasket = basketOf(made);
  /** With so many dollars of rent. */
  const withRent = (bought: Bought, dollars: number): Basket =>
    together([basketOf(bought), { ...madeBasket, weight: dollars / spending }]);
  return {
    lines: Object.fromEntries(
      KIND_LINES.map((id, p) => [
        id,
        withRent(byLine[p]!, id === 'homes' ? Math.min(rents.dollars, tenantsPay) : 0),
      ]),
    ) as Record<KindLine, Basket>,
    fifths: byFifth.map((bought, q) =>
      withRent(bought, rent.spent > 0 ? (rents.dollars * rentOf[q]!.spent) / rent.spent : 0),
    ),
    all: withRent(made, rents.dollars),
    rent: rents.dollars / spending,
    unpaid: Math.max(0, rents.dollars - tenantsPay) / spending,
    spending,
  };
}

/** Several baskets as one, each by what is spent on it. */
function together(baskets: readonly Basket[]): Basket {
  const weight = sumOf(baskets.map(basket => basket.weight));
  const mean = (of: (basket: Basket) => number): number =>
    weight > 0 ? sumOf(baskets.map(basket => basket.weight * of(basket))) / weight : 0;
  return {
    weight,
    byCost: baskets[0]!.byCost.map((_, s) => mean(({ byCost }) => byCost[s]!)),
    pay: mean(({ pay }) => pay),
    abroad: mean(({ abroad }) => abroad),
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
  note(month: number, importsDearer: number, materials?: Readonly<Record<KindLine, number>>): void;
  /** The homes line only where the run knows what tenants pay: a cause `rents` in the price level. */
  finish(
    priceLevel: Series,
    costLevel: Float64Array,
  ): Readonly<Record<Exclude<KindLine, 'homes'>, Series>> & { readonly homes?: Series };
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
    materials: new Float64Array(setup.months + 1),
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
  function note(
    month: number,
    importsDearer: number,
    cheaper?: Readonly<Record<KindLine, number>>,
  ): void {
    dearer[month] = importsDearer;
    for (const { id, basket, now, asked, machines, pay, materials } of lines) {
      materials[month] = basket.weight > 0 ? (cheaper?.[id] ?? 0) / basket.weight : 0;
      now.machines += (setup.passOn * asked.machines - now.machines) / setup.within;
      now.pay += (setup.passOn * asked.pay - now.pay) / setup.within;
      machines[month] = now.machines;
      pay[month] = now.pay;
    }
  }
  const finish: KindPrices['finish'] = (priceLevel, costLevel) => {
    const total = (id: string): Cause => priceLevel.causes.find(cause => cause.id === id)!;
    const slack = total('slack');
    const rents = priceLevel.causes.find(({ id }) => id === 'rents');
    const series = ({ id, basket, machines, pay, materials }: (typeof lines)[number]): Series => {
      const values = new Float64Array(priceLevel.values.length);
      const line = () => new Float64Array(values.length);
      const by = {
        slack: line(),
        pay: line(),
        expectations: line(),
        costs: line(),
        imports: line(),
        materials: line(),
      };
      /** What tenants pay more or less is all in the homes line, so a dollar of it moves by more than the whole basket does. */
      const byRents =
        id === 'homes' ? rents?.values.map(value => value / basket.weight) : undefined;
      values.forEach((_, m) => {
        by.costs[m] = -machines[m]!;
        by.pay[m] = -pay[m]!;
        by.imports[m] = basket.abroad * dearer[m]!;
        by.materials[m] = -materials[m]!;
        const cost = Math.max(0.01, 1 + by.costs[m] + by.pay[m] + by.imports[m] + by.materials[m]);
        // What moves all prices alike: goods that nobody buys, and what people expect.
        values[m] = (cost * (priceLevel.values[m]! - (rents?.values[m] ?? 0))) / costLevel[m]!;
        by.slack[m] = slack.values[m]! * cost;
        by.expectations[m] =
          values[m] - 1 - by.costs[m] - by.pay[m] - by.imports[m] - by.materials[m] - by.slack[m];
        values[m] += byRents?.[m] ?? 0;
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
          ...(priceLevel.causes.some(c => c.id === 'materials')
            ? [{ ...total('materials'), values: by.materials }]
            : []),
          ...(rents && byRents ? [{ ...rents, values: byRents }] : []),
        ],
      };
    };
    const lineOf = (id: KindLine): Series => series(lines.find(line => line.id === id)!);
    return {
      necessities: lineOf('necessities'),
      goods: lineOf('goods'),
      services: lineOf('services'),
      ...(rents && { homes: lineOf('homes') }),
    };
  };
  return { save, note, finish };
}
