/** How the world map looks while a world run plays. */
import { color, mapNone, mapRamp } from '../design/tokens';
import type { Inset, Look } from '../map/scene';

export const LOOK: Look = {
  ground: color.deep,
  none: mapNone,
  chosen: color.sun,
  noneLine: mapRamp[0],
  region: 'rgb(67 91 100 / 0.35)',
  hatch: 'rgb(13 59 69 / 0.38)',
};

/** Room for the date and the list at the left, and the legend at the lower right (DESIGN.md: map from x = 320). */
/** Height of the money band under the stage in Watch, measured at 1440 x 900 and 1280 x 800. The wait keeps it free. */
export const BAND_HEIGHT = 236;

// The bottom leaves room for the legend with its lines, so that New Zealand doesn't touch it (lead, task 313).
export const INSET: Inset = { left: 320, top: 16, right: 24, bottom: 190 };

/** On a phone the map has a box of its own over the full width, with the date above and the list below it. */
export const PHONE_INSET: Inset = { left: 8, top: 8, right: 8, bottom: 8 };
