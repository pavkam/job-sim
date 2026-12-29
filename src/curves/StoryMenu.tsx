import { useEffect, useId, useRef, useState } from 'react';
import { GROUP_IDS } from '../contract';
import type { GroupId, Iso3 } from '../contract';
import { groupShortName } from '../design/tokens';
import { FigureIcon } from '../stage/FigureIcon';
import { CountryCurve } from './CountryCurve';
import type { Ready } from '../scenario/ready';
import { useBuilder } from '../scenario/useBuilder';
import { useReady } from '../scenario/useReady';
import type { History } from './history';
import { useScenario } from './useScenario';
import { nameOf } from './names';
import type { CurveDraft } from './shape';
import styles from './stories.module.css';
import { Yours } from './Yours';
import { totalOf } from './shape';
import { sayWhole } from '../design/values';

interface Props {
  readonly curves: History;
  /** The country whose people the scenarios are drawn for. */
  readonly iso3: Iso3;
  /** People working in each group today, to weigh the groups. */
  readonly workers: Readonly<Record<GroupId, number>> | undefined;
}

/** The title of Shape: the name of the story on the screen. A click offers the others. */
export function StoryMenu({ curves, iso3, workers }: Props) {
  const [open, setOpen] = useState(false);
  const rootRef = useRef<HTMLDivElement>(null);
  const buttonRef = useRef<HTMLButtonElement>(null);
  const panelId = useId();
  const ready = useReady(iso3);
  const build = useScenario(state => state.build);
  const give = useBuilder(state => state.give);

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
  const choose = ({ answers, draft }: Ready & { readonly draft: CurveDraft }) => {
    give(answers);
    build(draft, true);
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
        <section id={panelId} className={styles.panel} aria-label="Scenarios to start from">
          <div className={styles.stories}>
            {ready.map(one => (
              <button
                key={one.id}
                type="button"
                data-story={one.id}
                aria-pressed={one.draft === curves.draft}
                onClick={() => choose(one)}
              >
                <b>{one.name}</b>
                <span>{one.text}</span>
                <CountryCurve draft={one.draft} workers={workers} />
                <Hardest draft={one.draft} />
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

/** The two groups that lose the largest part of their jobs. */
function Hardest({ draft }: { readonly draft: CurveDraft }) {
  const lost = (id: GroupId) => totalOf(draft.groups[id].lost.values);
  return (
    <span className={styles.hardest}>
      {GROUP_IDS.toSorted((a, b) => lost(b) - lost(a))
        .slice(0, 2)
        .map(id => (
          <span key={id} title={groupShortName[id]}>
            <FigureIcon group={id} size={22} />
            {sayWhole(lost(id))}
          </span>
        ))}
    </span>
  );
}
