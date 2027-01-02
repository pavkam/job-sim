/** People aged 80 and over, from the United Nations' table of people by single years of age (WPP 2024, medium variant). */
export interface AgeRow {
  /** The United Nations' code of the country, or WLD for the world. */
  readonly iso3: string;
  /** 0 to 100. The last one holds everybody of 100 and over. */
  readonly age: number;
  /** As published. */
  readonly thousands: number;
}
export interface From80 {
  /** All in people. The parts are of this same table, never of a total from elsewhere. */
  readonly all: number;
  readonly from65: number;
  readonly from80: number;
  readonly ofAll: number;
  readonly of65: number;
}
const AGES = 101;

/** A place without exactly one row for each age is an error: a missing one would pass for few old people. */
export function peopleFrom80(rows: readonly AgeRow[]): ReadonlyMap<string, From80> {
  const places = new Map<string, Map<number, number>>();
  for (const { iso3, age, thousands } of rows) {
    const ages = places.get(iso3) ?? new Map<number, number>();
    if (ages.has(age) || !Number.isInteger(age) || age < 0 || age >= AGES || !(thousands >= 0)) {
      throw new Error(`${iso3}: a bad or second row for age ${age}`);
    }
    places.set(iso3, ages.set(age, thousands));
  }
  return new Map(
    [...places].map(([iso3, ages]) => {
      if (ages.size !== AGES) {
        throw new Error(`${iso3}: ${ages.size} ages in place of ${AGES}`);
      }
      const from = (least: number): number =>
        1000 * [...ages].reduce((sum, [age, n]) => (age >= least ? sum + n : sum), 0);
      const [all, from65, from80] = [from(0), from(65), from(80)];
      return [iso3, { all, from65, from80, ofAll: from80 / all, of65: from80 / from65 }];
    }),
  );
}

/** Our places that the table lacks, and those where its total is far from ours. Neither number may be lent to another place. */
export function compared(
  ours: ReadonlyMap<string, number>,
  theirs: ReadonlyMap<string, From80>,
  apart = 0.05,
) {
  return {
    missing: [...ours.keys()].filter(iso3 => !theirs.has(iso3)),
    apart: [...ours]
      .filter(([iso3, people]) => {
        const { all } = theirs.get(iso3) ?? {};
        return all !== undefined && Math.abs(people / all - 1) > apart;
      })
      .map(([iso3]) => iso3),
  };
}
