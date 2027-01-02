type Observation = { now: number; last?: number };
export function customsRows(
  page: string,
  countries: { name: string; iso3: string }[],
): Map<string, Observation>;
export function customsFact(
  category: string,
  observation: Observation,
): { value: number; note: string };
