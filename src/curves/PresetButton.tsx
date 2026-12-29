import { area, curveMonotoneX, line } from 'd3-shape';
import { presetYears } from '../contract';
import type { ReadyId } from './shape';

const NAMES: Readonly<Record<ReadyId, string>> = {
  none: 'None',
  steady: 'Steady',
  slowStart: 'Slow start',
  fastStart: 'Fast start',
  sCurve: 'S-curve',
  sudden: 'Sudden',
  wave: 'Wave',
};

const STEPS = 16;
const NOTHING = Array<number>(STEPS + 1).fill(0);
const xOf = (_: number, k: number) => 2 + (k / STEPS) * 32;
/** As in the graphs: jobs lost hang down from the line, new jobs stand on it. */
const DRAWN = {
  lost: { zero: 3, yOf: (value: number) => 3 + value * 14 },
  created: { zero: 17, yOf: (value: number) => 17 - value * 14 },
} as const;

interface Props {
  readonly preset: ReadyId;
  /** Which of the two it changes. */
  readonly which: 'lost' | 'created';
  /** Set where one of the shapes can be the current one. */
  readonly active?: boolean;
  readonly onPick: (preset: ReadyId) => void;
}

/** The picture is the preset itself, so it can't promise another shape. */
export function PresetButton({ preset, which, active, onPick }: Props) {
  const shape =
    preset === 'none' ? NOTHING : presetYears(preset, { from: 0, to: STEPS }, 0, STEPS, 1);
  const { zero, yOf } = DRAWN[which];
  const edge = line<number>(xOf, yOf).curve(curveMonotoneX);
  const filled = area<number>(xOf, zero, yOf).curve(curveMonotoneX);
  return (
    <button type="button" aria-pressed={active} onClick={() => onPick(preset)}>
      <svg width="36" height="20" data-which={which} aria-hidden="true">
        <path d={filled(shape) ?? ''} />
        <path d={edge(shape) ?? ''} />
      </svg>
      {NAMES[preset]}
    </button>
  );
}
