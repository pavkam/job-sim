/** What studies found, or what we judge, each with its range. */
import { effect, type Effect } from '../kit/effect';
import * as from from '../sources';

export const tourism: readonly Effect[] = [
  effect({
    id: 'tourism_income_elasticity',
    cause: 'gdp_change',
    outcome: 'tourism_spending_abroad_share_gdp',
    form: 'elasticity',
    default: 1.5,
    low: 1,
    high: 2.85,
    unit: "percent change in what a country's people spend on travel abroad per 1 percent change in their income",
    lagMonths: 0,
    appliesTo: 'WLD',
    locator:
      "Chen, Li, Liu and Morgan 2021, PDF p. 20 (section 3.1.2): income elasticities of outbound tourism from 19 European origins range from -26.42 to 25.13, median 2.85, mean 3.78, 16 of 19 medians above 1; p. 21 (3.1.3): Scotland's nine top source markets median 1.32, mean 2.60; Mohammed 2019 abstract: 1.476 to 1.783 for Australia, Canada, Japan and the USA; Nemec Rudež 2018 p. 2: Crouch 1995 found about 70 of the estimates above 1 and 5 negative, and Peng et al. find higher values for arrivals than for spending",
    confidence: 'medium',
    note: "Nearly every review finds travel abroad to be a luxury: spending moves more than income. How much more is unsettled: single estimates scatter from below -20 to above 25 and depend on the model, the pair of countries and whether trips or money are counted. Default 1.5 is near the four-country estimate and the median for Scotland's markets; high 2.85 is the European median. Nemec Rudež (p. 1) and others report that the elasticity has fallen over the decades, and Stråle 2021 (abstract) finds it highest for households that travel least. Peng et al. 2015 is the main meta-analysis, but only its abstract, which gives no numbers, could be opened. Many of the estimates Chen et al. collect are for arrivals or nights, not money, and Nemec Rudez p. 2 (citing Peng et al.) says arrivals give higher elasticities than spending, so the high of 2.85 may overstate.",
    sources: [
      from.chenLiLiuMorgan2021,
      from.mohammed2019,
      from.nemecRudez2018,
      from.pengSongCrouchWitt2015,
    ],
  }),
];
