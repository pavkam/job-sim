/** What studies found, or what we judge, each with its range. */
import { effect, type Effect } from '../kit/effect';
import * as from from '../sources';

export const bondPremium: readonly Effect[] = [
  effect({
    id: 'bond_extra_currency_union',
    cause: 'public_debt',
    outcome: 'bond_rate_new_long',
    form: 'linear',
    default: 0.0227,
    low: 0.0135,
    high: 0.0318,
    unit: 'points of the rate on new 10-year government debt for each point of public debt to GDP, on top of bond_rate_per_debt',
    lagMonths: 12,
    appliesTo: 'WLD',
    locator:
      "Dell'Erba, Hausmann and Panizza 2013, Table 3, column 3: Debt to GDP * Euro 2.267 basis points (s.e. 0.458); range two standard errors",
    confidence: 'low',
    note: 'What lenders ask more for fear of not being paid, when a state has no central bank of its own. 15 rich countries, 1993 to 2012, without Greece and Portugal. With their own money the same table has 0.305 (s.e. 0.166), nearly nothing. In calm years the euro countries stood at 1.4 basis points a point of debt, after 2008 at 2.9 (column 5). The study is a correlation over the years of the euro crisis, before the ECB promised to buy bonds, so it may be less today. It saw the euro only: for the CFA francs and the East Caribbean dollar it is our reading by the same reason. A small part is counted twice, since the study behind bond_rate_per_debt has euro countries in it.',
    sources: [from.dellErbaHausmannPanizza2013],
  }),
  effect({
    id: 'bond_extra_foreign_money',
    cause: 'public_debt',
    outcome: 'bond_rate_new_long',
    form: 'linear',
    default: 0.0635,
    low: 0.0211,
    high: 0.1059,
    unit: 'points of the rate on new 10-year government debt for each point of public debt to GDP, times the share of the debt owed abroad in foreign money, on top of bond_rate_per_debt',
    lagMonths: 12,
    appliesTo: 'WLD',
    locator:
      "Dell'Erba, Hausmann and Panizza 2013, Table 6, column 6: SH_EDOS * Debt to GDP 6.348 basis points (s.e. 2.119); range two standard errors",
    confidence: 'low',
    note: "What lenders ask more when the state owes in money that it can't make. 26 emerging countries, 1993 to 2012. The more of the debt is owed abroad in foreign money, the more each further point of debt costs; the share owed abroad in the country's own money did not matter. With none in foreign money the study has 1.355 basis points (s.e. 0.970), which can't be told apart from 0, so we leave it out. For a state that uses the money of another country, such as Ecuador, Panama or El Salvador, all debt counts as foreign money, by reason and not from the study. For a fixed exchange rate no study that we opened gives a number. The study counts all debt. Hadzi-Vaskov and Ricci (IMF Working Paper 16/246, abstract) find that in emerging countries what the state owns lowers the premium about as much as debt raises it.",
    sources: [from.dellErbaHausmannPanizza2013],
  }),
];
