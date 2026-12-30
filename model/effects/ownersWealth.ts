/** What studies found, or what we judge, each with its range. */
import { effect, type Effect } from '../kit/effect';
import * as from from '../sources';

export const ownersWealth: readonly Effect[] = [
  effect({
    id: 'owners_patience',
    cause: 'time',
    outcome: 'owners_spending',
    form: 'share',
    default: 0.04,
    low: 0.0065,
    high: 0.33,
    unit: 'share a year by which people value next year less than this one',
    lagMonths: 0,
    appliesTo: 'WLD',
    locator:
      'Smets and Wouters 2003, PDF p. 23: the discount factor is set to 0.99 a quarter, "which implies an annual steady state real interest rate of 4%". Low: Smets and Wouters 2007, PDF p. 20, estimated for the United States, "0.65% on an annual basis". High: Matousek, Havranek and Irsova, abstract: the mean of experiments, corrected for publication bias, is 0.33 a year',
    confidence: 'low',
    note: 'A behaviour number that theory leaves open, one for all countries. Without growth, as in a run without a shock, patience has to equal the lasting real return, or owners would save or spend without end; that is why the default is 4%. The low end comes from a model with growth, which explains a part of the return. The high end comes from small sums over short times. With log utility it is also the share of their wealth that owners spend a year. Studies of spending from share prices test it and do not set it: 3.2 cents a year in the United States (Chodorow-Reich, Nenov and Simsek), 2.8 cents for the richest twentieth in Sweden (Di Maggio, Kermani and Majlesi).',
    sources: [from.smetsWouters2003, from.smetsWouters2007, from.matousekHavranekIrsova],
  }),
];
