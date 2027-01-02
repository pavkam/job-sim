export interface InvestmentRow {
  year: number;
  kind: string;
  country: string;
  value: string | number;
  industry: string;
  unit: string;
}
export interface Investment {
  kind: string;
  year: number;
  total: number;
  values: Record<string, number>;
  gap: number;
  losses: string[];
  suppressed: string[];
  reconciled: boolean;
}
export function amount(value: unknown): number | null;
export function reconcile(kind: string, year: number, rows: InvestmentRow[]): Investment;
export function compareUs(
  position: Investment,
  validation: { iso3: string; year: number; category: string; value: number }[],
): {
  totalVariation: number;
  roundTripping: number;
  unallocated: number;
  shares: Record<string, number>;
};
export function readInvestment(key: string): Investment[];
