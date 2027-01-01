import { useCallback, useEffect, useRef, useState } from 'react';
import type { Dispatch } from 'react';
import { GROUP_IDS, GROUP_NAMES } from '../contract';
import type { GroupId } from '../contract';
import { CurveGraph } from './CurveGraph';
import type { Where } from './CurveGraph';
import styles from './curves.module.css';
import type { History, HistoryAction } from './history';
import { FigureIcon } from '../stage/FigureIcon';
import { PresetButton } from './PresetButton';
import { keepScale, scaleFor } from './scale';
import { mapGroups, READY_IDS, readyLine } from './shape';
import type { CurveDraft, CurveId, GroupCurves, LineId, ReadyId } from './shape';

interface Props {
  readonly curves: History;
  readonly dispatch: Dispatch<HistoryAction>;
  /** People working in each group today. */
  readonly employees?: Float64Array | undefined;
  readonly workers?: Readonly<Record<GroupId, number>> | undefined;
  /** The country they work in, to say where the numbers come from. */
  readonly where?: Where | undefined;
  /** The group to begin with. */
  readonly focusOn?: GroupId | undefined;
  /** The line that the ready-made curves shape at first. */
  readonly startWith?: LineId | undefined;
}

/** Eight small graphs to shape by hand, and ready-made shapes to begin with. */
export function CurveBoard({
  curves,
  dispatch,
  employees,
  workers,
  where,
  focusOn,
  startWith = 'lost',
}: Props) {
  const { draft } = curves;
  const graphsRef = useRef<HTMLDivElement>(null);
  const [which, setWhich] = useState<LineId>(startWith);
  /** The shape that was put on all eight, and the curves it made. Any other curves, also by undo, are no longer that shape. */
  const [preset, setPreset] = useState<{ id: ReadyId; made: CurveDraft } | null>(null);
  // While a line is held, the other graphs keep their scale.
  const [heldScale, setHeldScale] = useState<number | null>(null);
  const scale = heldScale ?? scaleFor(draft);
  const grabbedAtRef = useRef(scale);

  const grab = useCallback(
    (_group: GroupId, curve: CurveId, goesOn = false) => {
      dispatch({ type: 'mark' });
      setWhich(curve === 'lost' ? 'lost' : 'created');
      setPreset(null);
      setHeldScale(scale);
      if (!goesOn) {
        grabbedAtRef.current = scale;
      }
    },
    [dispatch, scale],
  );
  const release = useCallback(() => setHeldScale(null), []);
  const change = useCallback(
    (group: GroupId, next: GroupCurves) => {
      const grabbedAt = grabbedAtRef.current;
      dispatch({
        type: 'change',
        change: old => {
          const drawn = { ...old, groups: { ...old.groups, [group]: next } };
          keepScale(drawn, grabbedAt);
          return drawn;
        },
      });
    },
    [dispatch],
  );

  const applyPreset = (id: ReadyId) => {
    const made = {
      ...draft,
      groups: mapGroups(group => {
        const own = draft.groups[group];
        return { ...own, [which]: readyLine(own[which], which, draft, id) };
      }),
    };
    setPreset({ id, made });
    dispatch({ type: 'mark' });
    dispatch({ type: 'change', change: () => made });
  };

  // A phone shows one graph at a time. It starts with the group that someone came for, or else the one that loses most.
  const [first] = useState(() => focusOn ?? losesMost(draft));
  const [shown, setShown] = useState(first);
  useEffect(() => {
    const graphs = graphsRef.current;
    if (graphs && graphs.scrollWidth > graphs.clientWidth) {
      graphs.scrollTo({
        left: (graphs.scrollWidth / GROUP_IDS.length) * GROUP_IDS.indexOf(focusOn ?? first),
      });
    }
  }, [focusOn, first]);

  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === 'z') {
        event.preventDefault();
        dispatch({ type: event.shiftKey ? 'redo' : 'undo' });
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [dispatch]);

  return (
    <div className={styles.board}>
      <h2 className={styles.spoken}>One curve for each kind of work</h2>
      <div className={styles.tools}>
        <span>All {GROUP_IDS.length} groups at once</span>
        <Choice
          label="Line to shape"
          value={which}
          options={[
            ['lost', employees ? 'Work taken over' : 'Jobs lost'],
            ['created', employees ? 'New work' : 'New jobs'],
          ]}
          onChange={next => {
            setWhich(next);
            setPreset(null);
          }}
        />
        <div className={styles.presets} role="group" aria-label="Ready-made curves">
          {READY_IDS.map(id => (
            <PresetButton
              key={id}
              preset={id}
              which={which}
              active={preset?.id === id && preset.made === draft}
              onPick={applyPreset}
            />
          ))}
        </div>
        <div className={styles.history}>
          <button
            type="button"
            disabled={curves.past.length === 0}
            onClick={() => dispatch({ type: 'undo' })}
          >
            Undo
          </button>
          <button
            type="button"
            disabled={curves.future.length === 0}
            onClick={() => dispatch({ type: 'redo' })}
          >
            Redo
          </button>
        </div>
      </div>
      <div className={styles.picker} role="group" aria-label="Group to shape">
        {GROUP_IDS.map((id, k) => (
          <button
            key={id}
            type="button"
            data-card={id}
            aria-label={GROUP_NAMES[id]}
            aria-pressed={shown === id}
            onClick={() => {
              const graphs = graphsRef.current;
              // Only the row of graphs moves. scrollIntoView would push the page sideways too.
              graphs?.scrollTo({
                left: (graphs.scrollWidth / GROUP_IDS.length) * k,
                behavior: 'smooth',
              });
            }}
          >
            <FigureIcon group={id} size={24} />
          </button>
        ))}
      </div>
      <div
        ref={graphsRef}
        className={styles.graphs}
        onScroll={({ currentTarget: { scrollLeft, scrollWidth } }) =>
          setShown(GROUP_IDS[Math.round((scrollLeft / scrollWidth) * GROUP_IDS.length)] ?? first)
        }
      >
        {GROUP_IDS.map((id, g) => (
          <CurveGraph
            key={id}
            group={id}
            asked={id === focusOn}
            curves={draft.groups[id]}
            from={draft.from}
            to={draft.to}
            scale={scale}
            employed={employees?.[g]}
            workers={workers?.[id]}
            where={where}
            onGrab={grab}
            onChange={change}
            onRelease={release}
          />
        ))}
      </div>
    </div>
  );
}

/** The group whose curve takes the largest part of its jobs. */
function losesMost({ groups }: CurveDraft): GroupId {
  const lost = (id: GroupId) => groups[id].lost.values.reduce((sum, value) => sum + value, 0);
  return GROUP_IDS.reduce((most, id) => (lost(id) > lost(most) ? id : most));
}

interface ChoiceProps<T extends string> {
  readonly label: string;
  readonly value: T;
  readonly options: readonly (readonly [T, string])[];
  readonly onChange: (value: T) => void;
}

function Choice<T extends string>({ label, value, options, onChange }: ChoiceProps<T>) {
  return (
    <div className={styles.choice} role="radiogroup" aria-label={label}>
      {options.map(([id, text]) => (
        <label key={id}>
          <input type="radio" name={label} checked={value === id} onChange={() => onChange(id)} />
          <span data-line={id}>{text}</span>
        </label>
      ))}
    </div>
  );
}
