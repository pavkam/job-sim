import { useEffect, useId, useRef, useState } from 'react';
import type { Dispatch } from 'react';
import { GROUP_IDS } from '../contract';
import type { GroupId } from '../contract';
import { groupShortName } from '../design/tokens';
import { FigureIcon } from '../stage/FigureIcon';
import { CountryCurve } from './CountryCurve';
import type { History, HistoryAction } from './history';
import { nameOf } from './names';
import { STORIES, storyOf } from './stories';
import type { Story } from './stories';
import styles from './stories.module.css';
import { Yours } from './Yours';
import { totalOf } from './shape';
import { sayWhole } from '../design/values';

interface Props {
  readonly curves: History;
  readonly dispatch: Dispatch<HistoryAction>;
  /** People working in each group today, to weigh the groups. */
  readonly workers: Readonly<Record<GroupId, number>> | undefined;
}

/** The title of Shape: the name of the story on the screen. A click offers the others. */
export function StoryMenu({ curves, dispatch, workers }: Props) {
  const [open, setOpen] = useState(false);
  const rootRef = useRef<HTMLDivElement>(null);
  const buttonRef = useRef<HTMLButtonElement>(null);
  const panelId = useId();
  const story = storyOf(curves.draft);

  useEffect(() => {
    if (!open) {
      return;
    }
    rootRef.current?.querySelector<HTMLElement>('[aria-pressed="true"], [data-story]')?.focus();
    const closeOutside = (event: PointerEvent) => {
      if (event.target instanceof Node && !rootRef.current?.contains(event.target)) {
        setOpen(false);
      }
    };
    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setOpen(false);
        buttonRef.current?.focus();
      }
    };
    document.addEventListener('pointerdown', closeOutside);
    document.addEventListener('keydown', closeOnEscape);
    return () => {
      document.removeEventListener('pointerdown', closeOutside);
      document.removeEventListener('keydown', closeOnEscape);
    };
  }, [open]);

  const close = () => {
    setOpen(false);
    buttonRef.current?.focus();
  };
  const choose = ({ draft }: Story) => {
    dispatch({ type: 'mark' });
    dispatch({ type: 'change', change: () => draft });
    close();
  };

  return (
    <div ref={rootRef} className={styles.root}>
      <h1>
        <button
          ref={buttonRef}
          type="button"
          className={styles.title}
          aria-expanded={open}
          aria-controls={panelId}
          onClick={() => setOpen(!open)}
        >
          {nameOf(curves.draft) ?? 'Your own'}
          <svg viewBox="0 0 12 12" width="14" height="14" aria-hidden="true">
            <path d="M2 4l4 4 4-4" />
          </svg>
        </button>
      </h1>
      {open && (
        <section id={panelId} className={styles.panel} aria-label="Stories to start from">
          <div className={styles.stories}>
            {STORIES.map(one => (
              <button
                key={one.id}
                type="button"
                data-story={one.id}
                aria-pressed={one === story}
                onClick={() => choose(one)}
              >
                <b>{one.name}</b>
                <span>{one.text}</span>
                <CountryCurve draft={one.draft} workers={workers} />
                <Hardest story={one} />
              </button>
            ))}
          </div>
          <p>We made these up as examples. They are not forecasts.</p>
          <Yours workers={workers} onChosen={close} />
        </section>
      )}
    </div>
  );
}

function Hardest({ story: { draft, hardest } }: { readonly story: Story }) {
  const lost = (id: GroupId) => sayWhole(totalOf(draft.groups[id].lost.values));
  return (
    <span className={styles.hardest}>
      {hardest ? (
        hardest.map(id => (
          <span key={id} title={groupShortName[id]}>
            <FigureIcon group={id} size={22} />
            {lost(id)}
          </span>
        ))
      ) : (
        <span>
          {GROUP_IDS.map(id => (
            <FigureIcon key={id} group={id} size={22} />
          ))}
          Every group, {lost('office')}
        </span>
      )}
    </span>
  );
}
