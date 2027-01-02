/** What the housing experiments have for a country, and what a scenario still has to bring. See docs/model/home-inputs.md. */
import { factOf, type Country, type IndicatorId } from '../../contract';
import { homesOf } from './homeWorth';

/** A record by its label: published for the country, an estimate of ours or of the publisher, or none. */
export type Held = 'measured' | 'estimated' | 'missing';
export interface HousingNeeds {
  /** What a year's rent and upkeep say about the worth of homes. Only `usable` ones value homes. */
  readonly returns: 'usable' | 'upkeep missing' | 'rent missing' | 'both missing' | 'no net return';
  /** What moves the price of homes when a run is asked to go by rents: without usable returns, the share without work as ever. */
  readonly priceBy: 'rents' | 'employment';
  /** For buyers with a loan. The rate on a new home loan is in no country's facts, and isn't the rate of the central bank. */
  readonly buyer: {
    readonly cash: Held;
    readonly loanToPrice: Held;
    readonly years: Held;
    readonly mortgageRate: 'scenario';
  };
  /** For homes that banks sell. Nobody publishes the months from the first missed payment to the sale. */
  readonly sale: {
    readonly withLoan: Held;
    readonly soldAYear: Held;
    readonly monthsToSale: 'scenario';
  };
  /** What a scenario has to bring so that buyers, and then forced sales, are in the run. */
  readonly buyerNeeds: readonly string[];
  readonly saleNeeds: readonly string[];
  /** The yearly tax on homes over GDP moves receipts. Over the worth of homes it does nothing in these rules. */
  readonly tax: { readonly ofGdp: Held; readonly ofWorth: Held };
}

export function housingNeeds(country: Country): HousingNeeds {
  const held = (indicator: IndicatorId, ...category: string[]): Held => {
    const fact = factOf(country, indicator, ...category);
    return !fact ? 'missing' : fact.quality === 'measured' ? 'measured' : 'estimated';
  };
  const [rent, upkeep] = [held('home_rent_yield'), held('home_upkeep_share')];
  const usable = homesOf(country) !== undefined;
  const returns = usable
    ? 'usable'
    : rent === 'missing'
      ? upkeep === 'missing'
        ? 'both missing'
        : 'rent missing'
      : upkeep === 'missing'
        ? 'upkeep missing'
        : 'no net return';
  const buyer = {
    cash: held('home_cash_share'),
    loanToPrice: held('home_loan_to_price'),
    years: held('home_loan_years'),
    mortgageRate: 'scenario',
  } as const;
  const own = held('mortgaged_households');
  const sale = {
    withLoan: own === 'missing' ? held('home_tenure_share', 'own_mortgage') : own,
    soldAYear: held('homes_sold_share'),
    monthsToSale: 'scenario',
  } as const;
  const lacks = (words: string, one: Held): string[] => (one === 'missing' ? [words] : []);
  const buyerNeeds = [
    'rate on a new home loan',
    ...(usable ? [] : ['rent and upkeep of homes']),
    ...lacks('part bought without a loan', buyer.cash),
    ...lacks('deposit', buyer.loanToPrice),
    ...lacks('years of a loan', buyer.years),
  ];
  return {
    returns,
    priceBy: usable ? 'rents' : 'employment',
    buyer,
    sale,
    buyerNeeds,
    saleNeeds: [
      ...buyerNeeds,
      'months from the first missed payment to the sale',
      ...lacks('homes with a loan', sale.withLoan),
      ...lacks('homes sold in a year', sale.soldAYear),
    ],
    tax: { ofGdp: held('home_tax_gdp'), ofWorth: held('home_tax_share') },
  };
}
