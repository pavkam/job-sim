import { curveMonotoneX, line } from 'd3-shape';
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
const draw = line<number>(
  (_, k) => 2 + (k / STEPS) * 32,
  value => 18 - value * 15,
).curve(curveMonotoneX);

interface Props {
  readonly preset: ReadyId;
  /** Set where one of the shapes can be the current one. */
  readonly active?: boolean;
  readonly onPick: (preset: ReadyId) => void;
}

/** The picture is the preset itself, so it can't promise another shape. */
export function PresetButton({ preset, active, onPick }: Props) {
  const shape =
    preset === 'none' ? NOTHING : presetYears(preset, { from: 0, to: STEPS }, 0, STEPS, 1);
  return (
    <button type="button" aria-pressed={active} onClick={() => onPick(preset)}>
      <svg width="36" height="20" aria-hidden="true">
        <path d={draw(shape) ?? ''} />
      </svg>
      {NAMES[preset]}
    </button>
  );
}
