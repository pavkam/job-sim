/** Marks for crime and early deaths: small beside employment, so each stands for fewer people. */
import { FINE_FACTOR } from '../contract';
import type { Box } from './layout';

export interface MarkGrid {
  /** People for one mark, the same for the whole run. */
  readonly each: number;
  readonly x: number;
  readonly y: number;
  readonly width: number;
  readonly height: number;
  readonly perRow: number;
}

/** Whole marks are never cut off: if the highest month doesn't fit, one mark stands for more people. */
export function markGrid(
  plate: Box,
  { pad, head }: { readonly pad: number; readonly head: number },
  size: { readonly width: number; readonly height: number },
  most: number,
  peoplePerFigure: number,
): MarkGrid {
  const perRow = Math.max(1, Math.floor((plate.width - 2 * pad) / size.width));
  const rows = Math.max(1, Math.floor((plate.height - head - 8) / size.height));
  let each = Math.max(1, peoplePerFigure / FINE_FACTOR);
  for (const factor of [2, 2.5, 2, 2, 2.5, 2, 2, 2.5]) {
    if (most / each <= perRow * rows) {
      break;
    }
    each *= factor;
  }
  return { each, x: plate.x + pad, y: plate.y + head, ...size, perRow };
}
