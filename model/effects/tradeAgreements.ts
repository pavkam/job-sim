/** What studies found, or what we judge, each with its range. */
import { effect, type Effect } from '../kit/effect';
import * as from from '../sources';

export const tradeAgreements: readonly Effect[] = [
  effect({
    id: 'agreement_use',
    cause: 'trade_agreement',
    outcome: 'imports_at_lower_customs',
    form: 'share',
    default: 0.77,
    low: 0.75,
    high: 0.88,
    unit: 'share of the goods that could come in at the lower customs of an agreement and do',
    lagMonths: 0,
    appliesTo: 'WLD',
    locator:
      'World Trade Organization, imports of 2022: "17 per cent benefited from PTAs", "5 per cent of MFN dutiable trade was potentially eligible for preferential tariffs but did not utilize them". United Kingdom, 2024: "87.8% of goods imported into the UK made use of preferences where one was available"',
    confidence: 'medium',
    note: "One number for the whole world, not the country's own: 17 of 22 percent of world imports. The low is what the rounding of the two shares allows, the high is the United Kingdom, one of the few that count it. The rest pays the full customs, because papers that prove where a thing was made cost money. In the American rates of the facts this is already inside, as they are customs that were really counted. The rates of the World Bank assume that everybody uses the agreement.",
    sources: [from.wtoPreferenceUse, from.ukPreferenceUse],
  }),
];
