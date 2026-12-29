/** Moving over the map with the arrow keys. */
import type { Outline } from './outlines';
import { equalEarth } from './projection';

export type Direction = 'left' | 'right' | 'up' | 'down';

const STEP: Readonly<Record<Direction, readonly [number, number]>> = {
  left: [-1, 0],
  right: [1, 0],
  up: [0, -1],
  down: [0, 1],
};

/** The nearest country in a direction. Without a start it begins in the middle of the map. */
export function nextCountry(
  outlines: readonly Outline[],
  from: string | null,
  direction: Direction,
): string | null {
  const places = outlines.flatMap(({ iso3, label }) =>
    iso3 ? [{ iso3, at: equalEarth.project(...label) }] : [],
  );
  const start = places.find(place => place.iso3 === from);
  const [x, y] = start?.at ?? [0, 0];
  const [dx, dy] = STEP[direction];
  let best: string | null = null;
  let least = Infinity;
  for (const { iso3, at } of places) {
    if (iso3 === from) {
      continue;
    }
    const along = (at[0] - x) * dx + (at[1] - y) * dy;
    const aside = Math.abs((at[0] - x) * dy) + Math.abs((at[1] - y) * dx);
    // Sideways steps count double, and nothing further aside than ahead is "in that direction".
    const cost = start ? along + 2 * aside : Math.hypot(at[0], at[1]);
    if ((!start || (along > 0 && aside <= along * 1.2)) && cost < least) {
      least = cost;
      best = iso3;
    }
  }
  return best ?? from;
}
