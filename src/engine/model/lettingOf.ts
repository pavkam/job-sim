/**
 * By what law and habits the companies of a country let people go, from its facts, for the rule in letting.ts. What a country lacks is named
 * and never guessed here. Design: docs/model/letting-go.md.
 */
import { readFacts } from './readFacts';
import { factOf, type Country, type GroupId, type IndicatorId } from '../../contract';
import { jobsEnd } from './staffing';
import type { ByYears, LettingLaw } from './letting';

const YEARS = ['y1', 'y5', 'y10'] as const;
const PLAIN = [
  'job_tenure_years',
  'temporary_share',
  'temporary_months',
  'job_finding_rate',
  'unemployment_rate',
  'short_time_months',
] as const satisfies readonly IndicatorId[];
/** Read only where the law pays for shorter hours. */
const HOURS = [
  'slump_months',
  'short_time_pay',
  'short_time_company_pay',
  'short_time_company_contributions',
] as const satisfies readonly IndicatorId[];
const BY_LAW = ['notice_months', 'severance_months'] as const satisfies readonly IndicatorId[];

/** How many months a law on shorter hours lasts, 0 where there is none. */
const hoursLast = (country: Country): number => factOf(country, 'short_time_months')?.value ?? 0;

export function lettingLacks(country: Country): string[] {
  return [
    ...PLAIN.filter(id => factOf(country, id) === undefined),
    ...HOURS.filter(id => hoursLast(country) > 0 && factOf(country, id) === undefined),
    ...BY_LAW.filter(id => YEARS.some(years => factOf(country, id, years) === undefined)),
  ];
}

/**
 * Undefined where a fact is missing. Contracts that run out are counted by group where the country does, else all groups are alike.
 * `again`: what it costs to fill a job of the group, in months of its pay.
 */
export function lettingOf(
  country: Country,
  again: (group: GroupId) => number,
  inputs = readFacts(country),
): ((group: GroupId) => LettingLaw) | undefined {
  if (lettingLacks(country).length > 0) {
    return undefined;
  }
  const of = (id: (typeof PLAIN)[number] | (typeof HOURS)[number]): number =>
    factOf(country, id)!.value;
  const byLaw = (id: (typeof BY_LAW)[number]): ByYears => {
    const [one, five, ten] = YEARS.map(years => factOf(country, id, years)!.value);
    return [one!, five!, ten!];
  };
  const law = {
    notice: byLaw('notice_months'),
    severance: byLaw('severance_months'),
    tenure: of('job_tenure_years'),
    // At rest as many jobs end as people out of work find one. Who goes straight from one job to the next comes on top, and no fact says how many.
    leave: jobsEnd(of('job_finding_rate'), of('unemployment_rate')),
  };
  const months = inputs.or(0, 'short_time_months');
  const hours =
    months > 0
      ? {
          months,
          gets: of('short_time_pay'),
          toPerson: of('short_time_company_pay'),
          companyPays: of('short_time_company_pay') + of('short_time_company_contributions'),
          away: of('slump_months'),
          reach: inputs.or(1, 'short_time_reach'),
        }
      : undefined;
  return group => ({
    ...law,
    hours: hours && { ...hours, again: again(group) },
    runOut:
      (inputs.whenKnown(
        'temporary_share_by_group',
        'the national share on temporary contracts',
        group,
      ) ?? of('temporary_share')) / Math.max(1, of('temporary_months')),
  });
}
