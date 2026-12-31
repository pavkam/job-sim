import { check, every, type Check } from '../../kit/check';
import * as from from '../../sources';

export const byIndustry: readonly Check[] = [
  check(
    'range',
    'agrees',
    'researcher-1',
    '2026-12-31',
    'Between 0 and 10. The parts of every purchase add up to 1, and so do the shares of every band (scripts/data/spending_bands.mjs)',
  )
    .own()
    .of({
      'AFG AGO ALB ARE ARG ARM AUS AUT AZE BDI BEL BEN BFA BGD BGR BHR BHS BIH BLR BLZ BOL BRA BRB BRN BTN BWA CAN CHE CHL CHN CIV CMR COD COG COL COM CPV CRI CUB CYP CZE DEU DJI DNK DOM DZA ECU EGY ESP EST ETH FIN FJI FRA GAB GBR GEO GHA GIN GMB GNB GRC GTM GUM GUY HKG HND HRV HTI HUN IDN IND IRL IRN IRQ ISL ISR ITA JAM JOR JPN KAZ KEN KGZ KHM KOR KWT LAO LBN LBR LBY LCA LKA LSO LTU LUX LVA MAC MAR MDA MDG MDV MEX MKD MLI MLT MMR MNE MNG MOZ MRT MUS MWI MYS NAM NCL NER NGA NIC NLD NOR NPL NZL OMN PAK PAN PER PHL PNG POL PRI PRT PRY PSE PYF QAT ROU RUS RWA SAU SDN SEN SGP SLB SLE SLV SOM SRB STP SUR SVK SVN SWE SWZ TCD TGO THA TJK TKM TLS TON TTO TUN TUR TWN TZA UGA UKR URY UZB VCT VEN VNM VUT WLD WSM XKX YEM ZAF ZMB ZWE':
        every(280),
    }),
  check(
    'recalculated',
    'agrees',
    'researcher-2',
    '2026-12-31',
    'Worked out again as the middle of the measured countries, with a script of its own',
  ).of({
    'AFG AGO ALB ARE ARG ARM AUS AZE BDI BEN BFA BGD BHR BHS BIH BLR BLZ BOL BRA BRB BRN BTN BWA CAN CHE CHL CHN CIV CMR COD COG COL COM CPV CRI CUB DJI DOM DZA ECU EGY ETH FJI GAB GEO GHA GIN GMB GNB GTM GUM GUY HKG HND HTI IDN IND IRN IRQ ISL ISR ITA JAM JOR JPN KAZ KEN KGZ KHM KOR KWT LAO LBN LBR LBY LCA LKA LSO MAC MAR MDA MDG MDV MEX MLI MMR MNG MOZ MRT MUS MWI MYS NAM NCL NER NGA NIC NPL NZL OMN PAK PAN PER PHL PNG PRI PRY PSE PYF QAT RUS RWA SAU SDN SEN SGP SLB SLE SLV SOM STP SUR SWZ TCD TGO THA TJK TKM TLS TON TTO TUN TWN TZA UGA UKR URY UZB VCT VEN VNM VUT WLD WSM YEM ZAF ZMB ZWE':
      every(280),
  }),
  check(
    'second_source',
    'no_second_source',
    'researcher-1',
    '2026-12-31',
    'Only one survey by income band was read for this country',
  )
    .own()
    .of({
      'AUT BEL BGR CYP CZE DEU DNK ESP EST FIN FRA GBR GRC HRV HUN IRL LTU LUX LVA MKD MLT MNE NLD NOR POL PRT ROU SRB SVK SVN SWE TUR USA XKX':
        every(280),
    }),
  check(
    'recalculated',
    'agrees',
    'researcher-2',
    '2026-12-31',
    'Worked out again from a fresh download of the survey, with a script of its own',
  ).of({
    'AUT BEL BGR CYP CZE DEU DNK ESP EST FIN FRA GBR GRC HRV HUN IRL LTU LUX LVA MKD MLT MNE NLD NOR POL PRT ROU SRB SVK SVN SWE TUR XKX':
      every(280),
  }),
  check(
    'range',
    'differs_open',
    'researcher-2',
    '2026-12-31',
    'Read rightly, but the survey of this country has no rent that owners save, and most others have. So housing is too small here, most of all for the rich, who own',
  ).of({
    'CZE GBR MKD MLT':
      'd1.real_estate d2.real_estate d3.real_estate d4.real_estate d5.real_estate d6.real_estate d7.real_estate d8.real_estate d9.real_estate d10.real_estate',
  }),
  check(
    'source_reread',
    'agrees',
    'researcher-2',
    '2026-12-29',
    'By hand from hbs_str_t223 and t211, DE 2020: CP111 share of the 45 mapped COICOP groups, first fifth against all households. Per mille alone gives 34/44 = 0.773',
    from.eurostatHbs,
  ).with(['value', 'off', 'saw'], { DEU: { 'd1.food_service': [0.77, 0.76, 0.7642] } }),
  check(
    'second_source',
    'no_second_source',
    'researcher-2',
    '2026-12-29',
    'The OECD distribution of household consumption by income fifth (DF_CONS_INC) has no Germany',
  ).of({ DEU: 'd1.food_service' }),
  check(
    'source_reread',
    'agrees',
    'researcher-2',
    '2026-12-29',
    'CP041 plus CP042, first fifth',
    from.eurostatHbs,
  ).with(['value', 'off', 'saw'], { DEU: { 'd1.real_estate': [1.239, 0.73, 1.23] } }),
  check(
    'source_reread',
    'agrees',
    'researcher-2',
    '2026-12-29',
    'Same, fifth fifth (QU5)',
    from.eurostatHbs,
  ).with(['value', 'off'], { DEU: { 'd10.food_service': [1.096, -0.27] } }),
  check(
    'source_reread',
    'agrees',
    'researcher-2',
    '2026-12-29',
    'CP041 plus CP042, fifth fifth',
    from.eurostatHbs,
  ).with(['value', 'off'], { DEU: { 'd10.real_estate': [0.887, -0.28] } }),
  check(
    'total',
    'differs_open',
    'researcher-1',
    '2026-12-31',
    'The parts of five purchases behind it add up to 1.2 to 1.32, not to 1. To be worked out again once a person has saved the table',
  )
    .own()
    .of({ USA: every(280) }),
  check(
    'source_reread',
    'agrees',
    'researcher-2',
    '2026-12-29',
    'By hand from Table 1110: food away from home 1,613 of 31,900 (lowest tenth) against 3,933 of 77,280 (all), cash contributions and personal insurance and pensions taken off both totals. The small gap is the base: the script divides by the sum of the items it maps',
    from.blsCe2023,
  ).with(['value', 'off'], { USA: { 'd1.food_service': [0.865, 1.43] } }),
  check(
    'second_source',
    'no_second_source',
    'researcher-2',
    '2026-12-29',
    'The OECD distribution of household consumption by income fifth (DF_CONS_INC) has values for the US only for social transfers in kind, not for spending by purpose',
  ).of({ USA: 'd1.food_service' }),
  check(
    'source_reread',
    'agrees',
    'researcher-2',
    '2026-12-29',
    'Same, highest tenth: 8,982 of 180,758. Off by 2.5% for the same reason',
    from.blsCe2023,
  ).with(['value', 'off'], { USA: { 'd10.food_service': [1.066, -2.47] } }),
  check(
    'range',
    'differs_open',
    'researcher-2',
    '2026-12-31',
    'Read rightly, but the parts of housing in the survey add up to much less than its total (all households: 86 of 296 per mille), so rent is too small here',
  ).of({
    XKX: 'd1.real_estate d2.real_estate d3.real_estate d4.real_estate d5.real_estate d6.real_estate d7.real_estate d8.real_estate d9.real_estate d10.real_estate',
  }),
];
