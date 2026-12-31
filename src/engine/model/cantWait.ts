/**
 * Who can't wait for a job: nobody else at home earns, and the money is gone. A country's survey says it of people at work, if their pay
 * stopped, by the schooling that the work asks for and by the months since. See docs/research/no_choice.md and docs/model/own-business.md.
 */
import { factOf, GROUP_IDS, type Country, type IndicatorId, type Occupation } from '../../contract';
import { workHere } from './kindsOfWork';

/** The two ends: as the money at home lasts, or from the first month on all in whose home nobody else earns. */
export type WhoCantWait = 'as surveyed' | 'where nobody else earns';
/** Of the people of a group whom neither benefits nor support reach, the part that can't wait after so many months. */
export type CantWait = (group: number, months: number) => number;

type Surveyed = readonly (readonly [months: number, indicator: IndicatorId])[];
const RECORDS: Readonly<Record<WhoCantWait, Surveyed>> = {
  'as surveyed': [
    [1, 'no_choice_after_1_month'],
    [3, 'no_choice_after_3_months'],
    [6, 'no_choice_after_6_months'],
    [12, 'no_choice_after_12_months'],
    [24, 'no_choice_after_24_months'],
  ],
  // Whose home it is doesn't change with the months, so it holds from the first one on.
  'where nobody else earns': [[1, 'nobody_else_earns']],
};
const LEVELS = [1, 2, 3, 4] as const;

export const cantWaitLacks = (country: Country, who: WhoCantWait): string[] =>
  RECORDS[who]
    .map(([, id]) => id)
    .filter(id => LEVELS.some(level => factOf(country, id, `level${level}`) === undefined));

/** The part after so many months, in a straight line between those that are known. Nobody at once or before, and as in the last one after it. */
export function partAfter(
  known: readonly (readonly [months: number, part: number])[],
  after: number,
): number {
  const months = Math.max(0, after);
  let [before, was] = [0, 0];
  for (const [at, part] of known) {
    if (months < at) {
      return was + ((part - was) * (months - before)) / (at - before);
    }
    [before, was] = [at, part];
  }
  return was;
}

/** Undefined where a country lacks the survey, or where nobody knows who does which work. */
export function cantWaitHere(
  country: Country,
  occupations: readonly Occupation[],
  who: WhoCantWait,
): CantWait | undefined {
  const work = workHere(country, occupations);
  if (!work || cantWaitLacks(country, who).length > 0) {
    return undefined;
  }
  const known = GROUP_IDS.map(id => {
    // Soldiers have no level of their own in the list. The state takes them in, so they are left out here.
    const kinds = work.filter(({ kind }) => kind.group === id && kind.schooling > 0);
    const all = kinds.reduce((sum, { people }) => sum + people, 0);
    return RECORDS[who].map(([months, indicator]) => {
      const part = kinds.reduce(
        (sum, { kind, people }) =>
          sum + people * factOf(country, indicator, `level${kind.schooling}`)!.value,
        0,
      );
      return [months, all > 0 ? part / all : 0] as const;
    });
  });
  return (group, months) => partAfter(known[group]!, months);
}
