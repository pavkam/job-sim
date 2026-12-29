import type { NodeId } from '../contract';
import type { Box } from './layout';
import { useSpoken } from './spoken';
import styles from './stage.module.css';

interface Props {
  readonly node: NodeId;
  readonly box: Box;
  /** Crime and early deaths: their figures stand for fewer people. */
  readonly fine: boolean;
  readonly hidden: boolean;
}

/** The ground under a row or a place, with an outline while it is spoken of. */
export function Plate({ node, box: { x, y, width, height }, fine, hidden }: Props) {
  const spoken = useSpoken({ of: 'people', id: node });
  return (
    <div
      className={fine ? styles.plateNear : styles.plate}
      style={{ left: x, top: y, width, height }}
      data-spoken={spoken}
      hidden={hidden}
    />
  );
}
