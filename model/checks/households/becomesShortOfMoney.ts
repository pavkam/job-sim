import { check, type Check } from '../../kit/check';
import * as from from '../../sources';

export const becomesShortOfMoney: readonly Check[] = [
  check(
    'range',
    'no_second_source',
    'researcher-1',
    '2026-12-31',
    'We read no survey of this place that asks the same households twice',
  )
    .own()
    .of({
      'ABW AFG AGO ALB AND ARE ARG ARM ATG AUS AUT AZE BDI BEL BEN BFA BGD BGR BHR BHS BIH BLR BLZ BMU BOL BRA BRB BRN BTN BWA CAF CAN CHE CHL CHN CIV CMR COD COG COL COM CPV CRI CUB CUW CYM CYP CZE DEU DJI DMA DNK DOM DZA ECU EGY ESP EST ETH FIN FJI FRA FRO FSM GAB GBR GEO GHA GIN GMB GNB GNQ GRC GRD GRL GTM GUM GUY HKG HND HRV HTI HUN IDN IND IRL IRN IRQ ISL ISR ITA JAM JOR JPN KAZ KEN KGZ KHM KIR KNA KOR KWT LAO LBN LBR LBY LCA LKA LSO LTU LUX LVA MAC MAR MDA MDG MDV MEX MHL MKD MLI MLT MMR MNE MNG MOZ MRT MUS MWI MYS NAM NCL NER NGA NIC NLD NOR NPL NRU NZL OMN PAK PAN PER PHL PLW PNG POL PRI PRT PRY PSE PYF QAT ROU RUS RWA SAU SDN SEN SGP SLB SLE SLV SMR SOM SRB STP SUR SVK SVN SWE SWZ SXM SYC SYR TCA TCD TGO THA TJK TKM TLS TON TTO TUN TUR TUV TWN TZA UGA UKR URY UZB VCT VEN VIR VNM VUT WLD WSM XKX YEM ZAF ZMB ZWE':
        'whole',
    }),
  check(
    'second_source',
    'agrees',
    'researcher-1',
    '2026-12-31',
    'Table 4: from the same survey, over two years, with about two weeks of pay as the line. Ours is counted with two weeks for this check',
    from.kvwWp2014,
  )
    .own()
    .with(['value', 'off', 'year', 'compared'], { USA: [0.184, -6.1, 2009, 0.173] }),
];
