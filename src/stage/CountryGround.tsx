import { useEffect, useRef, useState } from 'react';
import type { Run } from '../contract';
import { color } from '../design/tokens';
import { countryShape } from '../map/countryShape';
import type { CountryShape } from '../map/countryShape';
import type { StageClock } from './clock';
import type { Box } from './layout';
import styles from './stage.module.css';
import { useEntry } from './useClock';
import { usePixelRatio } from './usePixelRatio';
import { unrestSince } from './words';

const STEPS = 20;
/** What the land becomes at the highest resentment. The same hue, only deeper. */
const DEEP = [0x5f, 0x8f, 0x91];
const LIGHT = [1, 3, 5].map(at => parseInt(color.land.slice(at, at + 2), 16));

interface Props {
  readonly iso3: string;
  readonly box: Box;
  readonly run: Run;
  readonly clock: StageClock;
}

/** The country in the middle. Its ground deepens as resentment grows, and an outline stands while there is unrest. */
export function CountryGround({ iso3, box, run, clock }: Props) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const ratio = usePixelRatio();
  const [shape, setShape] = useState<CountryShape | null>(null);
  const { width, height } = box;
  const entry = useEntry(clock);
  const step = Math.round(run.metrics.resentment.values[entry]! * STEPS);
  const unrest = unrestSince(run, entry) !== null;

  useEffect(() => {
    let wanted = true;
    void countryShape(iso3, { width, height, padding: 4 }).then(found => {
      if (wanted) {
        setShape(found);
      }
    });
    return () => {
      wanted = false;
    };
  }, [iso3, width, height]);

  useEffect(() => {
    const canvas = canvasRef.current;
    const pen = canvas?.getContext('2d');
    if (!canvas || !pen || !shape) {
      return;
    }
    canvas.width = Math.round(width * ratio);
    canvas.height = Math.round(height * ratio);
    pen.scale(ratio, ratio);
    const tone = LIGHT.map((light, i) => light + (DEEP[i]! - light) * (step / STEPS));
    pen.fillStyle = `rgb(${tone.join(' ')})`;
    pen.fill(shape.outline);
    if (shape.regions) {
      pen.save();
      pen.clip(shape.outline);
      pen.strokeStyle = color.ground;
      pen.lineWidth = 0.75;
      pen.stroke(shape.regions);
      pen.restore();
    }
    if (unrest) {
      pen.strokeStyle = color.ink;
      pen.lineWidth = 2;
      pen.stroke(shape.outline);
    }
  }, [shape, step, unrest, width, height, ratio]);

  return (
    <canvas
      ref={canvasRef}
      className={styles.ground}
      style={{ left: box.x, top: box.y, width, height }}
      aria-hidden="true"
    />
  );
}
