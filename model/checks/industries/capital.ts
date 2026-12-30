import { check, every, type Check } from '../../kit/check';

export const capital: readonly Check[] = [
  check(
    'range',
    'agrees',
    'researcher-1',
    '2026-12-30',
    'Between a twentieth of a year and thirty years of value added; no second source by kind of business',
  )
    .own()
    .of({
      'BEL CZE DNK DEU EST IRL GRC ESP FRA HRV ITA LVA LUX NLD AUT POL PRT SVN SVK FIN NOR GBR':
        every(28),
      'BGR LTU HUN ROU SWE ISL USA':
        'agri mining mfg_food mfg_light mfg_process mfg_metal mfg_elec_veh utilities construction wholesale retail transport logistics hotels food_service info_comms banking insurance real_estate legal_account prof_other admin_support public_admin education health social_care arts_sport',
      CYP: 'agri mfg_food mfg_light mfg_process mfg_metal mfg_elec_veh utilities construction wholesale retail transport logistics hotels food_service info_comms banking insurance real_estate legal_account prof_other admin_support public_admin education health social_care arts_sport personal_household',
      MLT: 'agri mfg_food mfg_light mfg_process mfg_metal mfg_elec_veh construction wholesale retail transport logistics hotels food_service info_comms banking insurance real_estate legal_account prof_other admin_support public_admin education health social_care arts_sport personal_household',
      KOR: 'agri mining mfg_food mfg_light mfg_process mfg_metal mfg_elec_veh construction transport logistics info_comms banking insurance real_estate public_admin education health social_care',
      JPN: 'agri mining mfg_food mfg_light mfg_process mfg_metal mfg_elec_veh construction wholesale retail transport logistics hotels food_service info_comms banking insurance real_estate legal_account prof_other public_admin education health social_care arts_sport',
      'AUS CAN':
        'agri mining mfg_food mfg_light mfg_process mfg_metal mfg_elec_veh construction wholesale retail transport logistics hotels food_service info_comms banking insurance real_estate legal_account prof_other admin_support public_admin education health social_care arts_sport',
    }),
  check(
    'range',
    'differs_open',
    'researcher-1',
    '2026-12-30',
    'Between a twentieth of a year and thirty years of value added; no second source by kind of business',
  )
    .own()
    .of({ CYP: 'mining' }),
  check(
    'range',
    'agrees',
    'researcher-1',
    '2026-12-30',
    'Between a twentieth of a year and thirty years of value added; filled from medians of other countries, so no second source',
  )
    .own()
    .of({
      'AFG AGO ALB ARE ARG ARM AZE BDI BEN BFA BGD BHR BHS BIH BLR BLZ BOL BRA BRB BRN BTN BWA CHE CHL CHN CIV CMR COD COG COL COM CPV CRI CUB DJI DOM DZA ECU EGY ETH FJI GAB GEO GHA GIN GMB GNB GTM GUM GUY HKG HND HTI IDN IND IRN IRQ ISR JAM JOR KAZ KEN KGZ KHM KWT LAO LBN LBR LBY LCA LKA LSO MAC MAR MDA MDG MDV MEX MKD MLI MMR MNE MNG MOZ MRT MUS MWI MYS NAM NCL NER NGA NIC NPL NZL OMN PAK PAN PER PHL PNG PRI PRY PSE PYF QAT RUS RWA SAU SDN SEN SGP SLB SLE SLV SOM SRB STP SUR SWZ TCD TGO THA TJK TKM TLS TON TTO TUN TUR TWN TZA UGA UKR URY UZB VCT VEN VNM VUT WSM YEM ZAF ZMB ZWE WLD':
        every(28),
      'AUS CAN': 'utilities personal_household',
      'BGR HUN ISL LTU ROU SWE USA': 'personal_household',
      JPN: 'utilities admin_support personal_household',
      KOR: 'utilities wholesale retail hotels food_service legal_account prof_other admin_support arts_sport personal_household',
      MLT: 'mining utilities',
    }),
];
