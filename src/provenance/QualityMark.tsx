import type { Quality } from '../contract';
import { QUALITY_WORDS } from './words';
import styles from './QualityMark.module.css';

interface Props {
  readonly quality: Quality;
  /** Alone in a table the mark says its words itself. Beside the words it stays silent. */
  readonly alone?: boolean;
}

/** Full circle: published. Half: modelled by the publisher. Empty: our estimate. */
export function QualityMark({ quality, alone = false }: Props) {
  const words = QUALITY_WORDS[quality];
  return (
    <svg
      className={styles.mark}
      viewBox="0 0 12 12"
      {...(alone ? { role: 'img', 'aria-label': words } : { 'aria-hidden': true })}
    >
      {alone && <title>{words}</title>}
      <circle cx="6" cy="6" r="4.75" />
      {quality === 'measured' && <circle className={styles.fill} cx="6" cy="6" r="4.75" />}
      {quality === 'modelled' && (
        <path className={styles.fill} d="M6 1.25a4.75 4.75 0 0 1 0 9.5z" />
      )}
    </svg>
  );
}
