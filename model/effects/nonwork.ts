/** What studies found, or what we judge, each with its range. */
import { effect, type Effect } from '../kit/effect';
import * as from from '../sources';

export const nonwork: readonly Effect[] = [
  effect({
    id: 'nonwork_time_value',
    cause: 'time_without_work',
    outcome: 'personal_income',
    form: 'share',
    default: 0.6,
    low: 0.4,
    high: 1,
    unit: 'share of the pay before tax in a full-time job that the same person could get, without any benefit',
    lagMonths: 0,
    appliesTo: 'WLD',
    locator:
      'Mas and Pallais: 0.58 (s.e. 0.04) for unemployed applicants, section 1 and Table 3, 0.61 (0.03) in a national survey, Table 6; Agness and others: 60% of the market wage, bounds 40-100%, section 1; Chodorow-Reich and Karabarbounis, Table 4; Hall and Milgrom, equation (21)',
    confidence: 'medium',
    note: 'What rest, care and work at home are worth to a person against a full-time job. Two field experiments with real choices agree: job applicants in the USA 0.58, farming households in western Kenya 0.60. Low and high are the bounds in Kenya: "choices bound the average value of time at 40–100% of the market wage". The high end is a bound, not a likely average: at 1 nobody gains from a job at the usual pay. Benefits are not in it and must be added: "To the extent that few of our job-seekers are receiving unemployment insurance (UI) benefits, our estimates also do not include reductions in these benefits". Pay before tax: "Applying an effective tax rate of 0.2 increases z by" 25%, so against pay after tax the same value is a larger share. The published version puts it at "60 percent of after-tax marginal product, and 72 percent when including fixed costs of employment and child-care costs"; commuting and child care are not in our number. Models that infer it instead of measuring it give 0.29 to 0.65 of what a worker makes before tax (Chodorow-Reich and Karabarbounis, without benefits) and 0.46 (Hall and Milgrom, 0.71 less 0.25 for benefits). Two countries only: phone and data entry jobs, mostly women, in one, casual farm work in the other. No crisis and no country\'s informal work was used to choose it.',
    sources: [
      from.masPallais2019,
      from.agnessAndOthers2022,
      from.chodorowReichKarabarbounis2016,
      from.hallMilgrom2008,
    ],
  }),
];
