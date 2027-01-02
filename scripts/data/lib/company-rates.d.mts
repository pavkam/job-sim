type Observation = { iso3: string; quality: string; year: string; value: number };
export function comparison(
  loans: ReadonlyMap<string, Observation>,
  policy: ReadonlyMap<string, Observation>,
  levels: ReadonlyMap<string, string>,
): {
  usual: (iso: string) => { count: number; gap: number };
  usualScore: { count: number; within: number };
};
