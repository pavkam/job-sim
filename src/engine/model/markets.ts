/** The market at the end of the month. Employers see the order at ordinary prices even when fewer goods are delivered. */
import type { Country, MarketKind, RunMarkets, Series, Taxonomy } from '../../contract';
import { answersAtMost } from './buysByPrice';
import { cheapestMix } from './capitalCost';
import { closingOf, splitHere } from './closingOf';
import type { Effects } from './effects';
import {
  clearLocal,
  totalOrders,
  type LocalSale,
  type Orders,
  type Product,
} from './marketClearing';
import { beginBorder } from './marketBorder';
import { clamp, sumOf } from './numbers';
import type { PlaceCosts } from './openPlaces';
import { CLOSING_ASSUMED } from './openDoors';
import type { ReadFacts } from './readFacts';
import type { Rules } from './rules';
import type { Start } from './start';
import { madeByState, stateStaffLacks } from './stateStaff';

export interface MarketPlan {
  /** A company either keeps the money it planned to invest, or changes the mix at each new workplace. */
  readonly investment: 'budget' | 'places';
  readonly spare?: 'running costs';
  /** Use only when the country alone was hit and can get substitutes abroad. */
  readonly trade?: 'replace shortages';
}

export const traded = (id: string): boolean => /^(agri$|mining$|mfg_)/.test(id);

interface MarketSetup {
  readonly country: Country;
  readonly isolated: boolean;
  readonly kept: number;
  readonly taxonomy: Taxonomy;
  readonly start: Start;
  readonly effects: Effects;
  readonly e: Rules;
  readonly months: number;
  readonly inputs: ReadFacts;
  readonly care?: number | undefined;
}

/** A change in the fixed bill affects how many places survive, not the next sale in an open place. */
export function priceTerms(
  costs: PlaceCosts | undefined,
  plan: MarketPlan,
  ready: number,
  slope: number,
) {
  const cost = costs?.followsSales;
  const known = cost !== undefined && cost > 0 && cost < 1;
  const least = known && plan.spare ? cost : 1;
  const follows = known && ready > 0 ? Math.min(slope, answersAtMost(cost) / ready) : slope;
  return { known, least, follows };
}

function productsOf(
  { country, taxonomy, start, effects, e, inputs, care }: MarketSetup,
  plan: MarketPlan,
) {
  const { sectors, cuts } = start;
  const ids = taxonomy.sectors.map(({ id }) => id);
  const own = splitHere(country, start, taxonomy);
  const publicPart = madeByState(country, taxonomy, sectors);
  if (stateStaffLacks(country).length > 0) {
    inputs.missing('state_employed_by_isic', 'only identified government services stay in a queue');
  }
  const costs = closingOf(country, start, taxonomy, {
    ...CLOSING_ASSUMED,
    buildMonths: e.capitalGapMonths,
  });
  const ready = effects.of('spending_put_off');
  const { sold } = sectors;
  const final = ids.map((_, s) => ({
    households: sold.households[s]!,
    investors: sold.investment[s]! + sold.homes[s]!,
    state: sold.state[s]!,
    abroad: sold.abroad[s]!,
  }));
  // The column for a dollar of final demand includes all its suppliers. Normalize once by
  // supplier so a dollar that passes through two firms is still just a dollar of value added.
  const columns = final.map((order, k) =>
    sectors.behind(ids.map((_, s) => (s === k ? totalOrders(order) : 0))),
  );
  const stays = (s: number) => ids[s] === 'real_estate' || ids[s] === 'public_admin' || s === care;
  const noCost: string[] = [];
  const products = ids.map((id, s): Product => {
    const row = columns.map(column => Math.max(0, column[s]!));
    const used = row.map((v, k) => (stays(k) ? 0 : v));
    const open = sumOf(used);
    const market = stays(s) || !(open > 0) ? 0 : 1 - publicPart[s]!;
    const through = used.map((one, k) => (open > 0 ? one / open : Number(k === s)));
    const priced = market > 0 && !traded(id);
    const { known, least, follows } = priceTerms(
      costs[s]?.costs,
      plan,
      ready,
      cuts[s]! > 0 ? cuts[s]! : 1,
    );
    if (priced && plan.spare && !known) {
      noCost.push(id);
    }
    return { final: final[s]!, through, market, priced, least, follows, traded: traded(id) };
  });
  const shares = own.map(({ ofSales }, s) =>
    publicPart[s]! < 1 ? clamp(ofSales / (1 - publicPart[s]!), 0, 1) : 0,
  );
  const cap =
    plan.investment === 'places' &&
    ([
      'safe_return',
      'owners_ask_for_risk',
      'lenders_ask_for_risk',
      'company_capital_borrowed',
      'profit_tax_rate',
      'new_capital_tax',
    ] as const);
  const canChoose =
    cap &&
    cap.every(id => {
      if (inputs.optionalFact(id) === undefined) {
        inputs.missing(id, 'companies keep the amount of money set aside for new capital');
        return false;
      }
      return true;
    });
  const mix =
    canChoose &&
    cheapestMix({
      payShare: clamp(start.labourIncome / start.gdp, 0, 1),
      replaces: effects.of('machines_replace_people'),
    });
  const response = {
    ready,
    exports: e.tradeInTheEnd,
    ...(mix && { investment: (price: number) => mix(1, price).capital }),
  };
  return { ids, products, noCost, response, shares };
}

/** The bank hears of last month's purchases when setting this month's rate. */
export function basketInflation(basket: ArrayLike<number>, month: number): number {
  return month > 1
    ? (12 * (basket[month - 1]! - basket[month - 2]!)) / (1 + basket[month - 2]!)
    : 0;
}

export type Markets = ReturnType<typeof beginMarkets>;
export function beginMarkets(setup: MarketSetup, plan: MarketPlan) {
  const { products, ids, noCost, response, shares } = productsOf(setup, plan);
  const line = () => new Float64Array(setup.months + 1);
  const kinds = ids.map((): MarketKind => ({
    asked: line(),
    wanted: line(),
    delivered: line(),
    capacity: line(),
    price: line().fill(1),
    finalPrice: line().fill(1),
    received: line(),
  }));
  const buyers = { households: line(), investors: line(), state: line(), abroad: line() };
  const selfEmployed = line();
  const companies = line();
  const basket = line();
  const trade = line();
  const asked = new Float64Array(ids.length);
  const supply = new Float64Array(ids.length);
  const { gdp, sectors } = setup.start;
  const dollars = sectors.valueAdded.map(v => gdp * v);
  const border =
    plan.trade && setup.isolated
      ? beginBorder(
          ids.map((id, s) => ({
            id,
            traded: traded(id),
            exportValue: sectors.byExports[s]! * dollars[s]!,
          })),
          setup.months,
          setup.kept,
          setup.e.tradeMonths,
        )
      : undefined;
  const left = new Float64Array(ids.length);

  function clear(
    month: number,
    sales: ArrayLike<number>,
    possible: ArrayLike<number>,
    budgets: Orders,
  ): LocalSale | undefined {
    kinds.forEach((kind, s) => {
      kind.asked[month] = asked[s] = Math.max(0, sales[s]!) * dollars[s]!;
      kind.capacity[month] = supply[s] = Math.max(0, possible[s]!) * dollars[s]!;
    });
    const sale = clearLocal(products, asked, supply, budgets, response, border?.price[month]);
    kinds.forEach((kind, s) => {
      kind.price[month] = sale?.price[s] ?? 1;
      kind.finalPrice[month] = sale?.finalPrice[s] ?? 1;
      kind.wanted[month] = sale?.wanted[s] ?? asked[s]!;
      kind.delivered[month] = Math.min(kind.wanted[month], supply[s]!);
      left[s] = kind.wanted[month] - kind.delivered[month];
    });
    return sale;
  }

  function replace(month: number, exports: number, sale?: LocalSale) {
    return border?.fill(month, exports, left, sale?.atHome);
  }
  function settle(month: number, sale: LocalSale, fraction: number, consumed: number): void {
    const { paid, premium } = sale;
    buyers.households[month] = paid.households * fraction;
    buyers.investors[month] = paid.investors * fraction;
    buyers.state[month] = paid.state * fraction;
    buyers.abroad[month] = paid.abroad * fraction;
    // The price of this month's purchases, a level. It does not revalue an old loan.
    basket[month] = consumed > 0 ? buyers.households[month] / consumed : 0;
    let independent = 0;
    kinds.forEach((kind, s) => {
      const imported = border?.records[s]?.imported[month] ?? 0;
      // Buyers get a refund if damage destroys the final product here. The firm still
      // owes the foreign supplier the whole invoice on the replacement input.
      kind.received[month] = premium[s]! * fraction - imported * (kind.price[month]! - 1);
      independent += kind.received[month] * shares[s]!;
    });
    selfEmployed[month] = independent;
    companies[month] = sumOf(premium) * fraction - (border?.premium[month] ?? 0) - independent;
  }

  function told(until: number): RunMarkets {
    const cut = (v: Float64Array) => v.slice(0, until + 1);
    const ofKind = (v: MarketKind): MarketKind => ({
      asked: cut(v.asked),
      capacity: cut(v.capacity),
      wanted: cut(v.wanted),
      delivered: cut(v.delivered),
      price: cut(v.price),
      finalPrice: cut(v.finalPrice),
      received: cut(v.received),
    });
    return {
      ...(plan.trade && { border: border?.told(until) ?? ('others also affected' as const) }),
      kinds: Object.fromEntries(ids.map((id, s) => [id, ofKind(kinds[s]!)])),
      households: cut(buyers.households),
      investors: cut(buyers.investors),
      state: cut(buyers.state),
      abroad: cut(buyers.abroad),
      selfEmployed: cut(selfEmployed),
      companies: cut(companies),
      basket: cut(basket),
      noCost,
    };
  }
  function prices(price: Series): Series {
    const extra = price.values.map((p, m) => p * basket[m]!);
    return {
      ...price,
      values: price.values.map((p, m) => p + extra[m]!),
      causes: [
        ...price.causes,
        {
          id: 'market',
          up: 'Buyers pay more for goods in short supply',
          down: 'Sellers discount unsold goods',
          effects: ['spending_put_off'],
          values: extra,
        },
      ],
    };
  }
  return {
    clear,
    settle,
    border,
    replace,
    buyers,
    selfEmployed,
    companies,
    told,
    prices,
    trade,
    inflation: (month: number) => basketInflation(basket, month),
  };
}
