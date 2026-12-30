import { check, type Check } from '../../kit/check';

export const capital: readonly Check[] = [
  check(
    'range',
    'agrees',
    'researcher-1',
    '2026-12-30',
    'Between 2% and 40% of assets; no second source for this country',
  )
    .own()
    .of({
      'ALB DZA AGO ATG ARG ARM AUS AUT AZE BGD BRB BLR BEL BLZ BTN BOL BIH BWA BRA BRN BGR BDI KHM CMR CAN CAF CHL CHN COL COM COD COG CRI HRV CUW CYP CZE DNK DJI DMA DOM ECU SLV EST SWZ ETH FJI FIN FRA GAB GMB GEO DEU GHA GRC GRD GTM GIN HND HKG HUN ISL IND IDN IRQ IRL ISR ITA JPN JOR KAZ KEN KOR XKX KWT KGZ LVA LBN LSO LIE LTU LUX MAC MDG MWI MYS MDV MLT MUS MEX FSM MDA MCO MNG MNE MAR MOZ NAM NPL NLD NIC NGA MKD NOR PAK PAN PNG PRY PER PHL POL PRT ROU RUS RWA WSM SMR STP SAU SYC SGP SVK SVN SLB SOM ZAF ESP LKA KNA LCA VCT SWE CHE TJK TZA THA TON TTO TUR UGA UKR ARE GBR USA URY UZB VUT VNM PSE ZMB':
        'whole',
    }),
  check(
    'range',
    'agrees',
    'researcher-1',
    '2026-12-30',
    'Between 2% and 40% of assets; filled by the median of other countries, so no second source',
  )
    .own()
    .of({
      'AFG BEN BFA BHR BHS CIV CPV CUB EGY GNB GUM GUY HTI IRN JAM LAO LBR LBY MLI MMR MRT NCL NER NZL OMN PRI PYF QAT SDN SEN SLE SRB SUR TCD TGO TKM TLS TUN TWN VEN YEM ZWE WLD':
        'whole',
    }),
];
