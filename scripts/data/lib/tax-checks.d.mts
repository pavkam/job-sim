type Observation = {
  COUNTRY: string;
  SECTOR: string;
  TIME_PERIOD: string;
  INDICATOR: string;
  OBS_VALUE: string;
};
type Account = { sector: string } & Partial<
  Record<
    'G1' | 'G11' | 'G121' | 'G13' | 'G14' | 'G1111' | 'G1112' | 'G114' | 'G113' | 'G115',
    number
  >
>;
export function interval(percent: string): [number, number];
export function revenueBounds(
  taxText: string,
  receiptsText: string,
  income: number,
): [number, number];
export function revenueRows(rows: readonly Observation[]): Map<string, Account>;
export function amountsFromRows(
  archive: ReadonlyMap<string, Account>,
  id: string,
  income: number,
  reportedTax?: number,
): { gross: number; receipts: number; all: number; composition?: Record<string, number> };
