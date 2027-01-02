import { check, type Check } from '../../kit/check';
import * as from from '../../sources';

export const companyPays: readonly Check[] = [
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
    AUS: { s1: [0.0608, 0, 2025, 0.0608, 2025] },
    AUT: { s1: [0.2761, 0, 2025, 0.2761, 2025], s2: [0.1298, 0, 2025, 0.1298, 2025] },
    BEL: {
      s1: [0.2623, 0, 2025, 0.2623, 2025],
      s2: [0.2922, 0, 2025, 0.2922, 2025],
      s3: [0.2722, 0, 2025, 0.2722, 2025],
    },
    CAN: {
      s1: [0.1108, 0, 2025, 0.1108, 2025],
      s2: [0.0659, 0, 2025, 0.0659, 2025],
      s3: [0.0293, 0, 2025, 0.0293, 2025],
      s4: [0.0195, 0, 2025, 0.0195, 2025],
    },
    CHL: {
      s1: [0.0037, 0, 2025, 0.0037, 2025],
      s2: [0.0038, 0, 2025, 0.0038, 2025],
      s3: [0.0037, 0, 2025, 0.0037, 2025],
      s4: [0.0038, 0, 2025, 0.0038, 2025],
    },
    CRI: { s1: [0.2462, 0, 2025, 0.2462, 2025] },
    DNK: { s1: [0.01, 0, 2025, 0.01, 2025], s2: [0, null, 2025, 0, 2025] },
    EST: { s1: [0.338, 0, 2025, 0.338, 2025] },
    FRA: {
      s1: [0.297, 0, 2025, 0.297, 2025],
      s2: [0.4984, 0, 2025, 0.4984, 2025],
      s3: [0.6138, 0, 2025, 0.6138, 2025],
      s4: [0.5141, 0, 2025, 0.5141, 2025],
      s5: [0.3671, 0, 2025, 0.3671, 2025],
      s6: [0.3242, 0, 2025, 0.3242, 2025],
    },
    IRL: {
      s1: [0.1118, 0, 2025, 0.1118, 2025],
      s2: [0.1117, 0, 2025, 0.1117, 2025],
      s3: [0.1118, 0, 2025, 0.1118, 2025],
      s4: [0.1117, 0, 2025, 0.1117, 2025],
    },
    KOR: {
      s1: [0.1106, 0, 2025, 0.1106, 2025],
      s2: [0.1101, 0, 2025, 0.1101, 2025],
      s3: [0.0656, 0, 2025, 0.0656, 2025],
      s4: [0.0206, 0, 2025, 0.0206, 2025],
      s5: [0, null, 2025, 0, 2025],
    },
    LTU: { s1: [0.0179, 0, 2025, 0.0179, 2025] },
    MEX: {
      s1: [0.124, 0, 2025, 0.124, 2025],
      s2: [0.076, 0, 2025, 0.076, 2025],
      s3: [0, null, 2025, 0, 2025],
    },
    NLD: {
      s1: [0.1271, 0, 2025, 0.1271, 2025],
      s2: [0.1239, 0, 2025, 0.1239, 2025],
      s3: [0.058, 0, 2025, 0.058, 2025],
      s4: [0, null, 2025, 0, 2025],
    },
    POL: { s1: [0.163, 0, 2025, 0.163, 2025], s2: [0.0369, 0, 2025, 0.0369, 2025] },
    SVK: { s1: [0.322, 0, 2025, 0.322, 2025], s2: [0.118, 0, 2025, 0.118, 2025] },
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
      s1: [0.064, 0, 2025, 0.064, 2025, 1, '1.00000'],
      s2: [0.053, 0, 2025, 0.053, 2025, 1, '1.00000'],
    },
    CZE: {
      s1: [0.338, 0, 2025, 0.338, 2025, 12, '1.00000'],
      s2: [0.09, 0, 2025, 0.09, 2025, 12, '1.00000'],
    },
    DEU: {
      s1: [0.2095, 0, 2025, 0.2095, 2025, 1, '1.00000'],
      s2: [0.106, 0, 2025, 0.106, 2025, 1, '1.00000'],
      s3: [0, null, 2025, 0, 2025, 1, '1.00000'],
    },
    ESP: {
      s1: [0.3057, 0, 2025, 0.3057, 2025, 1, '1.00000'],
      s2: [0, null, 2025, 0, 2025, 1, '1.00000'],
    },
    FIN: { s1: [0.2046, 0, 2025, 0.2046, 2025, 1, '1.00000'] },
    GBR: {
      s1: [0, null, 2025, 0, 2025, 12, '1.00000'],
      s2: [0.15, 0, 2025, 0.15, 2025, 12, '1.00000'],
    },
    GRC: {
      s1: [0.2179, 0, 2025, 0.2179, 2025, 12, '1.00000'],
      s2: [0, null, 2025, 0, 2025, 12, '1.00000'],
    },
    HUN: { s1: [0.13, 0, 2025, 0.13, 2025, 1, '1.00000'] },
    ISL: { s1: [0.0635, 0, 2025, 0.0635, 2025, 1, '1.00000'] },
    ISR: {
      s1: [0.045, 0, 2025, 0.045, 2025, 12, '1.00000'],
      s2: [0.076, 0, 2025, 0.076, 2025, 12, '1.00000'],
      s3: [0, null, 2025, 0, 2025, 12, '1.00000'],
    },
    ITA: {
      s1: [0.3158, 0, 2025, 0.3158, 2025, 1, '1.00000'],
      s2: [0, null, 2025, 0, 2025, 1, '1.00000'],
    },
    JPN: {
      s1: [0.1566, 0, 2025, 0.1566, 2025, 12, 1.01622],
      s2: [0.0641, 0, 2025, 0.0641, 2025, 12, 1.01622],
      s3: [0.0133, 0, 2025, 0.0133, 2025, 12, 1.01622],
    },
    LUX: {
      s1: [0.1365, 0, 2025, 0.1365, 2025, 1, '1.00000'],
      s2: [0, null, 2025, 0, 2025, 1, '1.00000'],
    },
    LVA: {
      s1: [0.2359, 0, 2025, 0.2359, 2025, 1, '1.00000'],
      s2: [0, null, 2025, 0, 2025, 1, '1.00000'],
    },
    NOR: { s1: [0.13, 0, 2025, 0.13, 2025, 1, '1.00000'] },
    PRT: { s1: [0.2375, 0, 2025, 0.2375, 2025, 1, '1.00000'] },
    SVN: { s1: [0.166, 0, 2025, 0.166, 2025, 1, '1.00000'] },
    SWE: { s1: [0.3142, 0, 2025, 0.3142, 2025, 1, '1.00000'] },
    TUR: {
      s1: [0.1852, 0, 2025, 0.1852, 2025, 1, '1.00000'],
      s2: [0, null, 2025, 0, 2025, 1, '1.00000'],
    },
    USA: {
      s1: [0.0825, 0, 2025, 0.0825, 2025, 12, '1.00000'],
      s2: [0.0765, 0, 2025, 0.0765, 2025, 12, '1.00000'],
      s3: [0.0145, 0, 2025, 0.0145, 2025, 12, '1.00000'],
      s4: [0.0235, 0, 2025, 0.0235, 2025, 12, '1.00000'],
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
      s1: [0.154, 0, 2025, 0.154, 2025],
      s2: [0.049, 0, 2025, 0.049, 2025],
      s3: [0.02, 0, 2025, 0.02, 2025],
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
  ).with(['value', 'off', 'year', 'saw', 'sawYear'], {
    ROU: { s1: [0.0225, 0, 2025, 0.0225, 2025] },
  }),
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
