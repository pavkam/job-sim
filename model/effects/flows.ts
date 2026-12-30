/** What studies found, or what we judge, each with its range. */
import { effect, type Effect } from '../kit/effect';
import * as from from '../sources';

export const flows: readonly Effect[] = [
  effect({
    id: 'remittance_host_income',
    cause: 'host_gdp_change',
    outcome: 'remittances_in_share_gdp',
    form: 'elasticity',
    default: 0.9,
    low: 0,
    high: 1.5,
    unit: 'percent change in remittances per 1 percent change in the income of the countries where the migrants work',
    lagMonths: 0,
    appliesTo: 'LMC|LIC|UMC',
    locator:
      'Ours (method m_remittances_2009): WDI BX.TRF.PWKR.CD.DT for low and middle income (LMY) 2008-2009, -3.1%, against WDI NY.GDP.MKTP.KD.ZG high income 2009, -3.36%. Frankel 2009, Table 1 (PDF p. 19) and text (PDF p. 9): every 1% rise in host-country income goes with about 60% more remittances in a cross-section of 2005, which he calls enormous; footnote 23 (PDF p. 10): in the panel with income the countercyclicality does not show',
    confidence: 'low',
    note: "When the countries where migrants work lose 1% of income, the money they send home falls by about 1%. One episode and one cross-section that disagree by a factor of sixty; low 0 is Frankel's panel, high 1.5 is ours. Remittances also rise when the home country is hit (Frankel abstract), which this row leaves out. Frankel's 60 is not in our unit: his regressor is the difference in cyclical position, host minus origin (log real GDP over trend), not the host's income growth.",
    sources: [from.worldBank, from.frankel2009],
  }),
  effect({
    id: 'capital_retrenchment',
    cause: 'global_crisis',
    outcome: 'capital_flows',
    form: 'note',
    default: 0,
    low: 0,
    high: 0,
    unit: 'no number yet: in a crisis foreigners pull money out and residents bring theirs home, so gross flows shrink on both sides',
    lagMonths: 0,
    appliesTo: 'WLD',
    locator:
      'Broner, Didier, Erce and Schmukler abstract: during crises, especially severe ones, both capital inflows by foreigners and outflows by residents fall; Milesi-Ferretti and Tille abstract: the 2008 retrenchment was hardest for bank flows, shorter for emerging economies, and larger where countries were more financially integrated',
    confidence: 'high',
    note: 'The direction is well documented: residents bringing money home offsets part of the foreign pull-out. Sizes differ by kind of flow and country, so none is given.',
    sources: [from.bronerDidierErceSchmukler2013, from.milesiFerrettiTille2011],
  }),
];
