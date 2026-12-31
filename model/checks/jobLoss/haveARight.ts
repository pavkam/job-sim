import { check, type Check } from '../../kit/check';
import * as from from '../../sources';

export const haveARight: readonly Check[] = [
  check(
    'range',
    'agrees',
    'researcher-2',
    '2026-12-29',
    'Zero, like the share of all unemployed on benefits',
  )
    .own()
    .of({
      'AGO ARM ATG BDI BEN BFA BGD BLZ BMU BOL BRN BTN BWA CIV CMR COD COG COM CUB CUW CYM DJI DMA DOM EGY ETH FJI FSM GAB GEO GHA GIN GMB GNB GNQ GRD GTM GUY HND HTI IDN IND IRQ JAM KEN KHM KIR KNA LBN LBR LBY LCA LKA LSO MDG MDV MHL MLI MMR MOZ MRT MWI NAM NER NGA NIC NPL NRU PAK PAN PER PLW PNG PRY PSE RWA SDN SEN SGP SLB SLE SLV SOM SSD STP SUR SWZ TCA TCD TGO TLS TON TTO TUV UGA VCT VGB VUT WSM YEM ZMB ZWE':
        'whole',
    }),
  check(
    'range',
    'agrees',
    'researcher-2',
    '2026-12-29',
    'Between the share of all unemployed on the benefit and 1',
  )
    .own()
    .of({
      'ALB ARE ARG AUS AUT BEL BGR BIH BLR BRB CAN CHE CHL COL CPV CYP CZE DNK ECU ESP EST FIN FRA GBR GRC HKG HRV HUN IRL IRN ISR ITA JOR JPN KGZ KOR LAO LTU LUX LVA MDA MEX MKD MLT MNE MNG MUS MYS NLD NOR NZL PHL POL PRT QAT ROU RUS SRB SVK SVN SWE THA TUN TUR TZA UKR URY VEN VNM ZAF':
        'whole',
    }),
  check(
    'source_reread',
    'agrees',
    'researcher-2',
    '2026-12-29',
    'Twelve monthly tables 5.4 re-read: 2,648,931 entered unemployment from work, 2,195,275 of them into SGB III',
  )
    .own()
    .of({ DEU: 'whole' }),
  check(
    'second_source',
    'differs_explained',
    'researcher-2',
    '2026-12-29',
    'Our formula for countries without a measurement gives 1.03, kept at 1: it runs 21% high here',
    from.ilostatUne,
  )
    .own()
    .with(['value', 'off'], { DEU: [1, 20.67] }),
  check(
    'range',
    'agrees',
    'researcher-2',
    '2026-12-29',
    'Between the share of all unemployed on the benefit ({a}) and 1',
  )
    .own()
    .with(['a'], { DEU: [0.5939], USA: [0.27] }),
  check(
    'second_source',
    'differs_explained',
    'researcher-2',
    '2026-12-29',
    'Our formula for countries without a measurement gives 0.42: it runs 14% high here',
    from.ilostatUne,
  )
    .own()
    .with(['value', 'off'], { USA: [0.422, 14.05] }),
];
