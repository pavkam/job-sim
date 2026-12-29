/** The one thing on the stage that is spoken of right now: by the caption, or by the step under the pointer in "Why it moved". */
import { createContext, use } from 'react';
import type { SimulatedFigure } from '../contract';
import type { Moment } from './captions';

/** The sentence under the date, or null when there is none. */
export const MomentContext = createContext<Moment | null>(null);

export const SpokenContext = createContext<SimulatedFigure | null>(null);

/** Whether the outline belongs around this number, row or chart. Pay stands in the row of its group. */
export function useSpoken({ of, id }: SimulatedFigure): boolean {
  const spoken = use(SpokenContext);
  return spoken?.id === id && home(spoken.of) === home(of);
}

const home = (of: SimulatedFigure['of']) => (of === 'pay' ? 'people' : of);
