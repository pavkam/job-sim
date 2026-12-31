/** What studies found, or what we judge, each with its range. */
import { effect, type Effect } from '../kit/effect';
import * as from from '../sources';

export const hiringCosts: readonly Effect[] = [
  effect({
    id: 'hiring_cost_trained',
    cause: 'hiring',
    outcome: 'company_costs',
    form: 'level',
    default: 3.6,
    low: 1.2,
    high: 5.5,
    unit: 'months of pay that it costs to fill one job for somebody with a trade or a diploma',
    lagMonths: 0,
    appliesTo: 'HIC',
    locator:
      'Aepli and others 2024, tables 2 and 3 (total hiring costs, monthly gross wage); Blatter and others 2012, abstract; Dube and others 2010, page 2 and table 3',
    confidence: 'medium',
    note: 'Studies disagree by three times. Germany and Switzerland asked firms about all steps and count the output lost while somebody new learns: 8 averages of 2.9 to 4.3 months (our division of the total hiring costs by the monthly wage), 3.6 in the middle. Blatter and others: 10 to 17 weeks of wages, and up to 24 weeks for one more hire, which is our high. California asked managers for the cost of replacing one: for professionals and managers about 1.2 months, our low. That is our estimate: 9% of a year of average pay, their table by level, and our own facts on pay by occupation. Many people out of work make it cheaper',
    sources: [from.aepli2024, from.blatter2012, from.dube2010],
  }),
  effect({
    id: 'hiring_cost_simple',
    cause: 'hiring',
    outcome: 'company_costs',
    form: 'level',
    default: 0.7,
    low: 0.2,
    high: 2,
    unit: 'months of pay that it costs to fill one job that is learned on the spot',
    lagMonths: 0,
    appliesTo: 'HIC',
    locator: 'Dube and others 2010, page 2, figure 4 and table 3',
    confidence: 'low',
    note: 'Our estimate from one survey in California in 2003 and 2008. Replacing a worker costs 9% of a year of average pay, and blue-collar workers cost 48% of the average in dollars while they earn 78% of it by our facts: 0.7 months. Low: the firm in the middle pays only a third of the average firm. High: three times the default, because the European method gives three times as much for trained work. Case studies of simple jobs in the USA name 16% of a year of pay (1.9 months), but they count lost sales too. No study of care homes was found that we could read',
    sources: [from.dube2010, from.aepli2024],
  }),
];
