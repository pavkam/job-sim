import { check, type Check } from '../../kit/check';
import * as from from '../../sources';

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
    'recalculated',
    'agrees',
    'lead',
    '2027-01-02',
    'Median of {a} published donor ratios. Excluded income proxies and other fills. Recalculation at table precision.',
    from.imfPayments,
  ).with(['value', 'off', 'year', 'saw', 'sawYear', 'a'], {
    AFG: [0, null, 2023, 0, 2023, 15],
    ARE: [0.0272, 0, 2023, 0.0272, 2023, 58],
    BRB: [0.0272, 0, 2023, 0.0272, 2023, 58],
    COG: [0.0007, 0, 2023, 0.0007, 2023, 38],
    CUB: [0.0017, 0, 2023, 0.0017, 2023, 48],
    GAB: [0.0017, 0, 2023, 0.0017, 2023, 48],
    GUM: [0.0272, 0, 2023, 0.0272, 2023, 58],
    IRN: [0.0017, 0, 2023, 0.0017, 2023, 48],
    MMR: [0.0007, 0, 2023, 0.0007, 2023, 38],
    NCL: [0.0272, 0, 2023, 0.0272, 2023, 58],
    PRI: [0.0272, 0, 2023, 0.0272, 2023, 58],
    PSE: [0.0007, 0, 2023, 0.0007, 2023, 38],
    PYF: [0.0272, 0, 2023, 0.0272, 2023, 58],
    SOM: [0, null, 2023, 0, 2023, 15],
    TCD: [0, null, 2023, 0, 2023, 15],
    TGO: [0.0007, 0, 2023, 0.0007, 2023, 38],
    TKM: [0.0017, 0, 2023, 0.0017, 2023, 48],
    TWN: [0.0272, 0, 2023, 0.0272, 2023, 58],
    YEM: [0, null, 2023, 0, 2023, 15],
  }),
  check(
    'recalculated',
    'agrees',
    'lead',
    '2027-01-02',
    'IMF CD_T direct equity only, including retained earnings, over World Bank GDP of 2022–2023.',
    from.imfPayments,
  ).with(['value', 'year', 'saw', 'sawYear'], { ETH: [0, 2023, 0, 2023] }),
  check(
    'recalculated',
    'agrees',
    'lead',
    '2027-01-02',
    'IMF CD_T direct and portfolio equity, including retained earnings, over World Bank GDP of 2021–2022–2023.',
    from.imfPayments,
  ).with(['value', 'off', 'year', 'saw', 'sawYear'], {
    KWT: [0.1418, 0, 2023, 0.1418, 2023],
    SWZ: [0.0078, 0, 2023, 0.0078, 2023],
  }),
  check(
    'range',
    'differs_explained',
    'researcher-3',
    '2026-12-30',
    'Above the whole GDP: a financial centre whose holding companies receive the profits of firms abroad and pass them on.',
  )
    .own()
    .of({ 'LUX MLT': 'whole' }),
  check(
    'recalculated',
    'agrees',
    'lead',
    '2027-01-02',
    'IMF CD_T direct and portfolio equity, including retained earnings, over World Bank GDP of 2022–2023.',
    from.imfPayments,
  ).with(['value', 'year', 'saw', 'sawYear'], { NPL: [0, 2023, 0, 2023] }),
];
