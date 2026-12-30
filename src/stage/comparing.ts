/** The list of what a run can stand beside. In the top bar a chip opens it, on a phone an entry of the menu. */
import { create } from 'zustand';

interface ComparingState {
  readonly open: boolean;
  /** What gets the focus back when the list closes. */
  readonly opener: HTMLElement | null;
  readonly openFrom: (opener: HTMLElement | null) => void;
  readonly close: () => void;
}

export const useComparing = create<ComparingState>()(set => ({
  open: false,
  opener: null,
  openFrom: opener => set({ open: true, opener }),
  close: () => set({ open: false }),
}));
