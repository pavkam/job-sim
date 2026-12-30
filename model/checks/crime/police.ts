import { check, type Check } from '../../kit/check';
import * as from from '../../sources';

export const police: readonly Check[] = [
  check(
    'source_reread',
    'agrees',
    'reviewer-2',
    '2026-12-29',
    'Read again at Eurostat, crim_just_job, police officers per 100,000 people, {a}, the latest year it has. Difference in percent.',
    from.eurostatCrimJustJob,
  ).with(['value', 'off', 'a'], {
    ALB: [347.06, 0.012, 2023],
    AUT: [357.84, -0.011, 2024],
    BEL: [342.77, 0.009, 2024],
    BGR: [452.32, -0.004, 2024],
    BIH: [435.58, 0.005, 2012],
    CHE: [212.74, -0.019, 2024],
    CYP: [564.9, 0, 2024],
    CZE: [369.14, -0.011, 2024],
    DEU: [320.38, 0.006, 2024],
    DNK: [194.25, 0.026, 2024],
    ESP: [378.97, 0.008, 2024],
    EST: [271.19, 0.004, 2024],
    FIN: [139.37, 0.022, 2024],
    FRA: [361.25, 0.014, 2022],
    GRC: [559.19, 0.002, 2024],
    HRV: [521.68, 0.004, 2024],
    HUN: [375.84, -0.011, 2024],
    IRL: [331.34, -0.012, 2024],
    ISL: [205.18, 0.01, 2024],
    ITA: [398.9, 0, 2020],
    LIE: [342.37, 0.009, 2024],
    LTU: [262.31, -0.004, 2023],
    LUX: [395.51, -0.003, 2024],
    LVA: [206.11, -0.005, 2024],
    MKD: [470.7, 0, 2017],
    MLT: [381.76, 0.01, 2024],
    MNE: [561.67, 0.005, 2024],
    NLD: [290.75, 0.017, 2024],
    NOR: [168.42, -0.012, 2014],
    POL: [265.54, -0.015, 2024],
    PRT: [437.53, -0.007, 2024],
    ROU: [269.6, 0, 2024],
    SRB: [596.34, -0.007, 2015],
    SVK: [345.83, -0.009, 2024],
    SVN: [321.1, 0, 2024],
    SWE: [225.97, 0.013, 2024],
    TUR: [578.48, 0.003, 2024],
    XKX: [457.66, 0.009, 2020],
  }),
  check(
    'range',
    'agrees',
    'researcher-3',
    '2026-12-29',
    'between 50 and 1,500 per 100,000; UNODC, the second source, was down for maintenance on 2026-12-29',
  )
    .own()
    .of({
      'ALB AUT BEL BGR BIH CHE CYP CZE DEU DNK ESP EST FIN FRA GRC HRV HUN IRL ISL ITA LIE LTU LUX LVA MKD MLT MNE NLD NOR POL PRT ROU SRB SVK SVN SWE TUR XKX':
        'whole',
    }),
];
