/** People who lost their job and live from informal work: how many they are, and what each of them earns. */
import { formatMoney, formatPeople } from '../app/format';
import type { Run } from '../contract';

/** From here on they show in the shares: half a percent of those who had work at the start. */
const SHOWS = 0.005;

export const isManyInformal = ({ informal, metrics }: Run, entry: number): boolean =>
  informal[entry]! >= metrics.employed.values[0]! * SHOWS;

/** Whether they are ever enough to show. The row is there from the start then, so that nothing moves when they come. */
export const showsInformal = (run: Run): boolean =>
  run.informal.some((_, entry) => isManyInformal(run, entry));

/** What one of them has in the hand in a month, in two digits: it rests on too much for more. */
export function informalPayAt({ informal, metrics }: Run, entry: number): string {
  const each = metrics.informalIncome.values[entry]! / informal[entry]! / 12;
  return formatMoney(Number(each.toPrecision(2)));
}

/** "8.67m, $2,500 a month" */
export const informalWords = (run: Run, entry: number): string =>
  isManyInformal(run, entry)
    ? `${formatPeople(run.informal[entry]!, 'short', { steady: true })}, ${informalPayAt(run, entry)} a month`
    : 'hardly anyone yet';
