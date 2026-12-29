import type { CurveDraft } from './shape';

const KEEP = 100;

export interface History {
  readonly draft: CurveDraft;
  readonly past: readonly CurveDraft[];
  readonly future: readonly CurveDraft[];
}

export type HistoryAction =
  /** Marks a point that undo returns to. A drag marks once, then changes many times. */
  | { readonly type: 'mark' }
  | { readonly type: 'change'; readonly change: (draft: CurveDraft) => CurveDraft }
  | { readonly type: 'undo' }
  | { readonly type: 'redo' };

export const startHistory = (draft: CurveDraft): History => ({ draft, past: [], future: [] });

export function historyReducer(state: History, action: HistoryAction): History {
  switch (action.type) {
    case 'mark':
      // A click without a change leaves no empty step behind.
      return state.past.at(-1) === state.draft
        ? state
        : { ...state, past: [...state.past, state.draft].slice(-KEEP) };
    case 'change': {
      const draft = action.change(state.draft);
      return draft === state.draft ? state : { ...state, draft, future: [] };
    }
    case 'undo': {
      const past = state.past.at(-1) === state.draft ? state.past.slice(0, -1) : state.past;
      const draft = past.at(-1);
      return draft
        ? { draft, past: past.slice(0, -1), future: [state.draft, ...state.future] }
        : state;
    }
    case 'redo': {
      const [draft, ...future] = state.future;
      return draft ? { draft, past: [...state.past, state.draft], future } : state;
    }
  }
}
