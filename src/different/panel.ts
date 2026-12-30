/** Whether the sheet with what makes the country different is open on Watch. On a phone the menu above opens it. */
import { create } from 'zustand';

interface DifferentState {
  readonly isOpen: boolean;
  readonly open: () => void;
  readonly close: () => void;
}

export const useDifferent = create<DifferentState>()(set => ({
  isOpen: false,
  open: () => set({ isOpen: true }),
  close: () => set({ isOpen: false }),
}));
