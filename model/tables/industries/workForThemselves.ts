/** Of the people in this kind of business, those who work for themselves. */
import { joined, measured, noneKnown, share, words } from '../../kit/number';
import { measures } from '../../kit/series';
import { row } from '../../kit/table';
import * as method from '../../methods';
import * as note from '../../notes';
import * as from from '../../sources';
import type { ByCountry } from '../../kit/estimate';

const columns = [
  'agri',
  'mining',
  'construction',
  'wholesale',
  'retail',
  'food_service',
  'info_comms',
  'education',
  'health',
] as const;
const columns2 = [
  'agri',
  'utilities',
  'construction',
  'wholesale',
  'retail',
  'hotels',
  'food_service',
  'real_estate',
  'legal_account',
  'public_admin',
  'education',
  'health',
  'arts_sport',
] as const;
const columns3 = [
  'mining',
  'construction',
  'wholesale',
  'retail',
  'hotels',
  'food_service',
  'insurance',
  'real_estate',
  'legal_account',
  'education',
  'health',
] as const;
const columns4 = [
  'mfg_light',
  'transport',
  'logistics',
  'info_comms',
  'banking',
  'admin_support',
  'public_admin',
  'social_care',
  'arts_sport',
  'personal_household',
] as const;
const columns5 = [
  'mining',
  'mfg_food',
  'mfg_light',
  'mfg_process',
  'mfg_metal',
  'mfg_elec_veh',
  'utilities',
  'transport',
  'logistics',
  'hotels',
  'info_comms',
  'insurance',
  'prof_other',
  'admin_support',
  'public_admin',
  'social_care',
  'personal_household',
] as const;
const columns6 = [
  'construction',
  'wholesale',
  'retail',
  'food_service',
  'banking',
  'real_estate',
  'legal_account',
  'education',
  'health',
  'arts_sport',
] as const;
const columns7 = [
  'agri',
  'mfg_light',
  'construction',
  'wholesale',
  'retail',
  'logistics',
  'hotels',
  'food_service',
  'info_comms',
  'banking',
  'insurance',
  'real_estate',
  'legal_account',
  'admin_support',
  'education',
  'health',
  'social_care',
  'personal_household',
] as const;
const columns8 = [
  'mfg_process',
  'mfg_metal',
  'mfg_elec_veh',
  'utilities',
  'transport',
  'prof_other',
  'public_admin',
  'arts_sport',
] as const;
const columns9 = [
  'agri',
  'mining',
  'mfg_food',
  'utilities',
  'construction',
  'logistics',
  'hotels',
  'info_comms',
  'banking',
  'insurance',
  'real_estate',
  'legal_account',
  'admin_support',
  'public_admin',
  'arts_sport',
  'personal_household',
] as const;
const columns10 = [
  'agri',
  'mining',
  'mfg_light',
  'mfg_process',
  'mfg_metal',
  'mfg_elec_veh',
  'utilities',
  'construction',
  'wholesale',
  'retail',
  'transport',
  'logistics',
  'hotels',
  'food_service',
  'info_comms',
  'banking',
  'insurance',
  'real_estate',
  'legal_account',
  'prof_other',
  'admin_support',
  'public_admin',
  'education',
  'health',
  'social_care',
  'arts_sport',
  'personal_household',
] as const;
const columns11 = [
  'mining',
  'mfg_process',
  'utilities',
  'transport',
  'arts_sport',
  'personal_household',
] as const;
const columns12 = [
  'mfg_light',
  'mfg_metal',
  'mfg_elec_veh',
  'construction',
  'wholesale',
  'retail',
  'logistics',
  'hotels',
  'food_service',
  'info_comms',
  'banking',
  'insurance',
  'real_estate',
  'legal_account',
  'prof_other',
  'admin_support',
  'education',
  'health',
  'social_care',
] as const;
const columns13 = [
  'agri',
  'mining',
  'wholesale',
  'retail',
  'food_service',
  'info_comms',
  'legal_account',
  'admin_support',
  'education',
  'health',
  'arts_sport',
  'personal_household',
] as const;
const columns14 = [
  'agri',
  'mining',
  'utilities',
  'construction',
  'wholesale',
  'retail',
  'food_service',
  'info_comms',
  'banking',
  'real_estate',
  'legal_account',
  'admin_support',
  'education',
  'health',
  'arts_sport',
  'personal_household',
] as const;
const columns15 = [
  'agri',
  'construction',
  'logistics',
  'banking',
  'insurance',
  'legal_account',
] as const;
const columns16 = [
  'mining',
  'utilities',
  'wholesale',
  'retail',
  'food_service',
  'info_comms',
  'real_estate',
  'admin_support',
  'public_admin',
  'education',
  'health',
  'arts_sport',
  'personal_household',
] as const;
const columns17 = [
  'agri',
  'mining',
  'mfg_food',
  'mfg_light',
  'mfg_metal',
  'construction',
  'wholesale',
  'retail',
  'logistics',
  'hotels',
  'food_service',
  'banking',
  'real_estate',
  'legal_account',
  'public_admin',
  'education',
  'health',
  'arts_sport',
  'personal_household',
] as const;
const columns18 = [
  'mfg_process',
  'mfg_elec_veh',
  'utilities',
  'transport',
  'info_comms',
  'insurance',
] as const;
const columns19 = [
  'agri',
  'retail',
  'food_service',
  'info_comms',
  'legal_account',
  'education',
  'health',
] as const;
const columns20 = [
  'utilities',
  'construction',
  'wholesale',
  'transport',
  'logistics',
  'hotels',
  'insurance',
  'real_estate',
  'public_admin',
  'social_care',
  'arts_sport',
  'personal_household',
] as const;
const columns21 = [
  'agri',
  'mfg_food',
  'mfg_light',
  'mfg_process',
  'mfg_elec_veh',
  'utilities',
  'transport',
  'logistics',
  'info_comms',
  'banking',
  'insurance',
  'real_estate',
  'prof_other',
  'social_care',
  'arts_sport',
  'personal_household',
] as const;
const columns22 = [
  'mfg_metal',
  'construction',
  'wholesale',
  'retail',
  'hotels',
  'food_service',
  'legal_account',
  'admin_support',
  'education',
  'health',
] as const;
const columns23 = [
  'agri',
  'mining',
  'mfg_food',
  'mfg_light',
  'mfg_process',
  'mfg_metal',
  'mfg_elec_veh',
  'utilities',
  'construction',
  'transport',
  'logistics',
  'food_service',
  'info_comms',
  'banking',
  'insurance',
  'legal_account',
  'prof_other',
  'public_admin',
  'health',
  'social_care',
  'arts_sport',
  'personal_household',
] as const;
const columns24 = [
  'agri',
  'mining',
  'mfg_light',
  'utilities',
  'construction',
  'wholesale',
  'retail',
  'transport',
  'logistics',
  'hotels',
  'food_service',
  'info_comms',
  'banking',
  'real_estate',
  'legal_account',
  'education',
  'health',
] as const;
const columns25 = [
  'mfg_food',
  'mfg_metal',
  'insurance',
  'admin_support',
  'public_admin',
  'social_care',
  'personal_household',
] as const;
const columns26 = [
  'agri',
  'mfg_food',
  'mfg_light',
  'mfg_metal',
  'mfg_elec_veh',
  'construction',
  'wholesale',
  'retail',
  'transport',
  'logistics',
  'hotels',
  'food_service',
  'info_comms',
  'banking',
  'insurance',
  'real_estate',
  'legal_account',
  'prof_other',
  'admin_support',
  'education',
  'health',
  'social_care',
  'personal_household',
] as const;
const columns27 = [
  'agri',
  'wholesale',
  'retail',
  'hotels',
  'food_service',
  'info_comms',
  'real_estate',
  'legal_account',
  'public_admin',
  'education',
  'health',
] as const;
const columns28 = [
  'mining',
  'utilities',
  'construction',
  'transport',
  'logistics',
  'banking',
  'insurance',
  'social_care',
  'arts_sport',
  'personal_household',
] as const;
const columns29 = [
  'mining',
  'utilities',
  'construction',
  'transport',
  'hotels',
  'insurance',
  'real_estate',
  'legal_account',
  'admin_support',
  'public_admin',
  'health',
  'social_care',
  'personal_household',
] as const;
const columns30 = [
  'wholesale',
  'retail',
  'logistics',
  'food_service',
  'education',
  'arts_sport',
] as const;
const columns31 = [
  'agri',
  'mining',
  'construction',
  'wholesale',
  'retail',
  'hotels',
  'food_service',
  'real_estate',
  'legal_account',
  'education',
  'arts_sport',
] as const;
const columns32 = [
  'utilities',
  'logistics',
  'banking',
  'insurance',
  'admin_support',
  'public_admin',
  'health',
  'personal_household',
] as const;
const columns33 = [
  'mining',
  'wholesale',
  'retail',
  'hotels',
  'food_service',
  'legal_account',
  'admin_support',
  'education',
  'health',
  'arts_sport',
] as const;
const columns34 = [
  'utilities',
  'construction',
  'logistics',
  'info_comms',
  'banking',
  'insurance',
  'real_estate',
  'personal_household',
] as const;
const columns35 = [
  'agri',
  'mining',
  'mfg_food',
  'mfg_light',
  'mfg_elec_veh',
  'transport',
  'info_comms',
  'insurance',
  'arts_sport',
] as const;
const columns36 = [
  'mfg_metal',
  'utilities',
  'construction',
  'wholesale',
  'retail',
  'logistics',
  'hotels',
  'food_service',
  'banking',
  'real_estate',
  'legal_account',
  'prof_other',
  'admin_support',
  'education',
  'health',
  'social_care',
  'personal_household',
] as const;
const columns37 = [
  'agri',
  'construction',
  'retail',
  'logistics',
  'hotels',
  'food_service',
  'info_comms',
  'banking',
  'insurance',
  'real_estate',
  'legal_account',
  'prof_other',
  'admin_support',
  'education',
  'health',
  'social_care',
  'arts_sport',
  'personal_household',
] as const;
const columns38 = [
  'mining',
  'mfg_food',
  'mfg_process',
  'utilities',
  'transport',
  'public_admin',
] as const;
const columns39 = [
  'agri',
  'wholesale',
  'retail',
  'food_service',
  'info_comms',
  'real_estate',
  'admin_support',
  'public_admin',
  'education',
  'health',
  'personal_household',
] as const;
const columns40 = [
  'utilities',
  'construction',
  'hotels',
  'banking',
  'insurance',
  'legal_account',
] as const;
const columns41 = [
  'agri',
  'mining',
  'mfg_food',
  'mfg_light',
  'mfg_metal',
  'mfg_elec_veh',
  'construction',
  'wholesale',
  'retail',
  'transport',
  'logistics',
  'hotels',
  'food_service',
  'info_comms',
  'banking',
  'insurance',
  'real_estate',
  'legal_account',
  'prof_other',
  'admin_support',
  'public_admin',
  'education',
  'health',
  'social_care',
  'arts_sport',
  'personal_household',
] as const;
const columns42 = [
  'agri',
  'mining',
  'construction',
  'wholesale',
  'retail',
  'hotels',
  'real_estate',
  'education',
  'health',
  'arts_sport',
  'personal_household',
] as const;
const columns43 = [
  'utilities',
  'transport',
  'info_comms',
  'banking',
  'insurance',
  'public_admin',
] as const;
const columns44 = [
  'agri',
  'mining',
  'mfg_light',
  'wholesale',
  'retail',
  'logistics',
  'hotels',
  'food_service',
  'banking',
  'real_estate',
  'legal_account',
  'prof_other',
  'admin_support',
  'education',
  'health',
  'personal_household',
] as const;
const columns45 = [
  'mfg_metal',
  'utilities',
  'construction',
  'transport',
  'insurance',
  'public_admin',
  'social_care',
  'arts_sport',
] as const;
const columns46 = [
  'agri',
  'mfg_metal',
  'utilities',
  'construction',
  'transport',
  'logistics',
  'info_comms',
  'banking',
  'prof_other',
  'admin_support',
  'social_care',
  'arts_sport',
  'personal_household',
] as const;
const columns47 = [
  'wholesale',
  'retail',
  'hotels',
  'food_service',
  'insurance',
  'real_estate',
  'legal_account',
  'education',
  'health',
] as const;
const columns48 = [
  'mfg_light',
  'mfg_process',
  'mfg_metal',
  'mfg_elec_veh',
  'utilities',
  'transport',
  'logistics',
  'info_comms',
  'prof_other',
  'admin_support',
  'social_care',
  'arts_sport',
] as const;
const columns49 = [
  'construction',
  'wholesale',
  'retail',
  'hotels',
  'food_service',
  'banking',
  'insurance',
  'real_estate',
  'legal_account',
  'education',
  'health',
  'personal_household',
] as const;
const columns50 = [
  'agri',
  'utilities',
  'construction',
  'transport',
  'hotels',
  'info_comms',
  'real_estate',
  'legal_account',
  'public_admin',
  'health',
  'arts_sport',
  'personal_household',
] as const;
const columns51 = [
  'mining',
  'wholesale',
  'retail',
  'food_service',
  'admin_support',
  'education',
] as const;
const columns52 = [
  'mining',
  'wholesale',
  'retail',
  'logistics',
  'food_service',
  'insurance',
  'real_estate',
  'legal_account',
  'education',
  'health',
] as const;
const columns53 = [
  'mfg_food',
  'mfg_light',
  'mfg_metal',
  'utilities',
  'construction',
  'transport',
  'hotels',
  'info_comms',
  'banking',
  'admin_support',
  'public_admin',
  'social_care',
  'arts_sport',
  'personal_household',
] as const;
const columns54 = [
  'agri',
  'mfg_light',
  'construction',
  'wholesale',
  'retail',
  'logistics',
  'hotels',
  'food_service',
  'banking',
  'insurance',
  'real_estate',
  'legal_account',
  'prof_other',
  'admin_support',
  'public_admin',
  'education',
  'health',
  'social_care',
  'arts_sport',
] as const;
const columns55 = [
  'mfg_process',
  'mfg_metal',
  'mfg_elec_veh',
  'utilities',
  'transport',
  'info_comms',
  'personal_household',
] as const;
const columns56 = [
  'agri',
  'mining',
  'mfg_food',
  'mfg_process',
  'mfg_metal',
  'mfg_elec_veh',
  'utilities',
  'construction',
  'transport',
  'logistics',
  'info_comms',
  'banking',
  'insurance',
  'prof_other',
  'admin_support',
  'public_admin',
  'social_care',
] as const;
const columns57 = [
  'mfg_light',
  'wholesale',
  'retail',
  'hotels',
  'food_service',
  'real_estate',
  'legal_account',
  'education',
  'health',
  'arts_sport',
  'personal_household',
] as const;
const columns58 = [
  'agri',
  'mining',
  'mfg_metal',
  'construction',
  'wholesale',
  'retail',
  'hotels',
  'food_service',
  'banking',
  'real_estate',
  'legal_account',
  'public_admin',
  'education',
  'health',
  'social_care',
  'personal_household',
] as const;
const columns59 = [
  'mfg_food',
  'mfg_light',
  'mfg_elec_veh',
  'utilities',
  'logistics',
  'info_comms',
  'insurance',
  'prof_other',
  'admin_support',
  'arts_sport',
] as const;
const columns60 = [
  'agri',
  'wholesale',
  'retail',
  'hotels',
  'food_service',
  'real_estate',
  'legal_account',
  'education',
  'health',
  'arts_sport',
] as const;
const columns61 = [
  'mining',
  'mfg_food',
  'utilities',
  'construction',
  'transport',
  'logistics',
  'info_comms',
  'banking',
  'insurance',
  'admin_support',
  'public_admin',
  'personal_household',
] as const;
const columns62 = [
  'agri',
  'mfg_light',
  'construction',
  'wholesale',
  'retail',
  'logistics',
  'hotels',
  'food_service',
  'banking',
  'insurance',
  'real_estate',
  'legal_account',
  'prof_other',
  'admin_support',
  'education',
  'health',
  'social_care',
  'personal_household',
] as const;
const columns63 = [
  'mining',
  'mfg_food',
  'mfg_process',
  'mfg_metal',
  'mfg_elec_veh',
  'utilities',
  'transport',
  'info_comms',
  'arts_sport',
] as const;
const columns64 = [
  'agri',
  'mining',
  'wholesale',
  'retail',
  'food_service',
  'info_comms',
  'admin_support',
  'health',
] as const;
const columns65 = [
  'utilities',
  'construction',
  'hotels',
  'real_estate',
  'legal_account',
  'public_admin',
  'education',
  'arts_sport',
  'personal_household',
] as const;
const columns66 = [
  'agri',
  'mfg_food',
  'mfg_light',
  'mfg_metal',
  'mfg_elec_veh',
  'construction',
  'wholesale',
  'retail',
  'transport',
  'logistics',
  'hotels',
  'food_service',
  'info_comms',
  'banking',
  'insurance',
  'real_estate',
  'legal_account',
  'prof_other',
  'admin_support',
  'public_admin',
  'education',
  'health',
  'social_care',
  'personal_household',
] as const;
const columns67 = [
  'agri',
  'construction',
  'wholesale',
  'retail',
  'hotels',
  'food_service',
  'real_estate',
  'legal_account',
  'education',
  'health',
] as const;
const columns68 = [
  'mining',
  'mfg_food',
  'mfg_light',
  'mfg_process',
  'mfg_metal',
  'utilities',
  'logistics',
  'banking',
  'insurance',
  'public_admin',
  'social_care',
  'arts_sport',
  'personal_household',
] as const;
const columns69 = [
  'agri',
  'mining',
  'utilities',
  'construction',
  'wholesale',
  'retail',
  'logistics',
  'hotels',
  'food_service',
  'banking',
  'real_estate',
  'admin_support',
  'education',
  'health',
  'personal_household',
] as const;
const columns70 = [
  'mfg_light',
  'mfg_metal',
  'transport',
  'info_comms',
  'insurance',
  'legal_account',
  'prof_other',
  'public_admin',
  'social_care',
  'arts_sport',
] as const;
const columns71 = [
  'agri',
  'mining',
  'utilities',
  'construction',
  'wholesale',
  'retail',
  'logistics',
  'food_service',
  'info_comms',
  'banking',
  'real_estate',
  'education',
  'health',
] as const;
const columns72 = [
  'transport',
  'hotels',
  'insurance',
  'legal_account',
  'public_admin',
  'social_care',
  'arts_sport',
  'personal_household',
] as const;
const columns73 = [
  'agri',
  'mining',
  'utilities',
  'wholesale',
  'retail',
  'food_service',
  'education',
  'health',
  'arts_sport',
] as const;
const columns74 = [
  'construction',
  'hotels',
  'info_comms',
  'legal_account',
  'admin_support',
  'public_admin',
  'personal_household',
] as const;
const columns75 = [
  'agri',
  'mfg_light',
  'mfg_metal',
  'mfg_elec_veh',
  'construction',
  'wholesale',
  'retail',
  'logistics',
  'hotels',
  'food_service',
  'banking',
  'insurance',
  'real_estate',
  'legal_account',
  'prof_other',
  'admin_support',
  'education',
  'health',
  'social_care',
  'personal_household',
] as const;
const columns76 = [
  'mfg_food',
  'mfg_process',
  'utilities',
  'transport',
  'info_comms',
  'arts_sport',
] as const;
const columns77 = [
  'agri',
  'mining',
  'mfg_metal',
  'utilities',
  'construction',
  'wholesale',
  'retail',
  'logistics',
  'hotels',
  'food_service',
  'banking',
  'insurance',
  'real_estate',
  'legal_account',
  'public_admin',
  'education',
  'health',
] as const;
const columns78 = [
  'transport',
  'info_comms',
  'prof_other',
  'admin_support',
  'social_care',
  'arts_sport',
  'personal_household',
] as const;
const columns79 = [
  'agri',
  'mining',
  'construction',
  'wholesale',
  'retail',
  'hotels',
  'food_service',
  'legal_account',
  'admin_support',
  'public_admin',
  'education',
  'health',
] as const;
const columns80 = [
  'transport',
  'logistics',
  'banking',
  'insurance',
  'social_care',
  'personal_household',
] as const;
const columns81 = [
  'agri',
  'mining',
  'wholesale',
  'retail',
  'food_service',
  'legal_account',
  'admin_support',
  'education',
  'health',
  'arts_sport',
] as const;
const columns82 = [
  'mfg_food',
  'mfg_light',
  'utilities',
  'construction',
  'logistics',
  'hotels',
  'info_comms',
  'insurance',
  'real_estate',
  'public_admin',
  'personal_household',
] as const;
const columns83 = [
  'agri',
  'mining',
  'mfg_food',
  'mfg_light',
  'mfg_process',
  'mfg_metal',
  'mfg_elec_veh',
  'utilities',
  'construction',
  'wholesale',
  'retail',
  'transport',
  'logistics',
  'hotels',
  'food_service',
  'info_comms',
  'banking',
  'insurance',
  'real_estate',
  'legal_account',
  'prof_other',
  'admin_support',
  'education',
  'health',
  'arts_sport',
  'personal_household',
] as const;
const columns84 = [
  'agri',
  'mining',
  'mfg_food',
  'mfg_light',
  'mfg_process',
  'mfg_metal',
  'mfg_elec_veh',
  'utilities',
  'wholesale',
  'retail',
  'transport',
  'logistics',
  'hotels',
  'food_service',
  'info_comms',
  'banking',
  'insurance',
  'real_estate',
  'legal_account',
  'admin_support',
  'public_admin',
  'education',
  'health',
  'social_care',
  'arts_sport',
  'personal_household',
] as const;
const columns85 = [
  'agri',
  'mfg_light',
  'mfg_metal',
  'mfg_elec_veh',
  'construction',
  'wholesale',
  'retail',
  'logistics',
  'hotels',
  'food_service',
  'banking',
  'insurance',
  'real_estate',
  'legal_account',
  'prof_other',
  'admin_support',
  'public_admin',
  'education',
  'health',
  'social_care',
  'arts_sport',
  'personal_household',
] as const;
const columns86 = [
  'mining',
  'mfg_food',
  'mfg_process',
  'utilities',
  'transport',
  'info_comms',
] as const;
const columns87 = [
  'agri',
  'mfg_process',
  'mfg_metal',
  'construction',
  'logistics',
  'hotels',
  'banking',
  'insurance',
  'social_care',
  'personal_household',
] as const;
const columns88 = [
  'mining',
  'utilities',
  'wholesale',
  'retail',
  'food_service',
  'info_comms',
  'real_estate',
  'legal_account',
  'admin_support',
  'public_admin',
  'education',
  'health',
  'arts_sport',
] as const;
const columns89 = [
  'agri',
  'mining',
  'mfg_light',
  'mfg_process',
  'mfg_metal',
  'mfg_elec_veh',
  'transport',
  'info_comms',
  'banking',
  'insurance',
  'public_admin',
  'arts_sport',
] as const;
const columns90 = [
  'construction',
  'wholesale',
  'retail',
  'logistics',
  'hotels',
  'food_service',
  'real_estate',
  'legal_account',
  'prof_other',
  'admin_support',
  'education',
  'health',
  'social_care',
  'personal_household',
] as const;
const columns91 = [
  'agri',
  'mfg_light',
  'mfg_process',
  'mfg_metal',
  'mfg_elec_veh',
  'construction',
  'wholesale',
  'retail',
  'logistics',
  'hotels',
  'food_service',
  'info_comms',
  'banking',
  'insurance',
  'real_estate',
  'legal_account',
  'prof_other',
  'admin_support',
  'education',
  'health',
  'social_care',
  'arts_sport',
] as const;
const columns92 = [
  'agri',
  'mining',
  'utilities',
  'wholesale',
  'retail',
  'logistics',
  'hotels',
  'food_service',
  'info_comms',
  'banking',
  'real_estate',
  'legal_account',
  'education',
  'health',
] as const;
const columns93 = [
  'mfg_light',
  'mfg_process',
  'mfg_metal',
  'construction',
  'transport',
  'insurance',
  'admin_support',
  'public_admin',
  'social_care',
  'arts_sport',
  'personal_household',
] as const;
const columns94 = [
  'agri',
  'mining',
  'utilities',
  'construction',
  'wholesale',
  'retail',
  'hotels',
  'food_service',
  'info_comms',
  'real_estate',
  'legal_account',
  'education',
  'health',
  'arts_sport',
] as const;
const columns95 = [
  'mfg_food',
  'mfg_light',
  'transport',
  'logistics',
  'banking',
  'insurance',
  'admin_support',
  'public_admin',
  'personal_household',
] as const;
const columns96 = [
  'agri',
  'mfg_metal',
  'utilities',
  'construction',
  'retail',
  'logistics',
  'hotels',
  'food_service',
  'info_comms',
  'real_estate',
  'admin_support',
  'education',
  'health',
  'arts_sport',
  'personal_household',
] as const;
const columns97 = [
  'agri',
  'mining',
  'mfg_metal',
  'utilities',
  'construction',
  'wholesale',
  'retail',
  'hotels',
  'food_service',
  'info_comms',
  'banking',
  'real_estate',
  'legal_account',
  'education',
  'health',
  'arts_sport',
  'personal_household',
] as const;
const columns98 = [
  'logistics',
  'insurance',
  'prof_other',
  'admin_support',
  'public_admin',
  'social_care',
] as const;
const columns99 = [
  'mfg_metal',
  'construction',
  'logistics',
  'info_comms',
  'prof_other',
  'admin_support',
  'public_admin',
  'social_care',
  'personal_household',
] as const;
const columns100 = [
  'wholesale',
  'retail',
  'hotels',
  'food_service',
  'banking',
  'real_estate',
  'legal_account',
  'education',
  'health',
] as const;
const columns101 = [
  'agri',
  'mining',
  'wholesale',
  'retail',
  'hotels',
  'food_service',
  'info_comms',
  'education',
  'health',
  'arts_sport',
] as const;
const columns102 = [
  'mfg_food',
  'mfg_elec_veh',
  'utilities',
  'construction',
  'transport',
  'logistics',
  'real_estate',
  'legal_account',
  'admin_support',
  'public_admin',
  'personal_household',
] as const;
const columns103 = [
  'mfg_light',
  'mfg_process',
  'mfg_metal',
  'mfg_elec_veh',
  'transport',
  'info_comms',
  'banking',
  'prof_other',
  'admin_support',
  'public_admin',
  'social_care',
  'personal_household',
] as const;
const columns104 = [
  'construction',
  'wholesale',
  'retail',
  'logistics',
  'hotels',
  'food_service',
  'insurance',
  'real_estate',
  'legal_account',
  'education',
  'health',
] as const;
const columns105 = [
  'mining',
  'mfg_food',
  'mfg_light',
  'mfg_elec_veh',
  'real_estate',
  'admin_support',
  'arts_sport',
] as const;
const columns106 = [
  'utilities',
  'construction',
  'wholesale',
  'retail',
  'hotels',
  'food_service',
  'info_comms',
  'public_admin',
  'education',
  'health',
] as const;
const columns107 = [
  'agri',
  'mfg_light',
  'construction',
  'wholesale',
  'retail',
  'hotels',
  'food_service',
  'insurance',
  'real_estate',
  'legal_account',
  'education',
  'health',
  'arts_sport',
  'personal_household',
] as const;
const columns108 = [
  'mining',
  'mfg_process',
  'mfg_metal',
  'utilities',
  'transport',
  'logistics',
  'info_comms',
  'banking',
  'admin_support',
  'public_admin',
  'social_care',
] as const;
const columns109 = [
  'agri',
  'wholesale',
  'hotels',
  'legal_account',
  'arts_sport',
  'personal_household',
] as const;
const columns110 = [
  'mining',
  'construction',
  'retail',
  'food_service',
  'info_comms',
  'admin_support',
  'public_admin',
  'education',
  'health',
] as const;
const columns111 = [
  'construction',
  'wholesale',
  'hotels',
  'insurance',
  'real_estate',
  'public_admin',
  'education',
  'health',
  'personal_household',
] as const;
const columns112 = [
  'agri',
  'mining',
  'mfg_food',
  'mfg_light',
  'mfg_metal',
  'wholesale',
  'retail',
  'hotels',
  'food_service',
  'banking',
  'real_estate',
  'legal_account',
  'education',
  'health',
] as const;
const columns113 = [
  'mfg_elec_veh',
  'utilities',
  'construction',
  'logistics',
  'info_comms',
  'insurance',
  'prof_other',
  'admin_support',
  'public_admin',
  'social_care',
  'arts_sport',
  'personal_household',
] as const;
const columns114 = [
  'agri',
  'utilities',
  'construction',
  'logistics',
  'info_comms',
  'insurance',
  'legal_account',
  'public_admin',
  'social_care',
  'arts_sport',
  'personal_household',
] as const;
const columns115 = [
  'mining',
  'wholesale',
  'retail',
  'hotels',
  'food_service',
  'real_estate',
  'admin_support',
  'education',
  'health',
] as const;
const columns116 = [
  'agri',
  'mining',
  'wholesale',
  'retail',
  'hotels',
  'food_service',
  'info_comms',
  'real_estate',
  'admin_support',
  'education',
  'health',
  'arts_sport',
  'personal_household',
] as const;
const columns117 = [
  'mfg_food',
  'utilities',
  'construction',
  'transport',
  'logistics',
  'banking',
  'legal_account',
  'public_admin',
  'social_care',
] as const;
const columns118 = [
  'utilities',
  'construction',
  'retail',
  'transport',
  'logistics',
  'banking',
  'insurance',
  'real_estate',
  'public_admin',
  'personal_household',
] as const;
const columns119 = [
  'wholesale',
  'hotels',
  'food_service',
  'info_comms',
  'legal_account',
  'admin_support',
  'education',
  'health',
  'arts_sport',
] as const;
const columns120 = [
  'agri',
  'mfg_food',
  'mfg_light',
  'mfg_metal',
  'mfg_elec_veh',
  'utilities',
  'construction',
  'wholesale',
  'retail',
  'transport',
  'logistics',
  'hotels',
  'food_service',
  'info_comms',
  'banking',
  'insurance',
  'real_estate',
  'legal_account',
  'prof_other',
  'admin_support',
  'education',
  'health',
  'social_care',
  'arts_sport',
] as const;
const columns121 = [
  'agri',
  'mining',
  'mfg_food',
  'mfg_light',
  'mfg_process',
  'mfg_metal',
  'mfg_elec_veh',
  'utilities',
  'logistics',
  'info_comms',
  'banking',
  'insurance',
  'prof_other',
  'admin_support',
  'public_admin',
  'social_care',
  'arts_sport',
  'personal_household',
] as const;
const columns122 = [
  'construction',
  'wholesale',
  'retail',
  'hotels',
  'food_service',
  'real_estate',
  'legal_account',
  'education',
  'health',
] as const;
const columns123 = [
  'agri',
  'construction',
  'banking',
  'insurance',
  'real_estate',
  'legal_account',
] as const;
const columns124 = [
  'mining',
  'utilities',
  'wholesale',
  'retail',
  'food_service',
  'info_comms',
  'admin_support',
  'public_admin',
  'education',
  'health',
  'arts_sport',
  'personal_household',
] as const;
const columns125 = [
  'agri',
  'mfg_food',
  'wholesale',
  'retail',
  'hotels',
  'food_service',
  'banking',
  'legal_account',
  'education',
  'health',
] as const;
const columns126 = [
  'mfg_light',
  'mfg_process',
  'utilities',
  'construction',
  'transport',
  'real_estate',
  'public_admin',
  'personal_household',
] as const;
const columns127 = [
  'mining',
  'mfg_light',
  'utilities',
  'logistics',
  'info_comms',
  'banking',
  'insurance',
  'real_estate',
  'prof_other',
  'admin_support',
  'public_admin',
  'personal_household',
] as const;
const columns128 = [
  'construction',
  'wholesale',
  'retail',
  'hotels',
  'food_service',
  'legal_account',
  'education',
  'health',
  'arts_sport',
] as const;
const columns129 = [
  'agri',
  'mining',
  'construction',
  'retail',
  'food_service',
  'info_comms',
  'real_estate',
  'legal_account',
  'admin_support',
  'education',
  'health',
  'arts_sport',
] as const;
const columns130 = [
  'utilities',
  'wholesale',
  'hotels',
  'insurance',
  'public_admin',
  'personal_household',
] as const;
const columns131 = [
  'agri',
  'hotels',
  'banking',
  'legal_account',
  'public_admin',
  'social_care',
  'arts_sport',
  'personal_household',
] as const;
const columns132 = [
  'mining',
  'utilities',
  'construction',
  'wholesale',
  'retail',
  'food_service',
  'info_comms',
  'real_estate',
  'admin_support',
  'education',
  'health',
] as const;
const columns133 = [
  'agri',
  'mining',
  'mfg_light',
  'utilities',
  'construction',
  'transport',
  'logistics',
  'hotels',
  'info_comms',
  'banking',
  'insurance',
  'admin_support',
  'public_admin',
  'social_care',
  'arts_sport',
  'personal_household',
] as const;
const columns134 = [
  'wholesale',
  'retail',
  'food_service',
  'real_estate',
  'legal_account',
  'education',
  'health',
] as const;
const columns135 = [
  'agri',
  'mining',
  'utilities',
  'construction',
  'wholesale',
  'retail',
  'logistics',
  'hotels',
  'food_service',
  'info_comms',
  'banking',
  'real_estate',
  'education',
  'health',
  'arts_sport',
  'personal_household',
] as const;
const columns136 = [
  'agri',
  'wholesale',
  'retail',
  'hotels',
  'food_service',
  'real_estate',
  'legal_account',
  'education',
  'health',
  'personal_household',
] as const;
const columns137 = [
  'mining',
  'mfg_elec_veh',
  'transport',
  'prof_other',
  'admin_support',
  'arts_sport',
] as const;
const columns138 = [
  'mfg_metal',
  'utilities',
  'construction',
  'logistics',
  'banking',
  'insurance',
  'social_care',
] as const;
const columns139 = [
  'mining',
  'retail',
  'hotels',
  'food_service',
  'info_comms',
  'real_estate',
  'legal_account',
  'education',
  'health',
  'personal_household',
] as const;
const columns140 = [
  'utilities',
  'wholesale',
  'logistics',
  'banking',
  'insurance',
  'public_admin',
  'social_care',
  'arts_sport',
] as const;
const columns141 = [
  'agri',
  'utilities',
  'construction',
  'logistics',
  'banking',
  'legal_account',
  'public_admin',
  'personal_household',
] as const;
const columns142 = [
  'wholesale',
  'retail',
  'food_service',
  'info_comms',
  'admin_support',
  'education',
  'health',
] as const;
const columns143 = [
  'agri',
  'construction',
  'wholesale',
  'retail',
  'food_service',
  'banking',
  'real_estate',
  'legal_account',
  'public_admin',
  'education',
  'health',
  'personal_household',
] as const;
const columns144 = [
  'mining',
  'mfg_food',
  'mfg_light',
  'mfg_elec_veh',
  'info_comms',
  'prof_other',
] as const;
const columns145 = [
  'mining',
  'mfg_light',
  'utilities',
  'logistics',
  'info_comms',
  'banking',
  'insurance',
  'admin_support',
  'public_admin',
  'social_care',
  'arts_sport',
  'personal_household',
] as const;
const columns146 = [
  'agri',
  'mfg_light',
  'mfg_metal',
  'utilities',
  'construction',
  'wholesale',
  'retail',
  'hotels',
  'food_service',
  'real_estate',
  'legal_account',
  'public_admin',
  'education',
  'health',
  'arts_sport',
] as const;
const columns147 = [
  'mining',
  'mfg_food',
  'mfg_process',
  'mfg_elec_veh',
  'transport',
  'logistics',
  'info_comms',
  'banking',
  'insurance',
  'prof_other',
  'social_care',
  'personal_household',
] as const;
const columns148 = [
  'agri',
  'wholesale',
  'retail',
  'logistics',
  'hotels',
  'food_service',
  'info_comms',
  'banking',
  'real_estate',
  'legal_account',
  'education',
  'health',
] as const;
const columns149 = [
  'mining',
  'mfg_light',
  'utilities',
  'construction',
  'transport',
  'insurance',
  'prof_other',
  'public_admin',
  'social_care',
  'arts_sport',
  'personal_household',
] as const;
const columns150 = [
  'agri',
  'mfg_food',
  'mfg_light',
  'utilities',
  'construction',
  'wholesale',
  'retail',
  'logistics',
  'hotels',
  'food_service',
  'info_comms',
  'banking',
  'real_estate',
  'legal_account',
  'prof_other',
  'education',
  'health',
] as const;
const columns151 = [
  'mfg_process',
  'mfg_metal',
  'mfg_elec_veh',
  'transport',
  'insurance',
  'admin_support',
  'public_admin',
  'social_care',
  'arts_sport',
  'personal_household',
] as const;
const columns152 = [
  'agri',
  'mfg_food',
  'mfg_light',
  'mfg_metal',
  'construction',
  'wholesale',
  'retail',
  'logistics',
  'hotels',
  'food_service',
  'banking',
  'real_estate',
  'legal_account',
  'admin_support',
  'education',
  'health',
  'personal_household',
] as const;
const columns153 = [
  'mining',
  'mfg_process',
  'mfg_elec_veh',
  'utilities',
  'transport',
  'info_comms',
  'insurance',
  'prof_other',
  'public_admin',
  'social_care',
  'arts_sport',
] as const;
const columns154 = [
  'agri',
  'mfg_metal',
  'construction',
  'wholesale',
  'retail',
  'logistics',
  'hotels',
  'food_service',
  'info_comms',
  'banking',
  'insurance',
  'real_estate',
  'legal_account',
  'prof_other',
  'education',
  'health',
  'social_care',
  'arts_sport',
  'personal_household',
] as const;
const columns155 = [
  'mining',
  'mfg_food',
  'mfg_light',
  'mfg_process',
  'mfg_elec_veh',
  'transport',
  'admin_support',
] as const;
const columns156 = [
  'agri',
  'mining',
  'mfg_metal',
  'construction',
  'wholesale',
  'retail',
  'logistics',
  'food_service',
  'real_estate',
  'legal_account',
  'education',
  'health',
  'arts_sport',
] as const;
const columns157 = [
  'mfg_light',
  'mfg_process',
  'utilities',
  'hotels',
  'banking',
  'insurance',
  'public_admin',
  'social_care',
  'personal_household',
] as const;
const columns158 = [
  'agri',
  'mining',
  'construction',
  'wholesale',
  'retail',
  'hotels',
  'food_service',
  'real_estate',
  'legal_account',
  'admin_support',
  'education',
  'health',
  'personal_household',
] as const;
const columns159 = [
  'utilities',
  'transport',
  'banking',
  'insurance',
  'prof_other',
  'public_admin',
  'social_care',
] as const;
const columns160 = [
  'agri',
  'utilities',
  'construction',
  'info_comms',
  'banking',
  'legal_account',
  'public_admin',
  'education',
  'health',
  'personal_household',
] as const;
const columns161 = [
  'mining',
  'wholesale',
  'retail',
  'hotels',
  'food_service',
  'real_estate',
  'admin_support',
] as const;
const columns162 = [
  'agri',
  'utilities',
  'construction',
  'wholesale',
  'retail',
  'logistics',
  'hotels',
  'food_service',
  'info_comms',
  'banking',
  'real_estate',
  'admin_support',
  'education',
  'health',
  'personal_household',
] as const;
const columns163 = [
  'mining',
  'mfg_food',
  'mfg_light',
  'transport',
  'insurance',
  'legal_account',
  'social_care',
  'arts_sport',
] as const;
const columns164 = [
  'agri',
  'mining',
  'mfg_process',
  'mfg_elec_veh',
  'utilities',
  'transport',
  'hotels',
  'prof_other',
  'admin_support',
  'public_admin',
  'social_care',
  'arts_sport',
] as const;
const columns165 = [
  'construction',
  'wholesale',
  'logistics',
  'food_service',
  'info_comms',
  'banking',
  'insurance',
  'real_estate',
  'legal_account',
  'education',
  'health',
  'personal_household',
] as const;
const columns166 = [
  'agri',
  'mining',
  'construction',
  'wholesale',
  'retail',
  'food_service',
  'info_comms',
  'admin_support',
  'education',
  'health',
  'arts_sport',
] as const;
const columns167 = [
  'utilities',
  'hotels',
  'insurance',
  'legal_account',
  'public_admin',
  'social_care',
  'personal_household',
] as const;
const columns168 = [
  'agri',
  'wholesale',
  'retail',
  'logistics',
  'food_service',
  'real_estate',
  'legal_account',
  'public_admin',
  'education',
  'health',
  'personal_household',
] as const;
const columns169 = [
  'mining',
  'mfg_light',
  'mfg_metal',
  'utilities',
  'construction',
  'transport',
  'hotels',
  'info_comms',
  'banking',
  'insurance',
  'prof_other',
  'admin_support',
  'social_care',
  'arts_sport',
] as const;
const columns170 = [
  'agri',
  'mfg_food',
  'utilities',
  'construction',
  'info_comms',
  'legal_account',
  'admin_support',
  'social_care',
  'personal_household',
] as const;
const columns171 = [
  'mining',
  'wholesale',
  'retail',
  'hotels',
  'food_service',
  'real_estate',
  'education',
  'health',
  'arts_sport',
] as const;
const columns172 = [
  'agri',
  'mfg_light',
  'construction',
  'wholesale',
  'retail',
  'hotels',
  'food_service',
  'info_comms',
  'banking',
  'real_estate',
  'legal_account',
  'education',
  'health',
] as const;
const columns173 = [
  'mining',
  'mfg_food',
  'mfg_process',
  'mfg_metal',
  'mfg_elec_veh',
  'transport',
  'logistics',
  'insurance',
  'prof_other',
  'admin_support',
  'social_care',
  'arts_sport',
  'personal_household',
] as const;
const columns174 = [
  'mfg_process',
  'utilities',
  'construction',
  'hotels',
  'banking',
  'legal_account',
  'public_admin',
  'health',
  'social_care',
  'arts_sport',
] as const;
const columns175 = [
  'wholesale',
  'retail',
  'food_service',
  'info_comms',
  'education',
  'personal_household',
] as const;
const columns176 = [
  'agri',
  'mining',
  'mfg_metal',
  'construction',
  'wholesale',
  'retail',
  'logistics',
  'hotels',
  'food_service',
  'info_comms',
  'banking',
  'insurance',
  'real_estate',
  'legal_account',
  'prof_other',
  'admin_support',
  'education',
  'health',
  'social_care',
  'personal_household',
] as const;
const columns177 = [
  'mfg_light',
  'mfg_process',
  'mfg_elec_veh',
  'utilities',
  'transport',
  'arts_sport',
] as const;
const columns178 = [
  'agri',
  'mining',
  'construction',
  'retail',
  'food_service',
  'admin_support',
  'public_admin',
  'education',
  'health',
] as const;
const columns179 = [
  'wholesale',
  'hotels',
  'info_comms',
  'real_estate',
  'legal_account',
  'social_care',
  'arts_sport',
  'personal_household',
] as const;
const columns180 = [
  'agri',
  'utilities',
  'construction',
  'info_comms',
  'legal_account',
  'admin_support',
  'public_admin',
] as const;
const columns181 = [
  'mining',
  'wholesale',
  'retail',
  'food_service',
  'real_estate',
  'education',
  'health',
  'arts_sport',
  'personal_household',
] as const;
const columns182 = [
  'agri',
  'mining',
  'utilities',
  'transport',
  'hotels',
  'banking',
  'legal_account',
  'admin_support',
  'public_admin',
  'education',
  'social_care',
  'personal_household',
] as const;
const columns183 = [
  'construction',
  'wholesale',
  'retail',
  'food_service',
  'info_comms',
  'real_estate',
  'health',
  'arts_sport',
] as const;
const columns184 = [
  'agri',
  'mfg_food',
  'mfg_light',
  'mfg_metal',
  'mfg_elec_veh',
  'construction',
  'wholesale',
  'retail',
  'logistics',
  'hotels',
  'food_service',
  'info_comms',
  'banking',
  'insurance',
  'real_estate',
  'legal_account',
  'admin_support',
  'education',
  'health',
] as const;
const columns185 = [
  'mining',
  'mfg_process',
  'utilities',
  'transport',
  'prof_other',
  'public_admin',
  'social_care',
  'arts_sport',
  'personal_household',
] as const;
const columns186 = [
  'agri',
  'wholesale',
  'retail',
  'food_service',
  'info_comms',
  'admin_support',
  'education',
  'health',
] as const;
const columns187 = [
  'mining',
  'utilities',
  'construction',
  'hotels',
  'legal_account',
  'arts_sport',
  'personal_household',
] as const;
const columns188 = [
  'agri',
  'mining',
  'utilities',
  'construction',
  'wholesale',
  'retail',
  'hotels',
  'food_service',
  'info_comms',
  'insurance',
  'legal_account',
  'admin_support',
  'public_admin',
  'education',
  'health',
  'personal_household',
] as const;
const columns189 = [
  'mining',
  'utilities',
  'construction',
  'wholesale',
  'transport',
  'hotels',
  'info_comms',
  'banking',
  'public_admin',
  'education',
  'health',
  'social_care',
  'arts_sport',
  'personal_household',
] as const;
const columns190 = [
  'agri',
  'construction',
  'wholesale',
  'retail',
  'food_service',
  'real_estate',
  'legal_account',
  'education',
  'health',
  'arts_sport',
] as const;
const columns191 = [
  'mfg_food',
  'mfg_light',
  'mfg_process',
  'mfg_metal',
  'mfg_elec_veh',
  'utilities',
  'transport',
  'logistics',
  'hotels',
  'info_comms',
  'banking',
  'insurance',
  'admin_support',
  'public_admin',
  'social_care',
  'personal_household',
] as const;
const columns192 = [
  'agri',
  'mfg_light',
  'mfg_metal',
  'mfg_elec_veh',
  'construction',
  'wholesale',
  'retail',
  'logistics',
  'hotels',
  'food_service',
  'info_comms',
  'banking',
  'insurance',
  'real_estate',
  'legal_account',
  'prof_other',
  'admin_support',
  'education',
  'health',
  'social_care',
] as const;
const columns193 = [
  'mining',
  'mfg_food',
  'mfg_process',
  'utilities',
  'transport',
  'public_admin',
  'arts_sport',
  'personal_household',
] as const;
const columns194 = [
  'agri',
  'mining',
  'mfg_metal',
  'utilities',
  'construction',
  'wholesale',
  'retail',
  'logistics',
  'hotels',
  'food_service',
  'banking',
  'real_estate',
  'education',
  'health',
  'social_care',
  'arts_sport',
] as const;
const columns195 = [
  'agri',
  'mining',
  'wholesale',
  'retail',
  'hotels',
  'food_service',
  'info_comms',
  'admin_support',
  'education',
  'health',
] as const;
const columns196 = [
  'mfg_metal',
  'utilities',
  'construction',
  'real_estate',
  'legal_account',
  'public_admin',
  'social_care',
  'arts_sport',
  'personal_household',
] as const;
const columns197 = [
  'agri',
  'construction',
  'wholesale',
  'retail',
  'logistics',
  'hotels',
  'food_service',
  'real_estate',
  'legal_account',
  'education',
  'health',
] as const;
const columns198 = [
  'mining',
  'mfg_food',
  'mfg_light',
  'mfg_process',
  'mfg_metal',
  'mfg_elec_veh',
  'utilities',
  'transport',
  'info_comms',
  'banking',
  'insurance',
  'prof_other',
  'admin_support',
  'public_admin',
  'social_care',
  'arts_sport',
  'personal_household',
] as const;
const columns199 = [
  'agri',
  'mining',
  'mfg_light',
  'mfg_metal',
  'construction',
  'wholesale',
  'retail',
  'logistics',
  'hotels',
  'food_service',
  'info_comms',
  'banking',
  'insurance',
  'real_estate',
  'legal_account',
  'prof_other',
  'admin_support',
  'education',
  'health',
  'social_care',
  'personal_household',
] as const;
const columns200 = [
  'mfg_food',
  'mfg_process',
  'mfg_elec_veh',
  'utilities',
  'transport',
  'public_admin',
  'arts_sport',
] as const;
const columns201 = [
  'agri',
  'mfg_light',
  'mfg_metal',
  'mfg_elec_veh',
  'utilities',
  'construction',
  'wholesale',
  'retail',
  'transport',
  'logistics',
  'hotels',
  'food_service',
  'info_comms',
  'banking',
  'insurance',
  'real_estate',
  'legal_account',
  'prof_other',
  'admin_support',
  'education',
  'health',
  'social_care',
  'arts_sport',
] as const;
const columns202 = [
  'agri',
  'mfg_light',
  'mfg_process',
  'mfg_metal',
  'construction',
  'wholesale',
  'retail',
  'logistics',
  'hotels',
  'food_service',
  'banking',
  'insurance',
  'real_estate',
  'legal_account',
  'admin_support',
  'education',
  'health',
  'personal_household',
] as const;
const columns203 = [
  'mining',
  'mfg_food',
  'mfg_elec_veh',
  'utilities',
  'transport',
  'info_comms',
  'prof_other',
  'public_admin',
  'social_care',
  'arts_sport',
] as const;
const columns204 = [
  'agri',
  'retail',
  'hotels',
  'food_service',
  'info_comms',
  'legal_account',
  'admin_support',
  'education',
  'health',
  'arts_sport',
  'personal_household',
] as const;
const columns205 = [
  'agri',
  'retail',
  'hotels',
  'food_service',
  'admin_support',
  'arts_sport',
] as const;
const columns206 = [
  'mining',
  'utilities',
  'construction',
  'wholesale',
  'transport',
  'info_comms',
  'banking',
  'insurance',
  'legal_account',
  'public_admin',
  'education',
  'health',
  'personal_household',
] as const;
const columns207 = [
  'agri',
  'mining',
  'construction',
  'wholesale',
  'retail',
  'logistics',
  'hotels',
  'food_service',
  'real_estate',
  'education',
  'arts_sport',
] as const;
const columns208 = [
  'utilities',
  'info_comms',
  'insurance',
  'legal_account',
  'public_admin',
  'health',
  'personal_household',
] as const;
const columns209 = [
  'agri',
  'mfg_food',
  'mfg_metal',
  'utilities',
  'construction',
  'hotels',
  'banking',
  'insurance',
  'real_estate',
  'public_admin',
  'health',
  'social_care',
  'personal_household',
] as const;
const columns210 = [
  'mining',
  'wholesale',
  'retail',
  'food_service',
  'legal_account',
  'education',
] as const;
const columns211 = [
  'agri',
  'mining',
  'wholesale',
  'retail',
  'food_service',
  'admin_support',
  'education',
  'health',
] as const;
const columns212 = [
  'utilities',
  'construction',
  'transport',
  'hotels',
  'info_comms',
  'legal_account',
  'public_admin',
  'arts_sport',
  'personal_household',
] as const;
const columns213 = [
  'mining',
  'utilities',
  'wholesale',
  'hotels',
  'info_comms',
  'insurance',
  'legal_account',
  'education',
  'health',
  'social_care',
  'arts_sport',
] as const;
const columns214 = [
  'wholesale',
  'hotels',
  'info_comms',
  'banking',
  'real_estate',
  'admin_support',
  'public_admin',
  'health',
  'personal_household',
] as const;
const columns215 = [
  'agri',
  'wholesale',
  'retail',
  'hotels',
  'food_service',
  'education',
  'personal_household',
] as const;
const columns216 = [
  'utilities',
  'construction',
  'transport',
  'logistics',
  'info_comms',
  'banking',
  'insurance',
  'real_estate',
  'legal_account',
  'admin_support',
  'public_admin',
  'health',
  'social_care',
  'arts_sport',
] as const;
const columns217 = [
  'mining',
  'construction',
  'hotels',
  'admin_support',
  'public_admin',
  'education',
  'health',
] as const;
const columns218 = [
  'wholesale',
  'food_service',
  'info_comms',
  'banking',
  'legal_account',
  'personal_household',
] as const;
const columns219 = [
  'agri',
  'mining',
  'utilities',
  'construction',
  'transport',
  'logistics',
  'info_comms',
  'banking',
  'insurance',
  'admin_support',
  'public_admin',
  'education',
  'health',
  'social_care',
  'personal_household',
] as const;
const columns220 = [
  'wholesale',
  'retail',
  'hotels',
  'food_service',
  'real_estate',
  'legal_account',
] as const;
const columns221 = [
  'agri',
  'mfg_food',
  'utilities',
  'transport',
  'logistics',
  'banking',
  'insurance',
  'public_admin',
  'social_care',
  'arts_sport',
  'personal_household',
] as const;
const columns222 = [
  'construction',
  'wholesale',
  'retail',
  'hotels',
  'food_service',
  'info_comms',
  'real_estate',
  'legal_account',
  'admin_support',
  'education',
  'health',
] as const;
const columns223 = [
  'utilities',
  'construction',
  'logistics',
  'hotels',
  'info_comms',
  'banking',
  'legal_account',
  'education',
  'health',
  'social_care',
  'arts_sport',
  'personal_household',
] as const;
const listIlostatStatusKind = measures(
  'share',
  from.ilostatStatusKind,
  'EMP_TEMP_SEX_STE_ECO_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 B, {year}',
  { error: noneKnown },
);
const listIlostatStatusKindStatusByRest = measures(
  'share',
  from.ilostatStatusKind,
  'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 C10 C11 C12, {year}',
  { error: noneKnown, note: note.sectorSelfEmployedShare11, method: method.statusByRest },
);
const listEurostatNamaEmp = measures(
  'share',
  from.eurostatNamaEmp,
  'Eurostat nama_10_a64_e, THS_PER, EMP_DC, SAL_DC and SELF_DC, NACE O U, {year}',
  {
    error: noneKnown,
    note: 'Employment and pay both cover public administration alone. The domestic accounts count 281,610 people at work and 281,610 employees in {year}. They report 0 people working for themselves. The labour survey gives 23.85% for O84 + U99 in {year}. It uses a different way of counting workers. The {country}n survey changed in 2021. Its public administration figures rose sharply at that point. The reason is uncertain.',
  },
);

export const workForThemselves = {
  AFG: joined(
    listIlostatStatusKind.of(
      row(columns)([0.9684, 0.5792, 0.4962, 0.6253, 0.9035, 0.4128, 0.5853, 0.0217, 0.1277]),
      2021,
      {
        at: {
          agri: 'EMP_TEMP_SEX_STE_ECO_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 A, 2021',
          mining:
            'EMP_TEMP_SEX_STE_ECO_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 B, 2021',
          construction:
            'EMP_TEMP_SEX_STE_ECO_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 F, 2021',
          wholesale:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 G46, 2021',
          retail:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 G45 G47, 2021',
          food_service:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 I56, 2021',
          info_comms:
            'EMP_TEMP_SEX_STE_ECO_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 J, 2021',
          education:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 P85, 2021',
          health:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 Q86, 2021',
        },
      },
    ),
    listIlostatStatusKind.of({ hotels: 0.565 }, 2017, {
      at: 'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 I55, 2017',
    }),
    listIlostatStatusKindStatusByRest.of(
      { real_estate: 0.5854, admin_support: 0.1351, public_admin: 0.04809 },
      2021,
      {
        at: {
          real_estate:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 L68, 2021',
          admin_support:
            'EMP_TEMP_SEX_STE_ECO_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 N, 2021',
          public_admin:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 O84 U99, 2021',
        },
      },
    ),
    listIlostatStatusKindStatusByRest.of({ arts_sport: 0.6964, personal_household: 0.8478 }, 2017, {
      at: {
        arts_sport:
          'EMP_TEMP_SEX_STE_ECO_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 R, 2017',
        personal_household:
          'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 S94 S95 S96 T97, 2017',
      },
    }),
  ),
  AGO: joined(
    listIlostatStatusKind.of(
      row(columns2)([
        0.974, 0.2103, 0.5096, 0.4667, 0.8563, 0.01926, 0.2908, 0.3792, 0.03548, 0.004059, 0.02722,
        0.0823, 0.1325,
      ]),
      2025,
      {
        at: {
          agri: 'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 A01 A02 A03, 2025',
          utilities:
            'EMP_TEMP_SEX_STE_ECO_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 D E, 2025',
          construction:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 F41 F42 F43, 2025',
          wholesale:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 G46, 2025',
          retail:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 G45 G47, 2025',
          hotels:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 I55, 2025',
          food_service:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 I56, 2025',
          real_estate:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 L68, 2025',
          legal_account:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 M69, 2025',
          public_admin:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 O84, 2025',
          education:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 P85, 2025',
          health:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 Q86, 2025',
          arts_sport:
            'EMP_TEMP_SEX_STE_ECO_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 R, 2025',
        },
      },
    ),
    listIlostatStatusKindStatusByRest.of(
      {
        mining: 0.2328,
        mfg_light: 0.7548,
        banking: 0.1963,
        social_care: 0.1157,
        personal_household: 0.2786,
      },
      2025,
      {
        at: words(
          'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 ',
          {
            mining: 'B05 B06 B07 B08 B09,',
            mfg_light: 'C13 C14 C15 C16 C17 C18 C31 C32,',
            banking: 'K64 K66,',
            social_care: 'Q87 Q88,',
            personal_household: 'S94 S95 S96 T97 T98,',
          },
          ' 2025',
        ),
      },
    ),
    listIlostatStatusKindStatusByRest.of(
      { mfg_metal: 0.5853, transport: 0.3791, info_comms: 0.228, insurance: 0 },
      2024,
      {
        at: words(
          'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 ',
          {
            mfg_metal: 'C24 C25 C28 C33,',
            transport: 'H49 H50 H51,',
            info_comms: 'J58 J59 J60 J61 J62 J63,',
            insurance: 'K65,',
          },
          ' 2024',
        ),
      },
    ),
    listIlostatStatusKindStatusByRest.of({ admin_support: 0.06492 }, 2020, {
      at: 'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 N77 N78 N79 N80 N81 N82, 2020',
    }),
  ),
  ALB: joined(
    listIlostatStatusKindStatusByRest.of({ agri: 0.9714 }, 2023, {
      at: 'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 A01 A02 A03, 2023',
    }),
    listIlostatStatusKind.of(
      row(columns3)([
        0.02407, 0.424, 0.1867, 0.5984, 0.21, 0.4896, 0.2707, 0.6667, 0.5544, 0.01617, 0.06307,
      ]),
      2024,
      {
        at: {
          mining:
            'EMP_TEMP_SEX_STE_ECO_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 B, 2024',
          construction:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 F41 F42 F43, 2024',
          wholesale:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 G46, 2024',
          retail:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 G45 G47, 2024',
          hotels:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 I55, 2024',
          food_service:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 I56, 2024',
          insurance:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 K65, 2024',
          real_estate:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 L68, 2024',
          legal_account:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 M69, 2024',
          education:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 P85, 2024',
          health:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 Q86, 2024',
        },
      },
    ),
    listIlostatStatusKindStatusByRest.of({ mfg_food: 0.3486 }, 2016),
    listIlostatStatusKindStatusByRest.of(
      row(columns4)([
        0.1241, 0.4812, 0.1318, 0.1941, 0.05365, 0.1388, 0.002116, 0.3431, 0.3515, 0.5697,
      ]),
      2024,
      {
        at: words(
          'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 ',
          {
            mfg_light: 'C13 C14 C15 C16 C17 C18 C31 C32,',
            transport: 'H49 H50 H51,',
            logistics: 'H52 H53,',
            info_comms: 'J58 J59 J60 J61 J62 J63,',
            banking: 'K64 K66,',
            admin_support: 'N77 N78 N79 N80 N81 N82,',
            public_admin: 'O84 U99,',
            social_care: 'Q87 Q88,',
            arts_sport: 'R90 R91 R92 R93,',
            personal_household: 'S94 S95 S96 T97,',
          },
          ' 2024',
        ),
        note: words(
          'So few are in one of the two that the survey leaves the number out. It is the total less the ',
          {
            public_admin:
              'others. The domestic accounts count 68,150 people at work and 68,150 employees in 2024. They report 0 people working for themselves. Eurostat marks these figures as estimates. These counts cover administration alone. Pay includes international bodies, whose headcounts are missing. We retain the survey share.',
            rest: 'others',
          },
        ),
      },
    ),
    listIlostatStatusKindStatusByRest.of({ mfg_process: 0.125 }, 2018, {
      at: 'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 C19 C20 C21 C22 C23, 2018',
    }),
    listIlostatStatusKindStatusByRest.of({ mfg_metal: 0.4004 }, 2017, {
      at: 'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 C24 C25 C28 C33, 2017',
    }),
    listIlostatStatusKindStatusByRest.of({ utilities: 0.08205 }, 2020, {
      at: 'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 D35 E36 E37 E38 E39, 2020',
    }),
    listIlostatStatusKindStatusByRest.of({ prof_other: 0.2962 }, 2022, {
      at: 'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 M70 M71 M72 M73 M74 M75, 2022',
    }),
  ),
  ARE: joined(
    listIlostatStatusKindStatusByRest.of({ agri: 0.0259 }, 2022, {
      at: 'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 A01 A02 A03, 2022',
    }),
    listIlostatStatusKindStatusByRest.of(
      row(columns5)([
        0.01707, 0.05979, 0.09152, 0.01355, 0.02393, 0.0104, 0.0257, 0.02284, 0.02916, 0.03041,
        0.05641, 0.0287, 0.1161, 0.03218, 0, 0.1157, 0.02091,
      ]),
      2025,
      {
        at: {
          mining:
            'EMP_TEMP_SEX_STE_ECO_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 B, 2025',
          mfg_food:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 C10 C11 C12, 2025',
          mfg_light:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 C13 C14 C15 C16 C17 C18 C31 C32, 2025',
          mfg_process:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 C19 C20 C21 C22 C23, 2025',
          mfg_metal:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 C24 C25 C28 C33, 2025',
          mfg_elec_veh:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 C26 C27 C29 C30, 2025',
          utilities:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 D35 E36 E37 E38 E39, 2025',
          transport:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 H49 H50 H51, 2025',
          logistics:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 H52 H53, 2025',
          hotels:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 I55, 2025',
          info_comms:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 J58 J59 J60 J61 J62 J63, 2025',
          insurance:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 K65, 2025',
          prof_other:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 M70 M71 M72 M73 M74 M75, 2025',
          admin_support:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 N77 N78 N79 N80 N81 N82, 2025',
          public_admin:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 O84 U99, 2025',
          social_care:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 Q87 Q88, 2025',
          personal_household:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 S94 S95 S96 T97 T98, 2025',
        },
      },
    ),
    listIlostatStatusKind.of(
      row(columns6)([
        0.01847, 0.1284, 0.1031, 0.04576, 0.04842, 0.06774, 0.1128, 0.02461, 0.009587, 0.09153,
      ]),
      2025,
      {
        at: {
          construction:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 F41 F42 F43, 2025',
          wholesale:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 G46, 2025',
          retail:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 G45 G47, 2025',
          food_service:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 I56, 2025',
          banking:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 K64 K66, 2025',
          real_estate:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 L68, 2025',
          legal_account:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 M69, 2025',
          education:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 P85, 2025',
          health:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 Q86, 2025',
          arts_sport:
            'EMP_TEMP_SEX_STE_ECO_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 R, 2025',
        },
      },
    ),
  ),
  ARG: joined(
    listIlostatStatusKind.of(
      row(columns7)([
        0.228, 0.4332, 0.4434, 0.4512, 0.4361, 0.1238, 0.05463, 0.2927, 0.1799, 0.08215, 0.1008,
        0.3075, 0.5356, 0.2348, 0.0154, 0.2078, 0.06253, 0.2602,
      ]),
      2025,
      {
        at: {
          agri: 'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 A01 A02 A03, 2025',
          mfg_light:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 C13 C14 C15 C16 C17 C18 C31 C32, 2025',
          construction:
            'EMP_TEMP_SEX_STE_ECO_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 F, 2025',
          wholesale:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 G46, 2025',
          retail:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 G45 G47, 2025',
          logistics:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 H52 H53, 2025',
          hotels:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 I55, 2025',
          food_service:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 I56, 2025',
          info_comms:
            'EMP_TEMP_SEX_STE_ECO_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 J, 2025',
          banking:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 K64 K66, 2025',
          insurance:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 K65, 2025',
          real_estate:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 L68, 2025',
          legal_account:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 M69, 2025',
          admin_support:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 N77 N78 N79 N80 N81 N82, 2025',
          education:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 P85, 2025',
          health:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 Q86, 2025',
          social_care:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 Q87 Q88, 2025',
          personal_household:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 S94 S95 S96 T97, 2025',
        },
      },
    ),
    listIlostatStatusKindStatusByRest.of({ mining: 0.01074, mfg_food: 0.3167 }, 2023, {
      at: words(
        'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 ',
        { mining: 'B05 B06 B07 B08 B09,', mfg_food: 'C10 C11 C12,' },
        ' 2023',
      ),
    }),
    listIlostatStatusKindStatusByRest.of(
      row(columns8)([0.1028, 0.3027, 0.05655, 0.1237, 0.319, 0.4712, 0.0002044, 0.2168]),
      2025,
      {
        at: words(
          'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 ',
          {
            mfg_process: 'C19 C20 C21 C22 C23,',
            mfg_metal: 'C24 C25 C28 C33,',
            mfg_elec_veh: 'C26 C27 C29 C30,',
            utilities: 'D35 E36 E37 E38 E39,',
            transport: 'H49 H50 H51,',
            prof_other: 'M70 M71 M72 M73 M74 M75,',
            public_admin: 'O84 U99,',
            arts_sport: 'R90 R91 R92 R93,',
          },
          ' 2025',
        ),
      },
    ),
  ),
  ARM: joined(
    listIlostatStatusKindStatusByRest.of(
      row(columns9)([
        0.914, 0.01544, 0.03558, 0.01912, 0.2011, 0.02496, 0.06447, 0.06292, 0, 0, 0.03714, 0,
        0.03214, 0.001571, 0.07902, 0.4088,
      ]),
      2023,
      {
        at: {
          agri: 'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 A01 A02 A03, 2023',
          mining:
            'EMP_TEMP_SEX_STE_ECO_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 B, 2023',
          mfg_food:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 C10 C11 C12, 2023',
          utilities:
            'EMP_TEMP_SEX_STE_ECO_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 D E, 2023',
          construction:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 F41 F42 F43, 2023',
          logistics:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 H52 H53, 2023',
          hotels:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 I55, 2023',
          info_comms:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 J58 J59 J60 J61 J62 J63, 2023',
          banking:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 K64 K66, 2023',
          insurance:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 K65, 2023',
          real_estate:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 L68, 2023',
          legal_account:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 M69, 2023',
          admin_support:
            'EMP_TEMP_SEX_STE_ECO_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 N, 2023',
          public_admin:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 O84 U99, 2023',
          arts_sport:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 R90 R91 R92 R93, 2023',
          personal_household:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 S94 S95 S96 T97, 2023',
        },
      },
    ),
    listIlostatStatusKindStatusByRest.of({ mfg_light: 0.1403 }, 2017, {
      at: 'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 C13 C14 C15 C16 C17 C18 C31 C32, 2017',
    }),
    listIlostatStatusKindStatusByRest.of({ mfg_metal: 0.2946 }, 2019, {
      at: 'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 C24 C25 C28 C33, 2019',
    }),
    listIlostatStatusKind.of(
      {
        wholesale: 0.09959,
        retail: 0.2425,
        food_service: 0.05131,
        education: 0.02974,
        health: 0.02188,
      },
      2023,
      {
        at: words(
          'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 ',
          {
            wholesale: 'G46,',
            retail: 'G45 G47,',
            food_service: 'I56,',
            education: 'P85,',
            health: 'Q86,',
          },
          ' 2023',
        ),
      },
    ),
    listIlostatStatusKindStatusByRest.of({ social_care: 0.1177 }, 2021, {
      at: 'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 Q87 Q88, 2021',
    }),
  ),
  AUS: joined(
    listIlostatStatusKind.of(
      row(columns10)([
        0.5239, 0.01968, 0.2045, 0.08171, 0.1453, 0.09185, 0.03634, 0.318, 0.121, 0.1035, 0.1672,
        0.1964, 0.2039, 0.08894, 0.1519, 0.1274, 0.01552, 0.2776, 0.2104, 0.2488, 0.2968, 0.01527,
        0.05558, 0.1237, 0.08351, 0.1669, 0.3581,
      ]),
      2025,
      {
        at: {
          agri: 'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 A01 A02 A03, 2025',
          mining:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 B05 B06 B07 B08 B09, 2025',
          mfg_light:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 C13 C14 C15 C16 C17 C18 C31 C32, 2025',
          mfg_process:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 C19 C20 C21 C22 C23, 2025',
          mfg_metal:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 C24 C25 C28 C33, 2025',
          mfg_elec_veh:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 C26 C27 C29 C30, 2025',
          utilities:
            'EMP_TEMP_SEX_STE_ECO_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 D E, 2025',
          construction:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 F41 F42 F43, 2025',
          wholesale:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 G46, 2025',
          retail:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 G45 G47, 2025',
          transport:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 H49 H50 H51, 2025',
          logistics:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 H52 H53, 2025',
          hotels:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 I55, 2025',
          food_service:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 I56, 2025',
          info_comms:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 J58 J59 J60 J61 J62 J63, 2025',
          banking:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 K64 K66, 2025',
          insurance:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 K65, 2025',
          real_estate:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 L68, 2025',
          legal_account:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 M69, 2025',
          prof_other:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 M70 M71 M72 M73 M74 M75, 2025',
          admin_support:
            'EMP_TEMP_SEX_STE_ECO_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 N, 2025',
          public_admin:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 O84, 2025',
          education:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 P85, 2025',
          health:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 Q86, 2025',
          social_care:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 Q87 Q88, 2025',
          arts_sport:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 R90 R91 R92 R93, 2025',
          personal_household:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 S94 S95 S96, 2025',
        },
      },
    ),
    listIlostatStatusKindStatusByRest.of({ mfg_food: 0.08547 }, 2024),
  ),
  AUT: joined(
    listIlostatStatusKindStatusByRest.of({ agri: 0.7014 }, 2024, {
      at: 'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 A01 A02 A03, 2024',
    }),
    listIlostatStatusKindStatusByRest.of(
      row(columns11)([0.03835, 0.03432, 0.04002, 0.1206, 0.3144, 0.2805]),
      2025,
      {
        at: {
          mining:
            'EMP_TEMP_SEX_STE_ECO_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 B, 2025',
          mfg_process:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 C19 C20 C21 C22 C23, 2025',
          utilities:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 D35 E36 E37 E38 E39, 2025',
          transport:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 H49 H50 H51, 2025',
          arts_sport:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 R90 R91 R92 R93, 2025',
          personal_household:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 S94 S95 S96 T97 T98, 2025',
        },
      },
    ),
    listIlostatStatusKindStatusByRest.of({ mfg_food: 0.05367 }, 2018),
    listIlostatStatusKind.of(
      row(columns12)([
        0.09689, 0.04264, 0.01999, 0.1229, 0.06389, 0.1015, 0.1067, 0.1193, 0.1607, 0.1822, 0.08989,
        0.01395, 0.2622, 0.2448, 0.2696, 0.122, 0.1252, 0.156, 0.04914,
      ]),
      2025,
      {
        at: words(
          'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 ',
          {
            mfg_light: 'C13 C14 C15 C16 C17 C18 C31 C32,',
            mfg_metal: 'C24 C25 C28 C33,',
            mfg_elec_veh: 'C26 C27 C29 C30,',
            construction: 'F41 F42 F43,',
            wholesale: 'G46,',
            retail: 'G45 G47,',
            logistics: 'H52 H53,',
            hotels: 'I55,',
            food_service: 'I56,',
            info_comms: 'J58 J59 J60 J61 J62 J63,',
            banking: 'K64 K66,',
            insurance: 'K65,',
            real_estate: 'L68,',
            legal_account: 'M69,',
            prof_other: 'M70 M71 M72 M73 M74 M75,',
            admin_support: 'N77 N78 N79 N80 N81 N82,',
            education: 'P85,',
            health: 'Q86,',
            social_care: 'Q87 Q88,',
          },
          ' 2025',
        ),
      },
    ),
    listEurostatNamaEmp.of({ public_admin: 0 }, 2025, {
      at: 'Eurostat nama_10_a64_e, THS_PER, EMP_DC, SAL_DC and SELF_DC, NACE O, 2025',
    }),
  ),
  BDI: joined(
    listIlostatStatusKind.of(
      row(columns13)([
        0.932, 0.2536, 0.691, 0.8112, 0.5444, 0.1549, 0.4409, 0.1432, 0.1162, 0.1023, 0.5287,
        0.2823,
      ]),
      2020,
      {
        at: {
          agri: 'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 A01 A02 A03, 2020',
          mining:
            'EMP_TEMP_SEX_STE_ECO_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 B, 2020',
          wholesale:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 G46, 2020',
          retail:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 G45 G47, 2020',
          food_service:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 I56, 2020',
          info_comms:
            'EMP_TEMP_SEX_STE_ECO_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 J, 2020',
          legal_account:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 M69, 2020',
          admin_support:
            'EMP_TEMP_SEX_STE_ECO_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 N, 2020',
          education:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 P85, 2020',
          health:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 Q86, 2020',
          arts_sport:
            'EMP_TEMP_SEX_STE_ECO_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 R, 2020',
          personal_household:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 S94 S95 S96 T97 T98, 2020',
        },
      },
    ),
    listIlostatStatusKindStatusByRest.of(
      {
        utilities: 0.05046,
        construction: 0.1677,
        hotels: 0.1732,
        banking: 0.008478,
        insurance: 0.08242,
      },
      2020,
      {
        at: {
          utilities:
            'EMP_TEMP_SEX_STE_ECO_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 D E, 2020',
          construction:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 F41 F42 F43, 2020',
          hotels:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 I55, 2020',
          banking:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 K64 K66, 2020',
          insurance:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 K65, 2020',
        },
      },
    ),
  ),
  BEN: joined(
    listIlostatStatusKind.of(
      row(columns14)([
        0.9708, 0.4681, 0.4347, 0.5165, 0.7979, 0.9273, 0.8977, 0.3476, 0.3415, 0.7494, 0.1499,
        0.1442, 0.04046, 0.396, 0.6117, 0.4932,
      ]),
      2022,
      {
        at: {
          agri: 'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 A01 A02 A03, 2022',
          mining:
            'EMP_TEMP_SEX_STE_ECO_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 B, 2022',
          utilities:
            'EMP_TEMP_SEX_STE_ECO_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 D E, 2022',
          construction:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 F41 F42 F43, 2022',
          wholesale:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 G46, 2022',
          retail:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 G45 G47, 2022',
          food_service:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 I56, 2022',
          info_comms:
            'EMP_TEMP_SEX_STE_ECO_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 J, 2022',
          banking:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 K64 K66, 2022',
          real_estate:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 L68, 2022',
          legal_account:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 M69, 2022',
          admin_support:
            'EMP_TEMP_SEX_STE_ECO_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 N, 2022',
          education:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 P85, 2022',
          health:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 Q86, 2022',
          arts_sport:
            'EMP_TEMP_SEX_STE_ECO_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 R, 2022',
          personal_household:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 S94 S95 S96 T97 T98, 2022',
        },
      },
    ),
    listIlostatStatusKindStatusByRest.of(
      { mfg_food: 0.9157, hotels: 0.07257, insurance: 0, public_admin: 0.02491 },
      2022,
      {
        at: words(
          'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 ',
          { mfg_food: 'C10 C11 C12,', hotels: 'I55,', insurance: 'K65,', public_admin: 'O84,' },
          ' 2022',
        ),
      },
    ),
  ),
  BFA: joined(
    listIlostatStatusKindStatusByRest.of(
      row(columns15)([0.9577, 0.3389, 0.1657, 0.116, 0, 0.007498]),
      2023,
      {
        at: words(
          'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 ',
          {
            agri: 'A01 A02 A03,',
            construction: 'F41 F42 F43,',
            logistics: 'H52 H53,',
            banking: 'K64 K66,',
            insurance: 'K65,',
            legal_account: 'M69,',
          },
          ' 2023',
        ),
      },
    ),
    listIlostatStatusKind.of(
      row(columns16)([
        0.5325, 0.3477, 0.7556, 0.8481, 0.7951, 0.1782, 0.5274, 0.2817, 0.5436, 0.05444, 0.2328,
        0.8351, 0.6672,
      ]),
      2023,
      {
        at: {
          mining:
            'EMP_TEMP_SEX_STE_ECO_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 B, 2023',
          utilities:
            'EMP_TEMP_SEX_STE_ECO_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 D E, 2023',
          wholesale:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 G46, 2023',
          retail:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 G45 G47, 2023',
          food_service:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 I56, 2023',
          info_comms:
            'EMP_TEMP_SEX_STE_ECO_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 J, 2023',
          real_estate:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 L68, 2023',
          admin_support:
            'EMP_TEMP_SEX_STE_ECO_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 N, 2023',
          public_admin:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 O84 U99, 2023, survey BA:15678',
          education:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 P85, 2023',
          health:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 Q86, 2023',
          arts_sport:
            'EMP_TEMP_SEX_STE_ECO_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 R, 2023',
          personal_household:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 S94 S95 S96 T97 T98, 2023',
        },
        note: {
          public_admin:
            'Public administration alone (O84) accounts for 7.50% working for themselves. The survey flags the count of 3,112 in O84 as unreliable (U). Including international bodies (U99) adds 106,067 workers, of whom 77,103 work for themselves. This gives 54.36% for both groups. These totals cannot identify how individual contractors were classified.',
          rest: '',
        },
      },
    ),
    listIlostatStatusKindStatusByRest.of({ hotels: 0.2005 }, 2018, {
      at: 'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 I55, 2018',
    }),
  ),
  BGD: joined(
    listIlostatStatusKind.of(
      row(columns17)([
        0.8591, 0.1109, 0.2775, 0.1342, 0.2977, 0.1059, 0.7487, 0.8175, 0.05983, 0.2472, 0.7691,
        0.09129, 0.6171, 0.5281, 0.07963, 0.1397, 0.2479, 0.5639, 0.4086,
      ]),
      2024,
      {
        at: {
          agri: 'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 A01 A02 A03, 2024',
          mining:
            'EMP_TEMP_SEX_STE_ECO_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 B, 2024',
          mfg_food:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 C10 C11 C12, 2024',
          mfg_light:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 C13 C14 C15 C16 C17 C18 C31 C32, 2024',
          mfg_metal:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 C24 C25 C28 C33, 2024',
          construction:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 F41 F42 F43, 2024',
          wholesale:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 G46, 2024',
          retail:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 G45 G47, 2024',
          logistics:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 H52 H53, 2024',
          hotels:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 I55, 2024',
          food_service:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 I56, 2024',
          banking:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 K64 K66, 2024',
          real_estate:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 L68, 2024',
          legal_account:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 M69, 2024',
          public_admin:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 O84, 2024, survey BA:673',
          education:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 P85, 2024',
          health:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 Q86, 2024',
          arts_sport:
            'EMP_TEMP_SEX_STE_ECO_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 R, 2024',
          personal_household:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 S94 S95 S96 T97, 2024',
        },
        note: {
          public_admin:
            'Public administration alone (O84) accounts for 7.96% working for themselves. The survey supplies no usable count for international bodies (U99). The denominator excludes 2,891 people of unknown status. These totals cannot identify how individual contractors were classified.',
          rest: '',
        },
      },
    ),
    listIlostatStatusKindStatusByRest.of(
      row(columns18)([0.1263, 0.219, 0.1331, 0.5351, 0.3098, 0.004946]),
      2024,
      {
        at: {
          mfg_process:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 C19 C20 C21 C22 C23, 2024',
          mfg_elec_veh:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 C26 C27 C29 C30, 2024',
          utilities:
            'EMP_TEMP_SEX_STE_ECO_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 D E, 2024',
          transport:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 H49 H50 H51, 2024',
          info_comms:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 J58 J59 J60 J61 J62 J63, 2024',
          insurance:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 K65, 2024',
        },
      },
    ),
    listIlostatStatusKindStatusByRest.of({ prof_other: 0.2875, social_care: 0.3278 }, 2022, {
      at: words(
        'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 ',
        { prof_other: 'M70 M71 M72 M73 M74 M75,', social_care: 'Q87 Q88,' },
        ' 2022',
      ),
    }),
    listIlostatStatusKind.of({ admin_support: 0.4256 }, 2023, {
      at: 'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 N77 N78 N79 N80 N81 N82, 2023',
    }),
  ),
  BHS: joined(
    listIlostatStatusKind.of(
      row(columns19)([0.4898, 0.216, 0.164, 0.1613, 0.1445, 0.02142, 0.06342]),
      2024,
      {
        at: {
          agri: 'EMP_TEMP_SEX_STE_ECO_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 A, 2024',
          retail:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 G45 G47, 2024',
          food_service:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 I56, 2024',
          info_comms:
            'EMP_TEMP_SEX_STE_ECO_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 J, 2024',
          legal_account:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 M69, 2024',
          education:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 P85, 2024',
          health:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 Q86, 2024',
        },
      },
    ),
    listIlostatStatusKind.of({ mining: 0.111 }, 2023),
    listIlostatStatusKindStatusByRest.of(
      row(columns20)([
        0.01555, 0.2792, 0.0665, 0.322, 0.0406, 0.01197, 0.03678, 0.03384, 0.02918, 0, 0.1165,
        0.3296,
      ]),
      2024,
      {
        at: {
          utilities:
            'EMP_TEMP_SEX_STE_ECO_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 D E, 2024',
          construction:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 F41 F42 F43, 2024',
          wholesale:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 G46, 2024',
          transport:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 H49 H50 H51, 2024',
          logistics:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 H52 H53, 2024',
          hotels:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 I55, 2024',
          insurance:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 K65, 2024',
          real_estate:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 L68, 2024',
          public_admin:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 O84 U99, 2024',
          social_care:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 Q87 Q88, 2024',
          arts_sport:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 R90 R91 R92 R93, 2024',
          personal_household:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 S94 S95 S96 T97, 2024',
        },
      },
    ),
    listIlostatStatusKindStatusByRest.of({ admin_support: 0.2093 }, 2023, {
      at: 'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 N77 N78 N79 N80 N81 N82, 2023',
    }),
  ),
  BIH: joined(
    listIlostatStatusKindStatusByRest.of(
      row(columns21)([
        0.8494, 0.07592, 0.0913, 0.04876, 0.03374, 0.02498, 0.1225, 0.1148, 0.06867, 0.03226,
        0.03503, 0.1179, 0.1949, 0.01525, 0.02896, 0.3829,
      ]),
      2025,
      {
        at: words(
          'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 ',
          {
            agri: 'A01 A02 A03,',
            mfg_food: 'C10 C11 C12,',
            mfg_light: 'C13 C14 C15 C16 C17 C18 C31 C32,',
            mfg_process: 'C19 C20 C21 C22 C23,',
            mfg_elec_veh: 'C26 C27 C29 C30,',
            utilities: 'D35 E36 E37 E38 E39,',
            transport: 'H49 H50 H51,',
            logistics: 'H52 H53,',
            info_comms: 'J58 J59 J60 J61 J62 J63,',
            banking: 'K64 K66,',
            insurance: 'K65,',
            real_estate: 'L68,',
            prof_other: 'M70 M71 M72 M73 M74 M75,',
            social_care: 'Q87 Q88,',
            arts_sport: 'R90 R91 R92 R93,',
            personal_household: 'S94 S95 S96 T97 T98,',
          },
          ' 2025',
        ),
      },
    ),
    listIlostatStatusKindStatusByRest.of({ mining: 0.01707 }, 2024, {
      at: 'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 B05 B06 B07 B08 B09, 2024',
    }),
    listIlostatStatusKind.of(
      row(columns22)([
        0.08553, 0.1316, 0.05811, 0.1135, 0.08127, 0.08979, 0.147, 0.08939, 0.03065, 0.02521,
      ]),
      2025,
      {
        at: {
          mfg_metal:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 C24 C25 C28 C33, 2025',
          construction:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 F41 F42 F43, 2025',
          wholesale:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 G46, 2025',
          retail:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 G45 G47, 2025',
          hotels:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 I55, 2025',
          food_service:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 I56, 2025',
          legal_account:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 M69, 2025',
          admin_support:
            'EMP_TEMP_SEX_STE_ECO_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 N, 2025',
          education:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 P85, 2025',
          health:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 Q86, 2025',
        },
      },
    ),
    listEurostatNamaEmp.of({ public_admin: 0 }, 2023, {
      at: 'Eurostat nama_10_a64_e, THS_PER, EMP_DC, SAL_DC and SELF_DC, NACE O, 2023',
      note: 'Employment and pay both cover public administration alone. The domestic accounts count 85,890 people at work and 85,890 employees in 2023. They report 0 people working for themselves. The labour survey gives 0.90% for O84 + U99 in 2025. It uses a different way of counting workers.',
    }),
  ),
  BLR: joined(
    listIlostatStatusKindStatusByRest.of(
      row(columns23)([
        0.004213, 0, 0.01427, 0.04383, 0.006981, 0.008224, 0, 0.001797, 0.03881, 0.00528, 0.01024,
        0.004197, 0.05305, 0.00362, 0, 0.03532, 0.1181, 0, 0.0005321, 0.00335, 0.01724, 0.1608,
      ]),
      2025,
      {
        at: {
          agri: 'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 A01 A02 A03, 2025',
          mining:
            'EMP_TEMP_SEX_STE_ECO_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 B, 2025',
          mfg_food:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 C10 C11 C12, 2025',
          mfg_light:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 C13 C14 C15 C16 C17 C18 C31 C32, 2025',
          mfg_process:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 C19 C20 C21 C22 C23, 2025',
          mfg_metal:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 C24 C25 C28 C33, 2025',
          mfg_elec_veh:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 C26 C27 C29 C30, 2025',
          utilities:
            'EMP_TEMP_SEX_STE_ECO_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 D E, 2025',
          construction:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 F41 F42 F43, 2025',
          transport:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 H49 H50 H51, 2025',
          logistics:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 H52 H53, 2025',
          food_service:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 I56, 2025',
          info_comms:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 J58 J59 J60 J61 J62 J63, 2025',
          banking:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 K64 K66, 2025',
          insurance:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 K65, 2025',
          legal_account:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 M69, 2025',
          prof_other:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 M70 M71 M72 M73 M74 M75, 2025',
          public_admin:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 O84, 2025',
          health:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 Q86, 2025',
          social_care:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 Q87 Q88, 2025',
          arts_sport:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 R90 R91 R92 R93, 2025',
          personal_household:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 S94 S95 S96 T97 T98, 2025',
        },
      },
    ),
    listIlostatStatusKind.of(
      {
        wholesale: 0.01824,
        retail: 0.01424,
        hotels: 0.1444,
        real_estate: 0.04459,
        education: 0.009626,
      },
      2025,
      {
        at: words(
          'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 ',
          {
            wholesale: 'G46,',
            retail: 'G45 G47,',
            hotels: 'I55,',
            real_estate: 'L68,',
            education: 'P85,',
          },
          ' 2025',
        ),
      },
    ),
    listIlostatStatusKindStatusByRest.of({ admin_support: 0.04451 }, 2024, {
      at: 'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 N77 N78 N79 N80 N81 N82, 2024',
    }),
  ),
  BOL: joined(
    listIlostatStatusKind.of(
      row(columns24)([
        0.947, 0.4535, 0.7976, 0.3147, 0.4651, 0.366, 0.7644, 0.8918, 0.6466, 0.1846, 0.6635,
        0.3297, 0.1075, 0.6735, 0.7537, 0.05739, 0.2089,
      ]),
      2025,
      {
        at: {
          agri: 'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 A01 A02 A03, 2025',
          mining:
            'EMP_TEMP_SEX_STE_ECO_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 B, 2025',
          mfg_light:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 C13 C14 C15 C16 C17 C18 C31 C32, 2025',
          utilities:
            'EMP_TEMP_SEX_STE_ECO_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 D E, 2025',
          construction:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 F41 F42 F43, 2025',
          wholesale:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 G46, 2025',
          retail:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 G45 G47, 2025',
          transport:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 H49 H50 H51, 2025',
          logistics:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 H52 H53, 2025',
          hotels:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 I55, 2025',
          food_service:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 I56, 2025',
          info_comms:
            'EMP_TEMP_SEX_STE_ECO_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 J, 2025',
          banking:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 K64 K66, 2025',
          real_estate:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 L68, 2025',
          legal_account:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 M69, 2025',
          education:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 P85, 2025',
          health:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 Q86, 2025',
        },
      },
    ),
    listIlostatStatusKindStatusByRest.of(
      row(columns25)([0.6777, 0.5475, 0.02874, 0.5506, 0, 0.313, 0.3753]),
      2025,
      {
        at: words(
          'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 ',
          {
            mfg_food: 'C10 C11 C12,',
            mfg_metal: 'C24 C25 C28 C33,',
            insurance: 'K65,',
            admin_support: 'N77 N78 N79 N80 N81 N82,',
            public_admin: 'O84 U99,',
            social_care: 'Q87 Q88,',
            personal_household: 'S94 S95 S96 T97,',
          },
          ' 2025',
        ),
      },
    ),
    listIlostatStatusKindStatusByRest.of({ mfg_process: 0.3121 }, 2019, {
      at: 'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 C19 C20 C21 C22 C23, 2019',
    }),
    listIlostatStatusKindStatusByRest.of({ mfg_elec_veh: 0.438 }, 2018, {
      at: 'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 C26 C27 C29 C30, 2018',
    }),
    listIlostatStatusKindStatusByRest.of({ prof_other: 0.7666 }, 2024, {
      at: 'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 M70 M71 M72 M73 M74 M75, 2024',
    }),
    listIlostatStatusKindStatusByRest.of({ arts_sport: 0.5193 }, 2023, {
      at: 'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 R90 R91 R92 R93, 2023',
    }),
  ),
  BRA: joined(
    listIlostatStatusKind.of(
      row(columns26)([
        0.5401, 0.1521, 0.3579, 0.2089, 0.01775, 0.529, 0.3832, 0.3189, 0.5148, 0.4164, 0.06901,
        0.4533, 0.2067, 0.1301, 0.06806, 0.4875, 0.4344, 0.5026, 0.1379, 0.05551, 0.1778, 0.06981,
        0.3139,
      ]),
      2025,
      {
        at: words(
          'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 ',
          {
            agri: 'A01 A02 A03,',
            mfg_food: 'C10 C11 C12,',
            mfg_light: 'C13 C14 C15 C16 C17 C18 C31 C32,',
            mfg_metal: 'C24 C25 C28 C33,',
            mfg_elec_veh: 'C26 C27 C29 C30,',
            construction: 'F41 F42 F43,',
            wholesale: 'G46,',
            retail: 'G45 G47,',
            transport: 'H49 H50 H51,',
            logistics: 'H52 H53,',
            hotels: 'I55,',
            food_service: 'I56,',
            info_comms: 'J58 J59 J60 J61 J62 J63,',
            banking: 'K64 K66,',
            insurance: 'K65,',
            real_estate: 'L68,',
            legal_account: 'M69,',
            prof_other: 'M70 M71 M72 M73 M74 M75,',
            admin_support: 'N77 N78 N79 N80 N81 N82,',
            education: 'P85,',
            health: 'Q86,',
            social_care: 'Q87 Q88,',
            personal_household: 'S94 S95 S96 T97,',
          },
          ' 2025',
        ),
      },
    ),
    listIlostatStatusKindStatusByRest.of(
      {
        mining: 0.04806,
        mfg_process: 0.07672,
        utilities: 0.03534,
        public_admin: 0.0001209,
        arts_sport: 0.4533,
      },
      2025,
      {
        at: words(
          'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 ',
          {
            mining: 'B05 B06 B07 B08 B09,',
            mfg_process: 'C19 C20 C21 C22 C23,',
            utilities: 'D35 E36 E37 E38 E39,',
            public_admin: 'O84 U99,',
            arts_sport: 'R90 R91 R92 R93,',
          },
          ' 2025',
        ),
      },
    ),
  ),
  BRB: joined(
    listIlostatStatusKind.of(
      row(columns27)([
        0.4619, 0.09757, 0.2967, 0.01994, 0.1371, 0.1792, 0.2604, 0.09884, 0.04585, 0.02431,
        0.06207,
      ]),
      2024,
      {
        at: {
          agri: 'EMP_TEMP_SEX_STE_ECO_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 A, 2024',
          wholesale:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 G46, 2024',
          retail:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 G45 G47, 2024',
          hotels:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 I55, 2024',
          food_service:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 I56, 2024',
          info_comms:
            'EMP_TEMP_SEX_STE_ECO_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 J, 2024',
          real_estate:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 L68, 2024',
          legal_account:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 M69, 2024',
          public_admin:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 O84 U99, 2024',
          education:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 P85, 2024',
          health:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 Q86, 2024',
        },
      },
    ),
    listIlostatStatusKindStatusByRest.of(
      row(columns28)([0, 0.03455, 0.4159, 0.3292, 0.2695, 0.03688, 0, 0.08835, 0.1789, 0.4304]),
      2024,
      {
        at: {
          mining:
            'EMP_TEMP_SEX_STE_ECO_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 B, 2024',
          utilities:
            'EMP_TEMP_SEX_STE_ECO_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 D E, 2024',
          construction:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 F41 F42 F43, 2024',
          transport:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 H49 H50 H51, 2024',
          logistics:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 H52 H53, 2024',
          banking:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 K64 K66, 2024',
          insurance:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 K65, 2024',
          social_care:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 Q87 Q88, 2024',
          arts_sport:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 R90 R91 R92 R93, 2024',
          personal_household:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 S94 S95 S96 T97 T98, 2024',
        },
      },
    ),
    listIlostatStatusKindStatusByRest.of({ admin_support: 0.1805 }, 2019, {
      at: 'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 N77 N78 N79 N80 N81 N82, 2019',
    }),
  ),
  BRN: joined(
    listIlostatStatusKindStatusByRest.of({ agri: 0.3596 }, 2019, {
      at: 'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 A01 A02 A03, 2019',
    }),
    listIlostatStatusKindStatusByRest.of(
      row(columns29)([
        0.001478, 0.004425, 0.02895, 0.1663, 0.01801, 0.1152, 0.1215, 0.02262, 0.09087, 0, 0.001711,
        0.3858, 0.06685,
      ]),
      2025,
      {
        at: {
          mining:
            'EMP_TEMP_SEX_STE_ECO_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 B, 2025',
          utilities:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 D35 E36 E37 E38 E39, 2025',
          construction:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 F41 F42 F43, 2025',
          transport:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 H49 H50 H51, 2025',
          hotels:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 I55, 2025',
          insurance:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 K65, 2025',
          real_estate:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 L68, 2025',
          legal_account:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 M69, 2025',
          admin_support:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 N77 N78 N79 N80 N81 N82, 2025',
          public_admin:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 O84 U99, 2025',
          health:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 Q86, 2025',
          social_care:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 Q87 Q88, 2025',
          personal_household:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 S94 S95 S96 T97, 2025',
        },
      },
    ),
    listIlostatStatusKindStatusByRest.of({ mfg_metal: 0.08317, banking: 0.01656 }, 2022, {
      at: words(
        'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 ',
        { mfg_metal: 'C24 C25 C28 C33,', banking: 'K64 K66,' },
        ' 2022',
      ),
    }),
    listIlostatStatusKind.of(
      row(columns30)([0.04178, 0.1984, 0.07996, 0.1609, 0.01511, 0.1213]),
      2025,
      {
        at: {
          wholesale:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 G46, 2025',
          retail:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 G45 G47, 2025',
          logistics:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 H52 H53, 2025',
          food_service:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 I56, 2025',
          education:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 P85, 2025',
          arts_sport:
            'EMP_TEMP_SEX_STE_ECO_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 R, 2025',
        },
      },
    ),
    listIlostatStatusKindStatusByRest.of({ info_comms: 0.02565 }, 2021, {
      at: 'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 J58 J59 J60 J61 J62 J63, 2021',
    }),
  ),
  BTN: joined(
    listIlostatStatusKind.of(
      row(columns31)([
        0.9848, 0.08222, 0.1477, 0.5282, 0.7546, 0.1274, 0.7679, 0.3529, 0.354, 0.01637, 0.356,
      ]),
      2025,
      {
        at: {
          agri: 'EMP_TEMP_SEX_STE_ECO_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 A, 2025',
          mining:
            'EMP_TEMP_SEX_STE_ECO_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 B, 2025',
          construction:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 F41 F42 F43, 2025',
          wholesale:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 G46, 2025',
          retail:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 G45 G47, 2025',
          hotels:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 I55, 2025',
          food_service:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 I56, 2025',
          real_estate:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 L68, 2025',
          legal_account:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 M69, 2025',
          education:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 P85, 2025',
          arts_sport:
            'EMP_TEMP_SEX_STE_ECO_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 R, 2025',
        },
      },
    ),
    listIlostatStatusKindStatusByRest.of(
      row(columns32)([0.001994, 0.1655, 0, 0, 0.1543, 0.004269, 0.003168, 0.1763]),
      2025,
      {
        at: {
          utilities:
            'EMP_TEMP_SEX_STE_ECO_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 D E, 2025',
          logistics:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 H52 H53, 2025',
          banking:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 K64 K66, 2025',
          insurance:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 K65, 2025',
          admin_support:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 N77 N78 N79 N80 N81 N82, 2025',
          public_admin:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 O84 U99, 2025',
          health:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 Q86, 2025',
          personal_household:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 S94 S95 S96 T97, 2025',
        },
      },
    ),
    listIlostatStatusKindStatusByRest.of({ info_comms: 0.04193 }, 2024, {
      at: 'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 J58 J59 J60 J61 J62 J63, 2024',
    }),
    listIlostatStatusKindStatusByRest.of({ social_care: 0.02519 }, 2021, {
      at: 'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 Q87 Q88, 2021',
    }),
  ),
  BWA: joined(
    listIlostatStatusKindStatusByRest.of({ agri: 0.7869 }, 2020, {
      at: 'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 A01 A02 A03, 2020',
    }),
    listIlostatStatusKind.of(
      row(columns33)([
        0.1662, 0.1266, 0.4611, 0.09022, 0.3902, 0.2834, 0.06565, 0.07152, 0.1243, 0.2962,
      ]),
      2024,
      {
        at: {
          mining:
            'EMP_TEMP_SEX_STE_ECO_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 B, 2024',
          wholesale:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 G46, 2024',
          retail:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 G45 G47, 2024',
          hotels:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 I55, 2024',
          food_service:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 I56, 2024',
          legal_account:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 M69, 2024',
          admin_support:
            'EMP_TEMP_SEX_STE_ECO_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 N, 2024',
          education:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 P85, 2024',
          health:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 Q86, 2024',
          arts_sport:
            'EMP_TEMP_SEX_STE_ECO_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 R, 2024',
        },
      },
    ),
    listIlostatStatusKindStatusByRest.of(
      row(columns34)([0.2122, 0.6044, 0.1205, 0.1006, 0.03909, 0, 0.3259, 0.4441]),
      2024,
      {
        at: {
          utilities:
            'EMP_TEMP_SEX_STE_ECO_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 D E, 2024',
          construction:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 F41 F42 F43, 2024',
          logistics:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 H52 H53, 2024',
          info_comms:
            'EMP_TEMP_SEX_STE_ECO_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 J, 2024',
          banking:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 K64 K66, 2024',
          insurance:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 K65, 2024',
          real_estate:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 L68, 2024',
          personal_household:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 S94 S95 S96 T97, 2024',
        },
      },
    ),
    listIlostatStatusKindStatusByRest.of({ social_care: 0.1599 }, 2022, {
      at: 'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 Q87 Q88, 2022',
    }),
  ),
  CHE: joined(
    listIlostatStatusKindStatusByRest.of(
      row(columns35)([0.6745, 0.1208, 0.1463, 0.255, 0.0711, 0.106, 0.1461, 0.005599, 0.1538]),
      2025,
      {
        at: {
          agri: 'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 A01 A02 A03, 2025',
          mining:
            'EMP_TEMP_SEX_STE_ECO_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 B, 2025',
          mfg_food:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 C10 C11 C12, 2025',
          mfg_light:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 C13 C14 C15 C16 C17 C18 C31 C32, 2025',
          mfg_elec_veh:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 C26 C27 C29 C30, 2025',
          transport:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 H49 H50 H51, 2025',
          info_comms:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 J58 J59 J60 J61 J62 J63, 2025',
          insurance:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 K65, 2025',
          arts_sport:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 R90 R91 R92 R93, 2025',
        },
      },
    ),
    listIlostatStatusKindStatusByRest.of({ mfg_process: 0.09963 }, 2023, {
      at: 'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 C19 C20 C21 C22 C23, 2023',
    }),
    listIlostatStatusKind.of(
      row(columns36)([
        0.1457, 0.07973, 0.2305, 0.1445, 0.1903, 0.0797, 0.1723, 0.2726, 0.07794, 0.2567, 0.3204,
        0.2495, 0.1891, 0.05032, 0.1821, 0.02845, 0.2227,
      ]),
      2025,
      {
        at: {
          mfg_metal:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 C24 C25 C28 C33, 2025',
          utilities:
            'EMP_TEMP_SEX_STE_ECO_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 D E, 2025',
          construction:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 F41 F42 F43, 2025',
          wholesale:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 G46, 2025',
          retail:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 G45 G47, 2025',
          logistics:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 H52 H53, 2025',
          hotels:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 I55, 2025',
          food_service:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 I56, 2025',
          banking:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 K64 K66, 2025',
          real_estate:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 L68, 2025',
          legal_account:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 M69, 2025',
          prof_other:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 M70 M71 M72 M73 M74 M75, 2025',
          admin_support:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 N77 N78 N79 N80 N81 N82, 2025',
          education:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 P85, 2025',
          health:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 Q86, 2025',
          social_care:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 Q87 Q88, 2025',
          personal_household:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 S94 S95 S96 T97, 2025',
        },
      },
    ),
    listEurostatNamaEmp.of({ public_admin: 0.0002916 }, 2024, {
      at: 'Eurostat nama_10_a64_e, THS_PER, EMP_DC, SAL_DC and SELF_DC, NACE O, 2024',
      note: 'Employment and pay both cover public administration alone. The domestic accounts count 205,790 people at work and 205,730 employees in 2024. They report 60 people working for themselves. The labour survey gives 0.00% for O84 + U99 in 2025. It uses a different way of counting workers.',
    }),
  ),
  CHL: joined(
    listIlostatStatusKind.of(
      row(columns37)([
        0.3302, 0.3837, 0.4281, 0.1475, 0.1767, 0.3789, 0.169, 0.05709, 0.07508, 0.3247, 0.3874,
        0.4154, 0.1942, 0.0735, 0.1238, 0.1108, 0.372, 0.4083,
      ]),
      2020,
      {
        at: words(
          'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 ',
          {
            agri: 'A01 A02 A03,',
            construction: 'F41 F42 F43,',
            retail: 'G45 G47,',
            logistics: 'H52 H53,',
            hotels: 'I55,',
            food_service: 'I56,',
            info_comms: 'J58 J59 J60 J61 J62 J63,',
            banking: 'K64 K66,',
            insurance: 'K65,',
            real_estate: 'L68,',
            legal_account: 'M69,',
            prof_other: 'M70 M71 M72 M73 M74 M75,',
            admin_support: 'N77 N78 N79 N80 N81 N82,',
            education: 'P85,',
            health: 'Q86,',
            social_care: 'Q87 Q88,',
            arts_sport: 'R90 R91 R92 R93,',
            personal_household: 'S94 S95 S96 T97,',
          },
          ' 2020',
        ),
      },
    ),
    listIlostatStatusKindStatusByRest.of(
      row(columns38)([0.05778, 0.3472, 0.1493, 0.1469, 0.379, 0.03661]),
      2020,
      {
        at: words(
          'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 ',
          {
            mining: 'B05 B06 B07 B08 B09,',
            mfg_food: 'C10 C11 C12,',
            mfg_process: 'C19 C20 C21 C22 C23,',
            utilities: 'D35 E36 E37 E38 E39,',
            transport: 'H49 H50 H51,',
            public_admin: 'O84 U99,',
          },
          ' 2020',
        ),
      },
    ),
  ),
  CIV: joined(
    listIlostatStatusKind.of(
      row(columns39)([
        0.9095, 0.6891, 0.877, 0.8564, 0.4868, 0.482, 0.05251, 0.09145, 0.02461, 0.336, 0.5394,
      ]),
      2019,
      {
        at: {
          agri: 'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 A01 A02 A03, 2019',
          wholesale:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 G46, 2019',
          retail:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 G45 G47, 2019',
          food_service:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 I56, 2019',
          info_comms:
            'EMP_TEMP_SEX_STE_ECO_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 J, 2019',
          real_estate:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 L68, 2019',
          admin_support:
            'EMP_TEMP_SEX_STE_ECO_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 N, 2019',
          public_admin:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 O84, 2019, survey BA:7345',
          education:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 P85, 2019',
          health:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 Q86, 2019',
          personal_household:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 S94 S95 S96 T97 T98, 2019',
        },
        note: {
          public_admin:
            'Public administration alone (O84) accounts for 9.14% working for themselves. The survey flags the count of 6,402 in O84 as unreliable (U). The survey supplies no usable count for international bodies (U99). These totals cannot identify how individual contractors were classified.',
          rest: '',
        },
      },
    ),
    listIlostatStatusKind.of({ mining: 0.2352, arts_sport: 0.3464 }, 2022, {
      at: words(
        'EMP_TEMP_SEX_STE_ECO_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 ',
        { mining: 'B,', arts_sport: 'R,' },
        ' 2022',
      ),
    }),
    listIlostatStatusKindStatusByRest.of(
      row(columns40)([0.4329, 0.4066, 0.2391, 0.1981, 0.1764, 0.02706]),
      2019,
      {
        at: {
          utilities:
            'EMP_TEMP_SEX_STE_ECO_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 D E, 2019',
          construction:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 F41 F42 F43, 2019',
          hotels:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 I55, 2019',
          banking:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 K64 K66, 2019',
          insurance:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 K65, 2019',
          legal_account:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 M69, 2019',
        },
      },
    ),
  ),
  COL: joined(
    listIlostatStatusKind.of(
      row(columns41)([
        0.6335, 0.4098, 0.2196, 0.5167, 0.3609, 0.07358, 0.4763, 0.2081, 0.5256, 0.6797, 0.5686,
        0.1038, 0.4658, 0.1964, 0.1184, 0.1109, 0.1582, 0.6168, 0.4413, 0.5361, 0.3604, 0.1895,
        0.2733, 0.4536, 0.5073, 0.4394,
      ]),
      2025,
      {
        at: words(
          'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 ',
          {
            agri: 'A01 A02 A03, 2025',
            mining: 'B05 B06 B07 B08 B09, 2025',
            mfg_food: 'C10 C11 C12, 2025',
            mfg_light: 'C13 C14 C15 C16 C17 C18 C31 C32, 2025',
            mfg_metal: 'C24 C25 C28 C33, 2025',
            mfg_elec_veh: 'C26 C27 C29 C30, 2025',
            construction: 'F41 F42 F43, 2025',
            wholesale: 'G46, 2025',
            retail: 'G45 G47, 2025',
            transport: 'H49 H50 H51, 2025',
            logistics: 'H52 H53, 2025',
            hotels: 'I55, 2025',
            food_service: 'I56, 2025',
            info_comms: 'J58 J59 J60 J61 J62 J63, 2025',
            banking: 'K64 K66, 2025',
            insurance: 'K65, 2025',
            real_estate: 'L68, 2025',
            legal_account: 'M69, 2025',
            prof_other: 'M70 M71 M72 M73 M74 M75, 2025',
            admin_support: 'N77 N78 N79 N80 N81 N82, 2025',
            public_admin: 'O84 U99, 2025, survey BA:358',
            education: 'P85, 2025',
            health: 'Q86, 2025',
            social_care: 'Q87 Q88, 2025',
            arts_sport: 'R90 R91 R92 R93, 2025',
            personal_household: 'S94 S95 S96 T97, 2025',
          },
        ),
        note: {
          public_admin:
            'Public administration alone (O84) accounts for 35.92% working for themselves. Including international bodies (U99) adds 9,851 workers, of whom 4,527 work for themselves. This gives 36.04% for both groups. The denominator excludes 690 people of unknown status. These totals cannot identify how individual contractors were classified.',
          rest: '',
        },
      },
    ),
    listIlostatStatusKindStatusByRest.of({ mfg_process: 0.1005, utilities: 0.3425 }, 2025, {
      at: words(
        'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 ',
        { mfg_process: 'C19 C20 C21 C22 C23,', utilities: 'D35 E36 E37 E38 E39,' },
        ' 2025',
      ),
    }),
  ),
  COM: joined(
    listIlostatStatusKind.of(
      row(columns42)([
        0.9503, 0.7935, 0.3278, 0.8623, 0.9028, 0.5123, 0.3609, 0.06645, 0.1512, 0.4921, 0.7201,
      ]),
      2021,
      {
        at: {
          agri: 'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 A01 A02 A03, 2021',
          mining:
            'EMP_TEMP_SEX_STE_ECO_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 B, 2021',
          construction:
            'EMP_TEMP_SEX_STE_ECO_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 F, 2021',
          wholesale:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 G46, 2021',
          retail:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 G45 G47, 2021',
          hotels:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 I55, 2021',
          real_estate:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 L68, 2021',
          education:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 P85, 2021',
          health:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 Q86, 2021',
          arts_sport:
            'EMP_TEMP_SEX_STE_ECO_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 R, 2021',
          personal_household:
            'EMP_TEMP_SEX_STE_ECO_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 S T, 2021',
        },
      },
    ),
    listIlostatStatusKindStatusByRest.of(
      row(columns43)([0.1434, 0.2619, 0, 0.1164, 0.2735, 0.02606]),
      2021,
      {
        at: {
          utilities:
            'EMP_TEMP_SEX_STE_ECO_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 D E, 2021',
          transport:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 H49 H50 H51, 2021',
          info_comms:
            'EMP_TEMP_SEX_STE_ECO_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 J, 2021',
          banking:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 K64 K66, 2021',
          insurance:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 K65, 2021',
          public_admin:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 O84 U99, 2021',
        },
      },
    ),
  ),
  CRI: joined(
    listIlostatStatusKind.of(
      row(columns44)([
        0.4381, 0.2705, 0.282, 0.119, 0.3372, 0.2011, 0.01562, 0.4954, 0.0243, 0.08288, 0.645,
        0.4341, 0.2191, 0.03435, 0.09236, 0.3837,
      ]),
      2025,
      {
        at: {
          agri: 'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 A01 A02 A03, 2025',
          mining:
            'EMP_TEMP_SEX_STE_ECO_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 B, 2025',
          mfg_light:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 C13 C14 C15 C16 C17 C18 C31 C32, 2025',
          wholesale:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 G46, 2025',
          retail:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 G45 G47, 2025',
          logistics:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 H52 H53, 2025',
          hotels:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 I55, 2025',
          food_service:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 I56, 2025',
          banking:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 K64 K66, 2025',
          real_estate:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 L68, 2025',
          legal_account:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 M69, 2025',
          prof_other:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 M70 M71 M72 M73 M74 M75, 2025',
          admin_support:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 N77 N78 N79 N80 N81 N82, 2025',
          education:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 P85, 2025',
          health:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 Q86, 2025',
          personal_household:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 S94 S95 S96 T97, 2025',
        },
      },
    ),
    listIlostatStatusKindStatusByRest.of({ mfg_food: 0.111 }, 2023),
    listIlostatStatusKindStatusByRest.of({ mfg_process: 0.07562 }, 2017, {
      at: 'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 C19 C20 C21 C22 C23, 2017',
    }),
    listIlostatStatusKindStatusByRest.of(
      row(columns45)([0.3432, 0.007682, 0.3344, 0.4963, 0.03346, 0.004796, 0.1949, 0.4965]),
      2025,
      {
        at: {
          mfg_metal:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 C24 C25 C28 C33, 2025',
          utilities:
            'EMP_TEMP_SEX_STE_ECO_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 D E, 2025',
          construction:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 F41 F42 F43, 2025',
          transport:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 H49 H50 H51, 2025',
          insurance:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 K65, 2025',
          public_admin:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 O84 U99, 2025',
          social_care:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 Q87 Q88, 2025',
          arts_sport:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 R90 R91 R92 R93, 2025',
        },
      },
    ),
    listIlostatStatusKindStatusByRest.of({ mfg_elec_veh: 0.006025 }, 2018, {
      at: 'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 C26 C27 C29 C30, 2018',
    }),
    listIlostatStatusKindStatusByRest.of({ info_comms: 0.1104 }, 2024, {
      at: 'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 J58 J59 J60 J61 J62 J63, 2024',
    }),
  ),
  CYP: joined(
    listIlostatStatusKindStatusByRest.of(
      row(columns46)([
        0.4787, 0.06223, 0.0211, 0.1307, 0.1408, 0.02474, 0.06005, 0.03923, 0.1704, 0.2128, 0.07655,
        0.1642, 0.1387,
      ]),
      2024,
      {
        at: words(
          'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 ',
          {
            agri: 'A01 A02 A03,',
            mfg_metal: 'C24 C25 C28 C33,',
            utilities: 'D35 E36 E37 E38 E39,',
            construction: 'F41 F42 F43,',
            transport: 'H49 H50 H51,',
            logistics: 'H52 H53,',
            info_comms: 'J58 J59 J60 J61 J62 J63,',
            banking: 'K64 K66,',
            prof_other: 'M70 M71 M72 M73 M74 M75,',
            admin_support: 'N77 N78 N79 N80 N81 N82,',
            social_care: 'Q87 Q88,',
            arts_sport: 'R90 R91 R92 R93,',
            personal_household: 'S94 S95 S96 T97,',
          },
          ' 2024',
        ),
      },
    ),
    listIlostatStatusKindStatusByRest.of({ mining: 0 }, 2025, {
      at: 'EMP_TEMP_SEX_STE_ECO_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 B, 2025',
    }),
    listIlostatStatusKindStatusByRest.of({ mfg_light: 0.2072 }, 2023, {
      at: 'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 C13 C14 C15 C16 C17 C18 C31 C32, 2023',
    }),
    listIlostatStatusKindStatusByRest.of({ mfg_elec_veh: 0.2249 }, 2015, {
      at: 'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 C26 C27 C29 C30, 2015',
    }),
    listIlostatStatusKind.of(
      row(columns47)([0.02066, 0.09372, 0.01227, 0.126, 0.09919, 0.2136, 0.05831, 0.0842, 0.152]),
      2024,
      {
        at: words(
          'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 ',
          {
            wholesale: 'G46,',
            retail: 'G45 G47,',
            hotels: 'I55,',
            food_service: 'I56,',
            insurance: 'K65,',
            real_estate: 'L68,',
            legal_account: 'M69,',
            education: 'P85,',
            health: 'Q86,',
          },
          ' 2024',
        ),
      },
    ),
    listEurostatNamaEmp.of({ public_admin: 0 }, 2025, {
      note: 'Employment and pay both cover public administration and international bodies. The domestic accounts count 36,960 people at work and 36,960 employees in 2025. They report 0 people working for themselves. The labour survey gives 0.97% for O84 + U99 in 2024. It uses a different way of counting workers.',
    }),
  ),
  CZE: joined(
    listIlostatStatusKindStatusByRest.of({ agri: 0.2834 }, 2022, {
      at: 'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 A01 A02 A03, 2022',
    }),
    listIlostatStatusKindStatusByRest.of({ mining: 0.004339 }, 2021, {
      at: 'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 B05 B06 B07 B08 B09, 2021',
    }),
    listIlostatStatusKindStatusByRest.of({ mfg_food: 0.06682 }, 2023),
    listIlostatStatusKindStatusByRest.of(
      row(columns48)([
        0.13, 0.01652, 0.08553, 0.008441, 0.03821, 0.0879, 0.03255, 0.2405, 0.4355, 0.1382, 0.02215,
        0.2515,
      ]),
      2024,
      {
        at: words(
          'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 ',
          {
            mfg_light: 'C13 C14 C15 C16 C17 C18 C31 C32,',
            mfg_process: 'C19 C20 C21 C22 C23,',
            mfg_metal: 'C24 C25 C28 C33,',
            mfg_elec_veh: 'C26 C27 C29 C30,',
            utilities: 'D35 E36 E37 E38 E39,',
            transport: 'H49 H50 H51,',
            logistics: 'H52 H53,',
            info_comms: 'J58 J59 J60 J61 J62 J63,',
            prof_other: 'M70 M71 M72 M73 M74 M75,',
            admin_support: 'N77 N78 N79 N80 N81 N82,',
            social_care: 'Q87 Q88,',
            arts_sport: 'R90 R91 R92 R93,',
          },
          ' 2024',
        ),
      },
    ),
    listIlostatStatusKind.of(
      row(columns49)([
        0.3894, 0.114, 0.1872, 0.2059, 0.1553, 0.2603, 0.1661, 0.5314, 0.4871, 0.04745, 0.05695,
        0.6748,
      ]),
      2024,
      {
        at: words(
          'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 ',
          {
            construction: 'F41 F42 F43,',
            wholesale: 'G46,',
            retail: 'G45 G47,',
            hotels: 'I55,',
            food_service: 'I56,',
            banking: 'K64 K66,',
            insurance: 'K65,',
            real_estate: 'L68,',
            legal_account: 'M69,',
            education: 'P85,',
            health: 'Q86,',
            personal_household: 'S94 S95 S96 T98,',
          },
          ' 2024',
        ),
      },
    ),
    listEurostatNamaEmp.of({ public_admin: 0 }, 2025, {
      note: 'Employment and pay both cover public administration and international bodies. The domestic accounts count 327,840 people at work and 327,840 employees in 2025. They report 0 people working for themselves. The labour survey gives 0.29% for O84 in 2024. It uses a different way of counting workers.',
    }),
  ),
  DJI: joined(
    listIlostatStatusKindStatusByRest.of(
      row(columns50)([
        0.7521, 0.07686, 0.08814, 0.2352, 0, 0.03401, 0.09048, 0, 0.0204, 0, 0.0747, 0.09656,
      ]),
      2025,
      {
        at: {
          agri: 'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 A01 A02 A03, 2025',
          utilities:
            'EMP_TEMP_SEX_STE_ECO_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 D E, 2025',
          construction:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 F41 F42 F43, 2025',
          transport:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 H49 H50 H51, 2025',
          hotels:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 I55, 2025',
          info_comms:
            'EMP_TEMP_SEX_STE_ECO_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 J, 2025',
          real_estate:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 L68, 2025',
          legal_account:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 M69, 2025',
          public_admin:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 O84 U99, 2025',
          health:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 Q86, 2025',
          arts_sport:
            'EMP_TEMP_SEX_STE_ECO_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 R, 2025',
          personal_household:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 S94 S95 S96 T97, 2025',
        },
      },
    ),
    listIlostatStatusKind.of(
      row(columns51)([0.4599, 0.7451, 0.5944, 0.5542, 0.03975, 0.03544]),
      2025,
      {
        at: {
          mining:
            'EMP_TEMP_SEX_STE_ECO_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 B, 2025',
          wholesale:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 G46, 2025',
          retail:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 G45 G47, 2025',
          food_service:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 I56, 2025',
          admin_support:
            'EMP_TEMP_SEX_STE_ECO_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 N, 2025',
          education:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 P85, 2025',
        },
      },
    ),
  ),
  DOM: joined(
    listIlostatStatusKindStatusByRest.of({ agri: 0.7763 }, 2024, {
      at: 'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 A01 A02 A03, 2024',
    }),
    listIlostatStatusKind.of(
      row(columns52)([
        0.1703, 0.252, 0.5365, 0.4326, 0.4934, 0.1461, 0.4134, 0.6044, 0.0291, 0.07156,
      ]),
      2025,
      {
        at: {
          mining:
            'EMP_TEMP_SEX_STE_ECO_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 B, 2025',
          wholesale:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 G46, 2025',
          retail:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 G45 G47, 2025',
          logistics:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 H52 H53, 2025',
          food_service:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 I56, 2025',
          insurance:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 K65, 2025',
          real_estate:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 L68, 2025',
          legal_account:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 M69, 2025',
          education:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 P85, 2025',
          health:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 Q86, 2025',
        },
      },
    ),
    listIlostatStatusKindStatusByRest.of(
      row(columns53)([
        0.1201, 0.3079, 0.5544, 0.05223, 0.8343, 0.8251, 0, 0.1986, 0.1876, 0.1546, 0, 0.008453,
        0.1246, 0.4353,
      ]),
      2025,
      {
        at: {
          mfg_food:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 C10 C11 C12, 2025',
          mfg_light:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 C13 C14 C15 C16 C17 C18 C31 C32, 2025',
          mfg_metal:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 C24 C25 C28 C33, 2025',
          utilities:
            'EMP_TEMP_SEX_STE_ECO_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 D E, 2025',
          construction:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 F41 F42 F43, 2025',
          transport:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 H49 H50 H51, 2025',
          hotels:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 I55, 2025',
          info_comms:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 J58 J59 J60 J61 J62 J63, 2025',
          banking:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 K64 K66, 2025',
          admin_support:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 N77 N78 N79 N80 N81 N82, 2025',
          public_admin:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 O84 U99, 2025',
          social_care:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 Q87 Q88, 2025',
          arts_sport:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 R90 R91 R92 R93, 2025',
          personal_household:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 S94 S95 S96 T97, 2025',
        },
      },
    ),
    listIlostatStatusKindStatusByRest.of({ mfg_process: 0.1538 }, 2017, {
      at: 'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 C19 C20 C21 C22 C23, 2017',
    }),
    listIlostatStatusKindStatusByRest.of({ mfg_elec_veh: 0.0903, prof_other: 0.5955 }, 2018, {
      at: words(
        'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 ',
        { mfg_elec_veh: 'C26 C27 C29 C30,', prof_other: 'M70 M71 M72 M73 M74 M75,' },
        ' 2018',
      ),
    }),
  ),
  ECU: joined(
    listIlostatStatusKind.of(
      row(columns54)([
        0.655, 0.5673, 0.2055, 0.4856, 0.6274, 0.6689, 0.1159, 0.5498, 0.08169, 0.1337, 0.2199,
        0.6492, 0.5654, 0.4298, 0.02401, 0.1125, 0.282, 0.5218, 0.5072,
      ]),
      2025,
      {
        at: words(
          'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 ',
          {
            agri: 'A01 A02 A03,',
            mfg_light: 'C13 C14 C15 C16 C17 C18 C31 C32,',
            construction: 'F41 F42 F43,',
            wholesale: 'G46,',
            retail: 'G45 G47,',
            logistics: 'H52 H53,',
            hotels: 'I55,',
            food_service: 'I56,',
            banking: 'K64 K66,',
            insurance: 'K65,',
            real_estate: 'L68,',
            legal_account: 'M69,',
            prof_other: 'M70 M71 M72 M73 M74 M75,',
            admin_support: 'N77 N78 N79 N80 N81 N82,',
            public_admin: 'O84 U99,',
            education: 'P85,',
            health: 'Q86,',
            social_care: 'Q87 Q88,',
            arts_sport: 'R90 R91 R92 R93,',
          },
          ' 2025',
        ),
      },
    ),
    listIlostatStatusKindStatusByRest.of({ mining: 0.06365 }, 2019, {
      at: 'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 B05 B06 B07 B08 B09, 2019',
    }),
    listIlostatStatusKindStatusByRest.of({ mfg_food: 0.2968 }, 2024),
    listIlostatStatusKindStatusByRest.of(
      row(columns55)([0.1676, 0.4227, 0.1157, 0.07129, 0.7234, 0.2699, 0.3807]),
      2025,
      {
        at: words(
          'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 ',
          {
            mfg_process: 'C19 C20 C21 C22 C23,',
            mfg_metal: 'C24 C25 C28 C33,',
            mfg_elec_veh: 'C26 C27 C29 C30,',
            utilities: 'D35 E36 E37 E38 E39,',
            transport: 'H49 H50 H51,',
            info_comms: 'J58 J59 J60 J61 J62 J63,',
            personal_household: 'S94 S95 S96 T97,',
          },
          ' 2025',
        ),
      },
    ),
  ),
  EGY: joined(
    listIlostatStatusKindStatusByRest.of(
      row(columns56)([
        0.5266, 0.01806, 0.08197, 0.04267, 0.1975, 0.02819, 0.07497, 0.1305, 0.3601, 0.03864,
        0.06312, 0.01301, 0, 0.1796, 0.1113, 0.0009648, 0.08692,
      ]),
      2024,
      {
        at: {
          agri: 'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 A01 A02 A03, 2024',
          mining:
            'EMP_TEMP_SEX_STE_ECO_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 B, 2024',
          mfg_food:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 C10 C11 C12, 2024',
          mfg_process:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 C19 C20 C21 C22 C23, 2024',
          mfg_metal:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 C24 C25 C28 C33, 2024',
          mfg_elec_veh:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 C26 C27 C29 C30, 2024',
          utilities:
            'EMP_TEMP_SEX_STE_ECO_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 D E, 2024',
          construction:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 F41 F42 F43, 2024',
          transport:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 H49 H50 H51, 2024',
          logistics:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 H52 H53, 2024',
          info_comms:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 J58 J59 J60 J61 J62 J63, 2024',
          banking:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 K64 K66, 2024',
          insurance:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 K65, 2024',
          prof_other:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 M70 M71 M72 M73 M74 M75, 2024',
          admin_support:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 N77 N78 N79 N80 N81 N82, 2024',
          public_admin:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 O84, 2024',
          social_care:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 Q87 Q88, 2024',
        },
      },
    ),
    listIlostatStatusKind.of(
      row(columns57)([
        0.2263, 0.13, 0.515, 0.009909, 0.17, 0.2978, 0.5229, 0.03918, 0.02799, 0.132, 0.308,
      ]),
      2024,
      {
        at: {
          mfg_light:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 C13 C14 C15 C16 C17 C18 C31 C32, 2024',
          wholesale:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 G46, 2024',
          retail:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 G45 G47, 2024',
          hotels:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 I55, 2024',
          food_service:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 I56, 2024',
          real_estate:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 L68, 2024',
          legal_account:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 M69, 2024',
          education:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 P85, 2024',
          health:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 Q86, 2024',
          arts_sport:
            'EMP_TEMP_SEX_STE_ECO_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 R, 2024',
          personal_household:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 S94 S95 S96 T97, 2024',
        },
      },
    ),
  ),
  ETH: joined(
    listIlostatStatusKind.of(
      row(columns58)([
        0.9826, 0.7453, 0.7084, 0.3786, 0.8708, 0.9625, 0.2163, 0.7388, 0.01211, 0.5, 0.1194,
        0.01828, 0.01147, 0.03906, 0.5574, 0.813,
      ]),
      2021,
      {
        at: {
          agri: 'EMP_TEMP_SEX_STE_ECO_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 A, 2021',
          mining:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 B05 B06 B07 B08 B09, 2021',
          mfg_metal:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 C24 C25 C28 C33, 2021',
          construction:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 F41 F42 F43, 2021',
          wholesale:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 G46, 2021',
          retail:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 G45 G47, 2021',
          hotels:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 I55, 2021',
          food_service:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 I56, 2021',
          banking:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 K64 K66, 2021',
          real_estate:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 L68, 2021',
          legal_account:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 M69, 2021',
          public_admin:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 O84 U99, 2021',
          education:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 P85, 2021',
          health:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 Q86, 2021',
          social_care:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 Q87 Q88, 2021',
          personal_household:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 S94 S95 S96 T97 T98, 2021',
        },
      },
    ),
    listIlostatStatusKindStatusByRest.of(
      row(columns59)([0.7309, 0.6397, 0.2493, 0.5388, 0.5061, 0.1875, 0, 0.1123, 0.04064, 0.3412]),
      2021,
      {
        at: words(
          'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 ',
          {
            mfg_food: 'C10 C11 C12,',
            mfg_light: 'C13 C14 C15 C16 C17 C18 C31 C32,',
            mfg_elec_veh: 'C26 C27 C29 C30,',
            utilities: 'D35 E36 E37 E38 E39,',
            logistics: 'H52 H53,',
            info_comms: 'J58 J59 J60 J61 J62 J63,',
            insurance: 'K65,',
            prof_other: 'M70 M71 M72 M73 M74 M75,',
            admin_support: 'N77 N78 N79 N80 N81 N82,',
            arts_sport: 'R90 R91 R92 R93,',
          },
          ' 2021',
        ),
      },
    ),
  ),
  FJI: joined(
    listIlostatStatusKind.of(
      row(columns60)([
        0.8736, 0.1074, 0.439, 0.03218, 0.1534, 0.4346, 0.09208, 0.03606, 0.03602, 0.2269,
      ]),
      2024,
      {
        at: {
          agri: 'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 A01 A02 A03, 2024',
          wholesale:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 G46, 2024',
          retail:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 G45 G47, 2024',
          hotels:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 I55, 2024',
          food_service:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 I56, 2024',
          real_estate:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 L68, 2024',
          legal_account:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 M69, 2024',
          education:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 P85, 2024',
          health:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 Q86, 2024',
          arts_sport:
            'EMP_TEMP_SEX_STE_ECO_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 R, 2024',
        },
      },
    ),
    listIlostatStatusKindStatusByRest.of(
      row(columns61)([
        0.01585, 0.07421, 0.04945, 0.2007, 0.2682, 0.1136, 0.05091, 0.04134, 0, 0.01268, 0.01515,
        0.2915,
      ]),
      2024,
      {
        at: {
          mining:
            'EMP_TEMP_SEX_STE_ECO_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 B, 2024',
          mfg_food:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 C10 C11 C12, 2024',
          utilities:
            'EMP_TEMP_SEX_STE_ECO_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 D E, 2024',
          construction:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 F41 F42 F43, 2024',
          transport:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 H49 H50 H51, 2024',
          logistics:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 H52 H53, 2024',
          info_comms:
            'EMP_TEMP_SEX_STE_ECO_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 J, 2024',
          banking:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 K64 K66, 2024',
          insurance:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 K65, 2024',
          admin_support:
            'EMP_TEMP_SEX_STE_ECO_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 N, 2024',
          public_admin:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 O84 U99, 2024',
          personal_household:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 S94 S95 S96 T97 T98, 2024',
        },
      },
    ),
    listIlostatStatusKindStatusByRest.of({ social_care: 0.3936 }, 2016, {
      at: 'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 Q87 Q88, 2016',
    }),
  ),
  FRA: joined(
    listIlostatStatusKind.of(
      row(columns62)([
        0.5498, 0.1709, 0.2248, 0.08224, 0.1387, 0.01669, 0.09325, 0.1455, 0.08895, 0.009466,
        0.2515, 0.2516, 0.2446, 0.1399, 0.06184, 0.2408, 0.01608, 0.2926,
      ]),
      2025,
      {
        at: words(
          'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 ',
          {
            agri: 'A01 A02 A03,',
            mfg_light: 'C13 C14 C15 C16 C17 C18 C31 C32,',
            construction: 'F41 F42 F43,',
            wholesale: 'G46,',
            retail: 'G45 G47,',
            logistics: 'H52 H53,',
            hotels: 'I55,',
            food_service: 'I56,',
            banking: 'K64 K66,',
            insurance: 'K65,',
            real_estate: 'L68,',
            legal_account: 'M69,',
            prof_other: 'M70 M71 M72 M73 M74 M75,',
            admin_support: 'N77 N78 N79 N80 N81 N82,',
            education: 'P85,',
            health: 'Q86,',
            social_care: 'Q87 Q88,',
            personal_household: 'S94 S95 S96 T97,',
          },
          ' 2025',
        ),
      },
    ),
    listIlostatStatusKindStatusByRest.of(
      row(columns63)([
        0.03622, 0.06965, 0.03077, 0.0505, 0.009724, 0.01218, 0.1057, 0.1675, 0.2299,
      ]),
      2025,
      {
        at: {
          mining:
            'EMP_TEMP_SEX_STE_ECO_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 B, 2025',
          mfg_food:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 C10 C11 C12, 2025',
          mfg_process:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 C19 C20 C21 C22 C23, 2025',
          mfg_metal:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 C24 C25 C28 C33, 2025',
          mfg_elec_veh:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 C26 C27 C29 C30, 2025',
          utilities:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 D35 E36 E37 E38 E39, 2025',
          transport:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 H49 H50 H51, 2025',
          info_comms:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 J58 J59 J60 J61 J62 J63, 2025',
          arts_sport:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 R90 R91 R92 R93, 2025',
        },
      },
    ),
    listEurostatNamaEmp.of({ public_admin: 0 }, 2025, {
      note: 'Employment and pay both cover public administration and international bodies. The domestic accounts count 2,531,100 people at work and 2,531,100 employees in 2025. They report 0 people working for themselves. These figures are provisional. The labour survey gives 0.05% for O84 + U99 in 2025. It uses a different way of counting workers.',
    }),
  ),
  GAB: joined(
    listIlostatStatusKind.of(
      row(columns64)([0.8091, 0.2447, 0.164, 0.7638, 0.7443, 0.2256, 0.1965, 0.07947]),
      2024,
      {
        at: {
          agri: 'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 A01 A02 A03, 2024',
          mining:
            'EMP_TEMP_SEX_STE_ECO_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 B, 2024',
          wholesale:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 G46, 2024',
          retail:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 G45 G47, 2024',
          food_service:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 I56, 2024',
          info_comms:
            'EMP_TEMP_SEX_STE_ECO_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 J, 2024',
          admin_support:
            'EMP_TEMP_SEX_STE_ECO_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 N, 2024',
          health:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 Q86, 2024',
        },
      },
    ),
    listIlostatStatusKindStatusByRest.of(
      row(columns65)([0.1104, 0.4946, 0.08677, 0, 0.1638, 0.002947, 0.008807, 0.08118, 0.2823]),
      2024,
      {
        at: {
          utilities:
            'EMP_TEMP_SEX_STE_ECO_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 D E, 2024',
          construction:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 F41 F42 F43, 2024',
          hotels:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 I55, 2024',
          real_estate:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 L68, 2024',
          legal_account:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 M69, 2024',
          public_admin:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 O84, 2024',
          education:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 P85, 2024',
          arts_sport:
            'EMP_TEMP_SEX_STE_ECO_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 R, 2024',
          personal_household:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 S94 S95 S96 T97, 2024',
        },
      },
    ),
  ),
  GBR: joined(
    listIlostatStatusKind.of(
      row(columns66)([
        0.5096, 0.0536, 0.1421, 0.07661, 0.0468, 0.3724, 0.09423, 0.08755, 0.2273, 0.08922, 0.1278,
        0.07163, 0.1449, 0.06744, 0.01964, 0.1959, 0.1923, 0.1964, 0.2333, 0.01928, 0.07437,
        0.07421, 0.06841, 0.3727,
      ]),
      2025,
      {
        at: words(
          'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 ',
          {
            agri: 'A01 A02 A03,',
            mfg_food: 'C10 C11 C12,',
            mfg_light: 'C13 C14 C15 C16 C17 C18 C31 C32,',
            mfg_metal: 'C24 C25 C28 C33,',
            mfg_elec_veh: 'C26 C27 C29 C30,',
            construction: 'F41 F42 F43,',
            wholesale: 'G46,',
            retail: 'G45 G47,',
            transport: 'H49 H50 H51,',
            logistics: 'H52 H53,',
            hotels: 'I55,',
            food_service: 'I56,',
            info_comms: 'J58 J59 J60 J61 J62 J63,',
            banking: 'K64 K66,',
            insurance: 'K65,',
            real_estate: 'L68,',
            legal_account: 'M69,',
            prof_other: 'M70 M71 M72 M73 M74 M75,',
            admin_support: 'N77 N78 N79 N80 N81 N82,',
            public_admin: 'O84 U99,',
            education: 'P85,',
            health: 'Q86,',
            social_care: 'Q87 Q88,',
            personal_household: 'S94 S95 S96 T97 T98,',
          },
          ' 2025',
        ),
      },
    ),
    listIlostatStatusKindStatusByRest.of({ mining: 0.08538 }, 2020, {
      at: 'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 B05 B06 B07 B08 B09, 2020',
    }),
    listIlostatStatusKindStatusByRest.of(
      { mfg_process: 0.05286, utilities: 0.04526, arts_sport: 0.2524 },
      2025,
      {
        at: words(
          'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 ',
          {
            mfg_process: 'C19 C20 C21 C22 C23,',
            utilities: 'D35 E36 E37 E38 E39,',
            arts_sport: 'R90 R91 R92 R93,',
          },
          ' 2025',
        ),
      },
    ),
  ),
  GEO: joined(
    listIlostatStatusKind.of(
      row(columns67)([
        0.9609, 0.3543, 0.09554, 0.396, 0.1019, 0.1418, 0.1235, 0.1435, 0.03344, 0.03663,
      ]),
      2020,
      {
        at: words(
          'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 ',
          {
            agri: 'A01 A02 A03,',
            construction: 'F41 F42 F43,',
            wholesale: 'G46,',
            retail: 'G45 G47,',
            hotels: 'I55,',
            food_service: 'I56,',
            real_estate: 'L68,',
            legal_account: 'M69,',
            education: 'P85,',
            health: 'Q86,',
          },
          ' 2020',
        ),
      },
    ),
    listIlostatStatusKindStatusByRest.of(
      row(columns68)([
        0.01406, 0.1646, 0.3444, 0.1485, 0.2215, 0.01159, 0.02789, 0.005462, 0, 0, 0.01138, 0.05838,
        0.2524,
      ]),
      2020,
      {
        at: {
          mining:
            'EMP_TEMP_SEX_STE_ECO_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 B, 2020',
          mfg_food:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 C10 C11 C12, 2020',
          mfg_light:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 C13 C14 C15 C16 C17 C18 C31 C32, 2020',
          mfg_process:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 C19 C20 C21 C22 C23, 2020',
          mfg_metal:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 C24 C25 C28 C33, 2020',
          utilities:
            'EMP_TEMP_SEX_STE_ECO_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 D E, 2020',
          logistics:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 H52 H53, 2020',
          banking:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 K64 K66, 2020',
          insurance:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 K65, 2020',
          public_admin:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 O84 U99, 2020',
          social_care:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 Q87 Q88, 2020',
          arts_sport:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 R90 R91 R92 R93, 2020',
          personal_household:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 S94 S95 S96 T97, 2020',
        },
      },
    ),
    listIlostatStatusKindStatusByRest.of({ mfg_elec_veh: 0.06113, admin_support: 0.1921 }, 2019, {
      at: words(
        'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 ',
        { mfg_elec_veh: 'C26 C27 C29 C30,', admin_support: 'N77 N78 N79 N80 N81 N82,' },
        ' 2019',
      ),
    }),
    listIlostatStatusKindStatusByRest.of({ transport: 0.4535 }, 2018, {
      at: 'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 H49 H50 H51, 2018',
    }),
    listIlostatStatusKindStatusByRest.of({ info_comms: 0.1133, prof_other: 0.1711 }, 2017, {
      at: words(
        'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 ',
        { info_comms: 'J58 J59 J60 J61 J62 J63,', prof_other: 'M70 M71 M72 M73 M74 M75,' },
        ' 2017',
      ),
    }),
  ),
  GHA: joined(
    listIlostatStatusKind.of(
      row(columns69)([
        0.959, 0.2724, 0.3841, 0.5116, 0.6682, 0.9003, 0.3744, 0.05604, 0.8537, 0.3207, 0.118,
        0.1555, 0.03544, 0.09504, 0.7389,
      ]),
      2025,
      {
        at: {
          agri: 'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 A01 A02 A03, 2025',
          mining:
            'EMP_TEMP_SEX_STE_ECO_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 B, 2025',
          utilities:
            'EMP_TEMP_SEX_STE_ECO_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 D E, 2025',
          construction:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 F41 F42 F43, 2025',
          wholesale:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 G46, 2025',
          retail:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 G45 G47, 2025',
          logistics:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 H52 H53, 2025',
          hotels:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 I55, 2025',
          food_service:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 I56, 2025',
          banking:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 K64 K66, 2025',
          real_estate:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 L68, 2025',
          admin_support:
            'EMP_TEMP_SEX_STE_ECO_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 N, 2025',
          education:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 P85, 2025',
          health:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 Q86, 2025',
          personal_household:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 S94 S95 S96 T97 T98, 2025',
        },
      },
    ),
    listIlostatStatusKindStatusByRest.of(
      row(columns70)([0.8672, 0.5949, 0.5079, 0.3234, 0, 0.0562, 0.4382, 0.006459, 0.1665, 0.403]),
      2025,
      {
        at: words(
          'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 ',
          {
            mfg_light: 'C13 C14 C15 C16 C17 C18 C31 C32,',
            mfg_metal: 'C24 C25 C28 C33,',
            transport: 'H49 H50 H51,',
            info_comms: 'J58 J59 J60 J61 J62 J63,',
            insurance: 'K65,',
            legal_account: 'M69,',
            prof_other: 'M70 M71 M72 M73 M74 M75,',
            public_admin: 'O84,',
            social_care: 'Q87 Q88,',
            arts_sport: 'R90 R91 R92 R93,',
          },
          ' 2025',
        ),
      },
    ),
  ),
  GMB: joined(
    listIlostatStatusKind.of(
      row(columns71)([
        0.9434, 0.3887, 0.2794, 0.4277, 0.6669, 0.8944, 0.2502, 0.887, 0.09663, 0.09302, 0.3636,
        0.1073, 0.1142,
      ]),
      2026,
      {
        at: {
          agri: 'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 A01 A02 A03, 2026',
          mining:
            'EMP_TEMP_SEX_STE_ECO_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 B, 2026',
          utilities:
            'EMP_TEMP_SEX_STE_ECO_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 D E, 2026',
          construction:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 F41 F42 F43, 2026',
          wholesale:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 G46, 2026',
          retail:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 G45 G47, 2026',
          logistics:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 H52 H53, 2026',
          food_service:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 I56, 2026',
          info_comms:
            'EMP_TEMP_SEX_STE_ECO_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 J, 2026',
          banking:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 K64 K66, 2026',
          real_estate:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 L68, 2026',
          education:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 P85, 2026',
          health:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 Q86, 2026',
        },
      },
    ),
    listIlostatStatusKindStatusByRest.of({ mfg_metal: 0.5216, admin_support: 0.07216 }, 2023, {
      at: words(
        'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 ',
        { mfg_metal: 'C24 C25 C28 C33,', admin_support: 'N77 N78 N79 N80 N81 N82,' },
        ' 2023',
      ),
    }),
    listIlostatStatusKindStatusByRest.of(
      row(columns72)([0.5726, 0.006316, 0, 0.3703, 0.0006874, 0.02271, 0.3227, 0.4626]),
      2026,
      {
        at: words(
          'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 ',
          {
            transport: 'H49 H50 H51,',
            hotels: 'I55,',
            insurance: 'K65,',
            legal_account: 'M69,',
            public_admin: 'O84 U99,',
            social_care: 'Q87 Q88,',
            arts_sport: 'R90 R91 R92 R93,',
            personal_household: 'S94 S95 S96 T97,',
          },
          ' 2026',
        ),
      },
    ),
  ),
  GNB: joined(
    listIlostatStatusKind.of(
      row(columns73)([0.9217, 0.8522, 0.3844, 0.6054, 0.7939, 0.7715, 0.03438, 0.08957, 0.2056]),
      2022,
      {
        at: {
          agri: 'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 A01 A02 A03, 2022',
          mining:
            'EMP_TEMP_SEX_STE_ECO_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 B, 2022',
          utilities:
            'EMP_TEMP_SEX_STE_ECO_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 D E, 2022',
          wholesale:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 G46, 2022',
          retail:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 G45 G47, 2022',
          food_service:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 I56, 2022',
          education:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 P85, 2022',
          health:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 Q86, 2022',
          arts_sport:
            'EMP_TEMP_SEX_STE_ECO_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 R, 2022',
        },
      },
    ),
    listIlostatStatusKindStatusByRest.of(
      row(columns74)([0.2851, 0.1632, 0.04831, 0.02075, 0.05517, 0.008467, 0.3974]),
      2022,
      {
        at: {
          construction:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 F41 F42 F43, 2022',
          hotels:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 I55, 2022',
          info_comms:
            'EMP_TEMP_SEX_STE_ECO_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 J, 2022',
          legal_account:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 M69, 2022',
          admin_support:
            'EMP_TEMP_SEX_STE_ECO_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 N, 2022',
          public_admin:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 O84, 2022',
          personal_household:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 S94 S95 S96 T97, 2022',
        },
      },
    ),
    listIlostatStatusKindStatusByRest.of({ real_estate: 0.07376 }, 2019, {
      at: 'EMP_TEMP_SEX_STE_ECO_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 L, 2019',
    }),
  ),
  GRC: joined(
    listIlostatStatusKind.of(
      row(columns75)([
        0.8721, 0.2872, 0.2833, 0.05265, 0.4336, 0.1535, 0.3373, 0.1075, 0.1565, 0.243, 0.0379,
        0.2839, 0.4825, 0.5009, 0.3766, 0.1669, 0.08815, 0.2113, 0.101, 0.4114,
      ]),
      2025,
      {
        at: words(
          'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 ',
          {
            agri: 'A01 A02 A03,',
            mfg_light: 'C13 C14 C15 C16 C17 C18 C31 C32,',
            mfg_metal: 'C24 C25 C28 C33,',
            mfg_elec_veh: 'C26 C27 C29 C30,',
            construction: 'F41 F42 F43,',
            wholesale: 'G46,',
            retail: 'G45 G47,',
            logistics: 'H52 H53,',
            hotels: 'I55,',
            food_service: 'I56,',
            banking: 'K64 K66,',
            insurance: 'K65,',
            real_estate: 'L68,',
            legal_account: 'M69,',
            prof_other: 'M70 M71 M72 M73 M74 M75,',
            admin_support: 'N77 N78 N79 N80 N81 N82,',
            education: 'P85,',
            health: 'Q86,',
            social_care: 'Q87 Q88,',
            personal_household: 'S94 S95 S96 T97,',
          },
          ' 2025',
        ),
      },
    ),
    listIlostatStatusKindStatusByRest.of({ mining: 0.05242 }, 2017, {
      at: 'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 B05 B06 B07 B08 B09, 2017',
    }),
    listIlostatStatusKindStatusByRest.of(
      row(columns76)([0.195, 0.05733, 0.04859, 0.2728, 0.09808, 0.2585]),
      2025,
      {
        at: words(
          'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 ',
          {
            mfg_food: 'C10 C11 C12,',
            mfg_process: 'C19 C20 C21 C22 C23,',
            utilities: 'D35 E36 E37 E38 E39,',
            transport: 'H49 H50 H51,',
            info_comms: 'J58 J59 J60 J61 J62 J63,',
            arts_sport: 'R90 R91 R92 R93,',
          },
          ' 2025',
        ),
      },
    ),
    listEurostatNamaEmp.of({ public_admin: 0 }, 2025, {
      note: 'Employment and pay both cover public administration and international bodies. The domestic accounts count 402,600 people at work and 402,600 employees in 2025. They report 0 people working for themselves. These figures are provisional. The labour survey gives 0.41% for O84 + U99 in 2025. It uses a different way of counting workers.',
    }),
  ),
  GTM: joined(
    listIlostatStatusKind.of(
      row(columns77)([
        0.4282, 0.1256, 0.3624, 0.2974, 0.1884, 0.1702, 0.5655, 0.2671, 0.0463, 0.5908, 0.02831,
        0.06522, 0.1054, 0.4359, 0.003355, 0.03728, 0.1854,
      ]),
      2025,
      {
        at: {
          agri: 'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 A01 A02 A03, 2025',
          mining:
            'EMP_TEMP_SEX_STE_ECO_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 B, 2025',
          mfg_metal:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 C24 C25 C28 C33, 2025',
          utilities:
            'EMP_TEMP_SEX_STE_ECO_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 D E, 2025',
          construction:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 F41 F42 F43, 2025',
          wholesale:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 G46, 2025',
          retail:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 G45 G47, 2025',
          logistics:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 H52 H53, 2025',
          hotels:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 I55, 2025',
          food_service:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 I56, 2025',
          banking:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 K64 K66, 2025',
          insurance:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 K65, 2025',
          real_estate:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 L68, 2025',
          legal_account:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 M69, 2025',
          public_admin:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 O84, 2025',
          education:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 P85, 2025',
          health:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 Q86, 2025',
        },
      },
    ),
    listIlostatStatusKindStatusByRest.of({ mfg_food: 0.4959, mfg_light: 0.4539 }, 2023, {
      at: words(
        'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 ',
        { mfg_food: 'C10 C11 C12,', mfg_light: 'C13 C14 C15 C16 C17 C18 C31 C32,' },
        ' 2023',
      ),
    }),
    listIlostatStatusKindStatusByRest.of({ mfg_process: 0.1188 }, 2019, {
      at: 'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 C19 C20 C21 C22 C23, 2019',
    }),
    listIlostatStatusKindStatusByRest.of(
      row(columns78)([0.4489, 0.1969, 0.3834, 0.1573, 0.284, 0.2764, 0.4984]),
      2025,
      {
        at: words(
          'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 ',
          {
            transport: 'H49 H50 H51,',
            info_comms: 'J58 J59 J60 J61 J62 J63,',
            prof_other: 'M70 M71 M72 M73 M74 M75,',
            admin_support: 'N77 N78 N79 N80 N81 N82,',
            social_care: 'Q87 Q88,',
            arts_sport: 'R90 R91 R92 R93,',
            personal_household: 'S94 S95 S96 T97 T98,',
          },
          ' 2025',
        ),
      },
    ),
  ),
  GUY: joined(
    listIlostatStatusKind.of(
      row(columns79)([
        0.6288, 0.1226, 0.2682, 0.1931, 0.5589, 0.1442, 0.5847, 0.1037, 0.0944, 0.0064, 0.01832,
        0.02661,
      ]),
      2024,
      {
        at: {
          agri: 'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 A01 A02 A03, 2024',
          mining:
            'EMP_TEMP_SEX_STE_ECO_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 B, 2024',
          construction:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 F41 F42 F43, 2024',
          wholesale:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 G46, 2024',
          retail:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 G45 G47, 2024',
          hotels:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 I55, 2024',
          food_service:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 I56, 2024',
          legal_account:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 M69, 2024',
          admin_support:
            'EMP_TEMP_SEX_STE_ECO_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 N, 2024',
          public_admin:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 O84, 2024',
          education:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 P85, 2024',
          health:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 Q86, 2024',
        },
      },
    ),
    listIlostatStatusKindStatusByRest.of(
      { mfg_metal: 0.4139, info_comms: 0.07819, arts_sport: 0.2436 },
      2019,
      {
        at: words(
          'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 ',
          {
            mfg_metal: 'C24 C25 C28 C33,',
            info_comms: 'J58 J59 J60 J61 J62 J63,',
            arts_sport: 'R90 R91 R92 R93,',
          },
          ' 2019',
        ),
      },
    ),
    listIlostatStatusKindStatusByRest.of({ utilities: 0.06078 }, 2018, {
      at: 'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 D35 E36 E37 E38 E39, 2018',
    }),
    listIlostatStatusKindStatusByRest.of(
      row(columns80)([0.5797, 0.1712, 0.02957, 0, 0.1498, 0.4159]),
      2024,
      {
        at: words(
          'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 ',
          {
            transport: 'H49 H50 H51,',
            logistics: 'H52 H53,',
            banking: 'K64 K66,',
            insurance: 'K65,',
            social_care: 'Q87 Q88,',
            personal_household: 'S94 S95 S96 T97,',
          },
          ' 2024',
        ),
      },
    ),
    listIlostatStatusKindStatusByRest.of({ real_estate: 0.456 }, 2021, {
      at: 'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 L68, 2021',
    }),
  ),
  HND: joined(
    listIlostatStatusKind.of(
      row(columns81)([
        0.3867, 0.4267, 0.1252, 0.6171, 0.4208, 0.4553, 0.101, 0.01739, 0.161, 0.3594,
      ]),
      2025,
      {
        at: {
          agri: 'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 A01 A02 A03, 2025',
          mining:
            'EMP_TEMP_SEX_STE_ECO_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 B, 2025',
          wholesale:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 G46, 2025',
          retail:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 G45 G47, 2025',
          food_service:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 I56, 2025',
          legal_account:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 M69, 2025',
          admin_support:
            'EMP_TEMP_SEX_STE_ECO_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 N, 2025',
          education:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 P85, 2025',
          health:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 Q86, 2025',
          arts_sport:
            'EMP_TEMP_SEX_STE_ECO_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 R, 2025',
        },
      },
    ),
    listIlostatStatusKindStatusByRest.of(
      row(columns82)([
        0.5771, 0.2624, 0.2405, 0.1462, 0.1328, 0.008291, 0.03765, 0, 0.04823, 0.04648, 0.3324,
      ]),
      2025,
      {
        at: {
          mfg_food:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 C10 C11 C12, 2025',
          mfg_light:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 C13 C14 C15 C16 C17 C18 C31 C32, 2025',
          utilities:
            'EMP_TEMP_SEX_STE_ECO_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 D E, 2025',
          construction:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 F41 F42 F43, 2025',
          logistics:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 H52 H53, 2025',
          hotels:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 I55, 2025',
          info_comms:
            'EMP_TEMP_SEX_STE_ECO_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 J, 2025',
          insurance:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 K65, 2025',
          real_estate:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 L68, 2025',
          public_admin:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 O84 U99, 2025',
          personal_household:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 S94 S95 S96 T97, 2025',
        },
      },
    ),
    listIlostatStatusKindStatusByRest.of({ social_care: 0.02549 }, 2024, {
      at: 'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 Q87 Q88, 2024',
    }),
  ),
  IDN: joined(
    listIlostatStatusKind.of(
      row(columns83)([
        0.779, 0.3131, 0.5522, 0.3605, 0.2102, 0.3039, 0.04817, 0.3641, 0.1166, 0.3275, 0.7274,
        0.6543, 0.1521, 0.2932, 0.7646, 0.343, 0.05391, 0.02269, 0.4686, 0.3122, 0.3702, 0.2366,
        0.05505, 0.114, 0.3833, 0.4107,
      ]),
      2024,
      {
        at: words(
          'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 ',
          {
            agri: 'A01 A02 A03,',
            mining: 'B05 B06 B07 B08 B09,',
            mfg_food: 'C10 C11 C12,',
            mfg_light: 'C13 C14 C15 C16 C17 C18 C31 C32,',
            mfg_process: 'C19 C20 C21 C22 C23,',
            mfg_metal: 'C24 C25 C28 C33,',
            mfg_elec_veh: 'C26 C27 C29 C30,',
            utilities: 'D35 E36 E37 E38 E39,',
            construction: 'F41 F42 F43,',
            wholesale: 'G46,',
            retail: 'G45 G47,',
            transport: 'H49 H50 H51,',
            logistics: 'H52 H53,',
            hotels: 'I55,',
            food_service: 'I56,',
            info_comms: 'J58 J59 J60 J61 J62 J63,',
            banking: 'K64 K66,',
            insurance: 'K65,',
            real_estate: 'L68,',
            legal_account: 'M69,',
            prof_other: 'M70 M71 M72 M73 M74 M75,',
            admin_support: 'N77 N78 N79 N80 N81 N82,',
            education: 'P85,',
            health: 'Q86,',
            arts_sport: 'R90 R91 R92 R93,',
            personal_household: 'S94 S95 S96 T97 T98,',
          },
          ' 2024',
        ),
      },
    ),
    listIlostatStatusKindStatusByRest.of({ public_admin: 0.00001476, social_care: 0.04194 }, 2024, {
      at: words(
        'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 ',
        { public_admin: 'O84 U99,', social_care: 'Q87 Q88,' },
        ' 2024',
      ),
    }),
  ),
  IND: joined(
    listIlostatStatusKind.of(
      row(columns84)([
        0.9851, 0.399, 0.6593, 0.6488, 0.4299, 0.3797, 0.07617, 0.2774, 0.6101, 0.7235, 0.6659,
        0.2822, 0.1768, 0.6836, 0.1201, 0.1211, 0.326, 0.7547, 0.48, 0.2847, 0.007683, 0.1254,
        0.1479, 0.02933, 0.688, 0.4191,
      ]),
      2025,
      {
        at: words(
          'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 ',
          {
            agri: 'A01 A02 A03,',
            mining: 'B05 B06 B07 B08 B09,',
            mfg_food: 'C10 C11 C12,',
            mfg_light: 'C13 C14 C15 C16 C17 C18 C31 C32,',
            mfg_process: 'C19 C20 C21 C22 C23,',
            mfg_metal: 'C24 C25 C28 C33,',
            mfg_elec_veh: 'C26 C27 C29 C30,',
            utilities: 'D35 E36 E37 E38 E39,',
            wholesale: 'G46,',
            retail: 'G45 G47,',
            transport: 'H49 H50 H51,',
            logistics: 'H52 H53,',
            hotels: 'I55,',
            food_service: 'I56,',
            info_comms: 'J58 J59 J60 J61 J62 J63,',
            banking: 'K64 K66,',
            insurance: 'K65,',
            real_estate: 'L68,',
            legal_account: 'M69,',
            admin_support: 'N77 N78 N79 N80 N81 N82,',
            public_admin: 'O84,',
            education: 'P85,',
            health: 'Q86,',
            social_care: 'Q87 Q88,',
            arts_sport: 'R90 R91 R92 R93,',
            personal_household: 'S94 S95 S96 T97,',
          },
          ' 2025',
        ),
      },
    ),
    measured(
      share({ construction: 0.141 }),
      from.mospiPlfs2025.at(
        'PLFS 2025, table 20, all India, rural and urban persons, usual status (ps+ss), NIC 41–43, all self-employed',
        2025,
        'India’s labour survey counts casual workers paid by someone else as hired. That leaves 14.1% working for themselves. The ILO status extract gives 89.37% after excluding workers whose status is unknown. The tables cannot tell us how individuals were classified. The OECD pay ratio for 2021 measures a share of value added, in money.',
      ),
    ),
    listIlostatStatusKindStatusByRest.of({ prof_other: 0.4296 }, 2025, {
      at: 'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 M70 M71 M72 M73 M74 M75, 2025',
    }),
  ),
  IRN: joined(
    listIlostatStatusKind.of(
      row(columns85)([
        0.7768, 0.4928, 0.3249, 0.05312, 0.3278, 0.2914, 0.6806, 0.08756, 0.1058, 0.4051, 0.09877,
        0.3239, 0.7218, 0.4045, 0.3984, 0.1308, 0.006578, 0.03985, 0.09364, 0.04909, 0.3476, 0.5367,
      ]),
      2024,
      {
        at: {
          agri: 'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 A01 A02 A03, 2024',
          mfg_light:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 C13 C14 C15 C16 C17 C18 C31 C32, 2024',
          mfg_metal:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 C24 C25 C28 C33, 2024',
          mfg_elec_veh:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 C26 C27 C29 C30, 2024',
          construction:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 F41 F42 F43, 2024',
          wholesale:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 G46, 2024',
          retail:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 G45 G47, 2024',
          logistics:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 H52 H53, 2024',
          hotels:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 I55, 2024',
          food_service:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 I56, 2024',
          banking:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 K64 K66, 2024',
          insurance:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 K65, 2024',
          real_estate:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 L68, 2024',
          legal_account:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 M69, 2024',
          prof_other:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 M70 M71 M72 M73 M74 M75, 2024',
          admin_support:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 N77 N78 N79 N80 N81 N82, 2024',
          public_admin:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 O84, 2024',
          education:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 P85, 2024',
          health:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 Q86, 2024',
          social_care:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 Q87 Q88, 2024',
          arts_sport:
            'EMP_TEMP_SEX_STE_ECO_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 R, 2024',
          personal_household:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 S94 S95 S96 T97, 2024',
        },
      },
    ),
    listIlostatStatusKindStatusByRest.of(
      row(columns86)([0.02751, 0.213, 0.0901, 0.1639, 0.7487, 0.1788]),
      2024,
      {
        at: words(
          'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 ',
          {
            mining: 'B05 B06 B07 B08 B09,',
            mfg_food: 'C10 C11 C12,',
            mfg_process: 'C19 C20 C21 C22 C23,',
            utilities: 'D35 E36 E37 E38 E39,',
            transport: 'H49 H50 H51,',
            info_comms: 'J58 J59 J60 J61 J62 J63,',
          },
          ' 2024',
        ),
      },
    ),
  ),
  IRQ: joined(
    listIlostatStatusKindStatusByRest.of(
      row(columns87)([
        0.8368, 0.4011, 0.3426, 0.1387, 0.01783, 0.1398, 0.2822, 0.1496, 0.01294, 0.4539,
      ]),
      2021,
      {
        at: words(
          'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 ',
          {
            agri: 'A01 A02 A03,',
            mfg_process: 'C19 C20 C21 C22 C23,',
            mfg_metal: 'C24 C25 C28 C33,',
            construction: 'F41 F42 F43,',
            logistics: 'H52 H53,',
            hotels: 'I55,',
            banking: 'K64 K66,',
            insurance: 'K65,',
            social_care: 'Q87 Q88,',
            personal_household: 'S94 S95 S96 T97,',
          },
          ' 2021',
        ),
      },
    ),
    listIlostatStatusKind.of(
      row(columns88)([
        0.03255, 0.06487, 0.4701, 0.6253, 0.3537, 0.2009, 0.7881, 0.4701, 0.05188, 0.01014, 0.01452,
        0.01292, 0.5512,
      ]),
      2021,
      {
        at: {
          mining:
            'EMP_TEMP_SEX_STE_ECO_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 B, 2021',
          utilities:
            'EMP_TEMP_SEX_STE_ECO_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 D E, 2021',
          wholesale:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 G46, 2021',
          retail:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 G45 G47, 2021',
          food_service:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 I56, 2021',
          info_comms:
            'EMP_TEMP_SEX_STE_ECO_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 J, 2021',
          real_estate:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 L68, 2021',
          legal_account:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 M69, 2021',
          admin_support:
            'EMP_TEMP_SEX_STE_ECO_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 N, 2021',
          public_admin:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 O84, 2021',
          education:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 P85, 2021',
          health:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 Q86, 2021',
          arts_sport:
            'EMP_TEMP_SEX_STE_ECO_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 R, 2021',
        },
      },
    ),
  ),
  ISR: joined(
    listIlostatStatusKindStatusByRest.of(
      row(columns89)([
        0.3391, 0, 0.1859, 0.01465, 0.06421, 0.004735, 0.1989, 0.06839, 0.1044, 0.0007809, 0.002865,
        0.425,
      ]),
      2025,
      {
        at: {
          agri: 'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 A01 A02 A03, 2025',
          mining:
            'EMP_TEMP_SEX_STE_ECO_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 B, 2025',
          mfg_light:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 C13 C14 C15 C16 C17 C18 C31 C32, 2025',
          mfg_process:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 C19 C20 C21 C22 C23, 2025',
          mfg_metal:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 C24 C25 C28 C33, 2025',
          mfg_elec_veh:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 C26 C27 C29 C30, 2025',
          transport:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 H49 H50 H51, 2025',
          info_comms:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 J58 J59 J60 J61 J62 J63, 2025',
          banking:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 K64 K66, 2025',
          insurance:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 K65, 2025',
          public_admin:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 O84 U99, 2025',
          arts_sport:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 R90 R91 R92 R93, 2025',
        },
      },
    ),
    listIlostatStatusKindStatusByRest.of({ mfg_food: 0.08202 }, 2023),
    listIlostatStatusKindStatusByRest.of({ utilities: 0.01738 }, 2019, {
      at: 'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 D35 E36 E37 E38 E39, 2019',
    }),
    listIlostatStatusKind.of(
      row(columns90)([
        0.2231, 0.118, 0.1295, 0.1917, 0.09302, 0.1094, 0.4327, 0.326, 0.3017, 0.1146, 0.06771,
        0.1544, 0.08838, 0.3164,
      ]),
      2025,
      {
        at: words(
          'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 ',
          {
            construction: 'F41 F42 F43,',
            wholesale: 'G46,',
            retail: 'G45 G47,',
            logistics: 'H52 H53,',
            hotels: 'I55,',
            food_service: 'I56,',
            real_estate: 'L68,',
            legal_account: 'M69,',
            prof_other: 'M70 M71 M72 M73 M74 M75,',
            admin_support: 'N77 N78 N79 N80 N81 N82,',
            education: 'P85,',
            health: 'Q86,',
            social_care: 'Q87 Q88,',
            personal_household: 'S94 S95 S96 T97,',
          },
          ' 2025',
        ),
      },
    ),
  ),
  ITA: joined(
    listIlostatStatusKind.of(
      row(columns91)([
        0.4609, 0.1566, 0.06929, 0.1051, 0.03702, 0.3775, 0.3491, 0.3427, 0.06513, 0.2743, 0.3133,
        0.1917, 0.164, 0.1399, 0.5036, 0.5901, 0.5622, 0.127, 0.03823, 0.204, 0.07971, 0.3551,
      ]),
      2020,
      {
        at: words(
          'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 ',
          {
            agri: 'A01 A02 A03,',
            mfg_light: 'C13 C14 C15 C16 C17 C18 C31 C32,',
            mfg_process: 'C19 C20 C21 C22 C23,',
            mfg_metal: 'C24 C25 C28 C33,',
            mfg_elec_veh: 'C26 C27 C29 C30,',
            construction: 'F41 F42 F43,',
            wholesale: 'G46,',
            retail: 'G45 G47,',
            logistics: 'H52 H53,',
            hotels: 'I55,',
            food_service: 'I56,',
            info_comms: 'J58 J59 J60 J61 J62 J63,',
            banking: 'K64 K66,',
            insurance: 'K65,',
            real_estate: 'L68,',
            legal_account: 'M69,',
            prof_other: 'M70 M71 M72 M73 M74 M75,',
            admin_support: 'N77 N78 N79 N80 N81 N82,',
            education: 'P85,',
            health: 'Q86,',
            social_care: 'Q87 Q88,',
            arts_sport: 'R90 R91 R92 R93,',
          },
          ' 2020',
        ),
      },
    ),
    listIlostatStatusKindStatusByRest.of({ mining: 0.03633 }, 2025, {
      at: 'EMP_TEMP_SEX_STE_ECO_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 B, 2025',
    }),
    listIlostatStatusKindStatusByRest.of(
      { mfg_food: 0.1506, utilities: 0.0365, transport: 0.1831, personal_household: 0.1927 },
      2020,
      {
        at: words(
          'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 ',
          {
            mfg_food: 'C10 C11 C12,',
            utilities: 'D35 E36 E37 E38 E39,',
            transport: 'H49 H50 H51,',
            personal_household: 'S94 S95 S96 T97 T98,',
          },
          ' 2020',
        ),
      },
    ),
    listEurostatNamaEmp.of({ public_admin: 0 }, 2025, {
      note: 'Employment and pay both cover public administration and international bodies. The domestic accounts count 1,220,700 people at work and 1,220,700 employees in 2025. They report 0 people working for themselves. The labour survey gives 0.00% for O84 + U99 in 2020. It uses a different way of counting workers.',
    }),
  ),
  JAM: joined(
    listIlostatStatusKind.of(
      row(columns92)([
        0.9157, 0.08778, 0.08639, 0.05336, 0.5966, 0.02632, 0.01119, 0.4112, 0.1546, 0.0317, 0.5832,
        0.2421, 0.01812, 0.03897,
      ]),
      2024,
      {
        at: {
          agri: 'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 A01 A02 A03, 2024',
          mining:
            'EMP_TEMP_SEX_STE_ECO_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 B, 2024',
          utilities:
            'EMP_TEMP_SEX_STE_ECO_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 D E, 2024',
          wholesale:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 G46, 2024',
          retail:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 G45 G47, 2024',
          logistics:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 H52 H53, 2024',
          hotels:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 I55, 2024',
          food_service:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 I56, 2024',
          info_comms:
            'EMP_TEMP_SEX_STE_ECO_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 J, 2024',
          banking:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 K64 K66, 2024',
          real_estate:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 L68, 2024',
          legal_account:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 M69, 2024',
          education:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 P85, 2024',
          health:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 Q86, 2024',
        },
      },
    ),
    listIlostatStatusKindStatusByRest.of(
      row(columns93)([
        0.6695, 0.1052, 0.4708, 0.244, 0.5887, 0, 0.06576, 0.004045, 0.08849, 0.3378, 0.4598,
      ]),
      2024,
      {
        at: words(
          'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 ',
          {
            mfg_light: 'C13 C14 C15 C16 C17 C18 C31 C32,',
            mfg_process: 'C19 C20 C21 C22 C23,',
            mfg_metal: 'C24 C25 C28 C33,',
            construction: 'F41 F42 F43,',
            transport: 'H49 H50 H51,',
            insurance: 'K65,',
            admin_support: 'N77 N78 N79 N80 N81 N82,',
            public_admin: 'O84 U99,',
            social_care: 'Q87 Q88,',
            arts_sport: 'R90 R91 R92 R93,',
            personal_household: 'S94 S95 S96 T97 T98,',
          },
          ' 2024',
        ),
      },
    ),
  ),
  JOR: joined(
    listIlostatStatusKind.of(
      row(columns94)([
        0.1294, 0.07839, 0.1201, 0.3065, 0.215, 0.3032, 0.01729, 0.08287, 0.0286, 0.4625, 0.242,
        0.01188, 0.06357, 0.1507,
      ]),
      2025,
      {
        at: {
          agri: 'EMP_TEMP_SEX_STE_ECO_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 A, 2025',
          mining:
            'EMP_TEMP_SEX_STE_ECO_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 B, 2025',
          utilities:
            'EMP_TEMP_SEX_STE_ECO_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 D E, 2025',
          construction:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 F41 F42 F43, 2025',
          wholesale:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 G46, 2025',
          retail:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 G45 G47, 2025',
          hotels:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 I55, 2025',
          food_service:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 I56, 2025',
          info_comms:
            'EMP_TEMP_SEX_STE_ECO_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 J, 2025',
          real_estate:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 L68, 2025',
          legal_account:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 M69, 2025',
          education:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 P85, 2025',
          health:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 Q86, 2025',
          arts_sport:
            'EMP_TEMP_SEX_STE_ECO_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 R, 2025',
        },
      },
    ),
    listIlostatStatusKindStatusByRest.of(
      row(columns95)([0.07883, 0.1759, 0.4707, 0.141, 0.0005302, 0.009317, 0.03877, 0, 0.03151]),
      2025,
      {
        at: words(
          'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 ',
          {
            mfg_food: 'C10 C11 C12,',
            mfg_light: 'C13 C14 C15 C16 C17 C18 C31 C32,',
            transport: 'H49 H50 H51,',
            logistics: 'H52 H53,',
            banking: 'K64 K66,',
            insurance: 'K65,',
            admin_support: 'N77 N78 N79 N80 N81 N82,',
            public_admin: 'O84 U99,',
            personal_household: 'S94 S95 S96 T97,',
          },
          ' 2025',
        ),
      },
    ),
    listIlostatStatusKindStatusByRest.of({ mfg_metal: 0.2319 }, 2019, {
      at: 'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 C24 C25 C28 C33, 2019',
    }),
    listIlostatStatusKindStatusByRest.of({ mfg_elec_veh: 0.06522, social_care: 0.2213 }, 2023, {
      at: words(
        'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 ',
        { mfg_elec_veh: 'C26 C27 C29 C30,', social_care: 'Q87 Q88,' },
        ' 2023',
      ),
    }),
  ),
  JPN: joined(
    listIlostatStatusKind.of(
      row(columns96)([
        0.6709, 0.03371, 0.007709, 0.173, 0.07126, 0.006224, 0.03445, 0.1376, 0.07436, 0.1237,
        0.09113, 0.07418, 0.06448, 0.0493, 0.3345,
      ]),
      2023,
      {
        at: {
          agri: 'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 A01 A02 A03, 2023',
          mfg_metal:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 C24 C25 C28 C33, 2023',
          utilities:
            'EMP_TEMP_SEX_STE_ECO_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 D E, 2023',
          construction:
            'EMP_TEMP_SEX_STE_ECO_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 F, 2023',
          retail:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 G45 G47, 2023',
          logistics:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 H52 H53, 2023',
          hotels:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 I55, 2023',
          food_service:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 I56, 2023',
          info_comms:
            'EMP_TEMP_SEX_STE_ECO_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 J, 2023',
          real_estate:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 L68, 2023',
          admin_support:
            'EMP_TEMP_SEX_STE_ECO_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 N, 2023',
          education:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 P85, 2023',
          health:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 Q86, 2023',
          arts_sport:
            'EMP_TEMP_SEX_STE_ECO_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 R, 2023',
          personal_household:
            'EMP_TEMP_SEX_STE_ECO_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 S, 2023',
        },
      },
    ),
    listIlostatStatusKindStatusByRest.of(
      { mining: 0.01965, transport: 0.05243, public_admin: 0.02069 },
      2023,
      {
        at: {
          mining:
            'EMP_TEMP_SEX_STE_ECO_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 B, 2023',
          transport:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 H49 H50 H51, 2023',
          public_admin:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 O84 U99, 2023',
        },
      },
    ),
    listIlostatStatusKind.of({ wholesale: 0.1753 }, 2017, {
      at: 'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 G46, 2017',
    }),
  ),
  KEN: joined(
    listIlostatStatusKind.of(
      row(columns97)([
        0.8366, 0.4484, 0.4346, 0.3707, 0.2364, 0.6208, 0.8278, 0.3283, 0.5053, 0.3319, 0.3851,
        0.659, 0.1611, 0.1086, 0.08408, 0.4085, 0.3575,
      ]),
      2021,
      {
        at: {
          agri: 'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 A01 A02 A03, 2021',
          mining:
            'EMP_TEMP_SEX_STE_ECO_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 B, 2021',
          mfg_metal:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 C24 C25 C28 C33, 2021',
          utilities:
            'EMP_TEMP_SEX_STE_ECO_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 D E, 2021',
          construction:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 F41 F42 F43, 2021',
          wholesale:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 G46, 2021',
          retail:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 G45 G47, 2021',
          hotels:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 I55, 2021',
          food_service:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 I56, 2021',
          info_comms:
            'EMP_TEMP_SEX_STE_ECO_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 J, 2021',
          banking:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 K64 K66, 2021',
          real_estate:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 L68, 2021',
          legal_account:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 M69, 2021',
          education:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 P85, 2021',
          health:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 Q86, 2021',
          arts_sport:
            'EMP_TEMP_SEX_STE_ECO_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 R, 2021',
          personal_household:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 S94 S95 S96 T97 T98, 2021',
        },
      },
    ),
    listIlostatStatusKindStatusByRest.of({ mfg_food: 0.5714, transport: 0.5406 }, 2019, {
      at: words(
        'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 ',
        { mfg_food: 'C10 C11 C12,', transport: 'H49 H50 H51,' },
        ' 2019',
      ),
    }),
    listIlostatStatusKindStatusByRest.of(
      row(columns98)([0.4792, 0.07359, 0.4286, 0.2347, 0.02792, 0.26]),
      2021,
      {
        at: words(
          'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 ',
          {
            logistics: 'H52 H53,',
            insurance: 'K65,',
            prof_other: 'M70 M71 M72 M73 M74 M75,',
            admin_support: 'N77 N78 N79 N80 N81 N82,',
            public_admin: 'O84,',
            social_care: 'Q87 Q88,',
          },
          ' 2021',
        ),
      },
    ),
  ),
  KGZ: joined(
    listIlostatStatusKindStatusByRest.of(
      { agri: 0.8014, mining: 0.09388, mfg_elec_veh: 0.05189, insurance: 0 },
      2022,
      {
        at: words(
          'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 ',
          {
            agri: 'A01 A02 A03,',
            mining: 'B05 B06 B07 B08 B09,',
            mfg_elec_veh: 'C26 C27 C29 C30,',
            insurance: 'K65,',
          },
          ' 2022',
        ),
      },
    ),
    listIlostatStatusKindStatusByRest.of({ mfg_food: 0.1247 }, 2015),
    listIlostatStatusKindStatusByRest.of({ mfg_light: 0.1502, utilities: 0.01961 }, 2016, {
      at: words(
        'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 ',
        { mfg_light: 'C13 C14 C15 C16 C17 C18 C31 C32,', utilities: 'D35 E36 E37 E38 E39,' },
        ' 2016',
      ),
    }),
    listIlostatStatusKindStatusByRest.of({ mfg_process: 0.05325 }, 2021, {
      at: 'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 C19 C20 C21 C22 C23, 2021',
    }),
    listIlostatStatusKindStatusByRest.of(
      row(columns99)([0.1203, 0.1181, 0.05796, 0.09971, 0.1636, 0.1474, 0.004522, 0.1888, 0.3531]),
      2023,
      {
        at: words(
          'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 ',
          {
            mfg_metal: 'C24 C25 C28 C33,',
            construction: 'F41 F42 F43,',
            logistics: 'H52 H53,',
            info_comms: 'J58 J59 J60 J61 J62 J63,',
            prof_other: 'M70 M71 M72 M73 M74 M75,',
            admin_support: 'N77 N78 N79 N80 N81 N82,',
            public_admin: 'O84 U99,',
            social_care: 'Q87 Q88,',
            personal_household: 'S94 S95 S96 T97 T98,',
          },
          ' 2023',
        ),
      },
    ),
    listIlostatStatusKind.of(
      row(columns100)([0.3107, 0.445, 0.04458, 0.05902, 0.03094, 0.1131, 0.133, 0.09435, 0.01997]),
      2023,
      {
        at: words(
          'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 ',
          {
            wholesale: 'G46,',
            retail: 'G45 G47,',
            hotels: 'I55,',
            food_service: 'I56,',
            banking: 'K64 K66,',
            real_estate: 'L68,',
            legal_account: 'M69,',
            education: 'P85,',
            health: 'Q86,',
          },
          ' 2023',
        ),
      },
    ),
    listIlostatStatusKindStatusByRest.of({ arts_sport: 0.106 }, 2018, {
      at: 'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 R90 R91 R92 R93, 2018',
    }),
  ),
  KHM: joined(
    listIlostatStatusKind.of(
      row(columns101)([
        0.8247, 0.1535, 0.714, 0.8417, 0.3708, 0.6092, 0.1058, 0.01645, 0.1335, 0.0585,
      ]),
      2023,
      {
        at: {
          agri: 'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 A01 A02 A03, 2023',
          mining:
            'EMP_TEMP_SEX_STE_ECO_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 B, 2023',
          wholesale:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 G46, 2023',
          retail:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 G45 G47, 2023',
          hotels:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 I55, 2023',
          food_service:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 I56, 2023',
          info_comms:
            'EMP_TEMP_SEX_STE_ECO_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 J, 2023',
          education:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 P85, 2023',
          health:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 Q86, 2023',
          arts_sport:
            'EMP_TEMP_SEX_STE_ECO_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 R, 2023',
        },
      },
    ),
    listIlostatStatusKindStatusByRest.of(
      row(columns102)([
        0.7089, 0.01168, 0.3124, 0.01648, 0.432, 0.01968, 0.09272, 0.01191, 0.02329, 0.005039, 0.57,
      ]),
      2023,
      {
        at: {
          mfg_food:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 C10 C11 C12, 2023',
          mfg_elec_veh:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 C26 C27 C29 C30, 2023',
          utilities:
            'EMP_TEMP_SEX_STE_ECO_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 D E, 2023',
          construction:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 F41 F42 F43, 2023',
          transport:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 H49 H50 H51, 2023',
          logistics:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 H52 H53, 2023',
          real_estate:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 L68, 2023',
          legal_account:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 M69, 2023',
          admin_support:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 N77 N78 N79 N80 N81 N82, 2023',
          public_admin:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 O84 U99, 2023',
          personal_household:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 S94 S95 S96 T97, 2023',
        },
      },
    ),
    listIlostatStatusKindStatusByRest.of({ mfg_light: 0.1078 }, 2020, {
      at: 'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 C13 C14 C15 C16 C17 C18 C31 C32, 2020',
    }),
    listIlostatStatusKind.of({ banking: 0.09511 }, 2021, {
      at: 'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 K64 K66, 2021',
    }),
    listIlostatStatusKindStatusByRest.of({ insurance: 0 }, 2021, {
      at: 'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 K65, 2021',
    }),
  ),
  KOR: joined(
    listIlostatStatusKind.of({ agri: 0.9279, utilities: 0.08042, arts_sport: 0.3277 }, 2025, {
      at: words(
        'EMP_TEMP_SEX_STE_ECO_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 ',
        { agri: 'A,', utilities: 'D E,', arts_sport: 'R,' },
        ' 2025',
      ),
    }),
    listIlostatStatusKindStatusByRest.of({ mining: 0.005314 }, 2025, {
      at: 'EMP_TEMP_SEX_STE_ECO_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 B, 2025',
    }),
    listIlostatStatusKindStatusByRest.of(
      row(columns103)([
        0.252, 0.0744, 0.1472, 0.04626, 0.5068, 0.1212, 0.1503, 0.148, 0.2021, 0.001065, 0.04157,
        0.4292,
      ]),
      2019,
      {
        at: words(
          'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 ',
          {
            mfg_light: 'C13 C14 C15 C16 C17 C18 C31 C32,',
            mfg_process: 'C19 C20 C21 C22 C23,',
            mfg_metal: 'C24 C25 C28 C33,',
            mfg_elec_veh: 'C26 C27 C29 C30,',
            transport: 'H49 H50 H51,',
            info_comms: 'J58 J59 J60 J61 J62 J63,',
            banking: 'K64 K66,',
            prof_other: 'M70 M71 M72 M73 M74 M75,',
            admin_support: 'N77 N78 N79 N80 N81 N82,',
            public_admin: 'O84,',
            social_care: 'Q87 Q88,',
            personal_household: 'S94 S95 S96 T97,',
          },
          ' 2019',
        ),
      },
    ),
    listIlostatStatusKind.of(
      row(columns104)([
        0.1368, 0.3222, 0.391, 0.1168, 0.2931, 0.3865, 0.2225, 0.2368, 0.2222, 0.1732, 0.06465,
      ]),
      2019,
      {
        at: words(
          'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 ',
          {
            construction: 'F41 F42 F43,',
            wholesale: 'G46,',
            retail: 'G45 G47,',
            logistics: 'H52 H53,',
            hotels: 'I55,',
            food_service: 'I56,',
            insurance: 'K65,',
            real_estate: 'L68,',
            legal_account: 'M69,',
            education: 'P85,',
            health: 'Q86,',
          },
          ' 2019',
        ),
      },
    ),
  ),
  LAO: joined(
    listIlostatStatusKindStatusByRest.of(
      { agri: 0.9758, transport: 0.5812, banking: 0.07897, legal_account: 0 },
      2017,
      {
        at: words(
          'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 ',
          {
            agri: 'A01 A02 A03,',
            transport: 'H49 H50 H51,',
            banking: 'K64 K66,',
            legal_account: 'M69,',
          },
          ' 2017',
        ),
      },
    ),
    listIlostatStatusKind.of(
      row(columns105)([0.5732, 0.5101, 0.4911, 0.1148, 0.2143, 0.1562, 0.3532]),
      2015,
      {
        at: words(
          'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 ',
          {
            mining: 'B05 B06 B07 B08 B09,',
            mfg_food: 'C10 C11 C12,',
            mfg_light: 'C13 C14 C15 C16 C17 C18 C31 C32,',
            mfg_elec_veh: 'C26 C27 C29 C30,',
            real_estate: 'L68,',
            admin_support: 'N77 N78 N79 N80 N81 N82,',
            arts_sport: 'R90 R91 R92 R93,',
          },
          ' 2015',
        ),
      },
    ),
    listIlostatStatusKind.of(
      row(columns106)([
        0.1605, 0.753, 0.7785, 0.8478, 0.4081, 0.6572, 0.2223, 0.01614, 0.02084, 0.08047,
      ]),
      2017,
      {
        at: {
          utilities:
            'EMP_TEMP_SEX_STE_ECO_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 D E, 2017',
          construction:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 F41 F42 F43, 2017',
          wholesale:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 G46, 2017',
          retail:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 G45 G47, 2017',
          hotels:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 I55, 2017',
          food_service:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 I56, 2017',
          info_comms:
            'EMP_TEMP_SEX_STE_ECO_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 J, 2017',
          public_admin:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 O84, 2017',
          education:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 P85, 2017',
          health:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 Q86, 2017',
        },
      },
    ),
    listIlostatStatusKindStatusByRest.of(
      { logistics: 0.2258, insurance: 0.02, prof_other: 0.4397, personal_household: 0.4693 },
      2015,
      {
        at: words(
          'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 ',
          {
            logistics: 'H52 H53,',
            insurance: 'K65,',
            prof_other: 'M70 M71 M72 M73 M74 M75,',
            personal_household: 'S94 S95 S96 T97 T98,',
          },
          ' 2015',
        ),
      },
    ),
  ),
  LBN: joined(
    listIlostatStatusKind.of(
      row(columns107)([
        0.7084, 0.4019, 0.4345, 0.232, 0.4807, 0.04512, 0.2156, 0.1129, 0.6499, 0.5106, 0.04182,
        0.1682, 0.319, 0.1651,
      ]),
      2019,
      {
        at: words(
          'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 ',
          {
            agri: 'A01 A02 A03,',
            mfg_light: 'C13 C14 C15 C16 C17 C18 C31 C32,',
            construction: 'F41 F42 F43,',
            wholesale: 'G46,',
            retail: 'G45 G47,',
            hotels: 'I55,',
            food_service: 'I56,',
            insurance: 'K65,',
            real_estate: 'L68,',
            legal_account: 'M69,',
            education: 'P85,',
            health: 'Q86,',
            arts_sport: 'R90 R91 R92 R93,',
            personal_household: 'S94 S95 S96 T97,',
          },
          ' 2019',
        ),
      },
    ),
    listIlostatStatusKindStatusByRest.of(
      row(columns108)([
        0.1069, 0.1917, 0.404, 0.2461, 0.7681, 0.1032, 0.1516, 0.03134, 0.1221, 0.001118, 0.05329,
      ]),
      2019,
      {
        at: {
          mining:
            'EMP_TEMP_SEX_STE_ECO_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 B, 2019',
          mfg_process:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 C19 C20 C21 C22 C23, 2019',
          mfg_metal:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 C24 C25 C28 C33, 2019',
          utilities:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 D35 E36 E37 E38 E39, 2019',
          transport:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 H49 H50 H51, 2019',
          logistics:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 H52 H53, 2019',
          info_comms:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 J58 J59 J60 J61 J62 J63, 2019',
          banking:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 K64 K66, 2019',
          admin_support:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 N77 N78 N79 N80 N81 N82, 2019',
          public_admin:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 O84 U99, 2019',
          social_care:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 Q87 Q88, 2019',
        },
      },
    ),
  ),
  LBR: joined(
    listIlostatStatusKindStatusByRest.of(
      row(columns109)([0.9256, 0.9256, 0.5566, 0.1321, 0.8278, 0.5086]),
      2017,
      {
        at: {
          agri: 'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 A01 A02 A03, 2017',
          wholesale:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 G46, 2017',
          hotels:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 I55, 2017',
          legal_account:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 M69, 2017',
          arts_sport:
            'EMP_TEMP_SEX_STE_ECO_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 R, 2017',
          personal_household:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 S94 S95 S96, 2017',
        },
      },
    ),
    listIlostatStatusKind.of(
      row(columns110)([0.6826, 0.4941, 0.9512, 0.8255, 0.515, 0.2101, 0.1466, 0.1033, 0.1398]),
      2017,
      {
        at: {
          mining:
            'EMP_TEMP_SEX_STE_ECO_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 B, 2017',
          construction:
            'EMP_TEMP_SEX_STE_ECO_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 F, 2017',
          retail:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 G45 G47, 2017',
          food_service:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 I56, 2017',
          info_comms:
            'EMP_TEMP_SEX_STE_ECO_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 J, 2017',
          admin_support:
            'EMP_TEMP_SEX_STE_ECO_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 N, 2017',
          public_admin:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 O84, 2017, survey BA:16',
          education:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 P85, 2017',
          health:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 Q86, 2017',
        },
        note: {
          public_admin:
            'Public administration alone (O84) accounts for 14.66% working for themselves. The survey flags the count of 1,429 in O84 as unreliable (U). The survey supplies no usable count for international bodies (U99). These totals cannot identify how individual contractors were classified.',
          rest: '',
        },
      },
    ),
  ),
  LCA: joined(
    listIlostatStatusKind.of(
      { agri: 0.7472, info_comms: 0.3061, admin_support: 0.1311, arts_sport: 0.305 },
      2025,
      {
        at: words(
          'EMP_TEMP_SEX_STE_ECO_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 ',
          { agri: 'A,', info_comms: 'J,', admin_support: 'N,', arts_sport: 'R,' },
          ' 2025',
        ),
      },
    ),
    listIlostatStatusKindStatusByRest.of({ mining: 0 }, 2020, {
      at: 'EMP_TEMP_SEX_STE_ECO_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 B, 2020',
    }),
    listIlostatStatusKindStatusByRest.of({ utilities: 0.03949 }, 2025, {
      at: 'EMP_TEMP_SEX_STE_ECO_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 D E, 2025',
    }),
    listIlostatStatusKindStatusByRest.of(
      row(columns111)([0.2316, 0, 0.01906, 0.07313, 0.1, 0.0207, 0.0474, 0.07018, 0.2864]),
      2016,
      {
        at: words(
          'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 ',
          {
            construction: 'F41 F42 F43,',
            wholesale: 'G46,',
            hotels: 'I55,',
            insurance: 'K65,',
            real_estate: 'L68,',
            public_admin: 'O84 U99,',
            education: 'P85,',
            health: 'Q86,',
            personal_household: 'S94 S95 S96 T97,',
          },
          ' 2016',
        ),
      },
    ),
    listIlostatStatusKind.of(
      { retail: 0.3128, food_service: 0.3567, legal_account: 0.2987 },
      2016,
      {
        at: words(
          'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 ',
          { retail: 'G45 G47,', food_service: 'I56,', legal_account: 'M69,' },
          ' 2016',
        ),
      },
    ),
  ),
  LKA: joined(
    listIlostatStatusKind.of(
      row(columns112)([
        0.6381, 0.2078, 0.3825, 0.3168, 0.4994, 0.4671, 0.5737, 0.136, 0.587, 0.04795, 0.7545,
        0.3851, 0.118, 0.06674,
      ]),
      2025,
      {
        at: {
          agri: 'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 A01 A02 A03, 2025',
          mining:
            'EMP_TEMP_SEX_STE_ECO_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 B, 2025',
          mfg_food:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 C10 C11 C12, 2025',
          mfg_light:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 C13 C14 C15 C16 C17 C18 C31 C32, 2025',
          mfg_metal:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 C24 C25 C28 C33, 2025',
          wholesale:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 G46, 2025',
          retail:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 G45 G47, 2025',
          hotels:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 I55, 2025',
          food_service:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 I56, 2025',
          banking:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 K64 K66, 2025',
          real_estate:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 L68, 2025',
          legal_account:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 M69, 2025',
          education:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 P85, 2025',
          health:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 Q86, 2025',
        },
      },
    ),
    listIlostatStatusKindStatusByRest.of({ mfg_process: 0.2458 }, 2024, {
      at: 'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 C19 C20 C21 C22 C23, 2024',
    }),
    listIlostatStatusKindStatusByRest.of(
      row(columns113)([
        0.1722, 0.1547, 0.1924, 0.05382, 0.2128, 0.03285, 0.3465, 0.1926, 0.0007404, 0.07475,
        0.4011, 0.3055,
      ]),
      2025,
      {
        at: {
          mfg_elec_veh:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 C26 C27 C29 C30, 2025',
          utilities:
            'EMP_TEMP_SEX_STE_ECO_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 D E, 2025',
          construction:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 F41 F42 F43, 2025',
          logistics:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 H52 H53, 2025',
          info_comms:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 J58 J59 J60 J61 J62 J63, 2025',
          insurance:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 K65, 2025',
          prof_other:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 M70 M71 M72 M73 M74 M75, 2025',
          admin_support:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 N77 N78 N79 N80 N81 N82, 2025',
          public_admin:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 O84 U99, 2025',
          social_care:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 Q87 Q88, 2025',
          arts_sport:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 R90 R91 R92 R93, 2025',
          personal_household:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 S94 S95 S96 T97 T98, 2025',
        },
      },
    ),
    listIlostatStatusKindStatusByRest.of({ transport: 0.6306 }, 2022, {
      at: 'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 H49 H50 H51, 2022',
    }),
  ),
  LSO: joined(
    listIlostatStatusKindStatusByRest.of(
      row(columns114)([
        0.7792, 0.3903, 0.242, 0.1489, 0.07423, 0, 0.1649, 0.005353, 0.03795, 0.1335, 0.1487,
      ]),
      2024,
      {
        at: {
          agri: 'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 A01 A02 A03, 2024',
          utilities:
            'EMP_TEMP_SEX_STE_ECO_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 D E, 2024',
          construction:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 F41 F42 F43, 2024',
          logistics:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 H52 H53, 2024',
          info_comms:
            'EMP_TEMP_SEX_STE_ECO_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 J, 2024',
          insurance:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 K65, 2024',
          legal_account:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 M69, 2024',
          public_admin:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 O84 U99, 2024',
          social_care:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 Q87 Q88, 2024',
          arts_sport:
            'EMP_TEMP_SEX_STE_ECO_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 R, 2024',
          personal_household:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 S94 S95 S96 T97 T98, 2024',
        },
      },
    ),
    listIlostatStatusKind.of(
      row(columns115)([0.0142, 0.1989, 0.6473, 0.211, 0.6248, 0.9094, 0.07747, 0.08037, 0.2398]),
      2024,
      {
        at: {
          mining:
            'EMP_TEMP_SEX_STE_ECO_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 B, 2024',
          wholesale:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 G46, 2024',
          retail:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 G45 G47, 2024',
          hotels:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 I55, 2024',
          food_service:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 I56, 2024',
          real_estate:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 L68, 2024',
          admin_support:
            'EMP_TEMP_SEX_STE_ECO_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 N, 2024',
          education:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 P85, 2024',
          health:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 Q86, 2024',
        },
      },
    ),
  ),
  MDG: joined(
    listIlostatStatusKind.of(
      row(columns116)([
        0.7744, 0.5881, 0.5614, 0.8316, 0.08228, 0.8163, 0.1129, 0.3854, 0.01611, 0.005034, 0.2702,
        0.3105, 0.2515,
      ]),
      2022,
      {
        at: {
          agri: 'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 A01 A02 A03, 2022',
          mining:
            'EMP_TEMP_SEX_STE_ECO_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 B, 2022',
          wholesale:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 G46, 2022',
          retail:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 G45 G47, 2022',
          hotels:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 I55, 2022',
          food_service:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 I56, 2022',
          info_comms:
            'EMP_TEMP_SEX_STE_ECO_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 J, 2022',
          real_estate:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 L68, 2022',
          admin_support:
            'EMP_TEMP_SEX_STE_ECO_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 N, 2022',
          education:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 P85, 2022',
          health:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 Q86, 2022',
          arts_sport:
            'EMP_TEMP_SEX_STE_ECO_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 R, 2022',
          personal_household:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 S94 S95 S96 T97 T98, 2022',
        },
      },
    ),
    listIlostatStatusKindStatusByRest.of(
      row(columns117)([0.6124, 0.2685, 0.2004, 0.2948, 0.2379, 0.1786, 0.1774, 0, 0.01894]),
      2022,
      {
        at: {
          mfg_food:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 C10 C11 C12, 2022',
          utilities:
            'EMP_TEMP_SEX_STE_ECO_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 D E, 2022',
          construction:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 F41 F42 F43, 2022',
          transport:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 H49 H50 H51, 2022',
          logistics:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 H52 H53, 2022',
          banking:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 K64 K66, 2022',
          legal_account:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 M69, 2022',
          public_admin:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 O84 U99, 2022',
          social_care:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 Q87 Q88, 2022',
        },
      },
    ),
  ),
  MDV: joined(
    listIlostatStatusKindStatusByRest.of({ agri: 0.7872 }, 2019, {
      at: 'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 A01 A02 A03, 2019',
    }),
    listIlostatStatusKind.of({ mining: 0.396 }, 2019),
    listIlostatStatusKindStatusByRest.of(
      row(columns118)([0, 0.09342, 0.1316, 0.2057, 0.04624, 0, 0.05936, 0.2584, 0, 0.09433]),
      2025,
      {
        at: {
          utilities:
            'EMP_TEMP_SEX_STE_ECO_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 D E, 2025',
          construction:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 F41 F42 F43, 2025',
          retail:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 G45 G47, 2025',
          transport:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 H49 H50 H51, 2025',
          logistics:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 H52 H53, 2025',
          banking:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 K64 K66, 2025',
          insurance:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 K65, 2025',
          real_estate:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 L68, 2025',
          public_admin:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 O84 U99, 2025',
          personal_household:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 S94 S95 S96 T97, 2025',
        },
      },
    ),
    listIlostatStatusKind.of(
      row(columns119)([0.1312, 0.1368, 0.05347, 0.2073, 0.5521, 0.1458, 0.1864, 0.01609, 0.2357]),
      2025,
      {
        at: {
          wholesale:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 G46, 2025',
          hotels:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 I55, 2025',
          food_service:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 I56, 2025',
          info_comms:
            'EMP_TEMP_SEX_STE_ECO_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 J, 2025',
          legal_account:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 M69, 2025',
          admin_support:
            'EMP_TEMP_SEX_STE_ECO_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 N, 2025',
          education:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 P85, 2025',
          health:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 Q86, 2025',
          arts_sport:
            'EMP_TEMP_SEX_STE_ECO_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 R, 2025',
        },
      },
    ),
    listIlostatStatusKindStatusByRest.of({ social_care: 0.0122 }, 2016, {
      at: 'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 Q87 Q88, 2016',
    }),
  ),
  MEX: joined(
    listIlostatStatusKind.of(
      row(columns120)([
        0.5211, 0.3145, 0.2912, 0.2312, 0.09381, 0.2081, 0.3297, 0.1255, 0.4775, 0.3458, 0.2384,
        0.02288, 0.3901, 0.1382, 0.09317, 0.1842, 0.2954, 0.3581, 0.3306, 0.2629, 0.04759, 0.1919,
        0.08546, 0.2843,
      ]),
      2025,
      {
        at: words(
          'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 ',
          {
            agri: 'A01 A02 A03,',
            mfg_food: 'C10 C11 C12,',
            mfg_light: 'C13 C14 C15 C16 C17 C18 C31 C32,',
            mfg_metal: 'C24 C25 C28 C33,',
            mfg_elec_veh: 'C26 C27 C29 C30,',
            utilities: 'D35 E36 E37 E38 E39,',
            construction: 'F41 F42 F43,',
            wholesale: 'G46,',
            retail: 'G45 G47,',
            transport: 'H49 H50 H51,',
            logistics: 'H52 H53,',
            hotels: 'I55,',
            food_service: 'I56,',
            info_comms: 'J58 J59 J60 J61 J62 J63,',
            banking: 'K64 K66,',
            insurance: 'K65,',
            real_estate: 'L68,',
            legal_account: 'M69,',
            prof_other: 'M70 M71 M72 M73 M74 M75,',
            admin_support: 'N77 N78 N79 N80 N81 N82,',
            education: 'P85,',
            health: 'Q86,',
            social_care: 'Q87 Q88,',
            arts_sport: 'R90 R91 R92 R93,',
          },
          ' 2025',
        ),
      },
    ),
    listIlostatStatusKindStatusByRest.of(
      { mining: 0.2068, mfg_process: 0.1381, public_admin: 0.005253, personal_household: 0.2441 },
      2025,
      {
        at: words(
          'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 ',
          {
            mining: 'B05 B06 B07 B08 B09,',
            mfg_process: 'C19 C20 C21 C22 C23,',
            public_admin: 'O84 U99,',
            personal_household: 'S94 S95 S96 T97,',
          },
          ' 2025',
        ),
      },
    ),
  ),
  MKD: joined(
    listIlostatStatusKindStatusByRest.of(
      row(columns121)([
        0.818, 0.03813, 0.06349, 0.07654, 0.1155, 0.1115, 0.007186, 0.0267, 0.04757, 0.09094,
        0.06601, 0, 0.1603, 0.07819, 0.0008972, 0.01652, 0.08247, 0.4669,
      ]),
      2025,
      {
        at: {
          agri: 'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 A01 A02 A03, 2025',
          mining:
            'EMP_TEMP_SEX_STE_ECO_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 B, 2025',
          mfg_food:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 C10 C11 C12, 2025',
          mfg_light:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 C13 C14 C15 C16 C17 C18 C31 C32, 2025',
          mfg_process:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 C19 C20 C21 C22 C23, 2025',
          mfg_metal:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 C24 C25 C28 C33, 2025',
          mfg_elec_veh:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 C26 C27 C29 C30, 2025',
          utilities:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 D35 E36 E37 E38 E39, 2025',
          logistics:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 H52 H53, 2025',
          info_comms:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 J58 J59 J60 J61 J62 J63, 2025',
          banking:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 K64 K66, 2025',
          insurance:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 K65, 2025',
          prof_other:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 M70 M71 M72 M73 M74 M75, 2025',
          admin_support:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 N77 N78 N79 N80 N81 N82, 2025',
          public_admin:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 O84 U99, 2025',
          social_care:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 Q87 Q88, 2025',
          arts_sport:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 R90 R91 R92 R93, 2025',
          personal_household:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 S94 S95 S96 T97, 2025',
        },
      },
    ),
    listIlostatStatusKind.of(
      row(columns122)([0.2502, 0.1256, 0.2046, 0.09263, 0.1958, 0.1571, 0.3853, 0.01253, 0.05053]),
      2025,
      {
        at: words(
          'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 ',
          {
            construction: 'F41 F42 F43,',
            wholesale: 'G46,',
            retail: 'G45 G47,',
            hotels: 'I55,',
            food_service: 'I56,',
            real_estate: 'L68,',
            legal_account: 'M69,',
            education: 'P85,',
            health: 'Q86,',
          },
          ' 2025',
        ),
      },
    ),
  ),
  MLI: joined(
    listIlostatStatusKindStatusByRest.of(
      row(columns123)([0.9916, 0.6009, 0.01792, 0, 0.366, 0.02053]),
      2024,
      {
        at: words(
          'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 ',
          {
            agri: 'A01 A02 A03,',
            construction: 'F41 F42 F43,',
            banking: 'K64 K66,',
            insurance: 'K65,',
            real_estate: 'L68,',
            legal_account: 'M69,',
          },
          ' 2024',
        ),
      },
    ),
    listIlostatStatusKind.of(
      row(columns124)([
        0.8596, 0.4887, 0.8971, 0.9079, 0.7572, 0.2526, 0.2803, 0.1066, 0.09525, 0.1727, 0.7913,
        0.6492,
      ]),
      2024,
      {
        at: {
          mining:
            'EMP_TEMP_SEX_STE_ECO_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 B, 2024',
          utilities:
            'EMP_TEMP_SEX_STE_ECO_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 D E, 2024',
          wholesale:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 G46, 2024',
          retail:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 G45 G47, 2024',
          food_service:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 I56, 2024',
          info_comms:
            'EMP_TEMP_SEX_STE_ECO_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 J, 2024',
          admin_support:
            'EMP_TEMP_SEX_STE_ECO_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 N, 2024',
          public_admin:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 O84, 2024, survey BA:219',
          education:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 P85, 2024',
          health:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 Q86, 2024',
          arts_sport:
            'EMP_TEMP_SEX_STE_ECO_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 R, 2024',
          personal_household:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 S94 S95 S96 T97 T98, 2024',
        },
        note: {
          public_admin:
            'Public administration alone (O84) accounts for 10.66% working for themselves. The survey supplies no usable count for international bodies (U99). These totals cannot identify how individual contractors were classified.',
          rest: '',
        },
      },
    ),
    listIlostatStatusKindStatusByRest.of({ logistics: 0.3212 }, 2022, {
      at: 'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 H52 H53, 2022',
    }),
  ),
  MMR: joined(
    listIlostatStatusKind.of(
      row(columns125)([
        0.7741, 0.2933, 0.6185, 0.8113, 0.117, 0.7948, 0.0872, 0.2405, 0.05059, 0.1985,
      ]),
      2020,
      {
        at: words(
          'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 ',
          {
            agri: 'A01 A02 A03,',
            mfg_food: 'C10 C11 C12,',
            wholesale: 'G46,',
            retail: 'G45 G47,',
            hotels: 'I55,',
            food_service: 'I56,',
            banking: 'K64 K66,',
            legal_account: 'M69,',
            education: 'P85,',
            health: 'Q86,',
          },
          ' 2020',
        ),
      },
    ),
    listIlostatStatusKindStatusByRest.of({ mining: 0.3247 }, 2015, {
      at: 'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 B05 B06 B07 B08 B09, 2015',
    }),
    listIlostatStatusKindStatusByRest.of(
      row(columns126)([0.4937, 0.1146, 0.1025, 0.0535, 0.5695, 0.3585, 0, 0.3081]),
      2020,
      {
        at: {
          mfg_light:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 C13 C14 C15 C16 C17 C18 C31 C32, 2020',
          mfg_process:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 C19 C20 C21 C22 C23, 2020',
          utilities:
            'EMP_TEMP_SEX_STE_ECO_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 D E, 2020',
          construction:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 F41 F42 F43, 2020',
          transport:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 H49 H50 H51, 2020',
          real_estate:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 L68, 2020',
          public_admin:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 O84, 2020',
          personal_household:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 S94 S95 S96 T97, 2020',
        },
      },
    ),
    listIlostatStatusKind.of({ mfg_metal: 0.5133 }, 2019, {
      at: 'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 C24 C25 C28 C33, 2019',
    }),
    listIlostatStatusKindStatusByRest.of(
      { mfg_elec_veh: 0.1426, logistics: 0.127, admin_support: 0.1653, social_care: 0.0552 },
      2018,
      {
        at: words(
          'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 ',
          {
            mfg_elec_veh: 'C26 C27 C29 C30,',
            logistics: 'H52 H53,',
            admin_support: 'N77 N78 N79 N80 N81 N82,',
            social_care: 'Q87 Q88,',
          },
          ' 2018',
        ),
      },
    ),
    listIlostatStatusKindStatusByRest.of({ info_comms: 0.2028, arts_sport: 0.2581 }, 2017, {
      at: words(
        'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 ',
        { info_comms: 'J58 J59 J60 J61 J62 J63,', arts_sport: 'R90 R91 R92 R93,' },
        ' 2017',
      ),
    }),
  ),
  MNG: joined(
    listIlostatStatusKindStatusByRest.of({ agri: 0.9556 }, 2020, {
      at: 'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 A01 A02 A03, 2020',
    }),
    listIlostatStatusKindStatusByRest.of(
      row(columns127)([
        0.02344, 0.4902, 0.02149, 0.09401, 0.1411, 0.03263, 0, 0.07558, 0.2492, 0.1399, 0, 0.4158,
      ]),
      2025,
      {
        at: {
          mining:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 B05 B06 B07 B08 B09, 2025',
          mfg_light:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 C13 C14 C15 C16 C17 C18 C31 C32, 2025',
          utilities:
            'EMP_TEMP_SEX_STE_ECO_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 D E, 2025',
          logistics:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 H52 H53, 2025',
          info_comms:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 J58 J59 J60 J61 J62 J63, 2025',
          banking:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 K64 K66, 2025',
          insurance:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 K65, 2025',
          real_estate:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 L68, 2025',
          prof_other:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 M70 M71 M72 M73 M74 M75, 2025',
          admin_support:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 N77 N78 N79 N80 N81 N82, 2025',
          public_admin:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 O84 U99, 2025',
          personal_household:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 S94 S95 S96 T97, 2025',
        },
      },
    ),
    listIlostatStatusKindStatusByRest.of({ mfg_food: 0.1632 }, 2022),
    listIlostatStatusKindStatusByRest.of({ mfg_process: 0.1835, mfg_metal: 0.3829 }, 2023, {
      at: words(
        'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 ',
        { mfg_process: 'C19 C20 C21 C22 C23,', mfg_metal: 'C24 C25 C28 C33,' },
        ' 2023',
      ),
    }),
    listIlostatStatusKind.of(
      row(columns128)([0.2212, 0.3524, 0.5203, 0.1892, 0.2568, 0.1396, 0.02051, 0.02887, 0.1949]),
      2025,
      {
        at: {
          construction:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 F41 F42 F43, 2025',
          wholesale:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 G46, 2025',
          retail:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 G45 G47, 2025',
          hotels:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 I55, 2025',
          food_service:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 I56, 2025',
          legal_account:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 M69, 2025',
          education:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 P85, 2025',
          health:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 Q86, 2025',
          arts_sport:
            'EMP_TEMP_SEX_STE_ECO_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 R, 2025',
        },
      },
    ),
  ),
  MOZ: joined(
    listIlostatStatusKind.of(
      row(columns129)([
        0.9884, 0.7315, 0.5061, 0.8348, 0.1417, 0.129, 0.6583, 0.109, 0.08208, 0.009611, 0.2932,
        0.3424,
      ]),
      2022,
      {
        at: {
          agri: 'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 A01 A02 A03, 2022',
          mining:
            'EMP_TEMP_SEX_STE_ECO_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 B, 2022',
          construction:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 F41 F42 F43, 2022',
          retail:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 G45 G47, 2022',
          food_service:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 I56, 2022',
          info_comms:
            'EMP_TEMP_SEX_STE_ECO_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 J, 2022',
          real_estate:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 L68, 2022',
          legal_account:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 M69, 2022',
          admin_support:
            'EMP_TEMP_SEX_STE_ECO_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 N, 2022',
          education:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 P85, 2022',
          health:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 Q86, 2022',
          arts_sport:
            'EMP_TEMP_SEX_STE_ECO_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 R, 2022',
        },
      },
    ),
    listIlostatStatusKindStatusByRest.of({ mfg_food: 0.6534 }, 2015),
    listIlostatStatusKindStatusByRest.of(
      row(columns130)([0.2681, 0.03938, 0, 0, 0, 0.1593]),
      2022,
      {
        at: {
          utilities:
            'EMP_TEMP_SEX_STE_ECO_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 D E, 2022',
          wholesale:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 G46, 2022',
          hotels:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 I55, 2022',
          insurance:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 K65, 2022',
          public_admin:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 O84 U99, 2022',
          personal_household:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 S94 S95 S96 T97, 2022',
        },
      },
    ),
  ),
  MRT: joined(
    listIlostatStatusKindStatusByRest.of(
      row(columns131)([0.8869, 0.05049, 0.05348, 0, 0.01704, 0.2204, 0.8283, 0.5176]),
      2019,
      {
        at: {
          agri: 'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 A01 A02 A03, 2019',
          hotels:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 I55, 2019',
          banking:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 K64 K66, 2019',
          legal_account:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 M69, 2019',
          public_admin:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 O84 U99, 2019',
          social_care:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 Q87 Q88, 2019',
          arts_sport:
            'EMP_TEMP_SEX_STE_ECO_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 R, 2019',
          personal_household:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 S94 S95 S96 T97, 2019',
        },
      },
    ),
    listIlostatStatusKind.of(
      row(columns132)([
        0.4432, 0.3816, 0.8251, 0.7835, 0.8619, 0.7618, 0.2841, 0.752, 0.1667, 0.2702, 0.158,
      ]),
      2019,
      {
        at: {
          mining:
            'EMP_TEMP_SEX_STE_ECO_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 B, 2019',
          utilities:
            'EMP_TEMP_SEX_STE_ECO_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 D E, 2019',
          construction:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 F41 F42 F43, 2019',
          wholesale:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 G46, 2019',
          retail:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 G45 G47, 2019',
          food_service:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 I56, 2019',
          info_comms:
            'EMP_TEMP_SEX_STE_ECO_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 J, 2019',
          real_estate:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 L68, 2019',
          admin_support:
            'EMP_TEMP_SEX_STE_ECO_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 N, 2019',
          education:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 P85, 2019',
          health:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 Q86, 2019',
        },
      },
    ),
    listIlostatStatusKindStatusByRest.of({ mfg_metal: 0.3006, insurance: 0 }, 2017, {
      at: words(
        'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 ',
        { mfg_metal: 'C24 C25 C28 C33,', insurance: 'K65,' },
        ' 2017',
      ),
    }),
  ),
  MUS: joined(
    listIlostatStatusKindStatusByRest.of(
      row(columns133)([
        0.5174, 0.06753, 0.3032, 0.03653, 0.4336, 0.416, 0.005639, 0.00282, 0.04964, 0.02117,
        0.01724, 0.08133, 0, 0.07442, 0.09483, 0.1922,
      ]),
      2024,
      {
        at: {
          agri: 'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 A01 A02 A03, 2024',
          mining:
            'EMP_TEMP_SEX_STE_ECO_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 B, 2024',
          mfg_light:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 C13 C14 C15 C16 C17 C18 C31 C32, 2024',
          utilities:
            'EMP_TEMP_SEX_STE_ECO_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 D E, 2024',
          construction:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 F41 F42 F43, 2024',
          transport:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 H49 H50 H51, 2024',
          logistics:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 H52 H53, 2024',
          hotels:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 I55, 2024',
          info_comms:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 J58 J59 J60 J61 J62 J63, 2024',
          banking:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 K64 K66, 2024',
          insurance:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 K65, 2024',
          admin_support:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 N77 N78 N79 N80 N81 N82, 2024',
          public_admin:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 O84 U99, 2024',
          social_care:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 Q87 Q88, 2024',
          arts_sport:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 R90 R91 R92 R93, 2024',
          personal_household:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 S94 S95 S96 T97, 2024',
        },
      },
    ),
    listIlostatStatusKindStatusByRest.of({ mfg_metal: 0.4167 }, 2020, {
      at: 'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 C24 C25 C28 C33, 2020',
    }),
    listIlostatStatusKindStatusByRest.of({ mfg_elec_veh: 0.01483 }, 2016, {
      at: 'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 C26 C27 C29 C30, 2016',
    }),
    listIlostatStatusKind.of(
      row(columns134)([0.08192, 0.3852, 0.4414, 0.1826, 0.05751, 0.02679, 0.03367]),
      2024,
      {
        at: words(
          'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 ',
          {
            wholesale: 'G46,',
            retail: 'G45 G47,',
            food_service: 'I56,',
            real_estate: 'L68,',
            legal_account: 'M69,',
            education: 'P85,',
            health: 'Q86,',
          },
          ' 2024',
        ),
      },
    ),
  ),
  MWI: joined(
    listIlostatStatusKind.of(
      row(columns135)([
        0.6452, 0.4183, 0.3335, 0.2107, 0.7462, 0.8963, 0.2041, 0.2845, 0.8791, 0.3038, 0.4872,
        0.3241, 0.05041, 0.05434, 0.7271, 0.7077,
      ]),
      2024,
      {
        at: {
          agri: 'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 A01 A02 A03, 2024',
          mining:
            'EMP_TEMP_SEX_STE_ECO_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 B, 2024',
          utilities:
            'EMP_TEMP_SEX_STE_ECO_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 D E, 2024',
          construction:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 F41 F42 F43, 2024',
          wholesale:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 G46, 2024',
          retail:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 G45 G47, 2024',
          logistics:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 H52 H53, 2024',
          hotels:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 I55, 2024',
          food_service:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 I56, 2024',
          info_comms:
            'EMP_TEMP_SEX_STE_ECO_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 J, 2024',
          banking:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 K64 K66, 2024',
          real_estate:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 L68, 2024',
          education:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 P85, 2024',
          health:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 Q86, 2024',
          arts_sport:
            'EMP_TEMP_SEX_STE_ECO_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 R, 2024',
          personal_household:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 S94 S95 S96 T97 T98, 2024',
        },
      },
    ),
    listIlostatStatusKindStatusByRest.of(
      { insurance: 0, legal_account: 0, admin_support: 0.04156, social_care: 0.1032 },
      2024,
      {
        at: {
          insurance:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 K65, 2024',
          legal_account:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 M69, 2024',
          admin_support:
            'EMP_TEMP_SEX_STE_ECO_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 N, 2024',
          social_care:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 Q87 Q88, 2024',
        },
      },
    ),
  ),
  NAM: joined(
    listIlostatStatusKind.of(
      row(columns136)([
        0.6704, 0.139, 0.3697, 0.1058, 0.6729, 0.6333, 0.1283, 0.08177, 0.08816, 0.295,
      ]),
      2018,
      {
        at: words(
          'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 ',
          {
            agri: 'A01 A02 A03,',
            wholesale: 'G46,',
            retail: 'G45 G47,',
            hotels: 'I55,',
            food_service: 'I56,',
            real_estate: 'L68,',
            legal_account: 'M69,',
            education: 'P85,',
            health: 'Q86,',
            personal_household: 'S94 S95 S96 T97 T98,',
          },
          ' 2018',
        ),
      },
    ),
    listIlostatStatusKindStatusByRest.of(
      row(columns137)([0.04845, 0.2425, 0.3036, 0.3125, 0.09488, 0.4065]),
      2016,
      {
        at: words(
          'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 ',
          {
            mining: 'B05 B06 B07 B08 B09,',
            mfg_elec_veh: 'C26 C27 C29 C30,',
            transport: 'H49 H50 H51,',
            prof_other: 'M70 M71 M72 M73 M74 M75,',
            admin_support: 'N77 N78 N79 N80 N81 N82,',
            arts_sport: 'R90 R91 R92 R93,',
          },
          ' 2016',
        ),
      },
    ),
    listIlostatStatusKindStatusByRest.of(
      row(columns138)([0.2889, 0.1058, 0.2465, 0.06488, 0.1036, 0.05648, 0.1288]),
      2018,
      {
        at: words(
          'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 ',
          {
            mfg_metal: 'C24 C25 C28 C33,',
            utilities: 'D35 E36 E37 E38 E39,',
            construction: 'F41 F42 F43,',
            logistics: 'H52 H53,',
            banking: 'K64 K66,',
            insurance: 'K65,',
            social_care: 'Q87 Q88,',
          },
          ' 2018',
        ),
      },
    ),
    listIlostatStatusKind.of({ info_comms: 0.09909 }, 2023, {
      at: 'EMP_TEMP_SEX_STE_ECO_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 J, 2023',
    }),
  ),
  NCL: joined(
    listIlostatStatusKindStatusByRest.of({ agri: 0.05759, admin_support: 0.03145 }, 2017, {
      at: words(
        'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 ',
        { agri: 'A01 A02 A03,', admin_support: 'N77 N78 N79 N80 N81 N82,' },
        ' 2017',
      ),
    }),
    listIlostatStatusKind.of(
      row(columns139)([
        0.02741, 0.2034, 0.07309, 0.1283, 0.2867, 0.2329, 0.2625, 0.02718, 0.2572, 0.2287,
      ]),
      2020,
      {
        at: {
          mining:
            'EMP_TEMP_SEX_STE_ECO_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 B, 2020',
          retail:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 G45 G47, 2020',
          hotels:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 I55, 2020',
          food_service:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 I56, 2020',
          info_comms:
            'EMP_TEMP_SEX_STE_ECO_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 J, 2020',
          real_estate:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 L68, 2020',
          legal_account:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 M69, 2020',
          education:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 P85, 2020',
          health:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 Q86, 2020',
          personal_household:
            'EMP_TEMP_SEX_STE_ECO_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 S, 2020',
        },
      },
    ),
    listIlostatStatusKindStatusByRest.of(
      row(columns140)([0.07957, 0.142, 0, 0.04381, 0, 0.004479, 0.1935, 0.2838]),
      2020,
      {
        at: {
          utilities:
            'EMP_TEMP_SEX_STE_ECO_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 D E, 2020',
          wholesale:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 G46, 2020',
          logistics:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 H52 H53, 2020',
          banking:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 K64 K66, 2020',
          insurance:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 K65, 2020',
          public_admin:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 O84, 2020',
          social_care:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 Q87 Q88, 2020',
          arts_sport:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 R90 R91 R92 R93, 2020',
        },
      },
    ),
    listIlostatStatusKindStatusByRest.of({ construction: 0.004506 }, 2018, {
      at: 'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 F41 F42 F43, 2018',
    }),
  ),
  NER: joined(
    listIlostatStatusKindStatusByRest.of(
      row(columns141)([0.8906, 0.5734, 0.387, 0.1305, 0.2161, 0.06499, 0.02833, 0.7794]),
      2017,
      {
        at: {
          agri: 'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 A01 A02 A03, 2017',
          utilities:
            'EMP_TEMP_SEX_STE_ECO_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 D E, 2017',
          construction:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 F41 F42 F43, 2017',
          logistics:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 H52 H53, 2017',
          banking:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 K64 K66, 2017',
          legal_account:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 M69, 2017',
          public_admin:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 O84 U99, 2017',
          personal_household:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 S94 S95 S96 T97 T98, 2017',
        },
      },
    ),
    listIlostatStatusKind.of({ mining: 0.4404, real_estate: 0.4081 }, 2022, {
      at: words(
        'EMP_TEMP_SEX_STE_ECO_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 ',
        { mining: 'B,', real_estate: 'L,' },
        ' 2022',
      ),
    }),
    listIlostatStatusKind.of(
      row(columns142)([0.8874, 0.8868, 0.9428, 0.2475, 0.1532, 0.07814, 0.2159]),
      2017,
      {
        at: {
          wholesale:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 G46, 2017',
          retail:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 G45 G47, 2017',
          food_service:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 I56, 2017',
          info_comms:
            'EMP_TEMP_SEX_STE_ECO_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 J, 2017',
          admin_support:
            'EMP_TEMP_SEX_STE_ECO_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 N, 2017',
          education:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 P85, 2017',
          health:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 Q86, 2017',
        },
      },
    ),
    listIlostatStatusKindStatusByRest.of({ arts_sport: 0.1246 }, 2022, {
      at: 'EMP_TEMP_SEX_STE_ECO_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 R, 2022',
    }),
  ),
  NGA: joined(
    listIlostatStatusKind.of(
      row(columns143)([
        0.9849, 0.7469, 0.8715, 0.9492, 0.9713, 0.631, 0.9525, 0.1655, 0.02428, 0.09423, 0.3748,
        0.7552,
      ]),
      2025,
      {
        at: words(
          'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 ',
          {
            agri: 'A01 A02 A03,',
            construction: 'F41 F42 F43,',
            wholesale: 'G46,',
            retail: 'G45 G47,',
            food_service: 'I56,',
            banking: 'K64 K66,',
            real_estate: 'L68,',
            legal_account: 'M69,',
            public_admin: 'O84,',
            education: 'P85,',
            health: 'Q86,',
            personal_household: 'S94 S95 S96 T97,',
          },
          ' 2025',
        ),
      },
    ),
    listIlostatStatusKindStatusByRest.of(
      row(columns144)([0.6775, 0.8035, 0.8089, 0.7367, 0.527, 0.5049]),
      2019,
      {
        at: words(
          'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 ',
          {
            mining: 'B05 B06 B07 B08 B09,',
            mfg_food: 'C10 C11 C12,',
            mfg_light: 'C13 C14 C15 C16 C17 C18 C31 C32,',
            mfg_elec_veh: 'C26 C27 C29 C30,',
            info_comms: 'J58 J59 J60 J61 J62 J63,',
            prof_other: 'M70 M71 M72 M73 M74 M75,',
          },
          ' 2019',
        ),
      },
    ),
    listIlostatStatusKindStatusByRest.of(
      { mfg_process: 0.6508, mfg_metal: 0.78, transport: 0.8903, hotels: 0.05402 },
      2025,
      {
        at: words(
          'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 ',
          {
            mfg_process: 'C19 C20 C21 C22 C23,',
            mfg_metal: 'C24 C25 C28 C33,',
            transport: 'H49 H50 H51,',
            hotels: 'I55,',
          },
          ' 2025',
        ),
      },
    ),
    listIlostatStatusKind.of({ utilities: 0.6863 }, 2019, {
      at: 'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 D35 E36 E37 E38 E39, 2019',
    }),
    listIlostatStatusKindStatusByRest.of({ logistics: 0.4447, arts_sport: 0.5756 }, 2024, {
      at: words(
        'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 ',
        { logistics: 'H52 H53,', arts_sport: 'R90 R91 R92 R93,' },
        ' 2024',
      ),
    }),
    listIlostatStatusKindStatusByRest.of({ admin_support: 0.3085 }, 2023, {
      at: 'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 N77 N78 N79 N80 N81 N82, 2023',
    }),
    listIlostatStatusKind.of({ social_care: 0.278 }, 2023, {
      at: 'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 Q87 Q88, 2023',
    }),
  ),
  NPL: joined(
    listIlostatStatusKind.of(
      row(columns67)([
        0.2189, 0.02769, 0.6279, 0.827, 0.3787, 0.6435, 0.4907, 0.3538, 0.009636, 0.1274,
      ]),
      2022,
      {
        at: words(
          'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 ',
          {
            agri: 'A01 A02 A03,',
            construction: 'F41 F42 F43,',
            wholesale: 'G46,',
            retail: 'G45 G47,',
            hotels: 'I55,',
            food_service: 'I56,',
            real_estate: 'L68,',
            legal_account: 'M69,',
            education: 'P85,',
            health: 'Q86,',
          },
          ' 2022',
        ),
      },
    ),
    listIlostatStatusKindStatusByRest.of(
      row(columns145)([
        0.1098, 0.3881, 0.02053, 0.239, 0.08544, 0.009618, 0, 0.08977, 0, 0.03089, 0.1303, 0.3022,
      ]),
      2022,
      {
        at: {
          mining:
            'EMP_TEMP_SEX_STE_ECO_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 B, 2022',
          mfg_light:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 C13 C14 C15 C16 C17 C18 C31 C32, 2022',
          utilities:
            'EMP_TEMP_SEX_STE_ECO_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 D E, 2022',
          logistics:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 H52 H53, 2022',
          info_comms:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 J58 J59 J60 J61 J62 J63, 2022',
          banking:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 K64 K66, 2022',
          insurance:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 K65, 2022',
          admin_support:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 N77 N78 N79 N80 N81 N82, 2022',
          public_admin:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 O84 U99, 2022',
          social_care:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 Q87 Q88, 2022',
          arts_sport:
            'EMP_TEMP_SEX_STE_ECO_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 R, 2022',
          personal_household:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 S94 S95 S96 T97 T98, 2022',
        },
      },
    ),
    listIlostatStatusKindStatusByRest.of({ mfg_metal: 0.4873 }, 2017, {
      at: 'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 C24 C25 C28 C33, 2017',
    }),
  ),
  PAK: joined(
    listIlostatStatusKind.of(
      row(columns146)([
        0.8517, 0.5317, 0.5698, 0.04844, 0.07411, 0.5654, 0.8178, 0.2276, 0.5689, 0.79, 0.5386,
        0.002376, 0.1385, 0.17, 0.5259,
      ]),
      2025,
      {
        at: {
          agri: 'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 A01 A02 A03, 2025',
          mfg_light:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 C13 C14 C15 C16 C17 C18 C31 C32, 2025',
          mfg_metal:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 C24 C25 C28 C33, 2025',
          utilities:
            'EMP_TEMP_SEX_STE_ECO_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 D E, 2025',
          construction:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 F41 F42 F43, 2025',
          wholesale:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 G46, 2025',
          retail:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 G45 G47, 2025',
          hotels:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 I55, 2025',
          food_service:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 I56, 2025',
          real_estate:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 L68, 2025',
          legal_account:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 M69, 2025',
          public_admin:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 O84, 2025',
          education:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 P85, 2025',
          health:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 Q86, 2025',
          arts_sport:
            'EMP_TEMP_SEX_STE_ECO_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 R, 2025',
        },
      },
    ),
    listIlostatStatusKindStatusByRest.of(
      row(columns147)([
        0.09306, 0.3431, 0.1088, 0.1713, 0.5761, 0.3238, 0.3263, 0.007897, 0, 0.2881, 0.1879,
        0.3319,
      ]),
      2025,
      {
        at: words(
          'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 ',
          {
            mining: 'B05 B06 B07 B08 B09,',
            mfg_food: 'C10 C11 C12,',
            mfg_process: 'C19 C20 C21 C22 C23,',
            mfg_elec_veh: 'C26 C27 C29 C30,',
            transport: 'H49 H50 H51,',
            logistics: 'H52 H53,',
            info_comms: 'J58 J59 J60 J61 J62 J63,',
            banking: 'K64 K66,',
            insurance: 'K65,',
            prof_other: 'M70 M71 M72 M73 M74 M75,',
            social_care: 'Q87 Q88,',
            personal_household: 'S94 S95 S96 T97 T98,',
          },
          ' 2025',
        ),
      },
    ),
    listIlostatStatusKindStatusByRest.of({ admin_support: 0.3158 }, 2021, {
      at: 'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 N77 N78 N79 N80 N81 N82, 2021',
    }),
  ),
  PAN: joined(
    listIlostatStatusKind.of(
      row(columns148)([
        0.7336, 0.1166, 0.4844, 0.153, 0.05314, 0.3842, 0.05381, 0.03795, 0.08279, 0.5363, 0.06224,
        0.02341,
      ]),
      2025,
      {
        at: {
          agri: 'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 A01 A02 A03, 2025',
          wholesale:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 G46, 2025',
          retail:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 G45 G47, 2025',
          logistics:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 H52 H53, 2025',
          hotels:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 I55, 2025',
          food_service:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 I56, 2025',
          info_comms:
            'EMP_TEMP_SEX_STE_ECO_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 J, 2025',
          banking:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 K64 K66, 2025',
          real_estate:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 L68, 2025',
          legal_account:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 M69, 2025',
          education:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 P85, 2025',
          health:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 Q86, 2025',
        },
      },
    ),
    listIlostatStatusKindStatusByRest.of(
      row(columns149)([
        0.02934, 0.7762, 0.09153, 0.4161, 0.6739, 0.1463, 0.5542, 0, 0.8472, 0.2711, 0.2856,
      ]),
      2025,
      {
        at: {
          mining:
            'EMP_TEMP_SEX_STE_ECO_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 B, 2025',
          mfg_light:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 C13 C14 C15 C16 C17 C18 C31 C32, 2025',
          utilities:
            'EMP_TEMP_SEX_STE_ECO_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 D E, 2025',
          construction:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 F41 F42 F43, 2025',
          transport:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 H49 H50 H51, 2025',
          insurance:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 K65, 2025',
          prof_other:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 M70 M71 M72 M73 M74 M75, 2025',
          public_admin:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 O84, 2025',
          social_care:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 Q87 Q88, 2025',
          arts_sport:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 R90 R91 R92 R93, 2025',
          personal_household:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 S94 S95 S96 T97, 2025',
        },
      },
    ),
    listIlostatStatusKindStatusByRest.of({ admin_support: 0.5094 }, 2024, {
      at: 'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 N77 N78 N79 N80 N81 N82, 2024',
    }),
  ),
  PER: joined(
    listIlostatStatusKind.of(
      row(columns150)([
        0.7638, 0.4242, 0.4933, 0.5201, 0.2124, 0.2106, 0.7255, 0.3958, 0.168, 0.5712, 0.167,
        0.0524, 0.3083, 0.5078, 0.4953, 0.07117, 0.1352,
      ]),
      2025,
      {
        at: {
          agri: 'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 A01 A02 A03, 2025',
          mfg_food:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 C10 C11 C12, 2025',
          mfg_light:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 C13 C14 C15 C16 C17 C18 C31 C32, 2025',
          utilities:
            'EMP_TEMP_SEX_STE_ECO_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 D E, 2025',
          construction:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 F41 F42 F43, 2025',
          wholesale:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 G46, 2025',
          retail:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 G45 G47, 2025',
          logistics:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 H52 H53, 2025',
          hotels:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 I55, 2025',
          food_service:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 I56, 2025',
          info_comms:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 J58 J59 J60 J61 J62 J63, 2025',
          banking:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 K64 K66, 2025',
          real_estate:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 L68, 2025',
          legal_account:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 M69, 2025',
          prof_other:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 M70 M71 M72 M73 M74 M75, 2025',
          education:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 P85, 2025',
          health:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 Q86, 2025',
        },
      },
    ),
    listIlostatStatusKindStatusByRest.of({ mining: 0.0794 }, 2024, {
      at: 'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 B05 B06 B07 B08 B09, 2024',
    }),
    listIlostatStatusKindStatusByRest.of(
      row(columns151)([
        0.1332, 0.3261, 0.1138, 0.7932, 0.02913, 0.2577, 0, 0.01621, 0.3626, 0.3508,
      ]),
      2025,
      {
        at: words(
          'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 ',
          {
            mfg_process: 'C19 C20 C21 C22 C23,',
            mfg_metal: 'C24 C25 C28 C33,',
            mfg_elec_veh: 'C26 C27 C29 C30,',
            transport: 'H49 H50 H51,',
            insurance: 'K65,',
            admin_support: 'N77 N78 N79 N80 N81 N82,',
            public_admin: 'O84,',
            social_care: 'Q87 Q88,',
            arts_sport: 'R90 R91 R92 R93,',
            personal_household: 'S94 S95 S96 T97,',
          },
          ' 2025',
        ),
      },
    ),
  ),
  PHL: joined(
    listIlostatStatusKind.of(
      row(columns152)([
        0.6952, 0.1782, 0.3377, 0.104, 0.01487, 0.2935, 0.6464, 0.08453, 0.1057, 0.3534, 0.02448,
        0.3107, 0.07542, 0.007509, 0.01127, 0.04544, 0.1409,
      ]),
      2025,
      {
        at: words(
          'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 ',
          {
            agri: 'A01 A02 A03,',
            mfg_food: 'C10 C11 C12,',
            mfg_light: 'C13 C14 C15 C16 C17 C18 C31 C32,',
            mfg_metal: 'C24 C25 C28 C33,',
            construction: 'F41 F42 F43,',
            wholesale: 'G46,',
            retail: 'G45 G47,',
            logistics: 'H52 H53,',
            hotels: 'I55,',
            food_service: 'I56,',
            banking: 'K64 K66,',
            real_estate: 'L68,',
            legal_account: 'M69,',
            admin_support: 'N77 N78 N79 N80 N81 N82,',
            education: 'P85,',
            health: 'Q86,',
            personal_household: 'S94 S95 S96,',
          },
          ' 2025',
        ),
      },
    ),
    listIlostatStatusKindStatusByRest.of(
      row(columns153)([
        0.119, 0.04872, 0.003226, 0.001025, 0.6032, 0.06126, 0.004006, 0.0966, 0.000001998,
        0.0007217, 0.122,
      ]),
      2025,
      {
        at: words(
          'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 ',
          {
            mining: 'B05 B06 B07 B08 B09,',
            mfg_process: 'C19 C20 C21 C22 C23,',
            mfg_elec_veh: 'C26 C27 C29 C30,',
            utilities: 'D35 E36 E37 E38 E39,',
            transport: 'H49 H50 H51,',
            info_comms: 'J58 J59 J60 J61 J62 J63,',
            insurance: 'K65,',
            prof_other: 'M70 M71 M72 M73 M74 M75,',
            public_admin: 'O84 U99,',
            social_care: 'Q87 Q88,',
            arts_sport: 'R90 R91 R92 R93,',
          },
          ' 2025',
        ),
      },
    ),
  ),
  PRT: joined(
    listIlostatStatusKind.of(
      row(columns154)([
        0.4097, 0.1031, 0.2454, 0.1361, 0.1977, 0.01561, 0.1248, 0.2283, 0.1084, 0.06294, 0.079,
        0.4454, 0.4063, 0.2871, 0.04144, 0.09922, 0.02277, 0.2711, 0.3329,
      ]),
      2025,
      {
        at: words(
          'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 ',
          {
            agri: 'A01 A02 A03,',
            mfg_metal: 'C24 C25 C28 C33,',
            construction: 'F41 F42 F43,',
            wholesale: 'G46,',
            retail: 'G45 G47,',
            logistics: 'H52 H53,',
            hotels: 'I55,',
            food_service: 'I56,',
            info_comms: 'J58 J59 J60 J61 J62 J63,',
            banking: 'K64 K66,',
            insurance: 'K65,',
            real_estate: 'L68,',
            legal_account: 'M69,',
            prof_other: 'M70 M71 M72 M73 M74 M75,',
            education: 'P85,',
            health: 'Q86,',
            social_care: 'Q87 Q88,',
            arts_sport: 'R90 R91 R92 R93,',
            personal_household: 'S94 S95 S96 T97,',
          },
          ' 2025',
        ),
      },
    ),
    listIlostatStatusKindStatusByRest.of(
      row(columns155)([0.05426, 0.09089, 0.1178, 0.0353, 0.01374, 0.1419, 0.1057]),
      2025,
      {
        at: {
          mining:
            'EMP_TEMP_SEX_STE_ECO_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 B, 2025',
          mfg_food:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 C10 C11 C12, 2025',
          mfg_light:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 C13 C14 C15 C16 C17 C18 C31 C32, 2025',
          mfg_process:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 C19 C20 C21 C22 C23, 2025',
          mfg_elec_veh:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 C26 C27 C29 C30, 2025',
          transport:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 H49 H50 H51, 2025',
          admin_support:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 N77 N78 N79 N80 N81 N82, 2025',
        },
      },
    ),
    listIlostatStatusKindStatusByRest.of({ utilities: 0.03385 }, 2024, {
      at: 'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 D35 E36 E37 E38 E39, 2024',
    }),
    listEurostatNamaEmp.of({ public_admin: 0 }, 2025, {
      note: 'Employment and pay both cover public administration and international bodies. The domestic accounts count 323,950 people at work and 323,950 employees in 2025. They report 0 people working for themselves. These figures are provisional. The labour survey gives 0.31% for O84 + U99 in 2025. It uses a different way of counting workers.',
    }),
  ),
  PSE: joined(
    listIlostatStatusKind.of(
      row(columns156)([
        0.7356, 0.1079, 0.3946, 0.3217, 0.4034, 0.5349, 0.2437, 0.2905, 0.4687, 0.5829, 0.04277,
        0.1368, 0.307,
      ]),
      2025,
      {
        at: {
          agri: 'EMP_TEMP_SEX_STE_ECO_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 A, 2025',
          mining:
            'EMP_TEMP_SEX_STE_ECO_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 B, 2025',
          mfg_metal:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 C24 C25 C28 C33, 2025',
          construction:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 F41 F42 F43, 2025',
          wholesale:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 G46, 2025',
          retail:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 G45 G47, 2025',
          logistics:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 H52 H53, 2025',
          food_service:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 I56, 2025',
          real_estate:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 L68, 2025',
          legal_account:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 M69, 2025',
          education:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 P85, 2025',
          health:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 Q86, 2025',
          arts_sport:
            'EMP_TEMP_SEX_STE_ECO_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 R, 2025',
        },
      },
    ),
    listIlostatStatusKindStatusByRest.of({ mfg_food: 0.2177 }, 2024),
    listIlostatStatusKindStatusByRest.of(
      row(columns157)([
        0.3629, 0.3502, 0.1481, 0.08465, 0.01726, 0.1055, 0.004354, 0.08082, 0.7208,
      ]),
      2025,
      {
        at: {
          mfg_light:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 C13 C14 C15 C16 C17 C18 C31 C32, 2025',
          mfg_process:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 C19 C20 C21 C22 C23, 2025',
          utilities:
            'EMP_TEMP_SEX_STE_ECO_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 D E, 2025',
          hotels:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 I55, 2025',
          banking:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 K64 K66, 2025',
          insurance:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 K65, 2025',
          public_admin:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 O84 U99, 2025',
          social_care:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 Q87 Q88, 2025',
          personal_household:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 S94 S95 S96 T97, 2025',
        },
      },
    ),
    listIlostatStatusKindStatusByRest.of({ info_comms: 0.1303 }, 2022, {
      at: 'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 J58 J59 J60 J61 J62 J63, 2022',
    }),
    listIlostatStatusKindStatusByRest.of({ admin_support: 0.2973 }, 2016, {
      at: 'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 N77 N78 N79 N80 N81 N82, 2016',
    }),
  ),
  RWA: joined(
    listIlostatStatusKind.of(
      row(columns158)([
        0.3411, 0.2201, 0.05216, 0.6251, 0.8729, 0.0404, 0.7179, 0.7741, 0.3389, 0.06086, 0.02367,
        0.06071, 0.2901,
      ]),
      2024,
      {
        at: {
          agri: 'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 A01 A02 A03, 2024',
          mining:
            'EMP_TEMP_SEX_STE_ECO_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 B, 2024',
          construction:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 F41 F42 F43, 2024',
          wholesale:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 G46, 2024',
          retail:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 G45 G47, 2024',
          hotels:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 I55, 2024',
          food_service:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 I56, 2024',
          real_estate:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 L68, 2024',
          legal_account:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 M69, 2024',
          admin_support:
            'EMP_TEMP_SEX_STE_ECO_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 N, 2024',
          education:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 P85, 2024',
          health:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 Q86, 2024',
          personal_household:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 S94 S95 S96 T97, 2024',
        },
      },
    ),
    listIlostatStatusKindStatusByRest.of({ mfg_light: 0.7336 }, 2023, {
      at: 'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 C13 C14 C15 C16 C17 C18 C31 C32, 2023',
    }),
    listIlostatStatusKindStatusByRest.of(
      row(columns159)([0.143, 0.6845, 0.6745, 0.1227, 0.5001, 0.003199, 0]),
      2024,
      {
        at: {
          utilities:
            'EMP_TEMP_SEX_STE_ECO_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 D E, 2024',
          transport:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 H49 H50 H51, 2024',
          banking:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 K64 K66, 2024',
          insurance:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 K65, 2024',
          prof_other:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 M70 M71 M72 M73 M74 M75, 2024',
          public_admin:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 O84 U99, 2024',
          social_care:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 Q87 Q88, 2024',
        },
      },
    ),
    listIlostatStatusKindStatusByRest.of({ logistics: 0.1949, info_comms: 0.3104 }, 2018, {
      at: words(
        'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 ',
        { logistics: 'H52 H53,', info_comms: 'J58 J59 J60 J61 J62 J63,' },
        ' 2018',
      ),
    }),
    listIlostatStatusKindStatusByRest.of({ arts_sport: 0.332 }, 2022, {
      at: 'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 R90 R91 R92 R93, 2022',
    }),
  ),
  SDN: joined(
    listIlostatStatusKindStatusByRest.of(
      row(columns160)([
        0.7257, 0.07018, 0.1807, 0.653, 0.01078, 0.01262, 0, 0.02958, 0.07329, 0.3741,
      ]),
      2022,
      {
        at: {
          agri: 'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 A01 A02 A03, 2022',
          utilities:
            'EMP_TEMP_SEX_STE_ECO_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 D E, 2022',
          construction:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 F41 F42 F43, 2022',
          info_comms:
            'EMP_TEMP_SEX_STE_ECO_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 J, 2022',
          banking:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 K64 K66, 2022',
          legal_account:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 M69, 2022',
          public_admin:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 O84 U99, 2022',
          education:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 P85, 2022',
          health:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 Q86, 2022',
          personal_household:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 S94 S95 S96 T97 T98, 2022',
        },
      },
    ),
    listIlostatStatusKind.of(
      row(columns161)([0.1044, 0.5712, 0.6107, 0.1048, 0.4269, 0.6047, 0.03578]),
      2022,
      {
        at: {
          mining:
            'EMP_TEMP_SEX_STE_ECO_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 B, 2022',
          wholesale:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 G46, 2022',
          retail:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 G45 G47, 2022',
          hotels:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 I55, 2022',
          food_service:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 I56, 2022',
          real_estate:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 L68, 2022',
          admin_support:
            'EMP_TEMP_SEX_STE_ECO_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 N, 2022',
        },
      },
    ),
  ),
  SEN: joined(
    listIlostatStatusKind.of(
      row(columns162)([
        0.8251, 0.2337, 0.408, 0.809, 0.8792, 0.2909, 0.07882, 0.7713, 0.2007, 0.0781, 0.3484,
        0.08376, 0.1628, 0.09406, 0.4509,
      ]),
      2025,
      {
        at: {
          agri: 'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 A01 A02 A03, 2025',
          utilities:
            'EMP_TEMP_SEX_STE_ECO_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 D E, 2025',
          construction:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 F41 F42 F43, 2025',
          wholesale:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 G46, 2025',
          retail:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 G45 G47, 2025',
          logistics:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 H52 H53, 2025',
          hotels:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 I55, 2025',
          food_service:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 I56, 2025',
          info_comms:
            'EMP_TEMP_SEX_STE_ECO_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 J, 2025',
          banking:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 K64 K66, 2025',
          real_estate:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 L68, 2025',
          admin_support:
            'EMP_TEMP_SEX_STE_ECO_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 N, 2025',
          education:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 P85, 2025',
          health:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 Q86, 2025',
          personal_household:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 S94 S95 S96 T97 T98, 2025',
        },
      },
    ),
    listIlostatStatusKindStatusByRest.of(
      row(columns163)([0.2359, 0.6268, 0.4521, 0.5094, 0, 0, 0.06618, 0.8193]),
      2025,
      {
        at: {
          mining:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 B05 B06 B07 B08 B09, 2025',
          mfg_food:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 C10 C11 C12, 2025',
          mfg_light:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 C13 C14 C15 C16 C17 C18 C31 C32, 2025',
          transport:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 H49 H50 H51, 2025',
          insurance:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 K65, 2025',
          legal_account:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 M69, 2025',
          social_care:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 Q87 Q88, 2025',
          arts_sport:
            'EMP_TEMP_SEX_STE_ECO_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 R, 2025',
        },
      },
    ),
    listIlostatStatusKindStatusByRest.of({ mfg_metal: 0.464 }, 2019, {
      at: 'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 C24 C25 C28 C33, 2019',
    }),
    listIlostatStatusKindStatusByRest.of({ mfg_elec_veh: 0.7789 }, 2023, {
      at: 'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 C26 C27 C29 C30, 2023',
    }),
  ),
  SGP: joined(
    listIlostatStatusKindStatusByRest.of(
      row(columns164)([
        0.1764, 0, 0.02889, 0.02494, 0.01488, 0.4763, 0.00357, 0.1265, 0.06198, 0, 0.01907, 0.07792,
      ]),
      2025,
      {
        at: {
          agri: 'EMP_TEMP_SEX_STE_ECO_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 A, 2025',
          mining:
            'EMP_TEMP_SEX_STE_ECO_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 B, 2025',
          mfg_process:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 C19 C20 C21 C22 C23, 2025',
          mfg_elec_veh:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 C26 C27 C29 C30, 2025',
          utilities:
            'EMP_TEMP_SEX_STE_ECO_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 D E, 2025',
          transport:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 H49 H50 H51, 2025',
          hotels:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 I55, 2025',
          prof_other:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 M70 M71 M72 M73 M74 M75, 2025',
          admin_support:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 N77 N78 N79 N80 N81 N82, 2025',
          public_admin:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 O84 U99, 2025',
          social_care:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 Q87 Q88, 2025',
          arts_sport:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 R90 R91 R92 R93, 2025',
        },
      },
    ),
    listIlostatStatusKind.of(
      row(columns165)([
        0.1391, 0.08249, 0.178, 0.1338, 0.08944, 0.06699, 0.358, 0.3447, 0.09663, 0.1364, 0.0395,
        0.1429,
      ]),
      2025,
      {
        at: words(
          'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 ',
          {
            construction: 'F41 F42 F43,',
            wholesale: 'G46,',
            logistics: 'H52 H53,',
            food_service: 'I56,',
            info_comms: 'J58 J59 J60 J61 J62 J63,',
            banking: 'K64 K66,',
            insurance: 'K65,',
            real_estate: 'L68,',
            legal_account: 'M69,',
            education: 'P85,',
            health: 'Q86,',
            personal_household: 'S94 S95 S96,',
          },
          ' 2025',
        ),
      },
    ),
  ),
  SLE: joined(
    listIlostatStatusKind.of(
      row(columns166)([
        0.9912, 0.608, 0.4334, 0.8044, 0.9842, 0.8205, 0.3973, 0.04044, 0.01799, 0.1363, 0.5643,
      ]),
      2018,
      {
        at: {
          agri: 'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 A01 A02 A03, 2018',
          mining:
            'EMP_TEMP_SEX_STE_ECO_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 B, 2018',
          construction:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 F41 F42 F43, 2018',
          wholesale:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 G46, 2018',
          retail:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 G45 G47, 2018',
          food_service:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 I56, 2018',
          info_comms:
            'EMP_TEMP_SEX_STE_ECO_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 J, 2018',
          admin_support:
            'EMP_TEMP_SEX_STE_ECO_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 N, 2018',
          education:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 P85, 2018',
          health:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 Q86, 2018',
          arts_sport:
            'EMP_TEMP_SEX_STE_ECO_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 R, 2018',
        },
      },
    ),
    listIlostatStatusKindStatusByRest.of(
      row(columns167)([0.2323, 0, 0, 0.0498, 0.0245, 0.08294, 0.5401]),
      2018,
      {
        at: {
          utilities:
            'EMP_TEMP_SEX_STE_ECO_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 D E, 2018',
          hotels:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 I55, 2018',
          insurance:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 K65, 2018',
          legal_account:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 M69, 2018',
          public_admin:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 O84 U99, 2018',
          social_care:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 Q87 Q88, 2018',
          personal_household:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 S94 S95 S96 T97, 2018',
        },
      },
    ),
  ),
  SLV: joined(
    listIlostatStatusKind.of(
      row(columns168)([
        0.5583, 0.2565, 0.5788, 0.2941, 0.4475, 0.2949, 0.3484, 0.004396, 0.02941, 0.1101, 0.272,
      ]),
      2025,
      {
        at: words(
          'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 ',
          {
            agri: 'A01 A02 A03,',
            wholesale: 'G46,',
            retail: 'G45 G47,',
            logistics: 'H52 H53,',
            food_service: 'I56,',
            real_estate: 'L68,',
            legal_account: 'M69,',
            public_admin: 'O84,',
            education: 'P85,',
            health: 'Q86,',
            personal_household: 'S94 S95 S96 T97,',
          },
          ' 2025',
        ),
      },
    ),
    listIlostatStatusKindStatusByRest.of(
      row(columns169)([
        0.1974, 0.2772, 0.2958, 0.1083, 0.1686, 0.482, 0.02116, 0.1378, 0.02358, 0.05551, 0.398,
        0.0492, 0.04158, 0.3452,
      ]),
      2025,
      {
        at: {
          mining:
            'EMP_TEMP_SEX_STE_ECO_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 B, 2025',
          mfg_light:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 C13 C14 C15 C16 C17 C18 C31 C32, 2025',
          mfg_metal:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 C24 C25 C28 C33, 2025',
          utilities:
            'EMP_TEMP_SEX_STE_ECO_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 D E, 2025',
          construction:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 F41 F42 F43, 2025',
          transport:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 H49 H50 H51, 2025',
          hotels:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 I55, 2025',
          info_comms:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 J58 J59 J60 J61 J62 J63, 2025',
          banking:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 K64 K66, 2025',
          insurance:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 K65, 2025',
          prof_other:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 M70 M71 M72 M73 M74 M75, 2025',
          admin_support:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 N77 N78 N79 N80 N81 N82, 2025',
          social_care:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 Q87 Q88, 2025',
          arts_sport:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 R90 R91 R92 R93, 2025',
        },
      },
    ),
    listIlostatStatusKindStatusByRest.of({ mfg_food: 0.4885 }, 2024),
    listIlostatStatusKindStatusByRest.of({ mfg_elec_veh: 0 }, 2021, {
      at: 'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 C26 C27 C29 C30, 2021',
    }),
  ),
  SOM: joined(
    listIlostatStatusKindStatusByRest.of(
      row(columns170)([0.7473, 0.6233, 0.0761, 0.1417, 0.06783, 0.08186, 0.4136, 0.314, 0.5505]),
      2019,
      {
        at: {
          agri: 'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 A01 A02 A03, 2019',
          mfg_food:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 C10 C11 C12, 2019',
          utilities:
            'EMP_TEMP_SEX_STE_ECO_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 D E, 2019',
          construction:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 F41 F42 F43, 2019',
          info_comms:
            'EMP_TEMP_SEX_STE_ECO_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 J, 2019',
          legal_account:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 M69, 2019',
          admin_support:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 N77 N78 N79 N80 N81 N82, 2019',
          social_care:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 Q87 Q88, 2019',
          personal_household:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 S94 S95 S96 T97 T98, 2019',
        },
      },
    ),
    listIlostatStatusKind.of(
      row(columns171)([0.5691, 0.677, 0.7202, 0.3471, 0.695, 0.8293, 0.2038, 0.2302, 0.1928]),
      2019,
      {
        at: {
          mining:
            'EMP_TEMP_SEX_STE_ECO_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 B, 2019',
          wholesale:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 G46, 2019',
          retail:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 G45 G47, 2019',
          hotels:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 I55, 2019',
          food_service:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 I56, 2019',
          real_estate:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 L68, 2019',
          education:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 P85, 2019',
          health:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 Q86, 2019',
          arts_sport:
            'EMP_TEMP_SEX_STE_ECO_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 R, 2019',
        },
      },
    ),
  ),
  SRB: joined(
    listIlostatStatusKind.of(
      row(columns172)([
        0.8671, 0.1117, 0.2809, 0.1025, 0.2019, 0.03495, 0.1555, 0.1841, 0.0489, 0.229, 0.3918,
        0.02702, 0.03833,
      ]),
      2019,
      {
        at: words(
          'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 ',
          {
            agri: 'A01 A02 A03,',
            mfg_light: 'C13 C14 C15 C16 C17 C18 C31 C32,',
            construction: 'F41 F42 F43,',
            wholesale: 'G46,',
            retail: 'G45 G47,',
            hotels: 'I55,',
            food_service: 'I56,',
            info_comms: 'J58 J59 J60 J61 J62 J63,',
            banking: 'K64 K66,',
            real_estate: 'L68,',
            legal_account: 'M69,',
            education: 'P85,',
            health: 'Q86,',
          },
          ' 2019',
        ),
      },
    ),
    listIlostatStatusKindStatusByRest.of(
      row(columns173)([
        0.002718, 0.07129, 0.05829, 0.1275, 0.01332, 0.1742, 0.02868, 0.01717, 0.2866, 0.1186,
        0.02614, 0.2187, 0.7851,
      ]),
      2019,
      {
        at: words(
          'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 ',
          {
            mining: 'B05 B06 B07 B08 B09,',
            mfg_food: 'C10 C11 C12,',
            mfg_process: 'C19 C20 C21 C22 C23,',
            mfg_metal: 'C24 C25 C28 C33,',
            mfg_elec_veh: 'C26 C27 C29 C30,',
            transport: 'H49 H50 H51,',
            logistics: 'H52 H53,',
            insurance: 'K65,',
            prof_other: 'M70 M71 M72 M73 M74 M75,',
            admin_support: 'N77 N78 N79 N80 N81 N82,',
            social_care: 'Q87 Q88,',
            arts_sport: 'R90 R91 R92 R93,',
            personal_household: 'S94 S95 S96 T97 T98,',
          },
          ' 2019',
        ),
      },
    ),
    listIlostatStatusKindStatusByRest.of({ utilities: 0.07533 }, 2018, {
      at: 'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 D35 E36 E37 E38 E39, 2018',
    }),
    listEurostatNamaEmp.of({ public_admin: 0 }, 2025, {
      note: 'Employment and pay both cover public administration and international bodies. The domestic accounts count 159,410 people at work and 159,410 employees in 2025. They report 0 people working for themselves. These figures are provisional. The labour survey gives 0.00% for O84 + U99 in 2019. It uses a different way of counting workers.',
    }),
  ),
  SUR: joined(
    listIlostatStatusKind.of({ agri: 0.4805, mining: 0.1761, admin_support: 0.1412 }, 2022, {
      at: words(
        'EMP_TEMP_SEX_STE_ECO_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 ',
        { agri: 'A,', mining: 'B,', admin_support: 'N,' },
        ' 2022',
      ),
    }),
    listIlostatStatusKindStatusByRest.of(
      row(columns174)([
        0.05218, 0.1352, 0.2242, 0.3649, 0.03443, 0.1443, 0.00355, 0.1005, 0.09414, 0.1756,
      ]),
      2016,
      {
        at: {
          mfg_process:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 C19 C20 C21 C22 C23, 2016',
          utilities:
            'EMP_TEMP_SEX_STE_ECO_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 D E, 2016',
          construction:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 F41 F42 F43, 2016',
          hotels:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 I55, 2016',
          banking:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 K64 K66, 2016',
          legal_account:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 M69, 2016',
          public_admin:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 O84, 2016',
          health:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 Q86, 2016',
          social_care:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 Q87 Q88, 2016',
          arts_sport:
            'EMP_TEMP_SEX_STE_ECO_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 R, 2016',
        },
      },
    ),
    listIlostatStatusKind.of(
      row(columns175)([0.2026, 0.3868, 0.2375, 0.1836, 0.04486, 0.393]),
      2016,
      {
        at: {
          wholesale:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 G46, 2016',
          retail:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 G45 G47, 2016',
          food_service:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 I56, 2016',
          info_comms:
            'EMP_TEMP_SEX_STE_ECO_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 J, 2016',
          education:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 P85, 2016',
          personal_household:
            'EMP_TEMP_SEX_STE_ECO_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 S T, 2016',
        },
      },
    ),
  ),
  SVK: joined(
    listIlostatStatusKind.of(
      row(columns176)([
        0.21, 0.08824, 0.1364, 0.4359, 0.171, 0.128, 0.0664, 0.1072, 0.1281, 0.1853, 0.1375, 0.1335,
        0.3908, 0.2985, 0.3933, 0.223, 0.01946, 0.06931, 0.1201, 0.5392,
      ]),
      2024,
      {
        at: {
          agri: 'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 A01 A02 A03, 2024',
          mining:
            'EMP_TEMP_SEX_STE_ECO_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 B, 2024',
          mfg_metal:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 C24 C25 C28 C33, 2024',
          construction:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 F41 F42 F43, 2024',
          wholesale:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 G46, 2024',
          retail:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 G45 G47, 2024',
          logistics:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 H52 H53, 2024',
          hotels:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 I55, 2024',
          food_service:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 I56, 2024',
          info_comms:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 J58 J59 J60 J61 J62 J63, 2024',
          banking:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 K64 K66, 2024',
          insurance:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 K65, 2024',
          real_estate:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 L68, 2024',
          legal_account:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 M69, 2024',
          prof_other:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 M70 M71 M72 M73 M74 M75, 2024',
          admin_support:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 N77 N78 N79 N80 N81 N82, 2024',
          education:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 P85, 2024',
          health:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 Q86, 2024',
          social_care:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 Q87 Q88, 2024',
          personal_household:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 S94 S95 S96 T97, 2024',
        },
      },
    ),
    listIlostatStatusKindStatusByRest.of(
      row(columns177)([0.1649, 0.08124, 0.02301, 0.1143, 0.08943, 0.2158]),
      2024,
      {
        at: words(
          'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 ',
          {
            mfg_light: 'C13 C14 C15 C16 C17 C18 C31 C32,',
            mfg_process: 'C19 C20 C21 C22 C23,',
            mfg_elec_veh: 'C26 C27 C29 C30,',
            utilities: 'D35 E36 E37 E38 E39,',
            transport: 'H49 H50 H51,',
            arts_sport: 'R90 R91 R92 R93,',
          },
          ' 2024',
        ),
      },
    ),
    listEurostatNamaEmp.of({ public_admin: 0 }, 2025, {
      note: 'Employment and pay both cover public administration and international bodies. The domestic accounts count 170,120 people at work and 170,120 employees in 2025. They report 0 people working for themselves. The labour survey gives 0.00% for O84 + U99 in 2024. It uses a different way of counting workers.',
    }),
  ),
  SWZ: joined(
    listIlostatStatusKind.of(
      row(columns178)([0.4745, 0.2954, 0.358, 0.6561, 0.4846, 0.3202, 0.107, 0.08795, 0.1407]),
      2025,
      {
        at: {
          agri: 'EMP_TEMP_SEX_STE_ECO_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 A, 2025',
          mining:
            'EMP_TEMP_SEX_STE_ECO_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 B, 2025',
          construction:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 F41 F42 F43, 2025',
          retail:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 G45 G47, 2025',
          food_service:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 I56, 2025',
          admin_support:
            'EMP_TEMP_SEX_STE_ECO_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 N, 2025',
          public_admin:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 O84, 2025, survey BA:1672',
          education:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 P85, 2025',
          health:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 Q86, 2025',
        },
        note: {
          public_admin:
            'Public administration alone (O84) accounts for 10.70% working for themselves. The survey supplies no usable count for international bodies (U99). These totals cannot identify how individual contractors were classified.',
          rest: '',
        },
      },
    ),
    listIlostatStatusKindStatusByRest.of({ utilities: 0.08602 }, 2016, {
      at: 'EMP_TEMP_SEX_STE_ECO_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 D E, 2016',
    }),
    listIlostatStatusKindStatusByRest.of(
      row(columns179)([0.1911, 0.2377, 0.04822, 0.2007, 0.2263, 0.2045, 0.1161, 0.5281]),
      2025,
      {
        at: {
          wholesale:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 G46, 2025',
          hotels:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 I55, 2025',
          info_comms:
            'EMP_TEMP_SEX_STE_ECO_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 J, 2025',
          real_estate:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 L68, 2025',
          legal_account:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 M69, 2025',
          social_care:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 Q87 Q88, 2025',
          arts_sport:
            'EMP_TEMP_SEX_STE_ECO_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 R, 2025',
          personal_household:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 S94 S95 S96, 2025',
        },
      },
    ),
    listIlostatStatusKindStatusByRest.of({ banking: 0.3831 }, 2023, {
      at: 'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 K64 K66, 2023',
    }),
    listIlostatStatusKindStatusByRest.of({ insurance: 0 }, 2021, {
      at: 'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 K65, 2021',
    }),
  ),
  TCD: joined(
    listIlostatStatusKindStatusByRest.of(
      row(columns180)([0.9777, 0.09262, 0.4988, 0.3022, 0.123, 0.006468, 0.002401]),
      2022,
      {
        at: {
          agri: 'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 A01 A02 A03, 2022',
          utilities:
            'EMP_TEMP_SEX_STE_ECO_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 D E, 2022',
          construction:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 F41 F42 F43, 2022',
          info_comms:
            'EMP_TEMP_SEX_STE_ECO_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 J, 2022',
          legal_account:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 M69, 2022',
          admin_support:
            'EMP_TEMP_SEX_STE_ECO_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 N, 2022',
          public_admin:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 O84, 2022',
        },
      },
    ),
    listIlostatStatusKind.of(
      row(columns181)([0.6152, 0.8454, 0.9123, 0.7292, 0.6471, 0.107, 0.2309, 0.5722, 0.6026]),
      2022,
      {
        at: {
          mining:
            'EMP_TEMP_SEX_STE_ECO_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 B, 2022',
          wholesale:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 G46, 2022',
          retail:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 G45 G47, 2022',
          food_service:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 I56, 2022',
          real_estate:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 L68, 2022',
          education:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 P85, 2022',
          health:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 Q86, 2022',
          arts_sport:
            'EMP_TEMP_SEX_STE_ECO_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 R, 2022',
          personal_household:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 S94 S95 S96 T97 T98, 2022',
        },
      },
    ),
    listIlostatStatusKindStatusByRest.of({ banking: 0 }, 2018, {
      at: 'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 K64 K66, 2018',
    }),
  ),
  TGO: joined(
    listIlostatStatusKindStatusByRest.of(
      row(columns182)([
        0.9715, 0.8764, 0.5373, 0.4349, 0, 0.04125, 0.1187, 0.01209, 0, 0.009067, 0.1463, 0.532,
      ]),
      2022,
      {
        at: {
          agri: 'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 A01 A02 A03, 2022',
          mining:
            'EMP_TEMP_SEX_STE_ECO_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 B, 2022',
          utilities:
            'EMP_TEMP_SEX_STE_ECO_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 D E, 2022',
          transport:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 H49 H50 H51, 2022',
          hotels:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 I55, 2022',
          banking:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 K64 K66, 2022',
          legal_account:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 M69, 2022',
          admin_support:
            'EMP_TEMP_SEX_STE_ECO_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 N, 2022',
          public_admin:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 O84, 2022',
          education:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 P85, 2022',
          social_care:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 Q87 Q88, 2022',
          personal_household:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 S94 S95 S96 T97 T98, 2022',
        },
      },
    ),
    listIlostatStatusKind.of(
      row(columns183)([0.516, 0.7016, 0.8976, 0.7155, 0.095, 0.3161, 0.2406, 0.5354]),
      2022,
      {
        at: {
          construction:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 F41 F42 F43, 2022',
          wholesale:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 G46, 2022',
          retail:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 G45 G47, 2022',
          food_service:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 I56, 2022',
          info_comms:
            'EMP_TEMP_SEX_STE_ECO_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 J, 2022',
          real_estate:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 L68, 2022',
          health:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 Q86, 2022',
          arts_sport:
            'EMP_TEMP_SEX_STE_ECO_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 R, 2022',
        },
      },
    ),
    listIlostatStatusKindStatusByRest.of({ logistics: 0.2882 }, 2017, {
      at: 'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 H52 H53, 2017',
    }),
  ),
  THA: joined(
    listIlostatStatusKind.of(
      row(columns184)([
        0.919, 0.2797, 0.2911, 0.1292, 0.01154, 0.3073, 0.3425, 0.5689, 0.0549, 0.07356, 0.6972,
        0.09681, 0.04534, 0.07953, 0.2605, 0.1881, 0.1473, 0.02886, 0.0301,
      ]),
      2025,
      {
        at: words(
          'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 ',
          {
            agri: 'A01 A02 A03,',
            mfg_food: 'C10 C11 C12,',
            mfg_light: 'C13 C14 C15 C16 C17 C18 C31 C32,',
            mfg_metal: 'C24 C25 C28 C33,',
            mfg_elec_veh: 'C26 C27 C29 C30,',
            construction: 'F41 F42 F43,',
            wholesale: 'G46,',
            retail: 'G45 G47,',
            logistics: 'H52 H53,',
            hotels: 'I55,',
            food_service: 'I56,',
            info_comms: 'J58 J59 J60 J61 J62 J63,',
            banking: 'K64 K66,',
            insurance: 'K65,',
            real_estate: 'L68,',
            legal_account: 'M69,',
            admin_support: 'N77 N78 N79 N80 N81 N82,',
            education: 'P85,',
            health: 'Q86,',
          },
          ' 2025',
        ),
      },
    ),
    listIlostatStatusKindStatusByRest.of(
      row(columns185)([0.05124, 0.05576, 0.04498, 0.6401, 0.2559, 0, 0.198, 0.5348, 0.5359]),
      2025,
      {
        at: {
          mining:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 B05 B06 B07 B08 B09, 2025',
          mfg_process:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 C19 C20 C21 C22 C23, 2025',
          utilities:
            'EMP_TEMP_SEX_STE_ECO_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 D E, 2025',
          transport:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 H49 H50 H51, 2025',
          prof_other:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 M70 M71 M72 M73 M74 M75, 2025',
          public_admin:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 O84 U99, 2025',
          social_care:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 Q87 Q88, 2025',
          arts_sport:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 R90 R91 R92 R93, 2025',
          personal_household:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 S94 S95 S96 T97, 2025',
        },
      },
    ),
  ),
  TJK: joined(
    listIlostatStatusKind.of(
      row(columns186)([0.7013, 0.4809, 0.6733, 0.3767, 0.1561, 0.16, 0.04152, 0.05143]),
      2016,
      {
        at: {
          agri: 'EMP_TEMP_SEX_STE_ECO_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 A, 2016',
          wholesale:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 G46, 2016',
          retail:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 G45 G47, 2016',
          food_service:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 I56, 2016',
          info_comms:
            'EMP_TEMP_SEX_STE_ECO_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 J, 2016',
          admin_support:
            'EMP_TEMP_SEX_STE_ECO_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 N, 2016',
          education:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 P85, 2016',
          health:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 Q86, 2016',
        },
      },
    ),
    listIlostatStatusKindStatusByRest.of(
      row(columns187)([0.2028, 0.07153, 0.3462, 0.205, 0.3986, 0.1191, 0.3358]),
      2016,
      {
        at: {
          mining:
            'EMP_TEMP_SEX_STE_ECO_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 B, 2016',
          utilities:
            'EMP_TEMP_SEX_STE_ECO_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 D E, 2016',
          construction:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 F41 F42 F43, 2016',
          hotels:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 I55, 2016',
          legal_account:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 M69, 2016',
          arts_sport:
            'EMP_TEMP_SEX_STE_ECO_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 R, 2016',
          personal_household:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 S94 S95 S96 T97 T98, 2016',
        },
      },
    ),
  ),
  TLS: joined(
    listIlostatStatusKind.of(
      row(columns188)([
        0.9342, 0.7645, 0.4492, 0.5608, 0.8356, 0.8769, 0.1523, 0.5704, 0.09808, 0.3736, 0.06593,
        0.7585, 0.3891, 0.2105, 0.1225, 0.7809,
      ]),
      2022,
      {
        at: {
          agri: 'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 A01 A02 A03, 2022',
          mining:
            'EMP_TEMP_SEX_STE_ECO_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 B, 2022',
          utilities:
            'EMP_TEMP_SEX_STE_ECO_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 D E, 2022',
          construction:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 F41 F42 F43, 2022',
          wholesale:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 G46, 2022',
          retail:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 G45 G47, 2022',
          hotels:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 I55, 2022',
          food_service:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 I56, 2022',
          info_comms:
            'EMP_TEMP_SEX_STE_ECO_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 J, 2022',
          insurance:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 K65, 2022',
          legal_account:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 M69, 2022',
          admin_support:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 N77 N78 N79 N80 N81 N82, 2022',
          public_admin:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 O84 U99, 2022, survey AA:7002',
          education:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 P85, 2022',
          health:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 Q86, 2022',
          personal_household:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 S94 S95 S96 T97 T98, 2022',
        },
        note: {
          public_admin:
            'Public administration alone (O84) accounts for 38.97% working for themselves. Including international bodies (U99) adds 63 workers, of whom 5 work for themselves (flagged U). This gives 38.91% for both groups. These totals cannot identify how individual contractors were classified.',
          rest: '',
        },
      },
    ),
    listIlostatStatusKindStatusByRest.of(
      { logistics: 0.1006, banking: 0.2528, social_care: 0.102, arts_sport: 0.685 },
      2022,
      {
        at: words(
          'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 ',
          {
            logistics: 'H52 H53,',
            banking: 'K64 K66,',
            social_care: 'Q87 Q88,',
            arts_sport: 'R90 R91 R92 R93,',
          },
          ' 2022',
        ),
      },
    ),
    listIlostatStatusKindStatusByRest.of({ prof_other: 0.06521 }, 2015, {
      at: 'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 M70 M71 M72 M73 M74 M75, 2015',
    }),
  ),
  TON: joined(
    listIlostatStatusKind.of(
      { agri: 0.7162, retail: 0.5899, food_service: 0.2406, admin_support: 0.255 },
      2025,
      {
        at: {
          agri: 'EMP_TEMP_SEX_STE_ECO_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 A, 2025',
          retail:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 G45 G47, 2025',
          food_service:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 I56, 2025',
          admin_support:
            'EMP_TEMP_SEX_STE_ECO_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 N, 2025',
        },
      },
    ),
    listIlostatStatusKindStatusByRest.of(
      row(columns189)([
        0, 0, 0.1423, 0.03448, 0.224, 0.1172, 0.05929, 0.2138, 0, 0.005841, 0, 0.09302, 0.3006,
        0.1718,
      ]),
      2025,
      {
        at: {
          mining:
            'EMP_TEMP_SEX_STE_ECO_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 B, 2025',
          utilities:
            'EMP_TEMP_SEX_STE_ECO_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 D E, 2025',
          construction:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 F41 F42 F43, 2025',
          wholesale:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 G46, 2025',
          transport:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 H49 H50 H51, 2025',
          hotels:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 I55, 2025',
          info_comms:
            'EMP_TEMP_SEX_STE_ECO_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 J, 2025',
          banking:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 K64 K66, 2025',
          public_admin:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 O84, 2025',
          education:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 P85, 2025',
          health:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 Q86, 2025',
          social_care:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 Q87 Q88, 2025',
          arts_sport:
            'EMP_TEMP_SEX_STE_ECO_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 R, 2025',
          personal_household:
            'EMP_TEMP_SEX_STE_ECO_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 S T, 2025',
        },
      },
    ),
    listIlostatStatusKindStatusByRest.of({ legal_account: 0.2 }, 2021, {
      at: 'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 M69, 2021',
    }),
  ),
  TUN: joined(
    listIlostatStatusKind.of(
      row(columns190)([
        0.3868, 0.101, 0.2351, 0.4937, 0.1944, 0.2324, 0.1974, 0.05309, 0.05895, 0.1482,
      ]),
      2021,
      {
        at: {
          agri: 'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 A01 A02 A03, 2021',
          construction:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 F41 F42 F43, 2021',
          wholesale:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 G46, 2021',
          retail:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 G45 G47, 2021',
          food_service:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 I56, 2021',
          real_estate:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 L68, 2021',
          legal_account:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 M69, 2021',
          education:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 P85, 2021',
          health:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 Q86, 2021',
          arts_sport:
            'EMP_TEMP_SEX_STE_ECO_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 R, 2021',
        },
      },
    ),
    listIlostatStatusKindStatusByRest.of({ mining: 0.03196, prof_other: 0.3604 }, 2019, {
      at: words(
        'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 ',
        { mining: 'B05 B06 B07 B08 B09,', prof_other: 'M70 M71 M72 M73 M74 M75,' },
        ' 2019',
      ),
    }),
    listIlostatStatusKindStatusByRest.of(
      row(columns191)([
        0.1543, 0.1632, 0.05679, 0.2296, 0.01534, 0.1383, 0.3235, 0.08592, 0.01226, 0.08508,
        0.04453, 0.03319, 0.05541, 0.008045, 0.09552, 0.2911,
      ]),
      2021,
      {
        at: words(
          'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 ',
          {
            mfg_food: 'C10 C11 C12,',
            mfg_light: 'C13 C14 C15 C16 C17 C18 C31 C32,',
            mfg_process: 'C19 C20 C21 C22 C23,',
            mfg_metal: 'C24 C25 C28 C33,',
            mfg_elec_veh: 'C26 C27 C29 C30,',
            utilities: 'D35 E36 E37 E38 E39,',
            transport: 'H49 H50 H51,',
            logistics: 'H52 H53,',
            hotels: 'I55,',
            info_comms: 'J58 J59 J60 J61 J62 J63,',
            banking: 'K64 K66,',
            insurance: 'K65,',
            admin_support: 'N77 N78 N79 N80 N81 N82,',
            public_admin: 'O84 U99,',
            social_care: 'Q87 Q88,',
            personal_household: 'S94 S95 S96 T97 T98,',
          },
          ' 2021',
        ),
      },
    ),
  ),
  TUR: joined(
    listIlostatStatusKind.of(
      row(columns192)([
        0.8723, 0.1984, 0.1382, 0.05027, 0.2219, 0.2857, 0.3739, 0.2138, 0.0591, 0.2485, 0.2028,
        0.06696, 0.182, 0.2903, 0.4757, 0.2484, 0.1628, 0.03329, 0.04055, 0.01085,
      ]),
      2025,
      {
        at: words(
          'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 ',
          {
            agri: 'A01 A02 A03,',
            mfg_light: 'C13 C14 C15 C16 C17 C18 C31 C32,',
            mfg_metal: 'C24 C25 C28 C33,',
            mfg_elec_veh: 'C26 C27 C29 C30,',
            construction: 'F41 F42 F43,',
            wholesale: 'G46,',
            retail: 'G45 G47,',
            logistics: 'H52 H53,',
            hotels: 'I55,',
            food_service: 'I56,',
            info_comms: 'J58 J59 J60 J61 J62 J63,',
            banking: 'K64 K66,',
            insurance: 'K65,',
            real_estate: 'L68,',
            legal_account: 'M69,',
            prof_other: 'M70 M71 M72 M73 M74 M75,',
            admin_support: 'N77 N78 N79 N80 N81 N82,',
            education: 'P85,',
            health: 'Q86,',
            social_care: 'Q87 Q88,',
          },
          ' 2025',
        ),
      },
    ),
    listIlostatStatusKindStatusByRest.of(
      row(columns193)([0.024, 0.1061, 0.08909, 0.1979, 0.3106, 0, 0.2919, 0.342]),
      2025,
      {
        at: words(
          'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 ',
          {
            mining: 'B05 B06 B07 B08 B09,',
            mfg_food: 'C10 C11 C12,',
            mfg_process: 'C19 C20 C21 C22 C23,',
            utilities: 'D35 E36 E37 E38 E39,',
            transport: 'H49 H50 H51,',
            public_admin: 'O84 U99,',
            arts_sport: 'R90 R91 R92 R93,',
            personal_household: 'S94 S95 S96 T97,',
          },
          ' 2025',
        ),
      },
    ),
  ),
  TZA: joined(
    listIlostatStatusKind.of(
      row(columns194)([
        0.9681, 0.658, 0.7143, 0.4249, 0.5834, 0.7525, 0.9116, 0.6737, 0.257, 0.7715, 0.4071,
        0.8214, 0.04646, 0.07803, 0.5081, 0.3774,
      ]),
      2025,
      {
        at: {
          agri: 'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 A01 A02 A03, 2025',
          mining:
            'EMP_TEMP_SEX_STE_ECO_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 B, 2025',
          mfg_metal:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 C24 C25 C28 C33, 2025',
          utilities:
            'EMP_TEMP_SEX_STE_ECO_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 D E, 2025',
          construction:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 F41 F42 F43, 2025',
          wholesale:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 G46, 2025',
          retail:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 G45 G47, 2025',
          logistics:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 H52 H53, 2025',
          hotels:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 I55, 2025',
          food_service:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 I56, 2025',
          banking:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 K64 K66, 2025',
          real_estate:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 L68, 2025',
          education:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 P85, 2025',
          health:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 Q86, 2025',
          social_care:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 Q87 Q88, 2025',
          arts_sport:
            'EMP_TEMP_SEX_STE_ECO_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 R, 2025',
        },
      },
    ),
    listIlostatStatusKindStatusByRest.of(
      {
        mfg_elec_veh: 0.7133,
        transport: 0.6432,
        legal_account: 0.07031,
        public_admin: 0.005548,
        personal_household: 0.5948,
      },
      2025,
      {
        at: words(
          'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 ',
          {
            mfg_elec_veh: 'C26 C27 C29 C30,',
            transport: 'H49 H50 H51,',
            legal_account: 'M69,',
            public_admin: 'O84,',
            personal_household: 'S94 S95 S96 T97 T98,',
          },
          ' 2025',
        ),
      },
    ),
    listIlostatStatusKindStatusByRest.of({ info_comms: 0.2396 }, 2020, {
      at: 'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 J58 J59 J60 J61 J62 J63, 2020',
    }),
    listIlostatStatusKindStatusByRest.of({ insurance: 0, admin_support: 0.6018 }, 2024, {
      at: words(
        'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 ',
        { insurance: 'K65,', admin_support: 'N77 N78 N79 N80 N81 N82,' },
        ' 2024',
      ),
    }),
  ),
  UGA: joined(
    listIlostatStatusKind.of(
      row(columns195)([
        0.9376, 0.6671, 0.7947, 0.8588, 0.2464, 0.7912, 0.1039, 0.1266, 0.03319, 0.214,
      ]),
      2021,
      {
        at: {
          agri: 'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 A01 A02 A03, 2021',
          mining:
            'EMP_TEMP_SEX_STE_ECO_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 B, 2021',
          wholesale:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 G46, 2021',
          retail:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 G45 G47, 2021',
          hotels:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 I55, 2021',
          food_service:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 I56, 2021',
          info_comms:
            'EMP_TEMP_SEX_STE_ECO_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 J, 2021',
          admin_support:
            'EMP_TEMP_SEX_STE_ECO_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 N, 2021',
          education:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 P85, 2021',
          health:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 Q86, 2021',
        },
      },
    ),
    listIlostatStatusKindStatusByRest.of(
      row(columns196)([0.4969, 0.1152, 0.2569, 0.8433, 0.2716, 0.02794, 0.03559, 0.2176, 0.3924]),
      2021,
      {
        at: {
          mfg_metal:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 C24 C25 C28 C33, 2021',
          utilities:
            'EMP_TEMP_SEX_STE_ECO_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 D E, 2021',
          construction:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 F41 F42 F43, 2021',
          real_estate:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 L68, 2021',
          legal_account:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 M69, 2021',
          public_admin:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 O84 U99, 2021',
          social_care:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 Q87 Q88, 2021',
          arts_sport:
            'EMP_TEMP_SEX_STE_ECO_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 R, 2021',
          personal_household:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 S94 S95 S96 T97, 2021',
        },
      },
    ),
    listIlostatStatusKindStatusByRest.of({ insurance: 0 }, 2017, {
      at: 'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 K65, 2017',
    }),
  ),
  UKR: joined(
    listIlostatStatusKind.of(
      row(columns197)([
        0.5908, 0.2624, 0.08954, 0.1829, 0.0145, 0.09636, 0.0417, 0.09407, 0.2283, 0.006825,
        0.004381,
      ]),
      2021,
      {
        at: words(
          'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 ',
          {
            agri: 'A01 A02 A03,',
            construction: 'F41 F42 F43,',
            wholesale: 'G46,',
            retail: 'G45 G47,',
            logistics: 'H52 H53,',
            hotels: 'I55,',
            food_service: 'I56,',
            real_estate: 'L68,',
            legal_account: 'M69,',
            education: 'P85,',
            health: 'Q86,',
          },
          ' 2021',
        ),
      },
    ),
    listIlostatStatusKindStatusByRest.of(
      row(columns198)([
        0.0004837, 0.02132, 0.09267, 0.02088, 0.01779, 0.002173, 0.00608, 0.1083, 0.2401, 0.006113,
        0.04914, 0.1659, 0.03642, 0, 0.01397, 0.08443, 0.3142,
      ]),
      2021,
      {
        at: words(
          'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 ',
          {
            mining: 'B05 B06 B07 B08 B09,',
            mfg_food: 'C10 C11 C12,',
            mfg_light: 'C13 C14 C15 C16 C17 C18 C31 C32,',
            mfg_process: 'C19 C20 C21 C22 C23,',
            mfg_metal: 'C24 C25 C28 C33,',
            mfg_elec_veh: 'C26 C27 C29 C30,',
            utilities: 'D35 E36 E37 E38 E39,',
            transport: 'H49 H50 H51,',
            info_comms: 'J58 J59 J60 J61 J62 J63,',
            banking: 'K64 K66,',
            insurance: 'K65,',
            prof_other: 'M70 M71 M72 M73 M74 M75,',
            admin_support: 'N77 N78 N79 N80 N81 N82,',
            public_admin: 'O84,',
            social_care: 'Q87 Q88,',
            arts_sport: 'R90 R91 R92 R93,',
            personal_household: 'S94 S95 S96 T97,',
          },
          ' 2021',
        ),
      },
    ),
  ),
  URY: joined(
    listIlostatStatusKind.of(
      row(columns199)([
        0.4063, 0.08582, 0.5334, 0.4345, 0.426, 0.1887, 0.4045, 0.2022, 0.06118, 0.3606, 0.2587,
        0.03115, 0.1577, 0.3939, 0.6292, 0.5161, 0.4895, 0.07811, 0.1598, 0.1143, 0.3066,
      ]),
      2025,
      {
        at: {
          agri: 'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 A01 A02 A03, 2025',
          mining:
            'EMP_TEMP_SEX_STE_ECO_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 B, 2025',
          mfg_light:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 C13 C14 C15 C16 C17 C18 C31 C32, 2025',
          mfg_metal:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 C24 C25 C28 C33, 2025',
          construction:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 F41 F42 F43, 2025',
          wholesale:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 G46, 2025',
          retail:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 G45 G47, 2025',
          logistics:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 H52 H53, 2025',
          hotels:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 I55, 2025',
          food_service:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 I56, 2025',
          info_comms:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 J58 J59 J60 J61 J62 J63, 2025',
          banking:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 K64 K66, 2025',
          insurance:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 K65, 2025',
          real_estate:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 L68, 2025',
          legal_account:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 M69, 2025',
          prof_other:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 M70 M71 M72 M73 M74 M75, 2025',
          admin_support:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 N77 N78 N79 N80 N81 N82, 2025',
          education:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 P85, 2025',
          health:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 Q86, 2025',
          social_care:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 Q87 Q88, 2025',
          personal_household:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 S94 S95 S96 T97, 2025',
        },
      },
    ),
    listIlostatStatusKindStatusByRest.of(
      row(columns200)([0.2153, 0.1105, 0.03267, 0.0678, 0.3023, 0.001471, 0.3009]),
      2025,
      {
        at: words(
          'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 ',
          {
            mfg_food: 'C10 C11 C12,',
            mfg_process: 'C19 C20 C21 C22 C23,',
            mfg_elec_veh: 'C26 C27 C29 C30,',
            utilities: 'D35 E36 E37 E38 E39,',
            transport: 'H49 H50 H51,',
            public_admin: 'O84 U99,',
            arts_sport: 'R90 R91 R92 R93,',
          },
          ' 2025',
        ),
      },
    ),
  ),
  USA: joined(
    listIlostatStatusKind.of(
      row(columns201)([
        0.2839, 0.05663, 0.03498, 0.02513, 0.01254, 0.1281, 0.03347, 0.0409, 0.1016, 0.05256,
        0.01929, 0.0222, 0.04982, 0.03247, 0.03903, 0.1565, 0.1028, 0.09763, 0.1296, 0.01397,
        0.02713, 0.06062, 0.08088,
      ]),
      2025,
      {
        at: words(
          'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 ',
          {
            agri: 'A01 A02 A03,',
            mfg_light: 'C13 C14 C15 C16 C17 C18 C31 C32,',
            mfg_metal: 'C24 C25 C28 C33,',
            mfg_elec_veh: 'C26 C27 C29 C30,',
            utilities: 'D35 E36 E37 E38 E39,',
            construction: 'F41 F42 F43,',
            wholesale: 'G46,',
            retail: 'G45 G47,',
            transport: 'H49 H50 H51,',
            logistics: 'H52 H53,',
            hotels: 'I55,',
            food_service: 'I56,',
            info_comms: 'J58 J59 J60 J61 J62 J63,',
            banking: 'K64 K66,',
            insurance: 'K65,',
            real_estate: 'L68,',
            legal_account: 'M69,',
            prof_other: 'M70 M71 M72 M73 M74 M75,',
            admin_support: 'N77 N78 N79 N80 N81 N82,',
            education: 'P85,',
            health: 'Q86,',
            social_care: 'Q87 Q88,',
            arts_sport: 'R90 R91 R92 R93,',
          },
          ' 2025',
        ),
      },
    ),
    listIlostatStatusKindStatusByRest.of(
      {
        mining: 0.008321,
        mfg_food: 0.03296,
        mfg_process: 0.01309,
        public_admin: 0.004649,
        personal_household: 0.1345,
      },
      2025,
      {
        at: words(
          'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 ',
          {
            mining: 'B05 B06 B07 B08 B09,',
            mfg_food: 'C10 C11 C12,',
            mfg_process: 'C19 C20 C21 C22 C23,',
            public_admin: 'O84 U99,',
            personal_household: 'S94 S95 S96 T97,',
          },
          ' 2025',
        ),
      },
    ),
  ),
  VNM: joined(
    listIlostatStatusKind.of(
      row(columns202)([
        0.8549, 0.1365, 0.0838, 0.2809, 0.08486, 0.4295, 0.751, 0.1288, 0.2352, 0.6895, 0.04863,
        0.0133, 0.6127, 0.1549, 0.2611, 0.03815, 0.06949, 0.6367,
      ]),
      2024,
      {
        at: words(
          'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 ',
          {
            agri: 'A01 A02 A03,',
            mfg_light: 'C13 C14 C15 C16 C17 C18 C31 C32,',
            mfg_process: 'C19 C20 C21 C22 C23,',
            mfg_metal: 'C24 C25 C28 C33,',
            construction: 'F41 F42 F43,',
            wholesale: 'G46,',
            retail: 'G45 G47,',
            logistics: 'H52 H53,',
            hotels: 'I55,',
            food_service: 'I56,',
            banking: 'K64 K66,',
            insurance: 'K65,',
            real_estate: 'L68,',
            legal_account: 'M69,',
            admin_support: 'N77 N78 N79 N80 N81 N82,',
            education: 'P85,',
            health: 'Q86,',
            personal_household: 'S94 S95 S96 T97 T98,',
          },
          ' 2024',
        ),
      },
    ),
    listIlostatStatusKindStatusByRest.of(
      row(columns203)([
        0.07053, 0.3128, 0.002236, 0.1145, 0.527, 0.0701, 0.249, 0.004715, 0.1121, 0.5185,
      ]),
      2024,
      {
        at: words(
          'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 ',
          {
            mining: 'B05 B06 B07 B08 B09,',
            mfg_food: 'C10 C11 C12,',
            mfg_elec_veh: 'C26 C27 C29 C30,',
            utilities: 'D35 E36 E37 E38 E39,',
            transport: 'H49 H50 H51,',
            info_comms: 'J58 J59 J60 J61 J62 J63,',
            prof_other: 'M70 M71 M72 M73 M74 M75,',
            public_admin: 'O84 U99,',
            social_care: 'Q87 Q88,',
            arts_sport: 'R90 R91 R92 R93,',
          },
          ' 2024',
        ),
      },
    ),
  ),
  VUT: joined(
    listIlostatStatusKind.of(
      row(columns204)([
        0.8773, 0.5713, 0.3035, 0.3995, 0.1772, 0.1614, 0.104, 0.02693, 0.1208, 0.09228, 0.1687,
      ]),
      2019,
      {
        at: {
          agri: 'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 A01 A02 A03, 2019',
          retail:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 G45 G47, 2019',
          hotels:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 I55, 2019',
          food_service:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 I56, 2019',
          info_comms:
            'EMP_TEMP_SEX_STE_ECO_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 J, 2019',
          legal_account:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 M69, 2019',
          admin_support:
            'EMP_TEMP_SEX_STE_ECO_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 N, 2019',
          education:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 P85, 2019',
          health:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 Q86, 2019',
          arts_sport:
            'EMP_TEMP_SEX_STE_ECO_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 R, 2019',
          personal_household:
            'EMP_TEMP_SEX_STE_ECO_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 S T, 2019',
        },
      },
    ),
    listIlostatStatusKindStatusByRest.of(
      { mining: 0.2025, construction: 0.1927, insurance: 0, public_admin: 0.01074 },
      2019,
      {
        at: {
          mining:
            'EMP_TEMP_SEX_STE_ECO_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 B, 2019',
          construction:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 F41 F42 F43, 2019',
          insurance:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 K65, 2019',
          public_admin:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 O84, 2019',
        },
      },
    ),
    listIlostatStatusKindStatusByRest.of({ utilities: 0.1802 }, 2025, {
      at: 'EMP_TEMP_SEX_STE_ECO_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 D E, 2025',
    }),
    listIlostatStatusKind.of({ real_estate: 0.6566 }, 2025, {
      at: 'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 L68, 2025',
    }),
  ),
  WSM: joined(
    listIlostatStatusKind.of(
      row(columns205)([0.9486, 0.4905, 0.09758, 0.3268, 0.1602, 0.2508]),
      2022,
      {
        at: {
          agri: 'EMP_TEMP_SEX_STE_ECO_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 A, 2022',
          retail:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 G45 G47, 2022',
          hotels:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 I55, 2022',
          food_service:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 I56, 2022',
          admin_support:
            'EMP_TEMP_SEX_STE_ECO_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 N, 2022',
          arts_sport:
            'EMP_TEMP_SEX_STE_ECO_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 R, 2022',
        },
      },
    ),
    listIlostatStatusKindStatusByRest.of(
      row(columns206)([
        0, 0, 0.1583, 0.007266, 0.4857, 0.04864, 0.01997, 0, 0.04889, 0.004144, 0.01393, 0.06365,
        0.1974,
      ]),
      2022,
      {
        at: {
          mining:
            'EMP_TEMP_SEX_STE_ECO_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 B, 2022',
          utilities:
            'EMP_TEMP_SEX_STE_ECO_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 D E, 2022',
          construction:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 F41 F42 F43, 2022',
          wholesale:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 G46, 2022',
          transport:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 H49 H50 H51, 2022',
          info_comms:
            'EMP_TEMP_SEX_STE_ECO_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 J, 2022',
          banking:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 K64 K66, 2022',
          insurance:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 K65, 2022',
          legal_account:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 M69, 2022',
          public_admin:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 O84 U99, 2022',
          education:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 P85, 2022',
          health:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 Q86, 2022',
          personal_household:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 S94 S95 S96 T97 T98, 2022',
        },
      },
    ),
  ),
  ZMB: joined(
    listIlostatStatusKind.of(
      row(columns207)([
        0.9217, 0.1575, 0.5223, 0.5101, 0.834, 0.3576, 0.1549, 0.4571, 0.802, 0.01582, 0.22,
      ]),
      2024,
      {
        at: {
          agri: 'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 A01 A02 A03, 2024',
          mining:
            'EMP_TEMP_SEX_STE_ECO_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 B, 2024',
          construction:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 F41 F42 F43, 2024',
          wholesale:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 G46, 2024',
          retail:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 G45 G47, 2024',
          logistics:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 H52 H53, 2024',
          hotels:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 I55, 2024',
          food_service:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 I56, 2024',
          real_estate:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 L68, 2024',
          education:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 P85, 2024',
          arts_sport:
            'EMP_TEMP_SEX_STE_ECO_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 R, 2024',
        },
      },
    ),
    listIlostatStatusKindStatusByRest.of(
      { mfg_metal: 0.505, banking: 0.3571, social_care: 0.03779 },
      2023,
      {
        at: words(
          'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 ',
          { mfg_metal: 'C24 C25 C28 C33,', banking: 'K64 K66,', social_care: 'Q87 Q88,' },
          ' 2023',
        ),
      },
    ),
    listIlostatStatusKindStatusByRest.of(
      row(columns208)([0.09526, 0.1656, 0, 0.02693, 0.007996, 0.01338, 0.2276]),
      2024,
      {
        at: {
          utilities:
            'EMP_TEMP_SEX_STE_ECO_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 D E, 2024',
          info_comms:
            'EMP_TEMP_SEX_STE_ECO_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 J, 2024',
          insurance:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 K65, 2024',
          legal_account:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 M69, 2024',
          public_admin:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 O84 U99, 2024',
          health:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 Q86, 2024',
          personal_household:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 S94 S95 S96 T97, 2024',
        },
      },
    ),
    listIlostatStatusKindStatusByRest.of({ transport: 0.2124 }, 2020, {
      at: 'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 H49 H50 H51, 2020',
    }),
    listIlostatStatusKindStatusByRest.of({ admin_support: 0.1947 }, 2021, {
      at: 'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 N77 N78 N79 N80 N81 N82, 2021',
    }),
  ),
  ZWE: joined(
    listIlostatStatusKindStatusByRest.of(
      row(columns209)([
        0.8817, 0.2578, 0.5474, 0.1226, 0.5631, 0, 0.2004, 0, 0.2547, 0.0121, 0.01409, 0.2202,
        0.3007,
      ]),
      2025,
      {
        at: {
          agri: 'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 A01 A02 A03, 2025',
          mfg_food:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 C10 C11 C12, 2025',
          mfg_metal:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 C24 C25 C28 C33, 2025',
          utilities:
            'EMP_TEMP_SEX_STE_ECO_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 D E, 2025',
          construction:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 F41 F42 F43, 2025',
          hotels:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 I55, 2025',
          banking:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 K64 K66, 2025',
          insurance:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 K65, 2025',
          real_estate:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 L68, 2025',
          public_admin:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 O84, 2025',
          health:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 Q86, 2025',
          social_care:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 Q87 Q88, 2025',
          personal_household:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 S94 S95 S96 T97 T98, 2025',
        },
      },
    ),
    listIlostatStatusKind.of(
      row(columns210)([0.6329, 0.3125, 0.7666, 0.6388, 0.1894, 0.02925]),
      2025,
      {
        at: {
          mining:
            'EMP_TEMP_SEX_STE_ECO_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 B, 2025',
          wholesale:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 G46, 2025',
          retail:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 G45 G47, 2025',
          food_service:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 I56, 2025',
          legal_account:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 M69, 2025',
          education:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 P85, 2025',
        },
      },
    ),
    listIlostatStatusKindStatusByRest.of(
      {
        mfg_light: 0.6149,
        mfg_elec_veh: 0.3589,
        info_comms: 0.299,
        prof_other: 0.3185,
        admin_support: 0.09889,
      },
      2023,
      {
        at: words(
          'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 ',
          {
            mfg_light: 'C13 C14 C15 C16 C17 C18 C31 C32,',
            mfg_elec_veh: 'C26 C27 C29 C30,',
            info_comms: 'J58 J59 J60 J61 J62 J63,',
            prof_other: 'M70 M71 M72 M73 M74 M75,',
            admin_support: 'N77 N78 N79 N80 N81 N82,',
          },
          ' 2023',
        ),
      },
    ),
    listIlostatStatusKindStatusByRest.of({ mfg_process: 0.4445 }, 2022, {
      at: 'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 C19 C20 C21 C22 C23, 2022',
    }),
    listIlostatStatusKindStatusByRest.of({ logistics: 0.3753 }, 2021, {
      at: 'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 H52 H53, 2021',
    }),
    listIlostatStatusKindStatusByRest.of({ arts_sport: 0.3076 }, 2024, {
      at: 'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 R90 R91 R92 R93, 2024',
    }),
  ),
  GNQ: joined(
    listIlostatStatusKind.of(
      row(columns211)([0.9463, 0.2281, 0.2811, 0.7104, 0.6948, 0.03073, 0.02533, 0.08364]),
      2023,
      {
        at: {
          agri: 'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 A01 A02 A03, 2023',
          mining:
            'EMP_TEMP_SEX_STE_ECO_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 B, 2023',
          wholesale:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 G46, 2023',
          retail:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 G45 G47, 2023',
          food_service:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 I56, 2023',
          admin_support:
            'EMP_TEMP_SEX_STE_ECO_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 N, 2023',
          education:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 P85, 2023',
          health:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 Q86, 2023',
        },
      },
    ),
    listIlostatStatusKindStatusByRest.of(
      row(columns212)([
        0.008106, 0.2312, 0.3742, 0.006793, 0.02592, 0.1273, 0.004089, 0.07368, 0.2426,
      ]),
      2023,
      {
        at: {
          utilities:
            'EMP_TEMP_SEX_STE_ECO_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 D E, 2023',
          construction:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 F41 F42 F43, 2023',
          transport:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 H49 H50 H51, 2023',
          hotels:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 I55, 2023',
          info_comms:
            'EMP_TEMP_SEX_STE_ECO_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 J, 2023',
          legal_account:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 M69, 2023',
          public_admin:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 O84 U99, 2023',
          arts_sport:
            'EMP_TEMP_SEX_STE_ECO_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 R, 2023',
          personal_household:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 S94 S95 S96 T97, 2023',
        },
      },
    ),
  ),
  GRD: joined(
    listIlostatStatusKind.of(
      { agri: 0.5166, retail: 0.3758, food_service: 0.348, admin_support: 0.1448 },
      2023,
      {
        at: {
          agri: 'EMP_TEMP_SEX_STE_ECO_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 A, 2023',
          retail:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 G45 G47, 2023',
          food_service:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 I56, 2023',
          admin_support:
            'EMP_TEMP_SEX_STE_ECO_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 N, 2023',
        },
      },
    ),
    listIlostatStatusKindStatusByRest.of(
      row(columns213)([
        0, 0, 0.02799, 0.05671, 0.1259, 0, 0.03817, 0.01098, 0.07121, 0.05376, 0.1369,
      ]),
      2023,
      {
        at: {
          mining:
            'EMP_TEMP_SEX_STE_ECO_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 B, 2023',
          utilities:
            'EMP_TEMP_SEX_STE_ECO_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 D E, 2023',
          wholesale:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 G46, 2023',
          hotels:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 I55, 2023',
          info_comms:
            'EMP_TEMP_SEX_STE_ECO_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 J, 2023',
          insurance:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 K65, 2023',
          legal_account:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 M69, 2023',
          education:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 P85, 2023',
          health:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 Q86, 2023',
          social_care:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 Q87 Q88, 2023',
          arts_sport:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 R90 R91 R92 R93, 2023',
        },
      },
    ),
    listIlostatStatusKindStatusByRest.of(
      { construction: 0.1374, transport: 0.3732, logistics: 0.3619, real_estate: 0.53 },
      2021,
      {
        at: words(
          'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 ',
          {
            construction: 'F41 F42 F43,',
            transport: 'H49 H50 H51,',
            logistics: 'H52 H53,',
            real_estate: 'L68,',
          },
          ' 2021',
        ),
      },
    ),
    listIlostatStatusKindStatusByRest.of({ personal_household: 0.2488 }, 2019, {
      at: 'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 S94 S95 S96 T97, 2019',
    }),
  ),
  KIR: joined(
    listIlostatStatusKind.of({ agri: 0.9159, utilities: 0.06077 }, 2015, {
      at: {
        agri: 'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 A01 A02 A03, 2015',
        utilities:
          'EMP_TEMP_SEX_STE_ECO_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 D E, 2015',
      },
    }),
    listIlostatStatusKindStatusByRest.of(
      { mining: 0, mfg_food: 0.672, logistics: 0.009036, insurance: 0, legal_account: 0.1481 },
      2020,
      {
        at: {
          mining:
            'EMP_TEMP_SEX_STE_ECO_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 B, 2020',
          mfg_food:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 C10 C11 C12, 2020',
          logistics:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 H52 H53, 2020',
          insurance:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 K65, 2020',
          legal_account:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 M69, 2020',
        },
      },
    ),
    listIlostatStatusKindStatusByRest.of(
      { construction: 0.06722, transport: 0.05519, social_care: 0.06818 },
      2015,
      {
        at: words(
          'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 ',
          { construction: 'F41 F42 F43,', transport: 'H49 H50 H51,', social_care: 'Q87 Q88,' },
          ' 2015',
        ),
      },
    ),
    listIlostatStatusKindStatusByRest.of(
      row(columns214)([0, 0.03158, 0.2131, 0.2047, 0, 0.01213, 0.00522, 0, 0.09865]),
      2023,
      {
        at: {
          wholesale:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 G46, 2023',
          hotels:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 I55, 2023',
          info_comms:
            'EMP_TEMP_SEX_STE_ECO_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 J, 2023',
          banking:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 K64 K66, 2023',
          real_estate:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 L68, 2023',
          admin_support:
            'EMP_TEMP_SEX_STE_ECO_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 N, 2023',
          public_admin:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 O84 U99, 2023',
          health:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 Q86, 2023',
          personal_household:
            'EMP_TEMP_SEX_STE_ECO_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 S T, 2023',
        },
      },
    ),
    listIlostatStatusKind.of({ retail: 0.5832, food_service: 0.563, education: 0.02049 }, 2023, {
      at: words(
        'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 ',
        { retail: 'G45 G47,', food_service: 'I56,', education: 'P85,' },
        ' 2023',
      ),
    }),
    listIlostatStatusKind.of({ arts_sport: 0.4762 }, 2020, {
      at: 'EMP_TEMP_SEX_STE_ECO_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 R, 2020',
    }),
  ),
  MHL: joined(
    listIlostatStatusKind.of(
      row(columns215)([0.2837, 0.1225, 0.2176, 0.08475, 0.2681, 0.02595, 0.7449]),
      2021,
      {
        at: {
          agri: 'EMP_TEMP_SEX_STE_ECO_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 A, 2021',
          wholesale:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 G46, 2021',
          retail:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 G45 G47, 2021',
          hotels:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 I55, 2021',
          food_service:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 I56, 2021',
          education:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 P85, 2021',
          personal_household:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 S94 S95 S96 T97, 2021',
        },
      },
    ),
    listIlostatStatusKindStatusByRest.of(
      row(columns216)([
        0.04559, 0.08088, 0.1404, 0.05233, 0.01024, 0.04101, 0.2727, 0.25, 0.02532, 0.2032, 0.02105,
        0.004988, 0.08, 0.04255,
      ]),
      2021,
      {
        at: {
          utilities:
            'EMP_TEMP_SEX_STE_ECO_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 D E, 2021',
          construction:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 F41 F42 F43, 2021',
          transport:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 H49 H50 H51, 2021',
          logistics:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 H52 H53, 2021',
          info_comms:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 J58 J59 J60 J61 J62 J63, 2021',
          banking:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 K64 K66, 2021',
          insurance:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 K65, 2021',
          real_estate:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 L68, 2021',
          legal_account:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 M69, 2021',
          admin_support:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 N77 N78 N79 N80 N81 N82, 2021',
          public_admin:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 O84 U99, 2021',
          health:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 Q86, 2021',
          social_care:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 Q87 Q88, 2021',
          arts_sport:
            'EMP_TEMP_SEX_STE_ECO_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 R, 2021',
        },
      },
    ),
  ),
  NRU: joined(
    listIlostatStatusKind.of({ agri: 0.4865 }, 2021, {
      at: 'EMP_TEMP_SEX_STE_ECO_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 A, 2021',
    }),
    listIlostatStatusKindStatusByRest.of(
      row(columns217)([0, 0.09322, 0.1, 0.09474, 0.007739, 0, 0]),
      2024,
      {
        at: {
          mining:
            'EMP_TEMP_SEX_STE_ECO_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 B, 2024',
          construction:
            'EMP_TEMP_SEX_STE_ECO_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 F, 2024',
          hotels:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 I55, 2024',
          admin_support:
            'EMP_TEMP_SEX_STE_ECO_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 N, 2024',
          public_admin:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 O84, 2024',
          education:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 P85, 2024',
          health:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 Q86, 2024',
        },
      },
    ),
    listIlostatStatusKindStatusByRest.of(
      row(columns218)([0.125, 0.2222, 0, 0.06667, 0.1429, 0.06667]),
      2021,
      {
        at: {
          wholesale:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 G46, 2021',
          food_service:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 I56, 2021',
          info_comms:
            'EMP_TEMP_SEX_STE_ECO_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 J, 2021',
          banking:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 K64 K66, 2021',
          legal_account:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 M69, 2021',
          personal_household:
            'EMP_TEMP_SEX_STE_ECO_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 S, 2021',
        },
      },
    ),
  ),
  PLW: joined(
    listIlostatStatusKindStatusByRest.of(
      row(columns219)([
        0.4299, 0.01923, 0.02013, 0.01941, 0.06849, 0.06557, 0.04688, 0.007813, 0, 0.06667,
        0.009299, 0.005533, 0, 0.1143, 0.1278,
      ]),
      2020,
      {
        at: {
          agri: 'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 A01 A02 A03, 2020',
          mining:
            'EMP_TEMP_SEX_STE_ECO_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 B, 2020',
          utilities:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 D35 E36 E37 E38 E39, 2020',
          construction:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 F41 F42 F43, 2020',
          transport:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 H49 H50 H51, 2020',
          logistics:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 H52 H53, 2020',
          info_comms:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 J58 J59 J60 J61 J62 J63, 2020',
          banking:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 K64 K66, 2020',
          insurance:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 K65, 2020',
          admin_support:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 N77 N78 N79 N80 N81 N82, 2020',
          public_admin:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 O84 U99, 2020',
          education:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 P85, 2020',
          health:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 Q86, 2020',
          social_care:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 Q87 Q88, 2020',
          personal_household:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 S94 S95 S96 T97 T98, 2020',
        },
      },
    ),
    listIlostatStatusKind.of(
      row(columns220)([0.07027, 0.08042, 0.03717, 0.09057, 0.4545, 0.1176]),
      2020,
      {
        at: words(
          'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 ',
          {
            wholesale: 'G46,',
            retail: 'G45 G47,',
            hotels: 'I55,',
            food_service: 'I56,',
            real_estate: 'L68,',
            legal_account: 'M69,',
          },
          ' 2020',
        ),
      },
    ),
    listIlostatStatusKindStatusByRest.of({ arts_sport: 0.1111 }, 2023, {
      at: 'EMP_TEMP_SEX_STE_ECO_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 R, 2023',
    }),
  ),
  SYC: joined(
    listIlostatStatusKindStatusByRest.of(
      row(columns221)([
        0.5934, 0.1691, 0.005255, 0.299, 0.03182, 0.02327, 0.01299, 0.001199, 0.1786, 0.1894,
        0.3165,
      ]),
      2025,
      {
        at: {
          agri: 'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 A01 A02 A03, 2025',
          mfg_food:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 C10 C11 C12, 2025',
          utilities:
            'EMP_TEMP_SEX_STE_ECO_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 D E, 2025',
          transport:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 H49 H50 H51, 2025',
          logistics:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 H52 H53, 2025',
          banking:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 K64 K66, 2025',
          insurance:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 K65, 2025',
          public_admin:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 O84 U99, 2025',
          social_care:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 Q87 Q88, 2025',
          arts_sport:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 R90 R91 R92 R93, 2025',
          personal_household:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 S94 S95 S96 T97, 2025',
        },
      },
    ),
    listIlostatStatusKindStatusByRest.of({ mining: 0.7188 }, 2020, {
      at: 'EMP_TEMP_SEX_STE_ECO_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 B, 2020',
    }),
    listIlostatStatusKind.of(
      row(columns222)([
        0.4377, 0.03856, 0.3804, 0.08348, 0.2354, 0.07685, 0.3662, 0.2527, 0.349, 0.0367, 0.02982,
      ]),
      2025,
      {
        at: {
          construction:
            'EMP_TEMP_SEX_STE_ECO_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 F, 2025',
          wholesale:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 G46, 2025',
          retail:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 G45 G47, 2025',
          hotels:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 I55, 2025',
          food_service:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 I56, 2025',
          info_comms:
            'EMP_TEMP_SEX_STE_ECO_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 J, 2025',
          real_estate:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 L68, 2025',
          legal_account:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 M69, 2025',
          admin_support:
            'EMP_TEMP_SEX_STE_ECO_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 N, 2025',
          education:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 P85, 2025',
          health:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 Q86, 2025',
        },
      },
    ),
  ),
  TUV: joined(
    listIlostatStatusKindStatusByRest.of({ agri: 0.2996 }, 2017, {
      at: 'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 A01 A02 A03, 2017',
    }),
    listIlostatStatusKindStatusByRest.of(
      row(columns223)([
        0.02564, 0.08293, 0.1429, 0.15, 0.02703, 0.02439, 0, 0.0124, 0.02597, 0.08929, 0, 0.1233,
      ]),
      2022,
      {
        at: {
          utilities:
            'EMP_TEMP_SEX_STE_ECO_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 D E, 2022',
          construction:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 F41 F42 F43, 2022',
          logistics:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 H52 H53, 2022',
          hotels:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 I55, 2022',
          info_comms:
            'EMP_TEMP_SEX_STE_ECO_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 J, 2022',
          banking:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 K64 K66, 2022',
          legal_account:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 M69, 2022',
          education:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 P85, 2022',
          health:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 Q86, 2022',
          social_care:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 Q87 Q88, 2022',
          arts_sport:
            'EMP_TEMP_SEX_STE_ECO_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 R, 2022',
          personal_household:
            'EMP_TEMP_SEX_STE_ECO_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 S T, 2022',
        },
      },
    ),
    listIlostatStatusKind.of(
      {
        wholesale: 0.2162,
        retail: 0.3822,
        food_service: 0.2727,
        admin_support: 0.131,
        public_admin: 0.007989,
      },
      2022,
      {
        at: {
          wholesale:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 G46, 2022',
          retail:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 G45 G47, 2022',
          food_service:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 I56, 2022',
          admin_support:
            'EMP_TEMP_SEX_STE_ECO_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 N, 2022',
          public_admin:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 O84, 2022',
        },
      },
    ),
  ),
} satisfies ByCountry;
