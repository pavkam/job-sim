import { check, type Check } from '../../kit/check';
import * as from from '../../sources';

export const kind: readonly Check[] = [
  check(
    'second_source',
    'no_second_source',
    'review',
    '2026-12-30',
    'The table that we compared with is out, since its terms do not allow us to use it. We found no other.',
  ).of({
    'ABW AFG AGO ALB ARE ARG ARM ATG AUS AUT AZE BDI BEL BEN BFA BGD BHR BHS BIH BLR BLZ BOL BRA BRB BRN BTN BWA CAF CAN CHE CHL CHN CIV CMR COD COG COL COM CPV CRI CUW CYP CZE DEU DJI DMA DNK DOM DZA ECU EGY ERI ESP EST ETH FIN FJI FRA FSM GAB GBR GEO GHA GIN GMB GNB GNQ GRC GRD GTM GUY HKG HND HRV HTI HUN IDN IND IRL IRN IRQ ISL ISR ITA JAM JOR JPN KAZ KEN KGZ KHM KIR KNA KOR KWT LAO LBN LBR LBY LCA LIE LKA LSO LTU LUX LVA MAC MAR MDA MDG MDV MEX MHL MKD MLI MLT MMR MNE MNG MOZ MRT MUS MWI MYS NAM NER NGA NIC NLD NOR NPL NZL OMN PAK PAN PER PHL PLW PNG POL PRT PRY QAT ROU RUS RWA SAU SDN SEN SGP SLB SLE SLV SMR SOM SRB STP SUR SVK SVN SWE SWZ SXM SYC SYR TCD TGO THA TJK TKM TON TTO TUN TUR TZA UGA UKR URY USA UZB VCT VEN VNM VUT WSM YEM ZAF ZMB ZWE':
      'whole',
  }),
  check(
    'total',
    'agrees',
    'model-architect-2',
    '2026-12-29',
    'Every row and column of the table adds up to its printed count',
  ).of({
    'ABW AFG AGO ALB AND ARE ARG ARM ATG AUS AUT AZE BDI BEL BEN BFA BGD BHR BHS BIH BLR BLZ BOL BRA BRB BRN BTN BWA CAF CAN CHE CHL CHN CIV CMR COD COG COL COM CPV CRI CUW CYP CZE DEU DJI DMA DNK DOM DZA ECU ERI ESP EST ETH FIN FJI FRA FSM GAB GBR GEO GHA GIN GMB GNB GNQ GRC GRD GTM GUY HKG HND HRV HTI HUN IDN IND IRL IRN IRQ ISL ISR ITA JAM JOR JPN KAZ KEN KGZ KHM KIR KNA KOR KWT LAO LBN LBR LBY LCA LIE LKA LSO LTU LUX LVA MAC MAR MDA MDG MDV MEX MHL MKD MLI MLT MMR MNE MNG MOZ MRT MUS MWI MYS NAM NER NGA NIC NLD NOR NPL NRU NZL OMN PAK PAN PER PHL PLW PNG POL PRT PRY QAT ROU RUS RWA SAU SDN SEN SGP SLB SLE SLV SMR SOM SRB SSD STP SUR SVK SVN SWE SWZ SXM SYC SYR TCD TGO THA TJK TKM TLS TON TTO TUN TUR TUV UGA URY USA UZB VCT VEN VNM VUT WSM XKX YEM ZAF ZMB ZWE':
      'whole',
  }),
  check('second_source', 'no_second_source', 'model-architect-2', '2026-12-29', 'Not in IRR').of({
    'AND NRU SSD TLS TUV XKX': 'whole',
  }),
  check(
    'second_source',
    'differs_explained',
    'model-architect-2',
    '2026-12-29',
    'The IMF\'s preliminary table of 30 April 2026 (Appendix II.9, pp. 19-23: Bulgaria, row "Currency board", column "Exchange rate anchor, euro", EMU) still has the currency board of before 1 January 2026',
    from.imfAr2026,
  ).with(['value'], { BGR: [NaN] }),
  check(
    'source_reread',
    'agrees',
    'dev-2',
    '2027-01-02',
    'We read the row and the column from the place of the name on the page. The IMF lists it among the banks that aim at a rate of inflation',
    from.imfAr2026,
  ).with(['value', 'off', 'year', 'saw', 'sawYear'], {
    EGY: { 'target.none.none': [1, 0, 2026, 1, 2026] },
    TZA: { 'target.none.none': [1, 0, 2026, 1, 2026] },
    UKR: { 'target.none.none': [1, 0, 2026, 1, 2026] },
  }),
  check(
    'second_source',
    'no_second_source',
    'researcher-1',
    '2026-12-31',
    'The IMF’s table has no line for it',
  )
    .own()
    .of({ 'GUM PRI': 'dollarised.USD.none', 'NCL PYF': 'peg.EUR.none' }),
  check(
    'source_reread',
    'no_second_source',
    'researcher-3',
    '2026-12-30',
    'Read again in the press release: the board changed the policy rate itself, "to keep prices and the financial system stable". No other source sorts Taiwan into the IMF\'s kinds.',
  )
    .own()
    .of({ TWN: 'target.none.none' }),
];
