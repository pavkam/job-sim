import { check, type Check } from '../../kit/check';
import * as from from '../../sources';

export const shortTimeMonths: readonly Check[] = [
  check(
    'second_source',
    'differs_explained',
    'researcher-1',
    '2026-12-30',
    'Rules before the crisis of 2008: "6 months at most in non-recession periods". The law says twelve months today',
    from.ecShortTime,
  )
    .own()
    .with(['value', 'off'], { DEU: [6, 100] }),
  check(
    'second_source',
    'differs_explained',
    'researcher-1',
    '2026-12-30',
    'Rules before the crisis of 2008: "Benefits are normally payable for maximum 3 months". Changed since',
    from.ecShortTime,
  )
    .own()
    .with(['value', 'off'], { AUT: [3, 100] }),
  check(
    'range',
    'agrees',
    'researcher-1',
    '2026-12-30',
    'From 0 to 36. Read in one place, so no second source',
  )
    .own()
    .of({
      'BEL CHE LIE FRA GRC ISL IRL NOR SWE TUR BRA JPN USA CAN IND BGR HRV CYP EST HUN LVA LTU MLT POL NLD CZE SVK SVN ROU GBR KOR':
        'whole',
    }),
  check(
    'second_source',
    'differs_explained',
    'researcher-1',
    '2026-12-30',
    'Rules before the crisis of 2008: "Maximum 13 weeks, as 1 week at work and 1 week receiving UB". Changed since',
    from.ecShortTime,
  )
    .own()
    .with(['value', 'off'], { DNK: [2.991780821917808, 130.8] }),
  check(
    'second_source',
    'differs_explained',
    'researcher-1',
    '2026-12-30',
    'Rules before the crisis of 2008: "and paid for maximum 36 months". Changed since',
    from.ecShortTime,
  )
    .own()
    .with(['value', 'off'], { FIN: [36, -48.9] }),
  check(
    'second_source',
    'agrees',
    'researcher-1',
    '2026-12-30',
    'Rules before the crisis of 2008: "CIGO: 3 consecutive months, renewable up to 12 months"',
    from.ecShortTime,
  )
    .own()
    .with(['value', 'off'], { ITA: [12, 0] }),
  check(
    'second_source',
    'agrees',
    'researcher-1',
    '2026-12-30',
    'Rules before the crisis of 2008: "allowance payable for up to 6 months within a 12 month reference period"',
    from.ecShortTime,
  )
    .own()
    .with(['value', 'off'], { LUX: [6, -2] }),
  check(
    'second_source',
    'agrees',
    'researcher-1',
    '2026-12-30',
    'Rules before the crisis of 2008: "STW: maximum 6 months in case of market"',
    from.ecShortTime,
  )
    .own()
    .with(['value', 'off'], { PRT: [6, 0] }),
  check(
    'second_source',
    'agrees',
    'researcher-1',
    '2026-12-30',
    'Rules before the crisis of 2008: "Maximum 2 years"',
    from.ecShortTime,
  )
    .own()
    .with(['value', 'off'], { ESP: [24, -1.4] }),
  check(
    'range',
    'agrees',
    'researcher-1',
    '2026-12-30',
    'From 0 to 36. Estimated, so no second source',
  )
    .own()
    .of({
      'AFG AGO ALB ARE ARG ARM AUS AZE BDI BEN BFA BGD BHR BHS BIH BLR BLZ BOL BRB BRN BTN BWA CHL CHN CIV CMR COD COG COL COM CPV CRI CUB DJI DOM DZA ECU EGY ETH FJI GAB GEO GHA GIN GMB GNB GTM GUM GUY HKG HND HTI IDN IRN IRQ ISR JAM JOR KAZ KEN KGZ KHM KWT LAO LBN LBR LBY LCA LKA LSO MAC MAR MDA MDG MDV MEX MKD MLI MMR MNE MNG MOZ MRT MUS MWI MYS NAM NCL NER NGA NIC NPL NZL OMN PAK PAN PER PHL PNG PRI PRY PSE PYF QAT RUS RWA SAU SDN SEN SGP SLB SLE SLV SOM SRB STP SUR SWZ TCD TGO THA TJK TKM TLS TON TTO TUN TWN TZA UGA UKR URY UZB VCT VEN VNM VUT WSM YEM ZAF ZMB ZWE WLD':
        'whole',
    }),
];
