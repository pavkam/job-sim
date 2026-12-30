/** What studies found, or what we judge, each with its range. */
import { effect, type Effect } from '../kit/effect';
import * as from from '../sources';

export const economyCapitalCost: readonly Effect[] = [
  effect({
    id: 'machines_replace_people',
    cause: 'pay_against_capital_cost',
    outcome: 'machines_per_person',
    form: 'elasticity',
    default: 0.5,
    low: 0.3,
    high: 0.9,
    unit: '% more machines for each person when people get 1% dearer against machines',
    lagMonths: 0,
    appliesTo: 'WLD',
    locator:
      'Gechert, Havranek, Irsova and Ehrenbergerova, 3,186 estimates from 121 studies: average 0.9, without the bias of what gets published 0.5 (PDF p. 16), with the methods they think best 0.3, for whole countries 0.50 with a range of 0.18 to 0.81 (PDF p. 29). Knoblach, Rößler and Zwerschke, abstract: 0.45 to 0.87 in the long run in the United States',
    confidence: 'medium',
    note: 'A behaviour number that theory leaves open, one for all countries. It holds only for new places to work: those that stand keep their mix. That it lies below 1 is fairly sure in rich countries, where below 1 is not. Two results are above 1: 1.25 across countries and 1.11 for factories in India. Machines that can do new work are not in it',
    sources: [from.gechert2019, from.knoblach2020],
  }),
  effect({
    id: 'spending_put_off',
    cause: 'return_on_savings',
    outcome: 'household_spending',
    form: 'elasticity',
    default: 0.35,
    low: 0.06,
    high: 0.8,
    unit: '% more spending next year against this one when saving pays 1 point more',
    lagMonths: 0,
    appliesTo: 'WLD',
    locator:
      'Havranek, 2,735 estimates from 169 studies, abstract: 0.3 to 0.4 for people who own assets, zero in data on whole countries, more than 0.8 does not fit most of the evidence. Ring, wealth tax in Norway (PDF pp. 1 and 3): 0.06 to 0.12 fits, values above 0.5 do not',
    confidence: 'low',
    note: 'A behaviour number that theory leaves open, one for all countries. It holds for people who are not short of money. The default is the middle of what Havranek finds for owners of assets',
    sources: [from.havranek2015, from.ring2024],
  }),
];
