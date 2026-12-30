/** What studies found, or what we judge, each with its range. */
import { effect, type Effect } from '../kit/effect';
import * as from from '../sources';

export const fiscalReaction: readonly Effect[] = [
  effect({
    id: 'fiscal_debt_response',
    cause: 'public_debt',
    outcome: 'primary_balance',
    form: 'slope',
    default: 0.034,
    low: 0.02,
    high: 0.051,
    unit: 'points of GDP by which taxes minus spending without interest rise in a year, per point of debt to GDP',
    lagMonths: 12,
    appliesTo: 'WLD',
    locator:
      'ECB WP 2036 (euro area, 1970-2013), abstract: "The primary balance improves by about 0.03–0.05 for every 1 percentage point increase in the debt-to-GDP ratio after controlling for other relevant factors"; section 4: "the estimated FRF coefficient of interest (the response to the debt ratio) amounts to 0.034"; "The FRF coefficient almost doubles over the crisis (the estimated coefficient of the interaction term between the crisis dummy and the debt ratio is 0.022, while the coefficient of the debt variable, denoting now the response before the crisis, declines to 0.029)". Mendoza and Ostry (2008), 56 countries: "increases of 100 basis points in the debt–GDP ratio lead to an increase in the primary balance–GDP ratio of 3.8 basis points"; "the estimate of r for emerging economies is again higher than for IC (0.041 vs. 0.022 in the LDEM and LDIC groups, respectively)"',
    confidence: 'medium',
    note: 'One rule for every state, no switch at a level of debt: the higher the debt, the more the state saves each year, in slumps too, which is what makes high-debt states cut when they can least afford it. Default 0.034 (euro area, all years); 0.05 where lenders have lost trust (euro area over the crisis, IMF programmes); 0.02 for rich states with their own currency. Very high debt weakens it again ("fiscal fatigue", Ghosh et al.: "at low levels of debt there is no, or even a slightly negative relationship between the primary balance and debt"; Mendoza and Ostry: "the positive response of the primary balance to debt is much weaker in emerging market countries with debt–GDP ratios in excess of 50 percent"), which is not modelled. The cycle itself stays in state_spending_elasticity_rich and _developing: here too "while the output gap coefficient is generally positive, it is not found statistically significant".',
    sources: [from.checheritaZdarek2017, from.mendozaOstry2008],
  }),
  effect({
    id: 'fiscal_balance_persistence',
    cause: 'primary_balance',
    outcome: 'primary_balance',
    form: 'share',
    default: 0.57,
    low: 0.57,
    high: 0.72,
    unit: "share of last year's primary balance that carries over to this year",
    lagMonths: 12,
    appliesTo: 'WLD',
    locator:
      'ECB WP 2036, Table 1, lagged primary balance: "Lagged primary balance Lagged debt Output gap Current account Election dummy Crisis dummy (2008+) Base Base A Base B m1 m2 m3 m4 m5 0.566*** [0.059] 0.034*** [0.006]" (Base); 0.716 with time effects (Base A)',
    confidence: 'medium',
    note: 'States adjust gradually: about 0.43 of the gap to where debt pushes the balance is closed in a year. With 0.034 a year, debt 10 points higher ends up raising the balance by about 0.8 points of GDP.',
    sources: [from.checheritaZdarek2017],
  }),
  effect({
    id: 'fiscal_tax_share',
    cause: 'primary_balance',
    outcome: 'tax_revenue',
    form: 'share',
    default: 0.46,
    low: 0,
    high: 0.9,
    unit: 'share of a rise in the primary balance that comes from higher taxes; the rest is lower spending',
    lagMonths: 0,
    appliesTo: 'WLD',
    locator:
      'Ours: Eurostat gov_10a_main, general government, percent of GDP, 2014 against 2009, revenue (TR) and spending without interest (TE - D41PAY) in EL PT IE ES CY LV LT RO HU IT: EL +8.3/-2.2, PT +3.9/-0.4, IE +0.1/-12.1, ES +4.2/-2.9, CY +4.0/+6.2, LV +2.1/-5.8, LT -2.6/-10.3, RO +4.2/-3.8, HU +1.3/-0.2, IT +2.0/-0.5; mean revenue 2.75, mean spending -3.20',
    confidence: 'low',
    note: 'About half taxes, half spending on average, but countries differ: Greece and Portugal raised taxes most, Ireland, Latvia and Lithuania cut spending. As shares of a falling GDP these understate the cuts in money; Cyprus has bank rescue costs in 2014. No study of the split was opened (IMF pages refuse programs).',
    sources: [from.eurostatGov10aMain],
  }),
];
