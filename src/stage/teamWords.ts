/** What is said about an occupation, on the opened plate and in the sheet of a phone. */
import { useMemo } from 'react';
import { formatPercent } from '../app/format';
import { useCountry } from '../app/simulator';
import { occupationPay } from '../contract';
import type { GroupId, Run, Taxonomy } from '../contract';
import type { Team } from './open';

/** "12% fewer", against the start. */
export function changeInPeople(now: number, start: number): string {
  const change = start > 0 ? now / start - 1 : 0;
  return Math.abs(change) < 0.005
    ? 'as many as before'
    : `${formatPercent(Math.abs(change), 0)} ${change < 0 ? 'fewer' : 'more'}`;
}

/** "2% less" */
function sells(now: number): string {
  const change = now - 1;
  return Math.abs(change) < 0.005
    ? 'as much as before'
    : `${formatPercent(Math.abs(change), 0)} ${change < 0 ? 'less' : 'more'}`;
}

/** What cheap and expensive restaurants sell, for the group whose people work there. */
export function restaurantWords(run: Pick<Run, 'sectors'>, group: GroupId, entry: number) {
  const tiers =
    group === 'services' ? run.sectors.find(({ id }) => id === 'food_service')?.tiers : undefined;
  return (
    tiers &&
    `Cheap restaurants sell ${sells(tiers.basic.values[entry]!)}, expensive ones ${sells(tiers.higher.values[entry]!)}`
  );
}

/** Smaller changes round to 0.0%. */
const NO_CHANGE = 0.0005;
/** From here on whole percents are enough, and the words stand out. */
const CLEAR = 0.01;

/** How the pay of a group has moved since the start. Small changes are shown too, or they would seem to contradict average pay. */
export function changeInPay(run: Run, id: GroupId, entry: number) {
  const { pay } = run.groups[id];
  const change = pay[0]! > 0 ? pay[entry]! / pay[0]! - 1 : 0;
  const size = Math.abs(change);
  return {
    isSame: size < NO_CHANGE,
    isClear: size >= CLEAR,
    isLower: change < 0,
    percent: formatPercent(size, size < CLEAR ? 1 : 0),
  };
}

/** What each occupation earns in every month. Several together have no pay of their own. */
export function usePays(run: Run, taxonomy: Taxonomy, teams: readonly Team[]) {
  const { value: country } = useCountry(run.scenario.where);
  return useMemo(
    () =>
      teams.map(({ ids: [id, ...more] }) =>
        country && id !== undefined && more.length === 0
          ? occupationPay(taxonomy, country, run, id)
          : undefined,
      ),
    [teams, taxonomy, country, run],
  );
}
