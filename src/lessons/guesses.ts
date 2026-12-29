/** One's own guesses, with what the model said to each. They stay in this browser. */
import { create } from 'zustand';
import { STAMP } from '../share/stamp';
import { MONTHS, QUESTIONS, type QuestionId } from './questions';

export interface Guessed {
  readonly guess: readonly number[];
  readonly model: readonly number[];
  /** The data and engine that the model's line came from. */
  readonly stamp: string;
}

export type Guesses = Readonly<Partial<Record<QuestionId, Guessed>>>;

const KEY = 'guesses';

const isLine = (value: unknown): value is number[] =>
  Array.isArray(value) && value.length === MONTHS + 1 && value.every(Number.isFinite);

/** Whatever is stored may be old or changed by hand. */
export function readGuesses(stored: string | null): Guesses {
  try {
    const all = JSON.parse(stored ?? '{}') as Record<string, Partial<Guessed> | undefined> | null;
    return Object.fromEntries(
      QUESTIONS.flatMap(({ id }) => {
        const { guess, model, stamp } = all?.[id] ?? {};
        return isLine(guess) && isLine(model) && typeof stamp === 'string'
          ? [[id, { guess, model, stamp }]]
          : [];
      }),
    );
  } catch {
    return {};
  }
}

const short = (line: readonly number[]) => line.map(value => Math.round(value * 1e5) / 1e5);

function load(): Guesses {
  try {
    return readGuesses(localStorage.getItem(KEY));
  } catch {
    return {};
  }
}

interface GuessState {
  readonly all: Guesses;
  readonly keep: (id: QuestionId, guess: readonly number[], model: readonly number[]) => void;
}

export const useGuesses = create<GuessState>()((set, get) => ({
  all: load(),
  keep: (id, guess, model) => {
    const all = { ...get().all, [id]: { guess: short(guess), model: short(model), stamp: STAMP } };
    try {
      localStorage.setItem(KEY, JSON.stringify(all));
    } catch {
      // A browser that keeps nothing still has them until the page closes.
    }
    set({ all });
  },
}));
