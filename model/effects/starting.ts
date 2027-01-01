/** What studies found, or what we judge, each with its range. */
import { effect, type Effect } from '../kit/effect';
import * as from from '../sources';

export const starting: readonly Effect[] = [
  effect({
    id: 'ai_start_work_left',
    cause: 'ai',
    outcome: 'work_before_first_sale',
    form: 'ratio',
    default: 0.8,
    low: 0.45,
    high: 1,
    unit: 'part of the work before the first sale of a new business that is left with AI',
    lagMonths: 0,
    appliesTo: 'WLD',
    locator:
      'Time for the same task with AI, in trials with a control group: 0.44, 0.79, 0.79, 0.82, 0.91, 0.96, 1.19',
    confidence: 'low',
    note: 'Our judgment. Default: near the middle of seven results from six trials. Low: the trial with the largest gain. High: nothing saved; one trial even took longer. They timed single tasks of programmers and patent lawyers, not the whole way to a first sale, and nobody who can’t program. We use it as if all the work were such tasks, so the true saving is probably smaller. One trial counted tasks a week, which we turned into time.',
    sources: [
      from.copilotTrial2023,
      from.googleTrial2024,
      from.copilotCompanies2025,
      from.metrTrial2025,
      from.metrTrial2026,
      from.patentTrial2026,
    ],
  }),
];
