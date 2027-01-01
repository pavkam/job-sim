/** The divisor schedule belongs to the loan law of the country. Annual interest uses
 * twelve equal months, at the market rate of the month compounded to a year. */
import { factOf, type Country } from '../../contract';
import { readFacts } from './readFacts';

export function referenceSchedule(country: Country, from: number, inputs = readFacts(country)) {
  const start = factOf(country, 'reference_starts');
  if (!start) {
    if ((inputs.optionalFact('home_loans_rate_by_law') ?? 0) > 0) {
      inputs.missing('reference_starts', 'the rate on home loans set by law stays fixed');
    }
    return undefined;
  }
  const first = (start.year - from) * 12 + start.value;
  const share = inputs.need('home_loans_on_reference');
  const base = inputs.need('reference_base');
  const initial = inputs.need('policy_rate');
  if (
    !Number.isInteger(start.value) ||
    start.value < 1 ||
    start.value > 12 ||
    !(share >= 0 && share <= inputs.need('home_loans_rate_by_law')) ||
    !(base > 0 && base <= 1)
  ) {
    throw new Error(country.iso3 + ' has inconsistent reference rate terms');
  }
  const rows = new Set<string>();
  for (const key of Object.keys(country.facts)) {
    const row = /^reference_(?:from|constant|slope):(s\d+)$/.exec(key)?.[1];
    if (row) {
      rows.add(row);
    }
  }
  const steps = Array.from({ length: rows.size }, (_, i) => {
    const step = 's' + String(i + 1);
    return {
      start: inputs.need('reference_from', step),
      constant: inputs.need('reference_constant', step),
      slope: inputs.need('reference_slope', step),
    };
  });
  if (
    steps[0]?.start !== 0 ||
    steps.some(
      (row, i) =>
        !(row.constant > 0 && row.slope >= 0) || (i > 0 && row.start <= steps[i - 1]!.start),
    )
  ) {
    throw new Error(country.iso3 + ' has an invalid reference rate schedule');
  }
  // With no earlier schedule a loan's rate stays where it was before this law applied.
  if (first > 1) {
    inputs.missing('reference_from', 'no movement before the first month of the known schedule');
  }
  const monthly = (basis: number): number => {
    if (basis <= 0) {
      return 0;
    }
    const band = steps.findLast(step => step.start <= basis)!;
    return Math.max(0, (1 + basis) / (band.constant + band.slope * basis) - 1);
  };
  const annual = (market: number): number => {
    if (market <= 0) {
      return 0;
    }
    const basis = base * Math.expm1(Math.log1p(market) / 12);
    return Math.expm1(12 * Math.log1p(monthly(basis)));
  };
  return {
    share,
    monthly,
    annual,
    change(month: number, usual: number, moved: number): number {
      return month < first || moved === 0
        ? 0
        : annual(initial + usual + moved) - annual(initial + usual);
    },
  };
}
