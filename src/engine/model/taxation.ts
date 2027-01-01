/**
 * How the state takes its money, as an object that carries its own rule: what each tax brings in when pay, spending, imports,
 * profits and the prices of homes move. See docs/model/state.md.
 */
import type { TAX_IDS } from '../../contract';

type TaxId = (typeof TAX_IDS)[number];

export interface TaxSetup {
  /** What each tax brings in at the start, dollars a year. */
  readonly brings: Readonly<Record<TaxId, number>>;
  /** Income tax and contributions that people at work pay at the start, dollars a year. */
  readonly onPay: number;
}

/** Changes since the start, dollars a year. What moves is a share of the start, but where it says otherwise. */
export interface TaxesAtWork {
  /** `paid` by everyone at work now, dollars a year. Each pays by the steps of the law (payTax.ts), and nobody on informal pay. */
  onPay(paid: number): number;
  /** `change` of what households buy and what they bought at the start, dollars a year. */
  onSpending(change: number, start: number): number;
  onImports(change: number): number;
  onProfits(change: number): number;
  onHomes(change: number): number;
  /** `change` of the interest that people here get, dollars a year, and all pay at the start. */
  onInterest(change: number, pay: number): number;
}

/**
 * By which part higher the state sets a tax in a month than at the start. Below 0 it is lower, and no tax gives more back than it took.
 * What it brings is the tax by the rules of the start times this, and who pays it has as much less.
 */
export const higherBy =
  (higher: ((month: number) => number) | undefined) =>
  (month: number): number =>
    Math.max(-1, higher?.(month) ?? 0);

export type Taxation = (setup: TaxSetup) => TaxesAtWork;

/** Taxes on pay, spending, imports, profits and homes, each taken from what it is named after. */
export const normalTaxation: Taxation = ({ brings, onPay }) => ({
  onPay: paid => paid - onPay,
  onSpending: (change, start) => (brings.consumption * change) / start,
  // No more customs can be lost than there were.
  onImports: change => brings.trade * Math.max(-1, change),
  onProfits: change => Math.max(-brings.profit, brings.profit * change),
  onHomes: change => brings.property * change,
  // As pay is taxed on average, without social contributions.
  onInterest: (change, pay) => (pay > 0 ? (brings.income * change) / pay : 0),
});

export interface ShopChanges {
  /** Change in the rate as a share of the old rate. A cut passes through as fully as a rise. */
  readonly consumption?: (month: number) => number;
  readonly customs?: (month: number) => number;
}

export interface ShopTax {
  readonly sales: number;
  readonly customs: number;
  readonly perDollar: number;
  /** Extra volume that fits in today's budget (less for a tax rise). */
  volume(budget: number): number;
}

/** All rates are per dollar of the basket at the old price including its old taxes.
 * Duties apply only to the imported part of household purchases. Exporters and investors reclaim the charge.
 * The state does not tax itself. Who pays less or more still spends the same amount in money.
 */
export function shopTaxes(
  brings: TaxSetup['brings'],
  consumption: number,
  imports: number,
  imported: number,
  changes: ShopChanges,
) {
  if (!(consumption > 0 && imported >= 0 && imported <= 1)) {
    throw new Error(
      'A shopping basket needs positive spending and an import share between zero and one',
    );
  }
  const bySale = higherBy(changes.consumption);
  const byBorder = higherBy(changes.customs);
  const onBasket = brings.consumption / consumption;
  const onImports =
    imports > 0 ? (Math.min(imported, imports / consumption) * brings.trade) / imports : 0;
  let previous: { month: number; tax: ShopTax } | undefined;
  return (month: number): ShopTax => {
    if (previous?.month === month) {
      return previous.tax;
    }
    const sales = bySale(month) * onBasket,
      customs = byBorder(month) * onImports;
    const perDollar = sales + customs;
    if (!(perDollar > -1 && Number.isFinite(perDollar))) {
      throw new Error('A tax change must leave a positive, finite price');
    }
    const tax = {
      sales,
      customs,
      perDollar,
      volume: (budget: number) =>
        perDollar === 0 ? 0 : (-Math.max(0, budget) * perDollar) / (1 + perDollar),
    };
    previous = { month, tax };
    return tax;
  };
}
