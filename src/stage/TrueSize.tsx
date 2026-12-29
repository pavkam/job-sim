import type { CSSProperties } from 'react';
import { formatCount } from '../app/format';
import { FigureIcon } from './FigureIcon';
import styles from './stage.module.css';

interface Props {
  readonly people: number;
  readonly peoplePerFigure: number;
  /** Height of the plate, all of which shows it. */
  readonly height: number;
}

const SIZE = 44;
/** More than these don't fit in one row. By then the plate itself shows that they are many. */
const MOST = 9;

/** Crime and early deaths have finer marks than the rows of work. This shows how few or many they are at the same size. */
export function TrueSize({ people, peoplePerFigure, height }: Props) {
  const figures = people / peoplePerFigure;
  if (people <= 0 || figures > MOST) {
    return null;
  }
  return (
    <div className={styles.trueSize} style={{ height }}>
      <div role="tooltip">
        At the size used on the left, all of them together:
        <span>
          {Array.from({ length: Math.ceil(figures) }, (_, k) => (
            <i
              key={k}
              style={{ '--part': Math.min(1, figures - k) } as CSSProperties}
              aria-hidden="true"
            >
              <FigureIcon group="plain" size={SIZE} />
              <FigureIcon group="plain" size={SIZE} />
            </i>
          ))}
        </span>
        1 figure = {formatCount(peoplePerFigure)} people
      </div>
    </div>
  );
}
