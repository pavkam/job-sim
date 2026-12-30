/** What studies found, or what we judge, each with its range. */
import { effect, type Effect } from '../kit/effect';
import * as from from '../sources';

export const centralBankStrain: readonly Effect[] = [
  effect({
    id: 'rate_cut_bank_strain',
    cause: 'bank_strain',
    outcome: 'policy_rate',
    form: 'points',
    default: -0.75,
    low: -0.5,
    high: -2.5,
    unit: 'points by which the central bank holds its rate below its usual rule while banks are under strain',
    lagMonths: 0,
    appliesTo: 'target',
    locator:
      'Abstract: "central banks often change policy rates, mainly decreasing them in the face of high ﬁnancial stress"; section 4: "all central banks except the Bank of England maintain policy rates at approximately 50–100 basis points lower compared to the counterfactual policy of no reaction to ﬁnancial stress"; the Bank of England "approximately three times stronger (i.e., 250 basis points)". USA, UK, Australia, Canada and Sweden, 1975-2010, IMF financial stress index',
    confidence: 'medium',
    note: 'In 2008-2009 central banks cut 0.5 to 1 point more than prices and jobs alone called for, 2.5 points in the United Kingdom: 10-30% of their cuts, half in the UK. Five rich countries with their own currency only. The model has no stress index, so bank strain stands for it: banks holding back because bad loans are past credit_threshold.',
    sources: [from.baxa2013],
  }),
  effect({
    id: 'loan_spread_bad_loans',
    cause: 'bad_loans',
    outcome: 'loan_spread',
    form: 'slope',
    default: 0.004,
    low: 0,
    high: 0.033,
    unit: 'points that the rate on new home loans rises above the policy rate per point of bad loans',
    lagMonths: 0,
    appliesTo: 'WLD',
    locator:
      'Ours: 159 years of 11 euro countries, 2010-2025: cost of borrowing for house purchase (MIR A2C.AM.R.A.2250) minus the ECB main refinancing rate, yearly mean, on bad loans (FB.AST.NPER.ZS), country and year means taken out; high is the 95th of 2000 draws of countries',
    confidence: 'medium',
    note: 'Almost nothing: Greece with bad loans above 30% paid about what Germany paid over the same ECB rate. Spreads did widen everywhere in 2009, by about 2 points, because loan rates follow cuts slowly; that is loan_rate_pass_through, so it must not be added here. For loans to companies the gap between countries was larger, which this does not measure.',
    sources: [from.ecbMirCcob, from.ecbKeyRatesMro, from.wbNplGdp],
  }),
];
