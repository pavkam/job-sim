import { check, type Check } from '../../kit/check';
import * as from from '../../sources';

export const workerPaysFrom: readonly Check[] = [
  check(
    'range',
    'no_second_source',
    'researcher-2',
    '2026-12-30',
    'The OECD has 0 at all four levels of pay',
  )
    .own()
    .of({ 'AUS COL DNK NZL': 'whole' }),
  check(
    'range',
    'no_second_source',
    'researcher-2',
    '2026-12-30',
    'The steps give back what the OECD publishes at four levels of pay, because they are made from it',
  )
    .own()
    .of({ 'AUT BEL CAN FIN IRL ISL LTU NLD NOR SVK SVN': 'whole' }),
  check(
    'second_source',
    'agrees',
    'researcher-2',
    '2026-12-30',
    'Share of pay at 167% of average pay, from our steps and as the OECD publishes it',
    from.oecdTaxPaid,
  )
    .own()
    .with(['value', 'off', 'year', 'compared'], {
      CHE: [0.0627, 0, 2025, 0.0627],
      CHL: [0.07, 0, 2025, 0.07],
      CRI: [0.0985, 0, 2025, 0.0985],
      CZE: [0.116, 0, 2025, 0.116],
      DEU: [0.157, -0.5, 2025, 0.1578],
      ESP: [0.0648, 0, 2025, 0.0648],
      EST: [0.016, 0, 2025, 0.016],
      FRA: [0.1099, 1.3, 2025, 0.1085],
      GBR: [0.0415, 0, 2025, 0.0415],
      GRC: [0.1337, 0, 2025, 0.1337],
      HUN: [0.185, 0, 2025, 0.185],
      ISR: [0.1013, 0, 2025, 0.1013],
      ITA: [0.0958, 0, 2025, 0.0958],
      JPN: [0.1304, 0, 2025, 0.1304],
      KOR: [0.0848, 0, 2025, 0.0847],
      LUX: [0.1236, 0, 2025, 0.1236],
      LVA: [0.105, 0, 2025, 0.105],
      MEX: [0.0151, 0, 2025, 0.0151],
      POL: [0.1783, 0, 2025, 0.1783],
      PRT: [0.11, 0, 2025, 0.11],
      SWE: [0.0489, -0.1, 2025, 0.0489],
      TUR: [0.15, 0, 2025, 0.15],
      USA: [0.0765, 0, 2025, 0.0765],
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
    .with(['value', 'off', 'year', 'compared'], { CYP: [0.1145, 0, 2025, 0.1145] }),
  check(
    'recalculated',
    'agrees',
    'lead',
    '2027-01-02',
    'Checked from the 2025 rule with separate insurance and health ceilings. The first six Eurostat pay points match independently. They do not reach the insurance ceiling or the top bracket.',
    from.taxCeilingsCyp,
  ).with(['value', 'off', 'year', 'saw', 'sawYear'], {
    CYP: {
      s1: [0, null, 2025, 0, 2025],
      s2: [1.920097, 0, 2025, 1.920097, 2025],
      s3: [5.188516, 0, 2025, 5.188516, 2025],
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
    .with(['value', 'off', 'year', 'compared'], { ROU: [0.35, 0, 2025, 0.35] }),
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
    'Recalculated the cap from R17712 a month and R351336 annual earnings. The employer case assumes the skills levy is due.',
  ).of({ ZAF: 'whole' }),
];
