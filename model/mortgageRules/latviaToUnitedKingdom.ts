/** Limits when a home loan is made, Latvia to the United Kingdom. See docs/research/mortgage_limits_b.md. */
import { count, measured, ratio, share, years } from '../kit/number';
import * as from from '../sources';
import { rulesOf, type LimitOfLaw } from './rule';

function lva(): readonly LimitOfLaw[] {
  const AT = from.latviaLoanLimits.at('Measures in force', 2026);
  const rule = rulesOf('LVA', AT);
  return [
    rule('value', '', {
      limit: measured(share(0.9), AT),
      from: '2014-07-01',
      who: { use: 'own', guaranteed: false },
      register: ['LV.LTVR.125'],
      note: 'Counts from 100 minimum wages on.',
    }),
    rule('value', 'guaranteed', {
      limit: measured(share(0.95), AT),
      from: '2014-07-01',
      who: { use: 'own', guaranteed: true },
      register: ['LV.LTVR.125'],
    }),
    rule('value', 'rental', {
      limit: measured(share(0.7), AT),
      from: '2024-01-01',
      who: { use: 'other' },
      allowance: { share: measured(share(0.1), AT), of: 'not stated', per: 'quarter' },
      register: ['LV.LTVR.1498'],
    }),
    rule('payment', '', {
      limit: measured(share(0.4), AT),
      income: 'net',
      from: '2022-01-01',
      who: { green: false },
      allowance: { share: measured(share(0.1), AT), of: 'not stated', per: 'quarter' },
      register: ['LV.DSTI.1073'],
    }),
    rule('payment', 'green', {
      limit: measured(share(0.45), AT),
      income: 'net',
      from: '2024-01-01',
      who: { green: true },
      allowance: { share: measured(share(0.1), AT), of: 'not stated', per: 'quarter' },
      register: ['LV.DSTI.1496'],
    }),
    rule('debt', '', {
      limit: measured(ratio(6), AT),
      from: '2022-01-01',
      who: { green: false },
      register: ['LV.DETI.1074'],
    }),
    rule('debt', 'green', {
      limit: measured(ratio(8), AT),
      from: '2024-01-01',
      who: { green: true },
      register: ['LV.DETI.1497'],
    }),
    rule('term', '', {
      limit: measured(years(30), AT),
      from: '2022-01-01',
      allowance: { share: measured(share(0.1), AT), of: 'not stated', per: 'quarter' },
      register: ['LV.LMAT.1075'],
    }),
  ];
}

function lie(): readonly LimitOfLaw[] {
  const AT = from.fmaLiLending.at('Measures in force', 2026);
  const rule = rulesOf('LIE', AT);
  return [
    rule('value', '', {
      limit: measured(share(0.8), AT),
      from: '2015-02-01',
      register: ['LI.LTVR.452'],
      note: 'More only as a documented exception. Pay down to 66.6% within 15 years.',
    }),
    rule('payment', '', {
      from: '2024-07-01',
      register: ['LI.LAMO.1400'],
      unknown: ['No limit: above a third of income the loan has to be paid down faster'],
    }),
  ];
}

function ltu(): readonly LimitOfLaw[] {
  const AT = from.lithuaniaLoanLimits.at('Limits from August 2026', 2026);
  const rule = rulesOf('LTU', AT, { from: '2026-08-01' });
  return [
    rule('value', 'first', {
      limit: measured(share(0.9), AT),
      worth: 'lower of price and appraisal',
      who: {
        otherLoans: 'none',
        yearsSinceOwned: { over: measured(years(5), AT), unsure: measured(years(5), AT) },
      },
      note: 'None of the borrowers may have owned a home in the last five years.',
    }),
    rule('value', '', {
      limit: measured(share(0.85), AT),
      worth: 'lower of price and appraisal',
      who: {
        otherLoans: 'none',
        yearsSinceOwned: { under: measured(years(5), AT), unsure: measured(years(5), AT) },
      },
    }),
    rule('value', 'more than one loan', {
      limit: measured(share(0.7), AT),
      worth: 'lower of price and appraisal',
      who: { otherLoans: 'less repaid' },
    }),
    rule('value', 'others half repaid', {
      limit: measured(share(0.85), AT),
      worth: 'lower of price and appraisal',
      who: { otherLoans: 'over half repaid' },
      note: 'The rule says below 85%.',
    }),
    rule('payment', '', {
      limit: measured(share(0.5), AT),
      stress: { floor: measured(share(0.06), AT) },
    }),
    rule('term', '', { limit: measured(years(30), AT) }),
  ];
}

function lux(): readonly LimitOfLaw[] {
  const AT = from.cssfLoanQuestions.at(
    'Page 3, and the answer of November 2026 on homes to let',
    2026,
  );
  const rule = rulesOf('LUX', AT, { from: '2021-01-01', register: ['LU.LTVR.856'] });
  return [
    rule('value', 'first', { limit: measured(share(1), AT), who: { use: 'own', first: true } }),
    rule('value', 'next', {
      limit: measured(share(0.9), AT),
      who: { use: 'own', first: false },
      allowance: {
        share: measured(share(0.15), AT),
        of: 'amount lent',
        per: 'year',
        upTo: measured(share(1), AT),
      },
    }),
    rule('value', 'other before', {
      limit: measured(share(0.8), AT),
      until: '2026-12-31',
      who: { use: 'other' },
      note: 'An exception of 10% in the first text was only for a time.',
      unknown: ['Exceptions between that one and 2027'],
    }),
    rule('value', 'other', {
      limit: measured(share(0.8), AT),
      from: '2027-01-01',
      until: '2027-12-31',
      who: { use: 'other' },
      allowance: {
        share: measured(share(0.2), AT),
        of: 'amount lent',
        per: 'year',
        upTo: measured(share(0.95), AT),
        base: 'Homes to let, for offers made in 2027',
      },
    }),
    rule('value', 'other after', {
      limit: measured(share(0.8), AT),
      from: '2028-01-01',
      who: { use: 'other' },
    }),
  ];
}

function mlt(): readonly LimitOfLaw[] {
  const AT = from.esrbLoanLimits.at('BoBM, rows 122 to 125', 2026);
  const rule = rulesOf('MLT', AT, { evidence: 'register only', from: '2019-07-01' });
  return [
    rule('value', 'I', {
      limit: measured(share(0.9), AT),
      who: { use: 'own' },
      allowance: { share: measured(share(0.1), AT), of: 'amount lent', per: 'not stated' },
      register: ['MT.LTVR.651'],
      note: 'Category I, roughly a main home without another home loan.',
    }),
    rule('value', 'II', {
      limit: measured(share(0.75), AT),
      who: { use: 'other' },
      allowance: { share: measured(share(0.2), AT), of: 'amount lent', per: 'not stated' },
      register: ['MT.LTVR.651'],
    }),
    rule('payment', '', {
      limit: measured(share(0.4), AT),
      income: 'gross',
      stress: { add: [{ over: measured(years(0), AT), points: measured(share(0.015), AT) }] },
      register: ['MT.DSTI.645'],
      note: 'For persons. Companies have a test of their own.',
    }),
    rule('term', 'I', {
      limit: measured(years(40), AT),
      who: { use: 'own' },
      register: ['MT.LMAT.652'],
      note: 'Or until retirement, with exceptions.',
    }),
    rule('term', 'II', {
      limit: measured(years(25), AT),
      who: { use: 'other' },
      register: ['MT.LMAT.652'],
      note: 'Or until retirement, with exceptions.',
    }),
  ];
}

function nld(): readonly LimitOfLaw[] {
  const AT = from.nlMaxLoan.at('Maximum loan', 2026);
  const rule = rulesOf('NLD', AT);
  return [
    rule('value', '', {
      limit: measured(share(1), AT),
      from: '2018-01-01',
      register: ['NL.LTVR.141'],
      note: 'With exceptions. The 30 years of the tax rule limit no loan.',
    }),
    rule('payment', '', {
      income: 'gross',
      unknown: ['A table by income and rate, not one limit'],
    }),
  ];
}

function nor(): readonly LimitOfLaw[] {
  const AT = from.norwayLendingRules.at('Lending regulation from 2025', 2026);
  const rule = rulesOf('NOR', AT, {
    from: '2025-01-01',
    allowance: {
      share: measured(share(0.1), AT),
      of: 'amount lent',
      per: 'quarter',
      base: 'In Oslo 8%, or up to 15 million kroner',
    },
  });
  return [
    rule('value', '', {
      limit: measured(share(0.9), AT),
      register: ['NO.LTVR.1695'],
      note: 'For loans that are repaid. Revolving loans stop at 60%. Other property counts too.',
    }),
    rule('debt', '', { limit: measured(ratio(5), AT), income: 'gross', register: ['NO.DETI.891'] }),
    rule('payment', '', {
      income: 'net',
      stress: {
        add: [{ over: measured(years(0), AT), points: measured(share(0.03), AT) }],
        floor: measured(share(0.07), AT),
      },
      register: ['NO.STTE.1696'],
      unknown: ['No share of income: usual costs have to be covered'],
    }),
  ];
}

function pol(): readonly LimitOfLaw[] {
  const AT = from.esrbLoanLimits.at('BoBM, rows 153 to 156', 2026);
  const rule = rulesOf('POL', AT, { force: 'recommended', evidence: 'register only' });
  return [
    rule('value', '', {
      limit: measured(share(0.8), AT),
      from: '2017-01-01',
      who: { guaranteed: false },
      register: ['PL.LTVR.155'],
    }),
    rule('value', 'covered', {
      limit: measured(share(0.9), AT),
      from: '2017-01-01',
      who: { guaranteed: true },
      register: ['PL.LTVR.155'],
      note: 'What is above 80% is insured or backed by money or state bonds.',
    }),
    rule('payment', '', {
      from: '2014-01-01',
      register: ['PL.DSTI.152'],
      unknown: ['Each bank sets its own limit. Above 40% or 50% of income it has to take care'],
    }),
    rule('term', '', {
      limit: measured(years(35), AT),
      from: '2014-07-01',
      register: ['PL.LMAT.154'],
      note: '25 years are advised.',
    }),
  ];
}

function prt(): readonly LimitOfLaw[] {
  const AGE = from.portugalLoanTerms.at('Limits on the duration of a mortgage by age', 2026);
  const AT = from.portugalLoanLimits.at('Sections 2 and 3', 2026);
  const LIST = from.esrbLoanLimits.at('BoBM, rows 160, 161 and 163', 2026);
  const force = 'comply or explain';
  const rule = rulesOf('PRT', AT, { force, from: '2026-08-01' });
  const before = rulesOf('PRT', LIST, { force, evidence: 'register only', until: '2026-07-31' });
  const worth = 'lower of price and appraisal';
  const add = [
    { over: measured(years(0), AT), points: measured(share(0.005), AT) },
    { over: measured(years(5), AT), points: measured(share(0.01), AT) },
    { over: measured(years(10), AT), points: measured(share(0.015), AT) },
  ];
  return [
    rule('value', 'own', {
      limit: measured(share(0.9), AT),
      worth,
      who: { use: 'own' },
      note: 'A guarantee of the state for young buyers can go beyond it.',
    }),
    rule('value', 'other', { limit: measured(share(0.8), AT), worth, who: { use: 'other' } }),
    rule('payment', '', {
      limit: measured(share(0.45), AT),
      income: 'net',
      stress: { add, onlyIfMoving: true },
      allowance: { share: measured(share(0.1), AT), of: 'amount lent', per: 'year' },
    }),
    rule('term', 'young', {
      limit: measured(years(40), AGE),
      who: { age: { upTo: measured(years(35), AGE) } },
    }),
    rule('term', '', {
      limit: measured(years(35), AGE),
      who: { age: { over: measured(years(35), AGE) } },
    }),
    before('payment', 'before', {
      limit: measured(share(0.5), LIST),
      income: 'net',
      from: '2020-04-01',
      register: ['PT.DSTI.770'],
      note: 'With exceptions of 10% up to 60%, and 5% beyond.',
    }),
    before('term', 'before, to 30', {
      limit: measured(years(40), LIST),
      from: '2022-02-01',
      who: { age: { upTo: measured(years(30), LIST) } },
      register: ['PT.LMAT.1130'],
    }),
    before('term', 'before, to 35', {
      limit: measured(years(37), LIST),
      from: '2022-02-01',
      who: { age: { over: measured(years(30), LIST), upTo: measured(years(35), LIST) } },
      register: ['PT.LMAT.1130'],
    }),
    before('term', 'before, older', {
      limit: measured(years(35), LIST),
      from: '2022-02-01',
      who: { age: { over: measured(years(35), LIST) } },
      register: ['PT.LMAT.1130'],
    }),
  ];
}

function rou(): readonly LimitOfLaw[] {
  const AT = from.esrbLoanLimits.at('BoBM, rows 165, 166 and 169', 2026);
  const rule = rulesOf('ROU', AT, {
    evidence: 'register only',
    note: 'For loans in lei. Loans in foreign money have lower limits.',
  });
  return [
    rule('value', 'own', {
      limit: measured(share(0.85), AT),
      from: '2011-10-31',
      who: { use: 'own' },
      register: ['RO.LTVR.159'],
    }),
    rule('value', 'other', {
      limit: measured(share(0.75), AT),
      from: '2022-04-01',
      who: { use: 'other' },
      register: ['RO.LTVR.1209'],
      note: 'Ten points less than for an own home.',
    }),
    rule('payment', 'first', {
      limit: measured(share(0.45), AT),
      income: 'net',
      from: '2019-01-01',
      who: { first: true },
      allowance: { share: measured(share(0.15), AT), of: 'not stated', per: 'not stated' },
      register: ['RO.DSTI.551'],
    }),
    rule('payment', 'next', {
      limit: measured(share(0.4), AT),
      income: 'net',
      from: '2019-01-01',
      who: { first: false },
      allowance: { share: measured(share(0.15), AT), of: 'not stated', per: 'not stated' },
      register: ['RO.DSTI.551'],
    }),
  ];
}

function svk(): readonly LimitOfLaw[] {
  const AT = from.nbsLoanLaw.at(
    'Section 7(1–8) and the overriding transition in section 9d(1–3)',
    2026,
  );
  const WORTH = from.nbsLoanConsolidated.at(
    'Section 7(9) and (12), loans on the same property and the purchase price',
    2026,
  );
  const PAID = from.nbsPaymentLimit.at('Limit', 2026);
  const LIST = from.esrbLoanLimits.at('BoBM, row 187', 2026);
  const rule = rulesOf('SVK', AT, { from: '2027-01-01' });
  const TERM = from.nbsTermLimit.at('Limit', 2026);
  const paid = rulesOf('SVK', PAID);
  const term = rulesOf('SVK', TERM);
  const listed = rulesOf('SVK', LIST, { evidence: 'register only' });
  const upTo = measured(share(0.9), AT);
  const basis = {
    worth: 'purchase and both valuations',
    valuationAt: WORTH,
    note: 'Ordinary purchase at market prices. Use the lowest of the three valuations and deduct outstanding secured loans.',
  } as const;
  const ordinary = measured(share(0.8), AT);
  const base =
    'New secured lending by amount, excluding refinancing without an increase. Borrowers share this allowance.';
  // In the first half, section 9d(1) suspends the lower limit for later homes.
  const early = {
    share: measured(share(0.2), AT),
    of: 'amount lent',
    per: 'quarter',
    upTo,
    base,
  } as const;
  const periods = [
    {
      label: 'late',
      start: '2027-07-01',
      end: '2027-12-31',
      allowance: { ...early, share: measured(share(0.1), AT) },
    },
    {
      label: 'later',
      start: '2028-01-01',
      end: undefined,
      allowance: {
        ...early,
        share: measured(share(0.07), AT),
        per: 'half year',
        also: { share: measured(share(0.09), AT), per: 'quarter' },
      },
    },
  ] as const;
  return [
    rule('value', 'young first', {
      ...basis,
      limit: upTo,
      who: {
        homesOwned: { upTo: measured(count(0), AT) },
        kinds: ['new'],
        age: { upTo: measured(years(35), AT) },
        allAges: true,
      },
      note: 'Purchase of the first home as defined by section 7(4). Every borrower must satisfy the conditions at application. Construction requires its own valuation.',
    }),
    rule('value', 'usual, early', {
      ...basis,
      limit: ordinary,
      until: '2027-06-30',
      allowance: early,
      givesWayTo: 'SVK-value-young first',
    }),
    ...periods.flatMap(({ label, start, end, allowance }) => {
      const period = { ...basis, from: start, ...(end && { until: end }), allowance };
      const third = measured(share(0.7), AT);
      return [
        rule('value', 'usual, ' + label, {
          ...period,
          limit: ordinary,
          who: { homesOwned: { under: measured(count(2), AT) } },
          givesWayTo: 'SVK-value-young first',
        }),
        rule('value', 'third, ' + label, {
          ...period,
          limit: third,
          who: { homesOwned: { from: measured(count(2), AT) } },
          note: 'Count eligible properties across co-borrowers. Combined ownership of at least half of one home counts once.',
        }),
        rule('value', 'unverified, ' + label, {
          ...period,
          limit: third,
          who: { countUnverified: true },
          note: 'Only where the lender has failed to establish ownership. An omitted experiment input remains unknown.',
        }),
      ];
    }),
    paid('payment', '', {
      limit: measured(share(0.6), PAID),
      income: 'net after basic living costs',
      from: '2020-01-01',
      allowance: {
        share: measured(share(0.05), PAID),
        of: 'not stated',
        per: 'not stated',
        upTo: measured(share(0.7), PAID),
      },
      register: ['SK.DSTI.759'],
    }),
    listed('debt', '', {
      limit: measured(ratio(8), LIST),
      income: 'net',
      from: '2018-07-01',
      register: ['SK.DETI.517'],
      note: 'Lower for older borrowers whose loan runs into retirement.',
    }),
    term('term', '', {
      limit: measured(years(30), TERM),
      allowance: { share: measured(share(0.1), TERM), of: 'not stated', per: 'not stated' },
      unknown: ['First day'],
    }),
  ];
}

function svn(): readonly LimitOfLaw[] {
  const AT = from.bsiLoanLimits.at('Limits, and the amount from January 2027', 2026);
  const rule = rulesOf('SVN', AT);
  return [
    rule('value', 'own', {
      limit: measured(share(0.8), AT),
      force: 'recommended',
      from: '2016-09-06',
      who: { use: 'own' },
      register: ['SI.LTVR.328'],
    }),
    rule('value', 'other', {
      limit: measured(share(0.7), AT),
      force: 'recommended',
      from: '2022-07-01',
      who: { use: 'other' },
      register: ['SI.LTVR.1121'],
    }),
    rule('payment', '', {
      limit: measured(share(0.5), AT),
      from: '2023-07-01',
      allowance: {
        share: measured(share(0.03), AT),
        of: 'not stated',
        per: 'not stated',
        base: 'Home loans',
      },
      register: ['SI.DSTI.1379', 'SI.DSTI.1383'],
    }),
    rule('left', '', {
      limit: measured(count(840), AT),
      income: 'net',
      from: '2027-01-01',
      register: ['SI.DSTI.1382'],
      note: 'Euros a month for each borrower, and more for each person that they support.',
    }),
  ];
}

function swe(): readonly LimitOfLaw[] {
  const AT = from.swedenLoanLaw.at('Sections 4 to 7', 2026);
  const rule = rulesOf('SWE', AT, { from: '2026-04-01' });
  return [
    rule('value', 'new', {
      limit: measured(share(0.9), AT),
      who: { kinds: ['new', 'bridging'] },
      note: 'Above 70% of the worth 2% of the loan is paid back each year, from 50% on 1%.',
    }),
    rule('value', 'top-up', { limit: measured(share(0.8), AT), who: { kinds: ['top-up'] } }),
  ];
}

function gbr(): readonly LimitOfLaw[] {
  const AT = from.boeHighLoans.at('Policy from 28 October 2026', 2026);
  const rule = rulesOf('GBR', AT);
  return [
    rule('flow', 'by lender', {
      limit: measured(ratio(4.5), AT),
      income: 'gross',
      from: '2014-10-01',
      until: '2026-10-27',
      allowance: {
        share: measured(share(0.15), AT),
        of: 'number of loans',
        per: 'not stated',
        base: 'New loans of each lender',
      },
      register: ['UK.LTIR.183'],
    }),
    rule('flow', 'all lenders', {
      limit: measured(ratio(4.5), AT),
      income: 'gross',
      from: '2026-10-28',
      allowance: {
        share: measured(share(0.15), AT),
        of: 'number of loans',
        per: 'not stated',
        base: 'New loans of all lenders together',
      },
      note: 'Loans of 4.5 incomes and more count. A lender may pass 15% itself. The older stress test ended in August 2022, though the list still has it as active.',
    }),
  ];
}

export const LATVIA_TO_UNITED_KINGDOM: readonly LimitOfLaw[] = [
  ...lva(),
  ...lie(),
  ...ltu(),
  ...lux(),
  ...mlt(),
  ...nld(),
  ...nor(),
  ...pol(),
  ...prt(),
  ...rou(),
  ...svk(),
  ...svn(),
  ...swe(),
  ...gbr(),
];
