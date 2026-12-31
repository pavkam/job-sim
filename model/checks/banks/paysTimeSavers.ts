import { check, type Check } from '../../kit/check';

export const paysTimeSavers: readonly Check[] = [
  check('range', 'no_second_source', 'researcher-1', '2026-12-30', 'No second publisher read yet')
    .own()
    .of({
      'ABW AGO ALB ARG ARM ATG AUT AZE BEL BGD BHS BIH BLR BLZ BOL BRN BTN BWA COD CPV CRI CYP DEU DMA DOM DZA ECU EGY ESP EST FIN FJI FRA GEO GHA GMB GRD GTM GUY HND HRV HTI IRL ITA JAM JOR KEN KGZ KHM KNA LBR LCA LSO LTU LUX LVA MAC MDA MDG MDV MLT MNE MOZ MUS NAM NGA NIC NLD PNG PRT QAT RWA SLB SLE SMR SSD STP SUR SVK SVN SWZ SYC TLS TON TTO UKR URY UZB VCT VNM VUT WSM ZWE':
        'whole',
    }),
  check(
    'range',
    'no_second_source',
    'researcher-1',
    '2026-12-30',
    'The rate of the central bank was {a}% on average that year. No second publisher read yet',
  )
    .own()
    .with(['a'], {
      BRA: [10.96],
      CHE: [0.15],
      CHL: [6.13],
      CHN: [3.34],
      COL: [9.33],
      CZE: ['3.60'],
      HKG: [4.58],
      HUN: ['6.50'],
      IDN: [5.27],
      KOR: ['2.60'],
      KWT: ['3.90'],
      MAR: [2.29],
      MEX: [8.25],
      MKD: [5.25],
      MYS: [2.88],
      NOR: [4.27],
      NZL: [3.17],
      ROU: ['6.50'],
      RUS: [17.83],
      THA: [1.71],
      TUR: [42.83],
      ZAF: [7.19],
    }),
];
