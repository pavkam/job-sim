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
    'recalculated',
    'agrees',
    'lead',
    '2027-01-02',
    'OECD 2025. Checked each side of the bracket and the bills at 67, 100, 133 and 167% of the average single worker’s pay. Zero at all four points.',
    from.oecdTaxSteps,
  ).with(['value', 'year', 'saw', 'sawYear'], {
    AUS: { s1: [0, 2025, 0, 2025] },
    COL: { s1: [0, 2025, 0, 2025] },
    DNK: { s1: [0, 2025, 0, 2025] },
    NZL: { s1: [0, 2025, 0, 2025] },
  }),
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
    'recalculated',
    'agrees',
    'lead',
    '2027-01-02',
    'OECD 2025. Checked each side of the bracket and the bills at 67, 100, 133 and 167% of the average single worker’s pay. Slopes from the four reported bills, with the marginal change above the last point.',
    from.oecdTaxSteps,
  ).with(['value', 'off', 'year', 'saw', 'sawYear'], {
    AUT: { s1: [0, null, 2025, 0, 2025], s2: [1.33, 0, 2025, 1.33, 2025] },
    BEL: {
      s1: [0, null, 2025, 0, 2025],
      s2: [0.67, 0, 2025, 0.67, 2025],
      s3: [1, 0, 2025, 1, 2025],
      s4: [1.33, 0, 2025, 1.33, 2025],
    },
    CAN: {
      s1: [0, null, 2025, 0, 2025],
      s2: [0.67, 0, 2025, 0.67, 2025],
      s3: [1, 0, 2025, 1, 2025],
    },
    FIN: { s1: [0, null, 2025, 0, 2025], s2: [0.67, 0, 2025, 0.67, 2025] },
    IRL: { s1: [0, null, 2025, 0, 2025] },
    ISL: { s1: [0, null, 2025, 0, 2025], s2: [0.67, 0, 2025, 0.67, 2025] },
    LTU: { s1: [0, null, 2025, 0, 2025], s2: [4.4439, 0, 2025, 4.4439, 2025] },
    NLD: {
      s1: [0, null, 2025, 0, 2025],
      s2: [0.67, 0, 2025, 0.67, 2025],
      s3: [1, 0, 2025, 1, 2025],
      s4: [1.33, 0, 2025, 1.33, 2025],
    },
    NOR: { s1: [0, null, 2025, 0, 2025] },
    SVK: { s1: [0, null, 2025, 0, 2025], s2: [9.6353, 0, 2025, 9.6353, 2025] },
    SVN: { s1: [0, null, 2025, 0, 2025], s2: [0.67, 0, 2025, 0.67, 2025] },
  }),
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
    'recalculated',
    'agrees',
    'lead',
    '2027-01-02',
    'OECD 2025. Checked each side of the bracket and the bills at 67, 100, 133 and 167% of the average single worker’s pay. Combined contribution schedules, {a} periods. Scale on rates {b}.',
    from.oecdTaxSteps,
  ).with(['value', 'off', 'year', 'saw', 'sawYear', 'a', 'b'], {
    CHE: {
      s1: [0, null, 2025, 0, 2025, 1, '1.00000'],
      s2: [1.4715, 0, 2025, 1.4715, 2025, 1, '1.00000'],
    },
    CHL: {
      s1: [0, null, 2025, 0, 2025, 12, '1.00000'],
      s2: [2.9322, 0, 2025, 2.9322, 2025, 12, '1.00000'],
    },
    CRI: { s1: [0, null, 2025, 0, 2025, 1, 0.92308] },
    CZE: {
      s1: [0, null, 2025, 0, 2025, 12, '1.00000'],
      s2: [3.8217, 0, 2025, 3.8217, 2025, 12, '1.00000'],
    },
    DEU: {
      s1: [0, null, 2025, 0, 2025, 1, '1.02850'],
      s2: [0.9918, 0, 2025, 0.9918, 2025, 1, '1.02850'],
      s3: [1.4483, 0, 2025, 1.4483, 2025, 1, '1.02850'],
    },
    ESP: {
      s1: [0, null, 2025, 0, 2025, 1, '1.00000'],
      s2: [1.8028, 0, 2025, 1.8028, 2025, 1, '1.00000'],
    },
    EST: { s1: [0, null, 2025, 0, 2025, 1, '1.00000'] },
    FRA: {
      s1: [0, null, 2025, 0, 2025, 1, '1.00000'],
      s2: [1.0247, 0, 2025, 1.0247, 2025, 1, '1.00000'],
      s3: [3.0741, 0, 2025, 3.0741, 2025, 1, '1.00000'],
    },
    GBR: {
      s1: [0, null, 2025, 0, 2025, 52, '1.00000'],
      s2: [0.2245, 0, 2025, 0.2245, 2025, 52, '1.00000'],
      s3: [0.898, 0, 2025, 0.898, 2025, 52, '1.00000'],
    },
    GRC: {
      s1: [0, null, 2025, 0, 2025, 12, '1.00000'],
      s2: [3.421, 0, 2025, 3.421, 2025, 12, '1.00000'],
    },
    HUN: { s1: [0, null, 2025, 0, 2025, 1, '1.00000'] },
    ISR: {
      s1: [0, null, 2025, 0, 2025, 12, '1.00000'],
      s2: [0.4304, 0, 2025, 0.4304, 2025, 12, '1.00000'],
      s3: [2.9005, 0, 2025, 2.9005, 2025, 12, '1.00000'],
    },
    ITA: {
      s1: [0, null, 2025, 0, 2025, 1, '1.00000'],
      s2: [1.5152, 0, 2025, 1.5152, 2025, 1, '1.00000'],
      s3: [3.2958, 0, 2025, 3.2958, 2025, 1, '1.00000'],
    },
    JPN: {
      s1: [0, null, 2025, 0, 2025, 12, '1.00000'],
      s2: [1.3677, 0, 2025, 1.3677, 2025, 12, '1.00000'],
      s3: [2.9248, 0, 2025, 2.9248, 2025, 12, '1.00000'],
    },
    KOR: {
      s1: [0, null, 2025, 0, 2025, 12, '1.00000'],
      s2: [1.3258, 0, 2025, 1.3258, 2025, 12, '1.00000'],
      s3: [26.8668, 0, 2025, 26.8668, 2025, 12, '1.00000'],
    },
    LUX: {
      s1: [0, null, 2025, 0, 2025, 1, '1.00000'],
      s2: [0.1034, 0, 2025, 0.1034, 2025, 1, '1.00000'],
      s3: [2.067, 0, 2025, 2.067, 2025, 1, '1.00000'],
    },
    LVA: {
      s1: [0, null, 2025, 0, 2025, 1, '1.00000'],
      s2: [4.9388, 0, 2025, 4.9388, 2025, 1, '1.00000'],
    },
    MEX: {
      s1: [0, null, 2025, 0, 2025, 12, '1.00000'],
      s2: [0.5641, 0, 2025, 0.5641, 2025, 12, '1.00000'],
      s3: [4.7011, 0, 2025, 4.7011, 2025, 12, '1.00000'],
    },
    POL: {
      s1: [0, null, 2025, 0, 2025, 1, '1.07320'],
      s2: [2.4607, 0, 2025, 2.4607, 2025, 1, '1.07320'],
    },
    PRT: { s1: [0, null, 2025, 0, 2025, 1, '1.00000'] },
    SWE: {
      s1: [0, null, 2025, 0, 2025, 1, '1.00000'],
      s2: [1.1676, 0, 2025, 1.1676, 2025, 1, '1.00000'],
    },
    TUR: {
      s1: [0, null, 2025, 0, 2025, 1, '1.00000'],
      s2: [2.8093, 0, 2025, 2.8093, 2025, 1, '1.00000'],
    },
    USA: {
      s1: [0, null, 2025, 0, 2025, 1, '1.00000'],
      s2: [2.3953, 0, 2025, 2.3953, 2025, 1, '1.00000'],
    },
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
    'recalculated',
    'agrees',
    'lead',
    '2027-01-02',
    'Romanian code arts. 78, 138, 156 and 220³. Checked the 2025 minimum and each boundary of the continuous personal deduction. A linear taper approximates the published steps and excludes the special minimum-wage allowance.',
    from.taxLawRou,
  ).with(['value', 'year', 'saw', 'sawYear'], { ROU: { s1: [0, 2025, 0, 2025] } }),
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
