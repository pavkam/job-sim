/**
 * How the state takes its money, as an object that carries its own rule: what each tax brings in when pay, spending, imports,
 * profits and the prices of homes move. See docs/model/state.md.
 */
import type { TAX_IDS } from '../../contract';

type TaxId = (typeof TAX_IDS)[number];

export interface TaxSetup {
  /** What each tax brings in at the start, dollars a year. */
  readonly brings: Readonly<Record<TaxId, number>>;
  /** How far the tax on income moves with pay: above 1 where higher pay is taxed at a higher rate. */
  readonly onIncome: number;
}

/** Changes since the start, dollars a year. What moves is a share of the start, but where it says otherwise. */
export interface TaxesAtWork {
  /** `jobs` and `pay` against the start, and `income`, which is both together. */
  onPay(moved: { readonly jobs: number; readonly pay: number; readonly income: number }): number;
  /** `change` of what households buy and what they bought at the start, dollars a year. */
  onSpending(change: number, start: number): number;
  onImports(change: number): number;
  onProfits(change: number): number;
  onHomes(change: number): number;
  /** `change` of the interest that people here get, dollars a year, and all pay at the start. */
  onInterest(change: number, pay: number): number;
}

export type Taxation = (setup: TaxSetup) => TaxesAtWork;

/** Taxes on pay, spending, imports, profits and homes, each taken from what it is named after. */
export const normalTaxation: Taxation = ({ brings, onIncome }) => ({
  // Fewer people at work pay less in proportion. Only lower pay also means a lower tax rate.
  onPay: ({ jobs, pay, income }) =>
    brings.income * (jobs * pay ** onIncome - 1) + brings.social * (income - 1),
  onSpending: (change, start) => (brings.consumption * change) / start,
  // No more customs can be lost than there were.
  onImports: change => brings.trade * Math.max(-1, change),
  onProfits: change => Math.max(-brings.profit, brings.profit * change),
  onHomes: change => brings.property * change,
  // As pay is taxed on average, without social contributions.
  onInterest: (change, pay) => (pay > 0 ? (brings.income * change) / pay : 0),
});
