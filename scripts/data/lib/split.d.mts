export function incomeShares(): Map<string, number[]>;
export function splitFifth(
  shares: Map<string, number[]>,
  iso: string,
  k: number,
  value: number,
): { parts: [number, number]; byIncome: boolean };
