import { formatPercent } from '../app/format';
import { factOf, WORLD } from '../contract';
import type { Country } from '../contract';

/** A dial in two parts: the number, and one sentence that says what it is. */
export interface DialWords {
  readonly value: string;
  readonly meaning: string;
  /** The number is our estimate. */
  readonly isGuess?: boolean;
}

/** Companies can make more than before with fewer people, up to twice as much. */
export const OUTPUT_MOST = 2;
export const BENEFITS_MOST = 2;
/** The source looks no further than this, and neither does the model. */
const MOST_MONTHS = 60;
/** Fewer than this get benefits at all. Then that matters more than what they get. */
const FEW_COVERED = 0.35;

export function outputWords(outputKept: number): DialWords {
  const dollars = Math.round(outputKept * 100);
  const made = 'of what the lost workers made';
  return {
    value: `${dollars}%`,
    meaning:
      dollars === 0
        ? `Nothing ${made} is made any more`
        : dollars === 100
          ? 'As much is made as with the lost workers'
          : `Of what the lost workers made${dollars > 100 ? ', if people buy it' : ''}`,
  };
}

function lasting(months: number, isGuess: boolean): string {
  const whole = Math.round(months);
  if (whole >= MOST_MONTHS) {
    return '5 years or more';
  }
  return `${isGuess ? '≈ ' : ''}${whole} ${whole === 1 ? 'month' : 'months'}`;
}

/** What the dial comes to in this country. In a world run every country starts from its own. */
export function benefitWords(benefits: number, country: Country | undefined): DialWords {
  if (benefits === 0) {
    return { value: 'None', meaning: 'Nobody who loses work gets any' };
  }
  const paid = country && factOf(country, 'benefit_paid_months');
  const pay =
    country &&
    (paid ? factOf(country, 'benefit_steps', 'm1') : factOf(country, 'benefit_replacement'));
  const months = paid ?? (country && factOf(country, 'benefit_months'));
  const covered = country && factOf(country, 'benefit_coverage');
  const ofToday = `${Math.round(benefits * 100)}%`;
  if (!pay || !months || country.iso3 === WORLD) {
    return {
      value: ofToday,
      meaning:
        benefits === 1
          ? 'As in each country today'
          : 'Of what each country pays today, and of how long',
    };
  }
  if (covered && covered.value < 0.005) {
    return { value: ofToday, meaning: 'Almost nobody gets them here, so this changes little' };
  }
  const share = (times: number) => formatPercent(Math.min(1, pay.value * times), 0);
  const long = (times: number) => lasting(months.value * times, months.quality === 'estimated');
  const few =
    covered && covered.value < FEW_COVERED
      ? `Only ${Math.max(1, Math.round(covered.value * 100))}% get them`
      : undefined;
  if (paid) {
    return {
      value: `${share(benefits)} at first`,
      isGuess: pay.quality === 'estimated',
      meaning: `Payments for ${long(benefits)}. ${few ?? 'The amount can change.'}`,
    };
  }
  return {
    value: `${share(benefits)} of pay`,
    isGuess: pay.quality === 'estimated',
    meaning: few
      ? `For ${long(benefits)}. ${few}`
      : benefits === 1
        ? `For ${long(1)}, as today`
        : long(benefits) === long(1)
          ? `For ${long(1)}. Today ${share(1)}`
          : `For ${long(benefits)}. Today ${share(1)} for ${long(1)}`,
  };
}
