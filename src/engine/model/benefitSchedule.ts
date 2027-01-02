import type { ReadFacts } from './readFacts';
import { clamp } from './numbers';

/** Duration bins are one-based at payment time. Bin zero is the moment a job ends.
 * Only a schedule with an observed terminal zero can replace the summary rate.
 * Some OECD tables run out before the benefit does. */
export function benefitSchedule(inputs: Pick<ReadFacts, 'optionalFact'>, scale = 1, limit = 60) {
  const length = inputs.optionalFact('benefit_paid_months');
  if (length === undefined || scale === 0) {
    return undefined;
  }
  if (
    !Number.isInteger(length) ||
    length < 1 ||
    length > 60 ||
    !Number.isFinite(scale) ||
    scale < 0
  ) {
    throw new Error('Invalid benefit duration or payment multiplier');
  }
  const ordinary = new Float64Array(length);
  let current = 0;
  for (let m = 1; m <= length; m++) {
    current = inputs.optionalFact('benefit_steps', 'm' + m) ?? current;
    if (!(current > 0 && current <= 1)) {
      throw new Error('Missing or invalid benefit payment at month ' + m);
    }
    ordinary[m - 1] = current;
  }
  if (inputs.optionalFact('benefit_steps', 'm' + (length + 1)) !== 0) {
    throw new Error('Incomplete payment schedule after month ' + length);
  }
  // The scenario scales both the rate and duration. Weight a month that spans
  // a change by time on each side and count a partial last payment only once.
  const months = Math.min(limit, length * scale);
  const fraction = new Float64Array(limit + 2);
  const rate = new Float64Array(limit + 2);
  const missing = new Float64Array(limit + 2);
  for (let m = 1; m <= limit; m++) {
    fraction[m] = clamp(months - m + 1, 0, 1);
    let received = 0;
    for (let i = 0; i < length && i * scale < m; i++) {
      const overlap = Math.max(0, Math.min(m, (i + 1) * scale) - Math.max(m - 1, i * scale));
      received += overlap * Math.min(1, ordinary[i]! * scale);
    }
    rate[m] = fraction[m]! > 0 ? Math.min(1, received / fraction[m]!) : 0;
    missing[m] = missing[m - 1]! + 1 - received;
  }
  fraction[0] = fraction[1]!;
  rate[0] = rate[1]!;
  const broke = (month: number, savings: number): number => {
    const gap = 1 - rate[month]!;
    if (gap <= 0) {
      return 0;
    }
    return clamp((missing[month]! - savings) / gap, 0, 1);
  };
  return { months, fraction, rate, broke };
}

export type BenefitSchedule = NonNullable<ReturnType<typeof benefitSchedule>>;

/** Discount the payments by the chance of still looking for work each month. */
export function valueOfBenefits(schedule: BenefitSchedule, stays: number): number {
  let paid = 0;
  for (let month = Math.ceil(schedule.months); month > 0; month--) {
    paid = schedule.rate[month]! * schedule.fraction[month]! + stays * paid;
  }
  return (1 - stays) * paid;
}

/** Each covered claimant has a separate rate and shortfall to the policy floor.
 * Apply the floor before averaging within a group of workers. Ordinary payments
 * go on the welfare account and only the extra amount goes on the policy budget. */
export function groupedPayments(
  schedule: BenefitSchedule,
  afterTax: readonly number[],
  floor: number,
) {
  const count = afterTax.length;
  const ordinaryPay = new Float64Array(count);
  const rates = new Float64Array(count);
  const raises = new Float64Array(count);
  let higher = 0;
  return {
    ordinaryPay,
    rates,
    raises,
    reset() {
      rates.fill(0);
      raises.fill(0);
      ordinaryPay.fill(0);
    },
    include(g: number, month: number, people: number) {
      const amount = schedule.rate[month]!;
      rates[g]! += amount * people;
      raises[g]! += Math.max(0, floor - amount) * people;
    },
    average(g: number, people: number) {
      if (people > 0) {
        rates[g]! /= people;
        raises[g]! /= people;
        ordinaryPay[g] = afterTax[g]! * rates[g]!;
      }
    },
    raise(part: number) {
      higher = part;
      for (let g = 0; g < count; g++) {
        rates[g]! += part * raises[g]!;
      }
    },
    rateAt(month: number) {
      const base = schedule.rate[month]!;
      return base + higher * Math.max(0, floor - base);
    },
  };
}
