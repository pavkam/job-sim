import { check, type Check } from '../../kit/check';

export const profitsFromAbroad: readonly Check[] = [
  check('range', 'agrees', 'researcher-3', '2026-12-30', 'Between 0 and 1 of GDP.').own().of({
    'ABW AGO ALB AND ARG ARM ATG AUS AUT AZE BDI BEL BEN BFA BGD BGR BHR BHS BIH BLR BLZ BMU BOL BRA BRN BTN BWA CAN CHE CHL CHN CIV CMR COD COL COM CPV CRI CUW CYM CYP CZE DEU DJI DMA DNK DOM DZA ECU EGY ESP EST ETH FIN FJI FRA FRO GBR GEO GHA GIN GMB GNB GRC GRD GTM GUY HKG HND HRV HTI HUN IDN IND IRL IRQ ISL ISR ITA JAM JOR JPN KAZ KEN KGZ KHM KIR KNA KOR KWT LAO LBN LBR LBY LCA LKA LSO LTU LVA MAC MAR MDA MDG MDV MEX MHL MKD MLI MNE MNG MOZ MRT MUS MWI MYS NAM NER NGA NIC NLD NOR NPL NRU NZL OMN PAK PAN PER PHL PLW PNG POL PRT PRY QAT ROU RUS RWA SAU SDN SEN SGP SLB SLE SLV SMR SRB STP SUR SVK SVN SWE SWZ SXM SYC THA TJK TLS TON TTO TUN TUR TUV TZA UGA UKR URY USA UZB VCT VEN VNM VUT WLD WSM ZAF ZMB ZWE':
      'whole',
  }),
  check(
    'second_source',
    'no_second_source',
    'researcher-3',
    '2026-12-30',
    'No second publisher of equity income by country was found; the IMF collects it from the central banks.',
  )
    .own()
    .of({
      'ABW AGO ALB AND ARG ARM ATG AUS AUT AZE BDI BEL BEN BFA BGD BGR BHR BIH BLR BLZ BMU BOL BRA BTN BWA CAN CHE CHL CIV CMR COD COL CPV CRI CUW CYM CYP CZE DEU DMA DNK DOM DZA ECU EGY ESP EST ETH FIN FJI FRA GBR GEO GHA GIN GMB GNB GRC GRD GTM HKG HND HRV HUN IDN IND IRL IRQ ISL ISR ITA JPN KAZ KEN KGZ KHM KIR KNA KOR KWT LAO LBN LBR LBY LCA LKA LTU LUX LVA MAC MAR MDA MDG MDV MEX MHL MKD MLI MLT MNE MNG MOZ MRT MUS MYS NAM NER NGA NIC NLD NOR NPL NRU NZL OMN PAK PAN PER PHL PNG POL PRT PRY ROU RWA SDN SEN SLB SLE SLV SMR SRB STP SUR SVK SVN SWE SWZ SXM SYC THA TJK TLS TON TTO TUN TUR TUV UGA UKR URY USA UZB VCT VEN VUT WSM ZAF ZMB ZWE':
        'whole',
    }),
  check(
    'range',
    'agrees',
    'researcher-3',
    '2026-12-30',
    'A median of measured shares, between 0 and 1 of GDP.',
  )
    .own()
    .of({ 'AFG ARE BRB COG CUB GAB GUM IRN MMR NCL PRI PSE PYF SOM TCD TGO TKM TWN YEM': 'whole' }),
  check(
    'range',
    'differs_explained',
    'researcher-3',
    '2026-12-30',
    'Above the whole GDP: a financial centre whose holding companies receive the profits of firms abroad and pass them on.',
  )
    .own()
    .of({ 'LUX MLT': 'whole' }),
];
