import { check, every, type Check } from '../../kit/check';

export const agreements: readonly Check[] = [
  check(
    'range',
    'no_second_source',
    'researcher-3',
    '2026-12-30',
    'The year lies between 1948 and today, and the member is one of our countries. Only the World Trade Organization keeps such a list.',
  )
    .own()
    .of({
      'ABW AIA BMU CYM GRL IOT NCL PYF SPM TCA WLF': 'eu_oct',
      'AFG CAF COK CPV ETH GAB GMB GNQ HTI IRQ KIR LBR LBY MAC MDG MSR NIU SLE TCD TJK TON TUV':
        every(2),
      'AGO ATG BDI BEN BFA BHS BLZ BRB BTN COD COG DMA DZA GIN GNB GRD IRN JAM KNA LCA MDV MLI MWI NER NGA NPL RWA SDN SEN SUR SYR TGO UGA VCT VEN VUT ZMB':
        every(3),
      'ALB BGD BHR CIV CMR DOM GHA KEN MNE OMN PNG SLB SYC TKM UZB': every(5),
      AND: 'eu_andorra',
      'ARE ARM BRA EGY GTM KGZ MDA NIC PHL': every(11),
      'ARG ECU HKG KHM LAO MUS PRY': every(9),
      AUS: every(19),
      'AUT BEL BGR CYP CZE DEU DNK ESP EST FIN FRA GRC HRV HUN IRL ITA LTU LUX LVA MLT NLD POL PRT ROU SVK SVN SWE':
        every(47),
      'AZE JOR MMR NAM SWZ ZAF': every(8),
      'BIH BOL COM CUB FJI GUY KWT LBN PSE QAT SAU TTO TWN TZA WSM XKX': every(4),
      'BLR FRO LKA MKD MOZ': every(6),
      'BRN MAR PAK RUS SRB TUN URY': every(10),
      'BWA LSO ZWE': every(7),
      'CAN MYS NZL VNM': every(16),
      'CHE ISL': every(38),
      CHL: every(32),
      'CHN IND': every(22),
      'COL CRI': every(15),
      'DJI ESH MRT STP': 'afcfta',
      ERI: 'comesa',
      'FSM NRU': 'picta',
      GBR: every(40),
      'GEO THA USA': every(14),
      'HND KAZ SLV': every(12),
      IDN: every(17),
      ISR: every(13),
      'JPN PAN': every(18),
      'KOR MEX': every(23),
      'LIE NOR': every(37),
      MNG: 'japan_mongolia',
      PER: every(24),
      PRK: 'gstp',
      'SGP TUR': every(28),
      SMR: 'eu_san_marino',
      UKR: every(21),
      YEM: 'pafta',
    }),
];
