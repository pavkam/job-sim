import { check, type Check } from '../../kit/check';
import * as from from '../../sources';

export const companyPaysFrom: readonly Check[] = [
  check(
    'range',
    'no_second_source',
    'researcher-2',
    '2026-12-30',
    'The steps give back what the OECD publishes at four levels of pay, because they are made from it',
  )
    .own()
    .of({ 'AUS AUT BEL CAN CHL CRI DNK EST FRA IRL KOR LTU MEX NLD POL SVK': 'whole' }),
  check(
    'recalculated',
    'agrees',
    'lead',
    '2027-01-02',
    'OECD 2025. Checked each side of the bracket and the bills at 67, 100, 133 and 167% of the average single worker’s pay. Slopes from the four reported bills, with the marginal change above the last point.',
    from.oecdTaxSteps,
  ).with(['value', 'off', 'year', 'saw', 'sawYear'], {
    AUS: { s1: [0, null, 2025, 0, 2025] },
    AUT: { s1: [0, null, 2025, 0, 2025], s2: [1.33, 0, 2025, 1.33, 2025] },
    BEL: {
      s1: [0, null, 2025, 0, 2025],
      s2: [0.67, 0, 2025, 0.67, 2025],
      s3: [1, 0, 2025, 1, 2025],
    },
    CAN: {
      s1: [0, null, 2025, 0, 2025],
      s2: [0.67, 0, 2025, 0.67, 2025],
      s3: [1, 0, 2025, 1, 2025],
      s4: [1.33, 0, 2025, 1.33, 2025],
    },
    CHL: {
      s1: [0, null, 2025, 0, 2025],
      s2: [0.67, 0, 2025, 0.67, 2025],
      s3: [1, 0, 2025, 1, 2025],
      s4: [1.33, 0, 2025, 1.33, 2025],
    },
    CRI: { s1: [0, null, 2025, 0, 2025] },
    DNK: { s1: [0, null, 2025, 0, 2025], s2: [0.67, 0, 2025, 0.67, 2025] },
    EST: { s1: [0, null, 2025, 0, 2025] },
    FRA: {
      s1: [0, null, 2025, 0, 2025],
      s2: [0.67, 0, 2025, 0.67, 2025],
      s3: [1, 0, 2025, 1, 2025],
      s4: [1.33, 0, 2025, 1.33, 2025],
      s5: [3.0741, 0, 2025, 3.0741, 2025],
      s6: [4.0988, 0, 2025, 4.0988, 2025],
    },
    IRL: {
      s1: [0, null, 2025, 0, 2025],
      s2: [0.67, 0, 2025, 0.67, 2025],
      s3: [1, 0, 2025, 1, 2025],
      s4: [1.33, 0, 2025, 1.33, 2025],
    },
    KOR: {
      s1: [0, null, 2025, 0, 2025],
      s2: [1, 0, 2025, 1, 2025],
      s3: [1.33, 0, 2025, 1.33, 2025],
      s4: [3.1024, 0, 2025, 3.1024, 2025],
      s5: [55.9398, 0, 2025, 55.9398, 2025],
    },
    LTU: { s1: [0, null, 2025, 0, 2025] },
    MEX: {
      s1: [0, null, 2025, 0, 2025],
      s2: [0.67, 0, 2025, 0.67, 2025],
      s3: [4.7011, 0, 2025, 4.7011, 2025],
    },
    NLD: {
      s1: [0, null, 2025, 0, 2025],
      s2: [0.67, 0, 2025, 0.67, 2025],
      s3: [1, 0, 2025, 1, 2025],
      s4: [1.33, 0, 2025, 1.33, 2025],
    },
    POL: { s1: [0, null, 2025, 0, 2025], s2: [2.4607, 0, 2025, 2.4607, 2025] },
    SVK: { s1: [0, null, 2025, 0, 2025], s2: [9.6353, 0, 2025, 9.6353, 2025] },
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
      CZE: [0.338, 0, 2025, 0.338],
      DEU: [0.1534, 0, 2025, 0.1534],
      ESP: [0.3057, 0, 2025, 0.3057],
      FIN: [0.2046, 0, 2025, 0.2046],
      GBR: [0.142, 0, 2025, 0.142],
      GRC: [0.2179, 0, 2025, 0.2179],
      HUN: [0.13, 0, 2025, 0.13],
      ISL: [0.0635, 0, 2025, 0.0635],
      ISR: [0.068, 0, 2025, 0.068],
      ITA: [0.3158, 0, 2025, 0.3158],
      JPN: [0.14, 0.1, 2025, 0.1399],
      LUX: [0.1365, 0, 2025, 0.1365],
      LVA: [0.236, 0.1, 2025, 0.2359],
      NOR: [0.13, 0, 2025, 0.13],
      PRT: [0.2375, 0, 2025, 0.2375],
      SVN: [0.166, 0, 2025, 0.166],
      SWE: [0.3142, 0, 2025, 0.3142],
      TUR: [0.1852, 0, 2025, 0.1852],
      USA: [0.0791, -1.8, 2025, 0.0806],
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
    CZE: {
      s1: [0, null, 2025, 0, 2025, 12, '1.00000'],
      s2: [3.8217, 0, 2025, 3.8217, 2025, 12, '1.00000'],
    },
    DEU: {
      s1: [0, null, 2025, 0, 2025, 1, '1.00000'],
      s2: [0.9918, 0, 2025, 0.9918, 2025, 1, '1.00000'],
      s3: [1.4483, 0, 2025, 1.4483, 2025, 1, '1.00000'],
    },
    ESP: {
      s1: [0, null, 2025, 0, 2025, 1, '1.00000'],
      s2: [1.8028, 0, 2025, 1.8028, 2025, 1, '1.00000'],
    },
    FIN: { s1: [0, null, 2025, 0, 2025, 1, '1.00000'] },
    GBR: {
      s1: [0, null, 2025, 0, 2025, 12, '1.00000'],
      s2: [0.0893, 0, 2025, 0.0893, 2025, 12, '1.00000'],
    },
    GRC: {
      s1: [0, null, 2025, 0, 2025, 12, '1.00000'],
      s2: [3.421, 0, 2025, 3.421, 2025, 12, '1.00000'],
    },
    HUN: { s1: [0, null, 2025, 0, 2025, 1, '1.00000'] },
    ISL: { s1: [0, null, 2025, 0, 2025, 1, '1.00000'] },
    ISR: {
      s1: [0, null, 2025, 0, 2025, 12, '1.00000'],
      s2: [0.4304, 0, 2025, 0.4304, 2025, 12, '1.00000'],
      s3: [2.9005, 0, 2025, 2.9005, 2025, 12, '1.00000'],
    },
    ITA: {
      s1: [0, null, 2025, 0, 2025, 1, '1.00000'],
      s2: [3.2958, 0, 2025, 3.2958, 2025, 1, '1.00000'],
    },
    JPN: {
      s1: [0, null, 2025, 0, 2025, 12, 1.01622],
      s2: [1.3677, 0, 2025, 1.3677, 2025, 12, 1.01622],
      s3: [2.9248, 0, 2025, 2.9248, 2025, 12, 1.01622],
    },
    LUX: {
      s1: [0, null, 2025, 0, 2025, 1, '1.00000'],
      s2: [2.067, 0, 2025, 2.067, 2025, 1, '1.00000'],
    },
    LVA: {
      s1: [0, null, 2025, 0, 2025, 1, '1.00000'],
      s2: [4.9388, 0, 2025, 4.9388, 2025, 1, '1.00000'],
    },
    NOR: { s1: [0, null, 2025, 0, 2025, 1, '1.00000'] },
    PRT: { s1: [0, null, 2025, 0, 2025, 1, '1.00000'] },
    SVN: { s1: [0, null, 2025, 0, 2025, 1, '1.00000'] },
    SWE: { s1: [0, null, 2025, 0, 2025, 1, '1.00000'] },
    TUR: {
      s1: [0, null, 2025, 0, 2025, 1, '1.00000'],
      s2: [2.8093, 0, 2025, 2.8093, 2025, 1, '1.00000'],
    },
    USA: {
      s1: [0, null, 2025, 0, 2025, 12, '1.00000'],
      s2: [1.1425, 0, 2025, 1.1425, 2025, 12, '1.00000'],
      s3: [28.7432, 0, 2025, 28.7432, 2025, 12, '1.00000'],
      s4: [32.6441, 0, 2025, 32.6441, 2025, 12, '1.00000'],
    },
  }),
  check(
    'range',
    'no_second_source',
    'researcher-2',
    '2026-12-30',
    'The OECD has 0 at all four levels of pay',
  )
    .own()
    .of({ 'COL NZL': 'whole' }),
  check(
    'recalculated',
    'agrees',
    'lead',
    '2027-01-02',
    'OECD 2025. Checked each side of the bracket and the bills at 67, 100, 133 and 167% of the average single worker’s pay. Zero at all four points.',
    from.oecdTaxSteps,
  ).with(['value', 'year', 'saw', 'sawYear'], {
    COL: { s1: [0, 2025, 0, 2025] },
    NZL: { s1: [0, 2025, 0, 2025] },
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
    .with(['value', 'off', 'year', 'compared'], { CYP: [0.154, 0, 2025, 0.154] }),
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
    .with(['value', 'off', 'year', 'compared'], { ROU: [0.0225, 0, 2025, 0.0225] }),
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
