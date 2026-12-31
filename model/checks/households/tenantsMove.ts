import { check, type Check } from '../../kit/check';
import * as from from '../../sources';

export const tenantsMove: readonly Check[] = [
  check(
    'range',
    'agrees',
    'researcher-3',
    '2026-12-30',
    'Between 0 and 100%. An estimate has no second source.',
  )
    .own()
    .of({
      'AFG AGO ALB ARE ARG ARM AUS AZE BDI BEN BFA BGD BHR BHS BIH BLR BLZ BOL BRA BRB BRN BTN BWA CAN CHL CHN CIV CMR COD COG COL COM CPV CRI CUB DJI DOM DZA ECU EGY ETH FJI GAB GEO GHA GIN GMB GNB GTM GUM GUY HKG HND HTI IDN IND IRN IRQ ISR JAM JOR JPN KAZ KEN KGZ KHM KOR KWT LAO LBN LBR LBY LCA LKA LSO MAC MAR MDA MDG MDV MEX MKD MLI MMR MNE MNG MOZ MRT MUS MWI MYS NAM NCL NER NGA NIC NPL NZL OMN PAK PAN PER PHL PNG PRI PRY PSE PYF QAT RUS RWA SAU SDN SEN SGP SLB SLE SLV SOM SRB STP SUR SWZ TCD TGO THA TJK TKM TLS TON TTO TUN TUR TWN TZA UGA UKR URY UZB VCT VEN VNM VUT WSM YEM ZAF ZMB ZWE':
        'whole',
    }),
  check(
    'second_source',
    'no_second_source',
    'researcher-3',
    '2026-12-30',
    'No second figure was found.',
  )
    .own()
    .of({
      'AUT BEL BGR CHE CYP CZE DNK ESP EST FIN FRA GRC HRV HUN IRL ISL ITA LTU LUX LVA MLT NLD NOR POL PRT ROU SVK SVN SWE':
        'whole',
    }),
  check(
    'second_source',
    'agrees',
    'researcher-3',
    '2026-12-30',
    'The European Central Bank: tenants change "on average after a rental duration of approximately ten years", about one in ten a year.',
    from.ecbRents2019,
  )
    .own()
    .with(['value', 'off', 'year'], { DEU: [0.1, 18.7, 2019] }),
  check(
    'second_source',
    'agrees',
    'researcher-3',
    '2026-12-30',
    'English Housing Survey: "private renters 4.5 years" in their home on average. One over that is a rough measure of how many move in a year.',
    from.ukEhs2025,
  )
    .own()
    .with(['value', 'off', 'year'], { GBR: [0.2222, -13, 2025] }),
  check(
    'second_source',
    'no_second_source',
    'researcher-3',
    '2026-12-30',
    'Other surveys of the same office give higher shares, as they ask when the household moved in. None was opened.',
  )
    .own()
    .of({ USA: 'whole' }),
];
