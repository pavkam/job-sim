/** Limits when a home loan is made, Austria to Ireland. See docs/research/mortgage_limits_a.md. */
import { count, measured, ratio, share, years } from '../kit/number';
import * as from from '../sources';
import { rulesOf, type LimitOfLaw } from './rule';

function aut(): readonly LimitOfLaw[] {
  const AT = from.fmaHomeLending.at('Guidance after the order ended', 2025);
  const rule = rulesOf('AUT', AT, {
    force: 'recommended',
    from: '2025-07-01',
    who: { kinds: ['new', 'top-up'] },
    allowance: {
      share: measured(share(0.2), AT),
      of: 'amount lent',
      per: 'not stated',
      base: 'At least 80% of the volume should keep to the limits',
    },
  });
  return [
    rule('value', '', { limit: measured(share(0.9), AT), register: ['AT.LTVR.1722'] }),
    rule('payment', '', {
      limit: measured(share(0.4), AT),
      income: 'net',
      register: ['AT.DSTI.1721'],
      note: 'Net income of a year. Small loans are left out.',
    }),
    rule('term', '', { limit: measured(years(35), AT), register: ['AT.LMAT.1723'] }),
  ];
}

function bel(): readonly LimitOfLaw[] {
  const AT = from.nbbStability2025.at('Page 17', 2025);
  const rule = rulesOf('BEL', AT, {
    force: 'supervisors expect it',
    from: '2020-01-01',
    register: ['BE.LTVR.781'],
  });
  return [
    rule('value', 'first', {
      limit: measured(share(0.9), AT),
      who: { use: 'own', first: true },
      allowance: { share: measured(share(0.35), AT), of: 'not stated', per: 'not stated' },
      note: 'At most 5% of these loans above 100%.',
    }),
    rule('value', 'next', {
      limit: measured(share(0.9), AT),
      who: { use: 'own', first: false },
      allowance: {
        share: measured(share(0.2), AT),
        of: 'not stated',
        per: 'not stated',
        upTo: measured(share(1), AT),
      },
    }),
    rule('value', 'rental', {
      limit: measured(share(0.8), AT),
      who: { use: 'other' },
      allowance: {
        share: measured(share(0.1), AT),
        of: 'not stated',
        per: 'not stated',
        upTo: measured(share(0.9), AT),
      },
    }),
    rule('payment', '', {
      unknown: ['No limit alone: a joint test with a loan above 90% of the worth'],
    }),
  ];
}

function bgr(): readonly LimitOfLaw[] {
  const AT = from.esrbLoanLimits.at('BoBM, rows 18 to 20', 2026);
  const rule = rulesOf('BGR', AT, {
    evidence: 'register only',
    from: '2024-10-01',
    allowance: {
      share: measured(share(0.05), AT),
      of: 'amount lent',
      per: 'quarter',
      base: 'Lending of the quarter before',
    },
  });
  return [
    rule('value', '', { limit: measured(share(0.85), AT), register: ['BG.LTVR.1602'] }),
    rule('payment', '', { limit: measured(share(0.5), AT), register: ['BG.DSTI.1601'] }),
    rule('term', '', { limit: measured(years(30), AT), register: ['BG.LMAT.1679'] }),
  ];
}

function hrv(): readonly LimitOfLaw[] {
  const AT = from.hnbLendingCriteria.at('Limits from July 2025', 2025);
  const rule = rulesOf('HRV', AT, {
    from: '2025-07-01',
    allowance: {
      share: measured(share(0.2), AT),
      of: 'not stated',
      per: 'quarter',
      base: 'At least three quarters of it for a main home',
    },
  });
  return [
    rule('value', '', { limit: measured(share(0.9), AT), register: ['HR.LTVR.1718'] }),
    rule('payment', '', { limit: measured(share(0.45), AT), register: ['HR.DSTI.1719'] }),
    rule('term', '', { limit: measured(years(30), AT), register: ['HR.LMAT.1720'] }),
  ];
}

function cyp(): readonly LimitOfLaw[] {
  const AT = from.cbcStability2025.at('Page 61', 2025);
  const rule = rulesOf('CYP', AT);
  return [
    rule('value', 'own', {
      limit: measured(share(0.8), AT),
      from: '2021-03-19',
      who: { use: 'own' },
      register: ['CY.LTVR.915'],
      note: 'For the permanent home.',
    }),
    rule('value', 'other', {
      limit: measured(share(0.7), AT),
      from: '2021-03-19',
      who: { use: 'other' },
      register: ['CY.LTVR.915'],
      note: 'For other ordinary property. Developers have a rule of their own.',
    }),
    rule('payment', '', {
      limit: measured(share(0.8), AT),
      income: 'net',
      from: '2016-03-18',
      register: ['CY.DSTI.258'],
      note: 'Of net disposable income as the directive defines it, and 65% for a loan in foreign money.',
    }),
  ];
}

function cze(): readonly LimitOfLaw[] {
  const AT = from.cnbLoanLimits.at('Limits in force', 2026);
  const ADVICE = from.cnbInvestmentAdvice.at('Loans for homes to let and third homes', 2026);
  const rule = rulesOf('CZE', AT);
  const advice = rulesOf('CZE', ADVICE, { force: 'recommended', from: '2026-04-01' });
  return [
    rule('value', '', {
      limit: measured(share(0.8), AT),
      givesWayTo: 'CZE-value-young',
      allowance: {
        share: measured(share(0.05), AT),
        of: 'amount lent',
        per: 'quarter',
        base: 'Lending of the quarter before',
      },
      unknown: ['First day'],
    }),
    rule('value', 'young', {
      limit: measured(share(0.9), AT),
      from: '2022-04-01',
      who: { use: 'own', age: { under: measured(years(36), AT) } },
      allowance: {
        share: measured(share(0.05), AT),
        of: 'amount lent',
        per: 'quarter',
        base: 'Lending of the quarter before',
      },
      register: ['CZ.LTVR.1071'],
    }),
    advice('value', 'rental', {
      limit: measured(share(0.7), ADVICE),
      who: { use: 'other' },
      register: ['CZ.LTVR.1833'],
    }),
    advice('value', 'third', {
      limit: measured(share(0.7), ADVICE),
      who: { use: 'own', homesOwned: { from: measured(count(2), ADVICE) } },
      register: ['CZ.LTVR.1833'],
    }),
    advice('debt', 'rental', {
      limit: measured(ratio(7), ADVICE),
      income: 'net',
      who: { use: 'other' },
      register: ['CZ.DETI.1834'],
    }),
    advice('debt', 'third', {
      limit: measured(ratio(7), ADVICE),
      income: 'net',
      who: { use: 'own', homesOwned: { from: measured(count(2), ADVICE) } },
      register: ['CZ.DETI.1834'],
    }),
    rule('term', '', {
      limit: measured(years(30), AT),
      force: 'recommended',
      from: '2015-06-16',
      register: ['CZ.LMAT.775'],
    }),
  ];
}

function dnk(): readonly LimitOfLaw[] {
  const AT = from.danmarksLendingRules.at('Rules for loans on homes', 2024);
  const LAW = from.danishHomeCredit.at('Time to repay', 2025);
  const rule = rulesOf('DNK', AT);
  const term = rulesOf('DNK', LAW);
  return [
    rule('value', '', {
      limit: measured(share(0.95), AT),
      worth: 'price',
      from: '2015-11-01',
      who: { use: 'own' },
      register: ['DK.LTVR.98'],
      note: 'Buyers usually bring 5% themselves. A mortgage bond covers up to 80%, and a bank can lend beside it.',
    }),
    rule('debt', '', {
      income: 'gross',
      from: '2016-02-01',
      register: ['DK.LTIR.248'],
      unknown: [
        'No single limit: above 4 incomes and 60% of the worth some kinds of loan are closed',
      ],
    }),
    term('term', '', {
      limit: measured(years(30), LAW),
      unknown: ['First day, and the exceptions'],
    }),
  ];
}

function est(): readonly LimitOfLaw[] {
  const AT = from.eestiHomeLoans.at('Requirements', 2026);
  const rule = rulesOf('EST', AT, {
    allowance: { share: measured(share(0.15), AT), of: 'amount lent', per: 'quarter' },
  });
  return [
    rule('value', '', {
      limit: measured(share(0.85), AT),
      from: '2015-03-01',
      who: { guaranteed: false },
      register: ['EE.LTVR.104'],
    }),
    rule('value', 'guaranteed', {
      limit: measured(share(0.9), AT),
      from: '2015-03-01',
      who: { guaranteed: true },
      register: ['EE.LTVR.104'],
    }),
    rule('payment', '', {
      limit: measured(share(0.5), AT),
      income: 'net',
      from: '2024-04-01',
      stress: { floor: measured(share(0.06), AT), onlyIfMoving: true },
      register: ['EE.DSTI.1506'],
    }),
    rule('term', '', {
      limit: measured(years(30), AT),
      from: '2015-03-01',
      register: ['EE.LMAT.103'],
    }),
  ];
}

function fin(): readonly LimitOfLaw[] {
  const AT = from.finLoanCap.at('Decision of December 2026', 2026);
  const OLD = from.finEarlierTermLaw.at(
    'Consumer Protection Act, chapter 7a, section 14a from July 2023',
    2023,
  );
  const LAW = from.finTermLaw.at(
    'Consumer Protection Act, chapter 7a, section 14a from June 2026',
    2026,
  );
  const LIST = from.esrbLoanLimits.at('BoBM, rows 49 and 50', 2026);
  const rule = rulesOf('FIN', AT);
  const term = rulesOf('FIN', LAW);
  const listed = rulesOf('FIN', LIST);
  const room = { share: measured(share(0.1), LAW), of: 'amount lent', per: 'quarter' } as const;
  return [
    rule('value', 'first', {
      limit: measured(share(0.95), AT),
      who: { first: true },
      unknown: ['First day'],
    }),
    rule('value', 'next before', {
      limit: measured(share(0.9), AT),
      from: '2023-12-20',
      until: '2026-06-30',
      who: { first: false },
      register: ['FI.LTVR.1455'],
    }),
    rule('value', 'next', {
      limit: measured(share(0.95), AT),
      from: '2026-07-01',
      who: { first: false },
      note: 'For a time. The decision of December 2026 goes on with it.',
      unknown: ['Last day'],
    }),
    listed('payment', '', {
      limit: measured(share(0.6), LIST),
      force: 'recommended',
      evidence: 'register only',
      from: '2023-01-01',
      stress: { floor: measured(share(0.06), LIST), years: measured(years(25), LIST) },
      allowance: { share: measured(share(0.15), LIST), of: 'amount lent', per: 'year' },
      register: ['FI.DSTI.1402'],
      note: 'Long hedges and fixed rates are tested otherwise.',
    }),
    rulesOf('FIN', OLD)('term', 'before', {
      limit: measured(years(30), OLD),
      allowance: { ...room, share: measured(share(0.1), OLD) },
      from: '2023-07-01',
      until: '2026-05-31',
      register: ['FI.LMAT.1406'],
    }),
    term('term', '', { limit: measured(years(40), LAW), from: '2026-06-01', allowance: room }),
  ];
}

function fra(): readonly LimitOfLaw[] {
  const AT = from.acprLending2025.at(
    'Lending conditions from 2022 and the amendment of July 2023',
    2025,
  );
  const JULY = from.hcsfDecision2023.at('Articles 1–2. First disbursement from 1 July 2023', 2023);
  const FAQ = from.hcsfMortgageQuestions.at(
    'Questions 13 and 27. Income and the allocation of flexibility',
    2024,
  );
  const periods = [
    { start: '2022-01-01', end: '2023-06-30', own: measured(share(0.8), AT), id: 'earlier' },
    { start: '2023-07-01', end: undefined, own: measured(share(0.7), JULY), id: '' },
  ] as const;
  return periods.flatMap(({ start, end, own, id }) => {
    const rule = rulesOf('FRA', AT, {
      from: start,
      ...(end && { until: end }),
      allowance: {
        share: measured(share(0.2), AT),
        of: 'amount lent',
        per: 'quarter',
        base: 'New housing credit by first disbursement. The first-buyer reservation is included in the own-home reservation.',
        reserved: { own, first: measured(share(0.3), FAQ) },
      },
    });
    return [
      rule('payment', id, {
        limit: measured(share(0.35), AT),
        income: 'net before tax',
        register: ['FR.DSTI.1013', 'FR.DSTI.1353'],
        note: 'For level payments use annual net income before tax. Include charges on all other loans.',
      }),
      rule('term', id, {
        limit: measured(years(25), AT),
        register: ['FR.LMAT.1014', 'FR.LMAT.1354'],
        note: 'Up to two more years where moving in has to wait for building work.',
      }),
    ];
  });
}

function grc(): readonly LimitOfLaw[] {
  const AT = from.greeceLoanLimits.at('Borrower-based measures', 2024);
  const rule = rulesOf('GRC', AT, {
    from: '2025-01-01',
    allowance: {
      share: measured(share(0.1), AT),
      of: 'number of loans',
      per: 'quarter',
      base: 'For each limit',
    },
  });
  return [
    rule('value', 'first', {
      limit: measured(share(0.9), AT),
      who: { first: true },
      register: ['GR.LTVR.1520'],
    }),
    rule('value', 'next', {
      limit: measured(share(0.8), AT),
      who: { first: false },
      register: ['GR.LTVR.1520'],
    }),
    rule('payment', 'first', {
      limit: measured(share(0.5), AT),
      who: { first: true },
      register: ['GR.DSTI.1521'],
    }),
    rule('payment', 'next', {
      limit: measured(share(0.4), AT),
      who: { first: false },
      register: ['GR.DSTI.1521'],
    }),
  ];
}

function hun(): readonly LimitOfLaw[] {
  const AT = from.mnbDebtCap.at('Limits for loans in forints from January 2026', 2026);
  const rule = rulesOf('HUN', AT, {
    from: '2026-01-01',
    income: 'net',
    note: 'For longer loans in forints. Loans in foreign money have other limits.',
  });
  return [
    rule('value', 'first', {
      limit: measured(share(0.9), AT),
      who: { first: true },
      register: ['HU.LTVR.1509', 'HU.LTVR.1796'],
    }),
    rule('value', 'next', {
      limit: measured(share(0.8), AT),
      who: { first: false, green: false },
      register: ['HU.LTVR.1509'],
    }),
    rule('value', 'next green', {
      limit: measured(share(0.9), AT),
      who: { first: false, green: true },
      register: ['HU.LTVR.1670'],
    }),
    rule('payment', 'short lower', {
      limit: measured(share(0.25), AT),
      who: {
        net: { under: measured(count(800000), AT) },
        fixedYears: { under: measured(years(5), AT) },
      },
      register: ['HU.DSTI.522', 'HU.DSTI.1795'],
    }),
    rule('payment', 'short higher', {
      limit: measured(share(0.3), AT),
      who: {
        net: { from: measured(count(800000), AT) },
        fixedYears: { under: measured(years(5), AT) },
      },
      register: ['HU.DSTI.522', 'HU.DSTI.1795'],
    }),
    rule('payment', 'middle lower', {
      limit: measured(share(0.35), AT),
      who: {
        net: { under: measured(count(800000), AT) },
        fixedYears: { from: measured(years(5), AT), under: measured(years(10), AT) },
      },
      register: ['HU.DSTI.522', 'HU.DSTI.1795'],
    }),
    rule('payment', 'middle higher', {
      limit: measured(share(0.4), AT),
      who: {
        net: { from: measured(count(800000), AT) },
        fixedYears: { from: measured(years(5), AT), under: measured(years(10), AT) },
      },
      register: ['HU.DSTI.522', 'HU.DSTI.1795'],
    }),
    rule('payment', 'long lower', {
      limit: measured(share(0.5), AT),
      who: {
        net: { under: measured(count(800000), AT) },
        fixedYears: { from: measured(years(10), AT) },
        green: false,
      },
      register: ['HU.DSTI.522', 'HU.DSTI.1795'],
    }),
    rule('payment', 'long higher', {
      limit: measured(share(0.6), AT),
      who: {
        net: { from: measured(count(800000), AT) },
        fixedYears: { from: measured(years(10), AT) },
      },
      register: ['HU.DSTI.522', 'HU.DSTI.1795'],
    }),
    rule('payment', 'long lower green', {
      limit: measured(share(0.6), AT),
      who: {
        net: { under: measured(count(800000), AT) },
        fixedYears: { from: measured(years(10), AT) },
        green: true,
      },
      register: ['HU.DSTI.1669'],
    }),
  ];
}

function isl(): readonly LimitOfLaw[] {
  const AT = from.cbiceLoanLimits.at('Rules in force', 2026);
  const CHANGED = from.cbiceLoanChange.at('Limit for first buyers, October 2025', 2025);
  const rule = rulesOf('ISL', AT);
  const room = { share: measured(share(0.1), AT), of: 'amount lent', per: 'quarter' } as const;
  const changed = rulesOf('ISL', CHANGED);
  return [
    rule('value', 'next', {
      limit: measured(share(0.8), AT),
      from: '2021-07-30',
      who: { first: false },
      register: ['IS.LTVR.924'],
    }),
    changed('value', 'first', {
      limit: measured(share(0.9), CHANGED),
      who: { first: true },
      register: ['IS.LTVR.1115'],
      note: 'Decided in October 2025. The list still has 85%.',
      unknown: ['First day'],
    }),
    rule('payment', 'next', {
      limit: measured(share(0.35), AT),
      income: 'net',
      from: '2022-06-16',
      allowance: room,
      who: { first: false, indexed: false },
      stress: { floor: measured(share(0.055), AT), years: measured(years(40), AT) },
      register: ['IS.DSTI.1114'],
    }),
    rule('payment', 'next indexed', {
      limit: measured(share(0.35), AT),
      income: 'net',
      from: '2022-06-16',
      allowance: room,
      who: { first: false, indexed: true },
      stress: { floor: measured(share(0.03), AT), years: measured(years(25), AT) },
      register: ['IS.DSTI.1114'],
    }),
    rule('payment', 'first', {
      limit: measured(share(0.4), AT),
      income: 'net',
      from: '2022-06-16',
      allowance: room,
      who: { first: true, indexed: false },
      stress: { floor: measured(share(0.055), AT), years: measured(years(40), AT) },
      register: ['IS.DSTI.1114'],
    }),
    rule('payment', 'first indexed', {
      limit: measured(share(0.4), AT),
      income: 'net',
      from: '2022-06-16',
      allowance: room,
      who: { first: true, indexed: true },
      stress: { floor: measured(share(0.03), AT), years: measured(years(25), AT) },
      register: ['IS.DSTI.1114'],
    }),
  ];
}

function irl(): readonly LimitOfLaw[] {
  const AT = from.cbiMortgageMeasures.at('Measures from 2023', 2026);
  const ASKED = from.cbiMortgageQuestions.at('Bridging loans', 2026);
  const owners = {
    share: measured(share(0.15), AT),
    of: 'not stated',
    per: 'not stated',
    base: 'Of the lending to first buyers, and the same of that to others',
  } as const;
  const landlords = {
    share: measured(share(0.1), AT),
    of: 'not stated',
    per: 'not stated',
    base: 'Of the lending for homes to let',
  } as const;
  const rule = rulesOf('IRL', AT, { from: '2023-01-01' });
  const bridging = rulesOf('IRL', ASKED, { from: '2023-01-01' });
  return [
    rule('value', '', {
      limit: measured(share(0.9), AT),
      who: { use: 'own', kinds: ['new', 'top-up'] },
      allowance: owners,
      register: ['IE.LTVR.1290'],
    }),
    rule('value', 'rental', {
      limit: measured(share(0.7), AT),
      who: { use: 'other' },
      allowance: landlords,
      register: ['IE.LTVR.1290'],
    }),
    bridging('value', 'bridging', {
      limit: measured(share(0.9), ASKED),
      worth: 'home that is sold',
      who: { use: 'own', kinds: ['bridging'] },
      allowance: owners,
      note: 'The multiple of income does not hold for these loans.',
    }),
    rule('income', 'first', {
      limit: measured(ratio(4), AT),
      income: 'gross',
      who: { use: 'own', first: true, kinds: ['new', 'top-up'] },
      allowance: owners,
      register: ['IE.LTIR.1289'],
    }),
    rule('income', 'next', {
      limit: measured(ratio(3.5), AT),
      income: 'gross',
      who: { use: 'own', first: false, kinds: ['new', 'top-up'] },
      allowance: owners,
      register: ['IE.LTIR.1289'],
    }),
  ];
}

export const AUSTRIA_TO_IRELAND: readonly LimitOfLaw[] = [
  ...aut(),
  ...bel(),
  ...bgr(),
  ...hrv(),
  ...cyp(),
  ...cze(),
  ...dnk(),
  ...est(),
  ...fin(),
  ...fra(),
  ...grc(),
  ...hun(),
  ...isl(),
  ...irl(),
];
