import { check, type Check } from '../../kit/check';
import * as from from '../../sources';

export const capital: readonly Check[] = [
  check(
    'range',
    'agrees',
    'researcher-1',
    '2026-12-30',
    'Between half a year and six years of GDP; filled from medians of other countries, so no second source',
  )
    .own()
    .of({
      'AFG AGO ALB ARE ARG ARM AZE BDI BEN BFA BGD BHR BHS BIH BLR BLZ BOL BRA BRB BRN BTN BWA CHE CHL CHN CIV CMR COD COG COL COM CPV CRI CUB DJI DOM DZA ECU EGY ETH FJI GAB GEO GHA GIN GMB GNB GTM GUM GUY HKG HND HTI IDN IND IRN IRQ ISR JAM JOR KAZ KEN KGZ KHM KWT LAO LBN LBR LBY LCA LKA LSO MAC MAR MDA MDG MDV MEX MKD MLI MMR MNE MNG MOZ MRT MUS MWI MYS NAM NCL NER NGA NIC NPL NZL OMN PAK PAN PER PHL PNG PRI PRY PSE PYF QAT RUS RWA SAU SDN SEN SGP SLB SLE SLV SOM SRB STP SUR SWZ TCD TGO THA TJK TKM TLS TON TTO TUN TUR TWN TZA UGA UKR URY UZB VCT VEN VNM VUT WLD WSM YEM ZAF ZMB ZWE':
        'whole',
    }),
  check(
    'second_source',
    'differs_explained',
    'researcher-1',
    '2026-12-30',
    'Penn World Table 11.0 capital per GDP (rnna / rgdpna): it holds homes too and is in prices of 2021, so it stands well above ours',
    from.pwt110,
  )
    .own()
    .with(['value', 'off'], {
      AUS: [4.6763, -52.5],
      AUT: [5.6297, -61.8],
      BEL: [5.8629, -70.1],
      BGR: [2.7839, -35.4],
      CAN: [4.8719, -76.6],
      CYP: [6.7605, -81.7],
      CZE: [5.8941, -67.3],
      DEU: [4.1183, -58.4],
      DNK: [5.0196, -63.8],
      ESP: [6.1617, -66.4],
      EST: [5.6779, -62.2],
      FIN: [6.3041, -69],
      FRA: [5.9898, -76.2],
      GBR: [4.9118, -77.2],
      GRC: [7.4925, -83.8],
      HRV: [5.2075, -40.3],
      HUN: [5.9519, -45.2],
      IRL: [3.4198, -50.7],
      ISL: [6.1293, -71.5],
      ITA: [6.7086, -75.2],
      JPN: [5.4319, -46.1],
      KOR: [5.1079, -44.5],
      LTU: [4.4015, -55],
      LUX: [4.9378, -64.5],
      LVA: [7.8772, -74.7],
      MLT: [3.2797, -57.9],
      NLD: [4.5214, -65.6],
      NOR: [4.1895, -63.9],
      POL: [2.5415, -60.7],
      PRT: [7.3572, -78.2],
      ROU: [3.5412, -19.2],
      SVK: [4.9376, -55.6],
      SVN: [6.4911, -67.9],
      SWE: [4.895, -55.2],
      USA: [3.2359, -38.6],
    }),
  check('range', 'agrees', 'researcher-1', '2026-12-30', 'Between half a year and six years of GDP')
    .own()
    .of({
      'AUS AUT BEL BGR CAN CYP CZE DEU DNK ESP EST FIN FRA GBR GRC HRV HUN IRL ISL ITA JPN KOR LTU LUX LVA MLT NLD NOR POL PRT ROU SVK SVN SWE USA':
        'whole',
    }),
  check(
    'total',
    'agrees',
    'researcher-1',
    '2026-12-30',
    'The sum of the NACE sections A to T against the total',
    from.eurostatNfaIndustry,
  )
    .own()
    .with(['value', 'off'], {
      AUT: [2.1481, 0],
      BEL: [1.7519, 0],
      CYP: [1.2403, 0],
      CZE: [1.928, 0],
      DEU: [1.712, 0],
      DNK: [1.8178, 0],
      ESP: [2.0716, 0],
      EST: [2.1478, 0],
      FIN: [1.9524, 0],
      FRA: [1.4276, 0],
      GRC: [1.2109, 0],
      HRV: [3.1099, 0],
      IRL: [1.6858, 0],
      ITA: [1.6634, 0],
      LUX: [1.7529, 0],
      LVA: [1.9958, 0],
      NLD: [1.5563, 0],
      NOR: [1.5137, 0],
      POL: [1.0001, 0],
      PRT: [1.6002, 0],
      SVK: [2.1922, 0],
      SVN: [2.0823, 0],
    }),
];
