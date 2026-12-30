import { check, type Check } from '../../kit/check';
import * as from from '../../sources';

export const invests: readonly Check[] = [
  check('range', 'agrees', 'researcher-1', '2026-12-30', 'Between 0 and 20% of GDP').own().of({
    'AFG AGO AUS AUT BEL BEN BFA BGD BGR BHR BRA BRN BTN CAF CAN CHE CHL CHN CIV CMR COD COG COL CRI CUW CZE DEU DJI DNK DOM ECU EGY ESP EST ETH FIN FRA GAB GBR GMB GNB GNQ GRC GTM HKG HND HRV HTI HUN IDN IND IRL ISL ISR ITA JPN KOR LAO LBN LBY LTU LUX LVA MAC MDG MEX MKD MLI MRT MUS MYS NAM NER NIC NLD NOR NPL NZL PAK PAN POL PRI PRT PYF ROU RUS SAU SEN SGP SLE SLV SRB SVK SVN SWE SYC SYR TCD TGO THA TKM TLS UGA URY USA XKX YEM ZAF ZWE ALB ARE ARG ARM AZE BDI BHS BIH BLR BLZ BOL BRB BWA COM CPV CUB CYP DZA FJI GEO GHA GIN GUM GUY IRN IRQ JAM JOR KAZ KEN KGZ KHM KWT LBR LCA LKA LSO MAR MDA MDV MLT MMR MNE MNG MOZ MWI NCL NGA OMN PER PHL PNG PRY PSE QAT RWA SDN SLB SOM STP SUR SWZ TJK TON TTO TUN TUR TWN TZA UKR UZB VCT VEN VNM VUT WSM ZMB WLD':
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
  check(
    'second_source',
    'no_second_source',
    'researcher-1',
    '2026-12-30',
    'Estimated by m_fill_median',
  )
    .own()
    .of({
      'ALB ARE ARG ARM AZE BDI BHS BIH BLR BLZ BOL BRB BWA COM CPV CUB CYP DZA FJI GEO GHA GIN GUM GUY IRN IRQ JAM JOR KAZ KEN KGZ KHM KWT LBR LCA LKA LSO MAR MDA MDV MLT MMR MNE MNG MOZ MWI NCL NGA OMN PER PHL PNG PRY PSE QAT RWA SDN SLB SOM STP SUR SWZ TJK TON TTO TUN TUR TWN TZA UKR UZB VCT VEN VNM VUT WSM ZMB WLD':
        'whole',
    }),
];
