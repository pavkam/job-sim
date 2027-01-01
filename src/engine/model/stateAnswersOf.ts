/**
 * What the state's answer (stateAnswers.ts) takes from the facts of a country: how soon its law makes it close its books, whether that law
 * counts interest, and how fast its GDP grows under its debt. Nothing is filled in here. A country that lacks a fact can't turn the rule
 * on. See docs/model/state-answers.md.
 */
import { factOf, type Country, type FactKey } from '../../contract';
import { YEARS_TO_CLOSE, type Closes } from './parts/ends';
import type { StateLaw } from './stateAnswers';

const NEEDS = ['trend_growth_real', 'inflation_expected', 'slump_months'] as const;

/** What this country lacks, in facts or in rules of ours. Empty where the rule can be turned on. */
export function stateAnswersLack(country: Country, fundKnown = false): string[] {
  const facts = NEEDS.filter(id => factOf(country, id) === undefined);
  // Without a linked market and known fund a state would cut what its fund pays.
  const fund =
    !fundKnown &&
    Object.keys(country.facts).some(
      key => key.startsWith('swf_in_rule:') && key !== 'swf_in_rule:none',
    );
  return [...facts, ...(fund ? ['what its fund pays'] : [])];
}

export interface StateAnswersHere {
  readonly law: StateLaw;
  readonly closingYears: number;
  readonly learnMonths: number;
  /** How fast GDP grows here without the shock, after prices, a share a year. */
  readonly grows: number;
}

/** Undefined where something is missing. */
export function stateAnswersOf(
  country: Country,
  closes: Closes,
  fundKnown = false,
): StateAnswersHere | undefined {
  if (stateAnswersLack(country, fundKnown).length > 0) {
    return undefined;
  }
  const value = (id: (typeof NEEDS)[number]): number => factOf(country, id)!.value;
  const plan = (key: FactKey): number | undefined => country.facts[key]?.value;
  // The union of a country may set the plan. Such a plan counts spending without interest, so less interest gives room with the next one.
  const byLaw = plan(
    closes === 'soon' ? 'budget_rule_years:union|plan' : 'budget_rule_years:union|plan_longest',
  );
  // A limit on how fast spending grows leaves interest out for good.
  const growth = Object.keys(country.facts).some(key => key.startsWith('spending_growth_limit'));
  const law: StateLaw =
    byLaw === undefined
      ? growth
        ? { interestCountsAfterYears: Infinity }
        : {}
      : { interestCountsAfterYears: byLaw };
  return {
    law,
    closingYears: byLaw ?? YEARS_TO_CLOSE[closes],
    learnMonths: value('slump_months'),
    grows: value('trend_growth_real'),
  };
}
