import { check, every, type Check } from '../../kit/check';

export const workForThemselves: readonly Check[] = [
  check(
    'second_source',
    'no_second_source',
    'researcher-1',
    '2026-12-30',
    'Only the ILO publishes this for so many countries',
  )
    .own()
    .of({
      AFG: 'agri mining mfg_food mfg_light mfg_process mfg_metal mfg_elec_veh construction wholesale retail transport logistics hotels food_service info_comms banking insurance real_estate admin_support public_admin education health social_care arts_sport personal_household',
      'AGO ALB ARE ARG ARM AUS AUT BEL BEN BFA BGD BGR BHS BIH BLR BOL BRA BRB BRN BTN BWA CHE CHL CIV COL CPV CRI CYP CZE DEU DJI DNK DOM ECU EGY ESP EST ETH FIN FJI FRA GAB GBR GEO GHA GMB GNB GRC GRD GTM GUY HND HRV HUN IDN IND IRL IRN IRQ ISL ISR ITA JAM JOR JPN KEN KGZ KHM KIR KOR LAO LBN LCA LKA LSO LTU LVA MDA MDG MDV MEX MKD MLI MLT MMR MNE MNG MOZ MRT MUS MWI NAM NCL NER NGA NLD NOR NPL PAK PAN PER PHL PLW POL PRT PSE QAT ROU RUS RWA SEN SGP SLV SOM SRB SVK SVN SWE SWZ SYC TCD TGO THA TUN TUR TZA UGA UKR URY USA UZB VNM VUT ZMB ZWE':
        every(28),
      'BDI SLE SUR TJK TLS TON WSM':
        'agri mining mfg_food mfg_light mfg_process mfg_metal mfg_elec_veh utilities construction wholesale retail transport logistics hotels food_service info_comms banking insurance legal_account prof_other admin_support public_admin education health social_care arts_sport personal_household',
      BLZ: 'agri mining mfg_food mfg_light mfg_process mfg_metal mfg_elec_veh construction wholesale retail transport logistics banking insurance real_estate admin_support public_admin health social_care',
      CMR: 'agri mining mfg_food mfg_light mfg_process mfg_metal mfg_elec_veh utilities construction wholesale retail transport logistics hotels food_service info_comms banking insurance real_estate public_admin education health social_care personal_household',
      COM: 'agri mining mfg_food mfg_light mfg_process mfg_metal mfg_elec_veh utilities construction wholesale retail transport logistics hotels food_service info_comms banking insurance real_estate legal_account prof_other public_admin education health social_care arts_sport personal_household',
      'GNQ MHL': every(27),
      LBR: 'agri mining mfg_food mfg_light mfg_process mfg_metal mfg_elec_veh construction wholesale retail transport logistics hotels food_service info_comms banking insurance legal_account prof_other admin_support public_admin education health social_care arts_sport personal_household',
      LUX: 'agri mfg_food mfg_light mfg_process mfg_metal mfg_elec_veh utilities construction wholesale retail transport logistics hotels food_service info_comms banking insurance real_estate legal_account prof_other admin_support public_admin education health social_care arts_sport personal_household',
      NRU: every(25),
      SDN: 'agri mining mfg_food mfg_light mfg_process mfg_metal mfg_elec_veh utilities construction wholesale retail transport logistics hotels food_service info_comms banking insurance real_estate legal_account prof_other admin_support public_admin education health social_care personal_household',
      STP: 'agri mining utilities construction wholesale retail transport logistics hotels food_service info_comms banking insurance legal_account prof_other admin_support public_admin education health social_care personal_household',
      TTO: 'agri mining mfg_food mfg_light mfg_process mfg_metal mfg_elec_veh utilities construction wholesale retail transport logistics hotels food_service info_comms banking insurance public_admin education arts_sport personal_household',
      TUV: every(26),
    }),
  check(
    'second_source',
    'no_second_source',
    'researcher-1',
    '2026-12-30',
    'A guess from similar countries',
  )
    .own()
    .of({
      'AZE BHR CAN CHN COD COG CUB DZA GIN GUM HKG HTI KAZ KWT LBY MAC MAR MYS NIC NZL OMN PNG PRI PRY PYF SAU SLB TKM TWN VCT VEN YEM ZAF':
        every(28),
      LUX: 'mining',
      STP: 'mfg_food mfg_light mfg_process mfg_metal mfg_elec_veh real_estate arts_sport',
      AFG: 'utilities legal_account prof_other',
      BLZ: 'utilities hotels food_service info_comms legal_account prof_other education arts_sport personal_household',
      LBR: 'utilities real_estate',
      'BDI SLE SUR TJK TLS TON WSM': 'real_estate',
      TTO: 'real_estate legal_account prof_other admin_support health social_care',
      CMR: 'legal_account prof_other admin_support arts_sport',
      COM: 'admin_support',
      SDN: 'arts_sport',
    }),
  check(
    'second_source',
    'no_second_source',
    'researcher-1',
    '2026-12-30',
    'Our own sum over countries',
  )
    .own()
    .of({ WLD: every(28) }),
];
