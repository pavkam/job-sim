/** The run of every country at once, while the world is watched. Null for one country. */
import { createContext, use } from 'react';
import type { WorldRun } from '../contract';

export const WorldRunContext = createContext<WorldRun | null>(null);

export function useWorldRun(): WorldRun | null {
  return use(WorldRunContext);
}

/** The one country where the jobs disappear, when the world shows what it does to the others. Null for the whole world. */
export const ShockFromContext = createContext<string | null>(null);

export function useShockFrom(): string | null {
  return use(ShockFromContext);
}
