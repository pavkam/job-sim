import { check, type Check } from '../../kit/check';
import * as from from '../../sources';

export const incomeTaxFrom: readonly Check[] = [
  check(
    'second_source',
    'agrees',
    'researcher-2',
    '2026-12-30',
    'Share of pay that goes to income tax at 167% of average pay, from our steps and as the OECD publishes it. Credits that shrink with pay make the rest',
    from.oecdTaxPaid,
  )
    .own()
    .with(['value', 'off', 'year', 'compared'], {
      AUS: [0.2872, 1.1, 2025, 0.2841],
      CHL: [0.0137, -18, 2025, 0.0167],
      CZE: [0.1184, 0, 2025, 0.1184],
      GBR: [0.2656, 0, 2025, 0.2656],
      GRC: [0.1958, -4.3, 2025, 0.2046],
      HUN: [0.15, 0, 2025, 0.15],
      ISL: [0.3244, 0.3, 2025, 0.3234],
      ISR: [0.2094, 2.6, 2025, 0.2042],
      KOR: [0.1244, -0.5, 2025, 0.1251],
      MEX: [0.1561, 0, 2025, 0.1561],
      NLD: [0.2887, -0.8, 2025, 0.291],
      NZL: [0.257, 0, 2025, 0.257],
      PRT: [0.2116, -1.1, 2025, 0.2139],
      SVK: [0.1353, -4.2, 2025, 0.1413],
      USA: [0.2153, -0.2, 2025, 0.2158],
    }),
  check(
    'range',
    'no_second_source',
    'researcher-2',
    '2026-12-30',
    'The steps give back what the OECD publishes at four levels of pay, because they are made from it',
  )
    .own()
    .of({ 'AUT CAN CHE COL DEU DNK ESP EST FIN FRA IRL ITA JPN LTU LUX NOR POL SVN SWE': 'whole' }),
  check(
    'second_source',
    'differs_explained',
    'researcher-2',
    '2026-12-30',
    'Share of pay that goes to income tax at 167% of average pay, from our steps and as the OECD publishes it. Credits that shrink with pay make the rest',
    from.oecdTaxPaid,
  )
    .own()
    .with(['value', 'off', 'year', 'compared'], {
      BEL: [0.3361, -4.2, 2025, 0.3508],
      CRI: [0.0282, -27.5, 2025, 0.039],
      LVA: [0.1844, -5.5, 2025, 0.1951],
      TUR: [0.1807, -7.2, 2025, 0.1946],
    }),
  check(
    'second_source',
    'agrees',
    'job-shock-dev',
    '2027-01-02',
    'Share of pay at 167% of average pay, from our steps and as Eurostat models it for one person without children. The same at 50, 67, 80, 100 and 125%, to within 10 cents a year. Nothing published tests the steps above that',
    from.eurostatAverageWorker,
  )
    .own()
    .with(['value', 'off', 'year', 'compared'], { CYP: [0.1428, 0, 2025, 0.1428] }),
  check(
    'recalculated',
    'agrees',
    'lead',
    '2027-01-02',
    'Checked from the 2025 rule with separate insurance and health ceilings. The first six Eurostat pay points match independently. They do not reach the insurance ceiling or the top bracket.',
    from.taxLawCyp,
  ).with(['value', 'off', 'year', 'saw', 'sawYear'], {
    CYP: {
      s1: [0, null, 2025, 0, 2025],
      s2: [0.63477, 0, 2025, 0.63477, 2025],
      s3: [0.911465, 0, 2025, 0.911465, 2025],
      s4: [1.18165, 0, 2025, 1.18165, 2025],
      s5: [1.920097, 0, 2025, 1.920097, 2025],
      s6: [1.950153, 0, 2025, 1.950153, 2025],
      s7: [5.188516, 0, 2025, 5.188516, 2025],
    },
  }),
  check(
    'second_source',
    'agrees',
    'researcher-2',
    '2026-12-30',
    'Share of pay at 167% of average pay, from our steps and in Eurostat earn_nt_net, single without children. The same at 50, 67, 80, 100, 125%, to within 0.2% of pay',
    from.eurostatAverageWorker,
  )
    .own()
    .with(['value', 'off', 'year', 'compared'], { ROU: [0.065, 0, 2025, 0.065] }),
  check(
    'source_reread',
    'no_second_source',
    'job-shock-lead',
    '2027-01-01',
    'Read against the published schedule and the 2025 budget guide. Tax and contributions checked at each threshold.',
  )
    .own()
    .of({ ZAF: 'whole' }),
  check(
    'recalculated',
    'agrees',
    'job-shock-research',
    '2027-01-01',
    'Recalculated at eight pay levels with the primary rebate for an employee below 65. The results agree with the 2025 schedule.',
  ).of({ ZAF: 'whole' }),
];
