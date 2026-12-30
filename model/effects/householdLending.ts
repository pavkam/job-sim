/** What studies found, or what we judge, each with its range. */
import { effect, type Effect } from '../kit/effect';
import * as from from '../sources';

export const householdLending: readonly Effect[] = [
  effect({
    id: 'household_lending_tightening',
    cause: 'bad_loans',
    outcome: 'household_lending_standards',
    form: 'slope',
    default: 1.39,
    low: 1.23,
    high: 2.07,
    unit: 'points of net tightening of standards for home loans per point a year by which bad loans rise',
    lagMonths: 0,
    appliesTo: 'WLD',
    locator:
      'Ours: 132 years of 8 euro countries and the United States, 2006-2024, net share of banks tightening (ECB BLS FNET, SLOOS prime or GSE home loans), yearly mean, on the change of bad loans (FB.AST.NPER.ZS), country means taken out; middle half of 2000 draws of countries',
    confidence: 'low',
    note: 'Banks tighten while bad loans are rising, not because they are high: once they stop rising, standards ease again. In 2008 banks tightened by 30 to 90 points before bad loans rose, because they could not borrow themselves; bad loans alone miss that.',
    sources: [from.ecbBls, from.fedSloos, from.wbNplGdp],
  }),
  effect({
    id: 'household_credit_supply',
    cause: 'household_lending_standards',
    outcome: 'household_credit',
    form: 'slope',
    default: 0.043,
    low: 0,
    high: 0.086,
    unit: 'points of yearly growth of household credit lost per point of net tightening, summed over the year and the two after',
    lagMonths: 0,
    appliesTo: 'WLD',
    locator:
      'Ours: 152 years of 8 euro countries, 2006-2024, growth of credit to households (BIS WS_TC, Q4 to Q4) on net tightening of standards for home loans this year and the two before, with the demand the banks report (BLS B3.ZZ.D.FNET) held fixed; Ciccarelli, Maddaloni and Peydro (ECB WP 1228) abstract: "For household loans the demand channel is the strongest"',
    confidence: 'low',
    note: 'Banks that tighten by 50 points for a year take about 2.14 points off the yearly growth of household loans. It is small: most of the fall of household credit in a slump is households who borrow less and pay back (household_net_repayment_slump), as Ciccarelli and others find. Weak: without Ireland it falls to about zero, without Spain it doubles. Count it once: it is the bank part of the fall of new borrowing.',
    sources: [from.ecbBls, from.bisHouseholdCredit, from.ciccarelli2010],
  }),
];
