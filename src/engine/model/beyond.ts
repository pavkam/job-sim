import type { Beyond, Run } from '../../contract';

/**
 * The largest fall in jobs among the real crises that we compare the model with: Greece from 2008 to 2013, as a share of all who
 * worked or looked for work in 2008. A test holds it to the records in data/episodes/labour.csv.
 */
export const WORST_REAL_LOSS = 0.218;

/**
 * From when on more jobs are missing than in any of these crises, so that nothing behind the model was ever measured there. Who fell
 * back on informal work counts as working, but their job is missing all the same.
 */
export function beyondReal({
  metrics,
  informal,
  total,
}: Pick<Run, 'metrics' | 'informal' | 'total'>): Beyond | undefined {
  const { values, baseline } = metrics.employed;
  const from = values.findIndex(
    (value, month) => baseline - value + informal[month]! > WORST_REAL_LOSS * total,
  );
  return from < 0 ? undefined : { from, why: 'jobs' };
}
