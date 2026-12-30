import { create } from 'zustand';
import { emptyScenario } from '../contract';
import type { Iso3, PolicyId, Scenario } from '../contract';
import { sameSetup, type Setup } from '../share/code';
import { linkedFuture, NOTHING_WATCHED, unwatch, watch } from './futures';
import type { Compared, Future } from './futures';
import { historyReducer, startHistory } from './history';
import type { History, HistoryAction } from './history';
import { DIAL_STEPS, respanDraft, rounded, toShocks } from './shape';
import type { CurveDraft, Span } from './shape';
import { FIRST_STORY } from './stories';

/** What someone has set, shared by Shape and Watch. It stays when they change the country, to compare. */
interface ScenarioState {
  /** Nobody has set anything yet, and no link has. */
  readonly fresh: boolean;
  readonly curves: History;
  readonly outputKept: number;
  readonly benefits: number;
  readonly compared: Compared;
  /** The answer from "What could be done?" that the run on Watch has. It is compared with the same without it. */
  readonly policy: PolicyId | null;
  /** Another country with the same curves, beside the one on Watch. One comparison at a time. */
  readonly beside: Iso3 | null;
  readonly dispatch: (action: HistoryAction) => void;
  readonly setOutputKept: (value: number) => void;
  readonly setBenefits: (value: number) => void;
  /** Remembers the present settings as watched. */
  readonly watch: () => void;
  /** Someone went back before they saw the present settings. */
  readonly unwatch: () => void;
  /** Settings from a link take the place of the present ones, unless they are the same. The other future comes along. */
  readonly open: (setup: Setup, other?: Setup, policy?: PolicyId) => void;
  /** Curves and dials that were kept. Undo brings back the curves before. */
  readonly take: (setup: Setup) => void;
  /** Curves that the answers about AI drew. Undo brings back only curves that a hand has drawn, not every turn of a dial. */
  readonly build: (draft: CurveDraft, byHand: boolean) => void;
  readonly compareWith: (other: Future | null) => void;
  /** Null takes the answer back, and a comparison chosen before returns. */
  readonly choosePolicy: (policy: PolicyId | null) => void;
  /** Null stops comparing. */
  readonly standBeside: (iso3: Iso3 | null) => void;
}

/** What a run depends on. */
export type Settings = Pick<
  ScenarioState,
  'curves' | 'outputKept' | 'benefits' | 'compared' | 'policy'
>;

/** The settings after someone has watched them. */
export const watched = (state: Settings): Settings => ({
  ...state,
  compared: watch(state.compared, state.curves, state),
});

/** The settings after a link has been opened. */
export function opened(
  state: Settings,
  setup: Setup,
  other?: Setup,
  policy: PolicyId | null = null,
): Settings {
  const { curves, outputKept, benefits, compared } = state;
  const same = sameSetup(setup, { draft: curves.draft, outputKept, benefits });
  const known = compared.other !== null && other && sameSetup(compared.other, other);
  if (same && (!other || known)) {
    return { ...state, policy };
  }
  const beside = other && { other: linkedFuture(other, setup), picked: true };
  return same
    ? { ...state, policy, compared: { ...compared, ...beside } }
    : {
        policy,
        curves: startHistory(setup.draft),
        outputKept: setup.outputKept,
        benefits: setup.benefits,
        compared: { ...NOTHING_WATCHED, ...beside },
      };
}

export const useScenario = create<ScenarioState>()(set => ({
  fresh: true,
  curves: startHistory(FIRST_STORY.draft),
  outputKept: 0.8,
  benefits: 1,
  compared: NOTHING_WATCHED,
  policy: null,
  beside: null,
  dispatch: action =>
    set(({ curves }) => ({ fresh: false, curves: historyReducer(curves, action) })),
  setOutputKept: outputKept => set({ outputKept }),
  setBenefits: benefits => set({ benefits }),
  watch: () => set(watched),
  unwatch: () =>
    set(({ compared, curves, outputKept, benefits }) => ({
      compared: unwatch(compared, { draft: curves.draft, outputKept, benefits }),
    })),
  open: (setup, other, policy) =>
    set(state => ({ ...opened(state, setup, other, policy), fresh: false })),
  take: ({ draft, outputKept, benefits }) =>
    set(({ curves }) => ({
      fresh: false,
      curves: historyReducer(historyReducer(curves, { type: 'mark' }), {
        type: 'change',
        change: () => draft,
      }),
      outputKept,
      benefits,
    })),
  build: (draft, byHand) =>
    set(({ curves }) => {
      const kept = byHand ? historyReducer(curves, { type: 'mark' }) : curves;
      return {
        fresh: false,
        curves: historyReducer(kept, { type: 'change', change: () => draft }),
        // The machines do the work of those who went, so nothing less is made.
        outputKept: 1,
      };
    }),
  compareWith: other =>
    set(({ compared }) => ({
      compared: { ...compared, other, picked: other !== null },
      // Another future beside it replaces "the same without it".
      policy: null,
      beside: null,
    })),
  choosePolicy: policy => set(policy ? { policy, beside: null } : { policy }),
  standBeside: beside =>
    set(({ compared }) => ({
      beside,
      policy: null,
      compared: { ...compared, other: null, picked: false },
    })),
}));

/** A scenario for one country. The other of two futures gets the years of the first. */
export function scenarioFor(
  where: Iso3,
  { draft, outputKept, benefits }: Omit<Future, 'name'>,
  years: Span = draft,
  policy: PolicyId | null = null,
): Scenario {
  const same = years.from === draft.from && years.to === draft.to;
  const drawn = same ? draft : respanDraft(draft, { from: years.from, to: years.to });
  return {
    ...emptyScenario(where, years.from, years.to),
    groups: toShocks(drawn),
    outputKept: rounded(outputKept, DIAL_STEPS),
    benefits: rounded(benefits, DIAL_STEPS),
    ...(draft.lossesWithin && { lossesWithin: draft.lossesWithin }),
    ...(draft.lossesByOccupation && { lossesByOccupation: draft.lossesByOccupation }),
    ...(drawn.robotShare && { robotShare: drawn.robotShare }),
    ...(policy && { policy }),
  };
}
