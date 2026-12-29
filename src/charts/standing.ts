/** Where the hundred people stand on the page, for the change to a screen where each of them has another place. */
import type { GroupId } from '../contract';

export interface Standing {
  readonly group: GroupId;
  /** Middle of the feet, in pixels of the page from the corner of the window. */
  readonly x: number;
  readonly y: number;
  readonly height: number;
  /** 1 when they show their trade, 0 when they are plain. */
  readonly trade: number;
}

let read: (() => readonly Standing[]) | null = null;

/** The hundred, ordered by group. None while no country is on the screen. */
export const hundredNow = (): readonly Standing[] => read?.() ?? [];

/** Called by whoever draws the hundred. Returns how to end it. */
export function tellHundred(where: () => readonly Standing[]): () => void {
  read = where;
  return () => {
    if (read === where) {
      read = null;
    }
  };
}
