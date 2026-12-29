/** The last curves of one's own, remembered in this browser only. */
import { create } from 'zustand';
import type { Iso3 } from '../contract';
import { curvesOf, decode, encode, storyLike, type Setup } from './code';

export interface Kept {
  readonly setup: Setup;
  readonly iso3: Iso3;
  /** The day it was watched, as 2026-12-29. */
  readonly date: string;
}

const KEY = 'yours';
const MOST = 6;

const isText = (value: unknown): value is string => typeof value === 'string';

/** Whatever is stored may be old or changed by hand, so it is read like a link. */
export function readKept(stored: string | null): readonly Kept[] {
  try {
    const rows: unknown = JSON.parse(stored ?? '[]');
    return (Array.isArray(rows) ? rows : []).flatMap((row: unknown) => {
      const [code, iso3, date] = Array.isArray(row) ? (row as unknown[]) : [];
      const setup = isText(code) ? decode(code) : undefined;
      return setup && isText(iso3) && isText(date) ? [{ setup, iso3, date }] : [];
    });
  } catch {
    return [];
  }
}

export const writeKept = (all: readonly Kept[]) =>
  JSON.stringify(all.map(({ setup, iso3, date }) => [encode(setup), iso3, date]));

/** The newest first, and the same curves only once. */
export function withKept(all: readonly Kept[], one: Kept): readonly Kept[] {
  const curves = curvesOf(one.setup.draft);
  return [one, ...all.filter(({ setup }) => curvesOf(setup.draft) !== curves)].slice(0, MOST);
}

function load(): readonly Kept[] {
  try {
    return readKept(localStorage.getItem(KEY));
  } catch {
    return [];
  }
}

function save(all: readonly Kept[]): void {
  try {
    localStorage.setItem(KEY, writeKept(all));
  } catch {
    // A browser that keeps nothing still has them until the page closes.
  }
}

interface KeptState {
  readonly all: readonly Kept[];
  /** Remembers curves that someone watches. The stories are there anyway. */
  readonly keep: (setup: Setup, iso3: Iso3) => void;
  readonly set: (all: readonly Kept[]) => void;
}

export const useKept = create<KeptState>()((set, get) => ({
  all: load(),
  keep: (setup, iso3) => {
    if (!storyLike(setup.draft)) {
      get().set(withKept(get().all, { setup, iso3, date: new Date().toLocaleDateString('sv') }));
    }
  },
  set: all => {
    save(all);
    set({ all });
  },
}));
