import { factOf, type Country, type Taxonomy } from '../contract';
import type { Work } from './draw';
import { HANDS, SCORE_AS_SHARE } from './judgements';

/** The occupations of a country with all that the answers need to know about them. Details are part of their parent. */
export function workOf(
  country: Country,
  { occupations }: Taxonomy,
  shareOfScore = SCORE_AS_SHARE.default,
): Work[] {
  const top = occupations.filter(({ parent }) => parent === undefined);
  const peopleIn = (id: string) => factOf(country, 'employment_by_occupation', id)?.value;
  const exposureOf = (id: string) => factOf(country, 'automation_exposure', id)?.value;
  return top.map(({ id, group }) => {
    const inGroup = top.filter(one => one.group === group);
    // Where nobody counted the occupations of a group, each counts the same.
    const counted = inGroup.some(one => (peopleIn(one.id) ?? 0) > 0);
    const ofGroup = factOf(country, 'employment_by_group', group)?.value ?? 0;
    const people = counted ? (peopleIn(id) ?? 0) : ofGroup / inGroup.length;
    // Without a score, as for soldiers, the average of the group stands in. The engine does the same.
    const known = inGroup.filter(one => exposureOf(one.id) !== undefined);
    const weight = (one: string) => (counted ? (peopleIn(one) ?? 0) : 1);
    const all = known.reduce((sum, one) => sum + weight(one.id), 0);
    const mean =
      all > 0 ? known.reduce((sum, one) => sum + weight(one.id) * exposureOf(one.id)!, 0) / all : 0;
    const exposure = shareOfScore * (exposureOf(id) ?? mean);
    // Nobody published which tasks both can do. So robots get their share of what today's software can't do, and nothing counts twice.
    const robots = (1 - exposure) * (factOf(country, 'robot_exposure', id)?.value ?? 0);
    const hands = Math.max(robots, HANDS[id] ?? 0);
    return { id, group, people, exposure, hands, robots };
  });
}
