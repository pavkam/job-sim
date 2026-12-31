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
