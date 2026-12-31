import { check, type Check } from '../../kit/check';
import * as from from '../../sources';

export const lendersAskForRisk: readonly Check[] = [
  check(
    'range',
    'no_second_source',
    'researcher-1',
    '2026-12-30',
    'No rate on loans to companies alone that we could hold it against',
  )
    .own()
    .of({
      'ABW AGO ALB AND ARE ARG ARM AUS AZE BEN BFA BGD BGR BHR BHS BIH BLR BLZ BMU BOL BRA BRB BRN BWA CAN CHE CHL CHN CIV CMR COD COG COK COL CPV CRI CUB CUW CYM CZE DNK DOM DZA ECU EGY ETH FJI GAB GBR GEO GHA GIN GMB GNB GTM GUY HKG HND HTI HUN IDN IMN IND IRN IRQ ISL ISR JAM JOR JPN KAZ KEN KGZ KHM KOR KWT LAO LBN LBR LBY LIE LKA MAC MAR MDA MDG MDV MEX MKD MLI MMR MNE MNG MOZ MSR MUS MWI MYS NAM NER NGA NIC NOR NPL NZL OMN PAK PAN PER PHL PNG POL PRK PRY QAT ROU RUS RWA SAU SDN SEN SGP SLB SLE SLV SOM SRB SUR SWE SWZ SXM SYR TCA TGO THA TJK TTO TUN TUR TWN TZA UGA UKR URY USA UZB VCT VEN VNM YEM ZAF ZMB ZWE':
        'whole',
    }),
  check(
    'range',
    'no_second_source',
    'researcher-1',
    '2026-12-30',
    'Tried on 173 countries as if we did not know them: half are off by less than 1.2 points, nine in ten by less than 3.8',
  )
    .own()
    .of({
      'AFG AIA ALA ASM ATF ATG BDI BLM BTN CAF COM DJI DMA ERI ESH FLK FRO FSM GGY GNQ GRD GRL GUM HMD IOT JEY KIR KNA LCA LSO MAF MCO MHL MNP MRT NCL NFK NIU NRU PCN PLW PRI PSE PYF SGS SHN SMR SPM SSD STP SYC TCD TKM TLS TON TUV VAT VGB VIR VUT WLD WLF WSM XKX':
        'whole',
    }),
  check(
    'second_source',
    'differs_open',
    'researcher-1',
    '2026-12-30',
    'With the safe return, against what companies paid on new loans in 2025 less the inflation expected for the next six years. Ours is higher in all 20 countries of the euro area that we could test. The safe return is an American one for ten years, and we have not shown that this is the whole reason',
    from.ecbMirCompanies,
  )
    .own()
    .with(['value', 'off', 'compared'], {
      AUT: [0.0118, 156.5, 0.0302],
      BEL: [0.0126, 162, 0.033],
      CYP: [0.0186, 105.3, 0.0381],
      DEU: [0.0149, 87.7, 0.0279],
      ESP: [0.00964, 295.2, 0.0381],
      EST: [0.0225, 51, 0.0339],
      FIN: [0.0173, 74.6, 0.0302],
      FRA: [0.0154, 114.4, 0.033],
      GRC: [0.0142, 229.1, 0.0466],
      HRV: [0.00585, 550.9, 0.0381],
      ITA: [0.0134, 228.2, 0.0441],
      LTU: [0.0149, 135.4, 0.0351],
      LUX: [0.0098, 184.7, 0.0279],
      LVA: [0.0187, 103.2, 0.0381],
      MLT: [0.0224, 56.5, 0.0351],
      NLD: [0.00769, 262.6, 0.0279],
      PRT: [0.0151, 151.6, 0.0381],
      SVK: [0.0154, 146.8, 0.0381],
      SVN: [0.0148, 157, 0.0381],
    }),
  check(
    'second_source',
    'agrees',
    'researcher-1',
    '2026-12-30',
    'With the safe return, against what companies paid on new loans in 2025 less the inflation expected for the next six years. Ours is higher in all 20 countries of the euro area that we could test. The safe return is an American one for ten years, and we have not shown that this is the whole reason',
    from.ecbMirCompanies,
  )
    .own()
    .with(['value', 'off', 'compared'], { IRL: [0.0238, 38.8, 0.033] }),
];
