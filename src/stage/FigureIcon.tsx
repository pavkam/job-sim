import { useEffect, useRef } from 'react';
import { pixelRatio } from '../app/bigScreen';
import type { GroupId } from '../contract';
import { drawFigure, FIGURE_BOX } from '../design/figure';
import { color, groupColor } from '../design/tokens';

const BOX_WIDTH = FIGURE_BOX.width + 2 * FIGURE_BOX.overhang;

interface Props {
  /** 'plain' where it stands for anyone. */
  readonly group: GroupId | 'plain';
  /** Height in pixels. */
  readonly size: number;
}

/** One person of a group, as in the crowd. Decoration: the name of the group stands beside it. */
export function FigureIcon({ group, size }: Props) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const unit = size / FIGURE_BOX.height;

  useEffect(() => {
    const canvas = canvasRef.current;
    const pen = canvas?.getContext('2d');
    if (!canvas || !pen) {
      return;
    }
    // At least twice the pixels keeps it sharp when the window moves to a finer screen.
    const ratio = Math.max(2, pixelRatio());
    canvas.width = Math.ceil(BOX_WIDTH * unit * ratio);
    canvas.height = Math.ceil(size * ratio);
    pen.scale(unit * ratio, unit * ratio);
    pen.translate(FIGURE_BOX.overhang, 0);
    const fill = group === 'plain' ? color.markSober : groupColor[group];
    drawFigure(pen, group, 'stand', fill, color.plate);
  }, [group, size, unit]);

  return (
    <canvas ref={canvasRef} style={{ width: BOX_WIDTH * unit, height: size }} aria-hidden="true" />
  );
}
