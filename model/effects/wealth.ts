/** What studies found, or what we judge, each with its range. */
import { effect, type Effect } from '../kit/effect';
import * as from from '../sources';

export const wealth: readonly Effect[] = [
  effect({
    id: 'wealth_effect_housing',
    cause: 'house_prices',
    outcome: 'household_consumption',
    form: 'share',
    default: 0.03,
    low: 0.024,
    high: 0.072,
    unit: 'extra yearly spending per unit of extra housing wealth',
    lagMonths: 12,
    appliesTo: 'HIC',
    locator:
      'Guren, McKay, Nakamura and Steinsson NBER w24729, PDF p. 6: elasticity 0.053, about 2.4 cents of spending per dollar of housing wealth; 3.3 cents without the years before 1990; Mian, Rao and Sufi 2013 estimate 7.2 cents (as cited there); PDF p. 21: Aladangady 2017, 4.7 cents for owners and zero for renters, about 3.1 overall. Slačálek 2009 abstract: strong where mortgage markets are developed, barely any elsewhere',
    confidence: 'medium',
    note: 'When homes lose 100 of value, their owners spend about 3 less a year. US estimates; Slačálek finds the effect strong in countries where people can borrow against their homes and weak elsewhere, so the default is too high for most of continental Europe and poorer countries. The literature disagrees on size by a factor of three.',
    sources: [from.gurenMckayNakamuraSteinsson2018, from.slacalek2009],
  }),
  effect({
    id: 'wealth_effect_stocks',
    cause: 'share_prices',
    outcome: 'household_consumption',
    form: 'share',
    default: 0.032,
    low: 0.01,
    high: 0.05,
    unit: 'extra yearly spending per unit of extra share wealth',
    lagMonths: 12,
    appliesTo: 'HIC',
    locator:
      'Chodorow-Reich, Nenov and Simsek abstract: marginal propensity to consume of 3.2 cents per year per dollar of stock wealth; a 20% rise in share prices raises the wage bill by at least 1.7% after two years. Slačálek 2009 abstract: long-run propensity out of total wealth about 5 cents on average, 4 to 6 in market-based economies, barely any reaction elsewhere',
    confidence: 'medium',
    note: "When shares lose 100 of value, their owners spend about 3 less a year. Since shares are held mostly by the richest (see equity_share_by_band), the cut falls mostly on what they buy. High 0.05 is Slačálek's average for all wealth; low 0.01 is ours from his finding that spending barely reacts outside market-based economies.",
    sources: [from.chodorowReichNenovSimsek2021, from.slacalek2009],
  }),
];
