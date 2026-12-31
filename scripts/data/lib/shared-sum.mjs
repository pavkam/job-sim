// Some accounts publish one sum for several divisions of the international list that belong to different kinds of business here.
// Such a sum is shared out by a number that is known for each of its divisions, and by nothing from outside of it.

/**
 * How the kinds of business share a sum: kind -> part, together 1.
 * @param divisions the divisions that the sum covers, such as M69 and M70
 * @param kindOf division -> kind of business
 * @param size division -> what the sum is shared by, such as value added or people
 */
export function shareOf(divisions, kindOf, size) {
  const parts = {};
  let all = 0;
  for (const division of divisions) {
    const [kind, some] = [kindOf(division), size(division)];
    if (!kind || !Number.isFinite(some) || some < 0) {
      throw new Error(`${division}: no kind of business or no size to share by`);
    }
    parts[kind] = (parts[kind] ?? 0) + some;
    all += some;
  }
  if (!(all > 0)) {
    throw new Error(`nothing to share ${divisions.join(' and ')} by`);
  }
  return Object.fromEntries(Object.entries(parts).map(([kind, some]) => [kind, some / all]));
}
