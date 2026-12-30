import { sayChance, sayRange } from './say';
import styles from './values.module.css';

interface Props {
  /** The middle, from 0 to 1. */
  readonly chance: number;
  /** The likely range. */
  readonly low: number;
  readonly high: number;
}

const percent = (share: number) => `${Math.min(1, Math.max(0, share)) * 100}%`;

/** From 0 to 100%: the likely range filled, the middle marked. A wide range is seen before it is read. */
export function ChanceBar({ chance, low, high }: Props) {
  return (
    <span className={styles.chance} aria-hidden="true">
      <span
        className={styles.likely}
        style={{ left: percent(low), right: `calc(100% - ${percent(high)})` }}
      />
      <span className={styles.middle} style={{ left: percent(chance) }} />
    </span>
  );
}

/**
 * "35%, between 1% and 90%". Stacked, the range has a line of its own, which stays free when there is none to say.
 * A run beyond what the model can say has `caution` there instead: its range would look like knowledge. The bar still shows it.
 */
export function Chance({
  stacked = false,
  caution,
  ...props
}: Props & { readonly stacked?: boolean; readonly caution?: string | undefined }) {
  const range = caution ?? sayRange(props.low, props.high);
  return (
    <span className={styles.value} data-stacked={stacked}>
      <ChanceBar {...props} />
      <span className={styles.words}>
        {sayChance(props.chance)}
        {range && (
          <span className={styles.range}>
            <span className={styles.comma}>, </span>
            {range}
          </span>
        )}
      </span>
    </span>
  );
}
