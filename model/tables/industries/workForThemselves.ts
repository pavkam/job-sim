/** Of the people in this kind of business, those who work for themselves. */
import { INDUSTRIES } from '../../kit/names';
import { joined, noneKnown, words } from '../../kit/number';
import { measures } from '../../kit/series';
import { row } from '../../kit/table';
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
  'real_estate',
  'admin_support',
  'public_admin',
  'education',
  'health',
] as const;
const columns2 = [
  'agri',
  'mining',
  'mfg_light',
  'utilities',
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
  'arts_sport',
  'personal_household',
] as const;
const columns3 = [
  'mining',
  'mfg_light',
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
  'admin_support',
  'public_admin',
  'education',
  'health',
  'social_care',
  'arts_sport',
  'personal_household',
] as const;
const columns4 = [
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
  'public_admin',
  'education',
  'health',
  'social_care',
  'arts_sport',
  'personal_household',
] as const;
const columns5 = [
  'agri',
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
const columns6 = [
  'agri',
  'mining',
  'mfg_food',
  'utilities',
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
  'public_admin',
  'education',
  'health',
  'arts_sport',
  'personal_household',
] as const;
const columns7 = [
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
const columns8 = [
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
const columns9 = [
  'agri',
  'mining',
  'utilities',
  'construction',
  'wholesale',
  'retail',
  'hotels',
  'food_service',
  'info_comms',
  'banking',
  'insurance',
  'legal_account',
  'admin_support',
  'public_admin',
  'education',
  'health',
  'arts_sport',
  'personal_household',
] as const;
const columns10 = [
  'agri',
  'mining',
  'mfg_food',
  'utilities',
  'construction',
  'wholesale',
  'retail',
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
  'arts_sport',
  'personal_household',
] as const;
const columns11 = [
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
  'insurance',
  'real_estate',
  'legal_account',
  'admin_support',
  'public_admin',
  'education',
  'health',
  'arts_sport',
  'personal_household',
] as const;
const columns12 = [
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
  'public_admin',
  'education',
  'health',
  'arts_sport',
  'personal_household',
] as const;
const columns13 = [
  'agri',
  'utilities',
  'construction',
  'wholesale',
  'retail',
  'transport',
  'logistics',
  'hotels',
  'food_service',
  'info_comms',
  'insurance',
  'real_estate',
  'legal_account',
  'public_admin',
  'education',
  'health',
  'social_care',
  'arts_sport',
  'personal_household',
] as const;
const columns14 = [
  'agri',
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
  'public_admin',
  'education',
  'health',
  'social_care',
  'arts_sport',
  'personal_household',
] as const;
const columns15 = [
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
  'public_admin',
  'education',
  'health',
  'social_care',
  'arts_sport',
  'personal_household',
] as const;
const columns16 = [
  'agri',
  'mining',
  'mfg_food',
  'mfg_light',
  'mfg_metal',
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
  'admin_support',
  'public_admin',
  'education',
  'health',
  'social_care',
  'personal_household',
] as const;
const columns17 = [
  'agri',
  'mining',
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
  'public_admin',
  'education',
  'health',
  'social_care',
  'arts_sport',
  'personal_household',
] as const;
const columns18 = [
  'mining',
  'utilities',
  'construction',
  'wholesale',
  'retail',
  'transport',
  'logistics',
  'hotels',
  'food_service',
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
const columns19 = [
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
  'insurance',
  'real_estate',
  'legal_account',
  'admin_support',
  'public_admin',
  'education',
  'health',
  'arts_sport',
  'personal_household',
] as const;
const columns20 = [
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
  'insurance',
  'real_estate',
  'legal_account',
  'admin_support',
  'public_admin',
  'education',
  'health',
  'arts_sport',
  'personal_household',
] as const;
const columns21 = [
  'agri',
  'mining',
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
  'public_admin',
  'education',
  'health',
  'social_care',
  'arts_sport',
  'personal_household',
] as const;
const columns22 = [
  'agri',
  'mining',
  'mfg_food',
  'mfg_process',
  'utilities',
  'construction',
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
const columns23 = [
  'agri',
  'utilities',
  'construction',
  'wholesale',
  'retail',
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
  'personal_household',
] as const;
const columns24 = [
  'agri',
  'mining',
  'utilities',
  'construction',
  'wholesale',
  'retail',
  'transport',
  'hotels',
  'info_comms',
  'banking',
  'insurance',
  'real_estate',
  'public_admin',
  'education',
  'health',
  'arts_sport',
  'personal_household',
] as const;
const columns25 = [
  'agri',
  'mining',
  'mfg_light',
  'mfg_metal',
  'utilities',
  'construction',
  'wholesale',
  'retail',
  'transport',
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
const columns26 = [
  'agri',
  'mfg_metal',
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
const columns27 = [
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
const columns28 = [
  'agri',
  'mining',
  'utilities',
  'construction',
  'wholesale',
  'retail',
  'transport',
  'hotels',
  'food_service',
  'info_comms',
  'real_estate',
  'legal_account',
  'admin_support',
  'public_admin',
  'education',
  'health',
  'arts_sport',
  'personal_household',
] as const;
const columns29 = [
  'mining',
  'mfg_food',
  'mfg_light',
  'mfg_metal',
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
  'admin_support',
  'public_admin',
  'education',
  'health',
  'social_care',
  'arts_sport',
  'personal_household',
] as const;
const columns30 = [
  'agri',
  'mining',
  'mfg_food',
  'mfg_light',
  'mfg_metal',
  'mfg_elec_veh',
  'utilities',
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
  'public_admin',
  'education',
  'health',
  'social_care',
  'arts_sport',
  'personal_household',
] as const;
const columns31 = [
  'agri',
  'mining',
  'mfg_food',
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
  'admin_support',
  'public_admin',
  'education',
  'health',
  'arts_sport',
  'personal_household',
] as const;
const columns32 = [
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
  'admin_support',
  'public_admin',
  'education',
  'health',
  'arts_sport',
  'personal_household',
] as const;
const columns33 = [
  'agri',
  'mining',
  'mfg_light',
  'mfg_process',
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
  'prof_other',
  'public_admin',
  'education',
  'health',
  'social_care',
  'arts_sport',
  'personal_household',
] as const;
const columns34 = [
  'agri',
  'mining',
  'mfg_light',
  'mfg_metal',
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
const columns35 = [
  'agri',
  'mining',
  'utilities',
  'construction',
  'wholesale',
  'retail',
  'hotels',
  'food_service',
  'info_comms',
  'legal_account',
  'admin_support',
  'public_admin',
  'education',
  'health',
  'arts_sport',
  'personal_household',
] as const;
const columns36 = [
  'agri',
  'mining',
  'mfg_metal',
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
const columns37 = [
  'agri',
  'mining',
  'construction',
  'wholesale',
  'retail',
  'transport',
  'logistics',
  'hotels',
  'food_service',
  'banking',
  'insurance',
  'legal_account',
  'admin_support',
  'public_admin',
  'education',
  'health',
  'social_care',
  'personal_household',
] as const;
const columns38 = [
  'agri',
  'mining',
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
  'insurance',
  'real_estate',
  'legal_account',
  'admin_support',
  'public_admin',
  'education',
  'health',
  'arts_sport',
  'personal_household',
] as const;
const columns39 = [
  'agri',
  'mining',
  'mfg_process',
  'mfg_metal',
  'utilities',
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
  'public_admin',
  'education',
  'health',
  'social_care',
  'arts_sport',
  'personal_household',
] as const;
const columns40 = [
  'agri',
  'mining',
  'mfg_light',
  'mfg_process',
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
const columns41 = [
  'agri',
  'mining',
  'mfg_light',
  'mfg_process',
  'mfg_metal',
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
  'mfg_food',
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
  'insurance',
  'real_estate',
  'legal_account',
  'admin_support',
  'public_admin',
  'education',
  'health',
  'arts_sport',
  'personal_household',
] as const;
const columns43 = [
  'agri',
  'mining',
  'mfg_metal',
  'utilities',
  'construction',
  'retail',
  'transport',
  'logistics',
  'hotels',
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
const columns44 = [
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
const columns45 = [
  'mfg_metal',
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
  'admin_support',
  'public_admin',
  'education',
  'health',
  'social_care',
  'personal_household',
] as const;
const columns46 = [
  'agri',
  'mining',
  'mfg_food',
  'mfg_light',
  'mfg_elec_veh',
  'utilities',
  'construction',
  'wholesale',
  'retail',
  'transport',
  'hotels',
  'food_service',
  'info_comms',
  'banking',
  'insurance',
  'real_estate',
  'legal_account',
  'public_admin',
  'education',
  'health',
  'social_care',
  'arts_sport',
  'personal_household',
] as const;
const columns47 = [
  'mfg_light',
  'mfg_process',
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
const columns48 = [
  'mining',
  'mfg_food',
  'mfg_light',
  'mfg_elec_veh',
  'logistics',
  'real_estate',
  'prof_other',
  'admin_support',
  'arts_sport',
  'personal_household',
] as const;
const columns49 = [
  'utilities',
  'construction',
  'wholesale',
  'retail',
  'hotels',
  'food_service',
  'info_comms',
  'insurance',
  'legal_account',
  'public_admin',
  'education',
  'health',
] as const;
const columns50 = [
  'agri',
  'mining',
  'construction',
  'wholesale',
  'retail',
  'hotels',
  'food_service',
  'info_comms',
  'legal_account',
  'admin_support',
  'public_admin',
  'education',
  'health',
  'arts_sport',
  'personal_household',
] as const;
const columns51 = [
  'construction',
  'wholesale',
  'retail',
  'hotels',
  'food_service',
  'insurance',
  'real_estate',
  'legal_account',
  'public_admin',
  'education',
  'health',
  'personal_household',
] as const;
const columns52 = [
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
const columns53 = [
  'agri',
  'mining',
  'mfg_food',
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
  'admin_support',
  'public_admin',
  'education',
  'health',
  'social_care',
  'arts_sport',
  'personal_household',
] as const;
const columns54 = [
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
  'admin_support',
  'public_admin',
  'education',
  'health',
  'arts_sport',
  'personal_household',
] as const;
const columns55 = [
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
const columns56 = [
  'agri',
  'mining',
  'utilities',
  'construction',
  'wholesale',
  'retail',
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
  'arts_sport',
  'personal_household',
] as const;
const columns57 = [
  'agri',
  'mfg_food',
  'mfg_light',
  'mfg_process',
  'utilities',
  'construction',
  'wholesale',
  'retail',
  'transport',
  'hotels',
  'food_service',
  'banking',
  'real_estate',
  'legal_account',
  'public_admin',
  'education',
  'health',
  'personal_household',
] as const;
const columns58 = [
  'mining',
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
  'insurance',
  'real_estate',
  'legal_account',
  'prof_other',
  'admin_support',
  'public_admin',
  'education',
  'health',
  'arts_sport',
  'personal_household',
] as const;
const columns59 = [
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
  'real_estate',
  'legal_account',
  'admin_support',
  'public_admin',
  'education',
  'health',
  'arts_sport',
  'personal_household',
] as const;
const columns60 = [
  'agri',
  'mining',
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
  'admin_support',
  'public_admin',
  'education',
  'health',
  'social_care',
  'arts_sport',
  'personal_household',
] as const;
const columns61 = [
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
const columns62 = [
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
const columns63 = [
  'agri',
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
  'social_care',
  'personal_household',
] as const;
const columns64 = [
  'mining',
  'mfg_elec_veh',
  'transport',
  'prof_other',
  'admin_support',
  'arts_sport',
] as const;
const columns65 = [
  'mining',
  'utilities',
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
  'public_admin',
  'education',
  'health',
  'social_care',
  'arts_sport',
  'personal_household',
] as const;
const columns66 = [
  'agri',
  'utilities',
  'construction',
  'wholesale',
  'retail',
  'logistics',
  'food_service',
  'info_comms',
  'banking',
  'legal_account',
  'admin_support',
  'public_admin',
  'education',
  'health',
  'personal_household',
] as const;
const columns67 = [
  'agri',
  'mfg_process',
  'mfg_metal',
  'construction',
  'wholesale',
  'retail',
  'transport',
  'hotels',
  'food_service',
  'banking',
  'real_estate',
  'legal_account',
  'public_admin',
  'education',
  'health',
  'personal_household',
] as const;
const columns68 = [
  'mining',
  'mfg_food',
  'mfg_light',
  'mfg_elec_veh',
  'utilities',
  'info_comms',
  'prof_other',
] as const;
const columns69 = [
  'agri',
  'mining',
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
const columns70 = [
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
  'insurance',
  'real_estate',
  'legal_account',
  'prof_other',
  'public_admin',
  'education',
  'health',
  'social_care',
  'arts_sport',
  'personal_household',
] as const;
const columns71 = [
  'agri',
  'mining',
  'mfg_food',
  'mfg_light',
  'mfg_process',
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
const columns72 = [
  'agri',
  'mining',
  'mfg_light',
  'mfg_process',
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
  'social_care',
  'arts_sport',
  'personal_household',
] as const;
const columns73 = [
  'agri',
  'mining',
  'utilities',
  'construction',
  'wholesale',
  'retail',
  'transport',
  'hotels',
  'food_service',
  'banking',
  'insurance',
  'real_estate',
  'legal_account',
  'admin_support',
  'public_admin',
  'education',
  'health',
  'personal_household',
] as const;
const columns74 = [
  'agri',
  'mining',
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
  'admin_support',
  'public_admin',
  'education',
  'health',
  'personal_household',
] as const;
const columns75 = [
  'agri',
  'mining',
  'mfg_food',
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
const columns76 = [
  'agri',
  'mining',
  'mfg_process',
  'mfg_elec_veh',
  'utilities',
  'construction',
  'wholesale',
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
const columns77 = [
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
  'social_care',
  'arts_sport',
  'personal_household',
] as const;
const columns78 = [
  'agri',
  'mfg_food',
  'construction',
  'wholesale',
  'retail',
  'hotels',
  'food_service',
  'real_estate',
  'legal_account',
  'admin_support',
  'public_admin',
  'education',
  'health',
  'social_care',
  'personal_household',
] as const;
const columns79 = [
  'mfg_process',
  'utilities',
  'construction',
  'wholesale',
  'retail',
  'hotels',
  'food_service',
  'info_comms',
  'banking',
  'legal_account',
  'public_admin',
  'education',
  'health',
  'social_care',
  'arts_sport',
  'personal_household',
] as const;
const columns80 = [
  'agri',
  'mining',
  'construction',
  'wholesale',
  'retail',
  'hotels',
  'food_service',
  'info_comms',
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
const columns81 = [
  'agri',
  'mining',
  'utilities',
  'construction',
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
  'personal_household',
] as const;
const columns82 = [
  'agri',
  'mining',
  'utilities',
  'construction',
  'wholesale',
  'retail',
  'transport',
  'hotels',
  'food_service',
  'info_comms',
  'banking',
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
const columns83 = [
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
  'insurance',
  'legal_account',
  'admin_support',
  'public_admin',
  'education',
  'health',
  'social_care',
  'arts_sport',
  'personal_household',
] as const;
const columns84 = [
  'agri',
  'mining',
  'utilities',
  'construction',
  'wholesale',
  'retail',
  'transport',
  'hotels',
  'food_service',
  'info_comms',
  'banking',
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
  'admin_support',
  'public_admin',
  'education',
  'health',
  'social_care',
  'arts_sport',
  'personal_household',
] as const;
const columns86 = [
  'agri',
  'mining',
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
  'banking',
  'real_estate',
  'legal_account',
  'public_admin',
  'education',
  'health',
  'social_care',
  'arts_sport',
  'personal_household',
] as const;
const columns87 = [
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
const columns88 = [
  'agri',
  'mining',
  'utilities',
  'construction',
  'wholesale',
  'retail',
  'transport',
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
const columns89 = [
  'mfg_food',
  'mfg_light',
  'mfg_metal',
  'mfg_elec_veh',
  'logistics',
  'info_comms',
  'admin_support',
  'social_care',
  'arts_sport',
  'personal_household',
] as const;
const columns90 = [
  'agri',
  'mining',
  'utilities',
  'construction',
  'wholesale',
  'retail',
  'transport',
  'hotels',
  'food_service',
  'info_comms',
  'banking',
  'insurance',
  'legal_account',
  'admin_support',
  'public_admin',
  'education',
  'health',
  'arts_sport',
  'personal_household',
] as const;
const columns91 = [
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
  'insurance',
  'real_estate',
  'legal_account',
  'public_admin',
  'education',
  'health',
  'arts_sport',
  'personal_household',
] as const;
const columns92 = [
  'agri',
  'mining',
  'mfg_food',
  'mfg_metal',
  'utilities',
  'construction',
  'wholesale',
  'retail',
  'hotels',
  'food_service',
  'banking',
  'insurance',
  'real_estate',
  'legal_account',
  'public_admin',
  'education',
  'health',
  'social_care',
  'personal_household',
] as const;
const columns93 = [
  'agri',
  'mining',
  'utilities',
  'construction',
  'wholesale',
  'retail',
  'transport',
  'hotels',
  'food_service',
  'info_comms',
  'legal_account',
  'admin_support',
  'public_admin',
  'education',
  'health',
  'arts_sport',
  'personal_household',
] as const;
const columns94 = [
  'agri',
  'mining',
  'utilities',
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
  'social_care',
  'arts_sport',
] as const;
const columns95 = [
  'mining',
  'mfg_food',
  'logistics',
  'insurance',
  'legal_account',
  'arts_sport',
] as const;
const columns96 = [
  'wholesale',
  'retail',
  'hotels',
  'food_service',
  'info_comms',
  'banking',
  'real_estate',
  'admin_support',
  'public_admin',
  'education',
  'health',
  'personal_household',
] as const;
const columns97 = [
  'agri',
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
  'admin_support',
  'public_admin',
  'education',
  'health',
  'social_care',
  'arts_sport',
  'personal_household',
] as const;
const columns98 = [
  'agri',
  'wholesale',
  'food_service',
  'info_comms',
  'banking',
  'legal_account',
  'personal_household',
] as const;
const columns99 = [
  'mining',
  'construction',
  'hotels',
  'admin_support',
  'public_admin',
  'education',
  'health',
] as const;
const columns100 = [
  'agri',
  'mining',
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
  'admin_support',
  'public_admin',
  'education',
  'health',
  'social_care',
  'personal_household',
] as const;
const columns101 = [
  'agri',
  'mfg_food',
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
  'admin_support',
  'public_admin',
  'education',
  'health',
  'social_care',
  'arts_sport',
  'personal_household',
] as const;
const columns102 = [
  'utilities',
  'construction',
  'wholesale',
  'retail',
  'logistics',
  'hotels',
  'food_service',
  'info_comms',
  'banking',
  'legal_account',
  'admin_support',
  'public_admin',
  'education',
  'health',
  'social_care',
  'arts_sport',
  'personal_household',
] as const;
const list = measures(
  'share',
  from.ilostatStatusKind,
  'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 C10 C11 C12, {year}',
  { error: noneKnown },
);

export const workForThemselves = {
  USA: list.of(
    row(INDUSTRIES)([
      0.2839, 0.006834, 0.03249, 0.05663, 0.01283, 0.03498, 0.02513, 0.01254, 0.1281, 0.03347,
      0.0409, 0.1016, 0.05256, 0.01929, 0.0222, 0.04982, 0.03247, 0.03903, 0.1565, 0.1028, 0.09763,
      0.1296, 0.004649, 0.01397, 0.02713, 0.06062, 0.08088, 0.1345,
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
          arts_sport: 'R90 R91 R92 R93,',
          personal_household: 'S94 S95 S96 T97,',
        },
        ' 2025',
      ),
    },
  ),
  AFG: joined(
    list.of(
      row(columns)([
        0.9684, 0.5792, 0.4962, 0.6253, 0.9035, 0.4128, 0.5853, 1, 0, 0.04809, 0.0217, 0.1277,
      ]),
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
          real_estate:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 L68, 2021',
          admin_support:
            'EMP_TEMP_SEX_STE_ECO_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 N, 2021',
          public_admin:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 O84 U99, 2021',
          education:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 P85, 2021',
          health:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 Q86, 2021',
        },
      },
    ),
    list.of({ hotels: 0.565, arts_sport: 1, personal_household: 0.8494 }, 2017, {
      at: {
        hotels:
          'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 I55, 2017',
        arts_sport:
          'EMP_TEMP_SEX_STE_ECO_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 R, 2017',
        personal_household:
          'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 S94 S95 S96 T97, 2017',
      },
    }),
  ),
  AGO: joined(
    list.of(
      row(columns2)([
        0.974, 0.2208, 0.7691, 0.2103, 0.5096, 0.4667, 0.8563, 0.01926, 0.2908, 0.1836, 0.3792,
        0.03548, 0.004059, 0.02722, 0.0823, 0, 0.1325, 0.2792,
      ]),
      2025,
      {
        at: {
          agri: 'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 A01 A02 A03, 2025',
          mining:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 B05 B06 B07 B08 B09, 2025',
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
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 S94 S95 S96 T97 T98, 2025',
        },
      },
    ),
    list.of({ mfg_metal: 0.5851, transport: 0.3791, info_comms: 0.2032, insurance: 0 }, 2024, {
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
    }),
    list.of({ admin_support: 0.05538 }, 2020, {
      at: 'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 N77 N78 N79 N80 N81 N82, 2020',
    }),
  ),
  ALB: joined(
    list.of({ agri: 0.9714 }, 2023, {
      at: 'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 A01 A02 A03, 2023',
    }),
    list.of(
      row(columns3)([
        0.02407, 0.1223, 0.424, 0.1867, 0.5984, 0.4812, 0.1318, 0.21, 0.4896, 0.1941, 0.0456,
        0.2707, 0.6667, 0.5544, 0.138, 0.002116, 0.01617, 0.06307, 0.3375, 0.3461, 0.5697,
      ]),
      2024,
      {
        at: {
          mining:
            'EMP_TEMP_SEX_STE_ECO_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 B, 2024',
          mfg_light:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 C13 C14 C15 C16 C17 C18 C31 C32, 2024',
          construction:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 F41 F42 F43, 2024',
          wholesale:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 G46, 2024',
          retail:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 G45 G47, 2024',
          transport:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 H49 H50 H51, 2024',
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
          admin_support:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 N77 N78 N79 N80 N81 N82, 2024',
          public_admin:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 O84 U99, 2024',
          education:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 P85, 2024',
          health:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 Q86, 2024',
          social_care:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 Q87 Q88, 2024',
          arts_sport:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 R90 R91 R92 R93, 2024',
          personal_household:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 S94 S95 S96 T97, 2024',
        },
      },
    ),
    list.of({ mfg_food: 0.3486 }, 2016),
    list.of({ mfg_process: 0.125 }, 2018, {
      at: 'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 C19 C20 C21 C22 C23, 2018',
    }),
    list.of({ mfg_metal: 0.3938 }, 2017, {
      at: 'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 C24 C25 C28 C33, 2017',
    }),
    list.of({ utilities: 0.08066 }, 2020, {
      at: 'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 D35 E36 E37 E38 E39, 2020',
    }),
    list.of({ prof_other: 0.2943 }, 2022, {
      at: 'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 M70 M71 M72 M73 M74 M75, 2022',
    }),
  ),
  ARE: joined(
    list.of({ agri: 0.0259 }, 2022, {
      at: 'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 A01 A02 A03, 2022',
    }),
    list.of(
      row(columns4)([
        0, 0.0512, 0.0508, 0.006294, 0.01772, 0, 0, 0.01847, 0.1284, 0.1031, 0.01511, 0, 0, 0.04576,
        0.05045, 0.04842, 0, 0.06774, 0.1128, 0.1129, 0.02541, 0, 0.02461, 0.009587, 0, 0.09153,
        0.01919,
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
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 N77 N78 N79 N80 N81 N82, 2025',
          public_admin:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 O84 U99, 2025',
          education:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 P85, 2025',
          health:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 Q86, 2025',
          social_care:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 Q87 Q88, 2025',
          arts_sport:
            'EMP_TEMP_SEX_STE_ECO_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 R, 2025',
          personal_household:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 S94 S95 S96 T97 T98, 2025',
        },
      },
    ),
  ),
  ARG: joined(
    list.of(
      row(columns5)([
        0.228, 0.4332, 0.1028, 0.3022, 0.02714, 0.1171, 0.4434, 0.4512, 0.4361, 0.319, 0.1238,
        0.05463, 0.2927, 0.1799, 0.08215, 0.1008, 0.3075, 0.5356, 0.4697, 0.2348, 0, 0.0154, 0.2078,
        0.06253, 0.2168, 0.2602,
      ]),
      2025,
      {
        at: {
          agri: 'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 A01 A02 A03, 2025',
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
          construction:
            'EMP_TEMP_SEX_STE_ECO_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 F, 2025',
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
          public_admin:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 O84 U99, 2025',
          education:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 P85, 2025',
          health:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 Q86, 2025',
          social_care:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 Q87 Q88, 2025',
          arts_sport:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 R90 R91 R92 R93, 2025',
          personal_household:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 S94 S95 S96 T97, 2025',
        },
      },
    ),
    list.of({ mining: 0.006959, mfg_food: 0.3165 }, 2023, {
      at: words(
        'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 ',
        { mining: 'B05 B06 B07 B08 B09,', mfg_food: 'C10 C11 C12,' },
        ' 2023',
      ),
    }),
  ),
  ARM: joined(
    list.of(
      row(columns6)([
        0.9139, 0, 0.03215, 0, 0.2011, 0.09959, 0.2425, 0, 0, 0.05131, 0.06292, 0, 0, 0, 0, 0, 0,
        0.02974, 0.02188, 0.04089, 0.399,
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
          wholesale:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 G46, 2023',
          retail:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 G45 G47, 2023',
          logistics:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 H52 H53, 2023',
          hotels:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 I55, 2023',
          food_service:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 I56, 2023',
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
          education:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 P85, 2023',
          health:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 Q86, 2023',
          arts_sport:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 R90 R91 R92 R93, 2023',
          personal_household:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 S94 S95 S96 T97, 2023',
        },
      },
    ),
    list.of({ mfg_light: 0.1155 }, 2017, {
      at: 'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 C13 C14 C15 C16 C17 C18 C31 C32, 2017',
    }),
    list.of({ mfg_metal: 0.244 }, 2019, {
      at: 'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 C24 C25 C28 C33, 2019',
    }),
    list.of({ social_care: 0 }, 2021, {
      at: 'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 Q87 Q88, 2021',
    }),
  ),
  AUS: joined(
    list.of(
      row(columns7)([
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
    list.of({ mfg_food: 0.08547 }, 2024),
  ),
  AUT: joined(
    list.of({ agri: 0.7012 }, 2024, {
      at: 'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 A01 A02 A03, 2024',
    }),
    list.of(
      row(columns8)([
        0, 0.09689, 0.03263, 0.04264, 0.01999, 0.03748, 0.1229, 0.06389, 0.1015, 0.12, 0.1067,
        0.1193, 0.1607, 0.1822, 0.08989, 0.01395, 0.2622, 0.2448, 0.2696, 0.122, 0.2378, 0.1252,
        0.156, 0.04914, 0.3144, 0.2805,
      ]),
      2025,
      {
        at: {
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
          utilities:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 D35 E36 E37 E38 E39, 2025',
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
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 N77 N78 N79 N80 N81 N82, 2025',
          public_admin:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 O84 U99, 2025',
          education:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 P85, 2025',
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
    list.of({ mfg_food: 0.05367 }, 2018),
  ),
  BDI: list.of(
    row(columns9)([
      0.932, 0.2536, 0, 0.161, 0.691, 0.8112, 0, 0.5444, 0.1549, 0, 0, 0.4409, 0.1432, 0.1992,
      0.1162, 0.1023, 0.5287, 0.2823,
    ]),
    2020,
    {
      at: {
        agri: 'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 A01 A02 A03, 2020',
        mining:
          'EMP_TEMP_SEX_STE_ECO_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 B, 2020',
        utilities:
          'EMP_TEMP_SEX_STE_ECO_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 D E, 2020',
        construction:
          'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 F41 F42 F43, 2020',
        wholesale:
          'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 G46, 2020',
        retail:
          'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 G45 G47, 2020',
        hotels:
          'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 I55, 2020',
        food_service:
          'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 I56, 2020',
        info_comms:
          'EMP_TEMP_SEX_STE_ECO_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 J, 2020',
        banking:
          'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 K64 K66, 2020',
        insurance:
          'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 K65, 2020',
        legal_account:
          'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 M69, 2020',
        admin_support:
          'EMP_TEMP_SEX_STE_ECO_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 N, 2020',
        public_admin:
          'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 O84 U99, 2020',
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
  BEN: list.of(
    row(columns10)([
      0.9708, 0.4681, 0.917, 0.4347, 0.5165, 0.7979, 0.9273, 0, 0.8977, 0.3476, 0.3415, 0, 0.7494,
      0.1499, 0.1442, 0, 0.04046, 0.396, 0.6117, 0.4932,
    ]),
    2022,
    {
      at: {
        agri: 'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 A01 A02 A03, 2022',
        mining:
          'EMP_TEMP_SEX_STE_ECO_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 B, 2022',
        mfg_food:
          'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 C10 C11 C12, 2022',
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
        banking:
          'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 K64 K66, 2022',
        insurance:
          'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 K65, 2022',
        real_estate:
          'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 L68, 2022',
        legal_account:
          'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 M69, 2022',
        admin_support:
          'EMP_TEMP_SEX_STE_ECO_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 N, 2022',
        public_admin:
          'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 O84, 2022',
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
  BFA: joined(
    list.of(
      row(columns11)([
        0.9581, 0.5325, 0.3477, 0.3389, 0.7556, 0.8481, 0, 0.7951, 0.1782, 0, 0, 0.5274, 0, 0.2817,
        0.5436, 0.05444, 0.2328, 0.8351, 0.6672,
      ]),
      2023,
      {
        at: {
          agri: 'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 A01 A02 A03, 2023',
          mining:
            'EMP_TEMP_SEX_STE_ECO_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 B, 2023',
          utilities:
            'EMP_TEMP_SEX_STE_ECO_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 D E, 2023',
          construction:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 F41 F42 F43, 2023',
          wholesale:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 G46, 2023',
          retail:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 G45 G47, 2023',
          logistics:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 H52 H53, 2023',
          food_service:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 I56, 2023',
          info_comms:
            'EMP_TEMP_SEX_STE_ECO_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 J, 2023',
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
          education:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 P85, 2023',
          health:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 Q86, 2023',
          arts_sport:
            'EMP_TEMP_SEX_STE_ECO_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 R, 2023',
          personal_household:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 S94 S95 S96 T97 T98, 2023',
        },
      },
    ),
    list.of({ hotels: 0, social_care: 0 }, 2022, {
      at: words(
        'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 ',
        { hotels: 'I55,', social_care: 'Q87 Q88,' },
        ' 2022',
      ),
    }),
  ),
  BGD: joined(
    list.of(
      row(columns12)([
        0.8591, 0.1109, 0.2775, 0.1342, 0.1255, 0.2977, 0.2146, 0.123, 0.1059, 0.7487, 0.8175,
        0.5351, 0.05983, 0.2472, 0.7691, 0.3084, 0.09129, 0, 0.6171, 0.5281, 0.07963, 0.1397,
        0.2479, 0.5639, 0.4086,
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
          wholesale:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 G46, 2024',
          retail:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 G45 G47, 2024',
          transport:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 H49 H50 H51, 2024',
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
          public_admin:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 O84, 2024',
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
    list.of({ prof_other: 0.2856, social_care: 0.3091 }, 2022, {
      at: words(
        'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 ',
        { prof_other: 'M70 M71 M72 M73 M74 M75,', social_care: 'Q87 Q88,' },
        ' 2022',
      ),
    }),
    list.of({ admin_support: 0.4256 }, 2023, {
      at: 'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 N77 N78 N79 N80 N81 N82, 2023',
    }),
  ),
  BHS: joined(
    list.of(
      row(columns13)([
        0.4898, 0, 0.2744, 0, 0.216, 0.304, 0, 0, 0.164, 0.1613, 0, 0, 0.1445, 0.0247, 0.02142,
        0.06342, 0, 0.1077, 0.3241,
      ]),
      2024,
      {
        at: {
          agri: 'EMP_TEMP_SEX_STE_ECO_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 A, 2024',
          utilities:
            'EMP_TEMP_SEX_STE_ECO_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 D E, 2024',
          construction:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 F41 F42 F43, 2024',
          wholesale:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 G46, 2024',
          retail:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 G45 G47, 2024',
          transport:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 H49 H50 H51, 2024',
          logistics:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 H52 H53, 2024',
          hotels:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 I55, 2024',
          food_service:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 I56, 2024',
          info_comms:
            'EMP_TEMP_SEX_STE_ECO_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 J, 2024',
          insurance:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 K65, 2024',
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
          social_care:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 Q87 Q88, 2024',
          arts_sport:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 R90 R91 R92 R93, 2024',
          personal_household:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 S94 S95 S96 T97, 2024',
        },
      },
    ),
    list.of({ mining: 0.111, admin_support: 0.1952 }, 2023, {
      at: {
        mining:
          'EMP_TEMP_SEX_STE_ECO_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 B, 2023',
        admin_support:
          'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 N77 N78 N79 N80 N81 N82, 2023',
      },
    }),
  ),
  BIH: joined(
    list.of(
      row(columns14)([
        0.8494, 0.07565, 0.0913, 0.04211, 0.08553, 0.03274, 0.02498, 0.1316, 0.05811, 0.1135,
        0.1225, 0.1112, 0.08127, 0.08979, 0.04823, 0.01975, 0, 0, 0.147, 0.1886, 0.08939, 0.008729,
        0.03065, 0.02521, 0.01463, 0.02896, 0.3834,
      ]),
      2025,
      {
        at: {
          agri: 'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 A01 A02 A03, 2025',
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
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 O84 U99, 2025',
          education:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 P85, 2025',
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
    list.of({ mining: 0 }, 2024, {
      at: 'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 B05 B06 B07 B08 B09, 2024',
    }),
  ),
  BLR: joined(
    list.of(
      row(columns15)([
        0.003759, 0, 0.01427, 0.03789, 0.003896, 0.005379, 0, 0, 0.03829, 0.01824, 0.01424, 0.00528,
        0, 0.1444, 0, 0.04345, 0, 0, 0.04459, 0, 0.1138, 0, 0.009626, 0, 0, 0.01228, 0.1608,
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
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 S94 S95 S96 T97 T98, 2025',
        },
      },
    ),
    list.of({ admin_support: 0.03295 }, 2024, {
      at: 'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 N77 N78 N79 N80 N81 N82, 2024',
    }),
  ),
  BOL: joined(
    list.of(
      row(columns16)([
        0.947, 0.4535, 0.6778, 0.7976, 0.5464, 0.3147, 0.4651, 0.366, 0.7644, 0.8918, 0.6466,
        0.1846, 0.6635, 0.3297, 0.1075, 0, 0.6735, 0.7537, 0.5503, 0, 0.05739, 0.2089, 0.313,
        0.3751,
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
    list.of({ mfg_process: 0.3104 }, 2019, {
      at: 'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 C19 C20 C21 C22 C23, 2019',
    }),
    list.of({ mfg_elec_veh: 0.4402 }, 2018, {
      at: 'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 C26 C27 C29 C30, 2018',
    }),
    list.of({ prof_other: 0.7681 }, 2024, {
      at: 'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 M70 M71 M72 M73 M74 M75, 2024',
    }),
    list.of({ arts_sport: 0.5185 }, 2023, {
      at: 'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 R90 R91 R92 R93, 2023',
    }),
  ),
  BRA: list.of(
    row(INDUSTRIES)([
      0.5401, 0.04802, 0.1521, 0.3579, 0.07653, 0.2089, 0.01775, 0.03534, 0.529, 0.3832, 0.3189,
      0.5148, 0.4164, 0.06901, 0.4533, 0.2067, 0.1301, 0.06806, 0.4875, 0.4344, 0.5026, 0.1379, 0,
      0.05551, 0.1778, 0.06981, 0.4531, 0.3139,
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
          arts_sport: 'R90 R91 R92 R93,',
          personal_household: 'S94 S95 S96 T97,',
        },
        ' 2025',
      ),
    },
  ),
  BRB: joined(
    list.of(
      row(columns17)([
        0.4619, 0, 0, 0.4159, 0.09757, 0.2967, 0.3155, 0.2695, 0.01994, 0.1371, 0.1792, 0, 0,
        0.2604, 0.09884, 0.04585, 0.02431, 0.06207, 0, 0.169, 0.4259,
      ]),
      2024,
      {
        at: {
          agri: 'EMP_TEMP_SEX_STE_ECO_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 A, 2024',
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
          transport:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 H49 H50 H51, 2024',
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
          insurance:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 K65, 2024',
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
          social_care:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 Q87 Q88, 2024',
          arts_sport:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 R90 R91 R92 R93, 2024',
          personal_household:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 S94 S95 S96 T97 T98, 2024',
        },
      },
    ),
    list.of({ admin_support: 0.166 }, 2019, {
      at: 'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 N77 N78 N79 N80 N81 N82, 2019',
    }),
  ),
  BRN: joined(
    list.of({ agri: 0.3596 }, 2019, {
      at: 'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 A01 A02 A03, 2019',
    }),
    list.of(
      row(columns18)([
        0, 0, 0.02895, 0.04178, 0.1984, 0.1663, 0.07996, 0, 0.1609, 0, 0, 0, 0.06693, 0, 0.01511, 0,
        0, 0.1213, 0.05289,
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
          education:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 P85, 2025',
          health:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 Q86, 2025',
          social_care:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 Q87 Q88, 2025',
          arts_sport:
            'EMP_TEMP_SEX_STE_ECO_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 R, 2025',
          personal_household:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 S94 S95 S96 T97, 2025',
        },
      },
    ),
    list.of({ mfg_metal: 0, banking: 0 }, 2022, {
      at: words(
        'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 ',
        { mfg_metal: 'C24 C25 C28 C33,', banking: 'K64 K66,' },
        ' 2022',
      ),
    }),
    list.of({ info_comms: 0 }, 2021, {
      at: 'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 J58 J59 J60 J61 J62 J63, 2021',
    }),
  ),
  BTN: joined(
    list.of(
      row(columns19)([
        0.9848, 0.08222, 0, 0.1477, 0.5282, 0.7546, 0.1655, 0.1274, 0.7679, 0, 0, 0.3529, 0.354,
        0.1287, 0.004269, 0.01637, 0, 0.356, 0.1725,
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
          admin_support:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 N77 N78 N79 N80 N81 N82, 2025',
          public_admin:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 O84 U99, 2025',
          education:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 P85, 2025',
          health:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 Q86, 2025',
          arts_sport:
            'EMP_TEMP_SEX_STE_ECO_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 R, 2025',
          personal_household:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 S94 S95 S96 T97, 2025',
        },
      },
    ),
    list.of({ info_comms: 0 }, 2024, {
      at: 'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 J58 J59 J60 J61 J62 J63, 2024',
    }),
    list.of({ social_care: 0 }, 2021, {
      at: 'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 Q87 Q88, 2021',
    }),
  ),
  BWA: joined(
    list.of({ agri: 0.7876 }, 2020, {
      at: 'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 A01 A02 A03, 2020',
    }),
    list.of(
      row(columns20)([
        0.1662, 0.1694, 0.6008, 0.1266, 0.4611, 0, 0.09022, 0.3902, 0, 0, 0, 0, 0.2834, 0.06565,
        0.07941, 0.07152, 0.1243, 0.2962, 0.4443,
      ]),
      2024,
      {
        at: {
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
          insurance:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 K65, 2024',
          real_estate:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 L68, 2024',
          legal_account:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 M69, 2024',
          admin_support:
            'EMP_TEMP_SEX_STE_ECO_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 N, 2024',
          public_admin:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 O84 U99, 2024',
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
    list.of({ social_care: 0 }, 2022, {
      at: 'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 Q87 Q88, 2022',
    }),
  ),
  CHE: joined(
    list.of(
      row(columns21)([
        0.6735, 0, 0.1456, 0.2539, 0.1457, 0.0682, 0.07973, 0.2305, 0.1445, 0.1903, 0.1036, 0.0797,
        0.1723, 0.2726, 0.1438, 0.07794, 0, 0.2567, 0.3204, 0.2495, 0.1891, 0, 0.05032, 0.1821,
        0.02845, 0.1474, 0.2227,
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
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 N77 N78 N79 N80 N81 N82, 2025',
          public_admin:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 O84 U99, 2025',
          education:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 P85, 2025',
          health:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 Q86, 2025',
          social_care:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 Q87 Q88, 2025',
          arts_sport:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 R90 R91 R92 R93, 2025',
          personal_household:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 S94 S95 S96 T97, 2025',
        },
      },
    ),
    list.of({ mfg_process: 0.09963 }, 2023, {
      at: 'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 C19 C20 C21 C22 C23, 2023',
    }),
  ),
  CHL: list.of(
    row(columns22)([
      0.3302, 0.05603, 0.3472, 0.1493, 0.1447, 0.3837, 0.4281, 0.3781, 0.1475, 0.1767, 0.3789,
      0.169, 0.05709, 0.07508, 0.3247, 0.3874, 0.4154, 0.1942, 0.03638, 0.0735, 0.1238, 0.1108,
      0.372, 0.4083,
    ]),
    2020,
    {
      at: words(
        'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 ',
        {
          agri: 'A01 A02 A03,',
          mining: 'B05 B06 B07 B08 B09,',
          mfg_food: 'C10 C11 C12,',
          mfg_process: 'C19 C20 C21 C22 C23,',
          utilities: 'D35 E36 E37 E38 E39,',
          construction: 'F41 F42 F43,',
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
          arts_sport: 'R90 R91 R92 R93,',
          personal_household: 'S94 S95 S96 T97,',
        },
        ' 2020',
      ),
    },
  ),
  CIV: joined(
    list.of(
      row(columns23)([
        0.9095, 0.3553, 0.404, 0.6891, 0.877, 0, 0.8564, 0.4868, 0.1577, 0, 0.482, 0, 0.05251,
        0.09145, 0.02461, 0.336, 0.5394,
      ]),
      2019,
      {
        at: {
          agri: 'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 A01 A02 A03, 2019',
          utilities:
            'EMP_TEMP_SEX_STE_ECO_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 D E, 2019',
          construction:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 F41 F42 F43, 2019',
          wholesale:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 G46, 2019',
          retail:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 G45 G47, 2019',
          hotels:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 I55, 2019',
          food_service:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 I56, 2019',
          info_comms:
            'EMP_TEMP_SEX_STE_ECO_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 J, 2019',
          banking:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 K64 K66, 2019',
          insurance:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 K65, 2019',
          real_estate:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 L68, 2019',
          legal_account:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 M69, 2019',
          admin_support:
            'EMP_TEMP_SEX_STE_ECO_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 N, 2019',
          public_admin:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 O84, 2019',
          education:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 P85, 2019',
          health:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 Q86, 2019',
          personal_household:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 S94 S95 S96 T97 T98, 2019',
        },
      },
    ),
    list.of({ mining: 0.2352, arts_sport: 0.3464 }, 2022, {
      at: words(
        'EMP_TEMP_SEX_STE_ECO_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 ',
        { mining: 'B,', arts_sport: 'R,' },
        ' 2022',
      ),
    }),
  ),
  COL: list.of(
    row(INDUSTRIES)([
      0.6335, 0.4098, 0.2196, 0.5167, 0.1002, 0.3609, 0.07358, 0.3421, 0.4763, 0.2081, 0.5256,
      0.6797, 0.5686, 0.1038, 0.4658, 0.1964, 0.1184, 0.1109, 0.1582, 0.6168, 0.4413, 0.5361,
      0.3604, 0.1895, 0.2733, 0.4536, 0.5073, 0.4394,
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
          arts_sport: 'R90 R91 R92 R93,',
          personal_household: 'S94 S95 S96 T97,',
        },
        ' 2025',
      ),
    },
  ),
  COM: list.of(
    row(columns24)([
      0.9503, 0.7935, 0.08625, 0.3278, 0.8623, 0.9028, 0.2518, 0.5123, 0, 0.09321, 0, 0.3609,
      0.01411, 0.06645, 0.1512, 0.4921, 0.7201,
    ]),
    2021,
    {
      at: {
        agri: 'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 A01 A02 A03, 2021',
        mining:
          'EMP_TEMP_SEX_STE_ECO_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 B, 2021',
        utilities:
          'EMP_TEMP_SEX_STE_ECO_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 D E, 2021',
        construction:
          'EMP_TEMP_SEX_STE_ECO_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 F, 2021',
        wholesale:
          'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 G46, 2021',
        retail:
          'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 G45 G47, 2021',
        transport:
          'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 H49 H50 H51, 2021',
        hotels:
          'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 I55, 2021',
        info_comms:
          'EMP_TEMP_SEX_STE_ECO_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 J, 2021',
        banking:
          'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 K64 K66, 2021',
        insurance:
          'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 K65, 2021',
        real_estate:
          'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 L68, 2021',
        public_admin:
          'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 O84 U99, 2021',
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
  CRI: joined(
    list.of(
      row(columns25)([
        0.4381, 0.2705, 0.282, 0.3392, 0.00697, 0.3336, 0.119, 0.3372, 0.4962, 0.2011, 0.01562,
        0.4954, 0.0243, 0, 0.08288, 0.645, 0.4341, 0.2191, 0.004796, 0.03435, 0.09236, 0.1589,
        0.4959, 0.3837,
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
          public_admin:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 O84 U99, 2025',
          education:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 P85, 2025',
          health:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 Q86, 2025',
          social_care:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 Q87 Q88, 2025',
          arts_sport:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 R90 R91 R92 R93, 2025',
          personal_household:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 S94 S95 S96 T97, 2025',
        },
      },
    ),
    list.of({ mfg_food: 0.1102 }, 2023),
    list.of({ mfg_process: 0.07174 }, 2017, {
      at: 'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 C19 C20 C21 C22 C23, 2017',
    }),
    list.of({ mfg_elec_veh: 0.006025 }, 2018, {
      at: 'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 C26 C27 C29 C30, 2018',
    }),
    list.of({ info_comms: 0.1052 }, 2024, {
      at: 'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 J58 J59 J60 J61 J62 J63, 2024',
    }),
  ),
  CYP: joined(
    list.of(
      row(columns26)([
        0.4787, 0.06223, 0.0211, 0.1307, 0.02066, 0.09372, 0.1319, 0.02103, 0.01227, 0.126, 0.05382,
        0.03923, 0.09919, 0.2136, 0.05831, 0.1685, 0.2053, 0.009674, 0.0842, 0.152, 0.07655, 0.1596,
        0.1387,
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
            arts_sport: 'R90 R91 R92 R93,',
            personal_household: 'S94 S95 S96 T97,',
          },
          ' 2024',
        ),
      },
    ),
    list.of({ mining: 0 }, 2025, {
      at: 'EMP_TEMP_SEX_STE_ECO_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 B, 2025',
    }),
    list.of({ mfg_light: 0.1796 }, 2023, {
      at: 'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 C13 C14 C15 C16 C17 C18 C31 C32, 2023',
    }),
    list.of({ mfg_elec_veh: 0.1859 }, 2015, {
      at: 'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 C26 C27 C29 C30, 2015',
    }),
  ),
  CZE: joined(
    list.of({ agri: 0.2806 }, 2022, {
      at: 'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 A01 A02 A03, 2022',
    }),
    list.of({ mining: 0 }, 2021, {
      at: 'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 B05 B06 B07 B08 B09, 2021',
    }),
    list.of({ mfg_food: 0.0629 }, 2023),
    list.of(
      row(columns27)([
        0.1252, 0.01422, 0.08316, 0.004168, 0.0262, 0.3894, 0.114, 0.1872, 0.08593, 0.01876, 0.2059,
        0.1553, 0.2356, 0.2603, 0.1661, 0.5314, 0.4871, 0.432, 0.1216, 0, 0.04745, 0.05695, 0.02215,
        0.2477, 0.6748,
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
            public_admin: 'O84,',
            education: 'P85,',
            health: 'Q86,',
            social_care: 'Q87 Q88,',
            arts_sport: 'R90 R91 R92 R93,',
            personal_household: 'S94 S95 S96 T98,',
          },
          ' 2024',
        ),
      },
    ),
  ),
  DJI: list.of(
    row(columns28)([
      0.7722, 0.4599, 0, 0.08683, 0.7451, 0.5944, 0.2352, 0, 0.5542, 0, 0, 0, 0.03975, 0.02021,
      0.03544, 0, 0, 0.09878,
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
        transport:
          'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 H49 H50 H51, 2025',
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
        public_admin:
          'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 O84 U99, 2025',
        education:
          'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 P85, 2025',
        health:
          'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 Q86, 2025',
        arts_sport:
          'EMP_TEMP_SEX_STE_ECO_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 R, 2025',
        personal_household:
          'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 S94 S95 S96 T97, 2025',
      },
    },
  ),
  DOM: joined(
    list.of({ agri: 0.7763 }, 2024, {
      at: 'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 A01 A02 A03, 2024',
    }),
    list.of(
      row(columns29)([
        0.1703, 0.114, 0.3019, 0.5536, 0.05223, 0.8342, 0.252, 0.5365, 0.825, 0.4326, 0, 0.4934,
        0.1961, 0.1834, 0.1461, 0.4134, 0.6044, 0.1521, 0, 0.0291, 0.07156, 0, 0.1246, 0.4351,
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
          admin_support:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 N77 N78 N79 N80 N81 N82, 2025',
          public_admin:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 O84 U99, 2025',
          education:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 P85, 2025',
          health:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 Q86, 2025',
          social_care:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 Q87 Q88, 2025',
          arts_sport:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 R90 R91 R92 R93, 2025',
          personal_household:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 S94 S95 S96 T97, 2025',
        },
      },
    ),
    list.of({ mfg_process: 0.1486 }, 2017, {
      at: 'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 C19 C20 C21 C22 C23, 2017',
    }),
    list.of({ mfg_elec_veh: 0.03255, prof_other: 0.5851 }, 2018, {
      at: words(
        'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 ',
        { mfg_elec_veh: 'C26 C27 C29 C30,', prof_other: 'M70 M71 M72 M73 M74 M75,' },
        ' 2018',
      ),
    }),
  ),
  ECU: joined(
    list.of(
      row(columns5)([
        0.655, 0.5673, 0.1673, 0.4225, 0.1053, 0.07129, 0.2055, 0.4856, 0.6274, 0.7234, 0.6689,
        0.1159, 0.5498, 0.2683, 0.08169, 0.1337, 0.2199, 0.6492, 0.5654, 0.4298, 0.02401, 0.1125,
        0.282, 0.5218, 0.5072, 0.3806,
      ]),
      2025,
      {
        at: words(
          'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 ',
          {
            agri: 'A01 A02 A03,',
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
            public_admin: 'O84 U99,',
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
    list.of({ mining: 0.06106 }, 2019, {
      at: 'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 B05 B06 B07 B08 B09, 2019',
    }),
    list.of({ mfg_food: 0.2961 }, 2024),
  ),
  EGY: list.of(
    row(INDUSTRIES)([
      0.5266, 0, 0.08197, 0.2263, 0.04143, 0.1952, 0.01238, 0.07354, 0.1304, 0.13, 0.515, 0.3599,
      0.03864, 0.009909, 0.17, 0.0551, 0.01301, 0, 0.2978, 0.5229, 0.1796, 0.1081, 0, 0.03918,
      0.02799, 0.08045, 0.132, 0.308,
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
        wholesale:
          'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 G46, 2024',
        retail:
          'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 G45 G47, 2024',
        transport:
          'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 H49 H50 H51, 2024',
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
  ETH: list.of(
    row(columns30)([
      0.9826, 0.7453, 0.7295, 0.6397, 0.7084, 0.2488, 0.5366, 0.3786, 0.8708, 0.9625, 0.5054,
      0.2163, 0.7388, 0.1691, 0.01211, 0, 0.5, 0.1194, 0.1032, 0.03385, 0.01828, 0.01147, 0.03906,
      0.5574, 0.3381, 0.813,
    ]),
    2021,
    {
      at: {
        agri: 'EMP_TEMP_SEX_STE_ECO_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 A, 2021',
        mining:
          'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 B05 B06 B07 B08 B09, 2021',
        mfg_food:
          'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 C10 C11 C12, 2021',
        mfg_light:
          'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 C13 C14 C15 C16 C17 C18 C31 C32, 2021',
        mfg_metal:
          'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 C24 C25 C28 C33, 2021',
        mfg_elec_veh:
          'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 C26 C27 C29 C30, 2021',
        utilities:
          'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 D35 E36 E37 E38 E39, 2021',
        construction:
          'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 F41 F42 F43, 2021',
        wholesale:
          'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 G46, 2021',
        retail:
          'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 G45 G47, 2021',
        logistics:
          'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 H52 H53, 2021',
        hotels:
          'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 I55, 2021',
        food_service:
          'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 I56, 2021',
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
        prof_other:
          'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 M70 M71 M72 M73 M74 M75, 2021',
        admin_support:
          'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 N77 N78 N79 N80 N81 N82, 2021',
        public_admin:
          'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 O84 U99, 2021',
        education:
          'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 P85, 2021',
        health:
          'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 Q86, 2021',
        social_care:
          'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 Q87 Q88, 2021',
        arts_sport:
          'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 R90 R91 R92 R93, 2021',
        personal_household:
          'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 S94 S95 S96 T97 T98, 2021',
      },
    },
  ),
  FJI: joined(
    list.of(
      row(columns31)([
        0.8736, 0, 0.06743, 0.04945, 0.1949, 0.1074, 0.439, 0.2596, 0.1136, 0.03218, 0.1534, 0,
        0.04134, 0, 0.4346, 0.09208, 0, 0, 0.03606, 0.03602, 0.2269, 0.2902,
      ]),
      2024,
      {
        at: {
          agri: 'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 A01 A02 A03, 2024',
          mining:
            'EMP_TEMP_SEX_STE_ECO_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 B, 2024',
          mfg_food:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 C10 C11 C12, 2024',
          utilities:
            'EMP_TEMP_SEX_STE_ECO_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 D E, 2024',
          construction:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 F41 F42 F43, 2024',
          wholesale:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 G46, 2024',
          retail:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 G45 G47, 2024',
          transport:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 H49 H50 H51, 2024',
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
          insurance:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 K65, 2024',
          real_estate:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 L68, 2024',
          legal_account:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 M69, 2024',
          admin_support:
            'EMP_TEMP_SEX_STE_ECO_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 N, 2024',
          public_admin:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 O84 U99, 2024',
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
    list.of({ social_care: 0.4533 }, 2016, {
      at: 'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 Q87 Q88, 2016',
    }),
  ),
  FRA: list.of(
    row(INDUSTRIES)([
      0.5498, 0, 0.06965, 0.1709, 0.03044, 0.05036, 0.009724, 0.01091, 0.2248, 0.08224, 0.1387,
      0.1053, 0.01669, 0.09325, 0.1455, 0.1672, 0.08895, 0.009466, 0.2515, 0.2516, 0.2446, 0.1399,
      0.0004074, 0.06184, 0.2408, 0.01608, 0.229, 0.2926,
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
          'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 N77 N78 N79 N80 N81 N82, 2025',
        public_admin:
          'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 O84 U99, 2025',
        education:
          'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 P85, 2025',
        health:
          'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 Q86, 2025',
        social_care:
          'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 Q87 Q88, 2025',
        arts_sport:
          'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 R90 R91 R92 R93, 2025',
        personal_household:
          'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 S94 S95 S96 T97, 2025',
      },
    },
  ),
  GAB: list.of(
    row(columns32)([
      0.8091, 0.2447, 0, 0.4946, 0.164, 0.7638, 0, 0.7443, 0.2256, 0, 0, 0.1965, 0, 0, 0.07947, 0,
      0.2784,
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
        admin_support:
          'EMP_TEMP_SEX_STE_ECO_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 N, 2024',
        public_admin:
          'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 O84, 2024',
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
  GBR: joined(
    list.of(
      row(columns14)([
        0.5096, 0.0536, 0.1421, 0.05157, 0.07661, 0.0468, 0.04464, 0.3724, 0.09423, 0.08755, 0.2273,
        0.08922, 0.1278, 0.07163, 0.1449, 0.06744, 0.01964, 0.1959, 0.1923, 0.1964, 0.2333, 0.01928,
        0.07437, 0.07421, 0.06841, 0.2513, 0.3727,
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
            public_admin: 'O84 U99,',
            education: 'P85,',
            health: 'Q86,',
            social_care: 'Q87 Q88,',
            arts_sport: 'R90 R91 R92 R93,',
            personal_household: 'S94 S95 S96 T97 T98,',
          },
          ' 2025',
        ),
      },
    ),
    list.of({ mining: 0.0717 }, 2020, {
      at: 'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 B05 B06 B07 B08 B09, 2020',
    }),
  ),
  GEO: joined(
    list.of(
      row(columns33)([
        0.8538, 0.0602, 0.3291, 0.148, 0, 0.4792, 0.09046, 0.3789, 0.1452, 0.07426, 0.06671,
        0.008838, 0, 0.3283, 0.3542, 0.2641, 0, 0.05629, 0.0521, 0, 0.09444, 0.2652,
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
          prof_other:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 M70 M71 M72 M73 M74 M75, 2025',
          public_admin:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 O84 U99, 2025',
          education:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 P85, 2025',
          health:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 Q86, 2025',
          social_care:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 Q87 Q88, 2025',
          arts_sport:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 R90 R91 R92 R93, 2025',
          personal_household:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 S94 S95 S96 T97, 2025',
        },
      },
    ),
    list.of({ mfg_food: 0.1582 }, 2021),
    list.of({ mfg_metal: 0.1846 }, 2022, {
      at: 'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 C24 C25 C28 C33, 2022',
    }),
    list.of({ mfg_elec_veh: 0, transport: 0.4667, admin_support: 0.07631 }, 2023, {
      at: words(
        'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 ',
        {
          mfg_elec_veh: 'C26 C27 C29 C30,',
          transport: 'H49 H50 H51,',
          admin_support: 'N77 N78 N79 N80 N81 N82,',
        },
        ' 2023',
      ),
    }),
    list.of({ info_comms: 0.04217 }, 2024, {
      at: 'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 J58 J59 J60 J61 J62 J63, 2024',
    }),
  ),
  GHA: list.of(
    row(columns34)([
      0.959, 0.2724, 0.8742, 0.59, 0.3841, 0.5116, 0.6682, 0.9003, 0.5069, 0.3744, 0.05604, 0.8537,
      0.3419, 0.3207, 0, 0.118, 0, 0.4254, 0.1555, 0, 0.03544, 0.09504, 0, 0.3868, 0.7389,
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
          'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 S94 S95 S96 T97 T98, 2025',
      },
    },
  ),
  GMB: joined(
    list.of(
      row(columns17)([
        0.9434, 0.3887, 0.2794, 0.4277, 0.6669, 0.8944, 0.572, 0.2502, 0, 0.887, 0.09663, 0.09302,
        0, 0.3636, 0, 0, 0.1073, 0.1142, 0, 0.2924, 0.4595,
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
          transport:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 H49 H50 H51, 2026',
          logistics:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 H52 H53, 2026',
          hotels:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 I55, 2026',
          food_service:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 I56, 2026',
          info_comms:
            'EMP_TEMP_SEX_STE_ECO_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 J, 2026',
          banking:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 K64 K66, 2026',
          insurance:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 K65, 2026',
          real_estate:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 L68, 2026',
          legal_account:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 M69, 2026',
          public_admin:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 O84 U99, 2026',
          education:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 P85, 2026',
          health:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 Q86, 2026',
          social_care:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 Q87 Q88, 2026',
          arts_sport:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 R90 R91 R92 R93, 2026',
          personal_household:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 S94 S95 S96 T97, 2026',
        },
      },
    ),
    list.of({ mfg_metal: 0.535, admin_support: 0.0436 }, 2023, {
      at: words(
        'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 ',
        { mfg_metal: 'C24 C25 C28 C33,', admin_support: 'N77 N78 N79 N80 N81 N82,' },
        ' 2023',
      ),
    }),
  ),
  GNB: joined(
    list.of(
      row(columns35)([
        0.9217, 0.8522, 0.3844, 0.283, 0.6054, 0.7939, 0, 0.7715, 0, 0, 0, 0, 0.03438, 0.08957,
        0.2056, 0.3968,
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
          legal_account:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 M69, 2022',
          admin_support:
            'EMP_TEMP_SEX_STE_ECO_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 N, 2022',
          public_admin:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 O84, 2022',
          education:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 P85, 2022',
          health:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 Q86, 2022',
          arts_sport:
            'EMP_TEMP_SEX_STE_ECO_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 R, 2022',
          personal_household:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 S94 S95 S96 T97, 2022',
        },
      },
    ),
    list.of(
      { transport: 0.2157, banking: 0, insurance: 0, real_estate: 1, social_care: 0.5556 },
      2018,
      {
        at: words(
          'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 ',
          {
            transport: 'H49 H50 H51,',
            banking: 'K64 K66,',
            insurance: 'K65,',
            real_estate: 'L68,',
            social_care: 'Q87 Q88,',
          },
          ' 2018',
        ),
      },
    ),
  ),
  GRC: joined(
    list.of(
      row(columns14)([
        0.8721, 0.195, 0.2872, 0.05282, 0.2833, 0.05265, 0.04859, 0.4336, 0.1535, 0.3373, 0.2727,
        0.1075, 0.1565, 0.243, 0.09797, 0.0379, 0.2839, 0.4825, 0.5009, 0.3766, 0.1669, 0.004065,
        0.08815, 0.2113, 0.101, 0.2581, 0.4114,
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
            public_admin: 'O84 U99,',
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
    list.of({ mining: 0.0459 }, 2017, {
      at: 'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 B05 B06 B07 B08 B09, 2017',
    }),
  ),
  GTM: joined(
    list.of(
      row(columns36)([
        0.4282, 0.1256, 0.3624, 0.2974, 0.1884, 0.1702, 0.5655, 0.4481, 0.2671, 0.0463, 0.5908,
        0.195, 0.02831, 0.06522, 0.1054, 0.4359, 0.3834, 0.1563, 0.003355, 0.03728, 0.1854, 0.2832,
        0.2745, 0.4984,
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
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 N77 N78 N79 N80 N81 N82, 2025',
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
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 S94 S95 S96 T97 T98, 2025',
        },
      },
    ),
    list.of({ mfg_food: 0.4965, mfg_light: 0.4532 }, 2023, {
      at: words(
        'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 ',
        { mfg_food: 'C10 C11 C12,', mfg_light: 'C13 C14 C15 C16 C17 C18 C31 C32,' },
        ' 2023',
      ),
    }),
    list.of({ mfg_process: 0.1111 }, 2019, {
      at: 'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 C19 C20 C21 C22 C23, 2019',
    }),
  ),
  GUY: joined(
    list.of(
      row(columns37)([
        0.6288, 0.1226, 0.2682, 0.1931, 0.5589, 0.5797, 0.1712, 0.1442, 0.5847, 0, 0, 0.1037,
        0.0944, 0.0064, 0.01832, 0.02661, 0, 0.4218,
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
          transport:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 H49 H50 H51, 2024',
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
          social_care:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 Q87 Q88, 2024',
          personal_household:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 S94 S95 S96 T97, 2024',
        },
      },
    ),
    list.of({ mfg_metal: 0.4037, info_comms: 0, arts_sport: 0.2267 }, 2019, {
      at: words(
        'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 ',
        {
          mfg_metal: 'C24 C25 C28 C33,',
          info_comms: 'J58 J59 J60 J61 J62 J63,',
          arts_sport: 'R90 R91 R92 R93,',
        },
        ' 2019',
      ),
    }),
    list.of({ utilities: 0.04579 }, 2018, {
      at: 'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 D35 E36 E37 E38 E39, 2018',
    }),
    list.of({ real_estate: 0 }, 2021, {
      at: 'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 L68, 2021',
    }),
  ),
  HND: joined(
    list.of(
      row(columns38)([
        0.3867, 0.4267, 0.574, 0.2593, 0.2086, 0.1453, 0.1252, 0.6171, 0.1007, 0, 0.4208, 0, 0, 0,
        0.4553, 0.101, 0.04648, 0.01739, 0.161, 0.3594, 0.3307,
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
          insurance:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 K65, 2025',
          real_estate:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 L68, 2025',
          legal_account:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 M69, 2025',
          admin_support:
            'EMP_TEMP_SEX_STE_ECO_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 N, 2025',
          public_admin:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 O84 U99, 2025',
          education:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 P85, 2025',
          health:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 Q86, 2025',
          arts_sport:
            'EMP_TEMP_SEX_STE_ECO_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 R, 2025',
          personal_household:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 S94 S95 S96 T97, 2025',
        },
      },
    ),
    list.of({ social_care: 0 }, 2024, {
      at: 'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 Q87 Q88, 2024',
    }),
  ),
  IDN: list.of(
    row(INDUSTRIES)([
      0.779, 0.3131, 0.5522, 0.3605, 0.2102, 0.3039, 0.04817, 0.3641, 0.1166, 0.3275, 0.7274,
      0.6543, 0.1521, 0.2932, 0.7646, 0.343, 0.05391, 0.02269, 0.4686, 0.3122, 0.3702, 0.2366, 0,
      0.05505, 0.114, 0.0253, 0.3833, 0.4107,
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
          public_admin: 'O84 U99,',
          education: 'P85,',
          health: 'Q86,',
          social_care: 'Q87 Q88,',
          arts_sport: 'R90 R91 R92 R93,',
          personal_household: 'S94 S95 S96 T97 T98,',
        },
        ' 2024',
      ),
    },
  ),
  IND: list.of(
    row(INDUSTRIES)([
      0.9851, 0.399, 0.6593, 0.6488, 0.4299, 0.3797, 0.07617, 0.2774, 0.8937, 0.6101, 0.7235,
      0.6659, 0.2822, 0.1768, 0.6836, 0.1201, 0.1211, 0.326, 0.7547, 0.48, 0.4285, 0.2847, 0.007683,
      0.1254, 0.1479, 0.02933, 0.688, 0.4191,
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
  IRN: list.of(
    row(INDUSTRIES)([
      0.7768, 0.02626, 0.2129, 0.4928, 0.08911, 0.3249, 0.05312, 0.1634, 0.3278, 0.2914, 0.6806,
      0.7487, 0.08756, 0.1058, 0.4051, 0.1788, 0.09877, 0.3239, 0.7218, 0.4045, 0.3984, 0.1308,
      0.006578, 0.03985, 0.09364, 0.04909, 0.3476, 0.5367,
    ]),
    2024,
    {
      at: {
        agri: 'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 A01 A02 A03, 2024',
        mining:
          'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 B05 B06 B07 B08 B09, 2024',
        mfg_food:
          'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 C10 C11 C12, 2024',
        mfg_light:
          'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 C13 C14 C15 C16 C17 C18 C31 C32, 2024',
        mfg_process:
          'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 C19 C20 C21 C22 C23, 2024',
        mfg_metal:
          'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 C24 C25 C28 C33, 2024',
        mfg_elec_veh:
          'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 C26 C27 C29 C30, 2024',
        utilities:
          'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 D35 E36 E37 E38 E39, 2024',
        construction:
          'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 F41 F42 F43, 2024',
        wholesale:
          'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 G46, 2024',
        retail:
          'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 G45 G47, 2024',
        transport:
          'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 H49 H50 H51, 2024',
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
  IRQ: list.of(
    row(columns39)([
      0.8368, 0.03255, 0.3948, 0.3426, 0.06487, 0.1382, 0.4701, 0.6253, 0.01783, 0, 0.3537, 0.2009,
      0.2822, 0, 0.7881, 0.4701, 0.05188, 0.01014, 0.01452, 0.01292, 0, 0.5512, 0.4528,
    ]),
    2021,
    {
      at: {
        agri: 'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 A01 A02 A03, 2021',
        mining:
          'EMP_TEMP_SEX_STE_ECO_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 B, 2021',
        mfg_process:
          'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 C19 C20 C21 C22 C23, 2021',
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
        logistics:
          'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 H52 H53, 2021',
        hotels:
          'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 I55, 2021',
        food_service:
          'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 I56, 2021',
        info_comms:
          'EMP_TEMP_SEX_STE_ECO_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 J, 2021',
        banking:
          'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 K64 K66, 2021',
        insurance:
          'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 K65, 2021',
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
        social_care:
          'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 Q87 Q88, 2021',
        arts_sport:
          'EMP_TEMP_SEX_STE_ECO_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 R, 2021',
        personal_household:
          'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 S94 S95 S96 T97, 2021',
      },
    },
  ),
  ISR: joined(
    list.of(
      row(columns40)([
        0.3356, 0, 0.1852, 0.01465, 0.06306, 0.004735, 0.2231, 0.118, 0.1295, 0.1989, 0.1917,
        0.09302, 0.1094, 0.06817, 0.104, 0, 0.4327, 0.326, 0.3017, 0.1146, 0.002865, 0.06771,
        0.1544, 0.08838, 0.4246, 0.3164,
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
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 N77 N78 N79 N80 N81 N82, 2025',
          public_admin:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 O84 U99, 2025',
          education:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 P85, 2025',
          health:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 Q86, 2025',
          social_care:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 Q87 Q88, 2025',
          arts_sport:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 R90 R91 R92 R93, 2025',
          personal_household:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 S94 S95 S96 T97, 2025',
        },
      },
    ),
    list.of({ mfg_food: 0.08117 }, 2023),
    list.of({ utilities: 0.009459 }, 2019, {
      at: 'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 D35 E36 E37 E38 E39, 2019',
    }),
  ),
  ITA: joined(
    list.of(
      row(columns14)([
        0.4609, 0.1506, 0.1566, 0.06929, 0.1051, 0.03702, 0.03543, 0.3775, 0.3491, 0.3427, 0.183,
        0.06513, 0.2743, 0.3133, 0.1917, 0.164, 0.1399, 0.5036, 0.5901, 0.5622, 0.127, 0, 0.03823,
        0.204, 0.07971, 0.3551, 0.1927,
      ]),
      2020,
      {
        at: words(
          'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 ',
          {
            agri: 'A01 A02 A03,',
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
            public_admin: 'O84 U99,',
            education: 'P85,',
            health: 'Q86,',
            social_care: 'Q87 Q88,',
            arts_sport: 'R90 R91 R92 R93,',
            personal_household: 'S94 S95 S96 T97 T98,',
          },
          ' 2020',
        ),
      },
    ),
    list.of({ mining: 0 }, 2025, {
      at: 'EMP_TEMP_SEX_STE_ECO_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 B, 2025',
    }),
  ),
  JAM: list.of(
    row(columns41)([
      0.9157, 0.08778, 0.6691, 0.07949, 0.4652, 0.08639, 0.2431, 0.05336, 0.5966, 0.5881, 0.02632,
      0.01119, 0.4112, 0.1546, 0.0317, 0, 0.5832, 0.2421, 0.06576, 0, 0.01812, 0.03897, 0.0792,
      0.3378, 0.4601,
    ]),
    2024,
    {
      at: {
        agri: 'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 A01 A02 A03, 2024',
        mining:
          'EMP_TEMP_SEX_STE_ECO_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 B, 2024',
        mfg_light:
          'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 C13 C14 C15 C16 C17 C18 C31 C32, 2024',
        mfg_process:
          'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 C19 C20 C21 C22 C23, 2024',
        mfg_metal:
          'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 C24 C25 C28 C33, 2024',
        utilities:
          'EMP_TEMP_SEX_STE_ECO_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 D E, 2024',
        construction:
          'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 F41 F42 F43, 2024',
        wholesale:
          'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 G46, 2024',
        retail:
          'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 G45 G47, 2024',
        transport:
          'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 H49 H50 H51, 2024',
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
        insurance:
          'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 K65, 2024',
        real_estate:
          'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 L68, 2024',
        legal_account:
          'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 M69, 2024',
        admin_support:
          'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 N77 N78 N79 N80 N81 N82, 2024',
        public_admin:
          'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 O84 U99, 2024',
        education:
          'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 P85, 2024',
        health:
          'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 Q86, 2024',
        social_care:
          'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 Q87 Q88, 2024',
        arts_sport:
          'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 R90 R91 R92 R93, 2024',
        personal_household:
          'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 S94 S95 S96 T97 T98, 2024',
      },
    },
  ),
  JOR: joined(
    list.of(
      row(columns42)([
        0.1294, 0.07839, 0.07848, 0.1727, 0.1201, 0.3065, 0.215, 0.3032, 0.4704, 0.141, 0.01729,
        0.08287, 0.0286, 0, 0, 0.4625, 0.242, 0.03651, 0, 0.01188, 0.06357, 0.1507, 0.03151,
      ]),
      2025,
      {
        at: {
          agri: 'EMP_TEMP_SEX_STE_ECO_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 A, 2025',
          mining:
            'EMP_TEMP_SEX_STE_ECO_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 B, 2025',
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
          education:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 P85, 2025',
          health:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 Q86, 2025',
          arts_sport:
            'EMP_TEMP_SEX_STE_ECO_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 R, 2025',
          personal_household:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 S94 S95 S96 T97, 2025',
        },
      },
    ),
    list.of({ mfg_metal: 0.2319 }, 2019, {
      at: 'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 C24 C25 C28 C33, 2019',
    }),
    list.of({ mfg_elec_veh: 0.05036, social_care: 0.2213 }, 2023, {
      at: words(
        'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 ',
        { mfg_elec_veh: 'C26 C27 C29 C30,', social_care: 'Q87 Q88,' },
        ' 2023',
      ),
    }),
  ),
  JPN: joined(
    list.of(
      row(columns43)([
        0.6709, 0, 0.03371, 0.007709, 0.173, 0.07126, 0.05216, 0.006224, 0.03445, 0.1376, 0.07436,
        0.1237, 0.09113, 0.02058, 0.07418, 0.06448, 0.0493, 0.3345,
      ]),
      2023,
      {
        at: {
          agri: 'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 A01 A02 A03, 2023',
          mining:
            'EMP_TEMP_SEX_STE_ECO_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 B, 2023',
          mfg_metal:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 C24 C25 C28 C33, 2023',
          utilities:
            'EMP_TEMP_SEX_STE_ECO_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 D E, 2023',
          construction:
            'EMP_TEMP_SEX_STE_ECO_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 F, 2023',
          retail:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 G45 G47, 2023',
          transport:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 H49 H50 H51, 2023',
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
          public_admin:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 O84 U99, 2023',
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
    list.of({ wholesale: 0.1753 }, 2017, {
      at: 'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 G46, 2017',
    }),
  ),
  KEN: joined(
    list.of(
      row(columns44)([
        0.8366, 0.4484, 0.4346, 0.3707, 0.2364, 0.6208, 0.8278, 0.4757, 0.3283, 0.5053, 0.3319,
        0.3851, 0, 0.659, 0.1611, 0.2608, 0.2275, 0, 0.1086, 0.08408, 0, 0.4085, 0.3575,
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
          logistics:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 H52 H53, 2021',
          hotels:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 I55, 2021',
          food_service:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 I56, 2021',
          info_comms:
            'EMP_TEMP_SEX_STE_ECO_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 J, 2021',
          banking:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 K64 K66, 2021',
          insurance:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 K65, 2021',
          real_estate:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 L68, 2021',
          legal_account:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 M69, 2021',
          prof_other:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 M70 M71 M72 M73 M74 M75, 2021',
          admin_support:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 N77 N78 N79 N80 N81 N82, 2021',
          public_admin:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 O84, 2021',
          education:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 P85, 2021',
          health:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 Q86, 2021',
          social_care:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 Q87 Q88, 2021',
          arts_sport:
            'EMP_TEMP_SEX_STE_ECO_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 R, 2021',
          personal_household:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 S94 S95 S96 T97 T98, 2021',
        },
      },
    ),
    list.of({ mfg_food: 0.5795, transport: 0.54 }, 2019, {
      at: words(
        'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 ',
        { mfg_food: 'C10 C11 C12,', transport: 'H49 H50 H51,' },
        ' 2019',
      ),
    }),
  ),
  KGZ: joined(
    list.of({ agri: 0.8014, mining: 0.08598, mfg_elec_veh: 0, insurance: 0 }, 2022, {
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
    }),
    list.of({ mfg_food: 0.1128 }, 2015),
    list.of({ mfg_light: 0.1502, utilities: 0.01403 }, 2016, {
      at: words(
        'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 ',
        { mfg_light: 'C13 C14 C15 C16 C17 C18 C31 C32,', utilities: 'D35 E36 E37 E38 E39,' },
        ' 2016',
      ),
    }),
    list.of({ mfg_process: 0.04941 }, 2021, {
      at: 'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 C19 C20 C21 C22 C23, 2021',
    }),
    list.of(
      row(columns45)([
        0.1168, 0.1176, 0.3107, 0.445, 0.05796, 0.04458, 0.05902, 0.079, 0.03094, 0.1131, 0.133,
        0.1558, 0.129, 0.004522, 0.09435, 0.01997, 0.1771, 0.3488,
      ]),
      2023,
      {
        at: words(
          'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 ',
          {
            mfg_metal: 'C24 C25 C28 C33,',
            construction: 'F41 F42 F43,',
            wholesale: 'G46,',
            retail: 'G45 G47,',
            logistics: 'H52 H53,',
            hotels: 'I55,',
            food_service: 'I56,',
            info_comms: 'J58 J59 J60 J61 J62 J63,',
            banking: 'K64 K66,',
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
          ' 2023',
        ),
      },
    ),
    list.of({ arts_sport: 0.08886 }, 2018, {
      at: 'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 R90 R91 R92 R93, 2018',
    }),
  ),
  KHM: joined(
    list.of(
      row(columns46)([
        0.8097, 0.2346, 0.3014, 0.06428, 0, 0.5708, 0.04848, 0.8973, 0.8396, 0.4293, 0.155, 0.3851,
        0.09407, 0.09257, 0, 0.6039, 0, 0, 0.05273, 0.205, 0, 0.05659, 0.4273,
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
          public_admin:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 O84 U99, 2025',
          education:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 P85, 2025',
          health:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 Q86, 2025',
          social_care:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 Q87 Q88, 2025',
          arts_sport:
            'EMP_TEMP_SEX_STE_ECO_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 R, 2025',
          personal_household:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 S94 S95 S96 T97, 2025',
        },
      },
    ),
    list.of({ logistics: 0.01968, admin_support: 0.02002 }, 2023, {
      at: words(
        'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 ',
        { logistics: 'H52 H53,', admin_support: 'N77 N78 N79 N80 N81 N82,' },
        ' 2023',
      ),
    }),
  ),
  KOR: joined(
    list.of({ agri: 0.9279, mining: 0, utilities: 0.08042, arts_sport: 0.3277 }, 2025, {
      at: words(
        'EMP_TEMP_SEX_STE_ECO_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 ',
        { agri: 'A,', mining: 'B,', utilities: 'D E,', arts_sport: 'R,' },
        ' 2025',
      ),
    }),
    list.of(
      row(columns47)([
        0.2495, 0.0744, 0.1369, 0.04024, 0.1368, 0.3222, 0.391, 0.5062, 0.1168, 0.2931, 0.3865,
        0.09444, 0.1341, 0.2225, 0.2368, 0.2222, 0.1442, 0.1986, 0, 0.1732, 0.06465, 0.04157,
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
            public_admin: 'O84,',
            education: 'P85,',
            health: 'Q86,',
            social_care: 'Q87 Q88,',
            personal_household: 'S94 S95 S96 T97,',
          },
          ' 2019',
        ),
      },
    ),
  ),
  LAO: joined(
    list.of({ agri: 0.9759, transport: 0.5952, banking: 0.07448 }, 2017, {
      at: words(
        'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 ',
        { agri: 'A01 A02 A03,', transport: 'H49 H50 H51,', banking: 'K64 K66,' },
        ' 2017',
      ),
    }),
    list.of(
      row(columns48)([
        0.5732, 0.5101, 0.4911, 0.1148, 0.2131, 0.2143, 0.4389, 0.1562, 0.3532, 0.4688,
      ]),
      2015,
      {
        at: words(
          'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 ',
          {
            mining: 'B05 B06 B07 B08 B09,',
            mfg_food: 'C10 C11 C12,',
            mfg_light: 'C13 C14 C15 C16 C17 C18 C31 C32,',
            mfg_elec_veh: 'C26 C27 C29 C30,',
            logistics: 'H52 H53,',
            real_estate: 'L68,',
            prof_other: 'M70 M71 M72 M73 M74 M75,',
            admin_support: 'N77 N78 N79 N80 N81 N82,',
            arts_sport: 'R90 R91 R92 R93,',
            personal_household: 'S94 S95 S96 T97 T98,',
          },
          ' 2015',
        ),
      },
    ),
    list.of(
      row(columns49)([0, 0.2282, 0.623, 0.8575, 0.6265, 1, 0, 0, 0.3388, 0.205, 0.02477, 0.09637]),
      2022,
      {
        at: {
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
          public_admin:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 O84 U99, 2022',
          education:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 P85, 2022',
          health:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 Q86, 2022',
        },
      },
    ),
  ),
  LBN: list.of(
    row(columns41)([
      0.7084, 0, 0.4019, 0.1898, 0.4031, 0.244, 0.4345, 0.232, 0.4807, 0.7673, 0.1018, 0.04512,
      0.2156, 0.1509, 0.02828, 0.1129, 0.6499, 0.5106, 0.1205, 0, 0.04182, 0.1682, 0.04825, 0.319,
      0.1651,
    ]),
    2019,
    {
      at: {
        agri: 'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 A01 A02 A03, 2019',
        mining:
          'EMP_TEMP_SEX_STE_ECO_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 B, 2019',
        mfg_light:
          'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 C13 C14 C15 C16 C17 C18 C31 C32, 2019',
        mfg_process:
          'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 C19 C20 C21 C22 C23, 2019',
        mfg_metal:
          'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 C24 C25 C28 C33, 2019',
        utilities:
          'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 D35 E36 E37 E38 E39, 2019',
        construction:
          'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 F41 F42 F43, 2019',
        wholesale:
          'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 G46, 2019',
        retail:
          'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 G45 G47, 2019',
        transport:
          'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 H49 H50 H51, 2019',
        logistics:
          'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 H52 H53, 2019',
        hotels:
          'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 I55, 2019',
        food_service:
          'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 I56, 2019',
        info_comms:
          'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 J58 J59 J60 J61 J62 J63, 2019',
        banking:
          'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 K64 K66, 2019',
        insurance:
          'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 K65, 2019',
        real_estate:
          'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 L68, 2019',
        legal_account:
          'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 M69, 2019',
        admin_support:
          'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 N77 N78 N79 N80 N81 N82, 2019',
        public_admin:
          'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 O84 U99, 2019',
        education:
          'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 P85, 2019',
        health:
          'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 Q86, 2019',
        social_care:
          'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 Q87 Q88, 2019',
        arts_sport:
          'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 R90 R91 R92 R93, 2019',
        personal_household:
          'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 S94 S95 S96 T97, 2019',
      },
    },
  ),
  LBR: list.of(
    row(columns50)([
      0.9277, 0.6826, 0.4941, 1, 0.9512, 1, 0.8255, 0.515, 0, 0.2101, 0.1466, 0.1033, 0.1398, 1,
      0.5424,
    ]),
    2017,
    {
      at: {
        agri: 'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 A01 A02 A03, 2017',
        mining:
          'EMP_TEMP_SEX_STE_ECO_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 B, 2017',
        construction:
          'EMP_TEMP_SEX_STE_ECO_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 F, 2017',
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
        legal_account:
          'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 M69, 2017',
        admin_support:
          'EMP_TEMP_SEX_STE_ECO_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 N, 2017',
        public_admin:
          'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 O84, 2017',
        education:
          'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 P85, 2017',
        health:
          'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 Q86, 2017',
        arts_sport:
          'EMP_TEMP_SEX_STE_ECO_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 R, 2017',
        personal_household:
          'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 S94 S95 S96, 2017',
      },
    },
  ),
  LCA: joined(
    list.of(
      { agri: 0.7472, utilities: 0, info_comms: 0.3061, admin_support: 0.1311, arts_sport: 0.305 },
      2025,
      {
        at: words(
          'EMP_TEMP_SEX_STE_ECO_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 ',
          {
            agri: 'A,',
            utilities: 'D E,',
            info_comms: 'J,',
            admin_support: 'N,',
            arts_sport: 'R,',
          },
          ' 2025',
        ),
      },
    ),
    list.of({ mining: 0 }, 2020, {
      at: 'EMP_TEMP_SEX_STE_ECO_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 B, 2020',
    }),
    list.of(row(columns51)([0.2269, 0, 0.3128, 0, 0.3567, 0, 0, 0.2987, 0, 0, 0, 0.2594]), 2016, {
      at: words(
        'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 ',
        {
          construction: 'F41 F42 F43,',
          wholesale: 'G46,',
          retail: 'G45 G47,',
          hotels: 'I55,',
          food_service: 'I56,',
          insurance: 'K65,',
          real_estate: 'L68,',
          legal_account: 'M69,',
          public_admin: 'O84 U99,',
          education: 'P85,',
          health: 'Q86,',
          personal_household: 'S94 S95 S96 T97,',
        },
        ' 2016',
      ),
    }),
  ),
  LKA: joined(
    list.of(
      row(columns30)([
        0.6381, 0.2078, 0.3825, 0.3168, 0.4994, 0.07799, 0.1411, 0.1912, 0.4671, 0.5737, 0.05382,
        0.136, 0.587, 0.1608, 0.04795, 0, 0.7545, 0.3851, 0.3222, 0.187, 0, 0.118, 0.06674, 0,
        0.3962, 0.3059,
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
          public_admin:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 O84 U99, 2025',
          education:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 P85, 2025',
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
    list.of({ mfg_process: 0.2458 }, 2024, {
      at: 'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 C19 C20 C21 C22 C23, 2024',
    }),
    list.of({ transport: 0.6303 }, 2022, {
      at: 'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 H49 H50 H51, 2022',
    }),
  ),
  LSO: list.of(
    row(columns52)([
      0.7791, 0.0142, 0.3443, 0.2405, 0.1989, 0.6473, 0, 0.211, 0.6248, 0, 0, 0.9094, 0, 0.07747, 0,
      0.08037, 0.2398, 0, 0, 0.1488,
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
        insurance:
          'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 K65, 2024',
        real_estate:
          'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 L68, 2024',
        legal_account:
          'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 M69, 2024',
        admin_support:
          'EMP_TEMP_SEX_STE_ECO_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 N, 2024',
        public_admin:
          'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 O84 U99, 2024',
        education:
          'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 P85, 2024',
        health:
          'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 Q86, 2024',
        social_care:
          'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 Q87 Q88, 2024',
        arts_sport:
          'EMP_TEMP_SEX_STE_ECO_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 R, 2024',
        personal_household:
          'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 S94 S95 S96 T97 T98, 2024',
      },
    },
  ),
  MDG: list.of(
    row(columns53)([
      0.7744, 0.5881, 0.6096, 0.2177, 0.1995, 0.5614, 0.8316, 0.2948, 0.2366, 0.08228, 0.8163,
      0.1129, 0.1284, 0.3854, 0, 0.01611, 0, 0.005034, 0.2702, 0, 0.3105, 0.2515,
    ]),
    2022,
    {
      at: {
        agri: 'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 A01 A02 A03, 2022',
        mining:
          'EMP_TEMP_SEX_STE_ECO_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 B, 2022',
        mfg_food:
          'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 C10 C11 C12, 2022',
        utilities:
          'EMP_TEMP_SEX_STE_ECO_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 D E, 2022',
        construction:
          'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 F41 F42 F43, 2022',
        wholesale:
          'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 G46, 2022',
        retail:
          'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 G45 G47, 2022',
        transport:
          'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 H49 H50 H51, 2022',
        logistics:
          'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 H52 H53, 2022',
        hotels:
          'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 I55, 2022',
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
        public_admin:
          'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 O84 U99, 2022',
        education:
          'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 P85, 2022',
        health:
          'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 Q86, 2022',
        social_care:
          'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 Q87 Q88, 2022',
        arts_sport:
          'EMP_TEMP_SEX_STE_ECO_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 R, 2022',
        personal_household:
          'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 S94 S95 S96 T97 T98, 2022',
      },
    },
  ),
  MDV: joined(
    list.of({ agri: 0.7872, mining: 0.396 }, 2019, {
      at: {
        agri: 'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 A01 A02 A03, 2019',
        mining:
          'EMP_TEMP_SEX_STE_ECO_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 B, 2019',
      },
    }),
    list.of(
      row(columns54)([
        0, 0.08938, 0.1312, 0.1287, 0.2057, 0.04624, 0.1368, 0.05347, 0.2073, 0, 0, 0, 0.5521,
        0.1458, 0, 0.1864, 0.01609, 0.2357, 0,
      ]),
      2025,
      {
        at: {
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
          insurance:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 K65, 2025',
          real_estate:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 L68, 2025',
          legal_account:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 M69, 2025',
          admin_support:
            'EMP_TEMP_SEX_STE_ECO_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 N, 2025',
          public_admin:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 O84 U99, 2025',
          education:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 P85, 2025',
          health:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 Q86, 2025',
          arts_sport:
            'EMP_TEMP_SEX_STE_ECO_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 R, 2025',
          personal_household:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 S94 S95 S96 T97, 2025',
        },
      },
    ),
    list.of({ social_care: 0 }, 2016, {
      at: 'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 Q87 Q88, 2016',
    }),
  ),
  MEX: list.of(
    row(INDUSTRIES)([
      0.5211, 0.2067, 0.3145, 0.2912, 0.138, 0.2312, 0.09381, 0.2081, 0.3297, 0.1255, 0.4775,
      0.3458, 0.2384, 0.02288, 0.3901, 0.1382, 0.09317, 0.1842, 0.2954, 0.3581, 0.3306, 0.2629,
      0.005253, 0.04759, 0.1919, 0.08546, 0.2843, 0.2441,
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
          arts_sport: 'R90 R91 R92 R93,',
          personal_household: 'S94 S95 S96 T97,',
        },
        ' 2025',
      ),
    },
  ),
  MKD: list.of(
    row(columns55)([
      0.8177, 0, 0.06018, 0.06713, 0.1136, 0.09646, 0, 0, 0.2502, 0.1256, 0.2046, 0.03959, 0.09263,
      0.1958, 0.07684, 0.06024, 0, 0.1571, 0.3853, 0.1603, 0.06836, 0, 0.01253, 0.05053, 0, 0.08247,
      0.4617,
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
        public_admin:
          'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 O84 U99, 2025',
        education:
          'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 P85, 2025',
        health:
          'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 Q86, 2025',
        social_care:
          'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 Q87 Q88, 2025',
        arts_sport:
          'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 R90 R91 R92 R93, 2025',
        personal_household:
          'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 S94 S95 S96 T97, 2025',
      },
    },
  ),
  MLI: joined(
    list.of(
      row(columns56)([
        0.9917, 0.8596, 0.4887, 0.6009, 0.8971, 0.9079, 0.7572, 0.2526, 0, 0, 0, 0, 0.2803, 0.1066,
        0.09525, 0.1727, 0.7913, 0.6492,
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
          food_service:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 I56, 2024',
          info_comms:
            'EMP_TEMP_SEX_STE_ECO_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 J, 2024',
          banking:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 K64 K66, 2024',
          insurance:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 K65, 2024',
          real_estate:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 L68, 2024',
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
          arts_sport:
            'EMP_TEMP_SEX_STE_ECO_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 R, 2024',
          personal_household:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 S94 S95 S96 T97 T98, 2024',
        },
      },
    ),
    list.of({ logistics: 0 }, 2022, {
      at: 'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 H52 H53, 2022',
    }),
  ),
  MMR: joined(
    list.of(
      row(columns57)([
        0.7741, 0.2933, 0.4937, 0.1073, 0.1025, 0.05194, 0.6185, 0.8113, 0.5695, 0.117, 0.7948,
        0.0872, 1, 0.2405, 0, 0.05059, 0.1985, 0.3055,
      ]),
      2020,
      {
        at: {
          agri: 'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 A01 A02 A03, 2020',
          mfg_food:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 C10 C11 C12, 2020',
          mfg_light:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 C13 C14 C15 C16 C17 C18 C31 C32, 2020',
          mfg_process:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 C19 C20 C21 C22 C23, 2020',
          utilities:
            'EMP_TEMP_SEX_STE_ECO_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 D E, 2020',
          construction:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 F41 F42 F43, 2020',
          wholesale:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 G46, 2020',
          retail:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 G45 G47, 2020',
          transport:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 H49 H50 H51, 2020',
          hotels:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 I55, 2020',
          food_service:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 I56, 2020',
          banking:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 K64 K66, 2020',
          real_estate:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 L68, 2020',
          legal_account:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 M69, 2020',
          public_admin:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 O84, 2020',
          education:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 P85, 2020',
          health:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 Q86, 2020',
          personal_household:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 S94 S95 S96 T97, 2020',
        },
      },
    ),
    list.of({ mining: 0.3183 }, 2015, {
      at: 'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 B05 B06 B07 B08 B09, 2015',
    }),
    list.of({ mfg_metal: 0.5133 }, 2019, {
      at: 'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 C24 C25 C28 C33, 2019',
    }),
    list.of(
      { mfg_elec_veh: 0.1254, logistics: 0.127, admin_support: 0.153, social_care: 0 },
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
    list.of({ info_comms: 0.1759, arts_sport: 0.2248 }, 2017, {
      at: words(
        'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 ',
        { info_comms: 'J58 J59 J60 J61 J62 J63,', arts_sport: 'R90 R91 R92 R93,' },
        ' 2017',
      ),
    }),
  ),
  MNG: joined(
    list.of({ agri: 0.9556 }, 2020, {
      at: 'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 A01 A02 A03, 2020',
    }),
    list.of(
      row(columns58)([
        0.02037, 0.4899, 0.02149, 0.2212, 0.3524, 0.5203, 0.09401, 0.1892, 0.2568, 0, 0.0292, 0, 0,
        0.1396, 0.2125, 0.1185, 0, 0.02051, 0.02887, 0.1949, 0.4187,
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
          public_admin:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 O84 U99, 2025',
          education:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 P85, 2025',
          health:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 Q86, 2025',
          arts_sport:
            'EMP_TEMP_SEX_STE_ECO_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 R, 2025',
          personal_household:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 S94 S95 S96 T97, 2025',
        },
      },
    ),
    list.of({ mfg_food: 0.1632 }, 2022),
    list.of({ mfg_process: 0.1765, mfg_metal: 0.3597 }, 2023, {
      at: words(
        'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 ',
        { mfg_process: 'C19 C20 C21 C22 C23,', mfg_metal: 'C24 C25 C28 C33,' },
        ' 2023',
      ),
    }),
  ),
  MOZ: joined(
    list.of(
      row(columns59)([
        0.9884, 0.7315, 0.2681, 0.5061, 0, 0.8348, 0, 0.1417, 0.129, 0, 0.6583, 0.109, 0.08208, 0,
        0.009611, 0.2932, 0.3424, 0.1593,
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
          real_estate:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 L68, 2022',
          legal_account:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 M69, 2022',
          admin_support:
            'EMP_TEMP_SEX_STE_ECO_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 N, 2022',
          public_admin:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 O84 U99, 2022',
          education:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 P85, 2022',
          health:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 Q86, 2022',
          arts_sport:
            'EMP_TEMP_SEX_STE_ECO_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 R, 2022',
          personal_household:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 S94 S95 S96 T97, 2022',
        },
      },
    ),
    list.of({ mfg_food: 0.6534 }, 2015),
  ),
  MRT: joined(
    list.of(
      row(columns60)([
        0.8874, 0.4432, 0.3816, 0.8251, 0.7835, 0.8619, 0, 0.7618, 0.2841, 0, 0.752, 0, 0.1667, 0,
        0.2702, 0.158, 0.2204, 1, 0.5199,
      ]),
      2019,
      {
        at: {
          agri: 'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 A01 A02 A03, 2019',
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
          hotels:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 I55, 2019',
          food_service:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 I56, 2019',
          info_comms:
            'EMP_TEMP_SEX_STE_ECO_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 J, 2019',
          banking:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 K64 K66, 2019',
          real_estate:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 L68, 2019',
          legal_account:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 M69, 2019',
          admin_support:
            'EMP_TEMP_SEX_STE_ECO_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 N, 2019',
          public_admin:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 O84 U99, 2019',
          education:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 P85, 2019',
          health:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 Q86, 2019',
          social_care:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 Q87 Q88, 2019',
          arts_sport:
            'EMP_TEMP_SEX_STE_ECO_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 R, 2019',
          personal_household:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 S94 S95 S96 T97, 2019',
        },
      },
    ),
    list.of({ mfg_metal: 0.2735, insurance: 0 }, 2017, {
      at: words(
        'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 ',
        { mfg_metal: 'C24 C25 C28 C33,', insurance: 'K65,' },
        ' 2017',
      ),
    }),
  ),
  MUS: joined(
    list.of(
      row(columns61)([
        0.5154, 0, 0.2974, 0, 0.433, 0.08192, 0.3852, 0.416, 0, 0, 0.4414, 0.04348, 0.01558, 0,
        0.1826, 0.05751, 0.07966, 0, 0.02679, 0.03367, 0.05756, 0.09682, 0.1906,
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
          wholesale:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 G46, 2024',
          retail:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 G45 G47, 2024',
          transport:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 H49 H50 H51, 2024',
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
          admin_support:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 N77 N78 N79 N80 N81 N82, 2024',
          public_admin:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 O84 U99, 2024',
          education:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 P85, 2024',
          health:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 Q86, 2024',
          social_care:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 Q87 Q88, 2024',
          arts_sport:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 R90 R91 R92 R93, 2024',
          personal_household:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 S94 S95 S96 T97, 2024',
        },
      },
    ),
    list.of({ mfg_metal: 0.4083 }, 2020, {
      at: 'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 C24 C25 C28 C33, 2020',
    }),
    list.of({ mfg_elec_veh: 0 }, 2016, {
      at: 'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 C26 C27 C29 C30, 2016',
    }),
  ),
  MWI: list.of(
    row(columns62)([
      0.6452, 0.4183, 0.3335, 0.2107, 0.7462, 0.8963, 0.2041, 0.2845, 0.8791, 0.3038, 0.4872, 0,
      0.3241, 0, 0, 0.2556, 0.05041, 0.05434, 0, 0.7271, 0.7077,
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
        insurance:
          'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 K65, 2024',
        real_estate:
          'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 L68, 2024',
        legal_account:
          'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 M69, 2024',
        admin_support:
          'EMP_TEMP_SEX_STE_ECO_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 N, 2024',
        public_admin:
          'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 O84 U99, 2024',
        education:
          'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 P85, 2024',
        health:
          'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 Q86, 2024',
        social_care:
          'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 Q87 Q88, 2024',
        arts_sport:
          'EMP_TEMP_SEX_STE_ECO_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 R, 2024',
        personal_household:
          'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 S94 S95 S96 T97 T98, 2024',
      },
    },
  ),
  NAM: joined(
    list.of(
      row(columns63)([
        0.6704, 0.2774, 0.06628, 0.2431, 0.139, 0.3697, 0.06488, 0.1058, 0.6729, 0.07711, 0, 0.6333,
        0.1283, 0.05082, 0.08177, 0.08816, 0, 0.295,
      ]),
      2018,
      {
        at: words(
          'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 ',
          {
            agri: 'A01 A02 A03,',
            mfg_metal: 'C24 C25 C28 C33,',
            utilities: 'D35 E36 E37 E38 E39,',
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
            public_admin: 'O84 U99,',
            education: 'P85,',
            health: 'Q86,',
            social_care: 'Q87 Q88,',
            personal_household: 'S94 S95 S96 T97 T98,',
          },
          ' 2018',
        ),
      },
    ),
    list.of(row(columns64)([0.02317, 0.1195, 0.2853, 0.2964, 0.09311, 0.3969]), 2016, {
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
    }),
    list.of({ info_comms: 0.09909 }, 2023, {
      at: 'EMP_TEMP_SEX_STE_ECO_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 J, 2023',
    }),
  ),
  NCL: joined(
    list.of({ agri: 0, admin_support: 0 }, 2017, {
      at: words(
        'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 ',
        { agri: 'A01 A02 A03,', admin_support: 'N77 N78 N79 N80 N81 N82,' },
        ' 2017',
      ),
    }),
    list.of(
      row(columns65)([
        0.02741, 0, 0, 0.2034, 0, 0.07309, 0.1283, 0.2867, 0, 0, 0.2329, 0.2625, 0, 0.02718, 0.2572,
        0.1935, 0.2838, 0.2287,
      ]),
      2020,
      {
        at: {
          mining:
            'EMP_TEMP_SEX_STE_ECO_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 B, 2020',
          utilities:
            'EMP_TEMP_SEX_STE_ECO_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 D E, 2020',
          wholesale:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 G46, 2020',
          retail:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 G45 G47, 2020',
          logistics:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 H52 H53, 2020',
          hotels:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 I55, 2020',
          food_service:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 I56, 2020',
          info_comms:
            'EMP_TEMP_SEX_STE_ECO_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 J, 2020',
          banking:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 K64 K66, 2020',
          insurance:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 K65, 2020',
          real_estate:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 L68, 2020',
          legal_account:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 M69, 2020',
          public_admin:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 O84, 2020',
          education:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 P85, 2020',
          health:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 Q86, 2020',
          social_care:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 Q87 Q88, 2020',
          arts_sport:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 R90 R91 R92 R93, 2020',
          personal_household:
            'EMP_TEMP_SEX_STE_ECO_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 S, 2020',
        },
      },
    ),
    list.of({ construction: 0 }, 2018, {
      at: 'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 F41 F42 F43, 2018',
    }),
  ),
  NER: joined(
    list.of(
      row(columns66)([
        0.8906, 0.4653, 0.3824, 0.8874, 0.8868, 0.09846, 0.9428, 0.2475, 0, 0, 0.1532, 0, 0.07814,
        0.2159, 0.784,
      ]),
      2017,
      {
        at: {
          agri: 'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 A01 A02 A03, 2017',
          utilities:
            'EMP_TEMP_SEX_STE_ECO_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 D E, 2017',
          construction:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 F41 F42 F43, 2017',
          wholesale:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 G46, 2017',
          retail:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 G45 G47, 2017',
          logistics:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 H52 H53, 2017',
          food_service:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 I56, 2017',
          info_comms:
            'EMP_TEMP_SEX_STE_ECO_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 J, 2017',
          banking:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 K64 K66, 2017',
          legal_account:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 M69, 2017',
          admin_support:
            'EMP_TEMP_SEX_STE_ECO_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 N, 2017',
          public_admin:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 O84 U99, 2017',
          education:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 P85, 2017',
          health:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 Q86, 2017',
          personal_household:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 S94 S95 S96 T97 T98, 2017',
        },
      },
    ),
    list.of({ mining: 0.4404, real_estate: 0.4081, arts_sport: 0 }, 2022, {
      at: words(
        'EMP_TEMP_SEX_STE_ECO_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 ',
        { mining: 'B,', real_estate: 'L,', arts_sport: 'R,' },
        ' 2022',
      ),
    }),
  ),
  NGA: joined(
    list.of(
      row(columns67)([
        0.9849, 0.6567, 0.7833, 0.7469, 0.8715, 0.9492, 0.8903, 0, 0.9713, 0.631, 0.9525, 0.1655,
        0.02428, 0.09423, 0.3748, 0.7552,
      ]),
      2025,
      {
        at: words(
          'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 ',
          {
            agri: 'A01 A02 A03,',
            mfg_process: 'C19 C20 C21 C22 C23,',
            mfg_metal: 'C24 C25 C28 C33,',
            construction: 'F41 F42 F43,',
            wholesale: 'G46,',
            retail: 'G45 G47,',
            transport: 'H49 H50 H51,',
            hotels: 'I55,',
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
    list.of(row(columns68)([0.6859, 0.804, 0.8099, 0.7738, 0.6863, 0.5179, 0.5074]), 2019, {
      at: words(
        'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 ',
        {
          mining: 'B05 B06 B07 B08 B09,',
          mfg_food: 'C10 C11 C12,',
          mfg_light: 'C13 C14 C15 C16 C17 C18 C31 C32,',
          mfg_elec_veh: 'C26 C27 C29 C30,',
          utilities: 'D35 E36 E37 E38 E39,',
          info_comms: 'J58 J59 J60 J61 J62 J63,',
          prof_other: 'M70 M71 M72 M73 M74 M75,',
        },
        ' 2019',
      ),
    }),
    list.of({ logistics: 0.3914, arts_sport: 0.568 }, 2024, {
      at: words(
        'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 ',
        { logistics: 'H52 H53,', arts_sport: 'R90 R91 R92 R93,' },
        ' 2024',
      ),
    }),
    list.of({ admin_support: 0.305, social_care: 0.278 }, 2023, {
      at: words(
        'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 ',
        { admin_support: 'N77 N78 N79 N80 N81 N82,', social_care: 'Q87 Q88,' },
        ' 2023',
      ),
    }),
  ),
  NPL: joined(
    list.of(
      row(columns69)([
        0.2189, 0, 0.3842, 0, 0.02769, 0.6279, 0.827, 0.2296, 0.3787, 0.6435, 0, 0, 0, 0.4907,
        0.3538, 0, 0, 0.009636, 0.1274, 0, 0, 0.2919,
      ]),
      2022,
      {
        at: {
          agri: 'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 A01 A02 A03, 2022',
          mining:
            'EMP_TEMP_SEX_STE_ECO_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 B, 2022',
          mfg_light:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 C13 C14 C15 C16 C17 C18 C31 C32, 2022',
          utilities:
            'EMP_TEMP_SEX_STE_ECO_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 D E, 2022',
          construction:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 F41 F42 F43, 2022',
          wholesale:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 G46, 2022',
          retail:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 G45 G47, 2022',
          logistics:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 H52 H53, 2022',
          hotels:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 I55, 2022',
          food_service:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 I56, 2022',
          info_comms:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 J58 J59 J60 J61 J62 J63, 2022',
          banking:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 K64 K66, 2022',
          insurance:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 K65, 2022',
          real_estate:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 L68, 2022',
          legal_account:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 M69, 2022',
          admin_support:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 N77 N78 N79 N80 N81 N82, 2022',
          public_admin:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 O84 U99, 2022',
          education:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 P85, 2022',
          health:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 Q86, 2022',
          social_care:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 Q87 Q88, 2022',
          arts_sport:
            'EMP_TEMP_SEX_STE_ECO_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 R, 2022',
          personal_household:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 S94 S95 S96 T97 T98, 2022',
        },
      },
    ),
    list.of({ mfg_metal: 0.4837 }, 2017, {
      at: 'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 C24 C25 C28 C33, 2017',
    }),
  ),
  PAK: joined(
    list.of(
      row(columns15)([
        0.8517, 0.07656, 0.3419, 0.5317, 0.1062, 0.5698, 0.1686, 0.04844, 0.07411, 0.5654, 0.8178,
        0.5758, 0.3238, 0.2276, 0.5689, 0.3227, 0, 0, 0.79, 0.5386, 0.2832, 0.002376, 0.1385, 0.17,
        0.1947, 0.5259, 0.332,
      ]),
      2025,
      {
        at: {
          agri: 'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 A01 A02 A03, 2025',
          mining:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 B05 B06 B07 B08 B09, 2025',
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
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 S94 S95 S96 T97 T98, 2025',
        },
      },
    ),
    list.of({ admin_support: 0.3141 }, 2021, {
      at: 'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 N77 N78 N79 N80 N81 N82, 2021',
    }),
  ),
  PAN: joined(
    list.of(
      row(columns70)([
        0.7336, 0, 0.7786, 0.08946, 0.4151, 0.1166, 0.4844, 0.6739, 0.153, 0.05314, 0.3842, 0.05381,
        0.03795, 0, 0.08279, 0.5363, 0.5436, 0, 0.06224, 0.02341, 0.8414, 0.2672, 0.2844,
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
          insurance:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 K65, 2025',
          real_estate:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 L68, 2025',
          legal_account:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 M69, 2025',
          prof_other:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 M70 M71 M72 M73 M74 M75, 2025',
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
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 S94 S95 S96 T97, 2025',
        },
      },
    ),
    list.of({ admin_support: 0.5026 }, 2024, {
      at: 'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 N77 N78 N79 N80 N81 N82, 2024',
    }),
  ),
  PER: joined(
    list.of(
      row(columns14)([
        0.7638, 0.4242, 0.4933, 0.1331, 0.3261, 0.0986, 0.5201, 0.2124, 0.2106, 0.7255, 0.7932,
        0.3958, 0.168, 0.5712, 0.167, 0.0524, 0, 0.3083, 0.5078, 0.4953, 0.2571, 0, 0.07117, 0.1352,
        0.01621, 0.3626, 0.3508,
      ]),
      2025,
      {
        at: {
          agri: 'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 A01 A02 A03, 2025',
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
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 N77 N78 N79 N80 N81 N82, 2025',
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
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 S94 S95 S96 T97, 2025',
        },
      },
    ),
    list.of({ mining: 0.07785 }, 2024, {
      at: 'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 B05 B06 B07 B08 B09, 2024',
    }),
  ),
  PHL: list.of(
    row(INDUSTRIES)([
      0.6952, 0.119, 0.1782, 0.3377, 0.04857, 0.104, 0.002875, 0, 0.01487, 0.2935, 0.6464, 0.6032,
      0.08453, 0.1057, 0.3534, 0.06053, 0.02448, 0, 0.3107, 0.07542, 0.0961, 0.007509, 0, 0.01127,
      0.04544, 0, 0.122, 0.1409,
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
          arts_sport: 'R90 R91 R92 R93,',
          personal_household: 'S94 S95 S96,',
        },
        ' 2025',
      ),
    },
  ),
  PRT: joined(
    list.of(
      row(columns71)([
        0.4097, 0, 0.09089, 0.1177, 0.03475, 0.1031, 0.01163, 0.2454, 0.1361, 0.1977, 0.1413,
        0.01561, 0.1248, 0.2283, 0.1084, 0.06294, 0.079, 0.4454, 0.4063, 0.2871, 0.1035, 0.002861,
        0.04144, 0.09922, 0.02277, 0.2711, 0.3329,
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
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 N77 N78 N79 N80 N81 N82, 2025',
          public_admin:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 O84 U99, 2025',
          education:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 P85, 2025',
          health:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 Q86, 2025',
          social_care:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 Q87 Q88, 2025',
          arts_sport:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 R90 R91 R92 R93, 2025',
          personal_household:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 S94 S95 S96 T97, 2025',
        },
      },
    ),
    list.of({ utilities: 0.0298 }, 2024, {
      at: 'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 D35 E36 E37 E38 E39, 2024',
    }),
  ),
  PSE: joined(
    list.of(
      row(columns72)([
        0.7356, 0.1079, 0.3629, 0.344, 0.3946, 0.1481, 0.3217, 0.4034, 0.5349, 0.2437, 0, 0.2905, 0,
        0, 0.4687, 0.5829, 0.004354, 0.04277, 0.1368, 0.07758, 0.307, 0.7206,
      ]),
      2025,
      {
        at: {
          agri: 'EMP_TEMP_SEX_STE_ECO_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 A, 2025',
          mining:
            'EMP_TEMP_SEX_STE_ECO_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 B, 2025',
          mfg_light:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 C13 C14 C15 C16 C17 C18 C31 C32, 2025',
          mfg_process:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 C19 C20 C21 C22 C23, 2025',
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
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 O84 U99, 2025',
          education:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 P85, 2025',
          health:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 Q86, 2025',
          social_care:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 Q87 Q88, 2025',
          arts_sport:
            'EMP_TEMP_SEX_STE_ECO_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 R, 2025',
          personal_household:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 S94 S95 S96 T97, 2025',
        },
      },
    ),
    list.of({ mfg_food: 0.2162 }, 2024),
    list.of({ info_comms: 0.09631 }, 2022, {
      at: 'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 J58 J59 J60 J61 J62 J63, 2022',
    }),
    list.of({ admin_support: 0.2818 }, 2016, {
      at: 'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 N77 N78 N79 N80 N81 N82, 2016',
    }),
  ),
  RWA: joined(
    list.of(
      row(columns73)([
        0.2169, 0.1796, 0.1722, 0.03889, 0.692, 0.8657, 0.7452, 0.03598, 0.7138, 0.6737, 0, 0.7556,
        0.327, 0.04951, 0, 0.02912, 0.08608, 0.2886,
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
          transport:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 H49 H50 H51, 2025',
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
          admin_support:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 N77 N78 N79 N80 N81 N82, 2025',
          public_admin:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 O84 U99, 2025',
          education:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 P85, 2025',
          health:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 Q86, 2025',
          personal_household:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 S94 S95 S96 T97, 2025',
        },
      },
    ),
    list.of({ mfg_light: 0.7359 }, 2023, {
      at: 'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 C13 C14 C15 C16 C17 C18 C31 C32, 2023',
    }),
    list.of({ logistics: 0.1949, info_comms: 0.3037 }, 2018, {
      at: words(
        'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 ',
        { logistics: 'H52 H53,', info_comms: 'J58 J59 J60 J61 J62 J63,' },
        ' 2018',
      ),
    }),
    list.of({ prof_other: 0.514, social_care: 0 }, 2024, {
      at: words(
        'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 ',
        { prof_other: 'M70 M71 M72 M73 M74 M75,', social_care: 'Q87 Q88,' },
        ' 2024',
      ),
    }),
    list.of({ arts_sport: 0.2381 }, 2022, {
      at: 'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 R90 R91 R92 R93, 2022',
    }),
  ),
  SDN: list.of(
    row(columns74)([
      0.7258, 0.1044, 0.04993, 0.1807, 0.5712, 0.6107, 0.1048, 0.4269, 0, 0, 0.6047, 0, 0.03578, 0,
      0, 0, 0.3741,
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
        banking:
          'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 K64 K66, 2022',
        real_estate:
          'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 L68, 2022',
        legal_account:
          'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 M69, 2022',
        admin_support:
          'EMP_TEMP_SEX_STE_ECO_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 N, 2022',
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
  SEN: joined(
    list.of(
      row(columns75)([
        0.8251, 0.2342, 0.625, 0.4506, 0.2337, 0.408, 0.809, 0.8792, 0.5087, 0.2909, 0.07882,
        0.7713, 0.2007, 0.0781, 0, 0.3484, 0, 0.08376, 0.0871, 0.1628, 0.09406, 0, 1, 0.4509,
      ]),
      2025,
      {
        at: {
          agri: 'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 A01 A02 A03, 2025',
          mining:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 B05 B06 B07 B08 B09, 2025',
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
          insurance:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 K65, 2025',
          real_estate:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 L68, 2025',
          legal_account:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 M69, 2025',
          admin_support:
            'EMP_TEMP_SEX_STE_ECO_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 N, 2025',
          public_admin:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 O84 U99, 2025',
          education:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 P85, 2025',
          health:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 Q86, 2025',
          social_care:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 Q87 Q88, 2025',
          arts_sport:
            'EMP_TEMP_SEX_STE_ECO_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 R, 2025',
          personal_household:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 S94 S95 S96 T97 T98, 2025',
        },
      },
    ),
    list.of({ mfg_metal: 0.4671 }, 2019, {
      at: 'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 C24 C25 C28 C33, 2019',
    }),
    list.of({ mfg_elec_veh: 1 }, 2023, {
      at: 'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 C26 C27 C29 C30, 2023',
    }),
  ),
  SGP: list.of(
    row(columns76)([
      0, 0, 0.01079, 0.02153, 0, 0.1391, 0.08249, 0.4757, 0.178, 0, 0.1338, 0.08944, 0.06699, 0.358,
      0.3447, 0.09663, 0.1265, 0.05812, 0, 0.1364, 0.0395, 0.0167, 0.07465, 0.1429,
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
        construction:
          'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 F41 F42 F43, 2025',
        wholesale:
          'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 G46, 2025',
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
          'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 N77 N78 N79 N80 N81 N82, 2025',
        public_admin:
          'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 O84 U99, 2025',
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
  SLE: list.of(
    row(columns77)([
      0.9912, 0.608, 0.2081, 0.4334, 0.8044, 0.9842, 0, 0.8205, 0.3973, 0, 0, 0.04044, 0, 0.01799,
      0.1363, 0, 0.5643, 0.5374,
    ]),
    2018,
    {
      at: {
        agri: 'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 A01 A02 A03, 2018',
        mining:
          'EMP_TEMP_SEX_STE_ECO_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 B, 2018',
        utilities:
          'EMP_TEMP_SEX_STE_ECO_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 D E, 2018',
        construction:
          'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 F41 F42 F43, 2018',
        wholesale:
          'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 G46, 2018',
        retail:
          'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 G45 G47, 2018',
        hotels:
          'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 I55, 2018',
        food_service:
          'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 I56, 2018',
        info_comms:
          'EMP_TEMP_SEX_STE_ECO_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 J, 2018',
        insurance:
          'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 K65, 2018',
        legal_account:
          'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 M69, 2018',
        admin_support:
          'EMP_TEMP_SEX_STE_ECO_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 N, 2018',
        public_admin:
          'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 O84 U99, 2018',
        education:
          'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 P85, 2018',
        health:
          'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 Q86, 2018',
        social_care:
          'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 Q87 Q88, 2018',
        arts_sport:
          'EMP_TEMP_SEX_STE_ECO_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 R, 2018',
        personal_household:
          'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 S94 S95 S96 T97, 2018',
      },
    },
  ),
  SLV: joined(
    list.of(
      row(columns34)([
        0.5583, 0, 0.275, 0.2937, 0.1083, 0.1684, 0.2565, 0.5788, 0.4814, 0.2941, 0, 0.4475, 0.111,
        0, 0, 0.2949, 0.3484, 0.3917, 0.04498, 0.004396, 0.02941, 0.1101, 0, 0.3398, 0.272,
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
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 N77 N78 N79 N80 N81 N82, 2025',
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
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 S94 S95 S96 T97, 2025',
        },
      },
    ),
    list.of({ mfg_food: 0.4882 }, 2024),
    list.of({ mfg_elec_veh: 0 }, 2021, {
      at: 'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 C26 C27 C29 C30, 2021',
    }),
  ),
  SOM: joined(
    list.of(
      row(columns78)([
        0.7491, 0.6233, 0.1134, 0.677, 0.7202, 0.3471, 0.695, 0.8293, 0, 0.4281, 0.344, 0.2038,
        0.2302, 0.1941, 0.5551,
      ]),
      2019,
      {
        at: words(
          'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 ',
          {
            agri: 'A01 A02 A03,',
            mfg_food: 'C10 C11 C12,',
            construction: 'F41 F42 F43,',
            wholesale: 'G46,',
            retail: 'G45 G47,',
            hotels: 'I55,',
            food_service: 'I56,',
            real_estate: 'L68,',
            legal_account: 'M69,',
            admin_support: 'N77 N78 N79 N80 N81 N82,',
            public_admin: 'O84 U99,',
            education: 'P85,',
            health: 'Q86,',
            social_care: 'Q87 Q88,',
            personal_household: 'S94 S95 S96 T97 T98,',
          },
          ' 2019',
        ),
      },
    ),
    list.of({ mining: 0, utilities: 0.601, info_comms: 0, arts_sport: 0 }, 2022, {
      at: words(
        'EMP_TEMP_SEX_STE_ECO_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 ',
        { mining: 'B,', utilities: 'D E,', info_comms: 'J,', arts_sport: 'R,' },
        ' 2022',
      ),
    }),
  ),
  SRB: joined(
    list.of(
      row(columns71)([
        0.8671, 0, 0.07129, 0.1117, 0.05394, 0.1237, 0.01176, 0.2809, 0.1025, 0.2019, 0.1742,
        0.02667, 0.03495, 0.1555, 0.1841, 0.0489, 0, 0.229, 0.3918, 0.2839, 0.1128, 0, 0.02702,
        0.03833, 0, 0.2136, 0.7851,
      ]),
      2019,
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
            arts_sport: 'R90 R91 R92 R93,',
            personal_household: 'S94 S95 S96 T97 T98,',
          },
          ' 2019',
        ),
      },
    ),
    list.of({ utilities: 0.0746 }, 2018, {
      at: 'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 D35 E36 E37 E38 E39, 2018',
    }),
  ),
  SUR: joined(
    list.of({ agri: 0.4805, mining: 0.1761, admin_support: 0.1412 }, 2022, {
      at: words(
        'EMP_TEMP_SEX_STE_ECO_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 ',
        { agri: 'A,', mining: 'B,', admin_support: 'N,' },
        ' 2022',
      ),
    }),
    list.of(
      row(columns79)([
        0, 0, 0.2217, 0.2026, 0.3868, 0, 0.2375, 0.1836, 0, 0, 0, 0.04486, 0, 0, 0, 0.393,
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
          wholesale:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 G46, 2016',
          retail:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 G45 G47, 2016',
          hotels:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 I55, 2016',
          food_service:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 I56, 2016',
          info_comms:
            'EMP_TEMP_SEX_STE_ECO_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 J, 2016',
          banking:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 K64 K66, 2016',
          legal_account:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 M69, 2016',
          public_admin:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 O84, 2016',
          education:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 P85, 2016',
          health:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 Q86, 2016',
          social_care:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 Q87 Q88, 2016',
          arts_sport:
            'EMP_TEMP_SEX_STE_ECO_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 R, 2016',
          personal_household:
            'EMP_TEMP_SEX_STE_ECO_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 S T, 2016',
        },
      },
    ),
  ),
  SVK: list.of(
    row(columns7)([
      0.21, 0.08824, 0.1649, 0.08124, 0.1364, 0.02301, 0.1049, 0.4359, 0.171, 0.128, 0.088, 0.0664,
      0.1072, 0.1281, 0.1853, 0.1375, 0.1335, 0.3908, 0.2985, 0.3933, 0.223, 0, 0.01946, 0.06931,
      0.1201, 0.2133, 0.5392,
    ]),
    2024,
    {
      at: {
        agri: 'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 A01 A02 A03, 2024',
        mining:
          'EMP_TEMP_SEX_STE_ECO_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 B, 2024',
        mfg_light:
          'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 C13 C14 C15 C16 C17 C18 C31 C32, 2024',
        mfg_process:
          'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 C19 C20 C21 C22 C23, 2024',
        mfg_metal:
          'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 C24 C25 C28 C33, 2024',
        mfg_elec_veh:
          'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 C26 C27 C29 C30, 2024',
        utilities:
          'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 D35 E36 E37 E38 E39, 2024',
        construction:
          'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 F41 F42 F43, 2024',
        wholesale:
          'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 G46, 2024',
        retail:
          'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 G45 G47, 2024',
        transport:
          'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 H49 H50 H51, 2024',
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
        public_admin:
          'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 O84 U99, 2024',
        education:
          'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 P85, 2024',
        health:
          'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 Q86, 2024',
        social_care:
          'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 Q87 Q88, 2024',
        arts_sport:
          'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 R90 R91 R92 R93, 2024',
        personal_household:
          'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 S94 S95 S96 T97, 2024',
      },
    },
  ),
  SWZ: joined(
    list.of(
      row(columns80)([
        0.4745, 0.2954, 0.358, 0, 0.6561, 0, 0.4846, 0, 0, 0, 0.3202, 0.107, 0.08795, 0.1407, 0, 0,
        0.5262,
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
          info_comms:
            'EMP_TEMP_SEX_STE_ECO_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 J, 2025',
          real_estate:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 L68, 2025',
          legal_account:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 M69, 2025',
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
            'EMP_TEMP_SEX_STE_ECO_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 R, 2025',
          personal_household:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 S94 S95 S96, 2025',
        },
      },
    ),
    list.of({ utilities: 0 }, 2016, {
      at: 'EMP_TEMP_SEX_STE_ECO_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 D E, 2016',
    }),
    list.of({ banking: 0.348 }, 2023, {
      at: 'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 K64 K66, 2023',
    }),
    list.of({ insurance: 0 }, 2021, {
      at: 'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 K65, 2021',
    }),
  ),
  TCD: joined(
    list.of(
      row(columns81)([
        0.9777, 0.6152, 0, 0.4943, 0.8454, 0.9123, 0.7292, 0, 0.6471, 0, 0, 0, 0.107, 0.2309,
        0.5722, 0.6026,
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
          real_estate:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 L68, 2022',
          legal_account:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 M69, 2022',
          admin_support:
            'EMP_TEMP_SEX_STE_ECO_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 N, 2022',
          public_admin:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 O84, 2022',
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
    list.of({ banking: 0 }, 2018, {
      at: 'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 K64 K66, 2018',
    }),
  ),
  TGO: joined(
    list.of(
      row(columns82)([
        0.9715, 1, 0.501, 0.516, 0.7016, 0.8976, 0.4349, 0, 0.7155, 0.095, 0, 0.3161, 0, 0, 0, 0,
        0.2406, 0, 0.5354, 0.5303,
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
          transport:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 H49 H50 H51, 2022',
          hotels:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 I55, 2022',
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
          public_admin:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 O84, 2022',
          education:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 P85, 2022',
          health:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 Q86, 2022',
          social_care:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 Q87 Q88, 2022',
          arts_sport:
            'EMP_TEMP_SEX_STE_ECO_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 R, 2022',
          personal_household:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 S94 S95 S96 T97 T98, 2022',
        },
      },
    ),
    list.of({ logistics: 0.1968 }, 2017, {
      at: 'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 H52 H53, 2017',
    }),
  ),
  THA: list.of(
    row(INDUSTRIES)([
      0.919, 0.04864, 0.2797, 0.2911, 0.05576, 0.1292, 0.01154, 0.04498, 0.3073, 0.3425, 0.5689,
      0.6401, 0.0549, 0.07356, 0.6972, 0.09681, 0.04534, 0.07953, 0.2605, 0.1881, 0.2551, 0.1473, 0,
      0.02886, 0.0301, 0.1963, 0.5342, 0.5359,
    ]),
    2025,
    {
      at: {
        agri: 'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 A01 A02 A03, 2025',
        mining:
          'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 B05 B06 B07 B08 B09, 2025',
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
          'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 N77 N78 N79 N80 N81 N82, 2025',
        public_admin:
          'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 O84 U99, 2025',
        education:
          'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 P85, 2025',
        health:
          'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 Q86, 2025',
        social_care:
          'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 Q87 Q88, 2025',
        arts_sport:
          'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 R90 R91 R92 R93, 2025',
        personal_household:
          'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 S94 S95 S96 T97, 2025',
      },
    },
  ),
  TJK: list.of(
    row(columns35)([
      0.7013, 0, 0, 0.3413, 0.4809, 0.6733, 0, 0.3767, 0.1561, 0, 0.16, 0.09793, 0.04152, 0.05143,
      0, 0.2528,
    ]),
    2016,
    {
      at: {
        agri: 'EMP_TEMP_SEX_STE_ECO_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 A, 2016',
        mining:
          'EMP_TEMP_SEX_STE_ECO_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 B, 2016',
        utilities:
          'EMP_TEMP_SEX_STE_ECO_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 D E, 2016',
        construction:
          'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 F41 F42 F43, 2016',
        wholesale:
          'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 G46, 2016',
        retail:
          'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 G45 G47, 2016',
        hotels:
          'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 I55, 2016',
        food_service:
          'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 I56, 2016',
        info_comms:
          'EMP_TEMP_SEX_STE_ECO_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 J, 2016',
        legal_account:
          'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 M69, 2016',
        admin_support:
          'EMP_TEMP_SEX_STE_ECO_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 N, 2016',
        public_admin:
          'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 O84 U99, 2016',
        education:
          'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 P85, 2016',
        health:
          'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 Q86, 2016',
        arts_sport:
          'EMP_TEMP_SEX_STE_ECO_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 R, 2016',
        personal_household:
          'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 S94 S95 S96 T97 T98, 2016',
      },
    },
  ),
  TLS: joined(
    list.of(
      row(columns83)([
        0.9342, 0.7645, 0.4492, 0.5608, 0.8356, 0.8769, 0.1006, 0.1523, 0.5704, 0.09808, 0.2532,
        0.3736, 0.06593, 0.7585, 0.3891, 0.2105, 0.1225, 0.09589, 0.685, 0.7809,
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
          logistics:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 H52 H53, 2022',
          hotels:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 I55, 2022',
          food_service:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 I56, 2022',
          info_comms:
            'EMP_TEMP_SEX_STE_ECO_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 J, 2022',
          banking:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 K64 K66, 2022',
          insurance:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 K65, 2022',
          legal_account:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 M69, 2022',
          admin_support:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 N77 N78 N79 N80 N81 N82, 2022',
          public_admin:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 O84 U99, 2022',
          education:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 P85, 2022',
          health:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 Q86, 2022',
          social_care:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 Q87 Q88, 2022',
          arts_sport:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 R90 R91 R92 R93, 2022',
          personal_household:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 S94 S95 S96 T97 T98, 2022',
        },
      },
    ),
    list.of({ prof_other: 0.06503 }, 2015, {
      at: 'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 M70 M71 M72 M73 M74 M75, 2015',
    }),
  ),
  TON: joined(
    list.of(
      row(columns84)([
        0.7162, 0, 0, 0.1423, 0, 0.5899, 0.2013, 0, 0.2406, 0, 0.1891, 0.255, 0, 0, 0, 0, 0, 0.1662,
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
          transport:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 H49 H50 H51, 2025',
          hotels:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 I55, 2025',
          food_service:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 I56, 2025',
          info_comms:
            'EMP_TEMP_SEX_STE_ECO_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 J, 2025',
          banking:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 K64 K66, 2025',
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
            'EMP_TEMP_SEX_STE_ECO_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 R, 2025',
          personal_household:
            'EMP_TEMP_SEX_STE_ECO_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 S T, 2025',
        },
      },
    ),
    list.of({ legal_account: 0 }, 2023, {
      at: 'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 M69, 2023',
    }),
  ),
  TUN: joined(
    list.of(
      row(columns85)([
        0.3868, 0.1539, 0.1627, 0.051, 0.2243, 0.01399, 0.1329, 0.101, 0.2351, 0.4937, 0.3225,
        0.08592, 0, 0.1944, 0.07327, 0, 0, 0.2324, 0.1974, 0.04891, 0.008045, 0.05309, 0.05895,
        0.07538, 0.1482, 0.2867,
      ]),
      2021,
      {
        at: {
          agri: 'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 A01 A02 A03, 2021',
          mfg_food:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 C10 C11 C12, 2021',
          mfg_light:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 C13 C14 C15 C16 C17 C18 C31 C32, 2021',
          mfg_process:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 C19 C20 C21 C22 C23, 2021',
          mfg_metal:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 C24 C25 C28 C33, 2021',
          mfg_elec_veh:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 C26 C27 C29 C30, 2021',
          utilities:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 D35 E36 E37 E38 E39, 2021',
          construction:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 F41 F42 F43, 2021',
          wholesale:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 G46, 2021',
          retail:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 G45 G47, 2021',
          transport:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 H49 H50 H51, 2021',
          logistics:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 H52 H53, 2021',
          hotels:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 I55, 2021',
          food_service:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 I56, 2021',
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
          education:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 P85, 2021',
          health:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 Q86, 2021',
          social_care:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 Q87 Q88, 2021',
          arts_sport:
            'EMP_TEMP_SEX_STE_ECO_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 R, 2021',
          personal_household:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 S94 S95 S96 T97 T98, 2021',
        },
      },
    ),
    list.of({ mining: 0.0212, prof_other: 0.3581 }, 2019, {
      at: words(
        'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 ',
        { mining: 'B05 B06 B07 B08 B09,', prof_other: 'M70 M71 M72 M73 M74 M75,' },
        ' 2019',
      ),
    }),
  ),
  TUR: list.of(
    row(INDUSTRIES)([
      0.8723, 0.024, 0.1059, 0.1984, 0.08909, 0.1382, 0.05027, 0.197, 0.2219, 0.2857, 0.3739,
      0.3097, 0.2138, 0.0591, 0.2485, 0.2028, 0.06696, 0.182, 0.2903, 0.4757, 0.2484, 0.1628, 0,
      0.03329, 0.04055, 0.01085, 0.2919, 0.342,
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
          arts_sport: 'R90 R91 R92 R93,',
          personal_household: 'S94 S95 S96 T97,',
        },
        ' 2025',
      ),
    },
  ),
  TZA: joined(
    list.of(
      row(columns86)([
        0.9681, 0.658, 0.7143, 0.7329, 0.4249, 0.5834, 0.7525, 0.9116, 0.6429, 0.6737, 0.257,
        0.7715, 0.4071, 0.8214, 0, 0, 0.04646, 0.07803, 0.5081, 0.3774, 0.5964,
      ]),
      2025,
      {
        at: {
          agri: 'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 A01 A02 A03, 2025',
          mining:
            'EMP_TEMP_SEX_STE_ECO_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 B, 2025',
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
          banking:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 K64 K66, 2025',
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
          social_care:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 Q87 Q88, 2025',
          arts_sport:
            'EMP_TEMP_SEX_STE_ECO_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 R, 2025',
          personal_household:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 S94 S95 S96 T97 T98, 2025',
        },
      },
    ),
    list.of({ info_comms: 0.1884 }, 2020, {
      at: 'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 J58 J59 J60 J61 J62 J63, 2020',
    }),
    list.of({ insurance: 0, admin_support: 0.6001 }, 2024, {
      at: words(
        'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 ',
        { insurance: 'K65,', admin_support: 'N77 N78 N79 N80 N81 N82,' },
        ' 2024',
      ),
    }),
  ),
  UGA: joined(
    list.of(
      row(columns87)([
        0.9376, 0.6671, 0.4969, 0, 0.2536, 0.7947, 0.8588, 0.2464, 0.7912, 0.1039, 1, 0, 0.1266,
        0.02794, 0.03319, 0.214, 0, 0, 0.3948,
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
          real_estate:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 L68, 2021',
          legal_account:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 M69, 2021',
          admin_support:
            'EMP_TEMP_SEX_STE_ECO_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 N, 2021',
          public_admin:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 O84 U99, 2021',
          education:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 P85, 2021',
          health:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 Q86, 2021',
          social_care:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 Q87 Q88, 2021',
          arts_sport:
            'EMP_TEMP_SEX_STE_ECO_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 R, 2021',
          personal_household:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 S94 S95 S96 T97, 2021',
        },
      },
    ),
    list.of({ insurance: 0 }, 2017, {
      at: 'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 K65, 2017',
    }),
  ),
  UKR: list.of(
    row(INDUSTRIES)([
      0.5908, 0, 0.02132, 0.09267, 0.02088, 0.01779, 0, 0.005382, 0.2624, 0.08954, 0.1829, 0.1083,
      0.0145, 0.09636, 0.0417, 0.2381, 0.005719, 0, 0.09407, 0.2283, 0.1653, 0.02985, 0, 0.006825,
      0.004381, 0.01397, 0.08204, 0.3131,
    ]),
    2021,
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
          public_admin: 'O84,',
          education: 'P85,',
          health: 'Q86,',
          social_care: 'Q87 Q88,',
          arts_sport: 'R90 R91 R92 R93,',
          personal_household: 'S94 S95 S96 T97,',
        },
        ' 2021',
      ),
    },
  ),
  URY: list.of(
    row(INDUSTRIES)([
      0.4063, 0.08582, 0.2153, 0.5334, 0.1105, 0.4345, 0.02036, 0.06771, 0.426, 0.1887, 0.4045,
      0.3023, 0.2022, 0.06118, 0.3606, 0.2587, 0.03115, 0.1577, 0.3939, 0.6292, 0.5161, 0.4895,
      0.001471, 0.07811, 0.1598, 0.1143, 0.3005, 0.3066,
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
          'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 N77 N78 N79 N80 N81 N82, 2025',
        public_admin:
          'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 O84 U99, 2025',
        education:
          'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 P85, 2025',
        health:
          'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 Q86, 2025',
        social_care:
          'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 Q87 Q88, 2025',
        arts_sport:
          'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 R90 R91 R92 R93, 2025',
        personal_household:
          'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 S94 S95 S96 T97, 2025',
      },
    },
  ),
  VNM: list.of(
    row(INDUSTRIES)([
      0.8549, 0.06785, 0.3127, 0.1365, 0.0838, 0.2809, 0.002122, 0.1133, 0.08486, 0.4295, 0.751,
      0.5269, 0.1288, 0.2352, 0.6895, 0.0701, 0.04863, 0.0133, 0.6127, 0.1549, 0.2483, 0.2611,
      0.004715, 0.03815, 0.06949, 0, 0.5183, 0.6367,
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
          public_admin: 'O84 U99,',
          education: 'P85,',
          health: 'Q86,',
          social_care: 'Q87 Q88,',
          arts_sport: 'R90 R91 R92 R93,',
          personal_household: 'S94 S95 S96 T97 T98,',
        },
        ' 2024',
      ),
    },
  ),
  VUT: joined(
    list.of(
      row(columns88)([
        0.7896, 0, 0, 0.2601, 0.6885, 0.6984, 0.4811, 0.1645, 0.7685, 0.0812, 0, 0.6566, 0.2649, 0,
        0.0156, 0.08715,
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
          transport:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 H49 H50 H51, 2025',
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
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 O84 U99, 2025',
          education:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 P85, 2025',
          health:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 Q86, 2025',
        },
      },
    ),
    list.of(
      row(columns89)([
        0.4832, 0.5524, 0.304, 0.2913, 0.2394, 0.08795, 0.09784, 0.09237, 0.3403, 0.5032,
      ]),
      2020,
      {
        at: words(
          'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 ',
          {
            mfg_food: 'C10 C11 C12,',
            mfg_light: 'C13 C14 C15 C16 C17 C18 C31 C32,',
            mfg_metal: 'C24 C25 C28 C33,',
            mfg_elec_veh: 'C26 C27 C29 C30,',
            logistics: 'H52 H53,',
            info_comms: 'J58 J59 J60 J61 J62 J63,',
            admin_support: 'N77 N78 N79 N80 N81 N82,',
            social_care: 'Q87 Q88,',
            arts_sport: 'R90 R91 R92 R93,',
            personal_household: 'S94 S95 S96 T97 T98,',
          },
          ' 2020',
        ),
      },
    ),
  ),
  WSM: list.of(
    row(columns90)([
      0.9486, 0, 0, 0.1439, 0, 0.4905, 0.4794, 0.09758, 0.3268, 0, 0, 0, 0, 0.1602, 0, 0, 0, 0.2508,
      0.1766,
    ]),
    2022,
    {
      at: {
        agri: 'EMP_TEMP_SEX_STE_ECO_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 A, 2022',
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
        transport:
          'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 H49 H50 H51, 2022',
        hotels:
          'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 I55, 2022',
        food_service:
          'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 I56, 2022',
        info_comms:
          'EMP_TEMP_SEX_STE_ECO_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 J, 2022',
        banking:
          'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 K64 K66, 2022',
        insurance:
          'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 K65, 2022',
        legal_account:
          'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 M69, 2022',
        admin_support:
          'EMP_TEMP_SEX_STE_ECO_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 N, 2022',
        public_admin:
          'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 O84 U99, 2022',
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
  ZMB: joined(
    list.of(
      row(columns91)([
        0.9217, 0.1575, 0, 0.5223, 0.5101, 0.834, 0.3576, 0.1549, 0.4571, 0, 0, 0.802, 0, 0,
        0.01582, 0, 0.22, 0.2252,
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
          insurance:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 K65, 2024',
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
          arts_sport:
            'EMP_TEMP_SEX_STE_ECO_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 R, 2024',
          personal_household:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 S94 S95 S96 T97, 2024',
        },
      },
    ),
    list.of({ mfg_metal: 0.4985, banking: 0.3321, social_care: 0 }, 2023, {
      at: words(
        'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 ',
        { mfg_metal: 'C24 C25 C28 C33,', banking: 'K64 K66,', social_care: 'Q87 Q88,' },
        ' 2023',
      ),
    }),
    list.of({ transport: 0.206 }, 2020, {
      at: 'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 H49 H50 H51, 2020',
    }),
    list.of({ admin_support: 0.1893 }, 2021, {
      at: 'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 N77 N78 N79 N80 N81 N82, 2021',
    }),
  ),
  ZWE: joined(
    list.of(
      row(columns92)([
        0.8817, 0.6329, 0.2517, 0.5133, 0, 0.5609, 0.3125, 0.7666, 0, 0.6388, 0.1668, 0, 0, 0.1894,
        0, 0.02925, 0, 0, 0.2989,
      ]),
      2025,
      {
        at: {
          agri: 'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 A01 A02 A03, 2025',
          mining:
            'EMP_TEMP_SEX_STE_ECO_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 B, 2025',
          mfg_food:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 C10 C11 C12, 2025',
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
          social_care:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 Q87 Q88, 2025',
          personal_household:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 S94 S95 S96 T97 T98, 2025',
        },
      },
    ),
    list.of(
      {
        mfg_light: 0.6149,
        mfg_elec_veh: 0.3383,
        info_comms: 0.2916,
        prof_other: 0.2947,
        admin_support: 0.09167,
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
    list.of({ mfg_process: 0.4313 }, 2022, {
      at: 'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 C19 C20 C21 C22 C23, 2022',
    }),
    list.of({ logistics: 0.3753 }, 2021, {
      at: 'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 H52 H53, 2021',
    }),
    list.of({ arts_sport: 0.2555 }, 2024, {
      at: 'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 R90 R91 R92 R93, 2024',
    }),
  ),
  GNQ: list.of(
    row(columns93)([
      0.9463, 0.2281, 0, 0.2312, 0.2811, 0.7104, 0.3742, 0, 0.6948, 0, 0, 0.03073, 0, 0.02533,
      0.08364, 0, 0.2368,
    ]),
    2023,
    {
      at: {
        agri: 'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 A01 A02 A03, 2023',
        mining:
          'EMP_TEMP_SEX_STE_ECO_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 B, 2023',
        utilities:
          'EMP_TEMP_SEX_STE_ECO_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 D E, 2023',
        construction:
          'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 F41 F42 F43, 2023',
        wholesale:
          'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 G46, 2023',
        retail:
          'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 G45 G47, 2023',
        transport:
          'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 H49 H50 H51, 2023',
        hotels:
          'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 I55, 2023',
        food_service:
          'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 I56, 2023',
        info_comms:
          'EMP_TEMP_SEX_STE_ECO_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 J, 2023',
        legal_account:
          'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 M69, 2023',
        admin_support:
          'EMP_TEMP_SEX_STE_ECO_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 N, 2023',
        public_admin:
          'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 O84 U99, 2023',
        education:
          'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 P85, 2023',
        health:
          'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 Q86, 2023',
        arts_sport:
          'EMP_TEMP_SEX_STE_ECO_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 R, 2023',
        personal_household:
          'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 S94 S95 S96 T97, 2023',
      },
    },
  ),
  GRD: joined(
    list.of(
      row(columns94)([0.5166, 0, 0, 0, 0.3758, 0, 0.348, 0, 0, 0, 0.1448, 0.2195, 0, 0, 0, 0]),
      2023,
      {
        at: {
          agri: 'EMP_TEMP_SEX_STE_ECO_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 A, 2023',
          mining:
            'EMP_TEMP_SEX_STE_ECO_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 B, 2023',
          utilities:
            'EMP_TEMP_SEX_STE_ECO_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 D E, 2023',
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
          insurance:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 K65, 2023',
          legal_account:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 M69, 2023',
          admin_support:
            'EMP_TEMP_SEX_STE_ECO_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 N, 2023',
          public_admin:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 O84 U99, 2023',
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
    list.of({ construction: 0.1374, transport: 0.3472, logistics: 0.3619, real_estate: 1 }, 2021, {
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
    }),
    list.of({ personal_household: 0.1877 }, 2019, {
      at: 'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 S94 S95 S96 T97, 2019',
    }),
  ),
  KIR: joined(
    list.of(
      {
        agri: 0.9159,
        utilities: 0.06077,
        construction: 0.05945,
        transport: 0.05519,
        social_care: 0.06818,
      },
      2015,
      {
        at: {
          agri: 'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 A01 A02 A03, 2015',
          utilities:
            'EMP_TEMP_SEX_STE_ECO_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 D E, 2015',
          construction:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 F41 F42 F43, 2015',
          transport:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 H49 H50 H51, 2015',
          social_care:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 Q87 Q88, 2015',
        },
      },
    ),
    list.of(row(columns95)([0, 0.6742, 0, 0, 0, 0.4762]), 2020, {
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
        arts_sport:
          'EMP_TEMP_SEX_STE_ECO_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 R, 2020',
      },
    }),
    list.of(row(columns96)([0, 0.5832, 0, 0.563, 0, 0, 0, 0, 0, 0.02049, 0, 0.1016]), 2023, {
      at: {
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
        banking:
          'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 K64 K66, 2023',
        real_estate:
          'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 L68, 2023',
        admin_support:
          'EMP_TEMP_SEX_STE_ECO_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 N, 2023',
        public_admin:
          'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 O84 U99, 2023',
        education:
          'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 P85, 2023',
        health:
          'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 Q86, 2023',
        personal_household:
          'EMP_TEMP_SEX_STE_ECO_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 S T, 2023',
      },
    }),
  ),
  MHL: list.of(
    row(columns97)([
      0.2837, 0.03976, 0.07862, 0.1225, 0.2176, 0.136, 0.05233, 0.08475, 0.2681, 0, 0.03185, 0, 0,
      0, 0.1992, 0.02105, 0.02595, 0, 0.06757, 0, 0.7449,
    ]),
    2021,
    {
      at: {
        agri: 'EMP_TEMP_SEX_STE_ECO_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 A, 2021',
        utilities:
          'EMP_TEMP_SEX_STE_ECO_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 D E, 2021',
        construction:
          'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 F41 F42 F43, 2021',
        wholesale:
          'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 G46, 2021',
        retail:
          'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 G45 G47, 2021',
        transport:
          'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 H49 H50 H51, 2021',
        logistics:
          'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 H52 H53, 2021',
        hotels:
          'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 I55, 2021',
        food_service:
          'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 I56, 2021',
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
        education:
          'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 P85, 2021',
        health:
          'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 Q86, 2021',
        social_care:
          'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 Q87 Q88, 2021',
        arts_sport:
          'EMP_TEMP_SEX_STE_ECO_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 R, 2021',
        personal_household:
          'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 S94 S95 S96 T97, 2021',
      },
    },
  ),
  NRU: joined(
    list.of(row(columns98)([0.4865, 0, 0, 0, 0, 0, 0]), 2021, {
      at: {
        agri: 'EMP_TEMP_SEX_STE_ECO_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 A, 2021',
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
    }),
    list.of(row(columns99)([0, 0, 0, 0, 0, 0, 0]), 2024, {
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
    }),
  ),
  PLW: joined(
    list.of(
      row(columns100)([
        0.4278, 0, 0, 0.01577, 0.07027, 0.08042, 0, 0.06557, 0.03717, 0.09057, 0.02717, 0, 0,
        0.4545, 0.1176, 0.06212, 0.006837, 0, 0, 0, 0.1186,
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
          wholesale:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 G46, 2020',
          retail:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 G45 G47, 2020',
          transport:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 H49 H50 H51, 2020',
          logistics:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 H52 H53, 2020',
          hotels:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 I55, 2020',
          food_service:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 I56, 2020',
          info_comms:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 J58 J59 J60 J61 J62 J63, 2020',
          banking:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 K64 K66, 2020',
          insurance:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 K65, 2020',
          real_estate:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 L68, 2020',
          legal_account:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 M69, 2020',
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
    list.of({ arts_sport: 0 }, 2023, {
      at: 'EMP_TEMP_SEX_STE_ECO_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 R, 2023',
    }),
  ),
  SYC: joined(
    list.of(
      row(columns101)([
        0.5965, 0.1647, 0, 0.4377, 0.03856, 0.3804, 0.299, 0.02382, 0.08348, 0.2354, 0.07685,
        0.02327, 0, 0.3662, 0.2527, 0.349, 0, 0.0367, 0.02982, 0.1734, 0.1847, 0.3165,
      ]),
      2025,
      {
        at: {
          agri: 'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 A01 A02 A03, 2025',
          mfg_food:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 C10 C11 C12, 2025',
          utilities:
            'EMP_TEMP_SEX_STE_ECO_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 D E, 2025',
          construction:
            'EMP_TEMP_SEX_STE_ECO_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 F, 2025',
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
          insurance:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 K65, 2025',
          real_estate:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 L68, 2025',
          legal_account:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 M69, 2025',
          admin_support:
            'EMP_TEMP_SEX_STE_ECO_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 N, 2025',
          public_admin:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 O84 U99, 2025',
          education:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 P85, 2025',
          health:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 Q86, 2025',
          social_care:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 Q87 Q88, 2025',
          arts_sport:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 R90 R91 R92 R93, 2025',
          personal_household:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 S94 S95 S96 T97, 2025',
        },
      },
    ),
    list.of({ mining: 1 }, 2020, {
      at: 'EMP_TEMP_SEX_STE_ECO_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 B, 2020',
    }),
  ),
  TUV: joined(
    list.of({ agri: 0.2996 }, 2017, {
      at: 'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 A01 A02 A03, 2017',
    }),
    list.of(
      row(columns102)([
        0, 0.04082, 0.2162, 0.3822, 0.1429, 0, 0.2727, 0, 0, 0, 0.131, 0.007989, 0, 0, 0, 0, 0.1111,
      ]),
      2022,
      {
        at: {
          utilities:
            'EMP_TEMP_SEX_STE_ECO_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 D E, 2022',
          construction:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 F41 F42 F43, 2022',
          wholesale:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 G46, 2022',
          retail:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 G45 G47, 2022',
          logistics:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 H52 H53, 2022',
          hotels:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 I55, 2022',
          food_service:
            'EMP_TEMP_SEX_STE_EC2_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 I56, 2022',
          info_comms:
            'EMP_TEMP_SEX_STE_ECO_NB_A; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 J, 2022',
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
  ),
} satisfies ByCountry;
