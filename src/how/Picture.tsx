import { useId } from 'react';
import { BOX, BOXES, LINKS, LOOP, type BoxId } from './model';
import styles from './How.module.css';

interface Props {
  /** Links in ink. The boxes at their ends are lit with them. */
  readonly lit: readonly string[];
  readonly chosen: string;
  /** Found by research, or plain counting. The others are our own judgement. */
  readonly isSolid: (link: string) => boolean;
  readonly onChoose: (link: string) => void;
}

const LAST_COLUMN = 3;
const LAST_ROW = 3;
const WIDTH = LAST_COLUMN * BOX.stepX + BOX.width;
const HEIGHT = LAST_ROW * BOX.stepY + BOX.height;
const LINE = 20;

const nameOf = (id: BoxId) => BOXES.find(box => box.id === id)!.name.join(' ');

/** The whole model: boxes and the links between them. A link shows its effects when chosen. */
export function Picture({ lit, chosen, isSolid, onChoose }: Props) {
  const id = useId();
  const litBoxes = new Set(
    LINKS.filter(link => lit.includes(link.id)).flatMap(({ from, to }) => [from, to]),
  );
  // Lit links are drawn last, so that a pale one never crosses over them.
  const links = [...LINKS].sort((a, b) => Number(lit.includes(a.id)) - Number(lit.includes(b.id)));

  return (
    <svg
      className={styles.picture}
      viewBox={`-8 -8 ${WIDTH + 16} ${HEIGHT + 16}`}
      role="group"
      aria-label="The model as a picture"
    >
      <defs>
        {(['pale', 'loop', 'lit'] as const).map(kind => (
          <marker
            key={kind}
            id={`${id}-${kind}`}
            className={styles.arrow}
            data-kind={kind}
            viewBox="0 0 10 10"
            refX="9"
            refY="5"
            markerWidth="12"
            markerHeight="12"
            markerUnits="userSpaceOnUse"
            orient="auto"
          >
            <path d="M0 0.5 10 5 0 9.5Z" />
          </marker>
        ))}
      </defs>
      {links.map(({ id: link, from, to, path }) => {
        const kind = lit.includes(link) ? 'lit' : LOOP.includes(link) ? 'loop' : 'pale';
        const solid = isSolid(link);
        const choose = () => onChoose(link);
        return (
          <g
            key={link}
            className={styles.link}
            data-kind={kind}
            data-solid={solid}
            role="button"
            tabIndex={0}
            aria-pressed={link === chosen}
            aria-label={`${nameOf(from)} to ${nameOf(to)}${solid ? '' : ', our own judgement so far'}`}
            onClick={choose}
            onKeyDown={event => {
              if (event.key === 'Enter' || event.key === ' ') {
                event.preventDefault();
                choose();
              }
            }}
          >
            <path className={styles.near} d={path} />
            <path className={styles.line} d={path} markerEnd={`url(#${id}-${kind})`} />
          </g>
        );
      })}
      {BOXES.map(({ id: box, name, column, row }) => {
        const [x, y] = [column * BOX.stepX, row * BOX.stepY];
        const top = y + BOX.height / 2 - ((name.length - 1) * LINE) / 2;
        return (
          <g
            key={box}
            className={styles.box}
            data-lit={litBoxes.has(box)}
            data-drawn={box === 'drawn'}
          >
            <rect x={x} y={y} width={BOX.width} height={BOX.height} rx={4} />
            {name.map((line, index) => (
              <text key={line} x={x + BOX.width / 2} y={top + index * LINE}>
                {line}
              </text>
            ))}
          </g>
        );
      })}
    </svg>
  );
}
