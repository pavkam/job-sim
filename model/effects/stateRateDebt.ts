/** What studies found, or what we judge, each with its range. */
import { effect, type Effect } from '../kit/effect';
import * as from from '../sources';

export const stateRateDebt: readonly Effect[] = [
  effect({
    id: 'state_rate_debt_own_money',
    cause: 'public_debt',
    outcome: 'government_bond_yield',
    form: 'points',
    default: 0.0105,
    low: 0,
    high: 0.03,
    unit: 'percentage points on the ten-year rate that the state pays, for each further percent of GDP that it owes',
    lagMonths: 0,
    appliesTo: 'WLD',
    locator:
      'De Grauwe and Ji, table 2, stand-alone countries, column 1: 0.0105 with a standard error of 0.0080; table 4, after the crisis of 2008: 0.0245. Plante, Richter and Zubairy, abstract: "We find that a 1 percentage point increase in the debt-to-GDP ratio raises the 5-year-ahead, 5-year Treasury rate by about 3 basis points"',
    confidence: 'low',
    note: 'For a state that owes in money its own central bank issues ("countries that issue debt in their own currency"). It can always pay, so lenders ask for little more. The default can\'t be told from zero in the study, therefore the low value is 0. High: the USA, where 1% of GDP more debt raises the whole long rate by about 0.03 points; the study of rich countries looks only at the gap to a safe bond, so the two do not measure quite the same. The cost of this debt can show in rising prices instead of in the rate.',
    sources: [from.deGrauweJi2013, from.plante2025],
  }),
  effect({
    id: 'state_rate_debt_other_money',
    cause: 'public_debt',
    outcome: 'government_bond_yield',
    form: 'points',
    default: 0.0744,
    low: 0.03,
    high: 0.1157,
    unit: 'percentage points on the ten-year rate that the state pays, for each further percent of GDP that it owes',
    lagMonths: 0,
    appliesTo: 'WLD',
    locator:
      'De Grauwe and Ji, table 1, countries of the euro area, column 1: 0.0744 with a standard error of 0.0133; table 3: 0.0034 before the crisis of 2008 and 0.1157 after it. Pamies, Carnot and Patarau, results: "an additional one percent of GDP of debt increases the spread by around 3 basis points"',
    confidence: 'low',
    note: "For a state that owes in money it can't issue: a member of the euro area, or one that owes in dollars. Seven times as much as with its own money, in the same study with the same method. The years are 2000 to 2011, so the debt crisis of the euro weighs heavily in it. Low: euro area 2000 to 2019, with the years in which the European Central Bank stood behind the bonds. It fits members of the euro area best today. The same study finds up to twice as much where debt is already high. Before 2008 lenders asked for almost nothing more, so this can change suddenly. Not measured on poorer countries that owe in dollars: there it may be more.",
    sources: [from.deGrauweJi2013, from.pamies2021],
  }),
];
