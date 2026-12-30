/** What studies found, or what we judge, each with its range. */
import { effect, type Effect } from '../kit/effect';
import * as from from '../sources';

export const rateGap: readonly Effect[] = [
  effect({
    id: 'rate_gap_lasts_months',
    cause: 'policy_rate_change',
    outcome: 'rate_gap',
    form: 'months',
    default: 20,
    low: 15,
    high: 64,
    unit: 'months for which a change of the distance between a central bank’s rate and the others’ lasts, all of its fading added up',
    lagMonths: 0,
    appliesTo: 'WLD',
    locator:
      'Our calculation from BIS policy rates, end of month, January 2001 to August 2026, 33 moneys with a rate of their own, each less the mean of the others weighted by trade, and less its own mean. Default: what is left of a distance after each month, added up over seven years (19), rounded up, see the note. High: 1 / (1 - phi) with phi 0.978, corrected to 0.984 (Hahn and Kuersteiner 2002, section 3). Low: the shortest in other years, which give 15 to 19',
    confidence: 'medium',
    note: 'Of a distance 60% is left after a year, 29% after two and 15% after three. The usual shortcut, 1 / (1 - phi), takes it that the same part fades each month. That would leave 83% after a year and 56% after three, far more than there was, so it is only the high value. Its authors add that their correction falls short where a series hardly ever comes back. Taking out each money’s own mean makes the default a little too short, so we round it up. One value for all: for a single country the result depends on the year we begin with, so it would be noise. It comes from how rates moved, not from how any money or any crisis went. These are rates as the banks set them. Where a high rate only makes up for high inflation, as in Turkey, it says nothing about the value of the money, so inflation has to be taken off first.',
    sources: [from.policyRates, from.hahnKuersteinerPanel],
  }),
];
