/** Which part of "What could be done?" is open on Watch. The chosen answer itself lives in useScenario, so links hold it. */
import { create } from 'zustand';
import type { GroupId } from '../contract';

interface PanelState {
  /** The list in the place of the map. */
  readonly list: boolean;
  /** "All side by side", in the panel of Look closer. */
  readonly table: boolean;
  /** On a phone: the group whose occupations stand in a sheet from below. Only one sheet is open at a time. */
  readonly group: GroupId | null;
  readonly openList: () => void;
  readonly closeList: () => void;
  readonly openTable: () => void;
  readonly closeTable: () => void;
  readonly openGroup: (group: GroupId) => void;
  readonly closeGroup: () => void;
}

export const usePanel = create<PanelState>()(set => ({
  list: false,
  table: false,
  group: null,
  openList: () => set({ list: true, group: null }),
  closeList: () => set({ list: false }),
  openTable: () => set({ table: true, list: false, group: null }),
  closeTable: () => set({ table: false }),
  openGroup: group => set({ group, list: false }),
  closeGroup: () => set({ group: null }),
}));
