/**
 * What lenders lose in a run on what companies here can't pay, month by month and by who lent it (lostToLenders.ts). Only what is beyond the
 * usual losses on the loans that are still there: below 0 they lose less. Told by a run and read by nothing yet. See docs/model/lost-loans.md.
 */
import {
  factOf,
  type Country,
  type IndicatorId,
  type RunLost,
  type RunTaken,
  type RunUnpaid,
  type UnpaidByMonth,
} from '../../contract';
import { lostToLenders } from './lostToLenders';

type OfLenders = Pick<RunUnpaid, 'closed' | 'runOn' | 'writtenDown'>;

/** Of all that companies owe, the part that they owe to banks here, or the facts that leave it open. */
export function owedToBanks(country: Country): number | readonly IndicatorId[] {
  const [banks, all] = (['bank_loans_companies', 'company_debt'] as const).map(
    id => factOf(country, id)?.value,
  );
  if (banks === undefined || all === undefined) {
    return [
      ...(banks === undefined ? ['bank_loans_companies' as const] : []),
      ...(all === undefined ? ['company_debt' as const] : []),
    ];
  }
  // Banks can't have lent more than all that is owed: the two are estimated apart, and nobody knows which is wrong.
  return all > 0 && banks <= all ? banks / all : ['bank_loans_companies', 'company_debt'];
}

/** By month: what all lenders lose, and of it what banks here do. */
function lostBy(unpaid: OfLenders, lost: number, byBanks: number) {
  const { closed, runOn, writtenDown } = unpaid;
  if (!closed || !runOn || !writtenDown) {
    return undefined;
  }
  const at = (of: (series: UnpaidByMonth) => number) => ({
    closed: of(closed),
    runOn: of(runOn),
    writtenDown: of(writtenDown),
    staff: 0,
    landlord: 0,
  });
  const months = Array.from(closed.values, (_, m) =>
    lostToLenders(
      at(series => series.values[m]!),
      at(series => series.usual[m]!),
      { lost, byBanks },
    ),
  );
  return {
    banks: Float64Array.from(months, ({ banks }) => banks),
    others: Float64Array.from(months, ({ others }) => others),
  };
}

/**
 * `landlords`: what companies that let buildings leave unpaid. Loans on empty offices are counted by finance.ts, so what these lose is told
 * apart: only one of the two may ever reach a bank. `lost`: of a debt in a closed place, what lenders don't get back.
 */
export function lostInRun(
  country: Country,
  { all, landlords }: { readonly all: OfLenders; readonly landlords: OfLenders },
  lost: number,
  taken?: (byBanks: number) => RunTaken,
): RunLost {
  const byBanks = owedToBanks(country);
  if (typeof byBanks !== 'number') {
    return { missing: byBanks };
  }
  const [whole, onBuildings] = [lostBy(all, lost, byBanks), lostBy(landlords, lost, byBanks)];
  if (!whole || !onBuildings) {
    // Debts are shared out by the interest of each kind (leftUnpaidHere.ts), and here that isn't known for all of them.
    return { missing: ['company_cost_interest'] };
  }
  const less = (who: 'banks' | 'others') =>
    whole[who].map((value, m) => value - onBuildings[who][m]!);
  return {
    ...(taken && { taken: taken(byBanks) }),
    banks: less('banks'),
    others: less('others'),
    onBuildings: onBuildings.banks.map((value, m) => value + onBuildings.others[m]!),
    missing: [],
  };
}
