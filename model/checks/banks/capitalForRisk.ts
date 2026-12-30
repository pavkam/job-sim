import { check, type Check } from '../../kit/check';

export const capitalForRisk: readonly Check[] = [
  check(
    'range',
    'agrees',
    'researcher-1',
    '2026-12-30',
    'At least the 8% that the Basel rules ask for, at most 60%; no second source for this country',
  )
    .own()
    .of({
      'ALB DZA ARG ARM AUS AUT AZE BHR BGD BLR BEL BTN BOL BIH BWA BRA BRN BGR BDI KHM CMR CAN CAF CHL CHN COL COG CRI HRV CYP CZE DNK DJI DOM ECU EGY SLV GNQ EST SWZ ETH FJI FIN FRA GAB GEO DEU GHA GRC GTM GIN HND HKG HUN ISL IND IDN IRL ISR ITA JPN JOR KAZ KEN KOR KWT KGZ LVA LBN LSO LTU LUX MAC MDG MWI MYS MDV MLT MRT MUS MEX MDA MOZ MMR NAM NPL NLD NZL NGA MKD NOR OMN PAK PAN PRY PER PHL POL PRT QAT ROU RUS RWA WSM SAU SEN SYC SLE SGP SVK SVN SLB ZAF SSD ESP LKA VCT SWE CHE TJK TZA THA TON TTO TUN TUR UGA UKR ARE GBR USA URY UZB VUT VNM ZMB':
        'whole',
    }),
  check(
    'range',
    'differs_open',
    'researcher-1',
    '2026-12-30',
    'At least the 8% that the Basel rules ask for, at most 60%; no second source for this country',
  )
    .own()
    .of({ TCD: 'whole' }),
  check(
    'range',
    'agrees',
    'researcher-1',
    '2026-12-30',
    'At least the 8% that the Basel rules ask for, at most 60%; filled by the median of other countries, so no second source',
  )
    .own()
    .of({
      'AFG AGO BEN BFA BHS BLZ BRB CIV COD COM CPV CUB GMB GNB GUM GUY HTI IRN IRQ JAM LAO LBR LBY LCA MAR MLI MNE MNG NCL NER NIC PNG PRI PSE PYF SDN SOM SRB STP SUR TGO TKM TLS TWN VEN YEM ZWE WLD':
        'whole',
    }),
];
