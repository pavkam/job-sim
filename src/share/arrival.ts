/** How someone came to the present screen, and the month they look at. */
import { create } from 'zustand';

/** Goes along with the way to another country in Watch: it opens at the month and in the pause of the one before. */
export const SAME_MONTH = { sameMonth: true };
export const isSameMonth = (state: unknown): boolean =>
  typeof state === 'object' && state !== null && 'sameMonth' in state;

export interface Kept {
  /** The years of the run. In other years the same month is another date. */
  readonly years: string;
  readonly month: number;
  readonly playing: boolean;
}

interface Arrival {
  /** The place in the router whose link has been opened. */
  readonly opened: object | null;
  /** The opened link is from before the present data or model. */
  readonly older: boolean;
  /** Whole months since the start, on Watch. */
  readonly month: number;
  /** Where Watch was in its run at last, for another country that opens from there. */
  readonly kept: Kept | null;
  readonly arrive: (opened: object | null, older: boolean) => void;
  readonly closeOlder: () => void;
  readonly setMonth: (month: number) => void;
  readonly keep: (kept: Kept) => void;
  /** Countries that were watched in this visit, the last one first. */
  readonly seen: readonly string[];
  readonly see: (iso3: string) => void;
}

export const useArrival = create<Arrival>()(set => ({
  opened: null,
  older: false,
  month: 0,
  kept: null,
  arrive: (opened, older) => set({ opened, older }),
  closeOlder: () => set({ older: false }),
  setMonth: month => set({ month }),
  keep: kept => set({ kept }),
  seen: [],
  see: iso3 => set(({ seen }) => ({ seen: [iso3, ...seen.filter(one => one !== iso3)] })),
}));
