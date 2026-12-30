import { useMemo } from 'react';
import type { ReactNode } from 'react';
import type { Run } from '../contract';
import { useSheetState } from '../provenance/openSheet';
import { findMoments, momentAt, pickMoments } from './captions';
import type { StageClock } from './clock';
import { endingOf, withoutTheAnswer } from './ending';
import { useOther } from './other';
import { useShockFrom } from '../world/context';
import { MomentContext, SpokenContext } from './spoken';
import { useEntry, usePlaying } from './useClock';
import { isWhole } from './whole';

interface Props {
  readonly run: Run;
  readonly clock: StageClock;
  /** Everything while something else speaks, such as the first visit. The map of the world only has the last word. */
  readonly silent: 'all' | 'untilTheEnd' | false;
  readonly children: ReactNode;
}

/** Tells everything on the stage which sentence stands under the date and what it speaks of. A step pointed at in the sheet goes first. */
export function Speaking({ run, clock, silent: wanted, children }: Props) {
  // The sentences are chosen from the whole run: the worst month isn't known before the last one.
  const silent = isWhole(run) ? wanted : 'all';
  const entry = useEntry(clock);
  const { speed } = usePlaying(clock);
  const { pointed } = useSheetState();
  const found = useMemo(() => (silent ? [] : findMoments(run)), [run, silent]);
  const pace = clock.paceAt(speed);
  const moments = useMemo(() => pickMoments(found, pace), [found, pace]);
  const other = useOther();
  const shock = useShockFrom();
  const ending = useMemo(() => {
    // With a shock in one country the sum over the whole world would say that hardly anything happened.
    if (silent === 'all' || shock !== null) {
      return null;
    }
    const last = endingOf(run, withoutTheAnswer(run, other));
    return last && found.some(({ wantsJobs }) => wantsJobs)
      ? { ...last, wantsJobs: true as const }
      : last;
  }, [silent, shock, run, other, found]);
  // In the last month nothing else is said: what the whole run came to.
  const moment = (entry >= run.months ? ending : null) ?? momentAt(moments, entry, pace);
  return (
    <MomentContext value={moment}>
      <SpokenContext value={pointed ?? moment?.mark ?? null}>{children}</SpokenContext>
    </MomentContext>
  );
}
