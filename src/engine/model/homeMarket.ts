/** Housing by rents, the price of credit and buyers' deposits. The existing price rule remains where the rent is unknown. */
import type { Country } from '../../contract';
import type { Book } from './book';
import { buyersPay, forcedSales, priceOfHomes, type BuyerFacts, type SaleFacts } from './homeMoney';
import { expectedHome, homesOf } from './homeWorth';
import type { MoneyNow, Work } from './month';
import { learnsToStay } from './ratePath';
import type { ReadFacts } from './readFacts';
import type { NewRules } from './simulation';
import { beginHomeTax, type HomeTaxRule } from './homeTax';

export interface HousingPlan {
  readonly value?: 'rents and rates';
  /** Missing terms must be supplied for an experiment. A new mortgage's initial rate is distinct from the central bank's rate. */
  readonly credit?: Partial<BuyerFacts & SaleFacts> & { readonly rate: number };
  /** Without it, everything that property brings in follows the price of homes, and nobody spends their tax saving (homeTax.ts). */
  readonly taxes?: HomeTaxRule;
  readonly building?: 'stock and value';
}

function lendingOf(given: NonNullable<HousingPlan['credit']>, inputs: ReadFacts) {
  const cash = given.cash ?? inputs.optionalFact('home_cash_share');
  const financed = inputs.optionalFact('home_loan_to_price');
  const deposit = given.deposit ?? (financed === undefined ? undefined : 1 - financed);
  const years = given.years ?? inputs.optionalFact('home_loan_years');
  if (cash === undefined) {
    inputs.missing('home_cash_share', 'no credit ceiling');
  }
  if (deposit === undefined) {
    inputs.missing('home_loan_to_price', 'no credit ceiling');
  }
  if (years === undefined) {
    inputs.missing('home_loan_years', 'no credit ceiling');
  }
  if (cash === undefined || deposit === undefined || years === undefined) {
    return undefined;
  }
  if (![cash, deposit].every(x => x >= 0 && x <= 1) || !(years > 0) || !(given.rate >= 0)) {
    throw new Error('Invalid deposit, loan term, cash share or mortgage rate');
  }
  const withLoan =
    given.withLoan ??
    inputs.optionalFact('mortgaged_households') ??
    inputs.optionalFact('home_tenure_share', 'own_mortgage');
  // No country counts from the first missed payment. `home_sale_months` ends when a court case does, so only the experiment can say it.
  const { monthsToSale } = given;
  const soldAYear = given.soldAYear ?? inputs.optionalFact('homes_sold_share');
  if (withLoan === undefined) {
    inputs.missing('mortgaged_households', 'no forced sales');
  }
  if (monthsToSale === undefined) {
    inputs.missing('home_sale_months', 'no forced sales');
  }
  if (soldAYear === undefined) {
    inputs.missing('homes_sold_share', 'no forced sales');
  }
  const sale =
    withLoan !== undefined && monthsToSale !== undefined && soldAYear !== undefined
      ? { withLoan, monthsToSale, soldAYear }
      : undefined;
  if (
    sale &&
    (!(sale.monthsToSale > 0) || !(sale.soldAYear > 0) || sale.withLoan < 0 || sale.withLoan > 1)
  ) {
    throw new Error(
      'A forced sale needs a mortgage share, a positive time to sale and a market for homes',
    );
  }
  return { buyer: { cash, deposit, rate: given.rate, years }, sale };
}

/** Value of structures and construction orders in prices of the start. Only delivered building becomes stock. */
export function beginHomeStock(stock: number, wear: number, land: number, buildMonths: number) {
  if (
    !(stock > 0) ||
    !(wear >= 0 && wear <= 1) ||
    !(land >= 0 && land < 1) ||
    !(buildMonths >= 1)
  ) {
    throw new Error('Missing stock of homes, wear, land share or time to build');
  }
  let extra = 0;
  return {
    stock: () => stock + extra,
    deliver(change: number) {
      extra = Math.max(-stock, extra + (change - wear * extra) / 12);
    },
    order(price: number, usual: number) {
      // A dollar more per home accrues to the structure if land is unchanged. When land adjusts in step it bears its own part.
      const wanted = stock * Math.max(0, 1 + (price - 1) / (1 - land));
      return Math.max(-usual, wear * extra + ((wanted - stock - extra) * 12) / buildMonths);
    },
  };
}

/** Month 1 is January of the first year. Month 0 is the one before. */
const firstOfMonth = (from: number, month: number): string =>
  new Date(Date.UTC(from, month - 1, 1)).toISOString().slice(0, 10);

export function beginHomeMarket(
  country: Country,
  inputs: ReadFacts,
  plan: HousingPlan,
  rate: NewRules['rate'],
  months: number,
  gdp: number,
  buildMonths: number,
  follow: number,
  property: number,
  from: number,
) {
  if ((plan.value || plan.credit) && !rate) {
    throw new Error('Home buyers need the expected path of the rate');
  }
  if (plan.credit && !plan.value) {
    throw new Error('A credit ceiling needs the rental value of a home');
  }
  const rents = plan.value && homesOf(country, inputs);
  const credit = plan.credit && lendingOf(plan.credit, inputs);
  if (plan.value && !rents) {
    const why =
      inputs.optionalFact('home_rent_yield') === undefined
        ? 'home_rent_yield'
        : inputs.optionalFact('home_upkeep_share') === undefined
          ? 'home_upkeep_share'
          : 'spending_share_by_band';
    inputs.missing(why, 'house prices by employment');
  }
  const years = rents
    ? (credit?.buyer.years ??
      inputs.whenKnown('home_loan_years', 'the years left at middle age') ??
      inputs.need('years_left_at_middle_age'))
    : 0;
  const fades = rents ? inputs.need('slump_months') : 1;
  const learn = learnsToStay(fades);
  const taxOfGdp =
    plan.taxes &&
    (plan.taxes === 'fixed assessment'
      ? inputs.optionalFact('home_tax_gdp')
      : inputs.whenKnown('home_tax_gdp', 'no change in the tax on homes'));
  const tax =
    plan.taxes &&
    beginHomeTax(plan.taxes, property, taxOfGdp === undefined ? undefined : taxOfGdp * gdp, month =>
      firstOfMonth(from, month),
    );
  let now = 0;
  const building =
    plan.building &&
    beginHomeStock(
      inputs.need('dwellings_stock') * gdp,
      inputs.need('dwellings_wear'),
      inputs.or(0, 'home_land_share'),
      buildMonths,
    );
  const initial = building?.stock() ?? 0;
  const stock = new Float64Array(months + 1).fill(initial);
  const worth = new Float64Array(months + 1).fill(1);
  const ceiling = credit && new Float64Array(months + 1).fill(1);
  const newLease = new Float64Array(months + 1).fill(1);
  return {
    /** Homes move first in a month, so the month is known when the state and households ask. */
    tax: tax && ((price: number) => tax.change(price, now)),
    building,
    // At the start of the month only last month's incomes and arrears are known.
    step(
      month: number,
      work: Work,
      book: Book,
      incomes: ArrayLike<number>,
      money: MoneyNow | undefined,
    ) {
      now = month;
      if (building) {
        stock[month] = building.stock();
      }
      if (!rents) {
        return;
      }
      const sameHomes = rents.newRent(incomes, follow);
      const rent = stock[month]! > 0 ? sameHomes * (initial / stock[month]!) : sameHomes;
      newLease[month] = rent;
      const lasting =
        rate === 'stays' ? rent - 1 : rate === 'is learned' ? learn.lasting(rent - 1) : 0;
      learn.step(rent - 1);
      const value = expectedHome(rents.facts, rent, lasting, fades, years, money?.expectedReal);
      worth[month] = value.worth;
      let price = value.worth;
      if (credit && ceiling) {
        const { buyer, sale } = credit;
        const forced = sale ? forcedSales(sale, book.change('mortgageDefaults', month - 1)) : 0;
        ceiling[month] = buyersPay(buyer, {
          atWork: Math.max(0, 1 - work.without),
          pay: Math.max(0, 1 - work.payLost),
          savings: 1 / Math.max(0.01, money?.costLevel ?? 1),
          rate: Math.max(0, buyer.rate + (money?.expectedMoved(buyer.years) ?? 0)),
          forced,
        });
        price = priceOfHomes(price, ceiling[month]);
      }
      book.add('housePrices', month, {
        jobless: 0,
        rent: value.byRent - 1,
        rate: value.worth - value.byRent,
        credit: price - value.worth,
      });
    },
    byRents: !!rents,
    told: (until: number) => ({
      ...(tax && { tax: tax.told }),
      ...(rents && { worth: worth.slice(0, until + 1), newLease: newLease.slice(0, until + 1) }),
      ...(rents && ceiling && { ceiling: ceiling.slice(0, until + 1) }),
      ...(building && { stock: stock.slice(0, until + 1) }),
    }),
  };
}
export type HomeMarket = ReturnType<typeof beginHomeMarket>;
