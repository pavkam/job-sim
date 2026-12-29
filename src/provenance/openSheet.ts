/** Opens the one sheet that explains any number, chart or table. */
import { createContext, use } from 'react';
import type { ReactNode } from 'react';
import type { Explanation, Question, SimulatedFigure } from '../contract';

export interface SheetRequest {
  readonly question: Question;
  /** Title of the sheet, which names the thing and its place: "Out of work, Portugal". */
  readonly name: string;
  /** What a chart or a table shows, in one or two plain sentences. Numbers bring their own. */
  readonly what?: string | undefined;
  /** "Why it moved" exists for simulated numbers only. */
  readonly tab: 'why' | 'origin';
  /** Goes straight to "How sure is this?" in "Why it moved". */
  readonly section?: 'sure' | undefined;
  /** Leaves the screen beside it in sight and in use, without a veil. */
  readonly beside?: boolean | undefined;
  /** The answer, when the screen already has it. Then the simulator isn't asked. */
  readonly known?: Explanation | undefined;
  /** Adds what the screen worked out from the records, such as one number divided by another. */
  readonly derive?: ((explanation: Explanation) => Explanation | Promise<Explanation>) | undefined;
  /** Shown first, before the tabs, with its props bound: the bill of an answer in "What could be done?". */
  readonly lead?: ReactNode;
}

export type OpenSheet = (request: SheetRequest) => void;

export interface SheetState {
  readonly open: boolean;
  /** The step of a chain that the person points at, for the screen beside it to outline. */
  readonly pointed: SimulatedFigure | null;
}

export const SheetContext = createContext<OpenSheet | null>(null);
export const SheetStateContext = createContext<SheetState>({ open: false, pointed: null });

export function useSheet(): OpenSheet {
  const open = use(SheetContext);
  if (!open) {
    throw new Error('SheetHost is missing around this part of the app');
  }
  return open;
}

/** Whether the sheet is open and what it points at. */
export function useSheetState(): SheetState {
  return use(SheetStateContext);
}
