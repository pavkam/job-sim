import { check, type Check } from '../../kit/check';

export const profitTax: readonly Check[] = [
  check('range', 'no_second_source', 'researcher-1', '2026-12-30', 'Between 0 and 50%').of({
    'ABW AGO AIA ALB AND ARE ARG ARM ATG AUS AUT AZE BEL BEN BFA BGR BHR BHS BIH BLZ BMU BRA BRB BRN BWA CAN CHE CHL CHN CIV CMR COD COG COK COL CPV CRI CUW CYM CZE DEU DJI DMA DNK DOM EGY ESP EST FIN FJI FRA FRO GAB GBR GEO GGY GRC GRD GRL GTM HKG HND HRV HTI HUN IDN IMN IND IRL ISL ISR ITA JAM JEY JOR JPN KAZ KEN KNA KOR KWT LBR LCA LIE LKA LTU LUX LVA MAC MAR MCO MDA MDV MEX MKD MLT MNE MNG MRT MSR MUS MYS NAM NGA NLD NOR NZL OMN PAK PAN PER PHL PNG POL PRT PRY QAT ROU SAU SEN SGP SLE SMR SRB SVK SVN SWE SWZ SYC TCA TGO THA TTO TUN TUR UKR URY USA UZB VCT VGB VNM WSM ZAF ZMB':
      'whole',
  }),
  check(
    'range',
    'no_second_source',
    'researcher-1',
    '2026-12-30',
    'We guessed 145 known countries in the same way, each as if it weren’t known. Half of the guesses were off by less than 4 points, nine in ten by less than 15',
  ).of({
    'AFG BDI BGD BLR BOL BTN COM CUB CYP DZA ECU ETH GHA GIN GMB GNB GUM GUY IRN IRQ KGZ KHM LAO LBN LBY LSO MDG MLI MMR MOZ MWI NCL NER NIC NPL PRI PSE PYF RUS RWA SDN SLB SLV SOM STP SUR TCD TJK TKM TLS TON TWN TZA UGA VEN VUT WLD YEM ZWE':
      'whole',
  }),
];
