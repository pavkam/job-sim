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
    'range',
    'no_second_source',
    'researcher-2',
    '2026-12-30',
    'The OECD has 0 at all four levels of pay',
  )
    .own()
    .of({ 'COL NZL': 'whole' }),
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
