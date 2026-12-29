import { useSyncExternalStore } from 'react';
import type { StageClock } from './clock';

/** Whole months that have passed. Renders again once a month, not once a frame. */
export const useEntry = (clock: StageClock) => useSyncExternalStore(clock.subscribe, clock.entry);
export const usePlaying = (clock: StageClock) => useSyncExternalStore(clock.subscribe, clock.state);
