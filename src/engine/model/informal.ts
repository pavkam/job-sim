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

/** `left`: what crowding leaves of informal pay, 1 at the start. `others`: what those who were there before earned at the start. */
export function informalBooks(earned: number, others: number, left: number): InformalBooks {
  const fromOthers = others * (1 - left);
  return { earned, fromOthers, fromCompanies: earned - fromOthers };
}
