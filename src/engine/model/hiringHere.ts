/**
 * Whether one more person pays in each kind of business of a country, from its own facts: what staff take of what the kind adds, what it
 * costs to fill a job, how long somebody stays and what return owners ask for. Only reads facts and effects. See staffing.ts.
 */
import { factOf, GROUP_IDS, type Country, type IndicatorId, type Occupation } from '../../contract';
import type { Effects } from './effects';
import { workHere } from './kindsOfWork';
import { hiringPays, jobsEnd, type OneMore, type Staffing } from './staffing';
import type { Start } from './start';

const NEEDED = [
  'job_finding_rate',
  'unemployment_rate',
  'safe_return',
] as const satisfies readonly IndicatorId[];

export const hiringLacks = (country: Country): IndicatorId[] =>
  NEEDED.filter(id => factOf(country, id) === undefined);

export interface HiringHere {
  /** `machineCost`: of the pay of the work that machines took over there, what they cost. */
  pays(sector: number, staffing: Staffing, machineCost: number): boolean;
}

/** What it costs to fill a job of each group, in months of its pay. Undefined where nobody knows who does what work. */
export function costToFill(
  country: Country,
  occupations: readonly Occupation[],
  effects: Pick<Effects, 'of'>,
): readonly number[] | undefined {
  const [simple, trained] = [effects.of('hiring_cost_simple'), effects.of('hiring_cost_trained')];
  // In months of pay, so the kinds of work in a group count by what they are paid.
  const work = workHere(country, occupations);
  return (
    work &&
    GROUP_IDS.map(id => {
      const inside = work.filter(({ kind }) => kind.group === id);
      const paid = inside.reduce((sum, { people, pay }) => sum + people * pay, 0);
      const cost = inside.reduce(
        (sum, { kind, people, pay }) =>
          sum + people * pay * (kind.schooling === 1 ? simple : trained),
        0,
      );
      return paid > 0 ? cost / paid : trained;
    })
  );
}

/** Undefined where a fact is missing: then nobody can say what hiring brings. */
export function hiringHere(
  country: Country,
  { sectors, gdp }: Pick<Start, 'sectors' | 'gdp'>,
  occupations: readonly Occupation[],
  effects: Pick<Effects, 'of'>,
  /** The part of what a kind makes that needs its people, by its place in the taxonomy. All of it where nothing is given. */
  byPeople: (sector: number) => number = () => 1,
): HiringHere | undefined {
  const ofGroup = costToFill(country, occupations, effects);
  if (ofGroup === undefined || hiringLacks(country).length > 0) {
    return undefined;
  }
  const of = (id: (typeof NEEDED)[number]): number => factOf(country, id)!.value;
  const trained = effects.of('hiring_cost_trained');
  const usual = {
    asked: of('safe_return') / 12,
    ends: jobsEnd(of('job_finding_rate'), of('unemployment_rate')),
  };
  const ofKind = Array.from({ length: sectors.count }, (_, s): Omit<OneMore, 'machineCost'> => {
    let [paid, cost] = [0, 0];
    GROUP_IDS.forEach((_id, g) => {
      const here = sectors.jobs[s * GROUP_IDS.length + g]! * sectors.pay[s * GROUP_IDS.length + g]!;
      paid += here;
      cost += here * ofGroup[g]!;
    });
    const added = sectors.valueAdded[s]! * byPeople(s) * gdp;
    return {
      ...usual,
      payShare: added > 0 ? paid / added : Infinity,
      hiringCost: paid > 0 ? cost / paid : trained,
    };
  });
  return {
    pays: (sector, staffing, machineCost) =>
      hiringPays(staffing, { ...ofKind[sector]!, machineCost }),
  };
}
