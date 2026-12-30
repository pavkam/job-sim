/** Months between being told and the end of the job in a layoff, as the law asks: what it was in past crises. */
import { check, every, type Check } from '../kit/check';
import { past, type Then } from '../kit/past';
import * as method from '../methods';
import * as from from '../sources';

export const numbers: readonly Then[] = [
  ...past(
    'measured',
    from.wbEmployingWorkers,
    'Panel 2003-2019, EW2009, Greece, Notice period for redundancy dismissal, 1 year of tenure: 0 weeks',
    {
      note: 'Months between being told and the end of the job, as the law asks',
      method: method.weeksToMonths,
    },
  ).of({ GRC: { '2008.y1': 0 } }),
  ...past(
    'measured',
    from.wbEmployingWorkers,
    'Panel 2003-2019, EW2009, Greece, Notice period for redundancy dismissal, {a} years of tenure: 0 weeks',
    {
      note: 'Months between being told and the end of the job, as the law asks',
      method: method.weeksToMonths,
    },
  ).with(['a'], { GRC: { '2008.y5': [0, 5], '2008.y10': [0, 10] } }),
  ...past(
    'measured',
    from.wbEmployingWorkers,
    'Panel 2003-2019, EW2008, Spain, Notice period for redundancy dismissal, 1 year of tenure: 4.29 weeks',
    {
      note: 'Months between being told and the end of the job, as the law asks',
      method: method.weeksToMonths,
    },
  ).of({ ESP: { '2007.y1': 0.989 } }),
  ...past(
    'measured',
    from.wbEmployingWorkers,
    'Panel 2003-2019, EW2008, Spain, Notice period for redundancy dismissal, {a} years of tenure: 4.29 weeks',
    {
      note: 'Months between being told and the end of the job, as the law asks',
      method: method.weeksToMonths,
    },
  ).with(['a'], { ESP: { '2007.y5': [0.989, 5], '2007.y10': [0.989, 10] } }),
  ...past(
    'measured',
    from.wbEmployingWorkers,
    'Panel 2003-2019, EW2009, Germany, Notice period for redundancy dismissal, 1 year of tenure: 4 weeks',
    {
      note: 'Months between being told and the end of the job, as the law asks',
      method: method.weeksToMonths,
    },
  ).of({ DEU: { '2008.y1': 0.9231 } }),
  ...past(
    'measured',
    from.wbEmployingWorkers,
    'Panel 2003-2019, EW2009, Germany, Notice period for redundancy dismissal, {a} years of tenure: {b} weeks',
    {
      note: 'Months between being told and the end of the job, as the law asks',
      method: method.weeksToMonths,
    },
  ).with(['a', 'b'], { DEU: { '2008.y5': [2, 5, 8.67], '2008.y10': [4, 10, 17.33] } }),
  ...past(
    'measured',
    from.wbEmployingWorkers,
    'Panel 2003-2019, EW2008, United States New York City, Notice period for redundancy dismissal, 1 year of tenure: 0 weeks',
    {
      note: 'Months between being told and the end of the job, as the law asks',
      method: method.weeksToMonths,
    },
  ).of({ USA: { '2007.y1': 0 } }),
  ...past(
    'measured',
    from.wbEmployingWorkers,
    'Panel 2003-2019, EW2008, United States New York City, Notice period for redundancy dismissal, {a} years of tenure: 0 weeks',
    {
      note: 'Months between being told and the end of the job, as the law asks',
      method: method.weeksToMonths,
    },
  ).with(['a'], { USA: { '2007.y5': [0, 5], '2007.y10': [0, 10] } }),
  ...past(
    'measured',
    from.wbEmployingWorkers,
    'Panel 2003-2019, EW2015, Brazil São Paulo, Notice period for redundancy dismissal, 1 year of tenure: 4.71 weeks',
    {
      note: 'Months between being told and the end of the job, as the law asks',
      method: method.weeksToMonths,
    },
  ).of({ BRA: { '2014.y1': 1.088 } }),
  ...past(
    'measured',
    from.wbEmployingWorkers,
    'Panel 2003-2019, EW2015, Brazil São Paulo, Notice period for redundancy dismissal, {a} years of tenure: {b} weeks',
    {
      note: 'Months between being told and the end of the job, as the law asks',
      method: method.weeksToMonths,
    },
  ).with(['a', 'b'], { BRA: { '2014.y5': [1.484, 5, 6.43], '2014.y10': [1.978, 10, 8.57] } }),
  ...past(
    'measured',
    from.wbEmployingWorkers,
    'Panel 2003-2019, EW2017, Saudi Arabia, Notice period for redundancy dismissal, 1 year of tenure: 8.57 weeks',
    {
      note: 'Months between being told and the end of the job, as the law asks',
      method: method.weeksToMonths,
    },
  ).of({ SAU: { '2016.y1': 1.978 } }),
  ...past(
    'measured',
    from.wbEmployingWorkers,
    'Panel 2003-2019, EW2017, Saudi Arabia, Notice period for redundancy dismissal, {a} years of tenure: 8.57 weeks',
    {
      note: 'Months between being told and the end of the job, as the law asks',
      method: method.weeksToMonths,
    },
  ).with(['a'], { SAU: { '2016.y5': [1.978, 5], '2016.y10': [1.978, 10] } }),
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
    .of({ 'GRC ESP DEU USA BRA SAU': every(3) }),
];
