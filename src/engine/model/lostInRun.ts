/** Monthly losses beyond the usual on loans and bonds. The lender breakdown never sets their total. */
import {
  factOf,
  type Country,
  type IndicatorId,
  type RunLost,
  type RunTaken,
  type RunUnpaid,
  type UnpaidByMonth,
} from '../../contract';
import { lostOn } from './lostToLenders';

type OfLenders = Pick<RunUnpaid, 'closed' | 'runOn' | 'writtenDown'>;
type Split =
  | { readonly banks: number; readonly abroad?: number }
  | { readonly missing: readonly IndicatorId[]; readonly combinedBecause: string };

/** Never divide a stock of bank credit by debt taken from another balance sheet. */
export function creditorSplit(country: Country): Split {
  const debt = factOf(country, 'company_debt');
  const bank = factOf(country, 'bank_loans_companies');
  const domestic = factOf(country, 'company_monetary_loan_share');
  const external = factOf(country, 'company_foreign_creditor_share');
  if (!debt || (!bank && !domestic)) {
    return {
      missing: [
        ...(!bank && !domestic ? ['bank_loans_companies' as const] : []),
        ...(!debt ? ['company_debt' as const] : []),
      ],
      combinedBecause: 'A total or a lender amount is missing.',
    };
  }
  if (!(debt.value > 0) || (bank && (bank.value > debt.value || bank.value < 0))) {
    return {
      missing: ['bank_loans_companies', 'company_debt'],
      combinedBecause:
        'There is no positive total or the bank amount falls outside it. Both records are shown as published or estimated.',
    };
  }
  if (!domestic) {
    return {
      missing: ['company_monetary_loan_share'],
      combinedBecause:
        bank && bank.year !== debt.year
          ? 'The bank amount and total debt cover different years. No matching balance sheet is available.'
          : 'The bank amount and total debt have no confirmed common coverage.',
    };
  }
  if (domestic.year !== debt.year || !(domestic.value >= 0 && domestic.value <= 1)) {
    return {
      missing: ['company_monetary_loan_share', 'company_debt'],
      combinedBecause:
        'The monetary institutions’ share cannot be matched to the recorded debt year.',
    };
  }
  if (
    external &&
    (external.year !== debt.year || !(external.value >= 0 && domestic.value + external.value <= 1))
  ) {
    return {
      missing: ['company_monetary_loan_share', 'company_foreign_creditor_share'],
      combinedBecause:
        'The local and foreign holdings are from different dates or exceed the total.',
    };
  }
  return { banks: domestic.value, ...(external && { abroad: external.value }) };
}

export function owedToBanks(country: Country): number | readonly IndicatorId[] {
  const split = creditorSplit(country);
  return 'banks' in split ? split.banks : split.missing;
}

function lostBy({ closed, runOn, writtenDown }: OfLenders, lost: number) {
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
  return Float64Array.from(
    closed.values,
    (_, m) =>
      lostOn(
        at(series => series.values[m]!),
        lost,
      ) -
      lostOn(
        at(series => series.usual[m]!),
        lost,
      ),
  );
}

/** The bank's office loans already include buildings. Keep them out of the other losses. */
export function lostInRun(
  country: Country,
  { all, landlords }: { readonly all: OfLenders; readonly landlords: OfLenders },
  lost: number,
  taken?: (byBanks: number) => RunTaken,
): RunLost {
  const split = creditorSplit(country);
  const whole = lostBy(all, lost);
  const onBuildings = lostBy(landlords, lost);
  if (!whole || !onBuildings) {
    if (!factOf(country, 'company_debt') && 'missing' in split) {
      return split;
    }
    return { missing: ['company_cost_interest'] };
  }
  const total = whole.map((v, m) => v - onBuildings[m]!);
  if ('missing' in split) {
    // Collect the entire loan shortfall in one column. No zero bank amount is published.
    const extra = taken?.(0);
    return {
      all: total,
      onBuildings,
      ...split,
      ...(extra && {
        unassignedTaken: {
          staffFirst: extra.staffFirst.others,
          lendersFirst: extra.lendersFirst.others,
        },
      }),
    };
  }
  const banks = total.map(value => value * split.banks);
  const others = total.map((value, m) => value - banks[m]!);
  const abroad = split.abroad === undefined ? undefined : total.map(value => value * split.abroad!);
  return {
    all: total,
    onBuildings,
    banks,
    others,
    ...(abroad && { abroad, othersHere: others.map((value, m) => value - abroad[m]!) }),
    ...(taken && { taken: taken(split.banks) }),
    missing: [],
  };
}
