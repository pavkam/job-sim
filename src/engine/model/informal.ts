/**
 * Who pays people in informal work: their customers. What a newcomer earns, buyers no longer spend elsewhere. A part of it they
 * took from those who were in informal work before, whose pay falls as more people sell to the same customers. The rest companies
 * no longer sell. So on impact informal work moves money and makes none: what follows depends on who spends it, and on how many
 * people companies need for what they still sell. Informal pay is paid in the hand, without income tax or social contributions.
 */
export interface InformalBooks {
  /** What people who fell back on informal work earn, dollars a year. */
  readonly earned: number;
  /** What those who were there before earn less because of them. */
  readonly fromOthers: number;
  /** What companies sell less because of them, below 0 where cheaper informal work leaves buyers more for companies. */
  readonly fromCompanies: number;
}

/**
 * What newcomers earn in a kind of business instead of its companies, as a part of what the kind sold at the start: of each dollar that it adds.
 * The kind sells that much less without them (output.ts), and as much as before with them (run.ts).
 */
export const takenOfSales = (earned: number, added: number): number =>
  added > 0 ? earned / added : 0;

/** The same for every kind. Undefined where nobody can start. */
export const soldByNewcomers = (
  earned: ArrayLike<number> | undefined,
  {
    gdp,
    sectors,
  }: { readonly gdp: number; readonly sectors: { readonly valueAdded: Float64Array } },
): Float64Array | undefined =>
  earned && sectors.valueAdded.map((part, s) => takenOfSales(earned[s]!, gdp * part));

/** What each kind sells with its newcomers in it. By what the places alone sell, the others who work alone would lose the same customers twice. */
export const withNewcomers = (
  sales: Float64Array,
  started: ArrayLike<number> | undefined,
): Float64Array => (started ? sales.map((sold, s) => sold + started[s]!) : sales);

/** `left`: what crowding leaves of informal pay, 1 at the start. `others`: what those who were there before earned at the start. */
export function informalBooks(earned: number, others: number, left: number): InformalBooks {
  const fromOthers = others * (1 - left);
  return { earned, fromOthers, fromCompanies: earned - fromOthers };
}

/** How much a job improves on working informally, against the gain from being out of work.
 * Everyone can still apply. An alternative as good as the job gives no reason to underbid an employee.
 */
export function informalPressure(pay: number, earns: number, benefits: number): number {
  if (pay <= earns) {
    return 0;
  }
  if (benefits >= earns) {
    return 1;
  }
  return (pay - earns) / (pay - benefits);
}
