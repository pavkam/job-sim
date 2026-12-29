import { useMemo } from 'react';
import type { ReactNode } from 'react';
import type { Run } from '../contract';
import { useSheetState } from '../provenance/openSheet';
import { findMoments, momentAt, pickMoments } from './captions';
import type { StageClock } from './clock';
import { MomentContext, SpokenContext } from './spoken';
import { useEntry, usePlaying } from './useClock';

interface Props {
  readonly run: Run;
  readonly clock: StageClock;
  /** When something else speaks: the first visit, or the map of the world. */
  readonly silent: boolean;
  readonly children: ReactNode;
}

/** Tells everything on the stage which sentence stands under the date and what it speaks of. A step pointed at in the sheet goes first. */
export function Speaking({ run, clock, silent, children }: Props) {
  const entry = useEntry(clock);
  const { speed } = usePlaying(clock);
  const { pointed } = useSheetState();
  const found = useMemo(() => (silent ? [] : findMoments(run)), [run, silent]);
  const pace = clock.paceAt(speed);
  const moments = useMemo(() => pickMoments(found, pace), [found, pace]);
  const moment = momentAt(moments, entry, pace);
  return (
    <MomentContext value={moment}>
      <SpokenContext value={pointed ?? moment?.mark ?? null}>{children}</SpokenContext>
    </MomentContext>
  );
}
