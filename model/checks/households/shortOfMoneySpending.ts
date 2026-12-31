import { check, type Check } from '../../kit/check';

export const shortOfMoneySpending: readonly Check[] = [
  check(
    'range',
    'no_second_source',
    'researcher-1',
    '2026-12-30',
    'Only two surveys to learn from',
  ).of({
    'ABW AFG AGO AIA ALA ALB AND ARE ARG ARM ASM ATF ATG AUS AUT AZE BDI BEL BEN BFA BGD BGR BHR BHS BIH BLM BLR BLZ BMU BOL BRA BRB BRN BTN BWA CAF CAN CHE CHL CHN CIV CMR COD COG COK COL COM CPV CRI CUB CUW CYM CYP CZE DEU DJI DMA DNK DOM DZA ECU EGY ERI ESH ESP EST ETH FIN FJI FLK FRA FRO FSM GAB GBR GEO GGY GHA GIN GMB GNB GNQ GRC GRD GRL GTM GUM GUY HKG HMD HND HRV HTI HUN IDN IMN IND IOT IRL IRN IRQ ISL ISR ITA JAM JEY JOR JPN KAZ KEN KGZ KHM KIR KNA KOR KWT LAO LBN LBR LBY LCA LIE LKA LSO LTU LUX LVA MAC MAF MAR MCO MDA MDG MDV MHL MKD MLI MLT MMR MNE MNG MNP MOZ MRT MSR MUS MWI MYS NAM NCL NER NFK NGA NIC NIU NLD NOR NPL NRU NZL OMN PAK PAN PCN PER PHL PLW PNG POL PRI PRK PRT PRY PSE PYF QAT ROU RUS RWA SAU SDN SEN SGP SGS SHN SLB SLE SLV SMR SOM SPM SRB SSD STP SUR SVK SVN SWE SWZ SXM SYC SYR TCA TCD TGO THA TJK TKM TLS TON TTO TUN TUR TUV TWN TZA UGA UKR URY UZB VAT VCT VEN VGB VIR VNM VUT WLD WLF WSM XKX YEM ZAF ZMB ZWE':
      'whole',
  }),
  check('range', 'no_second_source', 'researcher-1', '2026-12-30', 'Only two surveys to learn from')
    .own()
    .of({ 'GIB GLP GUF MTQ REU TKL': 'whole' }),
  check(
    'range',
    'no_second_source',
    'researcher-1',
    '2026-12-30',
    'The table of the survey has no spending',
  ).of({ MEX: 'whole' }),
  check('range', 'no_second_source', 'researcher-1', '2026-12-30', 'No second source read').of({
    USA: 'whole',
  }),
];
