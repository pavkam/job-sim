/** What studies found, or what we judge, each with its range. */
import { effect, type Effect } from '../kit/effect';
import * as from from '../sources';

export const labourCapital: readonly Effect[] = [
  effect({
    id: 'sales_expected_months',
    cause: 'sales',
    outcome: 'expected_sales',
    form: 'months',
    default: 5,
    low: 4,
    high: 7,
    unit: 'months until news about sales has reached what companies expect',
    lagMonths: 0,
    appliesTo: 'WLD',
    locator:
      'College of William and Mary Working Paper 102, sections 3.2 to 3.5. US professional forecasters renew what they know after about five months for all variables together (four without the financial ones), and after six to seven for prices. Between countries the coefficient b runs from 0.3 (Canada) to almost one (Spain), and with news renewed after 1 + b quarters (our reading of their equation) that is 4 to 6 months. Low and high: the lowest and the highest of these',
    confidence: 'low',
    note: 'Borrowed: these are people paid to forecast the economy. Nobody we found measured how fast companies see that their own sales have changed for good, and it may take longer.',
    sources: [from.coibionGorodnichenkoExpectations],
  }),
  effect({
    id: 'capital_gap_months',
    cause: 'capital_gap',
    outcome: 'investment',
    form: 'months',
    default: 37,
    low: 11,
    high: 346,
    unit: 'months until companies have closed most of a gap between the capital they have and the capital they need',
    lagMonths: 0,
    appliesTo: 'WLD',
    locator:
      'Groth 2005, page 20: across 34 British industries, 1970-2000, 0.72 of a gap in capital is left after a year, so the mean time is 12 / -ln(0.72) = 37 months. Low, our calculation: how long building and ordering take at least. For a building 9.5 months from the start until the average dollar is spent (US Census, Table 4, all private projects but homes completed in 2024-2025, each month counted at its middle) after 4.5 months of plans (Montgomery 2006, page 13: 1.5 to 7.5), for a machine 5.5 months from order to delivery (Meier 2020, page 22). Buildings are 63% of what companies own (the middle of 34 countries, OECD Table 9A, 2021 and later, all industries less the state): 0.63 x 14 + 0.37 x 5.5 = 11 months. Shapiro 1986, as Groth quotes it (we have not opened Shapiro), has 10. High: Summers 1981, where "the half-life of the adjustment process is close to twenty years", 240 / ln(2) = 346 months',
    confidence: 'low',
    note: 'Estimated from how industries answer to what capital costs them, not from slumps. The studies are far apart. Single firms change in bursts and at different times, so a cost measured on single firms (Reiff 2006: 0.4464) closes a gap in a few months; only many firms together are slow, and a kind of business is many firms. We looked for this number after the time to build one plant (two years, Koeva 2000) had been tried in its place, which is another thing. The low end is the shortest time possible, not how fast companies want to close the gap. Below about 35 months the model begins to swing in some countries, which no country does; the pages on companies say why.',
    sources: [
      from.grothCapitalAdjustment,
      from.summersQInvestment,
      from.censusBuildingTimes,
      from.montgomeryBuildingPlans,
      from.meierOrderTimes,
      from.oecdFixedAssets,
    ],
  }),
];
