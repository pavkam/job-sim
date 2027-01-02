/** Normalised country totals. All three dollar amounts must come from the same
 * monthly imports-for-consumption extract. Never infer duties from a rounded rate. */
export interface CustomsAmount {
  partner: string;
  period: string;
  basis: string;
  unit: string;
  edition: string;
  calculatedDuties?: number;
  consumptionValue?: number;
  dutiableValue?: number;
}
type Rate =
  | { state: 'available'; value: number }
  | { state: 'missing base' | 'zero base' | 'missing duties' };
function fraction(duties: number | undefined, base: number | undefined): Rate {
  if (base === undefined) {
    return { state: 'missing base' };
  }
  if (base === 0) {
    return { state: 'zero base' };
  }
  if (duties === undefined) {
    return { state: 'missing duties' };
  }
  return { state: 'available', value: duties / base };
}
export function monthlyRates(
  rows: readonly CustomsAmount[],
  published: ReadonlyMap<string, number | undefined>,
) {
  const amounts = new Map<string, CustomsAmount>();
  const edition = rows[0]?.edition;
  for (const row of rows) {
    const {
      partner,
      period,
      basis,
      unit,
      calculatedDuties: duties,
      consumptionValue: all,
      dutiableValue: taxed,
    } = row;
    if (!published.has(partner) || amounts.has(partner)) {
      throw new Error('Unmatched or duplicate partner ' + partner);
    }
    if (
      !edition?.trim() ||
      edition !== row.edition ||
      period !== '2026-08' ||
      basis !== 'consumption' ||
      unit !== 'USD'
    ) {
      throw new Error('Expected one August 2026 edition of imports for consumption, in dollars');
    }
    for (const v of [duties, all, taxed]) {
      if (v !== undefined && (!Number.isFinite(v) || v < 0)) {
        throw new Error('Invalid dollar amount for ' + partner);
      }
    }
    if (
      (all !== undefined && taxed !== undefined && taxed > all) ||
      ((all === 0 || taxed === 0) && duties !== undefined && duties > 0)
    ) {
      throw new Error('Inconsistent customs totals for ' + partner);
    }
    amounts.set(partner, row);
  }
  return [...published].map(([partner, reported]) => {
    const row = amounts.get(partner);
    const all = fraction(row?.calculatedDuties, row?.consumptionValue);
    const dutiable = fraction(row?.calculatedDuties, row?.dutiableValue);
    const differencePoints =
      all.state === 'available' && reported !== undefined
        ? 100 * (all.value - reported)
        : undefined;
    return { partner, reported, all, dutiable, differencePoints };
  });
}
export function dollars(input: string) {
  const cell = input.trim();
  if (!cell) {
    return undefined;
  }
  if (!/^\d+(?:\.\d{1,2})?$/.test(cell) || !Number.isSafeInteger(Math.floor(Number(cell)))) {
    throw new Error('Invalid US dollar amount');
  }
  return Number(cell);
}
