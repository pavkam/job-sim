import { useCountry } from '../app/simulator';
import type { MetricId, Run } from '../contract';
import { useAsked } from './asked';
import { isGuessed, type EarnId } from './guessed';
import styles from './compared.module.css';

/** The ≈ before a number that begins with an estimate of ours. */
export function AboutSign({ run, id }: { readonly run: Run; readonly id: MetricId | EarnId }) {
  const { scenario, inWorld } = useAsked(run);
  const { value: country } = useCountry(inWorld ?? scenario.where);
  return (
    country &&
    isGuessed(country, id) && (
      <>
        <span aria-hidden="true">≈ </span>
        <span className={styles.unseen}>Begins with our estimate: </span>
      </>
    )
  );
}
