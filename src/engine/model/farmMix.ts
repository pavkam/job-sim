import type { RunFarms } from '../../contract';
import type { ReadFacts } from './readFacts';
import type { OwnSplit } from './ownWork';

/** An explicit scenario. A family-owned farm can hire workers and does not identify a household working alone. */
export type Farms = 'same output per worker' | { readonly householdOutput: number };

/** All of one kind and all of the other together, in units of their common start. */
export function combine(households: number, staffed: number, own: number): number {
  if (staffed === own || households === 0) {
    return staffed;
  }
  if (households === 1) {
    return own;
  }
  return staffed * (1 - households) + own * households;
}

export function farmMix(inputs: ReadFacts, end: Farms): RunFarms {
  const { optionalFact, missing } = inputs;
  const share = (status: string) => optionalFact('farm_workers_by_status', status);
  const staff = share('employees');
  const bosses = share('employers') ?? 0;
  const independent = (share('alone') ?? 0) + (share('helping') ?? 0);
  // A survey omits empty categories. Use a partial table only if the shares are exhaustive within rounding.
  const total = (staff ?? 0) + bosses + independent;
  const survey = staff !== undefined && Math.abs(total - 1) <= 0.001;
  if (!survey) {
    missing(
      'farm_workers_by_status',
      'sector_self_employed_share in agriculture, with no separate share for employers',
    );
  }
  const fallback = survey ? 0 : inputs.or(0, 'sector_self_employed_share', 'agri');
  const households = survey ? independent / total : fallback;
  const hired = survey ? staff / total : 1 - fallback;
  const employers = survey ? bosses / total : 0;
  const householdOutput = typeof end === 'string' ? households : end.householdOutput;
  if (
    !Number.isFinite(householdOutput) ||
    householdOutput < 0 ||
    householdOutput > 1 ||
    (householdOutput === 0) !== (households === 0) ||
    (householdOutput === 1) !== (households === 1)
  ) {
    throw new Error(
      'The share of output of farm households must be between zero and one and must agree with who works there',
    );
  }
  const familyOutput = optionalFact('farm_family_output_share');
  return {
    source: survey ? 'farm_workers_by_status' : 'sector_self_employed_share',
    hired,
    employers,
    households,
    householdOutput,
    basis: typeof end === 'string' ? end : 'scenario',
    ...(familyOutput !== undefined && { familyOutput }),
  };
}

/**
 * Both sorts add the same to a dollar of sales. Only households sell on their own and can leave as a household.
 * Employers work at the staffed places. Their share of pay there is kept out of the wages a layoff saves.
 */
export function farmSplit(mix: RunFarms, start: OwnSplit): OwnSplit {
  const { householdOutput, households, hired, employers } = mix;
  const staff = hired + employers;
  const bosses = staff > 0 ? employers / staff : 0;
  return {
    ...start,
    ofSales: householdOutput,
    ofPay: combine(householdOutput, bosses, 1),
    alike: false,
    farmHouseholds: { people: households, pay: householdOutput },
  };
}
