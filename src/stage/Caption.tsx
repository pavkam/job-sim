import { use } from 'react';
import { useNavigate } from 'react-router';
import type { Run } from '../contract';
import { useSheet } from '../provenance/openSheet';
import type { StageClock } from './clock';
import { useAsked } from './asked';
import { usePlaceIn } from './place';
import { MomentContext } from './spoken';
import styles from './stage.module.css';
import { useEntry } from './useClock';

interface Props {
  readonly run: Run;
  readonly clock: StageClock;
}

/** One sentence under the date on what happens now. Its room is always kept. A click tells why. */
export function Caption({ run, clock }: Props) {
  const moment = use(MomentContext);
  const open = useSheet();
  const inPlace = usePlaceIn();
  const navigate = useNavigate();
  const asked = useAsked(run);
  const atEnd = useEntry(clock) >= clock.months;
  return (
    <div className={styles.caption}>
      <div aria-live="polite">
        {moment && (
          <button
            key={moment.text}
            type="button"
            aria-haspopup="dialog"
            title="Why it moved"
            onClick={() =>
              open({
                question: {
                  kind: 'simulated',
                  ...asked,
                  month: clock.entry(),
                  figure: moment.figure,
                },
                name: inPlace(moment.name),
                tab: 'why',
                beside: true,
              })
            }
          >
            {moment.text}
          </button>
        )}
      </div>
      {atEnd && moment?.wantsJobs && (
        <button
          type="button"
          className={styles.drawJobs}
          onClick={() =>
            void navigate(`/country/${asked.scenario.where}/shape`, { state: { line: 'created' } })
          }
        >
          Draw new jobs
        </button>
      )}
    </div>
  );
}
