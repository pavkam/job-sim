interface Part {
  categories: string[];
  line: string;
  share: number;
  detail?: string;
  missing?: boolean;
  high?: number;
  floor?: number;
  reserved?: string;
}
export function readSections(
  iso: string,
  data: Record<string, { value: number; notes: string[] }>,
): { parts: Part[]; total: number; target: number; netOfFisim: boolean };
export function divideSection(
  part: Part,
  weight: (category: string) => number,
  food?: number,
): { category: string; estimated: boolean; value: number; low: number; high: number }[];
export function sum(values: number[]): number;
export const editions: Record<string, [number, number]>;
