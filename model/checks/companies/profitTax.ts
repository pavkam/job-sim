import { check, type Check } from '../../kit/check';

export const profitTax: readonly Check[] = [
  check('range', 'no_second_source', 'researcher-1', '2026-12-30', 'Between 0 and 50%').of({
    'BEN COD GAB HTI KEN MSR NGA PNG LCA SEN LKA TTO ZMB AUS CRI MEX HND BEL ESP TUR GBR AGO ATG CHN CIV DJI DMA FJI JAM LBR MRT MCO MNG PAN PHL SYC SLE URY SWZ GTM KNA AND ARM ABW BRB BIH BWA BRA BRN BGR BFA CPV CMR COG HRV DOM EGY FRO GRL GRD HKG IND IDN LIE MAC MYS MDA MAR NAM MKD PAK PRY PER QAT ROU VCT WSM SMR SGP ZAF TGO UKR ARE AUT CAN CHL CZE FRA DEU HUN IRL ISR ITA JPN KOR LTU LUX NLD PRT SVK SWE CHE USA POL DNK EST GRC NOR SVN NZL ALB CUW GEO KWT MDV MUS MNE OMN SRB UZB ARG MLT COL AZE COK JOR KAZ SAU THA TUN VNM FIN ISL LVA AIA BHS BHR GGY BLZ BMU VGB CYM IMN JEY TCA':
      'whole',
  }),
  check(
    'range',
    'no_second_source',
    'researcher-1',
    '2026-12-30',
    'We guessed 145 known countries in the same way, each as if it weren’t known. Half of the guesses were off by less than 4 points, nine in ten by less than 15',
  ).of({
    'AFG BDI BGD BLR BOL BTN COM CUB CYP DZA ECU ETH GHA GIN GMB GNB GUM GUY IRN IRQ KGZ KHM LAO LBN LBY LSO MDG MLI MMR MOZ MWI NCL NER NIC NPL PRI PSE PYF RUS RWA SDN SLB SLV SOM STP SUR TCD TJK TKM TLS TON TWN TZA UGA VEN VUT YEM ZWE WLD':
      'whole',
  }),
];
