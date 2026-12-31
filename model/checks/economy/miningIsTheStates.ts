import { check, type Check } from '../../kit/check';
import * as from from '../../sources';

export const miningIsTheStates: readonly Check[] = [
  check('range', 'agrees', 'researcher-3', '2026-12-30', 'Between 0 and 100%.').own().of({
    'AFG AGO ALB ARE ARG ARM AUS AZE BFA BHR CAN CHL CIV CMR COD COG COL DOM DZA ECU GAB GBR GHA GIN GTM GUY IDN IRN IRQ KAZ LBR MDG MEX MLI MMR MNG MOZ MRT MWI NER NGA NLD NOR OMN PER PHL PNG QAT RUS SAU SEN SLB SLE SUR SYC TCD TGO TJK TLS TTO TZA UGA UKR USA ZMB':
      'whole',
  }),
  check(
    'second_source',
    'no_second_source',
    'researcher-3',
    '2026-12-30',
    'No second publisher was found for this country.',
  )
    .own()
    .of({
      'AFG AGO ALB ARE ARG ARM AUS AZE BFA BHR CAN CHL CIV CMR COD COG COL DOM DZA ECU GAB GBR GHA GIN GTM GUY IDN IRN KGZ KWT LBR LBY MDG MEX MLI MMR MNG MOZ MRT MWI NER NGA NLD NOR OMN PER PHL PNG QAT RUS SAU SEN SLB SLE SUR SYC TCD TGO TJK TKM TLS TTO TZA UGA UKR USA ZMB':
        'whole',
    }),
  check(
    'range',
    'agrees',
    'researcher-3',
    '2026-12-30',
    'Between 0 and 100%. An estimate has no second source.',
  )
    .own()
    .of({
      'AUT BDI BEL BEN BGD BGR BHS BIH BLR BLZ BOL BRA BRB BRN BTN BWA CHE CHN COM CPV CRI CUB CYP CZE DEU DJI DNK EGY ESP EST ETH FIN FJI FRA GEO GMB GNB GRC GUM HKG HND HRV HTI HUN IND IRL ISL ISR ITA JAM JOR JPN KEN KHM KOR LAO LBN LCA LKA LSO LTU LUX LVA MAC MAR MDA MDV MKD MLT MNE MUS MYS NAM NCL NIC NPL NZL PAK PAN POL PRI PRT PRY PSE PYF ROU RWA SDN SGP SLV SOM SRB STP SVK SVN SWE SWZ THA TON TUN TUR TWN URY UZB VCT VEN VNM VUT WSM YEM ZAF ZWE':
        'whole',
    }),
  check(
    'second_source',
    'agrees',
    'researcher-3',
    '2026-12-30',
    'Both for 2021, within 10 points.',
    from.eitiSummary,
  )
    .own()
    .with(['value', 'off', 'year', 'compared'], {
      IRQ: [0.843, -2.523, 2021, 0.822],
      KAZ: [0.377, -8.633, 2021, 0.344],
    }),
  check(
    'range',
    'differs_open',
    'researcher-3',
    '2026-12-30',
    'More than mining makes. Either mining is too small in the accounts, or income from savings abroad is in the figure.',
  )
    .own()
    .of({ 'KGZ KWT LBY TKM': 'whole' }),
];
