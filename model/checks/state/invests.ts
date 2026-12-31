import { check, type Check } from '../../kit/check';
import * as from from '../../sources';

export const invests: readonly Check[] = [
  check('range', 'agrees', 'researcher-1', '2026-12-30', 'Between 0 and 20% of GDP').own().of({
    'AFG AGO ALB ARE ARG ARM AUS AUT AZE BDI BEL BEN BFA BGD BGR BHR BHS BIH BLR BLZ BOL BRA BRB BRN BTN BWA CAF CAN CHE CHL CHN CIV CMR COD COG COL COM CPV CRI CUB CUW CYP CZE DEU DJI DNK DOM DZA ECU EGY ESP EST ETH FIN FJI FRA GAB GBR GEO GHA GIN GMB GNB GNQ GRC GTM GUM GUY HKG HND HRV HTI HUN IDN IND IRL IRN IRQ ISL ISR ITA JAM JOR JPN KAZ KEN KGZ KHM KOR KWT LAO LBN LBR LBY LCA LKA LSO LTU LUX LVA MAC MAR MDA MDG MDV MEX MKD MLI MLT MMR MNE MNG MOZ MRT MUS MWI MYS NAM NCL NER NGA NIC NLD NOR NPL NZL OMN PAK PAN PER PHL PNG POL PRI PRT PRY PSE PYF QAT ROU RUS RWA SAU SDN SEN SGP SLB SLE SLV SOM SRB STP SUR SVK SVN SWE SWZ SYC SYR TCD TGO THA TJK TKM TLS TON TTO TUN TUR TWN TZA UGA UKR URY USA UZB VCT VEN VNM VUT WLD WSM XKX YEM ZAF ZMB ZWE':
      'whole',
  }),
  check(
    'second_source',
    'no_second_source',
    'researcher-1',
    '2026-12-30',
    'Not in the OECD table of government accounts',
  )
    .own()
    .of({
      'AFG AGO BEN BFA BGD BHR BRN BTN CAF CHL CIV CMR COD COG CUW DJI DOM ECU EGY ETH GAB GMB GNB GNQ GTM HKG HND HTI IND LAO LBN LBY MAC MDG MKD MLI MRT MUS MYS NAM NER NIC NPL PAK PAN PRI PYF SAU SEN SGP SLE SLV SRB SYC SYR TCD TGO THA TKM TLS UGA URY XKX YEM ZWE':
        'whole',
    }),
  check(
    'second_source',
    'no_second_source',
    'researcher-1',
    '2026-12-30',
    'Estimated by m_fill_median',
  )
    .own()
    .of({
      'ALB ARE ARG ARM AZE BDI BHS BIH BLR BLZ BOL BRB BWA COM CPV CUB CYP DZA FJI GEO GHA GIN GUM GUY IRN IRQ JAM JOR KAZ KEN KGZ KHM KWT LBR LCA LKA LSO MAR MDA MDV MLT MMR MNE MNG MOZ MWI NCL NGA OMN PER PHL PNG PRY PSE QAT RWA SDN SLB SOM STP SUR SWZ TJK TON TTO TUN TUR TWN TZA UKR UZB VCT VEN VNM VUT WLD WSM ZMB':
        'whole',
    }),
  check(
    'second_source',
    'agrees',
    'researcher-1',
    '2026-12-30',
    'All investment less private investment, {a}',
    from.wbInvestmentByOwner,
  )
    .own()
    .with(['value', 'off', 'a'], {
      AUS: [0.04009, -2.8, 2025],
      CHN: [0.07287, 4.5, 2024],
      HRV: [0.06024, 0, 2025],
      KOR: [0.045, 1.6, 2025],
      POL: [0.04869, -6.6, 2024],
      ROU: [0.05831, -3.6, 2025],
      ZAF: [0.02412, 4.9, 2025],
    }),
  check(
    'second_source',
    'no_second_source',
    'researcher-1',
    '2026-12-30',
    'The World Bank has no private investment for it',
  )
    .own()
    .of({
      'AUT BEL BGR BRA CAN CHE COL CZE DEU DNK ESP EST FIN FRA GBR GRC HUN IDN IRL ISL ISR ITA JPN LTU LUX LVA NLD NOR NZL PRT SVK SVN SWE USA':
        'whole',
    }),
  check(
    'second_source',
    'differs_explained',
    'researcher-1',
    '2026-12-30',
    'All investment less private investment, {a}: some offices count companies that the state owns as public',
    from.wbInvestmentByOwner,
  )
    .own()
    .with(['value', 'off', 'a'], {
      CRI: [0.02329, 43.8, 2025],
      MEX: [0.03037, 67.8, 2025],
      RUS: [0.03037, -32.7, 2021],
    }),
];
