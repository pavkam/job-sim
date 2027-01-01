import { curveMonotoneX, line } from 'd3-shape';
import { useEffect, useRef, useState } from 'react';
import styles from './curves.module.css';
import { PresetButton } from './PresetButton';
import { PRESET_IDS } from '../contract';
import type { LineId, ReadyId } from './shape';

interface Props {
  readonly name: string;
  readonly labels?: Readonly<Record<LineId, string>>;
  /** Jobs lost in each year. The button shows this shape. */
  readonly values: readonly number[];
  readonly onPick: (which: LineId, preset: ReadyId) => void;
}

const LINES: readonly LineId[] = ['lost', 'created'];

/** The shape of a curve, 20 wide, whatever its height. */
function shapeOf(values: readonly number[]): string {
  const most = Math.max(...values, 1e-9);
  const draw = line<number>(
    (_, k) => 1 + (k / Math.max(1, values.length - 1)) * 18,
    value => 16 - (value / most) * 12,
  ).curve(curveMonotoneX);
  return draw(values as number[]) ?? '';
}

/** Ready-made curves for one group. */
export function PresetMenu({
  name,
  values,
  onPick,
  labels = { lost: 'Jobs lost', created: 'New jobs' },
}: Props) {
  const [open, setOpen] = useState<'down' | 'up' | null>(null);
  const boxRef = useRef<HTMLDivElement>(null);
  const buttonRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!open) {
      return;
    }
    const closeOutside = (event: Event) => {
      if (event.target instanceof Node && !boxRef.current?.contains(event.target)) {
        setOpen(null);
      }
    };
    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setOpen(null);
        buttonRef.current?.focus();
      }
    };
    document.addEventListener('pointerdown', closeOutside);
    document.addEventListener('focusin', closeOutside);
    document.addEventListener('keydown', closeOnEscape);
    return () => {
      document.removeEventListener('pointerdown', closeOutside);
      document.removeEventListener('focusin', closeOutside);
      document.removeEventListener('keydown', closeOnEscape);
    };
  }, [open]);

  return (
    <div ref={boxRef} className={styles.menu}>
      <button
        ref={buttonRef}
        type="button"
        className={styles.menuButton}
        aria-expanded={open !== null}
        aria-label={`Ready-made curves for ${name}`}
        title="Ready-made curves"
        onClick={event => {
          const { bottom } = event.currentTarget.getBoundingClientRect();
          setOpen(open ? null : bottom > window.innerHeight / 2 ? 'up' : 'down');
        }}
      >
        <svg width="28" height="20" aria-hidden="true">
          <path d={shapeOf(values)} />
          <path d="m21.5 9 2.5 2.5 2.5-2.5" />
        </svg>
      </button>
      {open && (
        <div className={styles.menuSheet} data-opens={open}>
          {LINES.map(which => (
            <div key={which} role="group" aria-label={labels[which]}>
              <div className={styles.menuHead}>
                <h4>{labels[which]}</h4>
                <PresetButton preset="none" which={which} onPick={id => onPick(which, id)} />
              </div>
              <div className={styles.presets}>
                {PRESET_IDS.map(preset => (
                  <PresetButton
                    key={preset}
                    preset={preset}
                    which={which}
                    onPick={id => onPick(which, id)}
                  />
                ))}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
