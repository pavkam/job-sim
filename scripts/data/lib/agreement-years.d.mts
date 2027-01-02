export function accessions(
  history: string,
  codes: ReadonlyMap<string, string>,
): Map<string, number>;
export function pairYear(member: number, partner: number): number;
export const andean: Readonly<Record<'PER' | 'COL' | 'ECU', string>>;
export function memberDate(
  iso3: string,
  category: string,
  accession: number,
  agreement: number,
): { year: number; evidence?: string };
