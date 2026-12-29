import type { Country } from '../contract';

/** Whether the shares of high and low incomes here are shares of what people spend. The list of countries has only the Gini. */
export const countsSpending = (country: Country | undefined): boolean =>
  ['gini', 'income_share_by_band:d1'].some(key => country?.facts[key]?.counts === 'spending');
