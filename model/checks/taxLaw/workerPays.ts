import { check, type Check } from '../../kit/check';
import * as from from '../../sources';

export const workerPays: readonly Check[] = [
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
    AUT: { s1: [0.1793, 0, 2025, 0.1793, 2025], s2: [0.0538, 0, 2025, 0.0538, 2025] },
    BEL: {
      s1: [0.1366, 0, 2025, 0.1366, 2025],
      s2: [0.1468, 0, 2025, 0.1468, 2025],
      s3: [0.1382, 0, 2025, 0.1382, 2025],
      s4: [0.1307, 0, 2025, 0.1307, 2025],
    },
    CAN: {
      s1: [0.0822, 0, 2025, 0.0822, 2025],
      s2: [0.0383, 0, 2025, 0.0383, 2025],
      s3: [0, null, 2025, 0, 2025],
    },
    FIN: { s1: [0.0953, 0, 2025, 0.0953, 2025], s2: [0.0955, 0, 2025, 0.0955, 2025] },
    IRL: { s1: [0.041, 0, 2025, 0.041, 2025] },
    ISL: { s1: [0.0017, 0, 2025, 0.0017, 2025], s2: [0, null, 2025, 0, 2025] },
    LTU: { s1: [0.195, 0, 2025, 0.195, 2025], s2: [0.1396, 0, 2025, 0.1396, 2025] },
    NLD: {
      s1: [0.1037, 0, 2025, 0.1037, 2025],
      s2: [0.093, 0, 2025, 0.093, 2025],
      s3: [0.0707, 0, 2025, 0.0707, 2025],
      s4: [0.0471, 0, 2025, 0.0471, 2025],
    },
    NOR: { s1: [0.077, 0, 2025, 0.077, 2025] },
    SVK: { s1: [0.134, 0, 2025, 0.134, 2025], s2: [0.04, 0, 2025, 0.04, 2025] },
    SVN: { s1: [0.2479, 0, 2025, 0.2479, 2025], s2: [0.226, 0, 2025, 0.226, 2025] },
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
      s1: [0.064, 0, 2025, 0.064, 2025, 1, '1.00000'],
      s2: [0.053, 0, 2025, 0.053, 2025, 1, '1.00000'],
    },
    CHL: {
      s1: [0.07, 0, 2025, 0.07, 2025, 12, '1.00000'],
      s2: [0, null, 2025, 0, 2025, 12, '1.00000'],
    },
    CRI: { s1: [0.0985, 0, 2025, 0.0985, 2025, 1, 0.92308] },
    CZE: {
      s1: [0.116, 0, 2025, 0.116, 2025, 12, '1.00000'],
      s2: [0.045, 0, 2025, 0.045, 2025, 12, '1.00000'],
    },
    DEU: {
      s1: [0.2155, 0, 2025, 0.2155, 2025, 1, '1.02850'],
      s2: [0.109, 0, 2025, 0.109, 2025, 1, '1.02850'],
      s3: [0, null, 2025, 0, 2025, 1, '1.02850'],
    },
    ESP: {
      s1: [0.0648, 0, 2025, 0.0648, 2025, 1, '1.00000'],
      s2: [0, null, 2025, 0, 2025, 1, '1.00000'],
    },
    EST: { s1: [0.016, 0, 2025, 0.016, 2025, 1, '1.00000'] },
    FRA: {
      s1: [0.1131, 0, 2025, 0.1131, 2025, 1, '1.00000'],
      s2: [0.1012, 0, 2025, 0.1012, 2025, 1, '1.00000'],
      s3: [0.004, 0, 2025, 0.004, 2025, 1, '1.00000'],
    },
    GBR: {
      s1: [0, null, 2025, 0, 2025, 52, '1.00000'],
      s2: [0.08, 0, 2025, 0.08, 2025, 52, '1.00000'],
      s3: [0.02, 0, 2025, 0.02, 2025, 52, '1.00000'],
    },
    GRC: {
      s1: [0.1337, 0, 2025, 0.1337, 2025, 12, '1.00000'],
      s2: [0, null, 2025, 0, 2025, 12, '1.00000'],
    },
    HUN: { s1: [0.185, 0, 2025, 0.185, 2025, 1, '1.00000'] },
    ISR: {
      s1: [0.0427, 0, 2025, 0.0427, 2025, 12, '1.00000'],
      s2: [0.1217, 0, 2025, 0.1217, 2025, 12, '1.00000'],
      s3: [0, null, 2025, 0, 2025, 12, '1.00000'],
    },
    ITA: {
      s1: [0.0949, 0, 2025, 0.0949, 2025, 1, '1.00000'],
      s2: [0.1045, 0, 2025, 0.1045, 2025, 1, '1.00000'],
      s3: [0, null, 2025, 0, 2025, 1, '1.00000'],
    },
    JPN: {
      s1: [0.147, 0, 2025, 0.147, 2025, 12, '1.00000'],
      s2: [0.0555, 0, 2025, 0.0555, 2025, 12, '1.00000'],
      s3: [0.0055, 0, 2025, 0.0055, 2025, 12, '1.00000'],
    },
    KOR: {
      s1: [0.094, 0, 2025, 0.094, 2025, 12, '1.00000'],
      s2: [0.049, 0, 2025, 0.049, 2025, 12, '1.00000'],
      s3: [0.009, 0, 2025, 0.009, 2025, 12, '1.00000'],
    },
    LUX: {
      s1: [0.1105, 0, 2025, 0.1105, 2025, 1, '1.00000'],
      s2: [0.1245, 0, 2025, 0.1245, 2025, 1, '1.00000'],
      s3: [0.014, 0, 2025, 0.014, 2025, 1, '1.00000'],
    },
    LVA: {
      s1: [0.105, 0, 2025, 0.105, 2025, 1, '1.00000'],
      s2: [0, null, 2025, 0, 2025, 1, '1.00000'],
    },
    MEX: {
      s1: [0.0125, 0, 2025, 0.0125, 2025, 12, '1.00000'],
      s2: [0.0165, 0, 2025, 0.0165, 2025, 12, '1.00000'],
      s3: [0, null, 2025, 0, 2025, 12, '1.00000'],
    },
    POL: {
      s1: [0.1783, 0, 2025, 0.1783, 2025, 1, '1.07320'],
      s2: [0.1229, 0, 2025, 0.1229, 2025, 1, '1.07320'],
    },
    PRT: { s1: [0.11, 0, 2025, 0.11, 2025, 1, '1.00000'] },
    SWE: {
      s1: [0.07, 0, 2025, 0.07, 2025, 1, '1.00000'],
      s2: [0, null, 2025, 0, 2025, 1, '1.00000'],
    },
    TUR: {
      s1: [0.15, 0, 2025, 0.15, 2025, 1, '1.00000'],
      s2: [0, null, 2025, 0, 2025, 1, '1.00000'],
    },
    USA: {
      s1: [0.0765, 0, 2025, 0.0765, 2025, 1, '1.00000'],
      s2: [0.0145, 0, 2025, 0.0145, 2025, 1, '1.00000'],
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
      s1: [0.1145, 0, 2025, 0.1145, 2025],
      s2: [0.0265, 0, 2025, 0.0265, 2025],
      s3: [0, null, 2025, 0, 2025],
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
  ).with(['value', 'off', 'year', 'saw', 'sawYear'], { ROU: { s1: [0.35, 0, 2025, 0.35, 2025] } }),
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
