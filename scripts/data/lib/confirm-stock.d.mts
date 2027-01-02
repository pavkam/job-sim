export function dataPath(workbook: string, relations: string): string;
export function nationalPrices(
  table: readonly (readonly string[])[],
): Map<string, { year: string; capital_output_ratio: number; depreciation_rate: number }>;
