/** Months of pay that the law gives a worker in a layoff: what it was in past crises. */
import { check, every, type Check } from '../kit/check';
import { past, type Then } from '../kit/past';
import * as method from '../methods';
import * as from from '../sources';

export const numbers: readonly Then[] = [
  ...past(
    'measured',
    from.wbEmployingWorkers,
    'Panel 2003-2019, EW2015, Brazil São Paulo, Severance pay for redundancy dismissal, 1 year of tenure: 1.66 weeks',
    { note: 'Months of pay that the law gives a worker in a layoff', method: method.weeksToMonths },
  ).of({ BRA: { '2014.y1': 0.384 } }),
  ...past(
    'measured',
    from.wbEmployingWorkers,
    'Panel 2003-2019, EW2015, Brazil São Paulo, Severance pay for redundancy dismissal, {a} years of tenure: {b} weeks',
    { note: 'Months of pay that the law gives a worker in a layoff', method: method.weeksToMonths },
  ).with(['a', 'b'], { BRA: { '2014.y5': [1.92, 5, 8.32], '2014.y10': [3.84, 10, 16.64] } }),
  ...past(
    'measured',
    from.wbEmployingWorkers,
    'Panel 2003-2019, EW2009, Germany, Severance pay for redundancy dismissal, 1 year of tenure: 2.17 weeks',
    { note: 'Months of pay that the law gives a worker in a layoff', method: method.weeksToMonths },
  ).of({ DEU: { '2008.y1': 0.5 } }),
  ...past(
    'measured',
    from.wbEmployingWorkers,
    'Panel 2003-2019, EW2009, Germany, Severance pay for redundancy dismissal, {a} years of tenure: {b} weeks',
    { note: 'Months of pay that the law gives a worker in a layoff', method: method.weeksToMonths },
  ).with(['a', 'b'], { DEU: { '2008.y5': [2.5, 5, 10.83], '2008.y10': [5, 10, 21.67] } }),
  ...past(
    'measured',
    from.wbEmployingWorkers,
    'Panel 2003-2019, EW2008, Spain, Severance pay for redundancy dismissal, 1 year of tenure: 2.86 weeks',
    { note: 'Months of pay that the law gives a worker in a layoff', method: method.weeksToMonths },
  ).of({ ESP: { '2007.y1': 0.6593 } }),
  ...past(
    'measured',
    from.wbEmployingWorkers,
    'Panel 2003-2019, EW2008, Spain, Severance pay for redundancy dismissal, {a} years of tenure: {b} weeks',
    { note: 'Months of pay that the law gives a worker in a layoff', method: method.weeksToMonths },
  ).with(['a', 'b'], { ESP: { '2007.y5': [3.297, 5, 14.29], '2007.y10': [6.593, 10, 28.57] } }),
  ...past(
    'measured',
    from.wbEmployingWorkers,
    'Panel 2003-2019, EW2009, Greece, Severance pay for redundancy dismissal, 1 year of tenure: 24 weeks',
    { note: 'Months of pay that the law gives a worker in a layoff', method: method.weeksToMonths },
  ).of({ GRC: { '2008.y1': 5.538 } }),
  ...past(
    'measured',
    from.wbEmployingWorkers,
    'Panel 2003-2019, EW2009, Greece, Severance pay for redundancy dismissal, {a} years of tenure: 24 weeks',
    { note: 'Months of pay that the law gives a worker in a layoff', method: method.weeksToMonths },
  ).with(['a'], { GRC: { '2008.y5': [5.538, 5], '2008.y10': [5.538, 10] } }),
  ...past(
    'measured',
    from.wbEmployingWorkers,
    'Panel 2003-2019, EW2017, Saudi Arabia, Severance pay for redundancy dismissal, 1 year of tenure: 2.17 weeks',
    { note: 'Months of pay that the law gives a worker in a layoff', method: method.weeksToMonths },
  ).of({ SAU: { '2016.y1': 0.5 } }),
  ...past(
    'measured',
    from.wbEmployingWorkers,
    'Panel 2003-2019, EW2017, Saudi Arabia, Severance pay for redundancy dismissal, {a} years of tenure: {b} weeks',
    { note: 'Months of pay that the law gives a worker in a layoff', method: method.weeksToMonths },
  ).with(['a', 'b'], { SAU: { '2016.y5': [2.5, 5, 10.83], '2016.y10': [7.5, 10, 32.5] } }),
  ...past(
    'measured',
    from.wbEmployingWorkers,
    'Panel 2003-2019, EW2008, United States New York City, Severance pay for redundancy dismissal, 1 year of tenure: 0 weeks',
    { note: 'Months of pay that the law gives a worker in a layoff', method: method.weeksToMonths },
  ).of({ USA: { '2007.y1': 0 } }),
  ...past(
    'measured',
    from.wbEmployingWorkers,
    'Panel 2003-2019, EW2008, United States New York City, Severance pay for redundancy dismissal, {a} years of tenure: 0 weeks',
    { note: 'Months of pay that the law gives a worker in a layoff', method: method.weeksToMonths },
  ).with(['a'], { USA: { '2007.y5': [0, 5], '2007.y10': [0, 10] } }),
];
export const checks: readonly Check[] = [
  check(
    'range',
    'agrees',
    'researcher-1',
    '2026-12-30',
    'From 0 to 60 months; no second source for this year',
  )
    .own()
    .of({ 'BRA DEU ESP GRC SAU USA': every(3) }),
];
