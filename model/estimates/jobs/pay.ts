/** Average pay in this occupation divided by average pay of all workers. */
import { estimated, joined, noneKnown, ratio, words } from '../../kit/number';
import { guesses } from '../../kit/series';
import { row } from '../../kit/table';
import * as method from '../../methods';
import * as note from '../../notes';
import * as from from '../../sources';
import type { ByCountry } from '../../kit/estimate';

const columns = [
  'farm_market',
  'subsistence',
  'farm_labour',
  'metal_mach',
  'craft_print',
  'food_garment',
  'plant_ops',
  'build_trades',
  'elec_trades',
  'drivers',
  'labourers',
  'refuse_other',
  'sales',
  'personal_serv',
  'cleaners',
  'health_pro',
  'health_assoc',
  'teachers',
  'clerks_gen',
  'clerks_cust',
  'sci_eng',
  'bus_pro',
  'legal_culture',
  'bus_assoc',
  'mgr_top',
  'mgr_admin',
  'mgr_prod',
  'mgr_hosp',
  'software',
  'accountants',
  'lawyers',
  'shop_assist',
  'cashiers',
  'fastfood',
  'delivery',
  'lorry',
  'callcentre',
  'primary_teach',
] as const;
const columns2 = [
  'farm_market',
  'forest_fish',
  'subsistence',
  'farm_labour',
  'metal_mach',
  'craft_print',
  'food_garment',
  'plant_ops',
  'assemblers',
  'build_trades',
  'elec_trades',
  'drivers',
  'labourers',
  'refuse_other',
  'sales',
  'personal_serv',
  'fast_food',
  'cleaners',
  'health_pro',
  'health_assoc',
  'teachers',
  'care_personal',
  'protect',
  'clerks_gen',
  'clerks_cust',
  'clerks_num',
  'clerks_other',
  'sci_eng',
  'ict_pro',
  'bus_pro',
  'legal_culture',
  'tech_sci',
  'bus_assoc',
  'ict_tech',
  'mgr_top',
  'mgr_admin',
  'mgr_prod',
  'mgr_hosp',
  'software',
  'accountants',
  'lawyers',
  'shop_assist',
  'cashiers',
  'fastfood',
  'delivery',
  'lorry',
  'callcentre',
  'primary_teach',
] as const;
const columns3 = [
  'farm_market',
  'forest_fish',
  'farm_labour',
  'metal_mach',
  'craft_print',
  'food_garment',
  'plant_ops',
  'assemblers',
  'build_trades',
  'elec_trades',
  'drivers',
  'labourers',
  'refuse_other',
  'sales',
  'personal_serv',
  'fast_food',
  'cleaners',
  'health_pro',
  'health_assoc',
  'teachers',
  'care_personal',
  'protect',
  'clerks_gen',
  'clerks_cust',
  'clerks_num',
  'clerks_other',
  'sci_eng',
  'ict_pro',
  'bus_pro',
  'legal_culture',
  'tech_sci',
  'bus_assoc',
  'ict_tech',
  'mgr_top',
  'mgr_admin',
  'mgr_prod',
  'mgr_hosp',
  'software',
  'accountants',
  'lawyers',
  'shop_assist',
  'cashiers',
  'fastfood',
  'delivery',
  'lorry',
  'callcentre',
  'primary_teach',
] as const;
const columns4 = [
  'farm_market',
  'forest_fish',
  'subsistence',
  'farm_labour',
  'metal_mach',
  'craft_print',
  'food_garment',
  'build_trades',
  'elec_trades',
  'drivers',
  'labourers',
  'refuse_other',
  'sales',
  'personal_serv',
  'fast_food',
  'cleaners',
  'health_pro',
  'health_assoc',
  'teachers',
  'care_personal',
  'protect',
  'clerks_gen',
  'clerks_cust',
  'clerks_num',
  'clerks_other',
  'sci_eng',
  'ict_pro',
  'bus_pro',
  'legal_culture',
  'tech_sci',
  'bus_assoc',
  'ict_tech',
  'mgr_top',
  'mgr_admin',
  'mgr_prod',
  'mgr_hosp',
  'software',
  'accountants',
  'lawyers',
  'shop_assist',
  'cashiers',
  'fastfood',
  'delivery',
  'lorry',
  'callcentre',
  'primary_teach',
] as const;
const columns5 = [
  'farm_market',
  'forest_fish',
  'subsistence',
  'farm_labour',
  'metal_mach',
  'craft_print',
  'food_garment',
  'plant_ops',
  'build_trades',
  'elec_trades',
  'drivers',
  'labourers',
  'refuse_other',
  'sales',
  'personal_serv',
  'fast_food',
  'cleaners',
  'health_pro',
  'health_assoc',
  'teachers',
  'care_personal',
  'protect',
  'clerks_gen',
  'clerks_cust',
  'clerks_num',
  'clerks_other',
  'sci_eng',
  'ict_pro',
  'bus_pro',
  'legal_culture',
  'tech_sci',
  'bus_assoc',
  'ict_tech',
  'mgr_top',
  'mgr_admin',
  'mgr_prod',
  'mgr_hosp',
  'software',
  'accountants',
  'lawyers',
  'shop_assist',
  'cashiers',
  'fastfood',
  'delivery',
  'lorry',
  'callcentre',
  'primary_teach',
] as const;
const columns6 = [
  'farm_market',
  'farm_labour',
  'metal_mach',
  'craft_print',
  'plant_ops',
  'assemblers',
  'build_trades',
  'elec_trades',
  'drivers',
  'labourers',
  'sales',
  'personal_serv',
  'cleaners',
  'health_pro',
  'health_assoc',
  'teachers',
  'clerks_gen',
  'clerks_cust',
  'clerks_num',
  'sci_eng',
  'bus_pro',
  'tech_sci',
  'bus_assoc',
  'mgr_top',
  'mgr_admin',
  'mgr_prod',
  'software',
  'accountants',
  'lawyers',
  'shop_assist',
  'cashiers',
  'fastfood',
  'delivery',
  'lorry',
  'callcentre',
  'primary_teach',
] as const;
const columns7 = [
  'farm_market',
  'forest_fish',
  'farm_labour',
  'metal_mach',
  'craft_print',
  'food_garment',
  'plant_ops',
  'build_trades',
  'elec_trades',
  'drivers',
  'labourers',
  'refuse_other',
  'sales',
  'personal_serv',
  'fast_food',
  'cleaners',
  'health_pro',
  'health_assoc',
  'teachers',
  'care_personal',
  'protect',
  'clerks_gen',
  'clerks_cust',
  'clerks_num',
  'clerks_other',
  'sci_eng',
  'ict_pro',
  'bus_pro',
  'legal_culture',
  'tech_sci',
  'bus_assoc',
  'ict_tech',
  'mgr_top',
  'mgr_admin',
  'mgr_prod',
  'mgr_hosp',
  'software',
  'accountants',
  'lawyers',
  'shop_assist',
  'cashiers',
  'fastfood',
  'delivery',
  'lorry',
  'callcentre',
  'primary_teach',
] as const;
const columns8 = [
  'farm_market',
  'subsistence',
  'farm_labour',
  'metal_mach',
  'craft_print',
  'food_garment',
  'plant_ops',
  'assemblers',
  'build_trades',
  'elec_trades',
  'drivers',
  'labourers',
  'refuse_other',
  'sales',
  'personal_serv',
  'fast_food',
  'cleaners',
  'health_pro',
  'health_assoc',
  'teachers',
  'care_personal',
  'protect',
  'clerks_gen',
  'clerks_cust',
  'clerks_num',
  'clerks_other',
  'sci_eng',
  'ict_pro',
  'bus_pro',
  'legal_culture',
  'tech_sci',
  'bus_assoc',
  'ict_tech',
  'mgr_top',
  'mgr_admin',
  'mgr_prod',
  'mgr_hosp',
  'software',
  'accountants',
  'lawyers',
  'shop_assist',
  'cashiers',
  'fastfood',
  'delivery',
  'lorry',
  'callcentre',
  'primary_teach',
] as const;
const columns9 = [
  'farm_market',
  'forest_fish',
  'subsistence',
  'farm_labour',
  'metal_mach',
  'craft_print',
  'food_garment',
  'plant_ops',
  'assemblers',
  'build_trades',
  'elec_trades',
  'drivers',
  'labourers',
  'refuse_other',
  'sales',
  'personal_serv',
  'fast_food',
  'cleaners',
  'health_pro',
  'health_assoc',
  'teachers',
  'care_personal',
  'protect',
  'clerks_gen',
  'clerks_cust',
  'clerks_num',
  'sci_eng',
  'ict_pro',
  'bus_pro',
  'legal_culture',
  'tech_sci',
  'bus_assoc',
  'ict_tech',
  'mgr_top',
  'mgr_admin',
  'mgr_hosp',
  'software',
  'accountants',
  'lawyers',
  'shop_assist',
  'cashiers',
  'fastfood',
  'delivery',
  'lorry',
  'callcentre',
  'primary_teach',
] as const;
const columns10 = [
  'farm_market',
  'forest_fish',
  'subsistence',
  'farm_labour',
  'metal_mach',
  'craft_print',
  'food_garment',
  'plant_ops',
  'assemblers',
  'build_trades',
  'elec_trades',
  'drivers',
  'labourers',
  'refuse_other',
  'sales',
  'personal_serv',
  'fast_food',
  'cleaners',
  'health_pro',
  'health_assoc',
  'teachers',
  'care_personal',
  'protect',
  'clerks_gen',
  'clerks_cust',
  'clerks_num',
  'sci_eng',
  'ict_pro',
  'bus_pro',
  'legal_culture',
  'tech_sci',
  'bus_assoc',
  'ict_tech',
  'mgr_top',
  'mgr_hosp',
  'software',
  'accountants',
  'lawyers',
  'shop_assist',
  'cashiers',
  'fastfood',
  'delivery',
  'lorry',
  'callcentre',
  'primary_teach',
] as const;
const columns11 = [
  'farm_market',
  'forest_fish',
  'subsistence',
  'farm_labour',
  'metal_mach',
  'craft_print',
  'plant_ops',
  'assemblers',
  'build_trades',
  'elec_trades',
  'drivers',
  'labourers',
  'refuse_other',
  'sales',
  'personal_serv',
  'cleaners',
  'health_pro',
  'health_assoc',
  'teachers',
  'clerks_gen',
  'clerks_cust',
  'clerks_num',
  'sci_eng',
  'bus_pro',
  'legal_culture',
  'tech_sci',
  'bus_assoc',
  'mgr_top',
  'mgr_admin',
  'mgr_prod',
  'mgr_hosp',
  'software',
  'accountants',
  'lawyers',
  'shop_assist',
  'cashiers',
  'fastfood',
  'delivery',
  'lorry',
  'callcentre',
  'primary_teach',
] as const;
const columns12 = [
  'farm_market',
  'subsistence',
  'farm_labour',
  'metal_mach',
  'craft_print',
  'food_garment',
  'plant_ops',
  'build_trades',
  'elec_trades',
  'drivers',
  'labourers',
  'refuse_other',
  'sales',
  'personal_serv',
  'fast_food',
  'cleaners',
  'health_pro',
  'health_assoc',
  'teachers',
  'care_personal',
  'protect',
  'clerks_gen',
  'clerks_cust',
  'clerks_num',
  'clerks_other',
  'sci_eng',
  'ict_pro',
  'bus_pro',
  'legal_culture',
  'tech_sci',
  'bus_assoc',
  'ict_tech',
  'mgr_top',
  'mgr_admin',
  'mgr_prod',
  'software',
  'accountants',
  'lawyers',
  'shop_assist',
  'cashiers',
  'fastfood',
  'delivery',
  'lorry',
  'callcentre',
  'primary_teach',
] as const;
const columns13 = [
  'farm_market',
  'metal_mach',
  'craft_print',
  'food_garment',
  'assemblers',
  'drivers',
  'labourers',
  'refuse_other',
  'sales',
  'personal_serv',
  'cleaners',
  'health_pro',
  'teachers',
  'care_personal',
  'protect',
  'clerks_gen',
  'clerks_num',
  'clerks_other',
  'sci_eng',
  'legal_culture',
  'mgr_admin',
  'software',
  'accountants',
  'lawyers',
  'shop_assist',
  'cashiers',
  'fastfood',
  'delivery',
  'lorry',
  'callcentre',
  'primary_teach',
] as const;
const columns14 = [
  'farm_market',
  'forest_fish',
  'farm_labour',
  'metal_mach',
  'craft_print',
  'plant_ops',
  'assemblers',
  'build_trades',
  'elec_trades',
  'drivers',
  'labourers',
  'sales',
  'personal_serv',
  'cleaners',
  'health_pro',
  'health_assoc',
  'teachers',
  'clerks_gen',
  'clerks_cust',
  'sci_eng',
  'bus_pro',
  'legal_culture',
  'tech_sci',
  'mgr_top',
  'mgr_admin',
  'mgr_prod',
  'software',
  'accountants',
  'lawyers',
  'shop_assist',
  'cashiers',
  'fastfood',
  'delivery',
  'lorry',
  'callcentre',
  'primary_teach',
] as const;
const columns15 = [
  'farm_market',
  'forest_fish',
  'subsistence',
  'farm_labour',
  'metal_mach',
  'craft_print',
  'food_garment',
  'plant_ops',
  'elec_trades',
  'drivers',
  'labourers',
  'sales',
  'personal_serv',
  'health_pro',
  'teachers',
  'protect',
  'clerks_gen',
  'clerks_num',
  'sci_eng',
  'bus_pro',
  'legal_culture',
  'bus_assoc',
  'mgr_top',
  'mgr_prod',
  'software',
  'accountants',
  'lawyers',
  'shop_assist',
  'cashiers',
  'fastfood',
  'delivery',
  'lorry',
  'callcentre',
  'primary_teach',
] as const;
const columns16 = [
  'farm_market',
  'subsistence',
  'farm_labour',
  'metal_mach',
  'craft_print',
  'food_garment',
  'plant_ops',
  'build_trades',
  'elec_trades',
  'drivers',
  'labourers',
  'refuse_other',
  'sales',
  'personal_serv',
  'fast_food',
  'cleaners',
  'health_pro',
  'health_assoc',
  'teachers',
  'care_personal',
  'protect',
  'clerks_gen',
  'clerks_cust',
  'clerks_num',
  'clerks_other',
  'sci_eng',
  'ict_pro',
  'bus_pro',
  'legal_culture',
  'tech_sci',
  'bus_assoc',
  'ict_tech',
  'mgr_top',
  'mgr_admin',
  'mgr_prod',
  'mgr_hosp',
  'software',
  'accountants',
  'lawyers',
  'shop_assist',
  'cashiers',
  'fastfood',
  'delivery',
  'lorry',
  'callcentre',
  'primary_teach',
] as const;
const columns17 = [
  'farm_market',
  'farm_labour',
  'metal_mach',
  'craft_print',
  'food_garment',
  'plant_ops',
  'build_trades',
  'elec_trades',
  'drivers',
  'labourers',
  'refuse_other',
  'sales',
  'personal_serv',
  'fast_food',
  'cleaners',
  'health_pro',
  'health_assoc',
  'teachers',
  'care_personal',
  'protect',
  'clerks_gen',
  'clerks_cust',
  'clerks_num',
  'clerks_other',
  'sci_eng',
  'ict_pro',
  'bus_pro',
  'legal_culture',
  'tech_sci',
  'bus_assoc',
  'ict_tech',
  'mgr_top',
  'mgr_admin',
  'mgr_prod',
  'mgr_hosp',
  'software',
  'accountants',
  'lawyers',
  'shop_assist',
  'cashiers',
  'fastfood',
  'delivery',
  'lorry',
  'callcentre',
  'primary_teach',
] as const;
const columns18 = [
  'farm_market',
  'forest_fish',
  'subsistence',
  'farm_labour',
  'metal_mach',
  'craft_print',
  'plant_ops',
  'assemblers',
  'build_trades',
  'elec_trades',
  'drivers',
  'labourers',
  'sales',
  'personal_serv',
  'cleaners',
  'health_pro',
  'health_assoc',
  'teachers',
  'clerks_gen',
  'clerks_cust',
  'sci_eng',
  'bus_pro',
  'legal_culture',
  'tech_sci',
  'bus_assoc',
  'mgr_top',
  'mgr_admin',
  'mgr_prod',
  'software',
  'accountants',
  'lawyers',
  'shop_assist',
  'cashiers',
  'fastfood',
  'delivery',
  'lorry',
  'callcentre',
  'primary_teach',
] as const;
const columns19 = [
  'forest_fish',
  'subsistence',
  'metal_mach',
  'craft_print',
  'food_garment',
  'plant_ops',
  'build_trades',
  'elec_trades',
  'drivers',
  'labourers',
  'refuse_other',
  'sales',
  'personal_serv',
  'fast_food',
  'cleaners',
  'health_pro',
  'health_assoc',
  'teachers',
  'care_personal',
  'protect',
  'clerks_gen',
  'clerks_cust',
  'clerks_num',
  'clerks_other',
  'sci_eng',
  'ict_pro',
  'bus_pro',
  'legal_culture',
  'tech_sci',
  'bus_assoc',
  'ict_tech',
  'mgr_top',
  'mgr_admin',
  'mgr_prod',
  'mgr_hosp',
  'software',
  'accountants',
  'lawyers',
  'shop_assist',
  'cashiers',
  'fastfood',
  'delivery',
  'lorry',
  'callcentre',
  'primary_teach',
] as const;
const columns20 = [
  'farm_market',
  'forest_fish',
  'subsistence',
  'farm_labour',
  'metal_mach',
  'craft_print',
  'food_garment',
  'plant_ops',
  'assemblers',
  'build_trades',
  'elec_trades',
  'drivers',
  'labourers',
  'refuse_other',
  'sales',
  'personal_serv',
  'fast_food',
  'cleaners',
  'health_pro',
  'health_assoc',
  'teachers',
  'care_personal',
  'protect',
  'clerks_gen',
  'clerks_cust',
  'clerks_num',
  'clerks_other',
  'sci_eng',
  'bus_pro',
  'legal_culture',
  'tech_sci',
  'bus_assoc',
  'ict_tech',
  'mgr_top',
  'mgr_admin',
  'mgr_prod',
  'mgr_hosp',
  'software',
  'accountants',
  'lawyers',
  'shop_assist',
  'cashiers',
  'fastfood',
  'delivery',
  'lorry',
  'callcentre',
  'primary_teach',
] as const;
const columns21 = [
  'farm_market',
  'forest_fish',
  'farm_labour',
  'metal_mach',
  'craft_print',
  'food_garment',
  'plant_ops',
  'assemblers',
  'build_trades',
  'elec_trades',
  'drivers',
  'labourers',
  'refuse_other',
  'sales',
  'personal_serv',
  'fast_food',
  'cleaners',
  'health_pro',
  'health_assoc',
  'teachers',
  'care_personal',
  'protect',
  'clerks_gen',
  'clerks_cust',
  'clerks_num',
  'clerks_other',
  'sci_eng',
  'ict_pro',
  'bus_pro',
  'legal_culture',
  'tech_sci',
  'bus_assoc',
  'ict_tech',
  'mgr_top',
  'mgr_prod',
  'mgr_hosp',
  'software',
  'accountants',
  'lawyers',
  'shop_assist',
  'cashiers',
  'fastfood',
  'delivery',
  'lorry',
  'callcentre',
  'primary_teach',
] as const;
const columns22 = [
  'farm_market',
  'forest_fish',
  'subsistence',
  'farm_labour',
  'metal_mach',
  'craft_print',
  'food_garment',
  'plant_ops',
  'assemblers',
  'build_trades',
  'elec_trades',
  'drivers',
  'labourers',
  'refuse_other',
  'sales',
  'personal_serv',
  'fast_food',
  'cleaners',
  'health_pro',
  'health_assoc',
  'teachers',
  'care_personal',
  'protect',
  'clerks_gen',
  'clerks_num',
  'clerks_other',
  'sci_eng',
  'bus_pro',
  'legal_culture',
  'tech_sci',
  'bus_assoc',
  'ict_tech',
  'mgr_top',
  'mgr_admin',
  'mgr_prod',
  'mgr_hosp',
  'software',
  'accountants',
  'lawyers',
  'shop_assist',
  'cashiers',
  'fastfood',
  'delivery',
  'lorry',
  'callcentre',
  'primary_teach',
] as const;
const columns23 = [
  'farm_market',
  'forest_fish',
  'subsistence',
  'farm_labour',
  'metal_mach',
  'craft_print',
  'food_garment',
  'plant_ops',
  'build_trades',
  'elec_trades',
  'drivers',
  'labourers',
  'refuse_other',
  'sales',
  'personal_serv',
  'cleaners',
  'health_pro',
  'health_assoc',
  'teachers',
  'care_personal',
  'protect',
  'clerks_gen',
  'clerks_cust',
  'clerks_num',
  'clerks_other',
  'sci_eng',
  'ict_pro',
  'bus_pro',
  'legal_culture',
  'tech_sci',
  'bus_assoc',
  'ict_tech',
  'mgr_top',
  'mgr_admin',
  'mgr_prod',
  'mgr_hosp',
  'software',
  'accountants',
  'lawyers',
  'shop_assist',
  'cashiers',
  'fastfood',
  'delivery',
  'lorry',
  'callcentre',
  'primary_teach',
] as const;
const columns24 = [
  'farm_market',
  'farm_labour',
  'metal_mach',
  'craft_print',
  'food_garment',
  'plant_ops',
  'assemblers',
  'build_trades',
  'elec_trades',
  'drivers',
  'labourers',
  'refuse_other',
  'sales',
  'personal_serv',
  'fast_food',
  'cleaners',
  'health_pro',
  'health_assoc',
  'teachers',
  'care_personal',
  'protect',
  'clerks_gen',
  'clerks_cust',
  'clerks_num',
  'clerks_other',
  'sci_eng',
  'ict_pro',
  'bus_pro',
  'legal_culture',
  'tech_sci',
  'bus_assoc',
  'ict_tech',
  'mgr_top',
  'mgr_admin',
  'mgr_prod',
  'mgr_hosp',
  'software',
  'accountants',
  'lawyers',
  'shop_assist',
  'cashiers',
  'fastfood',
  'delivery',
  'lorry',
  'callcentre',
  'primary_teach',
] as const;
const columns25 = [
  'farm_market',
  'forest_fish',
  'subsistence',
  'farm_labour',
  'metal_mach',
  'craft_print',
  'food_garment',
  'plant_ops',
  'assemblers',
  'build_trades',
  'elec_trades',
  'drivers',
  'labourers',
  'refuse_other',
  'sales',
  'personal_serv',
  'fast_food',
  'cleaners',
  'health_pro',
  'health_assoc',
  'teachers',
  'care_personal',
  'protect',
  'clerks_cust',
  'clerks_num',
  'clerks_other',
  'sci_eng',
  'ict_pro',
  'bus_pro',
  'legal_culture',
  'tech_sci',
  'bus_assoc',
  'ict_tech',
  'mgr_top',
  'mgr_admin',
  'mgr_prod',
  'mgr_hosp',
  'software',
  'accountants',
  'lawyers',
  'shop_assist',
  'cashiers',
  'fastfood',
  'delivery',
  'lorry',
  'callcentre',
  'primary_teach',
] as const;
const columns26 = [
  'farm_market',
  'forest_fish',
  'subsistence',
  'farm_labour',
  'metal_mach',
  'craft_print',
  'food_garment',
  'plant_ops',
  'build_trades',
  'elec_trades',
  'drivers',
  'labourers',
  'refuse_other',
  'sales',
  'personal_serv',
  'fast_food',
  'cleaners',
  'health_pro',
  'health_assoc',
  'teachers',
  'care_personal',
  'protect',
  'clerks_gen',
  'clerks_cust',
  'clerks_num',
  'clerks_other',
  'sci_eng',
  'ict_pro',
  'bus_pro',
  'legal_culture',
  'tech_sci',
  'bus_assoc',
  'ict_tech',
  'mgr_top',
  'mgr_admin',
  'mgr_prod',
  'software',
  'accountants',
  'lawyers',
  'shop_assist',
  'cashiers',
  'fastfood',
  'delivery',
  'lorry',
  'callcentre',
  'primary_teach',
] as const;
const columns27 = [
  'farm_market',
  'farm_labour',
  'metal_mach',
  'craft_print',
  'food_garment',
  'plant_ops',
  'build_trades',
  'elec_trades',
  'drivers',
  'labourers',
  'refuse_other',
  'sales',
  'personal_serv',
  'cleaners',
  'health_pro',
  'health_assoc',
  'teachers',
  'care_personal',
  'protect',
  'clerks_gen',
  'clerks_cust',
  'clerks_num',
  'clerks_other',
  'sci_eng',
  'bus_pro',
  'legal_culture',
  'tech_sci',
  'bus_assoc',
  'ict_tech',
  'mgr_admin',
  'mgr_prod',
  'mgr_hosp',
  'software',
  'accountants',
  'lawyers',
  'shop_assist',
  'cashiers',
  'fastfood',
  'delivery',
  'lorry',
  'callcentre',
  'primary_teach',
] as const;
const columns28 = [
  'farm_market',
  'forest_fish',
  'subsistence',
  'farm_labour',
  'metal_mach',
  'craft_print',
  'food_garment',
  'plant_ops',
  'build_trades',
  'elec_trades',
  'drivers',
  'labourers',
  'refuse_other',
  'sales',
  'personal_serv',
  'cleaners',
  'health_pro',
  'health_assoc',
  'teachers',
  'protect',
  'clerks_gen',
  'clerks_cust',
  'clerks_num',
  'clerks_other',
  'sci_eng',
  'ict_pro',
  'bus_pro',
  'legal_culture',
  'tech_sci',
  'bus_assoc',
  'ict_tech',
  'mgr_top',
  'mgr_admin',
  'mgr_prod',
  'mgr_hosp',
  'software',
  'accountants',
  'lawyers',
  'shop_assist',
  'cashiers',
  'fastfood',
  'delivery',
  'lorry',
  'callcentre',
  'primary_teach',
] as const;
const columns29 = [
  'farm_market',
  'forest_fish',
  'subsistence',
  'farm_labour',
  'metal_mach',
  'craft_print',
  'food_garment',
  'plant_ops',
  'assemblers',
  'build_trades',
  'elec_trades',
  'drivers',
  'labourers',
  'refuse_other',
  'sales',
  'personal_serv',
  'fast_food',
  'cleaners',
  'health_pro',
  'health_assoc',
  'teachers',
  'care_personal',
  'protect',
  'clerks_gen',
  'clerks_cust',
  'clerks_num',
  'clerks_other',
  'sci_eng',
  'ict_pro',
  'bus_pro',
  'legal_culture',
  'tech_sci',
  'bus_assoc',
  'mgr_top',
  'mgr_admin',
  'mgr_prod',
  'mgr_hosp',
  'software',
  'accountants',
  'lawyers',
  'shop_assist',
  'cashiers',
  'fastfood',
  'delivery',
  'lorry',
  'callcentre',
  'primary_teach',
] as const;
const columns30 = [
  'farm_market',
  'forest_fish',
  'subsistence',
  'farm_labour',
  'metal_mach',
  'craft_print',
  'food_garment',
  'plant_ops',
  'build_trades',
  'elec_trades',
  'drivers',
  'labourers',
  'refuse_other',
  'sales',
  'personal_serv',
  'cleaners',
  'health_pro',
  'health_assoc',
  'teachers',
  'care_personal',
  'protect',
  'clerks_cust',
  'clerks_num',
  'sci_eng',
  'bus_pro',
  'legal_culture',
  'tech_sci',
  'bus_assoc',
  'ict_tech',
  'mgr_top',
  'mgr_admin',
  'mgr_prod',
  'software',
  'accountants',
  'lawyers',
  'shop_assist',
  'cashiers',
  'fastfood',
  'delivery',
  'lorry',
  'callcentre',
  'primary_teach',
] as const;
const columns31 = [
  'farm_market',
  'forest_fish',
  'farm_labour',
  'metal_mach',
  'craft_print',
  'plant_ops',
  'assemblers',
  'build_trades',
  'elec_trades',
  'drivers',
  'labourers',
  'sales',
  'personal_serv',
  'cleaners',
  'health_pro',
  'health_assoc',
  'teachers',
  'care_personal',
  'clerks_gen',
  'clerks_cust',
  'sci_eng',
  'bus_pro',
  'legal_culture',
  'tech_sci',
  'bus_assoc',
  'mgr_top',
  'mgr_admin',
  'mgr_prod',
  'software',
  'accountants',
  'lawyers',
  'shop_assist',
  'cashiers',
  'fastfood',
  'delivery',
  'lorry',
  'callcentre',
  'primary_teach',
] as const;
const columns32 = [
  'farm_market',
  'forest_fish',
  'subsistence',
  'farm_labour',
  'metal_mach',
  'craft_print',
  'food_garment',
  'plant_ops',
  'assemblers',
  'build_trades',
  'elec_trades',
  'drivers',
  'labourers',
  'refuse_other',
  'sales',
  'personal_serv',
  'fast_food',
  'cleaners',
  'health_pro',
  'health_assoc',
  'teachers',
  'protect',
  'clerks_gen',
  'clerks_cust',
  'clerks_num',
  'clerks_other',
  'sci_eng',
  'ict_pro',
  'bus_pro',
  'legal_culture',
  'tech_sci',
  'bus_assoc',
  'mgr_top',
  'mgr_admin',
  'mgr_prod',
  'mgr_hosp',
  'software',
  'accountants',
  'lawyers',
  'shop_assist',
  'cashiers',
  'fastfood',
  'delivery',
  'lorry',
  'callcentre',
  'primary_teach',
] as const;
const columns33 = [
  'farm_market',
  'subsistence',
  'farm_labour',
  'metal_mach',
  'craft_print',
  'food_garment',
  'plant_ops',
  'assemblers',
  'build_trades',
  'elec_trades',
  'drivers',
  'labourers',
  'refuse_other',
  'sales',
  'personal_serv',
  'fast_food',
  'cleaners',
  'health_pro',
  'health_assoc',
  'teachers',
  'care_personal',
  'protect',
  'clerks_gen',
  'clerks_cust',
  'clerks_num',
  'clerks_other',
  'sci_eng',
  'bus_pro',
  'legal_culture',
  'tech_sci',
  'bus_assoc',
  'ict_tech',
  'mgr_top',
  'mgr_admin',
  'mgr_prod',
  'mgr_hosp',
  'software',
  'accountants',
  'lawyers',
  'shop_assist',
  'cashiers',
  'fastfood',
  'delivery',
  'lorry',
  'callcentre',
  'primary_teach',
] as const;
const listTeamLabourGroups = guesses(
  'ratio',
  from.teamLabourGroups,
  'pay_by_group of the country x US pay of the occupation relative to its group (BLS OEWS {year})',
  {
    error: noneKnown,
    note: words(
      "The country's pay for the group ",
      {
        'farm_market subsistence farm_labour': 'farming (1.00',
        'metal_mach craft_print food_garment plant_ops': 'factory (0.82',
        'sales personal_serv cleaners shop_assist cashiers fastfood': 'services (1.03',
        'health_pro health_assoc teachers primary_teach': 'care (1.17',
        'clerks_gen clerks_cust callcentre': 'office (1.52',
        'sci_eng bus_pro legal_culture bus_assoc software accountants lawyers': 'knowledge (1.19',
        'mgr_top mgr_admin mgr_prod mgr_hosp': 'executive (1.73',
        rest: 'trades (0.91',
      },
      ' times the average) is kept; how far this occupation lies above or below its group is taken from the United States.',
    ),
    method: method.payByOccupationUsSpread,
  },
);
const listOecdHealthRemun = guesses(
  'ratio',
  from.oecdHealthRemun,
  words(
    'median over ',
    {
      doctors: '34 measured countries (all income levels) of pay of doctors',
      nurses: '37 measured countries (all income levels) of pay of nurses',
    },
    " divided by pay of the health professionals group x this country's health professionals pay",
  ),
  { error: noneKnown, note: note.payByOccupation, method: method.healthPayRelation },
);

export const pay = {
  AFG: joined(
    listTeamLabourGroups.of(
      row(columns)([
        1.3222, 0.8785, 0.9674, 0.9348, 0.9134, 0.715, 0.7375, 1.2539, 1.3607, 0.9963, 0.8123,
        0.8738, 1.0331, 1.0475, 0.9797, 1.8752, 0.8722, 0.9968, 1.5588, 1.5051, 1.5558, 1.3703,
        1.1413, 1.0985, 1.6834, 1.8097, 1.6066, 1.3452, 1.8955, 1.307, 2.5575, 0.9692, 0.8533,
        0.8413, 0.8574, 1.0625, 1.5018, 0.9451,
      ]),
      2020,
      {
        at: 'pay_by_group of the country x US pay of the occupation relative to its group (BLS OEWS 2025)',
      },
    ),
    listOecdHealthRemun.of({ doctors: 2.301, nurses: 1.1116 }, 2024),
  ),
  AGO: joined(
    listTeamLabourGroups.of(
      row(columns2)([
        0.8949, 0.8713, 0.5945, 0.6547, 1.207, 1.1794, 0.9233, 0.9523, 0.9316, 1.2411, 1.3468,
        0.9861, 0.8039, 0.8648, 0.9658, 0.9793, 0.8234, 0.9159, 3.5884, 1.669, 1.9074, 1.0845,
        1.4809, 1.6313, 1.5751, 1.6797, 1.5068, 3.5738, 4.2508, 3.1476, 2.6216, 2.7637, 2.5233,
        2.6134, 2.9224, 3.1416, 2.7891, 2.3352, 4.3541, 3.0022, 5.8746, 0.906, 0.7977, 0.7865,
        0.8486, 1.0516, 1.5717, 1.8085,
      ]),
      2024,
      {
        at: 'pay_by_group of the country x US pay of the occupation relative to its group (BLS OEWS 2025)',
        note: words(
          "The country's pay for the group ",
          {
            'farm_market forest_fish subsistence farm_labour': 'farming (0.64',
            'metal_mach craft_print food_garment plant_ops assemblers': 'factory (1.10',
            'build_trades elec_trades drivers labourers refuse_other delivery lorry':
              'trades (1.08',
            'sales personal_serv fast_food cleaners shop_assist cashiers fastfood':
              'services (0.96',
            'health_pro health_assoc teachers care_personal protect primary_teach': 'care (1.97',
            'clerks_gen clerks_cust clerks_num clerks_other callcentre': 'office (1.59',
            'mgr_top mgr_admin mgr_prod mgr_hosp': 'executive (2.70',
            rest: 'knowledge (2.87',
          },
          ' times the average) is kept; how far this occupation lies above or below its group is taken from the United States.',
        ),
      },
    ),
    listOecdHealthRemun.of({ doctors: 4.4032, nurses: 2.1272 }, 2024),
  ),
  ALB: joined(
    listTeamLabourGroups.of(
      row(columns2)([
        0.8863, 0.8629, 0.5889, 0.6485, 1.052, 1.0279, 0.8047, 0.8299, 0.8119, 0.9492, 1.03, 0.7542,
        0.6149, 0.6614, 0.8872, 0.8996, 0.7565, 0.8414, 2.3549, 1.0953, 1.2517, 0.7117, 0.9718,
        1.2954, 1.2507, 1.3338, 1.1965, 1.831, 2.1779, 1.6127, 1.3432, 1.416, 1.2928, 1.339, 2.3008,
        2.4733, 2.1958, 1.8384, 2.2308, 1.5382, 3.0099, 0.8323, 0.7328, 0.7225, 0.649, 0.8042,
        1.248, 1.1868,
      ]),
      2022,
      {
        at: 'pay_by_group of the country x US pay of the occupation relative to its group (BLS OEWS 2025)',
        note: words(
          "The country's pay for the group ",
          {
            'farm_market forest_fish subsistence farm_labour': 'farming (0.78',
            'metal_mach craft_print food_garment plant_ops assemblers': 'factory (0.88',
            'build_trades elec_trades drivers labourers refuse_other delivery lorry':
              'trades (0.85',
            'sales personal_serv fast_food cleaners shop_assist cashiers fastfood':
              'services (0.88',
            'health_pro health_assoc teachers care_personal protect primary_teach': 'care (1.35',
            'clerks_gen clerks_cust clerks_num clerks_other callcentre': 'office (1.25',
            'mgr_top mgr_admin mgr_prod mgr_hosp': 'executive (2.01',
            rest: 'knowledge (1.49',
          },
          ' times the average) is kept; how far this occupation lies above or below its group is taken from the United States.',
        ),
      },
    ),
    listOecdHealthRemun.of({ doctors: 2.4147, nurses: 1.396 }, 2024, {
      at: words(
        'median over ',
        {
          doctors: '3 measured countries (Upper-middle income) of pay of doctors',
          nurses: '37 measured countries (all income levels) of pay of nurses',
        },
        " divided by pay of the health professionals group x this country's health professionals pay",
      ),
    }),
  ),
  ARE: joined(
    listTeamLabourGroups.of(
      row(columns2)([
        0.2044, 0.1991, 0.1358, 0.1496, 0.3772, 0.3685, 0.2885, 0.2976, 0.2911, 0.4, 0.434, 0.3178,
        0.2591, 0.2787, 0.3651, 0.3702, 0.3113, 0.3462, 2.1545, 1.0021, 1.1453, 0.6512, 0.8892,
        0.9922, 0.958, 1.0216, 0.9165, 1.9873, 2.3639, 1.7504, 1.4579, 1.5369, 1.4032, 1.4533,
        2.9625, 3.1847, 2.8273, 2.3672, 2.4214, 1.6695, 3.2669, 0.3425, 0.3016, 0.2973, 0.2735,
        0.3389, 0.956, 1.0858,
      ]),
      2025,
      {
        note: words(
          "The country's pay for the group ",
          {
            'farm_market forest_fish subsistence farm_labour': 'farming (0.17',
            'metal_mach craft_print food_garment plant_ops assemblers': 'factory (0.35',
            'build_trades elec_trades drivers labourers refuse_other delivery lorry':
              'trades (0.35',
            'sales personal_serv fast_food cleaners shop_assist cashiers fastfood':
              'services (0.35',
            'health_pro health_assoc teachers care_personal protect primary_teach': 'care (1.23',
            'clerks_gen clerks_cust clerks_num clerks_other callcentre': 'office (0.98',
            'mgr_top mgr_admin mgr_prod mgr_hosp': 'executive (3.03',
            rest: 'knowledge (1.66',
          },
          ' times the average) is kept; how far this occupation lies above or below its group is taken from the United States.',
        ),
      },
    ),
    listOecdHealthRemun.of({ doctors: 2.6967, nurses: 1.3071 }, 2024, {
      at: words(
        'median over ',
        {
          doctors: '31 measured countries (High income) of pay of doctors',
          nurses: '35 measured countries (High income) of pay of nurses',
        },
        " divided by pay of the health professionals group x this country's health professionals pay",
      ),
    }),
  ),
  ARG: joined(
    listTeamLabourGroups.of(
      row(columns2)([
        0.8393, 0.8172, 0.5576, 0.6141, 1.0592, 1.035, 0.8102, 0.8357, 0.8175, 1.0543, 1.1441,
        0.8377, 0.683, 0.7347, 0.7168, 0.7269, 0.6112, 0.6798, 1.9765, 0.9193, 1.0506, 0.5974,
        0.8157, 1.1191, 1.0805, 1.1523, 1.0337, 1.4889, 1.771, 1.3114, 1.0922, 1.1514, 1.0513,
        1.0888, 2.7831, 2.9918, 2.6561, 2.2239, 1.814, 1.2508, 2.4475, 0.6725, 0.5921, 0.5838,
        0.721, 0.8933, 1.0782, 0.9961,
      ]),
      2025,
      {
        note: words(
          "The country's pay for the group ",
          {
            'farm_market forest_fish subsistence farm_labour': 'farming (0.74',
            'metal_mach craft_print food_garment plant_ops assemblers': 'factory (0.92',
            'build_trades elec_trades drivers labourers refuse_other delivery lorry':
              'trades (0.86',
            'sales personal_serv fast_food cleaners shop_assist cashiers fastfood':
              'services (0.70',
            'health_pro health_assoc teachers care_personal protect primary_teach': 'care (1.05',
            'clerks_gen clerks_cust clerks_num clerks_other callcentre': 'office (1.11',
            'mgr_top mgr_admin mgr_prod mgr_hosp': 'executive (2.63',
            rest: 'knowledge (1.18',
          },
          ' times the average) is kept; how far this occupation lies above or below its group is taken from the United States.',
        ),
      },
    ),
    listOecdHealthRemun.of({ doctors: 2.0267, nurses: 1.1717 }, 2024, {
      at: words(
        'median over ',
        {
          doctors: '3 measured countries (Upper-middle income) of pay of doctors',
          nurses: '37 measured countries (all income levels) of pay of nurses',
        },
        " divided by pay of the health professionals group x this country's health professionals pay",
      ),
    }),
  ),
  ARM: joined(
    listTeamLabourGroups.of(
      row(columns2)([
        0.8936, 0.87, 0.5937, 0.6538, 1.2615, 1.2326, 0.9649, 0.9952, 0.9736, 1.1744, 1.2745,
        0.9332, 0.7608, 0.8184, 0.9306, 0.9436, 0.7934, 0.8825, 1.9385, 0.9016, 1.0304, 0.5859, 0.8,
        0.9305, 0.8984, 0.9581, 0.8595, 1.3106, 1.5589, 1.1543, 0.9614, 1.0136, 0.9254, 0.9584,
        1.8015, 1.9366, 1.7193, 1.4395, 1.5968, 1.101, 2.1544, 0.873, 0.7686, 0.7578, 0.8031,
        0.9951, 0.8965, 0.977,
      ]),
      2017,
      {
        at: 'pay_by_group of the country x US pay of the occupation relative to its group (BLS OEWS 2025)',
        note: words(
          "The country's pay for the group ",
          {
            'farm_market forest_fish subsistence farm_labour': 'farming (0.80',
            'metal_mach craft_print food_garment plant_ops assemblers': 'factory (1.08',
            'build_trades elec_trades drivers labourers refuse_other delivery lorry':
              'trades (0.99',
            'sales personal_serv fast_food cleaners shop_assist cashiers fastfood':
              'services (0.92',
            'health_pro health_assoc teachers care_personal protect primary_teach': 'care (1.08',
            'clerks_gen clerks_cust clerks_num clerks_other callcentre': 'office (0.92',
            'mgr_top mgr_admin mgr_prod mgr_hosp': 'executive (1.64',
            rest: 'knowledge (1.09',
          },
          ' times the average) is kept; how far this occupation lies above or below its group is taken from the United States.',
        ),
      },
    ),
    listOecdHealthRemun.of({ doctors: 1.9877, nurses: 1.1491 }, 2024, {
      at: words(
        'median over ',
        {
          doctors: '3 measured countries (Upper-middle income) of pay of doctors',
          nurses: '37 measured countries (all income levels) of pay of nurses',
        },
        " divided by pay of the health professionals group x this country's health professionals pay",
      ),
    }),
  ),
  AUS: joined(
    listTeamLabourGroups.of(
      row(columns3)([
        0.7045, 0.6858, 0.5154, 0.9212, 0.9001, 0.7047, 0.7268, 0.711, 0.8424, 0.9143, 0.6694,
        0.5457, 0.5871, 0.6231, 0.6318, 0.5313, 0.591, 1.7696, 0.8231, 0.9406, 0.5348, 0.7303,
        0.8073, 0.7795, 0.8312, 0.7456, 1.3492, 1.6048, 1.1883, 0.9898, 1.0434, 0.9527, 0.9866,
        1.7776, 1.9109, 1.6965, 1.4204, 1.6439, 1.1335, 2.2179, 0.5845, 0.5146, 0.5074, 0.5761,
        0.7138, 0.7778, 0.8918,
      ]),
      2025,
      {
        note: words(
          "The country's pay for the group ",
          {
            'farm_market forest_fish farm_labour': 'farming (0.65',
            'metal_mach craft_print food_garment plant_ops assemblers': 'factory (0.82',
            'build_trades elec_trades drivers labourers refuse_other delivery lorry':
              'trades (0.72',
            'sales personal_serv fast_food cleaners shop_assist cashiers fastfood':
              'services (0.61',
            'health_pro health_assoc teachers care_personal protect primary_teach': 'care (1.04',
            'clerks_gen clerks_cust clerks_num clerks_other callcentre': 'office (0.81',
            'mgr_top mgr_admin mgr_prod mgr_hosp': 'executive (1.69',
            rest: 'knowledge (1.14',
          },
          ' times the average) is kept; how far this occupation lies above or below its group is taken from the United States.',
        ),
      },
    ),
    listOecdHealthRemun.of({ doctors: 2.215 }, 2024, {
      at: "median over 31 measured countries (High income) of pay of doctors divided by pay of the health professionals group x this country's health professionals pay",
    }),
  ),
  AUT: joined(
    listTeamLabourGroups.of(
      row(columns3)([
        0.7395, 0.72, 0.5411, 1.0226, 0.9992, 0.7821, 0.8067, 0.7892, 0.9854, 1.0693, 0.783, 0.6383,
        0.6867, 0.6729, 0.6823, 0.5737, 0.6382, 1.8833, 0.8759, 1.0011, 0.5692, 0.7772, 0.8335,
        0.8048, 0.8582, 0.7699, 1.4161, 1.6844, 1.2473, 1.0388, 1.0951, 0.9999, 1.0356, 1.6885,
        1.8151, 1.6115, 1.3492, 1.7253, 1.1896, 2.3278, 0.6313, 0.5558, 0.548, 0.6738, 0.835,
        0.8031, 0.9491,
      ]),
      2025,
      {
        note: words(
          "The country's pay for the group ",
          {
            'farm_market forest_fish farm_labour': 'farming (0.73',
            'metal_mach craft_print food_garment plant_ops assemblers': 'factory (0.93',
            'build_trades elec_trades drivers labourers refuse_other delivery lorry':
              'trades (0.85',
            'sales personal_serv fast_food cleaners shop_assist cashiers fastfood':
              'services (0.66',
            'health_pro health_assoc teachers care_personal protect primary_teach': 'care (1.11',
            'clerks_gen clerks_cust clerks_num clerks_other callcentre': 'office (0.83',
            'mgr_top mgr_admin mgr_prod mgr_hosp': 'executive (1.66',
            rest: 'knowledge (1.17',
          },
          ' times the average) is kept; how far this occupation lies above or below its group is taken from the United States.',
        ),
      },
    ),
    listOecdHealthRemun.of({ doctors: 2.3573, nurses: 1.1426 }, 2024, {
      at: words(
        'median over ',
        {
          doctors: '31 measured countries (High income) of pay of doctors',
          nurses: '35 measured countries (High income) of pay of nurses',
        },
        " divided by pay of the health professionals group x this country's health professionals pay",
      ),
    }),
  ),
  AZE: joined(
    listTeamLabourGroups.of(
      row(columns2)([
        0.8881, 0.8647, 0.59, 0.6498, 1.2244, 1.1964, 0.9366, 0.966, 0.945, 1.1385, 1.2355, 0.9046,
        0.7375, 0.7934, 0.8247, 0.8362, 0.7031, 0.7821, 2.1471, 0.9986, 1.1413, 0.6489, 0.8861,
        1.0489, 1.0127, 1.08, 0.9688, 1.6699, 1.9862, 1.4708, 1.225, 1.2914, 1.1791, 1.2212, 2.1868,
        2.3508, 2.087, 1.7474, 2.0345, 1.4028, 2.745, 0.7737, 0.6812, 0.6716, 0.7785, 0.9647,
        1.0105, 1.0821,
      ]),
      2025,
      {
        note: words(
          "The country's pay for the group ",
          {
            'farm_market forest_fish subsistence farm_labour': 'farming (0.80',
            'metal_mach craft_print food_garment plant_ops assemblers': 'factory (1.05',
            'build_trades elec_trades drivers labourers refuse_other delivery lorry':
              'trades (0.96',
            'sales personal_serv fast_food cleaners shop_assist cashiers fastfood':
              'services (0.82',
            'health_pro health_assoc teachers care_personal protect primary_teach': 'care (1.19',
            'clerks_gen clerks_cust clerks_num clerks_other callcentre': 'office (1.04',
            'mgr_top mgr_admin mgr_prod mgr_hosp': 'executive (1.99',
            rest: 'knowledge (1.39',
          },
          ' times the average) is kept; how far this occupation lies above or below its group is taken from the United States.',
        ),
      },
    ),
    listOecdHealthRemun.of({ doctors: 2.2016, nurses: 1.2728 }, 2024, {
      at: words(
        'median over ',
        {
          doctors: '3 measured countries (Upper-middle income) of pay of doctors',
          nurses: '37 measured countries (all income levels) of pay of nurses',
        },
        " divided by pay of the health professionals group x this country's health professionals pay",
      ),
    }),
  ),
  BDI: joined(
    listTeamLabourGroups.of(
      row(columns4)([
        1.0972, 1.0683, 0.7289, 0.8027, 3.0125, 2.9435, 2.3042, 2.3304, 2.5289, 1.8516, 1.5096,
        1.6239, 1.565, 1.5868, 1.3343, 1.4841, 8.1441, 3.7879, 4.3291, 2.4614, 3.3611, 5.4627,
        5.2744, 5.6247, 5.0456, 6.305, 7.4995, 5.5532, 4.6251, 4.8759, 4.4518, 4.6107, 7.2743,
        7.8197, 6.9423, 5.8125, 7.6817, 5.2967, 10.3643, 1.4681, 1.2926, 1.2744, 1.5935, 1.9746,
        5.2631, 4.1045,
      ]),
      2020,
      {
        at: 'pay_by_group of the country x US pay of the occupation relative to its group (BLS OEWS 2025)',
        note: words(
          "The country's pay for the group ",
          {
            'farm_market forest_fish subsistence farm_labour': 'farming (0.74',
            'metal_mach craft_print food_garment': 'factory (2.67',
            'build_trades elec_trades drivers labourers refuse_other delivery lorry':
              'trades (1.86',
            'sales personal_serv fast_food cleaners shop_assist cashiers fastfood':
              'services (1.54',
            'health_pro health_assoc teachers care_personal protect primary_teach': 'care (4.62',
            'clerks_gen clerks_cust clerks_num clerks_other callcentre': 'office (5.41',
            'mgr_top mgr_admin mgr_prod mgr_hosp': 'executive (6.82',
            rest: 'knowledge (5.05',
          },
          ' times the average) is kept; how far this occupation lies above or below its group is taken from the United States.',
        ),
      },
    ),
    listOecdHealthRemun.of({ doctors: 9.9934, nurses: 4.8278 }, 2024),
  ),
  BEL: listTeamLabourGroups.of(
    row(columns3)([
      0.7912, 0.7704, 0.5789, 1.0397, 1.0159, 0.7952, 0.8202, 0.8024, 0.9673, 1.0497, 0.7686,
      0.6266, 0.674, 0.6928, 0.7025, 0.5907, 0.657, 1.7674, 0.822, 0.9395, 0.5342, 0.7294, 0.9189,
      0.8872, 0.9461, 0.8487, 1.3042, 1.5513, 1.1487, 0.9567, 1.0086, 0.9209, 0.9537, 1.5616,
      1.6787, 1.4904, 1.2478, 1.589, 1.0956, 2.1438, 0.65, 0.5722, 0.5642, 0.6614, 0.8196, 0.8853,
      0.8907,
    ]),
    2025,
    {
      note: words(
        "The country's pay for the group ",
        {
          'farm_market forest_fish farm_labour': 'farming (0.73',
          'metal_mach craft_print food_garment plant_ops assemblers': 'factory (0.91',
          'build_trades elec_trades drivers labourers refuse_other delivery lorry': 'trades (0.84',
          'sales personal_serv fast_food cleaners shop_assist cashiers fastfood': 'services (0.68',
          'health_pro health_assoc teachers care_personal protect primary_teach': 'care (1.04',
          'clerks_gen clerks_cust clerks_num clerks_other callcentre': 'office (0.92',
          'mgr_top mgr_admin mgr_prod mgr_hosp': 'executive (1.54',
          rest: 'knowledge (1.10',
        },
        ' times the average) is kept; how far this occupation lies above or below its group is taken from the United States.',
      ),
    },
  ),
  BEN: joined(
    listTeamLabourGroups.of(
      row(columns2)([
        0.7477, 0.728, 0.4967, 0.547, 1.2933, 1.2637, 0.9892, 1.0203, 0.9982, 1.4287, 1.5504,
        1.1352, 0.9255, 0.9956, 0.9555, 0.9689, 0.8147, 0.9062, 4.2073, 1.9568, 2.2364, 1.2716,
        1.7363, 2.6291, 2.5385, 2.7071, 2.4284, 2.9001, 3.4495, 2.5543, 2.1274, 2.2428, 2.0477,
        2.1208, 7.3451, 7.8958, 7.0099, 5.8691, 3.5334, 2.4363, 4.7673, 0.8964, 0.7892, 0.7781,
        0.977, 1.2106, 2.5331, 2.1204,
      ]),
      2022,
      {
        at: 'pay_by_group of the country x US pay of the occupation relative to its group (BLS OEWS 2025)',
        note: words(
          "The country's pay for the group ",
          {
            'farm_market forest_fish subsistence farm_labour': 'farming (0.67',
            'metal_mach craft_print food_garment plant_ops assemblers': 'factory (1.16',
            'build_trades elec_trades drivers labourers refuse_other delivery lorry':
              'trades (1.26',
            'sales personal_serv fast_food cleaners shop_assist cashiers fastfood':
              'services (0.95',
            'health_pro health_assoc teachers care_personal protect primary_teach': 'care (2.26',
            'clerks_gen clerks_cust clerks_num clerks_other callcentre': 'office (2.58',
            'mgr_top mgr_admin mgr_prod mgr_hosp': 'executive (6.39',
            rest: 'knowledge (2.36',
          },
          ' times the average) is kept; how far this occupation lies above or below its group is taken from the United States.',
        ),
      },
    ),
    listOecdHealthRemun.of({ doctors: 5.1627, nurses: 2.4941 }, 2024),
  ),
  BFA: joined(
    listTeamLabourGroups.of(
      row(columns2)([
        2.0166, 1.9634, 1.3398, 1.4754, 0.5024, 0.4909, 0.3843, 0.3964, 0.3878, 0.7499, 0.8137,
        0.5958, 0.4857, 0.5225, 0.5208, 0.5281, 0.444, 0.4939, 2.3232, 1.0806, 1.2349, 0.7022,
        0.9588, 0.8263, 0.7979, 0.8509, 0.7633, 1.7639, 2.098, 1.5535, 1.2939, 1.3641, 1.2454,
        1.2899, 1.6331, 1.7555, 1.5585, 1.3049, 2.149, 1.4818, 2.8995, 0.4886, 0.4302, 0.4241,
        0.5128, 0.6354, 0.7962, 1.1709,
      ]),
      2025,
      {
        note: words(
          "The country's pay for the group ",
          {
            'farm_market forest_fish subsistence farm_labour': 'farming (1.50',
            'metal_mach craft_print food_garment plant_ops assemblers': 'factory (0.42',
            'build_trades elec_trades drivers labourers refuse_other delivery lorry':
              'trades (0.58',
            'sales personal_serv fast_food cleaners shop_assist cashiers fastfood':
              'services (0.51',
            'health_pro health_assoc teachers care_personal protect primary_teach': 'care (1.29',
            'clerks_gen clerks_cust clerks_num clerks_other callcentre': 'office (0.82',
            'mgr_top mgr_admin mgr_prod mgr_hosp': 'executive (1.39',
            rest: 'knowledge (1.39',
          },
          ' times the average) is kept; how far this occupation lies above or below its group is taken from the United States.',
        ),
      },
    ),
    listOecdHealthRemun.of({ doctors: 2.8507, nurses: 1.3772 }, 2024),
  ),
  BGD: joined(
    listTeamLabourGroups.of(
      row(columns2)([
        0.9093, 0.8853, 0.6041, 0.6653, 1.2446, 1.2161, 0.952, 0.9819, 0.9606, 1.1573, 1.2559,
        0.9196, 0.7497, 0.8065, 0.9654, 0.9789, 0.8231, 0.9155, 2.6729, 1.2432, 1.4208, 0.8078,
        1.1031, 1.5905, 1.5356, 1.6377, 1.469, 2.0088, 2.3893, 1.7692, 1.4736, 1.5535, 1.4183,
        1.469, 2.7182, 2.922, 2.5941, 2.1719, 2.4474, 1.6875, 3.302, 0.9057, 0.7974, 0.7862, 0.7914,
        0.9806, 1.5324, 1.3471,
      ]),
      2024,
      {
        at: 'pay_by_group of the country x US pay of the occupation relative to its group (BLS OEWS 2025)',
        note: words(
          "The country's pay for the group ",
          {
            'farm_market forest_fish subsistence farm_labour': 'farming (0.88',
            'metal_mach craft_print food_garment plant_ops assemblers': 'factory (1.00',
            'build_trades elec_trades drivers labourers refuse_other delivery lorry':
              'trades (0.96',
            'sales personal_serv fast_food cleaners shop_assist cashiers fastfood':
              'services (0.96',
            'health_pro health_assoc teachers care_personal protect primary_teach': 'care (1.44',
            'clerks_gen clerks_cust clerks_num clerks_other callcentre': 'office (1.55',
            'mgr_top mgr_admin mgr_prod mgr_hosp': 'executive (2.58',
            rest: 'knowledge (1.55',
          },
          ' times the average) is kept; how far this occupation lies above or below its group is taken from the United States.',
        ),
      },
    ),
    listOecdHealthRemun.of({ doctors: 3.2798, nurses: 1.5845 }, 2024),
  ),
  BGR: listTeamLabourGroups.of(
    row(columns3)([
      0.6103, 0.5943, 0.4466, 0.9413, 0.9197, 0.72, 0.7426, 0.7265, 0.9, 0.9766, 0.7151, 0.583,
      0.6271, 0.7113, 0.7212, 0.6065, 0.6745, 2.0274, 0.943, 1.0777, 0.6127, 0.8367, 0.9448, 0.9122,
      0.9728, 0.8726, 1.5477, 1.841, 1.3632, 1.1354, 1.1969, 1.0928, 1.1318, 1.6113, 1.7321, 1.5377,
      1.2875, 1.8857, 1.3002, 2.5442, 0.6673, 0.5875, 0.5792, 0.6154, 0.7626, 0.9102, 1.0218,
    ]),
    2025,
    {
      note: words(
        "The country's pay for the group ",
        {
          'farm_market forest_fish farm_labour': 'farming (0.55',
          'metal_mach craft_print food_garment plant_ops assemblers': 'factory (0.80',
          'build_trades elec_trades drivers labourers refuse_other delivery lorry': 'trades (0.72',
          'sales personal_serv fast_food cleaners shop_assist cashiers fastfood': 'services (0.71',
          'health_pro health_assoc teachers care_personal protect primary_teach': 'care (1.17',
          'clerks_gen clerks_cust clerks_num clerks_other callcentre': 'office (0.94',
          'mgr_top mgr_admin mgr_prod mgr_hosp': 'executive (1.48',
          rest: 'knowledge (1.31',
        },
        ' times the average) is kept; how far this occupation lies above or below its group is taken from the United States.',
      ),
    },
  ),
  BHR: joined(
    listTeamLabourGroups.of(
      row(columns3)([
        0.3433, 0.3342, 0.2512, 0.4303, 0.4204, 0.3291, 0.3395, 0.3321, 0.4392, 0.4766, 0.349,
        0.2845, 0.306, 0.4501, 0.4564, 0.3838, 0.4269, 2.5201, 1.1722, 1.3396, 0.7617, 1.0401,
        1.1229, 1.0842, 1.1562, 1.0371, 2.0827, 2.4773, 1.8344, 1.5279, 1.6107, 1.4706, 1.5231,
        3.3112, 3.5594, 3.1601, 2.6458, 2.5375, 1.7497, 3.4237, 0.4222, 0.3717, 0.3665, 0.3003,
        0.3721, 1.0818, 1.2701,
      ]),
      2025,
      {
        note: words(
          "The country's pay for the group ",
          {
            'farm_market forest_fish farm_labour': 'farming (0.32',
            'metal_mach craft_print food_garment plant_ops assemblers': 'factory (0.38',
            'build_trades elec_trades drivers labourers refuse_other delivery lorry':
              'trades (0.37',
            'sales personal_serv fast_food cleaners shop_assist cashiers fastfood':
              'services (0.44',
            'health_pro health_assoc teachers care_personal protect primary_teach': 'care (1.46',
            'clerks_gen clerks_cust clerks_num clerks_other callcentre': 'office (1.12',
            'mgr_top mgr_admin mgr_prod mgr_hosp': 'executive (3.18',
            rest: 'knowledge (1.75',
          },
          ' times the average) is kept; how far this occupation lies above or below its group is taken from the United States.',
        ),
      },
    ),
    listOecdHealthRemun.of({ doctors: 3.1543, nurses: 1.5289 }, 2024, {
      at: words(
        'median over ',
        {
          doctors: '31 measured countries (High income) of pay of doctors',
          nurses: '35 measured countries (High income) of pay of nurses',
        },
        " divided by pay of the health professionals group x this country's health professionals pay",
      ),
    }),
  ),
  BHS: joined(
    listTeamLabourGroups.of(
      row(columns5)([
        1.0989, 1.0699, 0.7301, 0.804, 1.1184, 1.0928, 0.8555, 0.8823, 1.0108, 1.0969, 0.8031,
        0.6548, 0.7043, 0.8972, 0.9097, 0.7649, 0.8508, 1.9231, 0.8945, 1.0222, 0.5812, 0.7937,
        0.9795, 0.9457, 1.0086, 0.9047, 1.4887, 1.7707, 1.3112, 1.0921, 1.1513, 1.0511, 1.0887,
        1.6446, 1.7679, 1.5696, 1.3141, 1.8138, 1.2506, 2.4472, 0.8416, 0.741, 0.7306, 0.6912,
        0.8564, 0.9437, 0.9692,
      ]),
      2024,
      {
        at: 'pay_by_group of the country x US pay of the occupation relative to its group (BLS OEWS 2025)',
        note: words(
          "The country's pay for the group ",
          {
            'farm_market forest_fish subsistence farm_labour': 'farming (0.97',
            'metal_mach craft_print food_garment plant_ops': 'factory (0.96',
            'build_trades elec_trades drivers labourers refuse_other delivery lorry':
              'trades (0.86',
            'sales personal_serv fast_food cleaners shop_assist cashiers fastfood':
              'services (0.88',
            'health_pro health_assoc teachers care_personal protect primary_teach': 'care (1.00',
            'clerks_gen clerks_cust clerks_num clerks_other callcentre': 'office (0.96',
            'mgr_top mgr_admin mgr_prod mgr_hosp': 'executive (1.51',
            rest: 'knowledge (1.15',
          },
          ' times the average) is kept; how far this occupation lies above or below its group is taken from the United States.',
        ),
      },
    ),
    listOecdHealthRemun.of({ doctors: 2.4071, nurses: 1.1667 }, 2024, {
      at: words(
        'median over ',
        {
          doctors: '31 measured countries (High income) of pay of doctors',
          nurses: '35 measured countries (High income) of pay of nurses',
        },
        " divided by pay of the health professionals group x this country's health professionals pay",
      ),
    }),
  ),
  BIH: joined(
    listTeamLabourGroups.of(
      row(columns2)([
        1.203, 1.1713, 0.7993, 0.8802, 1.1357, 1.1098, 0.8687, 0.896, 0.8766, 1.1602, 1.259, 0.9218,
        0.7516, 0.8085, 0.927, 0.94, 0.7904, 0.8791, 1.817, 0.8451, 0.9658, 0.5492, 0.7499, 1.0443,
        1.0083, 1.0753, 0.9646, 1.3143, 1.5633, 1.1576, 0.9642, 1.0164, 0.928, 0.9612, 1.2662,
        1.3612, 1.2085, 1.0118, 1.6013, 1.1041, 2.1605, 0.8697, 0.7657, 0.7549, 0.7934, 0.9831,
        1.0061, 0.9157,
      ]),
      2025,
      {
        note: words(
          "The country's pay for the group ",
          {
            'farm_market forest_fish subsistence farm_labour': 'farming (0.94',
            'metal_mach craft_print food_garment plant_ops assemblers': 'factory (0.99',
            'build_trades elec_trades drivers labourers refuse_other delivery lorry':
              'trades (0.98',
            'sales personal_serv fast_food cleaners shop_assist cashiers fastfood':
              'services (0.92',
            'health_pro health_assoc teachers care_personal protect primary_teach': 'care (1.05',
            'clerks_gen clerks_cust clerks_num clerks_other callcentre': 'office (1.04',
            'mgr_top mgr_admin mgr_prod mgr_hosp': 'executive (1.10',
            rest: 'knowledge (1.09',
          },
          ' times the average) is kept; how far this occupation lies above or below its group is taken from the United States.',
        ),
      },
    ),
    listOecdHealthRemun.of({ doctors: 1.8631, nurses: 1.0771 }, 2024, {
      at: words(
        'median over ',
        {
          doctors: '3 measured countries (Upper-middle income) of pay of doctors',
          nurses: '37 measured countries (all income levels) of pay of nurses',
        },
        " divided by pay of the health professionals group x this country's health professionals pay",
      ),
    }),
  ),
  BLR: joined(
    listTeamLabourGroups.of(
      row(columns3)([
        0.7154, 0.6966, 0.5234, 1.0251, 1.0016, 0.7841, 0.8087, 0.7912, 0.9653, 1.0475, 0.767,
        0.6253, 0.6726, 0.7029, 0.7127, 0.5993, 0.6666, 1.9512, 0.9075, 1.0372, 0.5897, 0.8053,
        0.8821, 0.8517, 0.9083, 0.8148, 1.3758, 1.6365, 1.2118, 1.0093, 1.064, 0.9714, 1.0061,
        1.735, 1.8651, 1.6558, 1.3863, 1.6762, 1.1558, 2.2616, 0.6594, 0.5805, 0.5724, 0.6601,
        0.8179, 0.8499, 0.9834,
      ]),
      2025,
      {
        note: words(
          "The country's pay for the group ",
          {
            'farm_market forest_fish farm_labour': 'farming (0.68',
            'metal_mach craft_print food_garment plant_ops assemblers': 'factory (0.90',
            'build_trades elec_trades drivers labourers refuse_other delivery lorry':
              'trades (0.82',
            'sales personal_serv fast_food cleaners shop_assist cashiers fastfood':
              'services (0.70',
            'health_pro health_assoc teachers care_personal protect primary_teach': 'care (1.02',
            'clerks_gen clerks_cust clerks_num clerks_other callcentre': 'office (0.88',
            'mgr_top mgr_admin mgr_prod mgr_hosp': 'executive (1.69',
            rest: 'knowledge (1.18',
          },
          ' times the average) is kept; how far this occupation lies above or below its group is taken from the United States.',
        ),
      },
    ),
    listOecdHealthRemun.of({ doctors: 2.0007, nurses: 1.1567 }, 2024, {
      at: words(
        'median over ',
        {
          doctors: '3 measured countries (Upper-middle income) of pay of doctors',
          nurses: '37 measured countries (all income levels) of pay of nurses',
        },
        " divided by pay of the health professionals group x this country's health professionals pay",
      ),
    }),
  ),
  BLZ: joined(
    listTeamLabourGroups.of(
      row(columns5)([
        0.7914, 0.7705, 0.5258, 0.579, 1.0017, 0.9788, 0.7662, 0.7903, 0.9156, 0.9936, 0.7275,
        0.5931, 0.638, 0.6501, 0.6592, 0.5543, 0.6165, 2.7621, 1.2847, 1.4682, 0.8348, 1.1399,
        0.9817, 0.9478, 1.0108, 0.9067, 2.3477, 2.7924, 2.0677, 1.7222, 1.8156, 1.6576, 1.7168,
        3.088, 3.3196, 2.9471, 2.4675, 2.8603, 1.9722, 3.8592, 0.6099, 0.537, 0.5294, 0.6261,
        0.7758, 0.9458, 1.392,
      ]),
      2020,
      {
        at: 'pay_by_group of the country x US pay of the occupation relative to its group (BLS OEWS 2025)',
        note: words(
          "The country's pay for the group ",
          {
            'farm_market forest_fish subsistence farm_labour': 'farming (0.66',
            'metal_mach craft_print food_garment plant_ops': 'factory (0.87',
            'build_trades elec_trades drivers labourers refuse_other delivery lorry':
              'trades (0.74',
            'sales personal_serv fast_food cleaners shop_assist cashiers fastfood':
              'services (0.64',
            'health_pro health_assoc teachers care_personal protect primary_teach': 'care (1.18',
            'clerks_gen clerks_cust clerks_num clerks_other callcentre': 'office (0.97',
            'mgr_top mgr_admin mgr_prod mgr_hosp': 'executive (2.91',
            rest: 'knowledge (1.81',
          },
          ' times the average) is kept; how far this occupation lies above or below its group is taken from the United States.',
        ),
      },
    ),
    listOecdHealthRemun.of({ doctors: 2.8322, nurses: 1.6374 }, 2024, {
      at: words(
        'median over ',
        {
          doctors: '3 measured countries (Upper-middle income) of pay of doctors',
          nurses: '37 measured countries (all income levels) of pay of nurses',
        },
        " divided by pay of the health professionals group x this country's health professionals pay",
      ),
    }),
  ),
  BOL: joined(
    listTeamLabourGroups.of(
      row(columns3)([
        0.9299, 0.9054, 0.6803, 1.235, 1.2067, 0.9446, 0.9743, 0.9532, 1.2432, 1.3491, 0.9878,
        0.8054, 0.8663, 0.7406, 0.751, 0.6315, 0.7024, 2.4372, 1.1336, 1.2955, 0.7366, 1.0058,
        1.0829, 1.0455, 1.115, 1.0002, 1.7905, 2.1297, 1.577, 1.3135, 1.3847, 1.2643, 1.3094,
        2.5296, 2.7193, 2.4142, 2.0213, 2.1815, 1.5042, 2.9433, 0.6948, 0.6117, 0.6031, 0.8501,
        1.0534, 1.0433, 1.2283,
      ]),
      2025,
      {
        note: words(
          "The country's pay for the group ",
          {
            'farm_market forest_fish farm_labour': 'farming (0.92',
            'metal_mach craft_print food_garment plant_ops assemblers': 'factory (1.02',
            'build_trades elec_trades drivers labourers refuse_other delivery lorry':
              'trades (1.07',
            'sales personal_serv fast_food cleaners shop_assist cashiers fastfood':
              'services (0.73',
            'health_pro health_assoc teachers care_personal protect primary_teach': 'care (1.40',
            'clerks_gen clerks_cust clerks_num clerks_other callcentre': 'office (1.07',
            'mgr_top mgr_admin mgr_prod mgr_hosp': 'executive (2.32',
            rest: 'knowledge (1.40',
          },
          ' times the average) is kept; how far this occupation lies above or below its group is taken from the United States.',
        ),
      },
    ),
    listOecdHealthRemun.of({ doctors: 2.9906, nurses: 1.4448 }, 2024),
  ),
  BRA: joined(
    listTeamLabourGroups.of(
      row(columns3)([
        0.6615, 0.644, 0.484, 0.9473, 0.9256, 0.7246, 0.7474, 0.7311, 0.8856, 0.9611, 0.7037,
        0.5737, 0.6171, 0.646, 0.655, 0.5508, 0.6126, 2.682, 1.2474, 1.4256, 0.8106, 1.1069, 0.8436,
        0.8146, 0.8687, 0.7792, 2.0443, 2.4316, 1.8006, 1.4997, 1.581, 1.4435, 1.495, 2.5291,
        2.7187, 2.4137, 2.0209, 2.4907, 1.7174, 3.3605, 0.606, 0.5335, 0.526, 0.6056, 0.7504,
        0.8128, 1.3517,
      ]),
      2025,
      {
        note: words(
          "The country's pay for the group ",
          {
            'farm_market forest_fish farm_labour': 'farming (0.60',
            'metal_mach craft_print food_garment plant_ops assemblers': 'factory (0.82',
            'build_trades elec_trades drivers labourers refuse_other delivery lorry':
              'trades (0.73',
            'sales personal_serv fast_food cleaners shop_assist cashiers fastfood':
              'services (0.64',
            'health_pro health_assoc teachers care_personal protect primary_teach': 'care (1.47',
            'clerks_gen clerks_cust clerks_num clerks_other callcentre': 'office (0.84',
            'mgr_top mgr_admin mgr_prod mgr_hosp': 'executive (2.43',
            rest: 'knowledge (1.66',
          },
          ' times the average) is kept; how far this occupation lies above or below its group is taken from the United States.',
        ),
      },
    ),
    listOecdHealthRemun.of({ doctors: 2.7501, nurses: 1.5899 }, 2024, {
      at: words(
        'median over ',
        {
          doctors: '3 measured countries (Upper-middle income) of pay of doctors',
          nurses: '37 measured countries (all income levels) of pay of nurses',
        },
        " divided by pay of the health professionals group x this country's health professionals pay",
      ),
    }),
  ),
  BRB: joined(
    listTeamLabourGroups.of(
      row(columns6)([
        0.5965, 0.4364, 0.8318, 0.8128, 0.6563, 0.642, 0.827, 0.8974, 0.6571, 0.5357, 0.6159,
        0.6245, 0.5841, 2.4798, 1.1534, 1.3182, 0.9657, 0.9324, 0.9944, 1.7515, 1.5427, 1.3545,
        1.2367, 1.8045, 1.9398, 1.7221, 2.134, 1.4714, 2.8792, 0.5778, 0.5087, 0.5015, 0.5655,
        0.7007, 0.9304, 1.2498,
      ]),
      2016,
      {
        at: 'pay_by_group of the country x US pay of the occupation relative to its group (BLS OEWS 2025)',
        note: words(
          "The country's pay for the group ",
          {
            'farm_market farm_labour': 'farming (0.58',
            'metal_mach craft_print plant_ops assemblers': 'factory (0.77',
            'build_trades elec_trades drivers labourers delivery lorry': 'trades (0.68',
            'sales personal_serv cleaners shop_assist cashiers fastfood': 'services (0.61',
            'health_pro health_assoc teachers primary_teach': 'care (1.55',
            'clerks_gen clerks_cust clerks_num callcentre': 'office (0.96',
            'mgr_top mgr_admin mgr_prod': 'executive (1.85',
            rest: 'knowledge (1.42',
          },
          ' times the average) is kept; how far this occupation lies above or below its group is taken from the United States.',
        ),
      },
    ),
    listOecdHealthRemun.of({ doctors: 3.1039, nurses: 1.5045 }, 2024, {
      at: words(
        'median over ',
        {
          doctors: '31 measured countries (High income) of pay of doctors',
          nurses: '35 measured countries (High income) of pay of nurses',
        },
        " divided by pay of the health professionals group x this country's health professionals pay",
      ),
    }),
  ),
  BRN: joined(
    listTeamLabourGroups.of(
      row(columns7)([
        0.4414, 0.4298, 0.323, 0.5359, 0.5236, 0.4099, 0.4228, 0.5004, 0.543, 0.3976, 0.3241,
        0.3487, 0.4079, 0.4136, 0.3478, 0.3868, 2.3498, 1.0929, 1.2491, 0.7102, 0.9698, 0.7042,
        0.6799, 0.7251, 0.6504, 1.8001, 2.1411, 1.5855, 1.3205, 1.3921, 1.271, 1.3164, 2.8441,
        3.0573, 2.7143, 2.2726, 2.1932, 1.5122, 2.959, 0.3826, 0.3369, 0.3321, 0.3422, 0.424,
        0.6785, 1.1843,
      ]),
      2014,
      {
        at: 'pay_by_group of the country x US pay of the occupation relative to its group (BLS OEWS 2025)',
        note: words(
          "The country's pay for the group ",
          {
            'farm_market forest_fish farm_labour': 'farming (0.37',
            'metal_mach craft_print food_garment plant_ops': 'factory (0.46',
            'build_trades elec_trades drivers labourers refuse_other delivery lorry':
              'trades (0.40',
            'sales personal_serv fast_food cleaners shop_assist cashiers fastfood':
              'services (0.40',
            'health_pro health_assoc teachers care_personal protect primary_teach': 'care (1.24',
            'clerks_gen clerks_cust clerks_num clerks_other callcentre': 'office (0.70',
            'mgr_top mgr_admin mgr_prod mgr_hosp': 'executive (2.80',
            rest: 'knowledge (1.47',
          },
          ' times the average) is kept; how far this occupation lies above or below its group is taken from the United States.',
        ),
      },
    ),
    listOecdHealthRemun.of({ doctors: 2.9412, nurses: 1.4256 }, 2024, {
      at: words(
        'median over ',
        {
          doctors: '31 measured countries (High income) of pay of doctors',
          nurses: '35 measured countries (High income) of pay of nurses',
        },
        " divided by pay of the health professionals group x this country's health professionals pay",
      ),
    }),
  ),
  BTN: joined(
    listTeamLabourGroups.of(
      row(columns5)([
        0.6661, 0.6486, 0.4426, 0.4874, 1.0091, 0.986, 0.7718, 0.7961, 1.0759, 1.1675, 0.8548,
        0.6969, 0.7497, 0.9223, 0.9352, 0.7864, 0.8746, 2.8871, 1.3428, 1.5347, 0.8726, 1.1915,
        1.0044, 0.9698, 1.0342, 0.9277, 1.8452, 2.1947, 1.6251, 1.3536, 1.4269, 1.3028, 1.3493,
        1.9858, 2.1347, 1.8952, 1.5867, 2.2481, 1.5501, 3.0331, 0.8652, 0.7618, 0.751, 0.7357,
        0.9116, 0.9677, 1.455,
      ]),
      2024,
      {
        at: 'pay_by_group of the country x US pay of the occupation relative to its group (BLS OEWS 2025)',
        note: words(
          "The country's pay for the group ",
          {
            'farm_market forest_fish subsistence farm_labour': 'farming (0.65',
            'metal_mach craft_print food_garment plant_ops': 'factory (0.93',
            'build_trades elec_trades drivers labourers refuse_other delivery lorry':
              'trades (0.90',
            'sales personal_serv fast_food cleaners shop_assist cashiers fastfood':
              'services (0.91',
            'health_pro health_assoc teachers care_personal protect primary_teach': 'care (1.51',
            'clerks_gen clerks_cust clerks_num clerks_other callcentre': 'office (0.99',
            'mgr_top mgr_admin mgr_prod mgr_hosp': 'executive (1.72',
            rest: 'knowledge (1.50',
          },
          ' times the average) is kept; how far this occupation lies above or below its group is taken from the United States.',
        ),
      },
    ),
    listOecdHealthRemun.of({ doctors: 3.5427, nurses: 1.7115 }, 2024),
  ),
  BWA: joined(
    listTeamLabourGroups.of(
      row(columns8)([
        0.3548, 0.2357, 0.2596, 0.9344, 0.913, 0.7147, 0.7372, 0.7212, 0.6238, 0.6769, 0.4956,
        0.4041, 0.4347, 0.4764, 0.4831, 0.4062, 0.4518, 3.7717, 1.7543, 2.0049, 1.1399, 1.5566,
        0.8133, 0.7853, 0.8374, 0.7512, 3.4791, 4.1382, 3.0642, 2.5521, 2.6905, 2.4565, 2.5442,
        3.3934, 3.6479, 3.2386, 2.7115, 4.2388, 2.9227, 5.719, 0.4469, 0.3935, 0.388, 0.4266,
        0.5286, 0.7836, 1.9009,
      ]),
      2024,
      {
        at: 'pay_by_group of the country x US pay of the occupation relative to its group (BLS OEWS 2025)',
        note: words(
          "The country's pay for the group ",
          {
            'farm_market subsistence farm_labour': 'farming (0.25',
            'metal_mach craft_print food_garment plant_ops assemblers': 'factory (0.81',
            'build_trades elec_trades drivers labourers refuse_other delivery lorry':
              'trades (0.49',
            'sales personal_serv fast_food cleaners shop_assist cashiers fastfood':
              'services (0.47',
            'health_pro health_assoc teachers care_personal protect primary_teach': 'care (1.80',
            'clerks_gen clerks_cust clerks_num clerks_other callcentre': 'office (0.81',
            'mgr_top mgr_admin mgr_prod mgr_hosp': 'executive (3.24',
            rest: 'knowledge (2.77',
          },
          ' times the average) is kept; how far this occupation lies above or below its group is taken from the United States.',
        ),
      },
    ),
    listOecdHealthRemun.of({ doctors: 3.8674, nurses: 2.2359 }, 2024, {
      at: words(
        'median over ',
        {
          doctors: '3 measured countries (Upper-middle income) of pay of doctors',
          nurses: '37 measured countries (all income levels) of pay of nurses',
        },
        " divided by pay of the health professionals group x this country's health professionals pay",
      ),
    }),
  ),
  CAN: joined(
    listTeamLabourGroups.of(
      row(columns2)([
        0.6818, 0.6638, 0.453, 0.4988, 0.8483, 0.8289, 0.6488, 0.6692, 0.6547, 0.8224, 0.8924,
        0.6534, 0.5327, 0.5731, 0.5977, 0.606, 0.5096, 0.5668, 1.9458, 0.905, 1.0343, 0.5881, 0.803,
        0.863, 0.8333, 0.8886, 0.7971, 1.5068, 1.7922, 1.3271, 1.1053, 1.1652, 1.0639, 1.1019,
        1.9991, 2.149, 1.9079, 1.5974, 1.8358, 1.2658, 2.4769, 0.5607, 0.4937, 0.4867, 0.5623,
        0.6968, 0.8315, 0.9807,
      ]),
      2025,
      {
        note: words(
          "The country's pay for the group ",
          {
            'farm_market forest_fish subsistence farm_labour': 'farming (0.59',
            'metal_mach craft_print food_garment plant_ops assemblers': 'factory (0.74',
            'build_trades elec_trades drivers labourers refuse_other delivery lorry':
              'trades (0.68',
            'sales personal_serv fast_food cleaners shop_assist cashiers fastfood':
              'services (0.59',
            'health_pro health_assoc teachers care_personal protect primary_teach': 'care (1.05',
            'clerks_gen clerks_cust clerks_num clerks_other callcentre': 'office (0.85',
            'mgr_top mgr_admin mgr_prod mgr_hosp': 'executive (1.86',
            rest: 'knowledge (1.23',
          },
          ' times the average) is kept; how far this occupation lies above or below its group is taken from the United States.',
        ),
      },
    ),
    listOecdHealthRemun.of({ doctors: 2.4355 }, 2024, {
      at: "median over 31 measured countries (High income) of pay of doctors divided by pay of the health professionals group x this country's health professionals pay",
    }),
  ),
  CHE: joined(
    listTeamLabourGroups.of(
      row(columns3)([
        0.6762, 0.6584, 0.4948, 0.9127, 0.8918, 0.6981, 0.7201, 0.7045, 0.8629, 0.9364, 0.6856,
        0.559, 0.6013, 0.5782, 0.5863, 0.493, 0.5483, 1.6916, 0.7868, 0.8992, 0.5113, 0.6981,
        0.8644, 0.8346, 0.8901, 0.7984, 1.3082, 1.556, 1.1522, 0.9596, 1.0117, 0.9237, 0.9567,
        1.754, 1.8855, 1.6739, 1.4015, 1.5938, 1.099, 2.1504, 0.5424, 0.4776, 0.4708, 0.5901,
        0.7312, 0.8329, 0.8525,
      ]),
      2025,
      {
        note: words(
          "The country's pay for the group ",
          {
            'farm_market forest_fish farm_labour': 'farming (0.64',
            'metal_mach craft_print food_garment plant_ops assemblers': 'factory (0.82',
            'build_trades elec_trades drivers labourers refuse_other delivery lorry':
              'trades (0.76',
            'sales personal_serv fast_food cleaners shop_assist cashiers fastfood':
              'services (0.57',
            'health_pro health_assoc teachers care_personal protect primary_teach': 'care (1.04',
            'clerks_gen clerks_cust clerks_num clerks_other callcentre': 'office (0.86',
            'mgr_top mgr_admin mgr_prod mgr_hosp': 'executive (1.75',
            rest: 'knowledge (1.13',
          },
          ' times the average) is kept; how far this occupation lies above or below its group is taken from the United States.',
        ),
      },
    ),
    listOecdHealthRemun.of({ doctors: 2.1173 }, 2024, {
      at: "median over 31 measured countries (High income) of pay of doctors divided by pay of the health professionals group x this country's health professionals pay",
    }),
  ),
  CHL: listTeamLabourGroups.of(
    row(columns2)([
      0.7616, 0.7416, 0.506, 0.5572, 0.9278, 0.9066, 0.7097, 0.732, 0.7161, 0.884, 0.9593, 0.7024,
      0.5726, 0.616, 0.647, 0.656, 0.5516, 0.6135, 2.1518, 1.0008, 1.1438, 0.6503, 0.888, 0.8421,
      0.8131, 0.8671, 0.7778, 1.603, 1.9067, 1.4119, 1.1759, 1.2397, 1.1319, 1.1723, 2.7897, 2.9988,
      2.6623, 2.2291, 1.9531, 1.3467, 2.6351, 0.6069, 0.5344, 0.5268, 0.6045, 0.749, 0.8113, 1.0845,
    ]),
    2024,
    {
      at: 'pay_by_group of the country x US pay of the occupation relative to its group (BLS OEWS 2025)',
      note: words(
        "The country's pay for the group ",
        {
          'farm_market forest_fish subsistence farm_labour': 'farming (0.65',
          'metal_mach craft_print food_garment plant_ops assemblers': 'factory (0.81',
          'build_trades elec_trades drivers labourers refuse_other delivery lorry': 'trades (0.75',
          'sales personal_serv fast_food cleaners shop_assist cashiers fastfood': 'services (0.64',
          'health_pro health_assoc teachers care_personal protect primary_teach': 'care (1.20',
          'clerks_gen clerks_cust clerks_num clerks_other callcentre': 'office (0.84',
          'mgr_top mgr_admin mgr_prod mgr_hosp': 'executive (2.53',
          rest: 'knowledge (1.35',
        },
        ' times the average) is kept; how far this occupation lies above or below its group is taken from the United States.',
      ),
    },
  ),
  CHN: joined(
    listTeamLabourGroups.of(
      row(columns2)([
        0.8493, 0.8269, 0.5643, 0.6214, 1.1816, 1.1545, 0.9038, 0.9322, 0.912, 1.1597, 1.2585,
        0.9214, 0.7512, 0.8081, 0.8978, 0.9103, 0.7654, 0.8514, 2.664, 1.2391, 1.4161, 0.8052,
        1.0994, 1.1125, 1.0741, 1.1455, 1.0275, 1.86, 2.2124, 1.6382, 1.3645, 1.4385, 1.3133,
        1.3602, 2.4031, 2.5832, 2.2934, 1.9202, 2.2662, 1.5626, 3.0576, 0.8422, 0.7415, 0.7311,
        0.793, 0.9826, 1.0718, 1.3426,
      ]),
      2025,
      {
        note: words(
          "The country's pay for the group ",
          {
            'farm_market forest_fish subsistence farm_labour': 'farming (0.76',
            'metal_mach craft_print food_garment plant_ops assemblers': 'factory (1.02',
            'build_trades elec_trades drivers labourers refuse_other delivery lorry':
              'trades (0.93',
            'sales personal_serv fast_food cleaners shop_assist cashiers fastfood':
              'services (0.89',
            'health_pro health_assoc teachers care_personal protect primary_teach': 'care (1.47',
            'clerks_gen clerks_cust clerks_num clerks_other callcentre': 'office (1.10',
            'mgr_top mgr_admin mgr_prod mgr_hosp': 'executive (2.30',
            rest: 'knowledge (1.51',
          },
          ' times the average) is kept; how far this occupation lies above or below its group is taken from the United States.',
        ),
      },
    ),
    listOecdHealthRemun.of({ doctors: 2.7316, nurses: 1.5792 }, 2024, {
      at: words(
        'median over ',
        {
          doctors: '3 measured countries (Upper-middle income) of pay of doctors',
          nurses: '37 measured countries (all income levels) of pay of nurses',
        },
        " divided by pay of the health professionals group x this country's health professionals pay",
      ),
    }),
  ),
  CIV: joined(
    listTeamLabourGroups.of(
      row(columns9)([
        0.794, 0.7731, 0.5276, 0.581, 1.4016, 1.3695, 1.0721, 1.1058, 1.0818, 1.2411, 1.3468,
        0.9861, 0.804, 0.8649, 0.931, 0.944, 0.7938, 0.8829, 3.7518, 1.745, 1.9943, 1.1339, 1.5484,
        1.8083, 1.746, 1.862, 3.2903, 3.9136, 2.8979, 2.4137, 2.5445, 2.3232, 2.4061, 4.3438,
        4.6694, 3.4709, 4.0088, 2.7641, 5.4087, 0.8734, 0.769, 0.7582, 0.8487, 1.0516, 1.7422,
        1.8908,
      ]),
      2022,
      {
        at: 'pay_by_group of the country x US pay of the occupation relative to its group (BLS OEWS 2025)',
        note: words(
          "The country's pay for the group ",
          {
            'farm_market forest_fish subsistence farm_labour': 'farming (0.77',
            'metal_mach craft_print food_garment plant_ops assemblers': 'factory (1.16',
            'build_trades elec_trades drivers labourers refuse_other delivery lorry':
              'trades (1.02',
            'sales personal_serv fast_food cleaners shop_assist cashiers fastfood':
              'services (0.93',
            'health_pro health_assoc teachers care_personal protect primary_teach': 'care (1.89',
            'clerks_gen clerks_cust clerks_num callcentre': 'office (1.82',
            'mgr_top mgr_admin mgr_hosp': 'executive (3.81',
            rest: 'knowledge (2.59',
          },
          ' times the average) is kept; how far this occupation lies above or below its group is taken from the United States.',
        ),
      },
    ),
    listOecdHealthRemun.of({ doctors: 4.6037, nurses: 2.2241 }, 2024),
  ),
  CMR: joined(
    listTeamLabourGroups.of(
      row(columns2)([
        1.0447, 1.0172, 0.6941, 0.7644, 0.6751, 0.6597, 0.5164, 0.5326, 0.5211, 0.7655, 0.8307,
        0.6082, 0.4959, 0.5334, 0.6003, 0.6087, 0.5118, 0.5693, 2.2194, 1.0323, 1.1797, 0.6708,
        0.9159, 0.9084, 0.8771, 0.9353, 0.839, 1.4559, 1.7317, 1.2823, 1.068, 1.1259, 1.028, 1.0647,
        1.7126, 1.841, 1.6344, 1.3684, 1.7738, 1.2231, 2.3933, 0.5631, 0.4958, 0.4888, 0.5234,
        0.6486, 0.8752, 1.1185,
      ]),
      2014,
      {
        at: 'pay_by_group of the country x US pay of the occupation relative to its group (BLS OEWS 2025)',
        note: words(
          "The country's pay for the group ",
          {
            'farm_market forest_fish subsistence farm_labour': 'farming (0.93',
            'metal_mach craft_print food_garment plant_ops assemblers': 'factory (0.58',
            'build_trades elec_trades drivers labourers refuse_other delivery lorry':
              'trades (0.66',
            'sales personal_serv fast_food cleaners shop_assist cashiers fastfood':
              'services (0.60',
            'health_pro health_assoc teachers care_personal protect primary_teach': 'care (1.20',
            'clerks_gen clerks_cust clerks_num clerks_other callcentre': 'office (0.90',
            'mgr_top mgr_admin mgr_prod mgr_hosp': 'executive (1.62',
            rest: 'knowledge (1.18',
          },
          ' times the average) is kept; how far this occupation lies above or below its group is taken from the United States.',
        ),
      },
    ),
    listOecdHealthRemun.of({ doctors: 2.7234, nurses: 1.3157 }, 2024),
  ),
  COD: joined(
    listTeamLabourGroups.of(
      row(columns10)([
        0.6644, 0.6469, 0.4414, 0.4861, 2.6722, 2.611, 2.0439, 2.1082, 2.0624, 2.199, 2.3862,
        1.7472, 1.4244, 1.5323, 1.6869, 1.7104, 1.4383, 1.5997, 4.9152, 2.2861, 2.6127, 1.4855,
        2.0285, 2.6379, 2.547, 2.7162, 2.8636, 3.4061, 2.5221, 2.1006, 2.2145, 2.0219, 2.0941,
        3.6742, 2.9359, 3.4888, 2.4056, 4.7072, 1.5825, 1.3933, 1.3737, 1.5037, 1.8632, 2.5415,
        2.4772,
      ]),
      2016,
      {
        at: 'pay_by_group of the country x US pay of the occupation relative to its group (BLS OEWS 2025)',
        note: words(
          "The country's pay for the group ",
          {
            'farm_market forest_fish subsistence farm_labour': 'farming (0.57',
            'metal_mach craft_print food_garment plant_ops assemblers': 'factory (2.17',
            'build_trades elec_trades drivers labourers refuse_other delivery lorry':
              'trades (1.77',
            'sales personal_serv fast_food cleaners shop_assist cashiers fastfood':
              'services (1.68',
            'health_pro health_assoc teachers care_personal protect primary_teach': 'care (2.90',
            'clerks_gen clerks_cust clerks_num callcentre': 'office (2.67',
            'mgr_top mgr_hosp': 'executive (3.27',
            rest: 'knowledge (2.34',
          },
          ' times the average) is kept; how far this occupation lies above or below its group is taken from the United States.',
        ),
      },
    ),
    listOecdHealthRemun.of({ doctors: 6.0313, nurses: 2.9137 }, 2024),
  ),
  COG: joined(
    listTeamLabourGroups.of(
      row(columns2)([
        0.7699, 0.7496, 0.5115, 0.5633, 1.2433, 1.2149, 0.951, 0.9809, 0.9596, 1.1588, 1.2575,
        0.9207, 0.7507, 0.8075, 0.874, 0.8862, 0.7452, 0.8289, 2.7226, 1.2663, 1.4472, 0.8229,
        1.1236, 1.381, 1.3334, 1.4219, 1.2755, 2.3716, 2.8209, 2.0888, 1.7397, 1.8341, 1.6746,
        1.7343, 2.4833, 2.6694, 2.3699, 1.9842, 2.8895, 1.9923, 3.8985, 0.8199, 0.7219, 0.7117,
        0.7924, 0.9819, 1.3305, 1.3721,
      ]),
      2025,
      {
        note: words(
          "The country's pay for the group ",
          {
            'farm_market forest_fish subsistence farm_labour': 'farming (0.69',
            'metal_mach craft_print food_garment plant_ops assemblers': 'factory (1.07',
            'build_trades elec_trades drivers labourers refuse_other delivery lorry':
              'trades (0.99',
            'sales personal_serv fast_food cleaners shop_assist cashiers fastfood':
              'services (0.87',
            'health_pro health_assoc teachers care_personal protect primary_teach': 'care (1.47',
            'clerks_gen clerks_cust clerks_num clerks_other callcentre': 'office (1.36',
            'mgr_top mgr_admin mgr_prod mgr_hosp': 'executive (2.34',
            rest: 'knowledge (1.92',
          },
          ' times the average) is kept; how far this occupation lies above or below its group is taken from the United States.',
        ),
      },
    ),
    listOecdHealthRemun.of({ doctors: 3.3408, nurses: 1.614 }, 2024),
  ),
  COL: joined(
    listTeamLabourGroups.of(
      row(columns3)([
        0.8282, 0.8064, 0.606, 0.9608, 0.9388, 0.7349, 0.758, 0.7415, 0.9686, 1.0511, 0.7696,
        0.6274, 0.675, 0.7541, 0.7646, 0.643, 0.7151, 2.634, 1.2251, 1.4001, 0.7961, 1.087, 0.9693,
        0.9359, 0.998, 0.8953, 2.001, 2.3801, 1.7624, 1.4679, 1.5475, 1.4129, 1.4633, 1.9838,
        2.1326, 1.8933, 1.5852, 2.438, 1.681, 3.2893, 0.7074, 0.6229, 0.6141, 0.6623, 0.8207,
        0.9339, 1.3275,
      ]),
      2025,
      {
        note: words(
          "The country's pay for the group ",
          {
            'farm_market forest_fish farm_labour': 'farming (0.70',
            'metal_mach craft_print food_garment plant_ops assemblers': 'factory (0.83',
            'build_trades elec_trades drivers labourers refuse_other delivery lorry':
              'trades (0.76',
            'sales personal_serv fast_food cleaners shop_assist cashiers fastfood':
              'services (0.74',
            'health_pro health_assoc teachers care_personal protect primary_teach': 'care (1.35',
            'clerks_gen clerks_cust clerks_num clerks_other callcentre': 'office (0.96',
            'mgr_top mgr_admin mgr_prod mgr_hosp': 'executive (1.81',
            rest: 'knowledge (1.65',
          },
          ' times the average) is kept; how far this occupation lies above or below its group is taken from the United States.',
        ),
      },
    ),
    listOecdHealthRemun.of({ nurses: 1.5614 }, 2024, {
      at: "median over 37 measured countries (all income levels) of pay of nurses divided by pay of the health professionals group x this country's health professionals pay",
    }),
  ),
  COM: joined(
    listTeamLabourGroups.of(
      row(columns2)([
        1.3704, 1.3343, 0.9105, 1.0026, 0.9936, 0.9709, 0.76, 0.7839, 0.7669, 0.9879, 1.072, 0.7849,
        0.6399, 0.6884, 0.7418, 0.7521, 0.6325, 0.7035, 1.8658, 0.8678, 0.9918, 0.5639, 0.77,
        1.2371, 1.1944, 1.2738, 1.1426, 1.22, 1.4511, 1.0745, 0.8949, 0.9435, 0.8614, 0.8922,
        1.8279, 1.965, 1.7445, 1.4606, 1.4864, 1.0249, 2.0055, 0.6959, 0.6127, 0.6041, 0.6755,
        0.8371, 1.1919, 0.9404,
      ]),
      2021,
      {
        at: 'pay_by_group of the country x US pay of the occupation relative to its group (BLS OEWS 2025)',
        note: words(
          "The country's pay for the group ",
          {
            'farm_market forest_fish subsistence farm_labour': 'farming (1.22',
            'metal_mach craft_print food_garment plant_ops assemblers': 'factory (0.85',
            'build_trades elec_trades drivers labourers refuse_other delivery lorry':
              'trades (0.85',
            'sales personal_serv fast_food cleaners shop_assist cashiers fastfood':
              'services (0.74',
            'health_pro health_assoc teachers care_personal protect primary_teach': 'care (1.01',
            'clerks_gen clerks_cust clerks_num clerks_other callcentre': 'office (1.22',
            'mgr_top mgr_admin mgr_prod mgr_hosp': 'executive (1.73',
            rest: 'knowledge (0.99',
          },
          ' times the average) is kept; how far this occupation lies above or below its group is taken from the United States.',
        ),
      },
    ),
    listOecdHealthRemun.of({ doctors: 2.2895, nurses: 1.1061 }, 2024),
  ),
  CPV: joined(
    listTeamLabourGroups.of(
      row(columns2)([
        0.6665, 0.649, 0.4428, 0.4877, 0.9729, 0.9506, 0.7441, 0.7675, 0.7509, 0.8888, 0.9645,
        0.7062, 0.5758, 0.6194, 0.688, 0.6976, 0.5866, 0.6525, 2.5618, 1.1915, 1.3617, 0.7743,
        1.0572, 2.01, 1.9408, 2.0697, 1.8566, 2.04, 2.4264, 1.7967, 1.4964, 1.5776, 1.4404, 1.4918,
        3.3189, 3.5677, 3.1674, 2.652, 2.4854, 1.7137, 3.3533, 0.6454, 0.5682, 0.5603, 0.6078,
        0.7531, 1.9366, 1.2911,
      ]),
      2015,
      {
        at: 'pay_by_group of the country x US pay of the occupation relative to its group (BLS OEWS 2025)',
        note: words(
          "The country's pay for the group ",
          {
            'farm_market forest_fish subsistence farm_labour': 'farming (0.56',
            'metal_mach craft_print food_garment plant_ops assemblers': 'factory (0.85',
            'build_trades elec_trades drivers labourers refuse_other delivery lorry':
              'trades (0.73',
            'sales personal_serv fast_food cleaners shop_assist cashiers fastfood':
              'services (0.68',
            'health_pro health_assoc teachers care_personal protect primary_teach': 'care (1.24',
            'clerks_gen clerks_cust clerks_num clerks_other callcentre': 'office (2.00',
            'mgr_top mgr_admin mgr_prod mgr_hosp': 'executive (3.15',
            rest: 'knowledge (1.67',
          },
          ' times the average) is kept; how far this occupation lies above or below its group is taken from the United States.',
        ),
      },
    ),
    listOecdHealthRemun.of({ doctors: 2.6268, nurses: 1.5186 }, 2024, {
      at: words(
        'median over ',
        {
          doctors: '3 measured countries (Upper-middle income) of pay of doctors',
          nurses: '37 measured countries (all income levels) of pay of nurses',
        },
        " divided by pay of the health professionals group x this country's health professionals pay",
      ),
    }),
  ),
  CRI: listTeamLabourGroups.of(
    row(columns3)([
      0.9595, 0.9343, 0.702, 0.9238, 0.9026, 0.7066, 0.7288, 0.713, 0.8761, 0.9507, 0.6961, 0.5675,
      0.6105, 0.6727, 0.6821, 0.5736, 0.6379, 2.6917, 1.2519, 1.4308, 0.8135, 1.1108, 0.8784,
      0.8481, 0.9045, 0.8114, 1.964, 2.3361, 1.7298, 1.4407, 1.5188, 1.3867, 1.4362, 3.2512, 3.495,
      3.1028, 2.5979, 2.3929, 1.6499, 3.2285, 0.6311, 0.5556, 0.5478, 0.5991, 0.7423, 0.8463,
      1.3565,
    ]),
    2025,
    {
      note: words(
        "The country's pay for the group ",
        {
          'farm_market forest_fish farm_labour': 'farming (0.78',
          'metal_mach craft_print food_garment plant_ops assemblers': 'factory (0.80',
          'build_trades elec_trades drivers labourers refuse_other delivery lorry': 'trades (0.69',
          'sales personal_serv fast_food cleaners shop_assist cashiers fastfood': 'services (0.66',
          'health_pro health_assoc teachers care_personal protect primary_teach': 'care (1.43',
          'clerks_gen clerks_cust clerks_num clerks_other callcentre': 'office (0.87',
          'mgr_top mgr_admin mgr_prod mgr_hosp': 'executive (3.01',
          rest: 'knowledge (1.59',
        },
        ' times the average) is kept; how far this occupation lies above or below its group is taken from the United States.',
      ),
    },
  ),
  CUB: joined(
    listTeamLabourGroups.of(
      row(columns2)([
        0.6705, 0.6528, 0.4455, 0.4906, 0.9016, 0.881, 0.6896, 0.7113, 0.6959, 0.8953, 0.9715,
        0.7113, 0.5799, 0.6239, 0.6598, 0.669, 0.5626, 0.6257, 2.1879, 1.0176, 1.163, 0.6613, 0.903,
        0.9093, 0.8779, 0.9363, 0.8399, 1.6715, 1.9882, 1.4722, 1.2262, 1.2927, 1.1802, 1.2224,
        2.3577, 2.5345, 2.2501, 1.8839, 2.0365, 1.4042, 2.7477, 0.619, 0.545, 0.5373, 0.6122,
        0.7586, 0.8761, 1.1027,
      ]),
      2025,
      {
        note: words(
          "The country's pay for the group ",
          {
            'farm_market forest_fish subsistence farm_labour': 'farming (0.59',
            'metal_mach craft_print food_garment plant_ops assemblers': 'factory (0.78',
            'build_trades elec_trades drivers labourers refuse_other delivery lorry':
              'trades (0.73',
            'sales personal_serv fast_food cleaners shop_assist cashiers fastfood':
              'services (0.65',
            'health_pro health_assoc teachers care_personal protect primary_teach': 'care (1.16',
            'clerks_gen clerks_cust clerks_num clerks_other callcentre': 'office (0.90',
            'mgr_top mgr_admin mgr_prod mgr_hosp': 'executive (2.23',
            rest: 'knowledge (1.33',
          },
          ' times the average) is kept; how far this occupation lies above or below its group is taken from the United States.',
        ),
      },
    ),
    listOecdHealthRemun.of({ doctors: 2.2434, nurses: 1.297 }, 2024, {
      at: words(
        'median over ',
        {
          doctors: '3 measured countries (Upper-middle income) of pay of doctors',
          nurses: '37 measured countries (all income levels) of pay of nurses',
        },
        " divided by pay of the health professionals group x this country's health professionals pay",
      ),
    }),
  ),
  CYP: joined(
    listTeamLabourGroups.of(
      row(columns7)([
        1.1126, 1.0833, 0.8141, 0.8987, 0.8781, 0.6874, 0.709, 0.8476, 0.9198, 0.6735, 0.5491,
        0.5906, 0.634, 0.6429, 0.5406, 0.6013, 1.9678, 0.9153, 1.046, 0.5947, 0.8121, 0.7103,
        0.6858, 0.7314, 0.6561, 1.4949, 1.7781, 1.3167, 1.0966, 1.1561, 1.0555, 1.0932, 2.4505,
        2.6342, 2.3387, 1.9581, 1.8214, 1.2559, 2.4574, 0.5948, 0.5237, 0.5163, 0.5796, 0.7182,
        0.6844, 0.9917,
      ]),
      2025,
      {
        note: words(
          "The country's pay for the group ",
          {
            'farm_market forest_fish farm_labour': 'farming (1.00',
            'metal_mach craft_print food_garment plant_ops': 'factory (0.81',
            'build_trades elec_trades drivers labourers refuse_other delivery lorry':
              'trades (0.75',
            'sales personal_serv fast_food cleaners shop_assist cashiers fastfood':
              'services (0.62',
            'health_pro health_assoc teachers care_personal protect primary_teach': 'care (1.19',
            'clerks_gen clerks_cust clerks_num clerks_other callcentre': 'office (0.71',
            'mgr_top mgr_admin mgr_prod mgr_hosp': 'executive (2.34',
            rest: 'knowledge (1.24',
          },
          ' times the average) is kept; how far this occupation lies above or below its group is taken from the United States.',
        ),
      },
    ),
    listOecdHealthRemun.of({ doctors: 2.463, nurses: 1.1938 }, 2024, {
      at: words(
        'median over ',
        {
          doctors: '31 measured countries (High income) of pay of doctors',
          nurses: '35 measured countries (High income) of pay of nurses',
        },
        " divided by pay of the health professionals group x this country's health professionals pay",
      ),
    }),
  ),
  CZE: listTeamLabourGroups.of(
    row(columns2)([
      0.7671, 0.7469, 0.5097, 0.5612, 1.0163, 0.9931, 0.7774, 0.8018, 0.7844, 0.9837, 1.0675,
      0.7816, 0.6372, 0.6855, 0.7369, 0.7472, 0.6283, 0.6989, 1.9733, 0.9178, 1.0489, 0.5964,
      0.8144, 0.8785, 0.8482, 0.9045, 0.8114, 1.3915, 1.6551, 1.2256, 1.0208, 1.0761, 0.9825,
      1.0176, 1.5871, 1.7061, 1.5147, 1.2682, 1.6953, 1.169, 2.2874, 0.6913, 0.6087, 0.6001, 0.6727,
      0.8335, 0.8464, 0.9945,
    ]),
    2025,
    {
      note: words(
        "The country's pay for the group ",
        {
          'farm_market forest_fish subsistence farm_labour': 'farming (0.73',
          'metal_mach craft_print food_garment plant_ops assemblers': 'factory (0.90',
          'build_trades elec_trades drivers labourers refuse_other delivery lorry': 'trades (0.85',
          'sales personal_serv fast_food cleaners shop_assist cashiers fastfood': 'services (0.73',
          'health_pro health_assoc teachers care_personal protect primary_teach': 'care (1.07',
          'clerks_gen clerks_cust clerks_num clerks_other callcentre': 'office (0.88',
          'mgr_top mgr_admin mgr_prod mgr_hosp': 'executive (1.59',
          rest: 'knowledge (1.16',
        },
        ' times the average) is kept; how far this occupation lies above or below its group is taken from the United States.',
      ),
    },
  ),
  DEU: listTeamLabourGroups.of(
    row(columns3)([
      0.7488, 0.7291, 0.5478, 0.9748, 0.9525, 0.7456, 0.769, 0.7523, 0.8921, 0.9681, 0.7088, 0.5779,
      0.6217, 0.6077, 0.6162, 0.5181, 0.5763, 2.0437, 0.9506, 1.0863, 0.6177, 0.8434, 0.8563,
      0.8267, 0.8817, 0.7909, 1.4229, 1.6924, 1.2532, 1.0438, 1.1004, 1.0047, 1.0405, 2.0145,
      2.1655, 1.9225, 1.6097, 1.7336, 1.1953, 2.3389, 0.5701, 0.5019, 0.4949, 0.61, 0.7559, 0.825,
      1.03,
    ]),
    2022,
    {
      at: 'pay_by_group of the country x US pay of the occupation relative to its group (BLS OEWS 2025)',
      note: words(
        "The country's pay for the group ",
        {
          'farm_market forest_fish farm_labour': 'farming (0.71',
          'metal_mach craft_print food_garment plant_ops assemblers': 'factory (0.87',
          'build_trades elec_trades drivers labourers refuse_other delivery lorry': 'trades (0.75',
          'sales personal_serv fast_food cleaners shop_assist cashiers fastfood': 'services (0.60',
          'health_pro health_assoc teachers care_personal protect primary_teach': 'care (1.10',
          'clerks_gen clerks_cust clerks_num clerks_other callcentre': 'office (0.86',
          'mgr_top mgr_admin mgr_prod mgr_hosp': 'executive (1.98',
          rest: 'knowledge (1.19',
        },
        ' times the average) is kept; how far this occupation lies above or below its group is taken from the United States.',
      ),
    },
  ),
  DJI: joined(
    listTeamLabourGroups.of(
      row(columns2)([
        0.4999, 0.4867, 0.3321, 0.3657, 1.0652, 1.0409, 0.8148, 0.8404, 0.8222, 0.972, 1.0547,
        0.7723, 0.6296, 0.6773, 0.7456, 0.756, 0.6357, 0.7071, 2.4808, 1.1538, 1.3187, 0.7498,
        1.0238, 0.9178, 0.8862, 0.945, 0.8477, 1.6525, 1.9656, 1.4554, 1.2122, 1.2779, 1.1668,
        1.2084, 1.9741, 2.1221, 1.884, 1.5774, 2.0133, 1.3882, 2.7164, 0.6995, 0.6159, 0.6072,
        0.6646, 0.8236, 0.8843, 1.2503,
      ]),
      2017,
      {
        at: 'pay_by_group of the country x US pay of the occupation relative to its group (BLS OEWS 2025)',
        note: words(
          "The country's pay for the group ",
          {
            'farm_market forest_fish subsistence farm_labour': 'farming (0.44',
            'metal_mach craft_print food_garment plant_ops assemblers': 'factory (0.91',
            'build_trades elec_trades drivers labourers refuse_other delivery lorry':
              'trades (0.83',
            'sales personal_serv fast_food cleaners shop_assist cashiers fastfood':
              'services (0.74',
            'health_pro health_assoc teachers care_personal protect primary_teach': 'care (1.34',
            'clerks_gen clerks_cust clerks_num clerks_other callcentre': 'office (0.91',
            'mgr_top mgr_admin mgr_prod mgr_hosp': 'executive (1.86',
            rest: 'knowledge (1.34',
          },
          ' times the average) is kept; how far this occupation lies above or below its group is taken from the United States.',
        ),
      },
    ),
    listOecdHealthRemun.of({ doctors: 3.0441, nurses: 1.4706 }, 2024),
  ),
  DNK: listTeamLabourGroups.of(
    row(columns3)([
      0.8593, 0.8366, 0.6287, 1.0529, 1.0288, 0.8054, 0.8307, 0.8127, 1.0131, 1.0994, 0.8049,
      0.6563, 0.706, 0.6977, 0.7074, 0.5948, 0.6616, 1.7943, 0.8346, 0.9538, 0.5423, 0.7405, 0.8966,
      0.8657, 0.9232, 0.8282, 1.3926, 1.6564, 1.2265, 1.0216, 1.0769, 0.9833, 1.0184, 1.9885,
      2.1376, 1.8978, 1.5889, 1.6967, 1.1699, 2.2892, 0.6545, 0.5762, 0.5681, 0.6928, 0.8584,
      0.8639, 0.9043,
    ]),
    2025,
    {
      note: words(
        "The country's pay for the group ",
        {
          'farm_market forest_fish farm_labour': 'farming (0.79',
          'metal_mach craft_print food_garment plant_ops assemblers': 'factory (0.94',
          'build_trades elec_trades drivers labourers refuse_other delivery lorry': 'trades (0.82',
          'sales personal_serv fast_food cleaners shop_assist cashiers fastfood': 'services (0.68',
          'health_pro health_assoc teachers care_personal protect primary_teach': 'care (0.99',
          'clerks_gen clerks_cust clerks_num clerks_other callcentre': 'office (0.89',
          'mgr_top mgr_admin mgr_prod mgr_hosp': 'executive (1.96',
          rest: 'knowledge (1.17',
        },
        ' times the average) is kept; how far this occupation lies above or below its group is taken from the United States.',
      ),
    },
  ),
  DOM: joined(
    listTeamLabourGroups.of(
      row(columns3)([
        0.772, 0.7516, 0.5648, 1.0917, 1.0667, 0.835, 0.8613, 0.8426, 1.0192, 1.106, 0.8098, 0.6602,
        0.7102, 0.7866, 0.7975, 0.6706, 0.7459, 2.6858, 1.2492, 1.4277, 0.8118, 1.1084, 0.896,
        0.8652, 0.9226, 0.8276, 1.894, 2.2528, 1.6681, 1.3894, 1.4647, 1.3373, 1.385, 3.0043,
        3.2295, 2.8672, 2.4005, 2.3075, 1.5911, 3.1134, 0.7379, 0.6497, 0.6405, 0.6969, 0.8636,
        0.8633, 1.3536,
      ]),
      2025,
      {
        note: words(
          "The country's pay for the group ",
          {
            'farm_market forest_fish farm_labour': 'farming (0.70',
            'metal_mach craft_print food_garment plant_ops assemblers': 'factory (0.95',
            'build_trades elec_trades drivers labourers refuse_other delivery lorry':
              'trades (0.87',
            'sales personal_serv fast_food cleaners shop_assist cashiers fastfood':
              'services (0.77',
            'health_pro health_assoc teachers care_personal protect primary_teach': 'care (1.40',
            'clerks_gen clerks_cust clerks_num clerks_other callcentre': 'office (0.88',
            'mgr_top mgr_admin mgr_prod mgr_hosp': 'executive (2.62',
            rest: 'knowledge (1.49',
          },
          ' times the average) is kept; how far this occupation lies above or below its group is taken from the United States.',
        ),
      },
    ),
    listOecdHealthRemun.of({ doctors: 2.754, nurses: 1.5921 }, 2024, {
      at: words(
        'median over ',
        {
          doctors: '3 measured countries (Upper-middle income) of pay of doctors',
          nurses: '37 measured countries (all income levels) of pay of nurses',
        },
        " divided by pay of the health professionals group x this country's health professionals pay",
      ),
    }),
  ),
  DZA: joined(
    listTeamLabourGroups.of(
      row(columns2)([
        0.547, 0.5325, 0.3634, 0.4002, 1.0181, 0.9948, 0.7788, 0.8033, 0.7858, 0.9375, 1.0173,
        0.7449, 0.6073, 0.6533, 0.7074, 0.7173, 0.6031, 0.6709, 2.9348, 1.365, 1.56, 0.887, 1.2112,
        0.9223, 0.8905, 0.9497, 0.8519, 2.1828, 2.5963, 1.9225, 1.6012, 1.688, 1.5412, 1.5962,
        3.3199, 3.5688, 3.1683, 2.6527, 2.6594, 1.8337, 3.5881, 0.6636, 0.5843, 0.5761, 0.6411,
        0.7943, 0.8886, 1.4791,
      ]),
      2025,
      {
        note: words(
          "The country's pay for the group ",
          {
            'farm_market forest_fish subsistence farm_labour': 'farming (0.46',
            'metal_mach craft_print food_garment plant_ops assemblers': 'factory (0.89',
            'build_trades elec_trades drivers labourers refuse_other delivery lorry':
              'trades (0.77',
            'sales personal_serv fast_food cleaners shop_assist cashiers fastfood':
              'services (0.70',
            'health_pro health_assoc teachers care_personal protect primary_teach': 'care (1.42',
            'clerks_gen clerks_cust clerks_num clerks_other callcentre': 'office (0.92',
            'mgr_top mgr_admin mgr_prod mgr_hosp': 'executive (3.15',
            rest: 'knowledge (1.79',
          },
          ' times the average) is kept; how far this occupation lies above or below its group is taken from the United States.',
        ),
      },
    ),
    listOecdHealthRemun.of({ doctors: 3.0093, nurses: 1.7398 }, 2024, {
      at: words(
        'median over ',
        {
          doctors: '3 measured countries (Upper-middle income) of pay of doctors',
          nurses: '37 measured countries (all income levels) of pay of nurses',
        },
        " divided by pay of the health professionals group x this country's health professionals pay",
      ),
    }),
  ),
  ECU: joined(
    listTeamLabourGroups.of(
      row(columns2)([
        0.757, 0.737, 0.5029, 0.5538, 1.1772, 1.1502, 0.9004, 0.9287, 0.9086, 1.2304, 1.3352,
        0.9776, 0.797, 0.8574, 0.9719, 0.9855, 0.8287, 0.9217, 2.9436, 1.3691, 1.5647, 0.8897,
        1.2148, 1.3188, 1.2734, 1.358, 1.2182, 2.1622, 2.5719, 1.9044, 1.5861, 1.6721, 1.5267,
        1.5812, 3.0575, 3.2868, 2.918, 2.4431, 2.6344, 1.8164, 3.5543, 0.9118, 0.8028, 0.7915,
        0.8413, 1.0425, 1.2707, 1.4835,
      ]),
      2025,
      {
        note: words(
          "The country's pay for the group ",
          {
            'farm_market forest_fish subsistence farm_labour': 'farming (0.66',
            'metal_mach craft_print food_garment plant_ops assemblers': 'factory (1.00',
            'build_trades elec_trades drivers labourers refuse_other delivery lorry':
              'trades (0.98',
            'sales personal_serv fast_food cleaners shop_assist cashiers fastfood':
              'services (0.95',
            'health_pro health_assoc teachers care_personal protect primary_teach': 'care (1.59',
            'clerks_gen clerks_cust clerks_num clerks_other callcentre': 'office (1.31',
            'mgr_top mgr_admin mgr_prod mgr_hosp': 'executive (2.89',
            rest: 'knowledge (1.74',
          },
          ' times the average) is kept; how far this occupation lies above or below its group is taken from the United States.',
        ),
      },
    ),
    listOecdHealthRemun.of({ doctors: 3.0183, nurses: 1.745 }, 2024, {
      at: words(
        'median over ',
        {
          doctors: '3 measured countries (Upper-middle income) of pay of doctors',
          nurses: '37 measured countries (all income levels) of pay of nurses',
        },
        " divided by pay of the health professionals group x this country's health professionals pay",
      ),
    }),
  ),
  EGY: joined(
    listTeamLabourGroups.of(
      row(columns2)([
        0.9711, 0.9455, 0.6452, 0.7105, 1.2455, 1.217, 0.9526, 0.9826, 0.9613, 1.1493, 1.2472,
        0.9132, 0.7445, 0.8009, 0.8569, 0.8688, 0.7306, 0.8126, 1.8648, 0.8673, 0.9913, 0.5636,
        0.7696, 1.0684, 1.0316, 1.1001, 0.9868, 1.303, 1.5499, 1.1477, 0.9559, 1.0077, 0.9201,
        0.9529, 1.4194, 1.5259, 1.3547, 1.1342, 1.5876, 1.0947, 2.142, 0.8038, 0.7077, 0.6978,
        0.7859, 0.9738, 1.0294, 0.9398,
      ]),
      2024,
      {
        at: 'pay_by_group of the country x US pay of the occupation relative to its group (BLS OEWS 2025)',
        note: words(
          "The country's pay for the group ",
          {
            'farm_market forest_fish subsistence farm_labour': 'farming (0.97',
            'metal_mach craft_print food_garment plant_ops assemblers': 'factory (1.05',
            'build_trades elec_trades drivers labourers refuse_other delivery lorry':
              'trades (1.03',
            'sales personal_serv fast_food cleaners shop_assist cashiers fastfood':
              'services (0.85',
            'health_pro health_assoc teachers care_personal protect primary_teach': 'care (1.02',
            'clerks_gen clerks_cust clerks_num clerks_other callcentre': 'office (1.02',
            'mgr_top mgr_admin mgr_prod mgr_hosp': 'executive (1.30',
            rest: 'knowledge (1.06',
          },
          ' times the average) is kept; how far this occupation lies above or below its group is taken from the United States.',
        ),
      },
    ),
    listOecdHealthRemun.of({ doctors: 2.2882, nurses: 1.1055 }, 2024),
  ),
  ESP: listTeamLabourGroups.of(
    row(columns3)([
      0.7224, 0.7033, 0.5285, 1.0179, 0.9946, 0.7786, 0.8031, 0.7856, 0.964, 1.0461, 0.7659, 0.6244,
      0.6717, 0.6896, 0.6992, 0.588, 0.654, 2.0173, 0.9383, 1.0723, 0.6097, 0.8326, 0.9656, 0.9323,
      0.9942, 0.8918, 1.5146, 1.8015, 1.334, 1.111, 1.1713, 1.0694, 1.1076, 2.2548, 2.4239, 2.1519,
      1.8017, 1.8453, 1.2724, 2.4897, 0.6469, 0.5696, 0.5616, 0.6592, 0.8168, 0.9303, 1.0167,
    ]),
    2025,
    {
      note: words(
        "The country's pay for the group ",
        {
          'farm_market forest_fish farm_labour': 'farming (0.64',
          'metal_mach craft_print food_garment plant_ops assemblers': 'factory (0.89',
          'build_trades elec_trades drivers labourers refuse_other delivery lorry': 'trades (0.82',
          'sales personal_serv fast_food cleaners shop_assist cashiers fastfood': 'services (0.68',
          'health_pro health_assoc teachers care_personal protect primary_teach': 'care (1.12',
          'clerks_gen clerks_cust clerks_num clerks_other callcentre': 'office (0.96',
          'mgr_top mgr_admin mgr_prod mgr_hosp': 'executive (2.11',
          rest: 'knowledge (1.24',
        },
        ' times the average) is kept; how far this occupation lies above or below its group is taken from the United States.',
      ),
    },
  ),
  EST: listTeamLabourGroups.of(
    row(columns3)([
      0.7837, 0.7631, 0.5734, 0.8832, 0.863, 0.6755, 0.6968, 0.6816, 0.8055, 0.8741, 0.64, 0.5218,
      0.5613, 0.5809, 0.5891, 0.4953, 0.5509, 2.0433, 0.9504, 1.0861, 0.6176, 0.8433, 0.7956,
      0.7682, 0.8192, 0.7349, 1.5034, 1.7882, 1.3241, 1.1028, 1.1626, 1.0615, 1.0994, 1.7861, 1.92,
      1.7045, 1.4271, 1.8317, 1.2629, 2.4713, 0.545, 0.4798, 0.4731, 0.5508, 0.6825, 0.7666, 1.0298,
    ]),
    2025,
    {
      note: words(
        "The country's pay for the group ",
        {
          'farm_market forest_fish farm_labour': 'farming (0.73',
          'metal_mach craft_print food_garment plant_ops assemblers': 'factory (0.77',
          'build_trades elec_trades drivers labourers refuse_other delivery lorry': 'trades (0.69',
          'sales personal_serv fast_food cleaners shop_assist cashiers fastfood': 'services (0.57',
          'health_pro health_assoc teachers care_personal protect primary_teach': 'care (1.18',
          'clerks_gen clerks_cust clerks_num clerks_other callcentre': 'office (0.79',
          'mgr_top mgr_admin mgr_prod mgr_hosp': 'executive (1.67',
          rest: 'knowledge (1.29',
        },
        ' times the average) is kept; how far this occupation lies above or below its group is taken from the United States.',
      ),
    },
  ),
  ETH: joined(
    listTeamLabourGroups.of(
      row(columns2)([
        1.3522, 1.3166, 0.8984, 0.9894, 1.3741, 1.3427, 1.0511, 1.0841, 1.0606, 1.1137, 1.2085,
        0.8849, 0.7214, 0.7761, 0.7459, 0.7564, 0.636, 0.7074, 3.521, 1.6377, 1.8716, 1.0642,
        1.4531, 1.4674, 1.4168, 1.5109, 1.3553, 2.8341, 3.371, 2.4962, 2.079, 2.1917, 2.0011,
        2.0726, 2.7654, 2.9727, 2.6392, 2.2097, 3.453, 2.3809, 4.6588, 0.6998, 0.6161, 0.6075,
        0.7615, 0.9436, 1.4137, 1.7745,
      ]),
      2021,
      {
        at: 'pay_by_group of the country x US pay of the occupation relative to its group (BLS OEWS 2025)',
        note: words(
          "The country's pay for the group ",
          {
            'farm_market forest_fish subsistence farm_labour': 'farming (0.99',
            'metal_mach craft_print food_garment plant_ops assemblers': 'factory (1.16',
            'build_trades elec_trades drivers labourers refuse_other delivery lorry':
              'trades (0.79',
            'sales personal_serv fast_food cleaners shop_assist cashiers fastfood':
              'services (0.74',
            'health_pro health_assoc teachers care_personal protect primary_teach': 'care (1.95',
            'clerks_gen clerks_cust clerks_num clerks_other callcentre': 'office (1.43',
            'mgr_top mgr_admin mgr_prod mgr_hosp': 'executive (2.69',
            rest: 'knowledge (2.36',
          },
          ' times the average) is kept; how far this occupation lies above or below its group is taken from the United States.',
        ),
      },
    ),
    listOecdHealthRemun.of({ doctors: 4.3205, nurses: 2.0873 }, 2024),
  ),
  FIN: listTeamLabourGroups.of(
    row(columns3)([
      0.7086, 0.6899, 0.5184, 0.9548, 0.9329, 0.7303, 0.7533, 0.7369, 0.9432, 1.0235, 0.7494, 0.611,
      0.6572, 0.732, 0.7422, 0.6241, 0.6942, 2.1424, 0.9965, 1.1388, 0.6475, 0.8842, 0.8336, 0.8049,
      0.8584, 0.77, 1.3481, 1.6035, 1.1873, 0.9889, 1.0425, 0.9519, 0.9858, 2.1194, 2.2783, 2.0226,
      1.6935, 1.6425, 1.1325, 2.216, 0.6867, 0.6046, 0.5961, 0.6449, 0.7992, 0.8032, 1.0797,
    ]),
    2025,
    {
      note: words(
        "The country's pay for the group ",
        {
          'farm_market forest_fish farm_labour': 'farming (0.69',
          'metal_mach craft_print food_garment plant_ops assemblers': 'factory (0.85',
          'build_trades elec_trades drivers labourers refuse_other delivery lorry': 'trades (0.81',
          'sales personal_serv fast_food cleaners shop_assist cashiers fastfood': 'services (0.72',
          'health_pro health_assoc teachers care_personal protect primary_teach': 'care (0.99',
          'clerks_gen clerks_cust clerks_num clerks_other callcentre': 'office (0.82',
          'mgr_top mgr_admin mgr_prod mgr_hosp': 'executive (2.12',
          rest: 'knowledge (1.16',
        },
        ' times the average) is kept; how far this occupation lies above or below its group is taken from the United States.',
      ),
    },
  ),
  FJI: joined(
    listTeamLabourGroups.of(
      row(columns11)([
        0.859, 0.8364, 0.5707, 0.6285, 1.0059, 0.9829, 0.7936, 0.7764, 0.9999, 1.0851, 0.7945,
        0.6477, 0.6968, 0.8628, 0.8748, 0.8182, 2.3935, 1.1132, 1.2723, 1.0822, 1.0449, 1.1143,
        1.7605, 1.5506, 1.2914, 1.3615, 1.243, 1.7694, 1.9021, 1.6887, 1.4139, 2.1449, 1.4789,
        2.8939, 0.8094, 0.7126, 0.7026, 0.6837, 0.8472, 1.0426, 1.2063,
      ]),
      2024,
      {
        at: 'pay_by_group of the country x US pay of the occupation relative to its group (BLS OEWS 2025)',
        note: words(
          "The country's pay for the group ",
          {
            'farm_market forest_fish subsistence farm_labour': 'farming (0.76',
            'metal_mach craft_print plant_ops assemblers': 'factory (0.90',
            'build_trades elec_trades drivers labourers refuse_other delivery lorry':
              'trades (0.88',
            'sales personal_serv cleaners shop_assist cashiers fastfood': 'services (0.86',
            'health_pro health_assoc teachers primary_teach': 'care (1.45',
            'clerks_gen clerks_cust clerks_num callcentre': 'office (1.06',
            'mgr_top mgr_admin mgr_prod mgr_hosp': 'executive (1.74',
            rest: 'knowledge (1.42',
          },
          ' times the average) is kept; how far this occupation lies above or below its group is taken from the United States.',
        ),
      },
    ),
    listOecdHealthRemun.of({ doctors: 2.4542, nurses: 1.4189 }, 2024, {
      at: words(
        'median over ',
        {
          doctors: '3 measured countries (Upper-middle income) of pay of doctors',
          nurses: '37 measured countries (all income levels) of pay of nurses',
        },
        " divided by pay of the health professionals group x this country's health professionals pay",
      ),
    }),
  ),
  FRA: listTeamLabourGroups.of(
    row(columns3)([
      0.7, 0.6815, 0.5121, 1.0026, 0.9796, 0.7669, 0.791, 0.7738, 0.9385, 1.0184, 0.7457, 0.608,
      0.654, 0.66, 0.6692, 0.5627, 0.6259, 1.9196, 0.8928, 1.0204, 0.5802, 0.7922, 0.8177, 0.7895,
      0.8419, 0.7552, 1.3651, 1.6237, 1.2023, 1.0014, 1.0557, 0.9639, 0.9983, 1.6936, 1.8206,
      1.6163, 1.3532, 1.6632, 1.1468, 2.244, 0.6191, 0.5451, 0.5374, 0.6418, 0.7952, 0.7878, 0.9674,
    ]),
    2025,
    {
      note: words(
        "The country's pay for the group ",
        {
          'farm_market forest_fish farm_labour': 'farming (0.66',
          'metal_mach craft_print food_garment plant_ops assemblers': 'factory (0.88',
          'build_trades elec_trades drivers labourers refuse_other delivery lorry': 'trades (0.80',
          'sales personal_serv fast_food cleaners shop_assist cashiers fastfood': 'services (0.65',
          'health_pro health_assoc teachers care_personal protect primary_teach': 'care (1.02',
          'clerks_gen clerks_cust clerks_num clerks_other callcentre': 'office (0.81',
          'mgr_top mgr_admin mgr_prod mgr_hosp': 'executive (1.63',
          rest: 'knowledge (1.16',
        },
        ' times the average) is kept; how far this occupation lies above or below its group is taken from the United States.',
      ),
    },
  ),
  GAB: joined(
    listTeamLabourGroups.of(
      row(columns2)([
        0.5889, 0.5734, 0.3913, 0.4309, 1.1226, 1.0969, 0.8587, 0.8857, 0.8664, 1.0357, 1.1239,
        0.8229, 0.6709, 0.7217, 0.7708, 0.7815, 0.6572, 0.731, 2.8038, 1.3041, 1.4904, 0.8474,
        1.1571, 1.0297, 0.9942, 1.0603, 0.9511, 2.2719, 2.7023, 2.001, 1.6666, 1.757, 1.6041,
        1.6614, 3.7066, 3.9846, 3.5375, 2.9618, 2.768, 1.9086, 3.7346, 0.7231, 0.6366, 0.6277,
        0.7082, 0.8775, 0.9921, 1.4131,
      ]),
      2025,
      {
        note: words(
          "The country's pay for the group ",
          {
            'farm_market forest_fish subsistence farm_labour': 'farming (0.50',
            'metal_mach craft_print food_garment plant_ops assemblers': 'factory (0.97',
            'build_trades elec_trades drivers labourers refuse_other delivery lorry':
              'trades (0.84',
            'sales personal_serv fast_food cleaners shop_assist cashiers fastfood':
              'services (0.76',
            'health_pro health_assoc teachers care_personal protect primary_teach': 'care (1.56',
            'clerks_gen clerks_cust clerks_num clerks_other callcentre': 'office (1.01',
            'mgr_top mgr_admin mgr_prod mgr_hosp': 'executive (3.46',
            rest: 'knowledge (1.97',
          },
          ' times the average) is kept; how far this occupation lies above or below its group is taken from the United States.',
        ),
      },
    ),
    listOecdHealthRemun.of({ doctors: 2.875, nurses: 1.6621 }, 2024, {
      at: words(
        'median over ',
        {
          doctors: '3 measured countries (Upper-middle income) of pay of doctors',
          nurses: '37 measured countries (all income levels) of pay of nurses',
        },
        " divided by pay of the health professionals group x this country's health professionals pay",
      ),
    }),
  ),
  GBR: listTeamLabourGroups.of(
    row(columns3)([
      0.7967, 0.7757, 0.5829, 1.0377, 1.0139, 0.7937, 0.8187, 0.8009, 0.9244, 1.0031, 0.7345,
      0.5988, 0.6441, 0.5895, 0.5977, 0.5026, 0.559, 1.7561, 0.8168, 0.9335, 0.5308, 0.7247, 0.7512,
      0.7253, 0.7735, 0.6939, 1.3416, 1.5957, 1.1816, 0.9841, 1.0375, 0.9472, 0.9811, 1.5024,
      1.6151, 1.4339, 1.2005, 1.6345, 1.127, 2.2053, 0.553, 0.4869, 0.48, 0.6321, 0.7832, 0.7238,
      0.885,
    ]),
    2025,
    {
      note: words(
        "The country's pay for the group ",
        {
          'farm_market forest_fish farm_labour': 'farming (0.69',
          'metal_mach craft_print food_garment plant_ops assemblers': 'factory (0.93',
          'build_trades elec_trades drivers labourers refuse_other delivery lorry': 'trades (0.76',
          'sales personal_serv fast_food cleaners shop_assist cashiers fastfood': 'services (0.57',
          'health_pro health_assoc teachers care_personal protect primary_teach': 'care (0.96',
          'clerks_gen clerks_cust clerks_num clerks_other callcentre': 'office (0.73',
          'mgr_top mgr_admin mgr_prod mgr_hosp': 'executive (1.46',
          rest: 'knowledge (1.14',
        },
        ' times the average) is kept; how far this occupation lies above or below its group is taken from the United States.',
      ),
    },
  ),
  GEO: joined(
    listTeamLabourGroups.of(
      row(columns2)([
        0.9659, 0.9405, 0.6417, 0.7067, 1.2838, 1.2545, 0.982, 1.0129, 0.9909, 1.1358, 1.2325,
        0.9024, 0.7357, 0.7914, 0.8212, 0.8326, 0.7002, 0.7788, 2.1644, 1.0067, 1.1505, 0.6542,
        0.8932, 1.1137, 1.0753, 1.1468, 1.0287, 1.4813, 1.7619, 1.3046, 1.0866, 1.1455, 1.0459,
        1.0832, 2.5699, 2.7626, 2.4526, 2.0535, 1.8047, 1.2444, 2.435, 0.7704, 0.6783, 0.6687,
        0.7766, 0.9623, 1.073, 1.0908,
      ]),
      2021,
      {
        at: 'pay_by_group of the country x US pay of the occupation relative to its group (BLS OEWS 2025)',
        note: words(
          "The country's pay for the group ",
          {
            'farm_market forest_fish subsistence farm_labour': 'farming (0.75',
            'metal_mach craft_print food_garment plant_ops assemblers': 'factory (1.10',
            'build_trades elec_trades drivers labourers refuse_other delivery lorry':
              'trades (0.96',
            'sales personal_serv fast_food cleaners shop_assist cashiers fastfood':
              'services (0.81',
            'health_pro health_assoc teachers care_personal protect primary_teach': 'care (1.13',
            'clerks_gen clerks_cust clerks_num clerks_other callcentre': 'office (1.09',
            'mgr_top mgr_admin mgr_prod mgr_hosp': 'executive (2.29',
            rest: 'knowledge (1.20',
          },
          ' times the average) is kept; how far this occupation lies above or below its group is taken from the United States.',
        ),
      },
    ),
    listOecdHealthRemun.of({ doctors: 2.2193, nurses: 1.2831 }, 2024, {
      at: words(
        'median over ',
        {
          doctors: '3 measured countries (Upper-middle income) of pay of doctors',
          nurses: '37 measured countries (all income levels) of pay of nurses',
        },
        " divided by pay of the health professionals group x this country's health professionals pay",
      ),
    }),
  ),
  GHA: joined(
    listTeamLabourGroups.of(
      row(columns2)([
        0.7697, 0.7494, 0.5114, 0.5632, 1.5556, 1.52, 1.1899, 1.2273, 1.2006, 1.4417, 1.5645,
        1.1455, 0.9339, 1.0046, 0.8136, 0.8249, 0.6937, 0.7715, 2.6937, 1.2529, 1.4319, 0.8141,
        1.1117, 1.2638, 1.2203, 1.3013, 1.1673, 2.4083, 2.8646, 2.1211, 1.7667, 1.8624, 1.7005,
        1.7612, 2.632, 2.8293, 2.5118, 2.1031, 2.9342, 2.0232, 3.9588, 0.7632, 0.672, 0.6625,
        0.9859, 1.2216, 1.2177, 1.3576,
      ]),
      2025,
      {
        note: words(
          "The country's pay for the group ",
          {
            'farm_market forest_fish subsistence farm_labour': 'farming (0.75',
            'metal_mach craft_print food_garment plant_ops assemblers': 'factory (1.26',
            'build_trades elec_trades drivers labourers refuse_other delivery lorry':
              'trades (1.23',
            'sales personal_serv fast_food cleaners shop_assist cashiers fastfood':
              'services (0.81',
            'health_pro health_assoc teachers care_personal protect primary_teach': 'care (1.51',
            'clerks_gen clerks_cust clerks_num clerks_other callcentre': 'office (1.24',
            'mgr_top mgr_admin mgr_prod mgr_hosp': 'executive (2.41',
            rest: 'knowledge (1.97',
          },
          ' times the average) is kept; how far this occupation lies above or below its group is taken from the United States.',
        ),
      },
    ),
    listOecdHealthRemun.of({ doctors: 3.3054, nurses: 1.5968 }, 2024),
  ),
  GIN: joined(
    listTeamLabourGroups.of(
      row(columns2)([
        1.044, 1.0165, 0.6937, 0.7639, 0.8723, 0.8523, 0.6672, 0.6882, 0.6733, 1.0058, 1.0915,
        0.7992, 0.6516, 0.7009, 1.331, 1.3496, 1.1349, 1.2623, 1.9892, 0.9252, 1.0574, 0.6012,
        0.8209, 1.208, 1.1664, 1.2439, 1.1158, 1.3432, 1.5976, 1.183, 0.9853, 1.0387, 0.9484,
        0.9822, 1.5449, 1.6607, 1.4744, 1.2344, 1.6365, 1.1284, 2.2079, 1.2487, 1.0994, 1.0839,
        0.6878, 0.8522, 1.1639, 1.0025,
      ]),
      2019,
      {
        at: 'pay_by_group of the country x US pay of the occupation relative to its group (BLS OEWS 2025)',
        note: words(
          "The country's pay for the group ",
          {
            'farm_market forest_fish subsistence farm_labour': 'farming (0.75',
            'metal_mach craft_print food_garment plant_ops assemblers': 'factory (0.74',
            'build_trades elec_trades drivers labourers refuse_other delivery lorry':
              'trades (0.84',
            'sales personal_serv fast_food cleaners shop_assist cashiers fastfood':
              'services (1.33',
            'health_pro health_assoc teachers care_personal protect primary_teach': 'care (1.19',
            'clerks_gen clerks_cust clerks_num clerks_other callcentre': 'office (1.18',
            'mgr_top mgr_admin mgr_prod mgr_hosp': 'executive (1.50',
            rest: 'knowledge (1.21',
          },
          ' times the average) is kept; how far this occupation lies above or below its group is taken from the United States.',
        ),
      },
    ),
    listOecdHealthRemun.of({ doctors: 2.4409, nurses: 1.1792 }, 2024),
  ),
  GMB: joined(
    listTeamLabourGroups.of(
      row(columns2)([
        1.1972, 1.1657, 0.7954, 0.8759, 1.0876, 1.0627, 0.8319, 0.858, 0.8394, 1.0624, 1.1528,
        0.8441, 0.6882, 0.7403, 0.8876, 0.9, 0.7568, 0.8418, 2.2397, 1.0417, 1.1905, 0.6769, 0.9243,
        1.0821, 1.0448, 1.1142, 0.9995, 1.6006, 1.9039, 1.4098, 1.1742, 1.2378, 1.1302, 1.1705,
        2.3253, 2.4997, 2.2192, 1.8581, 1.9502, 1.3447, 2.6312, 0.8327, 0.7331, 0.7228, 0.7264,
        0.9002, 1.0425, 1.1288,
      ]),
      2018,
      {
        at: 'pay_by_group of the country x US pay of the occupation relative to its group (BLS OEWS 2025)',
        note: words(
          "The country's pay for the group ",
          {
            'farm_market forest_fish subsistence farm_labour': 'farming (1.00',
            'metal_mach craft_print food_garment plant_ops assemblers': 'factory (0.94',
            'build_trades elec_trades drivers labourers refuse_other delivery lorry':
              'trades (0.94',
            'sales personal_serv fast_food cleaners shop_assist cashiers fastfood':
              'services (0.88',
            'health_pro health_assoc teachers care_personal protect primary_teach': 'care (1.19',
            'clerks_gen clerks_cust clerks_num clerks_other callcentre': 'office (1.06',
            'mgr_top mgr_admin mgr_prod mgr_hosp': 'executive (2.17',
            rest: 'knowledge (1.25',
          },
          ' times the average) is kept; how far this occupation lies above or below its group is taken from the United States.',
        ),
      },
    ),
    listOecdHealthRemun.of({ doctors: 2.7483, nurses: 1.3277 }, 2024),
  ),
  GNB: joined(
    listTeamLabourGroups.of(
      row(columns2)([
        1.4765, 1.4376, 0.981, 1.0803, 1.0426, 1.0187, 0.7975, 0.8225, 0.8047, 1.0088, 1.0947,
        0.8015, 0.6535, 0.703, 0.808, 0.8193, 0.6889, 0.7663, 2.3492, 1.0927, 1.2487, 0.71, 0.9695,
        1.5262, 1.4736, 1.5715, 1.4097, 1.6905, 2.0108, 1.4889, 1.2401, 1.3073, 1.1936, 1.2362,
        2.4985, 2.6859, 2.3845, 1.9964, 2.0596, 1.4202, 2.7789, 0.758, 0.6674, 0.658, 0.6898,
        0.8548, 1.4705, 1.184,
      ]),
      2022,
      {
        at: 'pay_by_group of the country x US pay of the occupation relative to its group (BLS OEWS 2025)',
        note: words(
          "The country's pay for the group ",
          {
            'farm_market forest_fish subsistence farm_labour': 'farming (1.03',
            'metal_mach craft_print food_garment plant_ops assemblers': 'factory (0.92',
            'build_trades elec_trades drivers labourers refuse_other delivery lorry':
              'trades (0.82',
            'sales personal_serv fast_food cleaners shop_assist cashiers fastfood':
              'services (0.81',
            'health_pro health_assoc teachers care_personal protect primary_teach': 'care (1.33',
            'clerks_gen clerks_cust clerks_num clerks_other callcentre': 'office (1.47',
            'mgr_top mgr_admin mgr_prod mgr_hosp': 'executive (2.36',
            rest: 'knowledge (1.34',
          },
          ' times the average) is kept; how far this occupation lies above or below its group is taken from the United States.',
        ),
      },
    ),
    listOecdHealthRemun.of({ doctors: 2.8826, nurses: 1.3926 }, 2024),
  ),
  GRC: listTeamLabourGroups.of(
    row(columns3)([
      0.7299, 0.7107, 0.534, 1.1401, 1.114, 0.872, 0.8994, 0.8799, 1.106, 1.2002, 0.8788, 0.7164,
      0.7707, 0.8746, 0.8868, 0.7457, 0.8294, 1.7925, 0.8337, 0.9528, 0.5418, 0.7398, 0.9369,
      0.9046, 0.9647, 0.8653, 1.3407, 1.5947, 1.1808, 0.9835, 1.0368, 0.9466, 0.9804, 2.2332,
      2.4007, 2.1313, 1.7844, 1.6334, 1.1263, 2.2038, 0.8205, 0.7224, 0.7122, 0.7563, 0.9371,
      0.9026, 0.9034,
    ]),
    2025,
    {
      note: words(
        "The country's pay for the group ",
        {
          'farm_market forest_fish farm_labour': 'farming (0.71',
          'metal_mach craft_print food_garment plant_ops assemblers': 'factory (0.99',
          'build_trades elec_trades drivers labourers refuse_other delivery lorry': 'trades (0.95',
          'sales personal_serv fast_food cleaners shop_assist cashiers fastfood': 'services (0.87',
          'health_pro health_assoc teachers care_personal protect primary_teach': 'care (1.10',
          'clerks_gen clerks_cust clerks_num clerks_other callcentre': 'office (0.93',
          'mgr_top mgr_admin mgr_prod mgr_hosp': 'executive (2.05',
          rest: 'knowledge (1.14',
        },
        ' times the average) is kept; how far this occupation lies above or below its group is taken from the United States.',
      ),
    },
  ),
  GTM: joined(
    listTeamLabourGroups.of(
      row(columns2)([
        0.8584, 0.8358, 0.5703, 0.6281, 1.0415, 1.0177, 0.7966, 0.8217, 0.8038, 1.0691, 1.1601,
        0.8494, 0.6925, 0.745, 0.936, 0.9491, 0.7981, 0.8877, 3.2559, 1.5144, 1.7307, 0.9841,
        1.3437, 1.4553, 1.4051, 1.4984, 1.3441, 2.3448, 2.7891, 2.0652, 1.7201, 1.8134, 1.6556,
        1.7147, 3.2299, 3.4721, 3.0825, 2.5809, 2.8569, 1.9698, 3.8545, 0.8781, 0.7731, 0.7622,
        0.731, 0.9058, 1.4021, 1.6409,
      ]),
      2025,
      {
        note: words(
          "The country's pay for the group ",
          {
            'farm_market forest_fish subsistence farm_labour': 'farming (0.69',
            'metal_mach craft_print food_garment plant_ops assemblers': 'factory (0.91',
            'build_trades elec_trades drivers labourers refuse_other delivery lorry':
              'trades (0.86',
            'sales personal_serv fast_food cleaners shop_assist cashiers fastfood':
              'services (0.92',
            'health_pro health_assoc teachers care_personal protect primary_teach': 'care (1.62',
            'clerks_gen clerks_cust clerks_num clerks_other callcentre': 'office (1.45',
            'mgr_top mgr_admin mgr_prod mgr_hosp': 'executive (3.06',
            rest: 'knowledge (1.85',
          },
          ' times the average) is kept; how far this occupation lies above or below its group is taken from the United States.',
        ),
      },
    ),
    listOecdHealthRemun.of({ doctors: 3.3385, nurses: 1.9301 }, 2024, {
      at: words(
        'median over ',
        {
          doctors: '3 measured countries (Upper-middle income) of pay of doctors',
          nurses: '37 measured countries (all income levels) of pay of nurses',
        },
        " divided by pay of the health professionals group x this country's health professionals pay",
      ),
    }),
  ),
  GUM: joined(
    listTeamLabourGroups.of(
      row(columns3)([
        0.7613, 0.7413, 0.557, 1.0079, 0.9849, 0.771, 0.7952, 0.7779, 0.9864, 1.0706, 0.7838, 0.639,
        0.6874, 0.6696, 0.6791, 0.5709, 0.6352, 1.8661, 0.8679, 0.9919, 0.564, 0.7701, 0.871,
        0.8409, 0.8968, 0.8045, 1.4616, 1.7386, 1.2874, 1.0722, 1.1304, 1.032, 1.0688, 1.8259,
        1.9628, 1.7426, 1.459, 1.7808, 1.2279, 2.4027, 0.6283, 0.5532, 0.5453, 0.6745, 0.8359,
        0.8391, 0.9405,
      ]),
      2025,
      {
        note: words(
          "The country's pay for the group ",
          {
            'farm_market forest_fish farm_labour': 'farming (0.70',
            'metal_mach craft_print food_garment plant_ops assemblers': 'factory (0.88',
            'build_trades elec_trades drivers labourers refuse_other delivery lorry':
              'trades (0.78',
            'sales personal_serv fast_food cleaners shop_assist cashiers fastfood':
              'services (0.66',
            'health_pro health_assoc teachers care_personal protect primary_teach': 'care (1.12',
            'clerks_gen clerks_cust clerks_num clerks_other callcentre': 'office (0.87',
            'mgr_top mgr_admin mgr_prod mgr_hosp': 'executive (1.81',
            rest: 'knowledge (1.22',
          },
          ' times the average) is kept; how far this occupation lies above or below its group is taken from the United States.',
        ),
      },
    ),
    listOecdHealthRemun.of({ doctors: 2.3357, nurses: 1.1321 }, 2024, {
      at: words(
        'median over ',
        {
          doctors: '31 measured countries (High income) of pay of doctors',
          nurses: '35 measured countries (High income) of pay of nurses',
        },
        " divided by pay of the health professionals group x this country's health professionals pay",
      ),
    }),
  ),
  GUY: joined(
    listTeamLabourGroups.of(
      row(columns2)([
        0.941, 0.9162, 0.6252, 0.6885, 1.3191, 1.2889, 1.009, 1.0407, 1.0181, 1.2517, 1.3583,
        0.9945, 0.8108, 0.8722, 0.7658, 0.7765, 0.6529, 0.7262, 1.906, 0.8865, 1.0131, 0.576,
        0.7866, 0.9503, 0.9176, 0.9785, 0.8778, 1.4925, 1.7752, 1.3145, 1.0948, 1.1542, 1.0538,
        1.0914, 1.8392, 1.9771, 1.7553, 1.4696, 1.8184, 1.2538, 2.4533, 0.7184, 0.6325, 0.6236,
        0.8559, 1.0605, 0.9156, 0.9606,
      ]),
      2024,
      {
        at: 'pay_by_group of the country x US pay of the occupation relative to its group (BLS OEWS 2025)',
        note: words(
          "The country's pay for the group ",
          {
            'farm_market forest_fish subsistence farm_labour': 'farming (0.85',
            'metal_mach craft_print food_garment plant_ops assemblers': 'factory (1.16',
            'build_trades elec_trades drivers labourers refuse_other delivery lorry':
              'trades (1.03',
            'sales personal_serv fast_food cleaners shop_assist cashiers fastfood':
              'services (0.76',
            'health_pro health_assoc teachers care_personal protect primary_teach': 'care (1.01',
            'clerks_gen clerks_cust clerks_num clerks_other callcentre': 'office (0.94',
            'mgr_top mgr_admin mgr_prod mgr_hosp': 'executive (1.79',
            rest: 'knowledge (1.19',
          },
          ' times the average) is kept; how far this occupation lies above or below its group is taken from the United States.',
        ),
      },
    ),
    listOecdHealthRemun.of({ doctors: 2.3857, nurses: 1.1563 }, 2024, {
      at: words(
        'median over ',
        {
          doctors: '31 measured countries (High income) of pay of doctors',
          nurses: '35 measured countries (High income) of pay of nurses',
        },
        " divided by pay of the health professionals group x this country's health professionals pay",
      ),
    }),
  ),
  HKG: joined(
    listTeamLabourGroups.of(
      row(columns3)([
        0.795, 0.774, 0.5816, 0.8708, 0.8509, 0.6661, 0.687, 0.6721, 0.655, 0.7108, 0.5204, 0.4243,
        0.4564, 0.5267, 0.534, 0.449, 0.4995, 2.0748, 0.965, 1.1029, 0.6271, 0.8563, 0.702, 0.6778,
        0.7228, 0.6484, 1.613, 1.9186, 1.4206, 1.1832, 1.2474, 1.1389, 1.1795, 2.0373, 2.19, 1.9443,
        1.6279, 1.9652, 1.355, 2.6515, 0.4941, 0.435, 0.4289, 0.4479, 0.555, 0.6763, 1.0457,
      ]),
      2016,
      {
        at: 'pay_by_group of the country x US pay of the occupation relative to its group (BLS OEWS 2025)',
        note: words(
          "The country's pay for the group ",
          {
            'farm_market forest_fish farm_labour': 'farming (0.73',
            'metal_mach craft_print food_garment plant_ops assemblers': 'factory (0.76',
            'build_trades elec_trades drivers labourers refuse_other delivery lorry':
              'trades (0.52',
            'sales personal_serv fast_food cleaners shop_assist cashiers fastfood':
              'services (0.52',
            'health_pro health_assoc teachers care_personal protect primary_teach': 'care (1.25',
            'clerks_gen clerks_cust clerks_num clerks_other callcentre': 'office (0.70',
            'mgr_top mgr_admin mgr_prod mgr_hosp': 'executive (2.02',
            rest: 'knowledge (1.35',
          },
          ' times the average) is kept; how far this occupation lies above or below its group is taken from the United States.',
        ),
      },
    ),
    listOecdHealthRemun.of({ doctors: 2.597, nurses: 1.2588 }, 2024, {
      at: words(
        'median over ',
        {
          doctors: '31 measured countries (High income) of pay of doctors',
          nurses: '35 measured countries (High income) of pay of nurses',
        },
        " divided by pay of the health professionals group x this country's health professionals pay",
      ),
    }),
  ),
  HND: joined(
    listTeamLabourGroups.of(
      row(columns3)([
        0.9162, 0.8921, 0.6703, 1.1989, 1.1714, 0.917, 0.9458, 0.9253, 0.9897, 1.074, 0.7863,
        0.6411, 0.6896, 0.8344, 0.846, 0.7114, 0.7913, 3.0988, 1.4413, 1.6472, 0.9366, 1.2789,
        1.4498, 1.3998, 1.4928, 1.3391, 2.3129, 2.7511, 2.0371, 1.6967, 1.7887, 1.6331, 1.6914,
        2.2828, 2.4539, 2.1786, 1.8241, 2.818, 1.943, 3.802, 0.7827, 0.6891, 0.6795, 0.6767, 0.8386,
        1.3968, 1.5617,
      ]),
      2025,
      {
        note: words(
          "The country's pay for the group ",
          {
            'farm_market forest_fish farm_labour': 'farming (0.75',
            'metal_mach craft_print food_garment plant_ops assemblers': 'factory (1.01',
            'build_trades elec_trades drivers labourers refuse_other delivery lorry':
              'trades (0.81',
            'sales personal_serv fast_food cleaners shop_assist cashiers fastfood':
              'services (0.82',
            'health_pro health_assoc teachers care_personal protect primary_teach': 'care (1.54',
            'clerks_gen clerks_cust clerks_num clerks_other callcentre': 'office (1.44',
            'mgr_top mgr_admin mgr_prod mgr_hosp': 'executive (2.11',
            rest: 'knowledge (1.81',
          },
          ' times the average) is kept; how far this occupation lies above or below its group is taken from the United States.',
        ),
      },
    ),
    listOecdHealthRemun.of({ doctors: 3.8025, nurses: 1.837 }, 2024),
  ),
  HRV: listTeamLabourGroups.of(
    row(columns3)([
      0.6868, 0.6687, 0.5025, 0.8368, 0.8176, 0.64, 0.6601, 0.6458, 0.8403, 0.9119, 0.6677, 0.5443,
      0.5856, 0.6846, 0.6942, 0.5837, 0.6493, 2.0749, 0.9651, 1.1029, 0.6271, 0.8563, 0.8695,
      0.8396, 0.8953, 0.8032, 1.5301, 1.8199, 1.3476, 1.1224, 1.1833, 1.0804, 1.1189, 1.8795,
      2.0204, 1.7937, 1.5018, 1.8642, 1.2854, 2.5152, 0.6423, 0.5655, 0.5575, 0.5746, 0.712, 0.8378,
      1.0457,
    ]),
    2025,
    {
      note: words(
        "The country's pay for the group ",
        {
          'farm_market forest_fish farm_labour': 'farming (0.62',
          'metal_mach craft_print food_garment plant_ops assemblers': 'factory (0.74',
          'build_trades elec_trades drivers labourers refuse_other delivery lorry': 'trades (0.72',
          'sales personal_serv fast_food cleaners shop_assist cashiers fastfood': 'services (0.68',
          'health_pro health_assoc teachers care_personal protect primary_teach': 'care (1.14',
          'clerks_gen clerks_cust clerks_num clerks_other callcentre': 'office (0.87',
          'mgr_top mgr_admin mgr_prod mgr_hosp': 'executive (1.75',
          rest: 'knowledge (1.27',
        },
        ' times the average) is kept; how far this occupation lies above or below its group is taken from the United States.',
      ),
    },
  ),
  HTI: joined(
    listTeamLabourGroups.of(
      row(columns2)([
        0.8919, 0.8684, 0.5926, 0.6526, 1.3231, 1.2928, 1.012, 1.0439, 1.0212, 1.2688, 1.3769,
        1.0081, 0.8219, 0.8842, 0.9357, 0.9487, 0.7978, 0.8873, 2.7333, 1.2713, 1.4529, 0.8261,
        1.128, 1.3464, 1.3, 1.3863, 1.2436, 1.9963, 2.3745, 1.7583, 1.4644, 1.5438, 1.4096, 1.4599,
        2.5161, 2.7048, 2.4013, 2.0105, 2.4322, 1.6771, 3.2816, 0.8778, 0.7728, 0.762, 0.8676,
        1.0751, 1.2972, 1.3775,
      ]),
      2025,
      {
        note: words(
          "The country's pay for the group ",
          {
            'farm_market forest_fish subsistence farm_labour': 'farming (0.82',
            'metal_mach craft_print food_garment plant_ops assemblers': 'factory (1.13',
            'build_trades elec_trades drivers labourers refuse_other delivery lorry':
              'trades (1.07',
            'sales personal_serv fast_food cleaners shop_assist cashiers fastfood':
              'services (0.93',
            'health_pro health_assoc teachers care_personal protect primary_teach': 'care (1.48',
            'clerks_gen clerks_cust clerks_num clerks_other callcentre': 'office (1.33',
            'mgr_top mgr_admin mgr_prod mgr_hosp': 'executive (2.38',
            rest: 'knowledge (1.60',
          },
          ' times the average) is kept; how far this occupation lies above or below its group is taken from the United States.',
        ),
      },
    ),
    listOecdHealthRemun.of({ doctors: 3.354, nurses: 1.6203 }, 2024),
  ),
  HUN: listTeamLabourGroups.of(
    row(columns3)([
      0.7251, 0.706, 0.5305, 1.0225, 0.9991, 0.7821, 0.8067, 0.7892, 0.94, 1.0201, 0.7469, 0.6089,
      0.6551, 0.714, 0.724, 0.6088, 0.6771, 2.1197, 0.9859, 1.1268, 0.6407, 0.8748, 0.8382, 0.8093,
      0.8631, 0.7742, 1.4538, 1.7292, 1.2804, 1.0664, 1.1243, 1.0265, 1.0631, 1.8586, 1.998, 1.7738,
      1.4851, 1.7712, 1.2213, 2.3897, 0.6698, 0.5898, 0.5815, 0.6428, 0.7965, 0.8076, 1.0683,
    ]),
    2025,
    {
      note: words(
        "The country's pay for the group ",
        {
          'farm_market forest_fish farm_labour': 'farming (0.66',
          'metal_mach craft_print food_garment plant_ops assemblers': 'factory (0.88',
          'build_trades elec_trades drivers labourers refuse_other delivery lorry': 'trades (0.80',
          'sales personal_serv fast_food cleaners shop_assist cashiers fastfood': 'services (0.70',
          'health_pro health_assoc teachers care_personal protect primary_teach': 'care (1.11',
          'clerks_gen clerks_cust clerks_num clerks_other callcentre': 'office (0.84',
          'mgr_top mgr_admin mgr_prod mgr_hosp': 'executive (1.77',
          rest: 'knowledge (1.21',
        },
        ' times the average) is kept; how far this occupation lies above or below its group is taken from the United States.',
      ),
    },
  ),
  IDN: joined(
    listTeamLabourGroups.of(
      row(columns2)([
        0.7945, 0.7735, 0.5278, 0.5813, 1.2575, 1.2288, 0.9619, 0.9921, 0.9706, 1.2133, 1.3166,
        0.964, 0.7859, 0.8455, 0.9209, 0.9337, 0.7852, 0.8733, 2.4956, 1.1607, 1.3265, 0.7543,
        1.0299, 1.3991, 1.3508, 1.4406, 1.2923, 2.0975, 2.4949, 1.8474, 1.5387, 1.6221, 1.481,
        1.5339, 3.2446, 3.4879, 3.0965, 2.5926, 2.5555, 1.7621, 3.4479, 0.8639, 0.7606, 0.7499,
        0.8296, 1.028, 1.348, 1.2577,
      ]),
      2024,
      {
        at: 'pay_by_group of the country x US pay of the occupation relative to its group (BLS OEWS 2025)',
        note: words(
          "The country's pay for the group ",
          {
            'farm_market forest_fish subsistence farm_labour': 'farming (0.71',
            'metal_mach craft_print food_garment plant_ops assemblers': 'factory (1.04',
            'build_trades elec_trades drivers labourers refuse_other delivery lorry':
              'trades (0.92',
            'sales personal_serv fast_food cleaners shop_assist cashiers fastfood':
              'services (0.91',
            'health_pro health_assoc teachers care_personal protect primary_teach': 'care (1.35',
            'clerks_gen clerks_cust clerks_num clerks_other callcentre': 'office (1.38',
            'mgr_top mgr_admin mgr_prod mgr_hosp': 'executive (3.01',
            rest: 'knowledge (1.66',
          },
          ' times the average) is kept; how far this occupation lies above or below its group is taken from the United States.',
        ),
      },
    ),
    listOecdHealthRemun.of({ doctors: 2.5589, nurses: 1.4794 }, 2024, {
      at: words(
        'median over ',
        {
          doctors: '3 measured countries (Upper-middle income) of pay of doctors',
          nurses: '37 measured countries (all income levels) of pay of nurses',
        },
        " divided by pay of the health professionals group x this country's health professionals pay",
      ),
    }),
  ),
  IND: joined(
    listTeamLabourGroups.of(
      row(columns2)([
        0.8366, 0.8145, 0.5558, 0.6121, 1.1664, 1.1397, 0.8922, 0.9202, 0.9003, 1.0736, 1.165,
        0.853, 0.6954, 0.7481, 0.8801, 0.8924, 0.7504, 0.8347, 3.3389, 1.553, 1.7748, 1.0091, 1.378,
        1.4443, 1.3945, 1.4872, 1.3341, 2.2722, 2.7026, 2.0012, 1.6668, 1.7572, 1.6043, 1.6616,
        3.0316, 3.2589, 2.8932, 2.4224, 2.7683, 1.9088, 3.7351, 0.8257, 0.727, 0.7167, 0.7341,
        0.9097, 1.3916, 1.6828,
      ]),
      2025,
      {
        note: words(
          "The country's pay for the group ",
          {
            'farm_market forest_fish subsistence farm_labour': 'farming (0.77',
            'metal_mach craft_print food_garment plant_ops assemblers': 'factory (0.99',
            'build_trades elec_trades drivers labourers refuse_other delivery lorry':
              'trades (0.82',
            'sales personal_serv fast_food cleaners shop_assist cashiers fastfood':
              'services (0.87',
            'health_pro health_assoc teachers care_personal protect primary_teach': 'care (1.80',
            'clerks_gen clerks_cust clerks_num clerks_other callcentre': 'office (1.42',
            'mgr_top mgr_admin mgr_prod mgr_hosp': 'executive (2.96',
            rest: 'knowledge (1.95',
          },
          ' times the average) is kept; how far this occupation lies above or below its group is taken from the United States.',
        ),
      },
    ),
    listOecdHealthRemun.of({ doctors: 4.0971, nurses: 1.9793 }, 2024),
  ),
  IRL: listTeamLabourGroups.of(
    row(columns3)([
      0.6243, 0.6079, 0.4568, 0.9405, 0.919, 0.7194, 0.742, 0.7259, 0.8517, 0.9242, 0.6767, 0.5517,
      0.5935, 0.5693, 0.5773, 0.4854, 0.5399, 1.7945, 0.8347, 0.9539, 0.5424, 0.7406, 0.798, 0.7705,
      0.8217, 0.7371, 1.431, 1.702, 1.2603, 1.0497, 1.1066, 1.0104, 1.0464, 1.6357, 1.7584, 1.5611,
      1.307, 1.7434, 1.2021, 2.3522, 0.5341, 0.4702, 0.4636, 0.5824, 0.7216, 0.7688, 0.9044,
    ]),
    2025,
    {
      note: words(
        "The country's pay for the group ",
        {
          'farm_market forest_fish farm_labour': 'farming (0.59',
          'metal_mach craft_print food_garment plant_ops assemblers': 'factory (0.81',
          'build_trades elec_trades drivers labourers refuse_other delivery lorry': 'trades (0.72',
          'sales personal_serv fast_food cleaners shop_assist cashiers fastfood': 'services (0.55',
          'health_pro health_assoc teachers care_personal protect primary_teach': 'care (1.07',
          'clerks_gen clerks_cust clerks_num clerks_other callcentre': 'office (0.78',
          'mgr_top mgr_admin mgr_prod mgr_hosp': 'executive (1.53',
          rest: 'knowledge (1.25',
        },
        ' times the average) is kept; how far this occupation lies above or below its group is taken from the United States.',
      ),
    },
  ),
  IRN: joined(
    listTeamLabourGroups.of(
      row(columns2)([
        0.7427, 0.7231, 0.4935, 0.5434, 1.0835, 1.0587, 0.8288, 0.8548, 0.8363, 1.0744, 1.1659,
        0.8537, 0.696, 0.7487, 0.8283, 0.8398, 0.7062, 0.7855, 2.3386, 1.0877, 1.2431, 0.7068,
        0.9651, 1.0322, 0.9967, 1.0629, 0.9534, 1.6887, 2.0086, 1.4873, 1.2388, 1.3059, 1.1924,
        1.2349, 2.23, 2.3972, 2.1282, 1.7819, 2.0575, 1.4186, 2.7759, 0.777, 0.6841, 0.6745, 0.7347,
        0.9104, 0.9945, 1.1786,
      ]),
      2025,
      {
        note: words(
          "The country's pay for the group ",
          {
            'farm_market forest_fish subsistence farm_labour': 'farming (0.70',
            'metal_mach craft_print food_garment plant_ops assemblers': 'factory (0.95',
            'build_trades elec_trades drivers labourers refuse_other delivery lorry':
              'trades (0.87',
            'sales personal_serv fast_food cleaners shop_assist cashiers fastfood':
              'services (0.83',
            'health_pro health_assoc teachers care_personal protect primary_teach': 'care (1.36',
            'clerks_gen clerks_cust clerks_num clerks_other callcentre': 'office (1.02',
            'mgr_top mgr_admin mgr_prod mgr_hosp': 'executive (2.13',
            rest: 'knowledge (1.40',
          },
          ' times the average) is kept; how far this occupation lies above or below its group is taken from the United States.',
        ),
      },
    ),
    listOecdHealthRemun.of({ doctors: 2.398, nurses: 1.3863 }, 2024, {
      at: words(
        'median over ',
        {
          doctors: '3 measured countries (Upper-middle income) of pay of doctors',
          nurses: '37 measured countries (all income levels) of pay of nurses',
        },
        " divided by pay of the health professionals group x this country's health professionals pay",
      ),
    }),
  ),
  IRQ: joined(
    listTeamLabourGroups.of(
      row(columns2)([
        0.7545, 0.7346, 0.5013, 0.552, 1.0533, 1.0292, 0.8056, 0.831, 0.8129, 0.937, 1.0169, 0.7445,
        0.607, 0.653, 0.7565, 0.7671, 0.645, 0.7174, 2.4781, 1.1526, 1.3173, 0.749, 1.0227, 0.9995,
        0.965, 1.0291, 0.9232, 1.7102, 2.0341, 1.5062, 1.2545, 1.3225, 1.2075, 1.2506, 2.1714,
        2.3342, 2.0723, 1.7351, 2.0836, 1.4367, 2.8112, 0.7097, 0.6249, 0.6161, 0.6408, 0.794,
        0.963, 1.2489,
      ]),
      2025,
      {
        note: words(
          "The country's pay for the group ",
          {
            'farm_market forest_fish subsistence farm_labour': 'farming (0.68',
            'metal_mach craft_print food_garment plant_ops assemblers': 'factory (0.93',
            'build_trades elec_trades drivers labourers refuse_other delivery lorry':
              'trades (0.84',
            'sales personal_serv fast_food cleaners shop_assist cashiers fastfood':
              'services (0.75',
            'health_pro health_assoc teachers care_personal protect primary_teach': 'care (1.29',
            'clerks_gen clerks_cust clerks_num clerks_other callcentre': 'office (0.99',
            'mgr_top mgr_admin mgr_prod mgr_hosp': 'executive (2.13',
            rest: 'knowledge (1.42',
          },
          ' times the average) is kept; how far this occupation lies above or below its group is taken from the United States.',
        ),
      },
    ),
    listOecdHealthRemun.of({ doctors: 2.541, nurses: 1.469 }, 2024, {
      at: words(
        'median over ',
        {
          doctors: '3 measured countries (Upper-middle income) of pay of doctors',
          nurses: '37 measured countries (all income levels) of pay of nurses',
        },
        " divided by pay of the health professionals group x this country's health professionals pay",
      ),
    }),
  ),
  ISL: listTeamLabourGroups.of(
    row(columns7)([
      1.5675, 1.5262, 1.1468, 1.0264, 1.0029, 0.785, 0.8097, 0.976, 1.0591, 0.7755, 0.6322, 0.6801,
      0.652, 0.6611, 0.5559, 0.6183, 1.7712, 0.8238, 0.9415, 0.5353, 0.731, 0.8663, 0.8364, 0.892,
      0.8001, 1.2792, 1.5215, 1.1267, 0.9384, 0.9893, 0.9032, 0.9355, 1.4925, 1.6044, 1.4244,
      1.1926, 1.5585, 1.0746, 2.1028, 0.6117, 0.5385, 0.531, 0.6674, 0.827, 0.8346, 0.8927,
    ]),
    2020,
    {
      at: 'pay_by_group of the country x US pay of the occupation relative to its group (BLS OEWS 2025)',
      note: words(
        "The country's pay for the group ",
        {
          'farm_market forest_fish farm_labour': 'farming (1.49',
          'metal_mach craft_print food_garment plant_ops': 'factory (0.92',
          'build_trades elec_trades drivers labourers refuse_other delivery lorry': 'trades (0.85',
          'sales personal_serv fast_food cleaners shop_assist cashiers fastfood': 'services (0.65',
          'health_pro health_assoc teachers care_personal protect primary_teach': 'care (0.95',
          'clerks_gen clerks_cust clerks_num clerks_other callcentre': 'office (0.85',
          'mgr_top mgr_admin mgr_prod mgr_hosp': 'executive (1.47',
          rest: 'knowledge (1.07',
        },
        ' times the average) is kept; how far this occupation lies above or below its group is taken from the United States.',
      ),
    },
  ),
  ISR: listTeamLabourGroups.of(
    row(columns3)([
      0.7589, 0.7389, 0.5552, 0.9321, 0.9108, 0.7129, 0.7354, 0.7194, 0.8596, 0.9328, 0.683, 0.5568,
      0.599, 0.51, 0.5172, 0.4349, 0.4837, 1.8701, 0.8698, 0.9941, 0.5652, 0.7718, 0.6485, 0.6262,
      0.6678, 0.599, 1.4203, 1.6894, 1.2509, 1.0419, 1.0984, 1.0028, 1.0386, 1.8611, 2.0006, 1.7762,
      1.4871, 1.7304, 1.1932, 2.3347, 0.4785, 0.4213, 0.4154, 0.5878, 0.7283, 0.6248, 0.9425,
    ]),
    2021,
    {
      at: 'pay_by_group of the country x US pay of the occupation relative to its group (BLS OEWS 2025)',
      note: words(
        "The country's pay for the group ",
        {
          'farm_market forest_fish farm_labour': 'farming (0.72',
          'metal_mach craft_print food_garment plant_ops assemblers': 'factory (0.82',
          'build_trades elec_trades drivers labourers refuse_other delivery lorry': 'trades (0.73',
          'sales personal_serv fast_food cleaners shop_assist cashiers fastfood': 'services (0.50',
          'health_pro health_assoc teachers care_personal protect primary_teach': 'care (1.08',
          'clerks_gen clerks_cust clerks_num clerks_other callcentre': 'office (0.65',
          'mgr_top mgr_admin mgr_prod mgr_hosp': 'executive (1.79',
          rest: 'knowledge (1.20',
        },
        ' times the average) is kept; how far this occupation lies above or below its group is taken from the United States.',
      ),
    },
  ),
  ITA: listTeamLabourGroups.of(
    row(columns3)([
      0.6619, 0.6445, 0.4843, 0.9829, 0.9604, 0.7518, 0.7754, 0.7586, 0.9077, 0.985, 0.7212, 0.588,
      0.6325, 0.6798, 0.6893, 0.5796, 0.6447, 2.0776, 0.9663, 1.1044, 0.6279, 0.8574, 0.9577,
      0.9247, 0.9861, 0.8846, 1.4733, 1.7525, 1.2977, 1.0808, 1.1394, 1.0403, 1.0774, 3.214, 3.455,
      3.0674, 2.5682, 1.7951, 1.2377, 2.4219, 0.6377, 0.5615, 0.5536, 0.6207, 0.7691, 0.9227,
      1.0471,
    ]),
    2025,
    {
      note: words(
        "The country's pay for the group ",
        {
          'farm_market forest_fish farm_labour': 'farming (0.59',
          'metal_mach craft_print food_garment plant_ops assemblers': 'factory (0.86',
          'build_trades elec_trades drivers labourers refuse_other delivery lorry': 'trades (0.78',
          'sales personal_serv fast_food cleaners shop_assist cashiers fastfood': 'services (0.67',
          'health_pro health_assoc teachers care_personal protect primary_teach': 'care (1.05',
          'clerks_gen clerks_cust clerks_num clerks_other callcentre': 'office (0.95',
          'mgr_top mgr_admin mgr_prod mgr_hosp': 'executive (2.88',
          rest: 'knowledge (1.18',
        },
        ' times the average) is kept; how far this occupation lies above or below its group is taken from the United States.',
      ),
    },
  ),
  JAM: joined(
    listTeamLabourGroups.of(
      row(columns2)([
        0.6669, 0.6494, 0.4431, 0.488, 0.777, 0.7593, 0.5944, 0.613, 0.5997, 0.7373, 0.8001, 0.5858,
        0.4776, 0.5138, 0.6556, 0.6647, 0.559, 0.6217, 2.7998, 1.3022, 1.4883, 0.8462, 1.1555,
        0.911, 0.8796, 0.938, 0.8414, 2.1335, 2.5377, 1.8791, 1.5651, 1.6499, 1.5064, 1.5602, 3.151,
        3.3872, 3.0072, 2.5178, 2.5994, 1.7923, 3.5071, 0.615, 0.5415, 0.5339, 0.5042, 0.6247,
        0.8777, 1.4111,
      ]),
      2014,
      {
        at: 'pay_by_group of the country x US pay of the occupation relative to its group (BLS OEWS 2025)',
        note: words(
          "The country's pay for the group ",
          {
            'farm_market forest_fish subsistence farm_labour': 'farming (0.65',
            'metal_mach craft_print food_garment plant_ops assemblers': 'factory (0.69',
            'build_trades elec_trades drivers labourers refuse_other delivery lorry':
              'trades (0.62',
            'sales personal_serv fast_food cleaners shop_assist cashiers fastfood':
              'services (0.65',
            'health_pro health_assoc teachers care_personal protect primary_teach': 'care (1.38',
            'clerks_gen clerks_cust clerks_num clerks_other callcentre': 'office (0.89',
            'mgr_top mgr_admin mgr_prod mgr_hosp': 'executive (2.79',
            rest: 'knowledge (1.71',
          },
          ' times the average) is kept; how far this occupation lies above or below its group is taken from the United States.',
        ),
      },
    ),
    listOecdHealthRemun.of({ doctors: 2.8709, nurses: 1.6597 }, 2024, {
      at: words(
        'median over ',
        {
          doctors: '3 measured countries (Upper-middle income) of pay of doctors',
          nurses: '37 measured countries (all income levels) of pay of nurses',
        },
        " divided by pay of the health professionals group x this country's health professionals pay",
      ),
    }),
  ),
  JOR: joined(
    listTeamLabourGroups.of(
      row(columns12)([
        1.0682, 0.7097, 0.7815, 1.0958, 1.0708, 0.8382, 0.8646, 1.0569, 1.1469, 0.8398, 0.6846,
        0.7365, 0.8663, 0.8784, 0.7387, 0.8216, 2.1256, 0.9886, 1.1299, 0.6424, 0.8772, 1.1333,
        1.0943, 1.167, 1.0468, 1.5061, 1.7914, 1.3265, 1.1048, 1.1647, 1.0634, 1.1014, 1.8237,
        1.9604, 1.7405, 1.835, 1.2652, 2.4757, 0.8127, 0.7156, 0.7055, 0.7227, 0.8955, 1.0919,
        1.0713,
      ]),
      2025,
      {
        note: words(
          "The country's pay for the group ",
          {
            'farm_market subsistence farm_labour': 'farming (0.96',
            'metal_mach craft_print food_garment plant_ops': 'factory (0.95',
            'build_trades elec_trades drivers labourers refuse_other delivery lorry':
              'trades (0.91',
            'sales personal_serv fast_food cleaners shop_assist cashiers fastfood':
              'services (0.86',
            'health_pro health_assoc teachers care_personal protect primary_teach': 'care (1.10',
            'clerks_gen clerks_cust clerks_num clerks_other callcentre': 'office (1.13',
            'mgr_top mgr_admin mgr_prod': 'executive (1.77',
            rest: 'knowledge (1.31',
          },
          ' times the average) is kept; how far this occupation lies above or below its group is taken from the United States.',
        ),
      },
    ),
    listOecdHealthRemun.of({ doctors: 2.1795, nurses: 1.2601 }, 2024, {
      at: words(
        'median over ',
        {
          doctors: '3 measured countries (Upper-middle income) of pay of doctors',
          nurses: '37 measured countries (all income levels) of pay of nurses',
        },
        " divided by pay of the health professionals group x this country's health professionals pay",
      ),
    }),
  ),
  JPN: joined(
    listTeamLabourGroups.of(
      row(columns13)([
        0.763, 1.1006, 1.0754, 0.8418, 0.8495, 0.9669, 0.7884, 0.8481, 0.7142, 0.7241, 0.6772,
        1.922, 1.0216, 0.5809, 0.7932, 0.9495, 0.9777, 0.877, 1.5309, 1.123, 1.9699, 1.8652, 1.2861,
        2.5166, 0.6699, 0.5898, 0.5815, 0.8322, 1.0312, 0.9148, 0.9687,
      ]),
      2025,
      {
        note: words(
          "The country's pay for the group ",
          {
            farm_market: 'farming (0.76',
            'metal_mach craft_print food_garment assemblers': 'factory (0.95',
            'drivers labourers refuse_other delivery lorry': 'trades (0.84',
            'health_pro teachers care_personal protect primary_teach': 'care (1.22',
            'clerks_gen clerks_num clerks_other callcentre': 'office (0.94',
            'sci_eng legal_culture software accountants lawyers': 'knowledge (1.33',
            mgr_admin: 'executive (1.97',
            rest: 'services (0.71',
          },
          ' times the average) is kept; how far this occupation lies above or below its group is taken from the United States.',
        ),
      },
    ),
    listOecdHealthRemun.of({ doctors: 2.4057 }, 2024, {
      at: "median over 31 measured countries (High income) of pay of doctors divided by pay of the health professionals group x this country's health professionals pay",
    }),
  ),
  KAZ: joined(
    listTeamLabourGroups.of(
      row(columns2)([
        0.7985, 0.7775, 0.5305, 0.5842, 1.4674, 1.4338, 1.1224, 1.1577, 1.1326, 1.0162, 1.1027,
        0.8074, 0.6582, 0.7081, 0.6582, 0.6674, 0.5612, 0.6242, 1.9446, 0.9044, 1.0336, 0.5877,
        0.8025, 1.0254, 0.99, 1.0558, 0.9471, 1.3803, 1.6418, 1.2157, 1.0126, 1.0675, 0.9746,
        1.0094, 2.5621, 2.7542, 2.4452, 2.0472, 1.6818, 1.1596, 2.269, 0.6175, 0.5437, 0.536,
        0.6949, 0.861, 0.9879, 0.98,
      ]),
      2017,
      {
        at: 'pay_by_group of the country x US pay of the occupation relative to its group (BLS OEWS 2025)',
        note: words(
          "The country's pay for the group ",
          {
            'farm_market forest_fish subsistence farm_labour': 'farming (0.72',
            'metal_mach craft_print food_garment plant_ops assemblers': 'factory (1.26',
            'build_trades elec_trades drivers labourers refuse_other delivery lorry':
              'trades (0.86',
            'sales personal_serv fast_food cleaners shop_assist cashiers fastfood':
              'services (0.65',
            'health_pro health_assoc teachers care_personal protect primary_teach': 'care (1.08',
            'clerks_gen clerks_cust clerks_num clerks_other callcentre': 'office (1.02',
            'mgr_top mgr_admin mgr_prod mgr_hosp': 'executive (2.33',
            rest: 'knowledge (1.15',
          },
          ' times the average) is kept; how far this occupation lies above or below its group is taken from the United States.',
        ),
      },
    ),
    listOecdHealthRemun.of({ doctors: 1.994, nurses: 1.1528 }, 2024, {
      at: words(
        'median over ',
        {
          doctors: '3 measured countries (Upper-middle income) of pay of doctors',
          nurses: '37 measured countries (all income levels) of pay of nurses',
        },
        " divided by pay of the health professionals group x this country's health professionals pay",
      ),
    }),
  ),
  KEN: joined(
    listTeamLabourGroups.of(
      row(columns14)([
        0.3852, 0.3751, 0.2818, 0.9, 0.8794, 0.71, 0.6946, 0.811, 0.8801, 0.6444, 0.5253, 0.6652,
        0.6744, 0.6308, 3.7526, 1.7454, 1.9947, 1.9383, 1.8715, 2.5975, 2.2878, 1.9054, 2.0088,
        4.5521, 4.8935, 4.3444, 3.1647, 2.1821, 4.2698, 0.624, 0.5494, 0.5417, 0.5546, 0.6872,
        1.8675, 1.8912,
      ]),
      2019,
      {
        at: 'pay_by_group of the country x US pay of the occupation relative to its group (BLS OEWS 2025)',
        note: words(
          "The country's pay for the group ",
          {
            'farm_market forest_fish farm_labour': 'farming (0.34',
            'metal_mach craft_print plant_ops assemblers': 'factory (0.81',
            'build_trades elec_trades drivers labourers delivery lorry': 'trades (0.69',
            'sales personal_serv cleaners shop_assist cashiers fastfood': 'services (0.65',
            'health_pro health_assoc teachers primary_teach': 'care (2.35',
            'clerks_gen clerks_cust callcentre': 'office (1.92',
            'mgr_top mgr_admin mgr_prod': 'executive (4.43',
            rest: 'knowledge (2.16',
          },
          ' times the average) is kept; how far this occupation lies above or below its group is taken from the United States.',
        ),
      },
    ),
    listOecdHealthRemun.of({ doctors: 4.6047, nurses: 2.2246 }, 2024),
  ),
  KGZ: joined(
    listTeamLabourGroups.of(
      row(columns2)([
        0.7461, 0.7265, 0.4957, 0.5459, 1.1732, 1.1463, 0.8973, 0.9256, 0.9055, 1.1055, 1.1996,
        0.8783, 0.7161, 0.7703, 0.8148, 0.8262, 0.6948, 0.7728, 2.4147, 1.1231, 1.2835, 0.7298,
        0.9965, 1.1763, 1.1358, 1.2112, 1.0865, 1.7032, 2.0258, 1.5001, 1.2494, 1.3171, 1.2026,
        1.2455, 2.1412, 2.3018, 2.0435, 1.7109, 2.0751, 1.4308, 2.7997, 0.7644, 0.673, 0.6636,
        0.7559, 0.9367, 1.1334, 1.2169,
      ]),
      2025,
      {
        note: words(
          "The country's pay for the group ",
          {
            'farm_market forest_fish subsistence farm_labour': 'farming (0.71',
            'metal_mach craft_print food_garment plant_ops assemblers': 'factory (0.98',
            'build_trades elec_trades drivers labourers refuse_other delivery lorry':
              'trades (0.93',
            'sales personal_serv fast_food cleaners shop_assist cashiers fastfood':
              'services (0.81',
            'health_pro health_assoc teachers care_personal protect primary_teach': 'care (1.28',
            'clerks_gen clerks_cust clerks_num clerks_other callcentre': 'office (1.15',
            'mgr_top mgr_admin mgr_prod mgr_hosp': 'executive (2.06',
            rest: 'knowledge (1.39',
          },
          ' times the average) is kept; how far this occupation lies above or below its group is taken from the United States.',
        ),
      },
    ),
    listOecdHealthRemun.of({ doctors: 2.963, nurses: 1.4314 }, 2024),
  ),
  KHM: joined(
    listTeamLabourGroups.of(
      row(columns2)([
        1.173, 1.1421, 0.7794, 0.8582, 1.1927, 1.1654, 0.9123, 0.941, 0.9205, 1.0484, 1.1377, 0.833,
        0.6791, 0.7305, 0.8778, 0.8901, 0.7484, 0.8325, 2.3645, 1.0998, 1.2569, 0.7146, 0.9758,
        1.3079, 1.2628, 1.3467, 1.208, 1.8767, 2.2322, 1.6529, 1.3767, 1.4513, 1.3251, 1.3724,
        1.2244, 1.3162, 1.1685, 0.9784, 2.2865, 1.5765, 3.0849, 0.8235, 0.725, 0.7148, 0.7169,
        0.8883, 1.2601, 1.1917,
      ]),
      2025,
      {
        note: words(
          "The country's pay for the group ",
          {
            'farm_market forest_fish subsistence farm_labour': 'farming (1.01',
            'metal_mach craft_print food_garment plant_ops assemblers': 'factory (0.98',
            'build_trades elec_trades drivers labourers refuse_other delivery lorry':
              'trades (0.89',
            'sales personal_serv fast_food cleaners shop_assist cashiers fastfood':
              'services (0.87',
            'health_pro health_assoc teachers care_personal protect primary_teach': 'care (1.29',
            'clerks_gen clerks_cust clerks_num clerks_other callcentre': 'office (1.29',
            'mgr_top mgr_admin mgr_prod mgr_hosp': 'executive (1.20',
            rest: 'knowledge (1.45',
          },
          ' times the average) is kept; how far this occupation lies above or below its group is taken from the United States.',
        ),
      },
    ),
    listOecdHealthRemun.of({ doctors: 2.9014, nurses: 1.4017 }, 2024),
  ),
  KOR: listTeamLabourGroups.of(
    row(columns3)([
      0.7644, 0.7444, 0.5593, 1.0802, 1.0556, 0.8263, 0.8523, 0.8338, 1.0056, 1.0911, 0.7989,
      0.6513, 0.7007, 0.6887, 0.6983, 0.5872, 0.6531, 1.6792, 0.781, 0.8926, 0.5075, 0.693, 1.1569,
      1.1171, 1.1912, 1.0686, 1.4032, 1.669, 1.2359, 1.0293, 1.0851, 0.9907, 1.0261, 3.0263, 3.2531,
      2.8882, 2.4181, 1.7096, 1.1788, 2.3066, 0.646, 0.5688, 0.5608, 0.6877, 0.852, 1.1147, 0.8463,
    ]),
    2025,
    {
      note: words(
        "The country's pay for the group ",
        {
          'farm_market forest_fish farm_labour': 'farming (0.70',
          'metal_mach craft_print food_garment plant_ops assemblers': 'factory (0.94',
          'build_trades elec_trades drivers labourers refuse_other delivery lorry': 'trades (0.79',
          'sales personal_serv fast_food cleaners shop_assist cashiers fastfood': 'services (0.68',
          'health_pro health_assoc teachers care_personal protect primary_teach': 'care (1.01',
          'clerks_gen clerks_cust clerks_num clerks_other callcentre': 'office (1.15',
          'mgr_top mgr_admin mgr_prod mgr_hosp': 'executive (3.00',
          rest: 'knowledge (1.17',
        },
        ' times the average) is kept; how far this occupation lies above or below its group is taken from the United States.',
      ),
    },
  ),
  KWT: joined(
    listTeamLabourGroups.of(
      row(columns3)([
        0.3998, 0.3892, 0.2925, 0.5011, 0.4896, 0.3833, 0.3953, 0.3867, 0.5115, 0.555, 0.4064,
        0.3313, 0.3564, 0.5242, 0.5315, 0.447, 0.4971, 2.935, 1.365, 1.5602, 0.8871, 1.2113, 1.3077,
        1.2626, 1.3465, 1.2078, 2.4256, 2.8851, 2.1363, 1.7794, 1.8759, 1.7127, 1.7739, 3.8561,
        4.1452, 3.6802, 3.0812, 2.9553, 2.0377, 3.9872, 0.4917, 0.4329, 0.4269, 0.3497, 0.4334,
        1.26, 1.4792,
      ]),
      2025,
      {
        note: words(
          "The country's pay for the group ",
          {
            'farm_market forest_fish farm_labour': 'farming (0.37',
            'metal_mach craft_print food_garment plant_ops assemblers': 'factory (0.44',
            'build_trades elec_trades drivers labourers refuse_other delivery lorry':
              'trades (0.43',
            'sales personal_serv fast_food cleaners shop_assist cashiers fastfood':
              'services (0.52',
            'health_pro health_assoc teachers care_personal protect primary_teach': 'care (1.70',
            'clerks_gen clerks_cust clerks_num clerks_other callcentre': 'office (1.30',
            'mgr_top mgr_admin mgr_prod mgr_hosp': 'executive (3.71',
            rest: 'knowledge (2.04',
          },
          ' times the average) is kept; how far this occupation lies above or below its group is taken from the United States.',
        ),
      },
    ),
    listOecdHealthRemun.of({ doctors: 3.6737, nurses: 1.7806 }, 2024, {
      at: words(
        'median over ',
        {
          doctors: '31 measured countries (High income) of pay of doctors',
          nurses: '35 measured countries (High income) of pay of nurses',
        },
        " divided by pay of the health professionals group x this country's health professionals pay",
      ),
    }),
  ),
  LAO: joined(
    listTeamLabourGroups.of(
      row(columns15)([
        1.2032, 1.1715, 0.7994, 0.8803, 1.163, 1.1364, 0.8896, 0.9176, 1.7623, 1.2903, 1.052,
        0.7962, 0.8073, 1.6486, 0.8763, 0.6804, 1.1181, 1.1513, 1.442, 1.2701, 1.0578, 1.0182,
        1.1376, 1.0856, 1.7569, 1.2114, 2.3704, 0.7469, 0.6576, 0.6484, 1.1105, 1.376, 1.0773,
        0.8308,
      ]),
      2022,
      {
        at: 'pay_by_group of the country x US pay of the occupation relative to its group (BLS OEWS 2025)',
        note: words(
          "The country's pay for the group ",
          {
            'farm_market forest_fish subsistence farm_labour': 'farming (1.02',
            'metal_mach craft_print food_garment plant_ops': 'factory (1.02',
            'elec_trades drivers labourers delivery lorry': 'trades (1.12',
            'sales personal_serv shop_assist cashiers fastfood': 'services (0.80',
            'health_pro teachers protect primary_teach': 'care (0.90',
            'clerks_gen clerks_num callcentre': 'office (1.15',
            'mgr_top mgr_prod': 'executive (1.13',
            rest: 'knowledge (1.03',
          },
          ' times the average) is kept; how far this occupation lies above or below its group is taken from the United States.',
        ),
      },
    ),
    listOecdHealthRemun.of({ doctors: 2.023, nurses: 0.9773 }, 2024),
  ),
  LBN: joined(
    listTeamLabourGroups.of(
      row(columns3)([
        0.6063, 0.5903, 0.4436, 0.8543, 0.8347, 0.6534, 0.674, 0.6593, 0.8485, 0.9207, 0.6742,
        0.5496, 0.5912, 0.7549, 0.7654, 0.6436, 0.7159, 2.1942, 1.0205, 1.1663, 0.6632, 0.9055,
        1.1185, 1.08, 1.1517, 1.0331, 1.6007, 1.9039, 1.4098, 1.1742, 1.2379, 1.1302, 1.1705,
        2.4574, 2.6417, 2.3453, 1.9636, 1.9502, 1.3447, 2.6312, 0.7082, 0.6235, 0.6147, 0.5802,
        0.7189, 1.0777, 1.1058,
      ]),
      2019,
      {
        at: 'pay_by_group of the country x US pay of the occupation relative to its group (BLS OEWS 2025)',
        note: words(
          "The country's pay for the group ",
          {
            'farm_market forest_fish farm_labour': 'farming (0.55',
            'metal_mach craft_print food_garment plant_ops assemblers': 'factory (0.75',
            'build_trades elec_trades drivers labourers refuse_other delivery lorry':
              'trades (0.72',
            'sales personal_serv fast_food cleaners shop_assist cashiers fastfood':
              'services (0.74',
            'health_pro health_assoc teachers care_personal protect primary_teach': 'care (1.22',
            'clerks_gen clerks_cust clerks_num clerks_other callcentre': 'office (1.10',
            'mgr_top mgr_admin mgr_prod mgr_hosp': 'executive (2.19',
            rest: 'knowledge (1.35',
          },
          ' times the average) is kept; how far this occupation lies above or below its group is taken from the United States.',
        ),
      },
    ),
    listOecdHealthRemun.of({ doctors: 2.6924, nurses: 1.3007 }, 2024),
  ),
  LBR: joined(
    listTeamLabourGroups.of(
      row(columns2)([
        0.5114, 0.4979, 0.3397, 0.3741, 1.7537, 1.7135, 1.3414, 1.3835, 1.3535, 1.7616, 1.9116,
        1.3997, 1.1411, 1.2275, 1.3676, 1.3867, 1.1661, 1.297, 2.4921, 1.1591, 1.3247, 0.7532,
        1.0285, 1.2979, 1.2532, 1.3364, 1.1988, 1.401, 1.6664, 1.2339, 1.0277, 1.0834, 0.9892,
        1.0245, 2.2652, 2.4351, 2.1619, 1.81, 1.7069, 1.1769, 2.3029, 1.283, 1.1296, 1.1137, 1.2046,
        1.4926, 1.2505, 1.256,
      ]),
      2017,
      {
        at: 'pay_by_group of the country x US pay of the occupation relative to its group (BLS OEWS 2025)',
        note: words(
          "The country's pay for the group ",
          {
            'farm_market forest_fish subsistence farm_labour': 'farming (0.39',
            'metal_mach craft_print food_garment plant_ops assemblers': 'factory (1.51',
            'build_trades elec_trades drivers labourers refuse_other delivery lorry':
              'trades (1.45',
            'sales personal_serv fast_food cleaners shop_assist cashiers fastfood':
              'services (1.36',
            'health_pro health_assoc teachers care_personal protect primary_teach': 'care (1.36',
            'clerks_gen clerks_cust clerks_num clerks_other callcentre': 'office (1.28',
            'mgr_top mgr_admin mgr_prod mgr_hosp': 'executive (2.14',
            rest: 'knowledge (1.12',
          },
          ' times the average) is kept; how far this occupation lies above or below its group is taken from the United States.',
        ),
      },
    ),
    listOecdHealthRemun.of({ doctors: 3.058, nurses: 1.4773 }, 2024),
  ),
  LBY: joined(
    listTeamLabourGroups.of(
      row(columns2)([
        0.5025, 0.4892, 0.3338, 0.3676, 0.9353, 0.9139, 0.7154, 0.7379, 0.7219, 0.8612, 0.9346,
        0.6843, 0.5579, 0.6001, 0.6498, 0.6589, 0.5541, 0.6163, 2.696, 1.2539, 1.4331, 0.8148,
        1.1126, 0.8473, 0.8181, 0.8724, 0.7826, 2.0052, 2.3851, 1.7661, 1.4709, 1.5507, 1.4158,
        1.4664, 3.0498, 3.2784, 2.9106, 2.4369, 2.443, 1.6845, 3.2962, 0.6096, 0.5367, 0.5292,
        0.5889, 0.7297, 0.8163, 1.3587,
      ]),
      2025,
      {
        note: words(
          "The country's pay for the group ",
          {
            'farm_market forest_fish subsistence farm_labour': 'farming (0.42',
            'metal_mach craft_print food_garment plant_ops assemblers': 'factory (0.81',
            'build_trades elec_trades drivers labourers refuse_other delivery lorry':
              'trades (0.71',
            'sales personal_serv fast_food cleaners shop_assist cashiers fastfood':
              'services (0.64',
            'health_pro health_assoc teachers care_personal protect primary_teach': 'care (1.31',
            'clerks_gen clerks_cust clerks_num clerks_other callcentre': 'office (0.84',
            'mgr_top mgr_admin mgr_prod mgr_hosp': 'executive (2.89',
            rest: 'knowledge (1.65',
          },
          ' times the average) is kept; how far this occupation lies above or below its group is taken from the United States.',
        ),
      },
    ),
    listOecdHealthRemun.of({ doctors: 2.7644, nurses: 1.5982 }, 2024, {
      at: words(
        'median over ',
        {
          doctors: '3 measured countries (Upper-middle income) of pay of doctors',
          nurses: '37 measured countries (all income levels) of pay of nurses',
        },
        " divided by pay of the health professionals group x this country's health professionals pay",
      ),
    }),
  ),
  LCA: joined(
    listTeamLabourGroups.of(
      row(columns2)([
        0.7137, 0.6949, 0.4742, 0.5222, 0.9597, 0.9377, 0.7341, 0.7571, 0.7407, 0.953, 1.0341,
        0.7572, 0.6173, 0.6641, 0.7023, 0.7121, 0.5988, 0.666, 2.3289, 1.0832, 1.2379, 0.7039,
        0.9611, 0.9679, 0.9345, 0.9966, 0.894, 1.7792, 2.1163, 1.5671, 1.3052, 1.376, 1.2563,
        1.3011, 2.5096, 2.6978, 2.3951, 2.0053, 2.1678, 1.4947, 2.9248, 0.6588, 0.5801, 0.5719,
        0.6516, 0.8075, 0.9325, 1.1737,
      ]),
      2025,
      {
        note: words(
          "The country's pay for the group ",
          {
            'farm_market forest_fish subsistence farm_labour': 'farming (0.63',
            'metal_mach craft_print food_garment plant_ops assemblers': 'factory (0.83',
            'build_trades elec_trades drivers labourers refuse_other delivery lorry':
              'trades (0.77',
            'sales personal_serv fast_food cleaners shop_assist cashiers fastfood':
              'services (0.69',
            'health_pro health_assoc teachers care_personal protect primary_teach': 'care (1.24',
            'clerks_gen clerks_cust clerks_num clerks_other callcentre': 'office (0.96',
            'mgr_top mgr_admin mgr_prod mgr_hosp': 'executive (2.38',
            rest: 'knowledge (1.41',
          },
          ' times the average) is kept; how far this occupation lies above or below its group is taken from the United States.',
        ),
      },
    ),
    listOecdHealthRemun.of({ doctors: 2.388, nurses: 1.3806 }, 2024, {
      at: words(
        'median over ',
        {
          doctors: '3 measured countries (Upper-middle income) of pay of doctors',
          nurses: '37 measured countries (all income levels) of pay of nurses',
        },
        " divided by pay of the health professionals group x this country's health professionals pay",
      ),
    }),
  ),
  LKA: joined(
    listTeamLabourGroups.of(
      row(columns2)([
        0.8592, 0.8365, 0.5708, 0.6286, 1.0926, 1.0676, 0.8357, 0.862, 0.8433, 1.018, 1.1047,
        0.8088, 0.6594, 0.7094, 0.846, 0.8578, 0.7213, 0.8023, 2.6351, 1.2256, 1.4007, 0.7964,
        1.0875, 1.0394, 1.0035, 1.0702, 0.96, 1.8221, 2.1673, 1.6049, 1.3367, 1.4091, 1.2866,
        1.3325, 2.3856, 2.5644, 2.2767, 1.9062, 2.22, 1.5307, 2.9953, 0.7936, 0.6987, 0.6889,
        0.6961, 0.8626, 1.0014, 1.328,
      ]),
      2025,
      {
        note: words(
          "The country's pay for the group ",
          {
            'farm_market forest_fish subsistence farm_labour': 'farming (0.75',
            'metal_mach craft_print food_garment plant_ops assemblers': 'factory (0.91',
            'build_trades elec_trades drivers labourers refuse_other delivery lorry':
              'trades (0.81',
            'sales personal_serv fast_food cleaners shop_assist cashiers fastfood':
              'services (0.83',
            'health_pro health_assoc teachers care_personal protect primary_teach': 'care (1.47',
            'clerks_gen clerks_cust clerks_num clerks_other callcentre': 'office (1.04',
            'mgr_top mgr_admin mgr_prod mgr_hosp': 'executive (2.25',
            rest: 'knowledge (1.40',
          },
          ' times the average) is kept; how far this occupation lies above or below its group is taken from the United States.',
        ),
      },
    ),
    listOecdHealthRemun.of({ doctors: 2.702, nurses: 1.5621 }, 2024, {
      at: words(
        'median over ',
        {
          doctors: '3 measured countries (Upper-middle income) of pay of doctors',
          nurses: '37 measured countries (all income levels) of pay of nurses',
        },
        " divided by pay of the health professionals group x this country's health professionals pay",
      ),
    }),
  ),
  LSO: joined(
    listTeamLabourGroups.of(
      row(columns16)([
        1.0228, 0.6795, 0.7483, 1.4838, 1.4499, 1.135, 1.1706, 1.186, 1.287, 0.9423, 0.7683, 0.8264,
        0.7854, 0.7964, 0.6697, 0.7448, 4.4227, 2.0571, 2.3509, 1.3367, 1.8252, 1.4602, 1.4098,
        1.5035, 1.3487, 3.5227, 4.19, 3.1026, 2.5841, 2.7242, 2.4873, 2.5761, 3.0462, 3.2746,
        2.9072, 2.4341, 4.2919, 2.9593, 5.7906, 0.7368, 0.6487, 0.6396, 0.811, 1.0049, 1.4068,
        2.229,
      ]),
      2024,
      {
        at: 'pay_by_group of the country x US pay of the occupation relative to its group (BLS OEWS 2025)',
        note: words(
          "The country's pay for the group ",
          {
            'farm_market subsistence farm_labour': 'farming (0.70',
            'metal_mach craft_print food_garment plant_ops': 'factory (1.22',
            'build_trades elec_trades drivers labourers refuse_other delivery lorry':
              'trades (0.98',
            'sales personal_serv fast_food cleaners shop_assist cashiers fastfood':
              'services (0.77',
            'health_pro health_assoc teachers care_personal protect primary_teach': 'care (2.06',
            'clerks_gen clerks_cust clerks_num clerks_other callcentre': 'office (1.45',
            'mgr_top mgr_admin mgr_prod mgr_hosp': 'executive (2.94',
            rest: 'knowledge (2.73',
          },
          ' times the average) is kept; how far this occupation lies above or below its group is taken from the United States.',
        ),
      },
    ),
    listOecdHealthRemun.of({ doctors: 5.427, nurses: 2.6218 }, 2024),
  ),
  LTU: listTeamLabourGroups.of(
    row(columns2)([
      0.8124, 0.7909, 0.5397, 0.5944, 0.883, 0.8628, 0.6754, 0.6966, 0.6815, 0.8415, 0.9132, 0.6686,
      0.5451, 0.5864, 0.6195, 0.6281, 0.5282, 0.5875, 1.7603, 0.8187, 0.9357, 0.532, 0.7265, 0.8445,
      0.8153, 0.8695, 0.78, 1.3765, 1.6372, 1.2123, 1.0097, 1.0645, 0.9719, 1.0066, 1.6321, 1.7545,
      1.5576, 1.3041, 1.677, 1.1563, 2.2627, 0.5811, 0.5117, 0.5045, 0.5754, 0.713, 0.8136, 0.8871,
    ]),
    2025,
    {
      note: words(
        "The country's pay for the group ",
        {
          'farm_market forest_fish subsistence farm_labour': 'farming (0.74',
          'metal_mach craft_print food_garment plant_ops assemblers': 'factory (0.77',
          'build_trades elec_trades drivers labourers refuse_other delivery lorry': 'trades (0.69',
          'sales personal_serv fast_food cleaners shop_assist cashiers fastfood': 'services (0.61',
          'health_pro health_assoc teachers care_personal protect primary_teach': 'care (1.10',
          'clerks_gen clerks_cust clerks_num clerks_other callcentre': 'office (0.84',
          'mgr_top mgr_admin mgr_prod mgr_hosp': 'executive (1.63',
          rest: 'knowledge (1.21',
        },
        ' times the average) is kept; how far this occupation lies above or below its group is taken from the United States.',
      ),
    },
  ),
  LUX: listTeamLabourGroups.of(
    row(columns17)([
      0.5033, 0.3682, 0.6502, 0.6353, 0.4973, 0.513, 0.6336, 0.6876, 0.5035, 0.4105, 0.4415, 0.498,
      0.505, 0.4246, 0.4723, 1.7712, 0.8238, 0.9415, 0.5353, 0.731, 0.8614, 0.8317, 0.8869, 0.7956,
      1.3437, 1.5983, 1.1835, 0.9857, 1.0392, 0.9488, 0.9827, 1.5604, 1.6774, 1.4892, 1.2468,
      1.6372, 1.1289, 2.2089, 0.4672, 0.4113, 0.4056, 0.4333, 0.5369, 0.8299, 0.8926,
    ]),
    2025,
    {
      note: words(
        "The country's pay for the group ",
        {
          'farm_market farm_labour': 'farming (0.48',
          'metal_mach craft_print food_garment plant_ops': 'factory (0.59',
          'build_trades elec_trades drivers labourers refuse_other delivery lorry': 'trades (0.54',
          'sales personal_serv fast_food cleaners shop_assist cashiers fastfood': 'services (0.48',
          'health_pro health_assoc teachers care_personal protect primary_teach': 'care (1.01',
          'clerks_gen clerks_cust clerks_num clerks_other callcentre': 'office (0.86',
          'mgr_top mgr_admin mgr_prod mgr_hosp': 'executive (1.53',
          rest: 'knowledge (1.16',
        },
        ' times the average) is kept; how far this occupation lies above or below its group is taken from the United States.',
      ),
    },
  ),
  LVA: listTeamLabourGroups.of(
    row(columns2)([
      0.7812, 0.7606, 0.519, 0.5716, 1.0035, 0.9805, 0.7675, 0.7917, 0.7745, 0.9279, 1.0069, 0.7373,
      0.6011, 0.6466, 0.6207, 0.6293, 0.5292, 0.5886, 1.8391, 0.8554, 0.9776, 0.5558, 0.759, 0.8438,
      0.8147, 0.8688, 0.7794, 1.4253, 1.6954, 1.2554, 1.0456, 1.1023, 1.0064, 1.0423, 1.6797,
      1.8056, 1.603, 1.3422, 1.7366, 1.1974, 2.343, 0.5823, 0.5126, 0.5054, 0.6345, 0.7862, 0.813,
      0.9269,
    ]),
    2025,
    {
      note: words(
        "The country's pay for the group ",
        {
          'farm_market forest_fish subsistence farm_labour': 'farming (0.69',
          'metal_mach craft_print food_garment plant_ops assemblers': 'factory (0.86',
          'build_trades elec_trades drivers labourers refuse_other delivery lorry': 'trades (0.74',
          'sales personal_serv fast_food cleaners shop_assist cashiers fastfood': 'services (0.61',
          'health_pro health_assoc teachers care_personal protect primary_teach': 'care (1.08',
          'clerks_gen clerks_cust clerks_num clerks_other callcentre': 'office (0.84',
          'mgr_top mgr_admin mgr_prod mgr_hosp': 'executive (1.67',
          rest: 'knowledge (1.21',
        },
        ' times the average) is kept; how far this occupation lies above or below its group is taken from the United States.',
      ),
    },
  ),
  MAC: joined(
    listTeamLabourGroups.of(
      row(columns3)([
        0.7651, 0.745, 0.5599, 1.0131, 0.9899, 0.7749, 0.7992, 0.7819, 0.9915, 1.076, 0.7879,
        0.6423, 0.6909, 0.6731, 0.6825, 0.5739, 0.6384, 1.8756, 0.8723, 0.997, 0.5669, 0.7741,
        0.8754, 0.8452, 0.9013, 0.8086, 1.4691, 1.7474, 1.2939, 1.0777, 1.1361, 1.0373, 1.0744,
        1.8353, 1.9729, 1.7515, 1.4665, 1.7899, 1.2342, 2.4149, 0.6314, 0.556, 0.5481, 0.678,
        0.8401, 0.8434, 0.9452,
      ]),
      2025,
      {
        note: words(
          "The country's pay for the group ",
          {
            'farm_market forest_fish farm_labour': 'farming (0.71',
            'metal_mach craft_print food_garment plant_ops assemblers': 'factory (0.88',
            'build_trades elec_trades drivers labourers refuse_other delivery lorry':
              'trades (0.78',
            'sales personal_serv fast_food cleaners shop_assist cashiers fastfood':
              'services (0.66',
            'health_pro health_assoc teachers care_personal protect primary_teach': 'care (1.13',
            'clerks_gen clerks_cust clerks_num clerks_other callcentre': 'office (0.87',
            'mgr_top mgr_admin mgr_prod mgr_hosp': 'executive (1.82',
            rest: 'knowledge (1.23',
          },
          ' times the average) is kept; how far this occupation lies above or below its group is taken from the United States.',
        ),
      },
    ),
    listOecdHealthRemun.of({ doctors: 2.3476, nurses: 1.1379 }, 2024, {
      at: words(
        'median over ',
        {
          doctors: '31 measured countries (High income) of pay of doctors',
          nurses: '35 measured countries (High income) of pay of nurses',
        },
        " divided by pay of the health professionals group x this country's health professionals pay",
      ),
    }),
  ),
  MAR: joined(
    listTeamLabourGroups.of(
      row(columns2)([
        0.7759, 0.7554, 0.5155, 0.5677, 1.253, 1.2243, 0.9584, 0.9885, 0.9671, 1.1678, 1.2673,
        0.9279, 0.7565, 0.8138, 0.8808, 0.8931, 0.751, 0.8353, 2.7437, 1.2761, 1.4584, 0.8292,
        1.1323, 1.3917, 1.3437, 1.433, 1.2854, 2.39, 2.8428, 2.105, 1.7532, 1.8483, 1.6875, 1.7478,
        2.5028, 2.6905, 2.3886, 1.9999, 2.9119, 2.0078, 3.9288, 0.8263, 0.7275, 0.7173, 0.7986,
        0.9895, 1.3409, 1.3828,
      ]),
      2025,
      {
        note: words(
          "The country's pay for the group ",
          {
            'farm_market forest_fish subsistence farm_labour': 'farming (0.69',
            'metal_mach craft_print food_garment plant_ops assemblers': 'factory (1.07',
            'build_trades elec_trades drivers labourers refuse_other delivery lorry':
              'trades (1.00',
            'sales personal_serv fast_food cleaners shop_assist cashiers fastfood':
              'services (0.88',
            'health_pro health_assoc teachers care_personal protect primary_teach': 'care (1.48',
            'clerks_gen clerks_cust clerks_num clerks_other callcentre': 'office (1.37',
            'mgr_top mgr_admin mgr_prod mgr_hosp': 'executive (2.36',
            rest: 'knowledge (1.93',
          },
          ' times the average) is kept; how far this occupation lies above or below its group is taken from the United States.',
        ),
      },
    ),
    listOecdHealthRemun.of({ doctors: 3.3667, nurses: 1.6265 }, 2024),
  ),
  MDA: joined(
    listTeamLabourGroups.of(
      row(columns2)([
        0.8665, 0.8436, 0.5757, 0.6339, 1.3744, 1.3429, 1.0512, 1.0843, 1.0608, 1.2462, 1.3523,
        0.9901, 0.8072, 0.8684, 0.9142, 0.927, 0.7795, 0.867, 2.4429, 1.1362, 1.2986, 0.7383,
        1.0082, 1.3145, 1.2692, 1.3535, 1.2142, 1.7821, 2.1198, 1.5696, 1.3073, 1.3782, 1.2583,
        1.3033, 1.9822, 2.1308, 1.8917, 1.5838, 2.1713, 1.4971, 2.9295, 0.8576, 0.7551, 0.7445,
        0.8521, 1.0559, 1.2665, 1.2312,
      ]),
      2025,
      {
        note: words(
          "The country's pay for the group ",
          {
            'farm_market forest_fish subsistence farm_labour': 'farming (0.78',
            'metal_mach craft_print food_garment plant_ops assemblers': 'factory (1.18',
            'build_trades elec_trades drivers labourers refuse_other delivery lorry':
              'trades (1.05',
            'sales personal_serv fast_food cleaners shop_assist cashiers fastfood':
              'services (0.91',
            'health_pro health_assoc teachers care_personal protect primary_teach': 'care (1.36',
            'clerks_gen clerks_cust clerks_num clerks_other callcentre': 'office (1.30',
            'mgr_top mgr_admin mgr_prod mgr_hosp': 'executive (1.80',
            rest: 'knowledge (1.48',
          },
          ' times the average) is kept; how far this occupation lies above or below its group is taken from the United States.',
        ),
      },
    ),
    listOecdHealthRemun.of({ doctors: 2.5049, nurses: 1.4482 }, 2024, {
      at: words(
        'median over ',
        {
          doctors: '3 measured countries (Upper-middle income) of pay of doctors',
          nurses: '37 measured countries (all income levels) of pay of nurses',
        },
        " divided by pay of the health professionals group x this country's health professionals pay",
      ),
    }),
  ),
  MDG: joined(
    listTeamLabourGroups.of(
      row(columns18)([
        1.0729, 1.0447, 0.7129, 0.785, 1.2053, 1.1777, 0.9509, 0.9303, 1.0886, 1.1813, 0.8649,
        0.7051, 1.1088, 1.1243, 1.0516, 3.7395, 1.7393, 1.9877, 3.6174, 3.4927, 2.5076, 2.2086,
        1.8395, 1.9392, 1.7706, 2.9812, 3.2048, 2.8452, 3.0552, 2.1066, 4.1221, 1.0402, 0.9158,
        0.903, 0.7444, 0.9223, 3.4852, 1.8846,
      ]),
      2022,
      {
        at: 'pay_by_group of the country x US pay of the occupation relative to its group (BLS OEWS 2025)',
        note: words(
          "The country's pay for the group ",
          {
            'farm_market forest_fish subsistence farm_labour': 'farming (0.87',
            'metal_mach craft_print plant_ops assemblers': 'factory (1.12',
            'build_trades elec_trades drivers labourers delivery lorry': 'trades (1.04',
            'sales personal_serv cleaners shop_assist cashiers fastfood': 'services (1.08',
            'health_pro health_assoc teachers primary_teach': 'care (2.15',
            'clerks_gen clerks_cust callcentre': 'office (3.58',
            'mgr_top mgr_admin mgr_prod': 'executive (2.98',
            rest: 'knowledge (1.91',
          },
          ' times the average) is kept; how far this occupation lies above or below its group is taken from the United States.',
        ),
      },
    ),
    listOecdHealthRemun.of({ doctors: 4.5886, nurses: 2.2168 }, 2024),
  ),
  MDV: joined(
    listTeamLabourGroups.of(
      row(columns19)([
        0.718, 0.49, 0.8494, 0.83, 0.6497, 0.6702, 0.8116, 0.8807, 0.6449, 0.5257, 0.5656, 0.6804,
        0.6899, 0.5801, 0.6452, 2.1997, 1.0231, 1.1693, 0.6648, 0.9078, 0.9373, 0.905, 0.9651,
        0.8658, 1.696, 2.0173, 1.4937, 1.2441, 1.3116, 1.1975, 1.2402, 1.9153, 2.0589, 1.8279,
        1.5304, 2.0663, 1.4248, 2.7879, 0.6383, 0.562, 0.5541, 0.555, 0.6877, 0.9031, 1.1086,
      ]),
      2025,
      {
        note: words(
          "The country's pay for the group ",
          {
            'forest_fish subsistence': 'farming (0.58',
            'metal_mach craft_print food_garment plant_ops': 'factory (0.74',
            'build_trades elec_trades drivers labourers refuse_other delivery lorry':
              'trades (0.65',
            'sales personal_serv fast_food cleaners shop_assist cashiers fastfood':
              'services (0.67',
            'health_pro health_assoc teachers care_personal protect primary_teach': 'care (1.30',
            'clerks_gen clerks_cust clerks_num clerks_other callcentre': 'office (0.93',
            'mgr_top mgr_admin mgr_prod mgr_hosp': 'executive (1.84',
            rest: 'knowledge (1.34',
          },
          ' times the average) is kept; how far this occupation lies above or below its group is taken from the United States.',
        ),
      },
    ),
    listOecdHealthRemun.of({ doctors: 2.2555, nurses: 1.304 }, 2024, {
      at: words(
        'median over ',
        {
          doctors: '3 measured countries (Upper-middle income) of pay of doctors',
          nurses: '37 measured countries (all income levels) of pay of nurses',
        },
        " divided by pay of the health professionals group x this country's health professionals pay",
      ),
    }),
  ),
  MEX: listTeamLabourGroups.of(
    row(columns2)([
      0.831, 0.8092, 0.5521, 0.608, 1.2259, 1.1979, 0.9377, 0.9672, 0.9462, 1.091, 1.1839, 0.8668,
      0.7067, 0.7602, 0.7788, 0.7897, 0.664, 0.7386, 2.3249, 1.0814, 1.2358, 0.7027, 0.9595, 1.0955,
      1.0578, 1.128, 1.0119, 1.7532, 2.0854, 1.5442, 1.2861, 1.3558, 1.2379, 1.2821, 2.08, 2.236,
      1.9851, 1.662, 2.136, 1.4728, 2.882, 0.7306, 0.6433, 0.6342, 0.746, 0.9244, 1.0555, 1.1717,
    ]),
    2025,
    {
      note: words(
        "The country's pay for the group ",
        {
          'farm_market forest_fish subsistence farm_labour': 'farming (0.70',
          'metal_mach craft_print food_garment plant_ops assemblers': 'factory (1.02',
          'build_trades elec_trades drivers labourers refuse_other delivery lorry': 'trades (0.88',
          'sales personal_serv fast_food cleaners shop_assist cashiers fastfood': 'services (0.76',
          'health_pro health_assoc teachers care_personal protect primary_teach': 'care (1.37',
          'clerks_gen clerks_cust clerks_num clerks_other callcentre': 'office (1.07',
          'mgr_top mgr_admin mgr_prod mgr_hosp': 'executive (2.04',
          rest: 'knowledge (1.41',
        },
        ' times the average) is kept; how far this occupation lies above or below its group is taken from the United States.',
      ),
    },
  ),
  MKD: joined(
    listTeamLabourGroups.of(
      row(columns3)([
        0.7975, 0.7765, 0.5835, 0.9528, 0.931, 0.7288, 0.7517, 0.7354, 0.9053, 0.9824, 0.7193,
        0.5864, 0.6308, 0.7328, 0.7431, 0.6248, 0.695, 2.1882, 1.0178, 1.1631, 0.6614, 0.9031,
        0.9918, 0.9576, 1.0212, 0.9161, 1.6489, 1.9612, 1.4522, 1.2095, 1.2751, 1.1642, 1.2058,
        2.295, 2.467, 2.1902, 1.8338, 2.0089, 1.3852, 2.7104, 0.6875, 0.6053, 0.5968, 0.619, 0.7671,
        0.9556, 1.1028,
      ]),
      2014,
      {
        at: 'pay_by_group of the country x US pay of the occupation relative to its group (BLS OEWS 2025)',
        note: words(
          "The country's pay for the group ",
          {
            'farm_market forest_fish farm_labour': 'farming (0.71',
            'metal_mach craft_print food_garment plant_ops assemblers': 'factory (0.78',
            'build_trades elec_trades drivers labourers refuse_other delivery lorry':
              'trades (0.76',
            'sales personal_serv fast_food cleaners shop_assist cashiers fastfood':
              'services (0.73',
            'health_pro health_assoc teachers care_personal protect primary_teach': 'care (1.24',
            'clerks_gen clerks_cust clerks_num clerks_other callcentre': 'office (0.98',
            'mgr_top mgr_admin mgr_prod mgr_hosp': 'executive (2.16',
            rest: 'knowledge (1.37',
          },
          ' times the average) is kept; how far this occupation lies above or below its group is taken from the United States.',
        ),
      },
    ),
    listOecdHealthRemun.of({ doctors: 2.2437, nurses: 1.2972 }, 2024, {
      at: words(
        'median over ',
        {
          doctors: '3 measured countries (Upper-middle income) of pay of doctors',
          nurses: '37 measured countries (all income levels) of pay of nurses',
        },
        " divided by pay of the health professionals group x this country's health professionals pay",
      ),
    }),
  ),
  MLI: joined(
    listTeamLabourGroups.of(
      row(columns2)([
        1.4535, 1.4152, 0.9657, 1.0634, 0.5521, 0.5394, 0.4223, 0.4355, 0.4261, 0.534, 0.5795,
        0.4243, 0.3459, 0.3721, 0.6876, 0.6972, 0.5862, 0.652, 2.0302, 0.9443, 1.0792, 0.6136,
        0.8379, 0.8828, 0.8523, 0.909, 0.8154, 1.4613, 1.7382, 1.2871, 1.072, 1.1301, 1.0318,
        1.0687, 2.059, 2.2134, 1.9651, 1.6453, 1.7804, 1.2276, 2.4022, 0.645, 0.5679, 0.5599,
        0.3652, 0.4525, 0.8505, 1.0232,
      ]),
      2024,
      {
        at: 'pay_by_group of the country x US pay of the occupation relative to its group (BLS OEWS 2025)',
        note: words(
          "The country's pay for the group ",
          {
            'farm_market forest_fish subsistence farm_labour': 'farming (1.24',
            'metal_mach craft_print food_garment plant_ops assemblers': 'factory (0.49',
            'build_trades elec_trades drivers labourers refuse_other delivery lorry':
              'trades (0.44',
            'sales personal_serv fast_food cleaners shop_assist cashiers fastfood':
              'services (0.69',
            'health_pro health_assoc teachers care_personal protect primary_teach': 'care (1.16',
            'clerks_gen clerks_cust clerks_num clerks_other callcentre': 'office (0.87',
            'mgr_top mgr_admin mgr_prod mgr_hosp': 'executive (1.93',
            rest: 'knowledge (1.20',
          },
          ' times the average) is kept; how far this occupation lies above or below its group is taken from the United States.',
        ),
      },
    ),
    listOecdHealthRemun.of({ doctors: 2.4912, nurses: 1.2035 }, 2024),
  ),
  MLT: joined(
    listTeamLabourGroups.of(
      row(columns3)([
        0.6561, 0.6389, 0.4801, 0.8869, 0.8666, 0.6784, 0.6997, 0.6845, 0.8543, 0.927, 0.6788,
        0.5534, 0.5953, 0.6471, 0.6561, 0.5517, 0.6137, 1.8276, 0.85, 0.9715, 0.5524, 0.7542,
        0.8206, 0.7923, 0.845, 0.758, 1.4249, 1.6949, 1.255, 1.0453, 1.102, 1.0061, 1.042, 1.7119,
        1.8403, 1.6338, 1.3679, 1.7361, 1.197, 2.3423, 0.607, 0.5345, 0.5269, 0.5842, 0.7239,
        0.7906, 0.9211,
      ]),
      2020,
      {
        at: 'pay_by_group of the country x US pay of the occupation relative to its group (BLS OEWS 2025)',
        note: words(
          "The country's pay for the group ",
          {
            'farm_market forest_fish farm_labour': 'farming (0.62',
            'metal_mach craft_print food_garment plant_ops assemblers': 'factory (0.78',
            'build_trades elec_trades drivers labourers refuse_other delivery lorry':
              'trades (0.73',
            'sales personal_serv fast_food cleaners shop_assist cashiers fastfood':
              'services (0.64',
            'health_pro health_assoc teachers care_personal protect primary_teach': 'care (1.05',
            'clerks_gen clerks_cust clerks_num clerks_other callcentre': 'office (0.82',
            'mgr_top mgr_admin mgr_prod mgr_hosp': 'executive (1.65',
            rest: 'knowledge (1.20',
          },
          ' times the average) is kept; how far this occupation lies above or below its group is taken from the United States.',
        ),
      },
    ),
    listOecdHealthRemun.of({ doctors: 2.2876, nurses: 1.1088 }, 2024, {
      at: words(
        'median over ',
        {
          doctors: '31 measured countries (High income) of pay of doctors',
          nurses: '35 measured countries (High income) of pay of nurses',
        },
        " divided by pay of the health professionals group x this country's health professionals pay",
      ),
    }),
  ),
  MMR: joined(
    listTeamLabourGroups.of(
      row(columns20)([
        0.8394, 0.8173, 0.5577, 0.6142, 1.3994, 1.3674, 1.0704, 1.104, 1.0801, 1.3209, 1.4334,
        1.0495, 0.8557, 0.9205, 1.1332, 1.1491, 0.9662, 1.0747, 2.4698, 1.1487, 1.3128, 0.7465,
        1.0193, 1.5328, 1.48, 1.5783, 1.4158, 2.1169, 1.8645, 1.5529, 1.6371, 1.4947, 1.548, 2.8843,
        3.1006, 2.7527, 2.3047, 2.5791, 1.7783, 3.4798, 1.0631, 0.936, 0.9228, 0.9033, 1.1192,
        1.4768, 1.2447,
      ]),
      2020,
      {
        at: 'pay_by_group of the country x US pay of the occupation relative to its group (BLS OEWS 2025)',
        note: words(
          "The country's pay for the group ",
          {
            'farm_market forest_fish subsistence farm_labour': 'farming (0.78',
            'metal_mach craft_print food_garment plant_ops assemblers': 'factory (1.16',
            'build_trades elec_trades drivers labourers refuse_other delivery lorry':
              'trades (1.06',
            'sales personal_serv fast_food cleaners shop_assist cashiers fastfood':
              'services (1.13',
            'health_pro health_assoc teachers care_personal protect primary_teach': 'care (1.31',
            'clerks_gen clerks_cust clerks_num clerks_other callcentre': 'office (1.53',
            'mgr_top mgr_admin mgr_prod mgr_hosp': 'executive (2.55',
            rest: 'knowledge (1.64',
          },
          ' times the average) is kept; how far this occupation lies above or below its group is taken from the United States.',
        ),
      },
    ),
    listOecdHealthRemun.of({ doctors: 3.0306, nurses: 1.4641 }, 2024),
  ),
  MNE: joined(
    listTeamLabourGroups.of(
      row(columns21)([
        0.661, 0.6435, 0.4836, 1.0462, 1.0223, 0.8003, 0.8254, 0.8075, 0.9747, 1.0578, 0.7745,
        0.6314, 0.6792, 0.6389, 0.6478, 0.5447, 0.6059, 2.0743, 0.9648, 1.1026, 0.6269, 0.8561,
        0.8554, 0.8259, 0.8808, 0.7901, 1.614, 1.9198, 1.4215, 1.184, 1.2482, 1.1396, 1.1803, 2.601,
        2.4823, 2.0783, 1.9664, 1.3559, 2.6531, 0.5993, 0.5277, 0.5203, 0.6665, 0.8259, 0.8242,
        1.0454,
      ]),
      2014,
      {
        at: 'pay_by_group of the country x US pay of the occupation relative to its group (BLS OEWS 2025)',
        note: words(
          "The country's pay for the group ",
          {
            'farm_market forest_fish farm_labour': 'farming (0.63',
            'metal_mach craft_print food_garment plant_ops assemblers': 'factory (0.89',
            'build_trades elec_trades drivers labourers refuse_other delivery lorry':
              'trades (0.82',
            'sales personal_serv fast_food cleaners shop_assist cashiers fastfood':
              'services (0.63',
            'health_pro health_assoc teachers care_personal protect primary_teach': 'care (1.10',
            'clerks_gen clerks_cust clerks_num clerks_other callcentre': 'office (0.85',
            'mgr_top mgr_prod mgr_hosp': 'executive (2.22',
            rest: 'knowledge (1.31',
          },
          ' times the average) is kept; how far this occupation lies above or below its group is taken from the United States.',
        ),
      },
    ),
    listOecdHealthRemun.of({ doctors: 2.1269, nurses: 1.2297 }, 2024, {
      at: words(
        'median over ',
        {
          doctors: '3 measured countries (Upper-middle income) of pay of doctors',
          nurses: '37 measured countries (all income levels) of pay of nurses',
        },
        " divided by pay of the health professionals group x this country's health professionals pay",
      ),
    }),
  ),
  MNG: joined(
    listTeamLabourGroups.of(
      row(columns2)([
        0.6621, 0.6447, 0.4399, 0.4844, 1.3582, 1.3271, 1.0389, 1.0715, 1.0483, 1.3816, 1.4993,
        1.0977, 0.895, 0.9627, 0.8464, 0.8582, 0.7216, 0.8026, 1.7507, 0.8143, 0.9306, 0.5291,
        0.7225, 0.9146, 0.8831, 0.9417, 0.8448, 1.3395, 1.5933, 1.1798, 0.9826, 1.0359, 0.9458,
        0.9796, 1.4566, 1.5658, 1.3901, 1.1639, 1.632, 1.1253, 2.2019, 0.794, 0.6991, 0.6892,
        0.9447, 1.1706, 0.8812, 0.8823,
      ]),
      2025,
      {
        note: words(
          "The country's pay for the group ",
          {
            'farm_market forest_fish subsistence farm_labour': 'farming (0.65',
            'metal_mach craft_print food_garment plant_ops assemblers': 'factory (1.17',
            'build_trades elec_trades drivers labourers refuse_other delivery lorry':
              'trades (1.14',
            'sales personal_serv fast_food cleaners shop_assist cashiers fastfood':
              'services (0.84',
            'health_pro health_assoc teachers care_personal protect primary_teach': 'care (1.12',
            'clerks_gen clerks_cust clerks_num clerks_other callcentre': 'office (0.90',
            'mgr_top mgr_admin mgr_prod mgr_hosp': 'executive (1.43',
            rest: 'knowledge (1.18',
          },
          ' times the average) is kept; how far this occupation lies above or below its group is taken from the United States.',
        ),
      },
    ),
    listOecdHealthRemun.of({ doctors: 1.7951, nurses: 1.0378 }, 2024, {
      at: words(
        'median over ',
        {
          doctors: '3 measured countries (Upper-middle income) of pay of doctors',
          nurses: '37 measured countries (all income levels) of pay of nurses',
        },
        " divided by pay of the health professionals group x this country's health professionals pay",
      ),
    }),
  ),
  MOZ: joined(
    listTeamLabourGroups.of(
      row(columns5)([
        1.1578, 1.1273, 0.7692, 0.8471, 1.8607, 1.8181, 1.4232, 1.468, 1.5726, 1.7065, 1.2495,
        1.0187, 1.0958, 1.0899, 1.1051, 0.9293, 1.0336, 4.9089, 2.2832, 2.6093, 1.4836, 2.0259,
        1.9263, 1.8599, 1.9834, 1.7792, 3.4029, 4.0475, 2.9971, 2.4962, 2.6316, 2.4027, 2.4885,
        7.3249, 7.8741, 6.9906, 5.8529, 4.1459, 2.8587, 5.5937, 1.0225, 0.9002, 0.8876, 1.0753,
        1.3324, 1.8559, 2.474,
      ]),
      2022,
      {
        at: 'pay_by_group of the country x US pay of the occupation relative to its group (BLS OEWS 2025)',
        note: words(
          "The country's pay for the group ",
          {
            'farm_market forest_fish subsistence farm_labour': 'farming (0.78',
            'metal_mach craft_print food_garment plant_ops': 'factory (1.60',
            'build_trades elec_trades drivers labourers refuse_other delivery lorry':
              'trades (1.35',
            'sales personal_serv fast_food cleaners shop_assist cashiers fastfood':
              'services (1.08',
            'health_pro health_assoc teachers care_personal protect primary_teach': 'care (2.39',
            'clerks_gen clerks_cust clerks_num clerks_other callcentre': 'office (1.90',
            'mgr_top mgr_admin mgr_prod mgr_hosp': 'executive (6.99',
            rest: 'knowledge (2.68',
          },
          ' times the average) is kept; how far this occupation lies above or below its group is taken from the United States.',
        ),
      },
    ),
    listOecdHealthRemun.of({ doctors: 6.0236, nurses: 2.91 }, 2024),
  ),
  MRT: joined(
    listTeamLabourGroups.of(
      row(columns2)([
        0.7661, 0.746, 0.509, 0.5605, 1.2372, 1.2089, 0.9463, 0.9761, 0.9549, 1.1532, 1.2514,
        0.9162, 0.747, 0.8036, 0.8697, 0.8819, 0.7416, 0.8248, 2.7093, 1.2601, 1.4401, 0.8188,
        1.1181, 1.3742, 1.3269, 1.415, 1.2693, 2.36, 2.8071, 2.0786, 1.7312, 1.8251, 1.6664, 1.7259,
        2.4714, 2.6567, 2.3586, 1.9747, 2.8754, 1.9826, 3.8795, 0.8159, 0.7184, 0.7083, 0.7885,
        0.9771, 1.324, 1.3654,
      ]),
      2025,
      {
        note: words(
          "The country's pay for the group ",
          {
            'farm_market forest_fish subsistence farm_labour': 'farming (0.68',
            'metal_mach craft_print food_garment plant_ops assemblers': 'factory (1.06',
            'build_trades elec_trades drivers labourers refuse_other delivery lorry':
              'trades (0.99',
            'sales personal_serv fast_food cleaners shop_assist cashiers fastfood':
              'services (0.87',
            'health_pro health_assoc teachers care_personal protect primary_teach': 'care (1.47',
            'clerks_gen clerks_cust clerks_num clerks_other callcentre': 'office (1.36',
            'mgr_top mgr_admin mgr_prod mgr_hosp': 'executive (2.33',
            rest: 'knowledge (1.91',
          },
          ' times the average) is kept; how far this occupation lies above or below its group is taken from the United States.',
        ),
      },
    ),
    listOecdHealthRemun.of({ doctors: 3.3245, nurses: 1.6061 }, 2024),
  ),
  MUS: joined(
    listTeamLabourGroups.of(
      row(columns3)([
        0.6314, 0.6148, 0.462, 0.8583, 0.8387, 0.6565, 0.6772, 0.6625, 0.8232, 0.8933, 0.6541,
        0.5333, 0.5736, 0.7511, 0.7616, 0.6404, 0.7123, 2.3643, 1.0997, 1.2568, 0.7146, 0.9758,
        0.8815, 0.8511, 0.9076, 0.8142, 1.6235, 1.931, 1.4299, 1.1909, 1.2555, 1.1463, 1.1872,
        2.8522, 3.0661, 2.7221, 2.2791, 1.978, 1.3638, 2.6687, 0.7046, 0.6204, 0.6116, 0.5629,
        0.6975, 0.8493, 1.1916,
      ]),
      2024,
      {
        at: 'pay_by_group of the country x US pay of the occupation relative to its group (BLS OEWS 2025)',
        note: words(
          "The country's pay for the group ",
          {
            'farm_market forest_fish farm_labour': 'farming (0.59',
            'metal_mach craft_print food_garment plant_ops assemblers': 'factory (0.75',
            'build_trades elec_trades drivers labourers refuse_other delivery lorry':
              'trades (0.71',
            'sales personal_serv fast_food cleaners shop_assist cashiers fastfood':
              'services (0.74',
            'health_pro health_assoc teachers care_personal protect primary_teach': 'care (1.14',
            'clerks_gen clerks_cust clerks_num clerks_other callcentre': 'office (0.88',
            'mgr_top mgr_admin mgr_prod mgr_hosp': 'executive (2.75',
            rest: 'knowledge (1.34',
          },
          ' times the average) is kept; how far this occupation lies above or below its group is taken from the United States.',
        ),
      },
    ),
    listOecdHealthRemun.of({ doctors: 2.4243, nurses: 1.4016 }, 2024, {
      at: words(
        'median over ',
        {
          doctors: '3 measured countries (Upper-middle income) of pay of doctors',
          nurses: '37 measured countries (all income levels) of pay of nurses',
        },
        " divided by pay of the health professionals group x this country's health professionals pay",
      ),
    }),
  ),
  MWI: joined(
    listTeamLabourGroups.of(
      row(columns2)([
        0.5757, 0.5606, 0.3825, 0.4212, 1.3584, 1.3273, 1.039, 1.0717, 1.0484, 1.0256, 1.1129,
        0.8148, 0.6643, 0.7146, 0.7081, 0.718, 0.6037, 0.6715, 2.8228, 1.3129, 1.5005, 0.8532,
        1.165, 1.9317, 1.8651, 1.989, 1.7842, 1.7721, 2.1078, 1.5608, 1.2999, 1.3704, 1.2512,
        1.2959, 3.1105, 3.3437, 2.9685, 2.4854, 2.159, 1.4887, 2.913, 0.6643, 0.5849, 0.5766,
        0.7013, 0.869, 1.8611, 1.4226,
      ]),
      2013,
      {
        at: 'pay_by_group of the country x US pay of the occupation relative to its group (BLS OEWS 2025)',
        note: words(
          "The country's pay for the group ",
          {
            'farm_market forest_fish subsistence farm_labour': 'farming (0.42',
            'metal_mach craft_print food_garment plant_ops assemblers': 'factory (1.16',
            'build_trades elec_trades drivers labourers refuse_other delivery lorry':
              'trades (0.80',
            'sales personal_serv fast_food cleaners shop_assist cashiers fastfood':
              'services (0.70',
            'health_pro health_assoc teachers care_personal protect primary_teach': 'care (1.49',
            'clerks_gen clerks_cust clerks_num clerks_other callcentre': 'office (1.91',
            'mgr_top mgr_admin mgr_prod mgr_hosp': 'executive (3.02',
            rest: 'knowledge (1.53',
          },
          ' times the average) is kept; how far this occupation lies above or below its group is taken from the United States.',
        ),
      },
    ),
    listOecdHealthRemun.of({ doctors: 3.4638, nurses: 1.6734 }, 2024),
  ),
  MYS: joined(
    listTeamLabourGroups.of(
      row(columns2)([
        0.6502, 0.633, 0.432, 0.4757, 0.822, 0.8032, 0.6287, 0.6485, 0.6344, 0.866, 0.9397, 0.6881,
        0.561, 0.6034, 0.7166, 0.7266, 0.611, 0.6796, 2.7183, 1.2643, 1.4449, 0.8216, 1.1218,
        0.8941, 0.8632, 0.9206, 0.8258, 1.8743, 2.2294, 1.6508, 1.3749, 1.4495, 1.3234, 1.3707,
        2.5354, 2.7255, 2.4197, 2.0259, 2.2836, 1.5746, 3.0811, 0.6723, 0.5919, 0.5836, 0.5922,
        0.7338, 0.8614, 1.37,
      ]),
      2020,
      {
        at: 'pay_by_group of the country x US pay of the occupation relative to its group (BLS OEWS 2025)',
        note: words(
          "The country's pay for the group ",
          {
            'farm_market forest_fish subsistence farm_labour': 'farming (0.58',
            'metal_mach craft_print food_garment plant_ops assemblers': 'factory (0.71',
            'build_trades elec_trades drivers labourers refuse_other delivery lorry':
              'trades (0.70',
            'sales personal_serv fast_food cleaners shop_assist cashiers fastfood':
              'services (0.71',
            'health_pro health_assoc teachers care_personal protect primary_teach': 'care (1.50',
            'clerks_gen clerks_cust clerks_num clerks_other callcentre': 'office (0.89',
            'mgr_top mgr_admin mgr_prod mgr_hosp': 'executive (2.42',
            rest: 'knowledge (1.52',
          },
          ' times the average) is kept; how far this occupation lies above or below its group is taken from the United States.',
        ),
      },
    ),
    listOecdHealthRemun.of({ doctors: 2.7873, nurses: 1.6114 }, 2024, {
      at: words(
        'median over ',
        {
          doctors: '3 measured countries (Upper-middle income) of pay of doctors',
          nurses: '37 measured countries (all income levels) of pay of nurses',
        },
        " divided by pay of the health professionals group x this country's health professionals pay",
      ),
    }),
  ),
  NAM: joined(
    listTeamLabourGroups.of(
      row(columns2)([
        0.6403, 0.6234, 0.4254, 0.4685, 1.034, 1.0103, 0.7909, 0.8157, 0.798, 0.9637, 1.0458,
        0.7657, 0.6243, 0.6716, 0.7269, 0.737, 0.6197, 0.6893, 2.2642, 1.0531, 1.2035, 0.6843,
        0.9344, 1.1485, 1.1089, 1.1825, 1.0608, 1.9723, 2.346, 1.7371, 1.4468, 1.5253, 1.3926,
        1.4423, 2.0654, 2.2202, 1.9711, 1.6503, 2.403, 1.6569, 3.2421, 0.6819, 0.6004, 0.5919,
        0.659, 0.8166, 1.1065, 1.1411,
      ]),
      2025,
      {
        note: words(
          "The country's pay for the group ",
          {
            'farm_market forest_fish subsistence farm_labour': 'farming (0.57',
            'metal_mach craft_print food_garment plant_ops assemblers': 'factory (0.89',
            'build_trades elec_trades drivers labourers refuse_other delivery lorry':
              'trades (0.82',
            'sales personal_serv fast_food cleaners shop_assist cashiers fastfood':
              'services (0.72',
            'health_pro health_assoc teachers care_personal protect primary_teach': 'care (1.23',
            'clerks_gen clerks_cust clerks_num clerks_other callcentre': 'office (1.13',
            'mgr_top mgr_admin mgr_prod mgr_hosp': 'executive (1.95',
            rest: 'knowledge (1.60',
          },
          ' times the average) is kept; how far this occupation lies above or below its group is taken from the United States.',
        ),
      },
    ),
    listOecdHealthRemun.of({ doctors: 2.7783, nurses: 1.3422 }, 2024),
  ),
  NCL: joined(
    listTeamLabourGroups.of(
      row(columns3)([
        0.7366, 0.7172, 0.5389, 0.9753, 0.9529, 0.7459, 0.7694, 0.7527, 0.9545, 1.0357, 0.7583,
        0.6182, 0.665, 0.6479, 0.6571, 0.5525, 0.6145, 1.8054, 0.8397, 0.9597, 0.5457, 0.7451,
        0.8427, 0.8136, 0.8676, 0.7783, 1.4142, 1.682, 1.2456, 1.0374, 1.0936, 0.9985, 1.0342,
        1.7666, 1.8991, 1.6859, 1.4116, 1.7229, 1.188, 2.3246, 0.6079, 0.5352, 0.5277, 0.6526,
        0.8087, 0.8118, 0.9099,
      ]),
      2025,
      {
        note: words(
          "The country's pay for the group ",
          {
            'farm_market forest_fish farm_labour': 'farming (0.68',
            'metal_mach craft_print food_garment plant_ops assemblers': 'factory (0.85',
            'build_trades elec_trades drivers labourers refuse_other delivery lorry':
              'trades (0.75',
            'sales personal_serv fast_food cleaners shop_assist cashiers fastfood':
              'services (0.64',
            'health_pro health_assoc teachers care_personal protect primary_teach': 'care (1.08',
            'clerks_gen clerks_cust clerks_num clerks_other callcentre': 'office (0.84',
            'mgr_top mgr_admin mgr_prod mgr_hosp': 'executive (1.75',
            rest: 'knowledge (1.18',
          },
          ' times the average) is kept; how far this occupation lies above or below its group is taken from the United States.',
        ),
      },
    ),
    listOecdHealthRemun.of({ doctors: 2.2598, nurses: 1.0953 }, 2024, {
      at: words(
        'median over ',
        {
          doctors: '31 measured countries (High income) of pay of doctors',
          nurses: '35 measured countries (High income) of pay of nurses',
        },
        " divided by pay of the health professionals group x this country's health professionals pay",
      ),
    }),
  ),
  NER: joined(
    listTeamLabourGroups.of(
      row(columns22)([
        0.7573, 0.7373, 0.5031, 0.5541, 2.1034, 2.0552, 1.6088, 1.6594, 1.6234, 1.3883, 1.5066,
        1.1031, 0.8993, 0.9674, 1.4233, 1.4432, 1.2135, 1.3498, 5.8837, 2.7366, 3.1275, 1.7783,
        2.4282, 4.0095, 4.1284, 3.7034, 4.5493, 4.0068, 3.3372, 3.5181, 3.2121, 3.3268, 10.5611,
        11.353, 10.0791, 8.4388, 5.5427, 3.8217, 7.4782, 1.3352, 1.1756, 1.159, 0.9494, 1.1764,
        3.863, 2.9653,
      ]),
      2022,
      {
        at: 'pay_by_group of the country x US pay of the occupation relative to its group (BLS OEWS 2025)',
        note: words(
          "The country's pay for the group ",
          {
            'farm_market forest_fish subsistence farm_labour': 'farming (0.61',
            'metal_mach craft_print food_garment plant_ops assemblers': 'factory (1.75',
            'build_trades elec_trades drivers labourers refuse_other delivery lorry':
              'trades (1.10',
            'sales personal_serv fast_food cleaners shop_assist cashiers fastfood':
              'services (1.42',
            'health_pro health_assoc teachers care_personal protect primary_teach': 'care (3.12',
            'clerks_gen clerks_num clerks_other callcentre': 'office (4.06',
            'mgr_top mgr_admin mgr_prod mgr_hosp': 'executive (9.19',
            rest: 'knowledge (3.56',
          },
          ' times the average) is kept; how far this occupation lies above or below its group is taken from the United States.',
        ),
      },
    ),
    listOecdHealthRemun.of({ doctors: 7.2197, nurses: 3.4879 }, 2024),
  ),
  NGA: joined(
    listTeamLabourGroups.of(
      row(columns2)([
        0.9348, 0.9102, 0.6211, 0.684, 1.4552, 1.4219, 1.1131, 1.1481, 1.1231, 1.4618, 1.5863,
        1.1615, 0.9469, 1.0186, 0.9499, 0.9631, 0.8099, 0.9008, 2.1794, 1.0136, 1.1585, 0.6587,
        0.8994, 1.1995, 1.1581, 1.2351, 1.1079, 1.7759, 2.1124, 1.5642, 1.3028, 1.3734, 1.2539,
        1.2987, 1.8417, 1.9798, 1.7577, 1.4716, 2.1637, 1.4919, 2.9193, 0.8911, 0.7846, 0.7735,
        0.9996, 1.2386, 1.1556, 1.0984,
      ]),
      2024,
      {
        at: 'pay_by_group of the country x US pay of the occupation relative to its group (BLS OEWS 2025)',
        note: words(
          "The country's pay for the group ",
          {
            'farm_market forest_fish subsistence farm_labour': 'farming (0.86',
            'metal_mach craft_print food_garment plant_ops assemblers': 'factory (1.22',
            'build_trades elec_trades drivers labourers refuse_other delivery lorry':
              'trades (1.26',
            'sales personal_serv fast_food cleaners shop_assist cashiers fastfood':
              'services (0.94',
            'health_pro health_assoc teachers care_personal protect primary_teach': 'care (1.20',
            'clerks_gen clerks_cust clerks_num clerks_other callcentre': 'office (1.17',
            'mgr_top mgr_admin mgr_prod mgr_hosp': 'executive (1.70',
            rest: 'knowledge (1.38',
          },
          ' times the average) is kept; how far this occupation lies above or below its group is taken from the United States.',
        ),
      },
    ),
    listOecdHealthRemun.of({ doctors: 2.6743, nurses: 1.292 }, 2024),
  ),
  NIC: joined(
    listTeamLabourGroups.of(
      row(columns2)([
        0.8371, 0.815, 0.5561, 0.6124, 1.2417, 1.2133, 0.9498, 0.9797, 0.9584, 1.1908, 1.2922,
        0.9461, 0.7714, 0.8298, 0.8781, 0.8904, 0.7487, 0.8328, 2.5652, 1.1931, 1.3635, 0.7753,
        1.0586, 1.2636, 1.22, 1.3011, 1.1671, 1.8736, 2.2285, 1.6501, 1.3744, 1.4489, 1.3229,
        1.3701, 2.3614, 2.5385, 2.2536, 1.8869, 2.2827, 1.5739, 3.0798, 0.8238, 0.7253, 0.7151,
        0.8143, 1.009, 1.2174, 1.2928,
      ]),
      2025,
      {
        note: words(
          "The country's pay for the group ",
          {
            'farm_market forest_fish subsistence farm_labour': 'farming (0.77',
            'metal_mach craft_print food_garment plant_ops assemblers': 'factory (1.06',
            'build_trades elec_trades drivers labourers refuse_other delivery lorry':
              'trades (1.00',
            'sales personal_serv fast_food cleaners shop_assist cashiers fastfood':
              'services (0.87',
            'health_pro health_assoc teachers care_personal protect primary_teach': 'care (1.39',
            'clerks_gen clerks_cust clerks_num clerks_other callcentre': 'office (1.25',
            'mgr_top mgr_admin mgr_prod mgr_hosp': 'executive (2.23',
            rest: 'knowledge (1.50',
          },
          ' times the average) is kept; how far this occupation lies above or below its group is taken from the United States.',
        ),
      },
    ),
    listOecdHealthRemun.of({ doctors: 3.1477, nurses: 1.5207 }, 2024),
  ),
  NLD: listTeamLabourGroups.of(
    row(columns3)([
      0.6667, 0.6491, 0.4878, 0.9777, 0.9554, 0.7479, 0.7714, 0.7546, 0.9207, 0.9991, 0.7316,
      0.5964, 0.6416, 0.6082, 0.6167, 0.5186, 0.5768, 1.8053, 0.8397, 0.9596, 0.5456, 0.745, 0.8035,
      0.7758, 0.8273, 0.7422, 1.3445, 1.5992, 1.1841, 0.9862, 1.0397, 0.9493, 0.9832, 1.8421,
      1.9803, 1.7581, 1.472, 1.638, 1.1294, 2.21, 0.5706, 0.5024, 0.4953, 0.6296, 0.7801, 0.7741,
      0.9098,
    ]),
    2025,
    {
      note: words(
        "The country's pay for the group ",
        {
          'farm_market forest_fish farm_labour': 'farming (0.64',
          'metal_mach craft_print food_garment plant_ops assemblers': 'factory (0.87',
          'build_trades elec_trades drivers labourers refuse_other delivery lorry': 'trades (0.76',
          'sales personal_serv fast_food cleaners shop_assist cashiers fastfood': 'services (0.60',
          'health_pro health_assoc teachers care_personal protect primary_teach': 'care (1.01',
          'clerks_gen clerks_cust clerks_num clerks_other callcentre': 'office (0.80',
          'mgr_top mgr_admin mgr_prod mgr_hosp': 'executive (1.78',
          rest: 'knowledge (1.15',
        },
        ' times the average) is kept; how far this occupation lies above or below its group is taken from the United States.',
      ),
    },
  ),
  NOR: listTeamLabourGroups.of(
    row(columns3)([
      0.603, 0.5871, 0.4412, 1.0488, 1.0248, 0.8022, 0.8274, 0.8095, 0.9939, 1.0785, 0.7897, 0.6438,
      0.6926, 0.6342, 0.6431, 0.5408, 0.6015, 1.7054, 0.7932, 0.9065, 0.5154, 0.7038, 0.7963,
      0.7688, 0.8199, 0.7355, 1.3798, 1.6412, 1.2152, 1.0122, 1.067, 0.9742, 1.009, 1.7055, 1.8334,
      1.6277, 1.3628, 1.6811, 1.1591, 2.2681, 0.595, 0.5239, 0.5165, 0.6796, 0.8421, 0.7672, 0.8595,
    ]),
    2025,
    {
      note: words(
        "The country's pay for the group ",
        {
          'farm_market forest_fish farm_labour': 'farming (0.59',
          'metal_mach craft_print food_garment plant_ops assemblers': 'factory (0.93',
          'build_trades elec_trades drivers labourers refuse_other delivery lorry': 'trades (0.90',
          'sales personal_serv fast_food cleaners shop_assist cashiers fastfood': 'services (0.63',
          'health_pro health_assoc teachers care_personal protect primary_teach': 'care (0.94',
          'clerks_gen clerks_cust clerks_num clerks_other callcentre': 'office (0.80',
          'mgr_top mgr_admin mgr_prod mgr_hosp': 'executive (1.64',
          rest: 'knowledge (1.16',
        },
        ' times the average) is kept; how far this occupation lies above or below its group is taken from the United States.',
      ),
    },
  ),
  NPL: joined(
    listTeamLabourGroups.of(
      row(columns2)([
        0.9365, 0.9118, 0.6222, 0.6852, 1.3375, 1.3069, 1.0231, 1.0552, 1.0323, 1.1817, 1.2824,
        0.9389, 0.7655, 0.8235, 0.7816, 0.7926, 0.6664, 0.7413, 2.174, 1.0112, 1.1556, 0.6571,
        0.8972, 0.9108, 0.8794, 0.9378, 0.8413, 1.6542, 1.9676, 1.4569, 1.2134, 1.2792, 1.168,
        1.2097, 2.0055, 2.1559, 1.914, 1.6025, 2.0154, 1.3896, 2.7192, 0.7333, 0.6456, 0.6365,
        0.8081, 1.0013, 0.8775, 1.0957,
      ]),
      2017,
      {
        at: 'pay_by_group of the country x US pay of the occupation relative to its group (BLS OEWS 2025)',
        note: words(
          "The country's pay for the group ",
          {
            'farm_market forest_fish subsistence farm_labour': 'farming (0.73',
            'metal_mach craft_print food_garment plant_ops assemblers': 'factory (1.16',
            'build_trades elec_trades drivers labourers refuse_other delivery lorry':
              'trades (0.94',
            'sales personal_serv fast_food cleaners shop_assist cashiers fastfood':
              'services (0.77',
            'health_pro health_assoc teachers care_personal protect primary_teach': 'care (1.13',
            'clerks_gen clerks_cust clerks_num clerks_other callcentre': 'office (0.89',
            'mgr_top mgr_admin mgr_prod mgr_hosp': 'executive (1.83',
            rest: 'knowledge (1.29',
          },
          ' times the average) is kept; how far this occupation lies above or below its group is taken from the United States.',
        ),
      },
    ),
    listOecdHealthRemun.of({ doctors: 2.6677, nurses: 1.2888 }, 2024),
  ),
  NZL: listTeamLabourGroups.of(
    row(columns3)([
      0.6758, 0.6579, 0.4944, 0.8947, 0.8742, 0.6844, 0.706, 0.6906, 0.8756, 0.9503, 0.6959, 0.5673,
      0.6102, 0.5945, 0.6029, 0.5069, 0.5638, 1.6565, 0.7705, 0.8805, 0.5006, 0.6836, 0.7732,
      0.7465, 0.7961, 0.7141, 1.2975, 1.5433, 1.1428, 0.9518, 1.0034, 0.9161, 0.9488, 1.6208,
      1.7424, 1.5469, 1.2951, 1.5808, 1.09, 2.1328, 0.5577, 0.491, 0.4841, 0.5988, 0.742, 0.7449,
      0.8348,
    ]),
    2025,
    {
      note: words(
        "The country's pay for the group ",
        {
          'farm_market forest_fish farm_labour': 'farming (0.62',
          'metal_mach craft_print food_garment plant_ops assemblers': 'factory (0.78',
          'build_trades elec_trades drivers labourers refuse_other delivery lorry': 'trades (0.69',
          'sales personal_serv fast_food cleaners shop_assist cashiers fastfood': 'services (0.58',
          'health_pro health_assoc teachers care_personal protect primary_teach': 'care (0.99',
          'clerks_gen clerks_cust clerks_num clerks_other callcentre': 'office (0.77',
          'mgr_top mgr_admin mgr_prod mgr_hosp': 'executive (1.61',
          rest: 'knowledge (1.08',
        },
        ' times the average) is kept; how far this occupation lies above or below its group is taken from the United States.',
      ),
    },
  ),
  OMN: joined(
    listTeamLabourGroups.of(
      row(columns3)([
        0.3391, 0.3302, 0.2481, 0.4251, 0.4154, 0.3252, 0.3354, 0.3281, 0.4339, 0.4709, 0.3448,
        0.2811, 0.3024, 0.4447, 0.4509, 0.3792, 0.4218, 2.49, 1.1581, 1.3236, 0.7526, 1.0276,
        1.1095, 1.0712, 1.1424, 1.0248, 2.0579, 2.4478, 1.8124, 1.5095, 1.5914, 1.453, 1.5049,
        3.2715, 3.5169, 3.1223, 2.6141, 2.5072, 1.7288, 3.3827, 0.4172, 0.3673, 0.3622, 0.2967,
        0.3677, 1.0689, 1.2549,
      ]),
      2025,
      {
        note: words(
          "The country's pay for the group ",
          {
            'farm_market forest_fish farm_labour': 'farming (0.31',
            'metal_mach craft_print food_garment plant_ops assemblers': 'factory (0.37',
            'build_trades elec_trades drivers labourers refuse_other delivery lorry':
              'trades (0.37',
            'sales personal_serv fast_food cleaners shop_assist cashiers fastfood':
              'services (0.44',
            'health_pro health_assoc teachers care_personal protect primary_teach': 'care (1.45',
            'clerks_gen clerks_cust clerks_num clerks_other callcentre': 'office (1.10',
            'mgr_top mgr_admin mgr_prod mgr_hosp': 'executive (3.15',
            rest: 'knowledge (1.73',
          },
          ' times the average) is kept; how far this occupation lies above or below its group is taken from the United States.',
        ),
      },
    ),
    listOecdHealthRemun.of({ doctors: 3.1167, nurses: 1.5107 }, 2024, {
      at: words(
        'median over ',
        {
          doctors: '31 measured countries (High income) of pay of doctors',
          nurses: '35 measured countries (High income) of pay of nurses',
        },
        " divided by pay of the health professionals group x this country's health professionals pay",
      ),
    }),
  ),
  PAK: joined(
    listTeamLabourGroups.of(
      row(columns2)([
        0.9867, 0.9607, 0.6556, 0.7219, 1.1825, 1.1554, 0.9045, 0.9329, 0.9127, 1.1927, 1.2943,
        0.9477, 0.7726, 0.8311, 1.0743, 1.0893, 0.916, 1.0188, 2.2946, 1.0673, 1.2197, 0.6935,
        0.947, 0.9075, 0.8762, 0.9344, 0.8382, 1.673, 1.99, 1.4735, 1.2273, 1.2938, 1.1813, 1.2234,
        1.4177, 1.524, 1.353, 1.1328, 2.0383, 1.4055, 2.7501, 1.0079, 0.8873, 0.8749, 0.8156,
        1.0106, 0.8743, 1.1564,
      ]),
      2025,
      {
        note: words(
          "The country's pay for the group ",
          {
            'farm_market forest_fish subsistence farm_labour': 'farming (0.92',
            'metal_mach craft_print food_garment plant_ops assemblers': 'factory (0.98',
            'build_trades elec_trades drivers labourers refuse_other delivery lorry':
              'trades (0.91',
            'sales personal_serv fast_food cleaners shop_assist cashiers fastfood':
              'services (1.07',
            'health_pro health_assoc teachers care_personal protect primary_teach': 'care (1.21',
            'clerks_gen clerks_cust clerks_num clerks_other callcentre': 'office (0.90',
            'mgr_top mgr_admin mgr_prod mgr_hosp': 'executive (1.29',
            rest: 'knowledge (1.30',
          },
          ' times the average) is kept; how far this occupation lies above or below its group is taken from the United States.',
        ),
      },
    ),
    listOecdHealthRemun.of({ doctors: 2.8156, nurses: 1.3602 }, 2024),
  ),
  PAN: joined(
    listTeamLabourGroups.of(
      row(columns2)([
        0.8259, 0.8042, 0.5487, 0.6043, 0.972, 0.9497, 0.7434, 0.7668, 0.7502, 0.9691, 1.0516, 0.77,
        0.6277, 0.6753, 0.6635, 0.6728, 0.5658, 0.6293, 2.416, 1.1237, 1.2843, 0.7302, 0.9971,
        0.9776, 0.9439, 1.0066, 0.903, 1.9747, 2.3487, 1.7392, 1.4485, 1.5271, 1.3943, 1.444,
        2.2779, 2.4487, 2.1739, 1.8201, 2.4058, 1.6589, 3.246, 0.6225, 0.5481, 0.5404, 0.6626,
        0.8211, 0.9419, 1.2176,
      ]),
      2025,
      {
        note: words(
          "The country's pay for the group ",
          {
            'farm_market forest_fish subsistence farm_labour': 'farming (0.61',
            'metal_mach craft_print food_garment plant_ops assemblers': 'factory (0.86',
            'build_trades elec_trades drivers labourers refuse_other delivery lorry':
              'trades (0.80',
            'sales personal_serv fast_food cleaners shop_assist cashiers fastfood':
              'services (0.65',
            'health_pro health_assoc teachers care_personal protect primary_teach': 'care (1.14',
            'clerks_gen clerks_cust clerks_num clerks_other callcentre': 'office (0.96',
            'mgr_top mgr_admin mgr_prod mgr_hosp': 'executive (2.13',
            rest: 'knowledge (1.59',
          },
          ' times the average) is kept; how far this occupation lies above or below its group is taken from the United States.',
        ),
      },
    ),
    listOecdHealthRemun.of({ doctors: 3.024, nurses: 1.4658 }, 2024, {
      at: words(
        'median over ',
        {
          doctors: '31 measured countries (High income) of pay of doctors',
          nurses: '35 measured countries (High income) of pay of nurses',
        },
        " divided by pay of the health professionals group x this country's health professionals pay",
      ),
    }),
  ),
  PER: joined(
    listTeamLabourGroups.of(
      row(columns3)([
        1.1789, 1.1479, 0.8626, 0.9887, 0.9661, 0.7563, 0.78, 0.7631, 1.104, 1.198, 0.8771, 0.7151,
        0.7693, 0.6769, 0.6864, 0.5771, 0.6419, 2.746, 1.2772, 1.4596, 0.8299, 1.1333, 1.1338,
        1.0947, 1.1674, 1.0472, 1.9148, 2.2776, 1.6865, 1.4047, 1.4808, 1.352, 1.4003, 3.7191,
        3.998, 3.5494, 2.9718, 2.333, 1.6086, 3.1476, 0.635, 0.5591, 0.5512, 0.7549, 0.9354, 1.0924,
        1.3839,
      ]),
      2025,
      {
        note: words(
          "The country's pay for the group ",
          {
            'farm_market forest_fish farm_labour': 'farming (1.02',
            'metal_mach craft_print food_garment plant_ops assemblers': 'factory (0.90',
            'build_trades elec_trades drivers labourers refuse_other delivery lorry':
              'trades (0.85',
            'sales personal_serv fast_food cleaners shop_assist cashiers fastfood':
              'services (0.66',
            'health_pro health_assoc teachers care_personal protect primary_teach': 'care (1.60',
            'clerks_gen clerks_cust clerks_num clerks_other callcentre': 'office (1.09',
            'mgr_top mgr_admin mgr_prod mgr_hosp': 'executive (3.57',
            rest: 'knowledge (1.53',
          },
          ' times the average) is kept; how far this occupation lies above or below its group is taken from the United States.',
        ),
      },
    ),
    listOecdHealthRemun.of({ doctors: 2.8157, nurses: 1.6278 }, 2024, {
      at: words(
        'median over ',
        {
          doctors: '3 measured countries (Upper-middle income) of pay of doctors',
          nurses: '37 measured countries (all income levels) of pay of nurses',
        },
        " divided by pay of the health professionals group x this country's health professionals pay",
      ),
    }),
  ),
  PHL: joined(
    listTeamLabourGroups.of(
      row(columns2)([
        0.7801, 0.7595, 0.5183, 0.5707, 1.1183, 1.0927, 0.8554, 0.8822, 0.8631, 1.1026, 1.1965,
        0.8761, 0.7143, 0.7683, 0.872, 0.8841, 0.7435, 0.8269, 2.8743, 1.3369, 1.5278, 0.8687,
        1.1862, 1.2693, 1.2255, 1.3069, 1.1724, 2.026, 2.4099, 1.7844, 1.4862, 1.5668, 1.4305,
        1.4816, 2.4459, 2.6293, 2.3343, 1.9544, 2.4684, 1.702, 3.3304, 0.818, 0.7202, 0.7101, 0.754,
        0.9343, 1.2229, 1.4486,
      ]),
      2025,
      {
        note: words(
          "The country's pay for the group ",
          {
            'farm_market forest_fish subsistence farm_labour': 'farming (0.68',
            'metal_mach craft_print food_garment plant_ops assemblers': 'factory (0.96',
            'build_trades elec_trades drivers labourers refuse_other delivery lorry':
              'trades (0.83',
            'sales personal_serv fast_food cleaners shop_assist cashiers fastfood':
              'services (0.86',
            'health_pro health_assoc teachers care_personal protect primary_teach': 'care (1.46',
            'clerks_gen clerks_cust clerks_num clerks_other callcentre': 'office (1.25',
            'mgr_top mgr_admin mgr_prod mgr_hosp': 'executive (2.31',
            rest: 'knowledge (1.66',
          },
          ' times the average) is kept; how far this occupation lies above or below its group is taken from the United States.',
        ),
      },
    ),
    listOecdHealthRemun.of({ doctors: 2.9473, nurses: 1.7039 }, 2024, {
      at: words(
        'median over ',
        {
          doctors: '3 measured countries (Upper-middle income) of pay of doctors',
          nurses: '37 measured countries (all income levels) of pay of nurses',
        },
        " divided by pay of the health professionals group x this country's health professionals pay",
      ),
    }),
  ),
  PNG: joined(
    listTeamLabourGroups.of(
      row(columns23)([
        1.0645, 1.0364, 0.7072, 0.7788, 1.175, 1.1481, 0.8987, 0.927, 1.0861, 1.1786, 0.8629,
        0.7035, 0.7568, 0.8899, 0.9023, 0.8439, 2.4636, 1.1458, 1.3095, 0.7446, 1.0167, 1.177,
        1.1365, 1.212, 1.0872, 1.879, 2.235, 1.655, 1.3784, 1.4531, 1.3267, 1.3741, 1.7412, 1.8717,
        1.6617, 1.3913, 2.2893, 1.5785, 3.0888, 0.8348, 0.735, 0.7247, 0.7427, 0.9202, 1.134,
        1.2416,
      ]),
      2025,
      {
        note: words(
          "The country's pay for the group ",
          {
            'farm_market forest_fish subsistence farm_labour': 'farming (0.90',
            'metal_mach craft_print food_garment plant_ops': 'factory (1.02',
            'build_trades elec_trades drivers labourers refuse_other delivery lorry':
              'trades (0.96',
            'sales personal_serv cleaners shop_assist cashiers fastfood': 'services (0.89',
            'health_pro health_assoc teachers care_personal protect primary_teach': 'care (1.31',
            'clerks_gen clerks_cust clerks_num clerks_other callcentre': 'office (1.17',
            'mgr_top mgr_admin mgr_prod mgr_hosp': 'executive (1.74',
            rest: 'knowledge (1.47',
          },
          ' times the average) is kept; how far this occupation lies above or below its group is taken from the United States.',
        ),
      },
    ),
    listOecdHealthRemun.of({ doctors: 3.023, nurses: 1.4604 }, 2024),
  ),
  POL: listTeamLabourGroups.of(
    row(columns2)([
      0.7196, 0.7006, 0.4781, 0.5265, 1.0429, 1.0191, 0.7977, 0.8228, 0.805, 1.0032, 1.0887, 0.7971,
      0.6499, 0.6991, 0.7101, 0.72, 0.6054, 0.6734, 1.8093, 0.8415, 0.9617, 0.5468, 0.7467, 0.8472,
      0.818, 0.8724, 0.7826, 1.3596, 1.6172, 1.1975, 0.9974, 1.0515, 0.96, 0.9943, 1.5286, 1.6432,
      1.4589, 1.2214, 1.6565, 1.1422, 2.235, 0.6662, 0.5865, 0.5783, 0.686, 0.85, 0.8163, 0.9118,
    ]),
    2025,
    {
      note: words(
        "The country's pay for the group ",
        {
          'farm_market forest_fish subsistence farm_labour': 'farming (0.69',
          'metal_mach craft_print food_garment plant_ops assemblers': 'factory (0.91',
          'build_trades elec_trades drivers labourers refuse_other delivery lorry': 'trades (0.89',
          'sales personal_serv fast_food cleaners shop_assist cashiers fastfood': 'services (0.70',
          'health_pro health_assoc teachers care_personal protect primary_teach': 'care (1.12',
          'clerks_gen clerks_cust clerks_num clerks_other callcentre': 'office (0.85',
          'mgr_top mgr_admin mgr_prod mgr_hosp': 'executive (1.47',
          rest: 'knowledge (1.16',
        },
        ' times the average) is kept; how far this occupation lies above or below its group is taken from the United States.',
      ),
    },
  ),
  PRI: joined(
    listTeamLabourGroups.of(
      row(columns2)([
        0.4892, 0.4763, 0.325, 0.3579, 0.8263, 0.8074, 0.632, 0.6519, 0.6377, 0.9056, 0.9827,
        0.7195, 0.5866, 0.6311, 0.7554, 0.766, 0.6441, 0.7164, 2.1427, 0.9966, 1.139, 0.6476,
        0.8843, 0.6758, 0.6525, 0.6958, 0.6242, 1.5517, 1.8457, 1.3667, 1.1383, 1.2, 1.0956, 1.1347,
        2.2014, 2.3665, 2.1009, 1.759, 1.8905, 1.3036, 2.5507, 0.7087, 0.624, 0.6152, 0.6193,
        0.7673, 0.6511, 1.0799,
      ]),
      2020,
      {
        at: 'pay_by_group of the country x US pay of the occupation relative to its group (BLS OEWS 2025)',
        note: words(
          "The country's pay for the group ",
          {
            'farm_market forest_fish subsistence farm_labour': 'farming (0.42',
            'metal_mach craft_print food_garment plant_ops assemblers': 'factory (0.72',
            'build_trades elec_trades drivers labourers refuse_other delivery lorry':
              'trades (0.75',
            'sales personal_serv fast_food cleaners shop_assist cashiers fastfood':
              'services (0.74',
            'health_pro health_assoc teachers care_personal protect primary_teach': 'care (1.15',
            'clerks_gen clerks_cust clerks_num clerks_other callcentre': 'office (0.67',
            'mgr_top mgr_admin mgr_prod mgr_hosp': 'executive (2.05',
            rest: 'knowledge (1.26',
          },
          ' times the average) is kept; how far this occupation lies above or below its group is taken from the United States.',
        ),
      },
    ),
    listOecdHealthRemun.of({ doctors: 2.682, nurses: 1.3 }, 2024, {
      at: words(
        'median over ',
        {
          doctors: '31 measured countries (High income) of pay of doctors',
          nurses: '35 measured countries (High income) of pay of nurses',
        },
        " divided by pay of the health professionals group x this country's health professionals pay",
      ),
    }),
  ),
  PRT: listTeamLabourGroups.of(
    row(columns3)([
      0.7694, 0.7491, 0.5629, 0.9867, 0.9641, 0.7547, 0.7784, 0.7615, 0.9195, 0.9978, 0.7306,
      0.5956, 0.6407, 0.7411, 0.7515, 0.6319, 0.7029, 1.96, 0.9116, 1.0418, 0.5924, 0.8089, 0.8497,
      0.8204, 0.8749, 0.7849, 1.4363, 1.7084, 1.265, 1.0536, 1.1108, 1.0142, 1.0504, 1.646, 1.7694,
      1.5709, 1.3152, 1.75, 1.2066, 2.3611, 0.6953, 0.6121, 0.6035, 0.6287, 0.7791, 0.8187, 0.9878,
    ]),
    2025,
    {
      note: words(
        "The country's pay for the group ",
        {
          'farm_market forest_fish farm_labour': 'farming (0.74',
          'metal_mach craft_print food_garment plant_ops assemblers': 'factory (0.85',
          'build_trades elec_trades drivers labourers refuse_other delivery lorry': 'trades (0.80',
          'sales personal_serv fast_food cleaners shop_assist cashiers fastfood': 'services (0.73',
          'health_pro health_assoc teachers care_personal protect primary_teach': 'care (1.10',
          'clerks_gen clerks_cust clerks_num clerks_other callcentre': 'office (0.85',
          'mgr_top mgr_admin mgr_prod mgr_hosp': 'executive (1.53',
          rest: 'knowledge (1.23',
        },
        ' times the average) is kept; how far this occupation lies above or below its group is taken from the United States.',
      ),
    },
  ),
  PRY: joined(
    listTeamLabourGroups.of(
      row(columns2)([
        0.8607, 0.838, 0.5718, 0.6297, 1.0999, 1.0747, 0.8413, 0.8677, 0.8489, 1.0456, 1.1346,
        0.8307, 0.6773, 0.7286, 0.8165, 0.8279, 0.6961, 0.7743, 2.4291, 1.1298, 1.2912, 0.7342,
        1.0025, 1.0263, 0.9909, 1.0567, 0.9479, 1.7393, 2.0688, 1.5319, 1.2759, 1.345, 1.2281,
        1.2719, 2.3101, 2.4833, 2.2047, 1.8459, 2.119, 1.4611, 2.859, 0.7659, 0.6744, 0.6649, 0.715,
        0.8859, 0.9888, 1.2242,
      ]),
      2025,
      {
        note: words(
          "The country's pay for the group ",
          {
            'farm_market forest_fish subsistence farm_labour': 'farming (0.76',
            'metal_mach craft_print food_garment plant_ops assemblers': 'factory (0.95',
            'build_trades elec_trades drivers labourers refuse_other delivery lorry':
              'trades (0.85',
            'sales personal_serv fast_food cleaners shop_assist cashiers fastfood':
              'services (0.80',
            'health_pro health_assoc teachers care_personal protect primary_teach': 'care (1.29',
            'clerks_gen clerks_cust clerks_num clerks_other callcentre': 'office (1.02',
            'mgr_top mgr_admin mgr_prod mgr_hosp': 'executive (2.19',
            rest: 'knowledge (1.38',
          },
          ' times the average) is kept; how far this occupation lies above or below its group is taken from the United States.',
        ),
      },
    ),
    listOecdHealthRemun.of({ doctors: 2.4908, nurses: 1.44 }, 2024, {
      at: words(
        'median over ',
        {
          doctors: '3 measured countries (Upper-middle income) of pay of doctors',
          nurses: '37 measured countries (all income levels) of pay of nurses',
        },
        " divided by pay of the health professionals group x this country's health professionals pay",
      ),
    }),
  ),
  PSE: joined(
    listTeamLabourGroups.of(
      row(columns8)([
        0.8423, 0.5596, 0.6163, 1.4334, 1.4005, 1.0964, 1.1308, 1.1063, 1.3114, 1.423, 1.0419,
        0.8495, 0.9138, 0.8313, 0.8429, 0.7088, 0.7884, 1.5135, 0.704, 0.8045, 0.4574, 0.6246,
        0.821, 0.7927, 0.8453, 0.7583, 1.1731, 1.3953, 1.0332, 0.8605, 0.9072, 0.8283, 0.8578,
        1.3904, 1.4947, 1.3269, 1.111, 1.4292, 0.9855, 1.9283, 0.7799, 0.6866, 0.677, 0.8967,
        1.1111, 0.791, 0.7628,
      ]),
      2025,
      {
        note: words(
          "The country's pay for the group ",
          {
            'farm_market subsistence farm_labour': 'farming (0.70',
            'metal_mach craft_print food_garment plant_ops assemblers': 'factory (1.23',
            'build_trades elec_trades drivers labourers refuse_other delivery lorry':
              'trades (1.09',
            'sales personal_serv fast_food cleaners shop_assist cashiers fastfood':
              'services (0.82',
            'health_pro health_assoc teachers care_personal protect primary_teach': 'care (0.96',
            'clerks_gen clerks_cust clerks_num clerks_other callcentre': 'office (0.81',
            'mgr_top mgr_admin mgr_prod mgr_hosp': 'executive (1.36',
            rest: 'knowledge (0.97',
          },
          ' times the average) is kept; how far this occupation lies above or below its group is taken from the United States.',
        ),
      },
    ),
    listOecdHealthRemun.of({ doctors: 1.8572, nurses: 0.8972 }, 2024),
  ),
  PYF: joined(
    listTeamLabourGroups.of(
      row(columns3)([
        0.7689, 0.7487, 0.5627, 1.0181, 0.9948, 0.7788, 0.8033, 0.7859, 0.9966, 1.0813, 0.7917,
        0.6455, 0.6944, 0.6766, 0.686, 0.5768, 0.6415, 1.885, 0.8767, 1.002, 0.5697, 0.7779, 0.8798,
        0.8495, 0.9059, 0.8127, 1.4765, 1.7562, 1.3004, 1.0831, 1.1418, 1.0425, 1.0797, 1.8444,
        1.9827, 1.7603, 1.4738, 1.7988, 1.2404, 2.4271, 0.6347, 0.5587, 0.5509, 0.6814, 0.8443,
        0.8477, 0.95,
      ]),
      2025,
      {
        note: words(
          "The country's pay for the group ",
          {
            'farm_market forest_fish farm_labour': 'farming (0.71',
            'metal_mach craft_print food_garment plant_ops assemblers': 'factory (0.89',
            'build_trades elec_trades drivers labourers refuse_other delivery lorry':
              'trades (0.78',
            'sales personal_serv fast_food cleaners shop_assist cashiers fastfood':
              'services (0.66',
            'health_pro health_assoc teachers care_personal protect primary_teach': 'care (1.13',
            'clerks_gen clerks_cust clerks_num clerks_other callcentre': 'office (0.87',
            'mgr_top mgr_admin mgr_prod mgr_hosp': 'executive (1.83',
            rest: 'knowledge (1.23',
          },
          ' times the average) is kept; how far this occupation lies above or below its group is taken from the United States.',
        ),
      },
    ),
    listOecdHealthRemun.of({ doctors: 2.3594, nurses: 1.1436 }, 2024, {
      at: words(
        'median over ',
        {
          doctors: '31 measured countries (High income) of pay of doctors',
          nurses: '35 measured countries (High income) of pay of nurses',
        },
        " divided by pay of the health professionals group x this country's health professionals pay",
      ),
    }),
  ),
  QAT: joined(
    listTeamLabourGroups.of(
      row(columns3)([
        0.3469, 0.3378, 0.2538, 0.4096, 0.4003, 0.3133, 0.3232, 0.3162, 0.4031, 0.4374, 0.3203,
        0.2611, 0.2809, 0.4285, 0.4345, 0.3654, 0.4064, 2.9765, 1.3844, 1.5822, 0.8996, 1.2284,
        1.6585, 1.6013, 1.7077, 1.5318, 2.3513, 2.7967, 2.0709, 1.7248, 1.8183, 1.6602, 1.7194,
        3.8198, 4.1062, 3.6455, 3.0522, 2.8647, 1.9752, 3.8651, 0.402, 0.3539, 0.349, 0.2756,
        0.3415, 1.5979, 1.5001,
      ]),
      2022,
      {
        at: 'pay_by_group of the country x US pay of the occupation relative to its group (BLS OEWS 2025)',
        note: words(
          "The country's pay for the group ",
          {
            'farm_market forest_fish farm_labour': 'farming (0.32',
            'metal_mach craft_print food_garment plant_ops assemblers': 'factory (0.36',
            'build_trades elec_trades drivers labourers refuse_other delivery lorry':
              'trades (0.34',
            'sales personal_serv fast_food cleaners shop_assist cashiers fastfood':
              'services (0.42',
            'health_pro health_assoc teachers care_personal protect primary_teach': 'care (1.73',
            'clerks_gen clerks_cust clerks_num clerks_other callcentre': 'office (1.65',
            'mgr_top mgr_admin mgr_prod mgr_hosp': 'executive (3.67',
            rest: 'knowledge (1.97',
          },
          ' times the average) is kept; how far this occupation lies above or below its group is taken from the United States.',
        ),
      },
    ),
    listOecdHealthRemun.of({ doctors: 3.7256, nurses: 1.8058 }, 2024, {
      at: words(
        'median over ',
        {
          doctors: '31 measured countries (High income) of pay of doctors',
          nurses: '35 measured countries (High income) of pay of nurses',
        },
        " divided by pay of the health professionals group x this country's health professionals pay",
      ),
    }),
  ),
  ROU: joined(
    listTeamLabourGroups.of(
      row(columns3)([
        0.9138, 0.8897, 0.6686, 1.1029, 1.0776, 0.8436, 0.8701, 0.8512, 1.0861, 1.1786, 0.8629,
        0.7035, 0.7568, 0.8105, 0.8218, 0.691, 0.7686, 1.9047, 0.8859, 1.0125, 0.5757, 0.7861,
        0.9908, 0.9566, 1.0202, 0.9151, 1.4267, 1.697, 1.2566, 1.0466, 1.1033, 1.0074, 1.0433,
        1.597, 1.7167, 1.5241, 1.2761, 1.7383, 1.1986, 2.3453, 0.7603, 0.6694, 0.66, 0.7427, 0.9202,
        0.9546, 0.96,
      ]),
      2025,
      {
        note: words(
          "The country's pay for the group ",
          {
            'farm_market forest_fish farm_labour': 'farming (0.86',
            'metal_mach craft_print food_garment plant_ops assemblers': 'factory (0.96',
            'build_trades elec_trades drivers labourers refuse_other delivery lorry':
              'trades (0.91',
            'sales personal_serv fast_food cleaners shop_assist cashiers fastfood':
              'services (0.81',
            'health_pro health_assoc teachers care_personal protect primary_teach': 'care (1.10',
            'clerks_gen clerks_cust clerks_num clerks_other callcentre': 'office (0.99',
            'mgr_top mgr_admin mgr_prod mgr_hosp': 'executive (1.54',
            rest: 'knowledge (1.23',
          },
          ' times the average) is kept; how far this occupation lies above or below its group is taken from the United States.',
        ),
      },
    ),
    listOecdHealthRemun.of({ doctors: 2.3841, nurses: 1.1556 }, 2024, {
      at: words(
        'median over ',
        {
          doctors: '31 measured countries (High income) of pay of doctors',
          nurses: '35 measured countries (High income) of pay of nurses',
        },
        " divided by pay of the health professionals group x this country's health professionals pay",
      ),
    }),
  ),
  RUS: joined(
    listTeamLabourGroups.of(
      row(columns2)([
        0.8129, 0.7915, 0.5401, 0.5948, 1.0918, 1.0668, 0.8351, 0.8614, 0.8427, 1.0513, 1.1409,
        0.8353, 0.681, 0.7326, 0.6475, 0.6566, 0.5521, 0.6141, 1.8398, 0.8557, 0.978, 0.5561,
        0.7593, 0.7027, 0.6785, 0.7236, 0.6491, 1.3244, 1.5753, 1.1665, 0.9716, 1.0242, 0.9351,
        0.9685, 2.2062, 2.3716, 2.1055, 1.7628, 1.6136, 1.1126, 2.1771, 0.6075, 0.5348, 0.5273,
        0.7189, 0.8908, 0.677, 0.9272,
      ]),
      2021,
      {
        at: 'pay_by_group of the country x US pay of the occupation relative to its group (BLS OEWS 2025)',
        note: words(
          "The country's pay for the group ",
          {
            'farm_market forest_fish subsistence farm_labour': 'farming (0.69',
            'metal_mach craft_print food_garment plant_ops assemblers': 'factory (0.97',
            'build_trades elec_trades drivers labourers refuse_other delivery lorry':
              'trades (0.87',
            'sales personal_serv fast_food cleaners shop_assist cashiers fastfood':
              'services (0.65',
            'health_pro health_assoc teachers care_personal protect primary_teach': 'care (1.03',
            'clerks_gen clerks_cust clerks_num clerks_other callcentre': 'office (0.70',
            'mgr_top mgr_admin mgr_prod mgr_hosp': 'executive (2.10',
            rest: 'knowledge (1.12',
          },
          ' times the average) is kept; how far this occupation lies above or below its group is taken from the United States.',
        ),
      },
    ),
    listOecdHealthRemun.of({ doctors: 2.3028, nurses: 1.1162 }, 2024, {
      at: words(
        'median over ',
        {
          doctors: '31 measured countries (High income) of pay of doctors',
          nurses: '35 measured countries (High income) of pay of nurses',
        },
        " divided by pay of the health professionals group x this country's health professionals pay",
      ),
    }),
  ),
  RWA: joined(
    listTeamLabourGroups.of(
      row(columns5)([
        0.825, 0.8033, 0.5481, 0.6036, 2.3931, 2.3383, 1.8304, 1.888, 1.5006, 1.6284, 1.1923,
        0.9721, 1.0457, 0.9753, 0.989, 0.8316, 0.925, 4.4961, 2.0912, 2.3899, 1.3589, 1.8555,
        2.7624, 2.6672, 2.8444, 2.5515, 3.8945, 4.6323, 3.4301, 2.8569, 3.0118, 2.7498, 2.848,
        5.6153, 6.0363, 5.359, 4.4869, 4.7449, 3.2717, 6.4018, 0.915, 0.8056, 0.7943, 1.0261,
        1.2715, 2.6615, 2.2659,
      ]),
      2024,
      {
        at: 'pay_by_group of the country x US pay of the occupation relative to its group (BLS OEWS 2025)',
        note: words(
          "The country's pay for the group ",
          {
            'farm_market forest_fish subsistence farm_labour': 'farming (0.60',
            'metal_mach craft_print food_garment plant_ops': 'factory (2.03',
            'build_trades elec_trades drivers labourers refuse_other delivery lorry':
              'trades (1.12',
            'sales personal_serv fast_food cleaners shop_assist cashiers fastfood':
              'services (0.97',
            'health_pro health_assoc teachers care_personal protect primary_teach': 'care (2.40',
            'clerks_gen clerks_cust clerks_num clerks_other callcentre': 'office (2.73',
            'mgr_top mgr_admin mgr_prod mgr_hosp': 'executive (5.45',
            rest: 'knowledge (3.28',
          },
          ' times the average) is kept; how far this occupation lies above or below its group is taken from the United States.',
        ),
      },
    ),
    listOecdHealthRemun.of({ doctors: 5.517, nurses: 2.6653 }, 2024),
  ),
  SAU: joined(
    listTeamLabourGroups.of(
      row(columns3)([
        0.3268, 0.3182, 0.2391, 0.4931, 0.4818, 0.3772, 0.389, 0.3806, 0.4844, 0.5257, 0.3849,
        0.3138, 0.3375, 0.5466, 0.5543, 0.4661, 0.5184, 2.3994, 1.116, 1.2754, 0.7252, 0.9902,
        1.0691, 1.0322, 1.1008, 0.9875, 1.9656, 2.338, 1.7312, 1.4419, 1.5201, 1.3879, 1.4374,
        2.6793, 2.8802, 2.557, 2.1409, 2.3948, 1.6513, 3.2311, 0.5128, 0.4515, 0.4451, 0.3312,
        0.4104, 1.03, 1.2093,
      ]),
      2022,
      {
        at: 'pay_by_group of the country x US pay of the occupation relative to its group (BLS OEWS 2025)',
        note: words(
          "The country's pay for the group ",
          {
            'farm_market forest_fish farm_labour': 'farming (0.30',
            'metal_mach craft_print food_garment plant_ops assemblers': 'factory (0.43',
            'build_trades elec_trades drivers labourers refuse_other delivery lorry':
              'trades (0.41',
            'sales personal_serv fast_food cleaners shop_assist cashiers fastfood':
              'services (0.54',
            'health_pro health_assoc teachers care_personal protect primary_teach': 'care (1.39',
            'clerks_gen clerks_cust clerks_num clerks_other callcentre': 'office (1.06',
            'mgr_top mgr_admin mgr_prod mgr_hosp': 'executive (2.58',
            rest: 'knowledge (1.65',
          },
          ' times the average) is kept; how far this occupation lies above or below its group is taken from the United States.',
        ),
      },
    ),
    listOecdHealthRemun.of({ doctors: 3.0033, nurses: 1.4557 }, 2024, {
      at: words(
        'median over ',
        {
          doctors: '31 measured countries (High income) of pay of doctors',
          nurses: '35 measured countries (High income) of pay of nurses',
        },
        " divided by pay of the health professionals group x this country's health professionals pay",
      ),
    }),
  ),
  SDN: joined(
    listTeamLabourGroups.of(
      row(columns2)([
        0.8451, 0.8228, 0.5614, 0.6183, 1.0648, 1.0405, 0.8145, 0.8401, 0.8219, 1.5043, 1.6324,
        1.1952, 0.9744, 1.0482, 1.497, 1.5179, 1.2764, 1.4197, 1.7075, 0.7942, 0.9076, 0.5161,
        0.7047, 0.4728, 0.4565, 0.4868, 0.4367, 0.9868, 1.1738, 0.8691, 0.7239, 0.7631, 0.6968,
        0.7216, 0.5192, 0.5582, 0.4955, 0.4149, 1.2023, 0.829, 1.6221, 1.4044, 1.2365, 1.2191,
        1.0286, 1.2746, 0.4555, 0.8606,
      ]),
      2022,
      {
        at: 'pay_by_group of the country x US pay of the occupation relative to its group (BLS OEWS 2025)',
        note: words(
          "The country's pay for the group ",
          {
            'farm_market forest_fish subsistence farm_labour': 'farming (0.64',
            'metal_mach craft_print food_garment plant_ops assemblers': 'factory (0.92',
            'build_trades elec_trades drivers labourers refuse_other delivery lorry':
              'trades (1.24',
            'sales personal_serv fast_food cleaners shop_assist cashiers fastfood':
              'services (1.49',
            'health_pro health_assoc teachers care_personal protect primary_teach': 'care (0.93',
            'clerks_gen clerks_cust clerks_num clerks_other callcentre': 'office (0.47',
            'mgr_top mgr_admin mgr_prod mgr_hosp': 'executive (0.49',
            rest: 'knowledge (0.79',
          },
          ' times the average) is kept; how far this occupation lies above or below its group is taken from the United States.',
        ),
      },
    ),
    listOecdHealthRemun.of({ doctors: 2.0952, nurses: 1.0122 }, 2024),
  ),
  SEN: joined(
    listTeamLabourGroups.of(
      row(columns2)([
        0.6965, 0.6781, 0.4627, 0.5096, 1.0406, 1.0168, 0.7959, 0.8209, 0.8031, 1.0312, 1.119,
        0.8193, 0.668, 0.7185, 0.9626, 0.976, 0.8207, 0.9128, 3.1806, 1.4793, 1.6907, 0.9613,
        1.3126, 1.7455, 1.6854, 1.7973, 1.6123, 2.0675, 2.4592, 1.821, 1.5167, 1.5989, 1.4598,
        1.5119, 2.1148, 2.2734, 2.0183, 1.6899, 2.519, 1.7369, 3.3986, 0.903, 0.795, 0.7839, 0.7051,
        0.8737, 1.6818, 1.603,
      ]),
      2025,
      {
        note: words(
          "The country's pay for the group ",
          {
            'farm_market forest_fish subsistence farm_labour': 'farming (0.62',
            'metal_mach craft_print food_garment plant_ops assemblers': 'factory (0.89',
            'build_trades elec_trades drivers labourers refuse_other delivery lorry':
              'trades (0.88',
            'sales personal_serv fast_food cleaners shop_assist cashiers fastfood':
              'services (0.96',
            'health_pro health_assoc teachers care_personal protect primary_teach': 'care (1.72',
            'clerks_gen clerks_cust clerks_num clerks_other callcentre': 'office (1.72',
            'mgr_top mgr_admin mgr_prod mgr_hosp': 'executive (2.00',
            rest: 'knowledge (1.67',
          },
          ' times the average) is kept; how far this occupation lies above or below its group is taken from the United States.',
        ),
      },
    ),
    listOecdHealthRemun.of({ doctors: 3.9028, nurses: 1.8855 }, 2024),
  ),
  SGP: joined(
    listTeamLabourGroups.of(
      row(columns24)([
        0.3373, 0.2468, 0.5693, 0.5563, 0.4355, 0.4492, 0.4394, 0.5022, 0.545, 0.399, 0.3253, 0.35,
        0.4313, 0.4373, 0.3677, 0.409, 1.6477, 0.7664, 0.8759, 0.498, 0.68, 0.5757, 0.5559, 0.5928,
        0.5318, 1.2543, 1.4919, 1.1047, 0.9201, 0.97, 0.8856, 0.9172, 1.814, 1.95, 1.7312, 1.4495,
        1.5281, 1.0537, 2.0618, 0.4046, 0.3562, 0.3512, 0.3434, 0.4255, 0.5547, 0.8304,
      ]),
      2021,
      {
        at: 'pay_by_group of the country x US pay of the occupation relative to its group (BLS OEWS 2025)',
        note: words(
          "The country's pay for the group ",
          {
            'farm_market farm_labour': 'farming (0.31',
            'metal_mach craft_print food_garment plant_ops assemblers': 'factory (0.49',
            'build_trades elec_trades drivers labourers refuse_other delivery lorry':
              'trades (0.40',
            'sales personal_serv fast_food cleaners shop_assist cashiers fastfood':
              'services (0.42',
            'health_pro health_assoc teachers care_personal protect primary_teach': 'care (1.02',
            'clerks_gen clerks_cust clerks_num clerks_other callcentre': 'office (0.57',
            'mgr_top mgr_admin mgr_prod mgr_hosp': 'executive (1.81',
            rest: 'knowledge (1.07',
          },
          ' times the average) is kept; how far this occupation lies above or below its group is taken from the United States.',
        ),
      },
    ),
    listOecdHealthRemun.of({ doctors: 2.0624, nurses: 0.9996 }, 2024, {
      at: words(
        'median over ',
        {
          doctors: '31 measured countries (High income) of pay of doctors',
          nurses: '35 measured countries (High income) of pay of nurses',
        },
        " divided by pay of the health professionals group x this country's health professionals pay",
      ),
    }),
  ),
  SLB: joined(
    listTeamLabourGroups.of(
      row(columns2)([
        0.975, 0.9493, 0.6478, 0.7133, 1.1853, 1.1581, 0.9066, 0.9351, 0.9148, 1.1677, 1.2671,
        0.9278, 0.7564, 0.8137, 0.8897, 0.9022, 0.7586, 0.8438, 2.4322, 1.1312, 1.2929, 0.7351,
        1.0038, 1.1785, 1.1379, 1.2135, 1.0886, 1.8791, 2.2351, 1.655, 1.3784, 1.4532, 1.3268,
        1.3742, 1.8172, 1.9535, 1.7343, 1.4521, 2.2894, 1.5786, 3.0889, 0.8347, 0.7349, 0.7246,
        0.7985, 0.9894, 1.1355, 1.2258,
      ]),
      2025,
      {
        note: words(
          "The country's pay for the group ",
          {
            'farm_market forest_fish subsistence farm_labour': 'farming (0.90',
            'metal_mach craft_print food_garment plant_ops assemblers': 'factory (1.02',
            'build_trades elec_trades drivers labourers refuse_other delivery lorry':
              'trades (0.96',
            'sales personal_serv fast_food cleaners shop_assist cashiers fastfood':
              'services (0.89',
            'health_pro health_assoc teachers care_personal protect primary_teach': 'care (1.30',
            'clerks_gen clerks_cust clerks_num clerks_other callcentre': 'office (1.16',
            'mgr_top mgr_admin mgr_prod mgr_hosp': 'executive (1.74',
            rest: 'knowledge (1.46',
          },
          ' times the average) is kept; how far this occupation lies above or below its group is taken from the United States.',
        ),
      },
    ),
    listOecdHealthRemun.of({ doctors: 2.9845, nurses: 1.4418 }, 2024),
  ),
  SLE: joined(
    listTeamLabourGroups.of(
      row(columns5)([
        1.0605, 1.0325, 0.7046, 0.7759, 1.757, 1.7168, 1.3439, 1.3862, 1.5687, 1.7023, 1.2464,
        1.0161, 1.0931, 1.0917, 1.107, 0.9308, 1.0353, 1.9478, 0.906, 1.0354, 0.5887, 0.8039,
        1.4852, 1.434, 1.5293, 1.3718, 1.38, 1.6415, 1.2155, 1.0123, 1.0672, 0.9744, 1.0092, 3.4107,
        3.6664, 3.255, 2.7253, 1.6814, 1.1593, 2.2685, 1.0242, 0.9017, 0.889, 1.0727, 1.3291,
        1.4309, 0.9817,
      ]),
      2018,
      {
        at: 'pay_by_group of the country x US pay of the occupation relative to its group (BLS OEWS 2025)',
        note: words(
          "The country's pay for the group ",
          {
            'farm_market forest_fish subsistence farm_labour': 'farming (0.84',
            'metal_mach craft_print food_garment plant_ops': 'factory (1.48',
            'build_trades elec_trades drivers labourers refuse_other delivery lorry':
              'trades (1.34',
            'sales personal_serv fast_food cleaners shop_assist cashiers fastfood':
              'services (1.09',
            'health_pro health_assoc teachers care_personal protect primary_teach': 'care (1.08',
            'clerks_gen clerks_cust clerks_num clerks_other callcentre': 'office (1.45',
            'mgr_top mgr_admin mgr_prod mgr_hosp': 'executive (3.16',
            rest: 'knowledge (1.17',
          },
          ' times the average) is kept; how far this occupation lies above or below its group is taken from the United States.',
        ),
      },
    ),
    listOecdHealthRemun.of({ doctors: 2.3901, nurses: 1.1547 }, 2024),
  ),
  SLV: joined(
    listTeamLabourGroups.of(
      row(columns2)([
        0.9019, 0.8782, 0.5992, 0.6599, 1.1337, 1.1078, 0.8672, 0.8944, 0.875, 1.0814, 1.1735,
        0.8592, 0.7005, 0.7536, 0.8714, 0.8835, 0.743, 0.8264, 2.4932, 1.1596, 1.3253, 0.7535,
        1.0289, 1.263, 1.2195, 1.3005, 1.1666, 1.9375, 2.3046, 1.7065, 1.4213, 1.4984, 1.368,
        1.4169, 2.2906, 2.4623, 2.186, 1.8303, 2.3606, 1.6277, 3.1849, 0.8175, 0.7197, 0.7096,
        0.7395, 0.9163, 1.2169, 1.2565,
      ]),
      2025,
      {
        note: words(
          "The country's pay for the group ",
          {
            'farm_market forest_fish subsistence farm_labour': 'farming (0.79',
            'metal_mach craft_print food_garment plant_ops assemblers': 'factory (0.97',
            'build_trades elec_trades drivers labourers refuse_other delivery lorry':
              'trades (0.85',
            'sales personal_serv fast_food cleaners shop_assist cashiers fastfood':
              'services (0.86',
            'health_pro health_assoc teachers care_personal protect primary_teach': 'care (1.34',
            'clerks_gen clerks_cust clerks_num clerks_other callcentre': 'office (1.25',
            'mgr_top mgr_admin mgr_prod mgr_hosp': 'executive (2.19',
            rest: 'knowledge (1.56',
          },
          ' times the average) is kept; how far this occupation lies above or below its group is taken from the United States.',
        ),
      },
    ),
    listOecdHealthRemun.of({ doctors: 2.5565, nurses: 1.478 }, 2024, {
      at: words(
        'median over ',
        {
          doctors: '3 measured countries (Upper-middle income) of pay of doctors',
          nurses: '37 measured countries (all income levels) of pay of nurses',
        },
        " divided by pay of the health professionals group x this country's health professionals pay",
      ),
    }),
  ),
  SOM: joined(
    listTeamLabourGroups.of(
      row(columns25)([
        0.6054, 0.5894, 0.4022, 0.4429, 0.9797, 0.9573, 0.7494, 0.7729, 0.7562, 1.0134, 1.0997,
        0.8052, 0.6565, 0.7062, 0.7431, 0.7535, 0.6336, 0.7048, 1.9073, 0.8871, 1.0138, 0.5764,
        0.7871, 1.2447, 1.3273, 1.1907, 1.4875, 1.7693, 1.3101, 1.0912, 1.1503, 1.0503, 1.0878,
        2.0061, 2.1566, 1.9146, 1.603, 1.8123, 1.2496, 2.4452, 0.6972, 0.6138, 0.6052, 0.693,
        0.8587, 1.242, 0.9612,
      ]),
      2025,
      {
        note: words(
          "The country's pay for the group ",
          {
            'farm_market forest_fish subsistence farm_labour': 'farming (0.50',
            'metal_mach craft_print food_garment plant_ops assemblers': 'factory (0.83',
            'build_trades elec_trades drivers labourers refuse_other delivery lorry':
              'trades (0.75',
            'sales personal_serv fast_food cleaners shop_assist cashiers fastfood':
              'services (0.72',
            'health_pro health_assoc teachers care_personal protect primary_teach': 'care (1.30',
            'clerks_cust clerks_num clerks_other callcentre': 'office (1.27',
            'mgr_top mgr_admin mgr_prod mgr_hosp': 'executive (2.02',
            rest: 'knowledge (1.28',
          },
          ' times the average) is kept; how far this occupation lies above or below its group is taken from the United States.',
        ),
      },
    ),
    listOecdHealthRemun.of({ doctors: 2.3404, nurses: 1.1307 }, 2024),
  ),
  SRB: joined(
    listTeamLabourGroups.of(
      row(columns2)([
        0.7453, 0.7256, 0.4952, 0.5453, 1.1513, 1.125, 0.8806, 0.9083, 0.8886, 1.0684, 1.1594,
        0.8489, 0.6921, 0.7445, 0.7795, 0.7904, 0.6646, 0.7392, 2.1983, 1.0224, 1.1685, 0.6644,
        0.9072, 0.91, 0.8786, 0.937, 0.8405, 1.5671, 1.864, 1.3802, 1.1496, 1.2119, 1.1065, 1.146,
        1.8517, 1.9905, 1.7672, 1.4796, 1.9093, 1.3165, 2.576, 0.7312, 0.6438, 0.6348, 0.7306,
        0.9053, 0.8767, 1.1079,
      ]),
      2025,
      {
        note: words(
          "The country's pay for the group ",
          {
            'farm_market forest_fish subsistence farm_labour': 'farming (0.64',
            'metal_mach craft_print food_garment plant_ops assemblers': 'factory (0.97',
            'build_trades elec_trades drivers labourers refuse_other delivery lorry':
              'trades (0.91',
            'sales personal_serv fast_food cleaners shop_assist cashiers fastfood':
              'services (0.77',
            'health_pro health_assoc teachers care_personal protect primary_teach': 'care (1.23',
            'clerks_gen clerks_cust clerks_num clerks_other callcentre': 'office (0.91',
            'mgr_top mgr_admin mgr_prod mgr_hosp': 'executive (1.72',
            rest: 'knowledge (1.32',
          },
          ' times the average) is kept; how far this occupation lies above or below its group is taken from the United States.',
        ),
      },
    ),
    listOecdHealthRemun.of({ doctors: 2.2541, nurses: 1.3032 }, 2024, {
      at: words(
        'median over ',
        {
          doctors: '3 measured countries (Upper-middle income) of pay of doctors',
          nurses: '37 measured countries (all income levels) of pay of nurses',
        },
        " divided by pay of the health professionals group x this country's health professionals pay",
      ),
    }),
  ),
  STP: joined(
    listTeamLabourGroups.of(
      row(columns26)([
        0.7693, 0.749, 0.5111, 0.5628, 1.2116, 1.1838, 0.9267, 0.9558, 1.0875, 1.1802, 0.8641,
        0.7045, 0.7578, 0.845, 0.8568, 0.7205, 0.8013, 3.2558, 1.5143, 1.7306, 0.984, 1.3437,
        1.3471, 1.3006, 1.387, 1.2442, 2.2396, 2.6639, 1.9725, 1.6429, 1.732, 1.5813, 1.6378,
        2.2838, 2.4551, 2.1796, 2.7286, 1.8814, 3.6815, 0.7927, 0.6979, 0.6881, 0.7437, 0.9215,
        1.2979, 1.6409,
      ]),
      2025,
      {
        note: words(
          "The country's pay for the group ",
          {
            'farm_market forest_fish subsistence farm_labour': 'farming (0.66',
            'metal_mach craft_print food_garment plant_ops': 'factory (1.03',
            'build_trades elec_trades drivers labourers refuse_other delivery lorry':
              'trades (0.96',
            'sales personal_serv fast_food cleaners shop_assist cashiers fastfood':
              'services (0.84',
            'health_pro health_assoc teachers care_personal protect primary_teach': 'care (1.42',
            'clerks_gen clerks_cust clerks_num clerks_other callcentre': 'office (1.31',
            'mgr_top mgr_admin mgr_prod': 'executive (2.26',
            rest: 'knowledge (1.85',
          },
          ' times the average) is kept; how far this occupation lies above or below its group is taken from the United States.',
        ),
      },
    ),
    listOecdHealthRemun.of({ doctors: 3.9951, nurses: 1.93 }, 2024),
  ),
  SUR: joined(
    listTeamLabourGroups.of(
      row(columns2)([
        0.6186, 0.6023, 0.411, 0.4526, 1.215, 1.1872, 0.9294, 0.9586, 0.9378, 1.0426, 1.1314,
        0.8284, 0.6754, 0.7265, 0.8015, 0.8126, 0.6833, 0.7601, 2.3679, 1.1014, 1.2587, 0.7157,
        0.9772, 1.0964, 1.0586, 1.129, 1.0127, 1.8682, 2.2222, 1.6454, 1.3705, 1.4448, 1.3191,
        1.3662, 1.7538, 1.8853, 1.6737, 1.4013, 2.2762, 1.5694, 3.071, 0.7519, 0.662, 0.6527, 0.713,
        0.8834, 1.0564, 1.1934,
      ]),
      2022,
      {
        at: 'pay_by_group of the country x US pay of the occupation relative to its group (BLS OEWS 2025)',
        note: words(
          "The country's pay for the group ",
          {
            'farm_market forest_fish subsistence farm_labour': 'farming (0.52',
            'metal_mach craft_print food_garment plant_ops assemblers': 'factory (1.03',
            'build_trades elec_trades drivers labourers refuse_other delivery lorry':
              'trades (0.92',
            'sales personal_serv fast_food cleaners shop_assist cashiers fastfood':
              'services (0.79',
            'health_pro health_assoc teachers care_personal protect primary_teach': 'care (1.16',
            'clerks_gen clerks_cust clerks_num clerks_other callcentre': 'office (1.06',
            'mgr_top mgr_admin mgr_prod mgr_hosp': 'executive (1.73',
            rest: 'knowledge (1.48',
          },
          ' times the average) is kept; how far this occupation lies above or below its group is taken from the United States.',
        ),
      },
    ),
    listOecdHealthRemun.of({ doctors: 2.428, nurses: 1.4037 }, 2024, {
      at: words(
        'median over ',
        {
          doctors: '3 measured countries (Upper-middle income) of pay of doctors',
          nurses: '37 measured countries (all income levels) of pay of nurses',
        },
        " divided by pay of the health professionals group x this country's health professionals pay",
      ),
    }),
  ),
  SVK: listTeamLabourGroups.of(
    row(columns2)([
      0.7946, 0.7737, 0.5279, 0.5814, 1.0377, 1.014, 0.7938, 0.8187, 0.8009, 0.9697, 1.0523, 0.7705,
      0.6282, 0.6757, 0.7843, 0.7953, 0.6687, 0.7438, 2.119, 0.9856, 1.1264, 0.6404, 0.8745, 0.8466,
      0.8174, 0.8717, 0.782, 1.4101, 1.6772, 1.2419, 1.0344, 1.0905, 0.9956, 1.0312, 1.5815, 1.7001,
      1.5093, 1.2637, 1.718, 1.1846, 2.3179, 0.7358, 0.6478, 0.6387, 0.6631, 0.8216, 0.8157, 1.0679,
    ]),
    2025,
    {
      note: words(
        "The country's pay for the group ",
        {
          'farm_market forest_fish subsistence farm_labour': 'farming (0.72',
          'metal_mach craft_print food_garment plant_ops assemblers': 'factory (0.89',
          'build_trades elec_trades drivers labourers refuse_other delivery lorry': 'trades (0.83',
          'sales personal_serv fast_food cleaners shop_assist cashiers fastfood': 'services (0.78',
          'health_pro health_assoc teachers care_personal protect primary_teach': 'care (1.11',
          'clerks_gen clerks_cust clerks_num clerks_other callcentre': 'office (0.85',
          'mgr_top mgr_admin mgr_prod mgr_hosp': 'executive (1.53',
          rest: 'knowledge (1.18',
        },
        ' times the average) is kept; how far this occupation lies above or below its group is taken from the United States.',
      ),
    },
  ),
  SVN: listTeamLabourGroups.of(
    row(columns3)([
      0.8601, 0.8374, 0.6293, 1.0019, 0.979, 0.7664, 0.7905, 0.7733, 0.9751, 1.0581, 0.7747, 0.6316,
      0.6795, 0.7483, 0.7588, 0.638, 0.7097, 1.9538, 0.9087, 1.0386, 0.5905, 0.8063, 0.8697, 0.8397,
      0.8955, 0.8033, 1.4233, 1.693, 1.2536, 1.0441, 1.1007, 1.005, 1.0409, 1.8418, 1.9799, 1.7577,
      1.4717, 1.7341, 1.1957, 2.3397, 0.702, 0.6181, 0.6094, 0.6668, 0.8262, 0.8379, 0.9847,
    ]),
    2025,
    {
      note: words(
        "The country's pay for the group ",
        {
          'farm_market forest_fish farm_labour': 'farming (0.81',
          'metal_mach craft_print food_garment plant_ops assemblers': 'factory (0.88',
          'build_trades elec_trades drivers labourers refuse_other delivery lorry': 'trades (0.80',
          'sales personal_serv fast_food cleaners shop_assist cashiers fastfood': 'services (0.74',
          'health_pro health_assoc teachers care_personal protect primary_teach': 'care (1.14',
          'clerks_gen clerks_cust clerks_num clerks_other callcentre': 'office (0.87',
          'mgr_top mgr_admin mgr_prod mgr_hosp': 'executive (1.80',
          rest: 'knowledge (1.19',
        },
        ' times the average) is kept; how far this occupation lies above or below its group is taken from the United States.',
      ),
    },
  ),
  SWE: listTeamLabourGroups.of(
    row(columns3)([
      0.6851, 0.667, 0.5012, 0.966, 0.9439, 0.7389, 0.7621, 0.7456, 0.931, 1.0102, 0.7397, 0.6031,
      0.6487, 0.701, 0.7108, 0.5977, 0.6648, 1.7538, 0.8157, 0.9322, 0.53, 0.7238, 0.7945, 0.7671,
      0.8181, 0.7339, 1.2899, 1.5343, 1.1361, 0.9462, 0.9975, 0.9108, 0.9433, 1.7183, 1.8471,
      1.6399, 1.373, 1.5716, 1.0836, 2.1204, 0.6576, 0.579, 0.5708, 0.6366, 0.7888, 0.7655, 0.8839,
    ]),
    2025,
    {
      note: words(
        "The country's pay for the group ",
        {
          'farm_market forest_fish farm_labour': 'farming (0.67',
          'metal_mach craft_print food_garment plant_ops assemblers': 'factory (0.87',
          'build_trades elec_trades drivers labourers refuse_other delivery lorry': 'trades (0.83',
          'sales personal_serv fast_food cleaners shop_assist cashiers fastfood': 'services (0.69',
          'health_pro health_assoc teachers care_personal protect primary_teach': 'care (0.95',
          'clerks_gen clerks_cust clerks_num clerks_other callcentre': 'office (0.80',
          'mgr_top mgr_admin mgr_prod mgr_hosp': 'executive (1.68',
          rest: 'knowledge (1.10',
        },
        ' times the average) is kept; how far this occupation lies above or below its group is taken from the United States.',
      ),
    },
  ),
  SWZ: joined(
    listTeamLabourGroups.of(
      row(columns27)([
        0.7385, 0.5403, 1.3207, 1.2905, 1.0102, 1.042, 1.2042, 1.3068, 0.9568, 0.7801, 0.8392,
        0.7335, 0.7437, 0.6956, 2.632, 1.2242, 1.3991, 0.7955, 1.0862, 1.199, 1.1577, 1.2346,
        1.1075, 1.7149, 1.5104, 1.258, 1.3262, 1.2109, 1.2541, 2.5354, 2.2509, 1.8846, 2.0894,
        1.4407, 2.819, 0.6881, 0.6058, 0.5973, 0.8235, 1.0204, 1.1552, 1.3265,
      ]),
      2025,
      {
        note: words(
          "The country's pay for the group ",
          {
            'farm_market farm_labour': 'farming (0.64',
            'metal_mach craft_print food_garment plant_ops': 'factory (1.13',
            'build_trades elec_trades drivers labourers refuse_other delivery lorry':
              'trades (1.01',
            'sales personal_serv cleaners shop_assist cashiers fastfood': 'services (0.72',
            'health_pro health_assoc teachers care_personal protect primary_teach': 'care (1.36',
            'clerks_gen clerks_cust clerks_num clerks_other callcentre': 'office (1.17',
            'mgr_admin mgr_prod mgr_hosp': 'executive (2.34',
            rest: 'knowledge (1.37',
          },
          ' times the average) is kept; how far this occupation lies above or below its group is taken from the United States.',
        ),
      },
    ),
    listOecdHealthRemun.of({ doctors: 3.2297, nurses: 1.5603 }, 2024),
  ),
  TCD: joined(
    listTeamLabourGroups.of(
      row(columns2)([
        0.7135, 0.6947, 0.474, 0.522, 1.8086, 1.7672, 1.3834, 1.4268, 1.3959, 1.6898, 1.8338,
        1.3426, 1.0946, 1.1775, 1.6719, 1.6952, 1.4255, 1.5855, 5.4349, 2.5279, 2.889, 1.6426,
        2.243, 3.7032, 3.5755, 3.813, 3.4204, 3.934, 4.6793, 3.4649, 2.8859, 3.0423, 2.7777, 2.8769,
        5.4626, 5.8722, 5.2133, 4.3649, 4.7931, 3.3049, 6.4668, 1.5684, 1.3809, 1.3615, 1.1555,
        1.4318, 3.5679, 2.7391,
      ]),
      2022,
      {
        at: 'pay_by_group of the country x US pay of the occupation relative to its group (BLS OEWS 2025)',
        note: words(
          "The country's pay for the group ",
          {
            'farm_market forest_fish subsistence farm_labour': 'farming (0.54',
            'metal_mach craft_print food_garment plant_ops assemblers': 'factory (1.56',
            'build_trades elec_trades drivers labourers refuse_other delivery lorry':
              'trades (1.39',
            'sales personal_serv fast_food cleaners shop_assist cashiers fastfood':
              'services (1.67',
            'health_pro health_assoc teachers care_personal protect primary_teach': 'care (2.97',
            'clerks_gen clerks_cust clerks_num clerks_other callcentre': 'office (3.66',
            'mgr_top mgr_admin mgr_prod mgr_hosp': 'executive (5.17',
            rest: 'knowledge (3.15',
          },
          ' times the average) is kept; how far this occupation lies above or below its group is taken from the United States.',
        ),
      },
    ),
    listOecdHealthRemun.of({ doctors: 6.669, nurses: 3.2218 }, 2024),
  ),
  TGO: joined(
    listTeamLabourGroups.of(
      row(columns28)([
        0.6599, 0.6425, 0.4384, 0.4828, 1.5405, 1.5053, 1.1783, 1.2154, 1.4545, 1.5784, 1.1557,
        0.9422, 1.0136, 1.0303, 1.0447, 0.9771, 4.1807, 1.9445, 2.2223, 1.7254, 2.3385, 2.2579,
        2.4079, 2.16, 2.7281, 3.2449, 2.4028, 2.0012, 2.1098, 1.9263, 1.995, 3.0693, 3.2995, 2.9293,
        2.4526, 3.3238, 2.2918, 4.4845, 0.9666, 0.851, 0.839, 0.9946, 1.2324, 2.2531, 2.107,
      ]),
      2022,
      {
        at: 'pay_by_group of the country x US pay of the occupation relative to its group (BLS OEWS 2025)',
        note: words(
          "The country's pay for the group ",
          {
            'farm_market forest_fish subsistence farm_labour': 'farming (0.55',
            'metal_mach craft_print food_garment plant_ops': 'factory (1.27',
            'build_trades elec_trades drivers labourers refuse_other delivery lorry':
              'trades (1.22',
            'sales personal_serv cleaners shop_assist cashiers fastfood': 'services (1.03',
            'health_pro health_assoc teachers protect primary_teach': 'care (2.26',
            'clerks_gen clerks_cust clerks_num clerks_other callcentre': 'office (2.27',
            'mgr_top mgr_admin mgr_prod mgr_hosp': 'executive (2.76',
            rest: 'knowledge (2.32',
          },
          ' times the average) is kept; how far this occupation lies above or below its group is taken from the United States.',
        ),
      },
    ),
    listOecdHealthRemun.of({ doctors: 5.13, nurses: 2.4783 }, 2024),
  ),
  THA: joined(
    listTeamLabourGroups.of(
      row(columns2)([
        0.645, 0.628, 0.4285, 0.4719, 1.1926, 1.1653, 0.9122, 0.9409, 0.9205, 1.1022, 1.1961,
        0.8758, 0.714, 0.7681, 0.9358, 0.9489, 0.7979, 0.8875, 3.0749, 1.4302, 1.6345, 0.9294,
        1.269, 1.2143, 1.1724, 1.2503, 1.1215, 2.3173, 2.7563, 2.041, 1.6999, 1.792, 1.6362, 1.6946,
        2.2689, 2.439, 2.1653, 1.8129, 2.8233, 1.9467, 3.8092, 0.8779, 0.773, 0.7621, 0.7537,
        0.9339, 1.1699, 1.5497,
      ]),
      2025,
      {
        note: words(
          "The country's pay for the group ",
          {
            'farm_market forest_fish subsistence farm_labour': 'farming (0.62',
            'metal_mach craft_print food_garment plant_ops assemblers': 'factory (1.00',
            'build_trades elec_trades drivers labourers refuse_other delivery lorry':
              'trades (0.88',
            'sales personal_serv fast_food cleaners shop_assist cashiers fastfood':
              'services (0.93',
            'health_pro health_assoc teachers care_personal protect primary_teach': 'care (1.65',
            'clerks_gen clerks_cust clerks_num clerks_other callcentre': 'office (1.21',
            'mgr_top mgr_admin mgr_prod mgr_hosp': 'executive (2.16',
            rest: 'knowledge (1.85',
          },
          ' times the average) is kept; how far this occupation lies above or below its group is taken from the United States.',
        ),
      },
    ),
    listOecdHealthRemun.of({ doctors: 3.1529, nurses: 1.8228 }, 2024, {
      at: words(
        'median over ',
        {
          doctors: '3 measured countries (Upper-middle income) of pay of doctors',
          nurses: '37 measured countries (all income levels) of pay of nurses',
        },
        " divided by pay of the health professionals group x this country's health professionals pay",
      ),
    }),
  ),
  TJK: joined(
    listTeamLabourGroups.of(
      row(columns29)([
        0.9411, 0.9163, 0.6253, 0.6886, 1.1359, 1.1099, 0.8688, 0.8961, 0.8767, 1.0929, 1.1859,
        0.8683, 0.7079, 0.7615, 0.7955, 0.8066, 0.6783, 0.7544, 2.1702, 1.0094, 1.1536, 0.6559,
        0.8956, 1.1427, 1.1033, 1.1766, 1.0555, 1.6133, 1.9189, 1.4209, 1.1835, 1.2476, 1.1391,
        2.1046, 2.2625, 2.0086, 1.6817, 1.9656, 1.3553, 2.652, 0.7463, 0.657, 0.6478, 0.7473, 0.926,
        1.101, 1.0938,
      ]),
      2025,
      {
        note: words(
          "The country's pay for the group ",
          {
            'farm_market forest_fish subsistence farm_labour': 'farming (0.69',
            'metal_mach craft_print food_garment plant_ops assemblers': 'factory (0.95',
            'build_trades elec_trades drivers labourers refuse_other delivery lorry':
              'trades (0.91',
            'sales personal_serv fast_food cleaners shop_assist cashiers fastfood':
              'services (0.79',
            'health_pro health_assoc teachers care_personal protect primary_teach': 'care (1.25',
            'clerks_gen clerks_cust clerks_num clerks_other callcentre': 'office (1.12',
            'mgr_top mgr_admin mgr_prod mgr_hosp': 'executive (2.01',
            rest: 'knowledge (1.35',
          },
          ' times the average) is kept; how far this occupation lies above or below its group is taken from the United States.',
        ),
      },
    ),
    listOecdHealthRemun.of({ doctors: 2.663, nurses: 1.2865 }, 2024),
  ),
  TKM: joined(
    listTeamLabourGroups.of(
      row(columns2)([
        0.8253, 0.8036, 0.5483, 0.6038, 1.1379, 1.1118, 0.8703, 0.8977, 0.8782, 1.058, 1.1482,
        0.8407, 0.6854, 0.7373, 0.7664, 0.7771, 0.6534, 0.7268, 1.9953, 0.9281, 1.0606, 0.6031,
        0.8235, 0.9747, 0.9411, 1.0036, 0.9003, 1.5518, 1.8458, 1.3668, 1.1384, 1.2001, 1.0957,
        1.1348, 2.0322, 2.1846, 1.9395, 1.6239, 1.8907, 1.3037, 2.5509, 0.719, 0.633, 0.6241,
        0.7235, 0.8965, 0.9391, 1.0056,
      ]),
      2025,
      {
        note: words(
          "The country's pay for the group ",
          {
            'farm_market forest_fish subsistence farm_labour': 'farming (0.74',
            'metal_mach craft_print food_garment plant_ops assemblers': 'factory (0.98',
            'build_trades elec_trades drivers labourers refuse_other delivery lorry':
              'trades (0.89',
            'sales personal_serv fast_food cleaners shop_assist cashiers fastfood':
              'services (0.76',
            'health_pro health_assoc teachers care_personal protect primary_teach': 'care (1.11',
            'clerks_gen clerks_cust clerks_num clerks_other callcentre': 'office (0.97',
            'mgr_top mgr_admin mgr_prod mgr_hosp': 'executive (1.85',
            rest: 'knowledge (1.29',
          },
          ' times the average) is kept; how far this occupation lies above or below its group is taken from the United States.',
        ),
      },
    ),
    listOecdHealthRemun.of({ doctors: 2.0459, nurses: 1.1828 }, 2024, {
      at: words(
        'median over ',
        {
          doctors: '3 measured countries (Upper-middle income) of pay of doctors',
          nurses: '37 measured countries (all income levels) of pay of nurses',
        },
        " divided by pay of the health professionals group x this country's health professionals pay",
      ),
    }),
  ),
  TLS: joined(
    listTeamLabourGroups.of(
      row(columns30)([
        1.1682, 1.1374, 0.7761, 0.8547, 1.3594, 1.3283, 1.0398, 1.0725, 1.1563, 1.2548, 0.9187,
        0.749, 0.8057, 0.8074, 0.8187, 0.7657, 2.1716, 1.0101, 1.1543, 0.6563, 0.8962, 1.0142,
        1.0816, 1.5045, 1.3251, 1.1037, 1.1635, 1.0623, 1.1002, 0.8175, 0.8788, 0.7802, 1.8331,
        1.2639, 2.4732, 0.7575, 0.6669, 0.6575, 0.7907, 0.9797, 1.012, 1.0945,
      ]),
      2021,
      {
        at: 'pay_by_group of the country x US pay of the occupation relative to its group (BLS OEWS 2025)',
        note: words(
          "The country's pay for the group ",
          {
            'farm_market forest_fish subsistence farm_labour': 'farming (1.00',
            'metal_mach craft_print food_garment plant_ops': 'factory (1.23',
            'build_trades elec_trades drivers labourers refuse_other delivery lorry':
              'trades (0.96',
            'sales personal_serv cleaners shop_assist cashiers fastfood': 'services (0.80',
            'health_pro health_assoc teachers care_personal protect primary_teach': 'care (1.13',
            'clerks_cust clerks_num callcentre': 'office (1.04',
            'mgr_top mgr_admin mgr_prod': 'executive (0.82',
            rest: 'knowledge (1.27',
          },
          ' times the average) is kept; how far this occupation lies above or below its group is taken from the United States.',
        ),
      },
    ),
    listOecdHealthRemun.of({ doctors: 2.6647, nurses: 1.2873 }, 2024),
  ),
  TON: joined(
    listTeamLabourGroups.of(
      row(columns5)([
        1.335, 1.2998, 0.887, 0.9768, 1.1765, 1.1496, 0.8999, 0.9282, 1.2402, 1.3458, 0.9854,
        0.8034, 0.8642, 0.8197, 0.8311, 0.6989, 0.7773, 1.6393, 0.7625, 0.8714, 0.4955, 0.6766,
        0.7356, 0.7102, 0.7574, 0.6794, 1.1534, 1.3719, 1.0158, 0.8461, 0.8919, 0.8144, 0.8434,
        1.6061, 1.7265, 1.5328, 1.2834, 1.4052, 0.9689, 1.8959, 0.769, 0.677, 0.6675, 0.848, 1.0508,
        0.7087, 0.8262,
      ]),
      2023,
      {
        at: 'pay_by_group of the country x US pay of the occupation relative to its group (BLS OEWS 2025)',
        note: words(
          "The country's pay for the group ",
          {
            'farm_market forest_fish subsistence farm_labour': 'farming (1.06',
            'metal_mach craft_print food_garment plant_ops': 'factory (1.08',
            'build_trades elec_trades drivers labourers refuse_other delivery lorry':
              'trades (1.07',
            'sales personal_serv fast_food cleaners shop_assist cashiers fastfood':
              'services (0.80',
            'health_pro health_assoc teachers care_personal protect primary_teach': 'care (0.85',
            'clerks_gen clerks_cust clerks_num clerks_other callcentre': 'office (0.73',
            'mgr_top mgr_admin mgr_prod mgr_hosp': 'executive (1.59',
            rest: 'knowledge (0.94',
          },
          ' times the average) is kept; how far this occupation lies above or below its group is taken from the United States.',
        ),
      },
    ),
    listOecdHealthRemun.of({ doctors: 1.6809, nurses: 0.9718 }, 2024, {
      at: words(
        'median over ',
        {
          doctors: '3 measured countries (Upper-middle income) of pay of doctors',
          nurses: '37 measured countries (all income levels) of pay of nurses',
        },
        " divided by pay of the health professionals group x this country's health professionals pay",
      ),
    }),
  ),
  TTO: joined(
    listTeamLabourGroups.of(
      row(columns2)([
        0.7336, 0.7143, 0.4874, 0.5367, 0.9127, 0.8919, 0.6981, 0.7201, 0.7045, 0.8849, 0.9602,
        0.7031, 0.5732, 0.6166, 0.6431, 0.6521, 0.5483, 0.6099, 2.0937, 0.9738, 1.1129, 0.6328,
        0.8641, 0.9286, 0.8966, 0.9562, 0.8577, 1.6213, 1.9284, 1.428, 1.1893, 1.2538, 1.1448,
        1.1856, 2.151, 2.3123, 2.0529, 1.7188, 1.9753, 1.362, 2.6651, 0.6033, 0.5312, 0.5237,
        0.6051, 0.7498, 0.8947, 1.0552,
      ]),
      2025,
      {
        note: words(
          "The country's pay for the group ",
          {
            'farm_market forest_fish subsistence farm_labour': 'farming (0.63',
            'metal_mach craft_print food_garment plant_ops assemblers': 'factory (0.80',
            'build_trades elec_trades drivers labourers refuse_other delivery lorry':
              'trades (0.73',
            'sales personal_serv fast_food cleaners shop_assist cashiers fastfood':
              'services (0.63',
            'health_pro health_assoc teachers care_personal protect primary_teach': 'care (1.13',
            'clerks_gen clerks_cust clerks_num clerks_other callcentre': 'office (0.92',
            'mgr_top mgr_admin mgr_prod mgr_hosp': 'executive (2.00',
            rest: 'knowledge (1.32',
          },
          ' times the average) is kept; how far this occupation lies above or below its group is taken from the United States.',
        ),
      },
    ),
    listOecdHealthRemun.of({ doctors: 2.6206, nurses: 1.2702 }, 2024, {
      at: words(
        'median over ',
        {
          doctors: '31 measured countries (High income) of pay of doctors',
          nurses: '35 measured countries (High income) of pay of nurses',
        },
        " divided by pay of the health professionals group x this country's health professionals pay",
      ),
    }),
  ),
  TUN: joined(
    listTeamLabourGroups.of(
      row(columns3)([
        0.8307, 0.8088, 0.6078, 1.0325, 1.0088, 0.7897, 0.8145, 0.7969, 1.0108, 1.0969, 0.8031,
        0.6548, 0.7044, 0.9039, 0.9165, 0.7707, 0.8572, 2.7696, 1.2882, 1.4722, 0.8371, 1.143,
        1.1543, 1.1145, 1.1885, 1.0661, 1.792, 2.1314, 1.5783, 1.3145, 1.3858, 1.2653, 1.3104,
        2.0533, 2.2072, 1.9596, 1.6407, 2.1833, 1.5054, 2.9457, 0.8479, 0.7466, 0.7361, 0.6912,
        0.8565, 1.1121, 1.3958,
      ]),
      2019,
      {
        at: 'pay_by_group of the country x US pay of the occupation relative to its group (BLS OEWS 2025)',
        note: words(
          "The country's pay for the group ",
          {
            'farm_market forest_fish farm_labour': 'farming (0.73',
            'metal_mach craft_print food_garment plant_ops assemblers': 'factory (0.85',
            'build_trades elec_trades drivers labourers refuse_other delivery lorry':
              'trades (0.79',
            'sales personal_serv fast_food cleaners shop_assist cashiers fastfood':
              'services (0.89',
            'health_pro health_assoc teachers care_personal protect primary_teach': 'care (1.37',
            'clerks_gen clerks_cust clerks_num clerks_other callcentre': 'office (1.14',
            'mgr_top mgr_admin mgr_prod mgr_hosp': 'executive (1.94',
            rest: 'knowledge (1.47',
          },
          ' times the average) is kept; how far this occupation lies above or below its group is taken from the United States.',
        ),
      },
    ),
    listOecdHealthRemun.of({ doctors: 3.3985, nurses: 1.6418 }, 2024),
  ),
  TUR: listTeamLabourGroups.of(
    row(columns3)([
      0.7407, 0.7212, 0.5419, 0.9662, 0.9441, 0.739, 0.7623, 0.7457, 0.9766, 1.0598, 0.776, 0.6326,
      0.6805, 0.7723, 0.7831, 0.6585, 0.7324, 2.3601, 1.0977, 1.2546, 0.7133, 0.974, 0.9835, 0.9496,
      1.0126, 0.9084, 1.7711, 2.1066, 1.5599, 1.2992, 1.3696, 1.2505, 1.2952, 2.0001, 2.1501,
      1.9089, 1.5982, 2.1578, 1.4878, 2.9113, 0.7245, 0.6379, 0.6289, 0.6678, 0.8275, 0.9475,
      1.1895,
    ]),
    2025,
    {
      note: words(
        "The country's pay for the group ",
        {
          'farm_market forest_fish farm_labour': 'farming (0.70',
          'metal_mach craft_print food_garment plant_ops assemblers': 'factory (0.84',
          'build_trades elec_trades drivers labourers refuse_other delivery lorry': 'trades (0.80',
          'sales personal_serv fast_food cleaners shop_assist cashiers fastfood': 'services (0.76',
          'health_pro health_assoc teachers care_personal protect primary_teach': 'care (1.27',
          'clerks_gen clerks_cust clerks_num clerks_other callcentre': 'office (0.98',
          'mgr_top mgr_admin mgr_prod mgr_hosp': 'executive (1.88',
          rest: 'knowledge (1.46',
        },
        ' times the average) is kept; how far this occupation lies above or below its group is taken from the United States.',
      ),
    },
  ),
  TWN: joined(
    listTeamLabourGroups.of(
      row(columns3)([
        0.7877, 0.7671, 0.5764, 1.043, 1.0192, 0.7979, 0.823, 0.8051, 1.0208, 1.1077, 0.8111,
        0.6614, 0.7113, 0.693, 0.7027, 0.5909, 0.6573, 1.9311, 0.8982, 1.0264, 0.5836, 0.7969,
        0.9013, 0.8703, 0.9281, 0.8325, 1.5126, 1.7991, 1.3322, 1.1095, 1.1698, 1.068, 1.1061,
        1.8896, 2.0312, 1.8033, 1.5098, 1.8428, 1.2706, 2.4863, 0.6502, 0.5725, 0.5644, 0.698,
        0.8649, 0.8684, 0.9733,
      ]),
      2025,
      {
        note: words(
          "The country's pay for the group ",
          {
            'farm_market forest_fish farm_labour': 'farming (0.73',
            'metal_mach craft_print food_garment plant_ops assemblers': 'factory (0.91',
            'build_trades elec_trades drivers labourers refuse_other delivery lorry':
              'trades (0.80',
            'sales personal_serv fast_food cleaners shop_assist cashiers fastfood':
              'services (0.68',
            'health_pro health_assoc teachers care_personal protect primary_teach': 'care (1.16',
            'clerks_gen clerks_cust clerks_num clerks_other callcentre': 'office (0.90',
            'mgr_top mgr_admin mgr_prod mgr_hosp': 'executive (1.87',
            rest: 'knowledge (1.26',
          },
          ' times the average) is kept; how far this occupation lies above or below its group is taken from the United States.',
        ),
      },
    ),
    listOecdHealthRemun.of({ doctors: 2.4171, nurses: 1.1716 }, 2024, {
      at: words(
        'median over ',
        {
          doctors: '31 measured countries (High income) of pay of doctors',
          nurses: '35 measured countries (High income) of pay of nurses',
        },
        " divided by pay of the health professionals group x this country's health professionals pay",
      ),
    }),
  ),
  TZA: joined(
    listTeamLabourGroups.of(
      row(columns31)([
        0.947, 0.9221, 0.6929, 1.0968, 1.0717, 0.8653, 0.8465, 1.1898, 1.2911, 0.9453, 0.7707,
        0.8648, 0.8768, 0.8201, 3.2258, 1.5003, 1.7147, 0.9749, 1.4109, 1.3623, 3.6311, 3.1982,
        2.6637, 2.8081, 2.5639, 4.5507, 4.8919, 4.343, 4.424, 3.0504, 5.9689, 0.8113, 0.7143,
        0.7042, 0.8136, 1.0081, 1.3593, 1.6257,
      ]),
      2025,
      {
        note: words(
          "The country's pay for the group ",
          {
            'farm_market forest_fish farm_labour': 'farming (0.94',
            'metal_mach craft_print plant_ops assemblers': 'factory (1.04',
            'build_trades elec_trades drivers labourers delivery lorry': 'trades (1.07',
            'sales personal_serv cleaners shop_assist cashiers fastfood': 'services (0.84',
            'health_pro health_assoc teachers care_personal primary_teach': 'care (1.09',
            'clerks_gen clerks_cust callcentre': 'office (1.40',
            'mgr_top mgr_admin mgr_prod': 'executive (4.52',
            rest: 'knowledge (2.82',
          },
          ' times the average) is kept; how far this occupation lies above or below its group is taken from the United States.',
        ),
      },
    ),
    listOecdHealthRemun.of({ doctors: 3.9583, nurses: 1.9123 }, 2024),
  ),
  UGA: joined(
    listTeamLabourGroups.of(
      row(columns5)([
        0.8128, 0.7914, 0.54, 0.5947, 1.4496, 1.4164, 1.1088, 1.1436, 1.5104, 1.6391, 1.2001,
        0.9784, 1.0525, 1.0631, 1.0779, 0.9064, 1.0082, 6.4041, 2.9786, 3.4041, 1.9355, 2.6429,
        2.0641, 1.9929, 2.1253, 1.9065, 5.017, 5.9674, 4.4187, 3.6803, 3.8798, 3.5424, 3.6688,
        10.3825, 11.161, 9.9087, 8.2961, 6.1125, 4.2146, 8.247, 0.9973, 0.878, 0.8657, 1.0328,
        1.2798, 1.9887, 3.2275,
      ]),
      2021,
      {
        at: 'pay_by_group of the country x US pay of the occupation relative to its group (BLS OEWS 2025)',
        note: words(
          "The country's pay for the group ",
          {
            'farm_market forest_fish subsistence farm_labour': 'farming (0.61',
            'metal_mach craft_print food_garment plant_ops': 'factory (1.25',
            'build_trades elec_trades drivers labourers refuse_other delivery lorry':
              'trades (1.25',
            'sales personal_serv fast_food cleaners shop_assist cashiers fastfood':
              'services (1.06',
            'health_pro health_assoc teachers care_personal protect primary_teach': 'care (3.27',
            'clerks_gen clerks_cust clerks_num clerks_other callcentre': 'office (2.04',
            'mgr_top mgr_admin mgr_prod mgr_hosp': 'executive (10.02',
            rest: 'knowledge (4.00',
          },
          ' times the average) is kept; how far this occupation lies above or below its group is taken from the United States.',
        ),
      },
    ),
    listOecdHealthRemun.of({ doctors: 7.8583, nurses: 3.7964 }, 2024),
  ),
  UKR: joined(
    listTeamLabourGroups.of(
      row(columns2)([
        0.855, 0.8324, 0.568, 0.6255, 1.237, 1.2087, 0.9462, 0.9759, 0.9548, 1.1387, 1.2356, 0.9047,
        0.7376, 0.7935, 0.6213, 0.6299, 0.5297, 0.5892, 1.898, 0.8828, 1.0089, 0.5736, 0.7833,
        0.7489, 0.7231, 0.7712, 0.6918, 1.4064, 1.6728, 1.2387, 1.0317, 1.0876, 0.993, 1.0285,
        1.9112, 2.0545, 1.824, 1.5271, 1.7135, 1.1815, 2.3118, 0.5828, 0.5131, 0.5059, 0.7786,
        0.9648, 0.7216, 0.9566,
      ]),
      2016,
      {
        at: 'pay_by_group of the country x US pay of the occupation relative to its group (BLS OEWS 2025)',
        note: words(
          "The country's pay for the group ",
          {
            'farm_market forest_fish subsistence farm_labour': 'farming (0.77',
            'metal_mach craft_print food_garment plant_ops assemblers': 'factory (1.06',
            'build_trades elec_trades drivers labourers refuse_other delivery lorry':
              'trades (0.96',
            'sales personal_serv fast_food cleaners shop_assist cashiers fastfood':
              'services (0.62',
            'health_pro health_assoc teachers care_personal protect primary_teach': 'care (1.06',
            'clerks_gen clerks_cust clerks_num clerks_other callcentre': 'office (0.74',
            'mgr_top mgr_admin mgr_prod mgr_hosp': 'executive (1.74',
            rest: 'knowledge (1.17',
          },
          ' times the average) is kept; how far this occupation lies above or below its group is taken from the United States.',
        ),
      },
    ),
    listOecdHealthRemun.of({ doctors: 1.9462, nurses: 1.1251 }, 2024, {
      at: words(
        'median over ',
        {
          doctors: '3 measured countries (Upper-middle income) of pay of doctors',
          nurses: '37 measured countries (all income levels) of pay of nurses',
        },
        " divided by pay of the health professionals group x this country's health professionals pay",
      ),
    }),
  ),
  URY: joined(
    listTeamLabourGroups.of(
      row(columns2)([
        0.8933, 0.8698, 0.5935, 0.6536, 1.129, 1.1031, 0.8635, 0.8907, 0.8714, 1.0153, 1.1018,
        0.8067, 0.6577, 0.7075, 0.6482, 0.6573, 0.5527, 0.6148, 2.258, 1.0502, 1.2003, 0.6825,
        0.9319, 1.0111, 0.9763, 1.0411, 0.9339, 1.7161, 2.0412, 1.5114, 1.2589, 1.3271, 1.2117,
        1.2549, 2.8599, 3.0744, 2.7294, 2.2852, 2.0908, 1.4416, 2.8209, 0.6081, 0.5354, 0.5279,
        0.6943, 0.8603, 0.9742, 1.138,
      ]),
      2024,
      {
        at: 'pay_by_group of the country x US pay of the occupation relative to its group (BLS OEWS 2025)',
        note: words(
          "The country's pay for the group ",
          {
            'farm_market forest_fish subsistence farm_labour': 'farming (0.77',
            'metal_mach craft_print food_garment plant_ops assemblers': 'factory (0.98',
            'build_trades elec_trades drivers labourers refuse_other delivery lorry':
              'trades (0.84',
            'sales personal_serv fast_food cleaners shop_assist cashiers fastfood':
              'services (0.64',
            'health_pro health_assoc teachers care_personal protect primary_teach': 'care (1.16',
            'clerks_gen clerks_cust clerks_num clerks_other callcentre': 'office (1.01',
            'mgr_top mgr_admin mgr_prod mgr_hosp': 'executive (2.74',
            rest: 'knowledge (1.42',
          },
          ' times the average) is kept; how far this occupation lies above or below its group is taken from the United States.',
        ),
      },
    ),
    listOecdHealthRemun.of({ doctors: 2.8263, nurses: 1.3699 }, 2024, {
      at: words(
        'median over ',
        {
          doctors: '31 measured countries (High income) of pay of doctors',
          nurses: '35 measured countries (High income) of pay of nurses',
        },
        " divided by pay of the health professionals group x this country's health professionals pay",
      ),
    }),
  ),
  USA: estimated(
    ratio({ armed: 1.1604 }),
    method.oewsArmed,
    from.blsOews2025.at(
      'OEWS national_M2025_dl.xlsx A_MEAN, TOT_EMP of detailed occupations (SOC 2018) mapped to ISCO-08 through the BLS crosswalks',
      2025,
      'Not the pay of soldiers: the survey leaves out the military. This is the pay of civilian engineering technicians, whom the official crosswalk also ties to the armed forces, and it stands in for them. Mean yearly pay 80960 US dollars of 12 thousand jobs, divided by the mean of all occupations (69770).',
    ),
  ),
  UZB: joined(
    listTeamLabourGroups.of(
      row(columns2)([
        0.7918, 0.771, 0.5261, 0.5793, 1.3425, 1.3118, 1.0268, 1.0591, 1.0361, 1.1881, 1.2892,
        0.944, 0.7696, 0.8279, 0.6553, 0.6644, 0.5587, 0.6214, 2.4096, 1.1207, 1.2809, 0.7283,
        0.9945, 1.1833, 1.1425, 1.2184, 1.0929, 1.6202, 1.9272, 1.427, 1.1885, 1.253, 1.144, 1.1848,
        2.3733, 2.5512, 2.265, 1.8964, 1.974, 1.3611, 2.6634, 0.6147, 0.5412, 0.5336, 0.8124,
        1.0067, 1.1401, 1.2144,
      ]),
      2022,
      {
        at: 'pay_by_group of the country x US pay of the occupation relative to its group (BLS OEWS 2025)',
        note: words(
          "The country's pay for the group ",
          {
            'farm_market forest_fish subsistence farm_labour': 'farming (0.73',
            'metal_mach craft_print food_garment plant_ops assemblers': 'factory (1.14',
            'build_trades elec_trades drivers labourers refuse_other delivery lorry':
              'trades (1.00',
            'sales personal_serv fast_food cleaners shop_assist cashiers fastfood':
              'services (0.65',
            'health_pro health_assoc teachers care_personal protect primary_teach': 'care (1.30',
            'clerks_gen clerks_cust clerks_num clerks_other callcentre': 'office (1.17',
            'mgr_top mgr_admin mgr_prod mgr_hosp': 'executive (2.25',
            rest: 'knowledge (1.30',
          },
          ' times the average) is kept; how far this occupation lies above or below its group is taken from the United States.',
        ),
      },
    ),
    listOecdHealthRemun.of({ doctors: 2.9568, nurses: 1.4284 }, 2024),
  ),
  VCT: joined(
    listTeamLabourGroups.of(
      row(columns2)([
        0.7104, 0.6917, 0.472, 0.5198, 0.9553, 0.9334, 0.7307, 0.7536, 0.7373, 0.9486, 1.0293,
        0.7537, 0.6145, 0.661, 0.6991, 0.7088, 0.596, 0.663, 2.3182, 1.0782, 1.2322, 0.7006, 0.9567,
        0.9634, 0.9302, 0.992, 0.8899, 1.771, 2.1066, 1.5598, 1.2992, 1.3696, 1.2505, 1.2951,
        2.4981, 2.6854, 2.3841, 1.9961, 2.1578, 1.4878, 2.9113, 0.6558, 0.5774, 0.5693, 0.6486,
        0.8037, 0.9282, 1.1683,
      ]),
      2025,
      {
        note: words(
          "The country's pay for the group ",
          {
            'farm_market forest_fish subsistence farm_labour': 'farming (0.63',
            'metal_mach craft_print food_garment plant_ops assemblers': 'factory (0.83',
            'build_trades elec_trades drivers labourers refuse_other delivery lorry':
              'trades (0.77',
            'sales personal_serv fast_food cleaners shop_assist cashiers fastfood':
              'services (0.69',
            'health_pro health_assoc teachers care_personal protect primary_teach': 'care (1.23',
            'clerks_gen clerks_cust clerks_num clerks_other callcentre': 'office (0.95',
            'mgr_top mgr_admin mgr_prod mgr_hosp': 'executive (2.36',
            rest: 'knowledge (1.41',
          },
          ' times the average) is kept; how far this occupation lies above or below its group is taken from the United States.',
        ),
      },
    ),
    listOecdHealthRemun.of({ doctors: 2.377, nurses: 1.3742 }, 2024, {
      at: words(
        'median over ',
        {
          doctors: '3 measured countries (Upper-middle income) of pay of doctors',
          nurses: '37 measured countries (all income levels) of pay of nurses',
        },
        " divided by pay of the health professionals group x this country's health professionals pay",
      ),
    }),
  ),
  VEN: joined(
    listTeamLabourGroups.of(
      row(columns2)([
        0.7849, 0.7643, 0.5215, 0.5743, 1.1644, 1.1378, 0.8907, 0.9187, 0.8987, 1.1166, 1.2117,
        0.8872, 0.7233, 0.7781, 0.8234, 0.8349, 0.7021, 0.7809, 2.4055, 1.1188, 1.2786, 0.727,
        0.9927, 1.1849, 1.1441, 1.2201, 1.0944, 1.7569, 2.0897, 1.5474, 1.2888, 1.3587, 1.2405,
        1.2848, 2.2144, 2.3804, 2.1133, 1.7694, 2.1405, 1.4759, 2.888, 0.7725, 0.6801, 0.6706,
        0.7636, 0.9461, 1.1416, 1.2123,
      ]),
      2025,
      {
        note: words(
          "The country's pay for the group ",
          {
            'farm_market forest_fish subsistence farm_labour': 'farming (0.72',
            'metal_mach craft_print food_garment plant_ops assemblers': 'factory (0.99',
            'build_trades elec_trades drivers labourers refuse_other delivery lorry':
              'trades (0.94',
            'sales personal_serv fast_food cleaners shop_assist cashiers fastfood':
              'services (0.82',
            'health_pro health_assoc teachers care_personal protect primary_teach': 'care (1.30',
            'clerks_gen clerks_cust clerks_num clerks_other callcentre': 'office (1.17',
            'mgr_top mgr_admin mgr_prod mgr_hosp': 'executive (2.10',
            rest: 'knowledge (1.41',
          },
          ' times the average) is kept; how far this occupation lies above or below its group is taken from the United States.',
        ),
      },
    ),
    listOecdHealthRemun.of({ doctors: 2.9517, nurses: 1.426 }, 2024),
  ),
  VNM: joined(
    listTeamLabourGroups.of(
      row(columns2)([
        0.982, 0.9561, 0.6524, 0.7185, 1.3376, 1.307, 1.0231, 1.0553, 1.0324, 1.1967, 1.2986,
        0.9508, 0.7752, 0.8339, 0.9291, 0.9421, 0.7922, 0.8811, 2.5221, 1.1731, 1.3407, 0.7623,
        1.0409, 1.2031, 1.1616, 1.2388, 1.1112, 1.7162, 2.0413, 1.5116, 1.2589, 1.3272, 1.2118,
        1.255, 2.2096, 2.3752, 2.1087, 1.7655, 2.0909, 1.4417, 2.8211, 0.8716, 0.7674, 0.7566,
        0.8183, 1.014, 1.1591, 1.2711,
      ]),
      2024,
      {
        at: 'pay_by_group of the country x US pay of the occupation relative to its group (BLS OEWS 2025)',
        note: words(
          "The country's pay for the group ",
          {
            'farm_market forest_fish subsistence farm_labour': 'farming (0.80',
            'metal_mach craft_print food_garment plant_ops assemblers': 'factory (1.09',
            'build_trades elec_trades drivers labourers refuse_other delivery lorry':
              'trades (0.97',
            'sales personal_serv fast_food cleaners shop_assist cashiers fastfood':
              'services (0.93',
            'health_pro health_assoc teachers care_personal protect primary_teach': 'care (1.38',
            'clerks_gen clerks_cust clerks_num clerks_other callcentre': 'office (1.17',
            'mgr_top mgr_admin mgr_prod mgr_hosp': 'executive (1.81',
            rest: 'knowledge (1.46',
          },
          ' times the average) is kept; how far this occupation lies above or below its group is taken from the United States.',
        ),
      },
    ),
    listOecdHealthRemun.of({ doctors: 2.5861, nurses: 1.4951 }, 2024, {
      at: words(
        'median over ',
        {
          doctors: '3 measured countries (Upper-middle income) of pay of doctors',
          nurses: '37 measured countries (all income levels) of pay of nurses',
        },
        " divided by pay of the health professionals group x this country's health professionals pay",
      ),
    }),
  ),
  VUT: joined(
    listTeamLabourGroups.of(
      row(columns5)([
        1.2105, 1.1786, 0.8042, 0.8857, 1.1689, 1.1421, 0.8941, 0.9222, 1.1861, 1.2871, 0.9424,
        0.7683, 0.8265, 0.9091, 0.9218, 0.7751, 0.8622, 2.4991, 1.1623, 1.3284, 0.7553, 1.0314,
        1.2132, 1.1713, 1.2491, 1.1205, 1.8592, 2.2114, 1.6375, 1.3638, 1.4378, 1.3127, 1.3596,
        1.7884, 1.9225, 1.7068, 1.429, 2.2652, 1.5619, 3.0562, 0.8529, 0.7509, 0.7403, 0.811, 1.005,
        1.1688, 1.2595,
      ]),
      2025,
      {
        note: words(
          "The country's pay for the group ",
          {
            'farm_market forest_fish subsistence farm_labour': 'farming (0.91',
            'metal_mach craft_print food_garment plant_ops': 'factory (1.03',
            'build_trades elec_trades drivers labourers refuse_other delivery lorry':
              'trades (0.97',
            'sales personal_serv fast_food cleaners shop_assist cashiers fastfood':
              'services (0.90',
            'health_pro health_assoc teachers care_personal protect primary_teach': 'care (1.32',
            'clerks_gen clerks_cust clerks_num clerks_other callcentre': 'office (1.18',
            'mgr_top mgr_admin mgr_prod mgr_hosp': 'executive (1.77',
            rest: 'knowledge (1.49',
          },
          ' times the average) is kept; how far this occupation lies above or below its group is taken from the United States.',
        ),
      },
    ),
    listOecdHealthRemun.of({ doctors: 3.0666, nurses: 1.4815 }, 2024),
  ),
  WSM: joined(
    listTeamLabourGroups.of(
      row(columns5)([
        1.2901, 1.2561, 0.8571, 0.9439, 0.8595, 0.8399, 0.6575, 0.6781, 0.9173, 0.9954, 0.7288,
        0.5942, 0.6392, 0.6784, 0.6879, 0.5784, 0.6434, 2.1767, 1.0124, 1.157, 0.6579, 0.8983,
        0.9924, 0.9582, 1.0218, 0.9166, 1.5682, 1.8653, 1.3812, 1.1504, 1.2127, 1.1073, 1.1468,
        2.2514, 2.4202, 2.1486, 1.799, 1.9106, 1.3174, 2.5778, 0.6364, 0.5604, 0.5525, 0.6273,
        0.7772, 0.9561, 1.097,
      ]),
      2022,
      {
        at: 'pay_by_group of the country x US pay of the occupation relative to its group (BLS OEWS 2025)',
        note: words(
          "The country's pay for the group ",
          {
            'farm_market forest_fish subsistence farm_labour': 'farming (1.00',
            'metal_mach craft_print food_garment plant_ops': 'factory (0.74',
            'build_trades elec_trades drivers labourers refuse_other delivery lorry':
              'trades (0.78',
            'sales personal_serv fast_food cleaners shop_assist cashiers fastfood':
              'services (0.67',
            'health_pro health_assoc teachers care_personal protect primary_teach': 'care (1.15',
            'clerks_gen clerks_cust clerks_num clerks_other callcentre': 'office (0.98',
            'mgr_top mgr_admin mgr_prod mgr_hosp': 'executive (2.17',
            rest: 'knowledge (1.27',
          },
          ' times the average) is kept; how far this occupation lies above or below its group is taken from the United States.',
        ),
      },
    ),
    listOecdHealthRemun.of({ doctors: 2.2319, nurses: 1.2904 }, 2024, {
      at: words(
        'median over ',
        {
          doctors: '3 measured countries (Upper-middle income) of pay of doctors',
          nurses: '37 measured countries (all income levels) of pay of nurses',
        },
        " divided by pay of the health professionals group x this country's health professionals pay",
      ),
    }),
  ),
  YEM: joined(
    listTeamLabourGroups.of(
      row(columns2)([
        0.8892, 0.8658, 0.5908, 0.6506, 1.2449, 1.2164, 0.9522, 0.9821, 0.9608, 1.1976, 1.2996,
        0.9516, 0.7758, 0.8346, 0.9521, 0.9654, 0.8117, 0.9029, 2.7635, 1.2853, 1.4689, 0.8352,
        1.1405, 1.5376, 1.4846, 1.5832, 1.4202, 1.9167, 2.2798, 1.6882, 1.406, 1.4823, 1.3534,
        1.4017, 2.7987, 3.0085, 2.6709, 2.2363, 2.3353, 1.6102, 3.1507, 0.8931, 0.7864, 0.7753,
        0.8189, 1.0148, 1.4814, 1.3927,
      ]),
      2025,
      {
        note: words(
          "The country's pay for the group ",
          {
            'farm_market forest_fish subsistence farm_labour': 'farming (0.68',
            'metal_mach craft_print food_garment plant_ops assemblers': 'factory (1.07',
            'build_trades elec_trades drivers labourers refuse_other delivery lorry':
              'trades (0.98',
            'sales personal_serv fast_food cleaners shop_assist cashiers fastfood':
              'services (0.95',
            'health_pro health_assoc teachers care_personal protect primary_teach': 'care (1.52',
            'clerks_gen clerks_cust clerks_num clerks_other callcentre': 'office (1.52',
            'mgr_top mgr_admin mgr_prod mgr_hosp': 'executive (2.66',
            rest: 'knowledge (1.53',
          },
          ' times the average) is kept; how far this occupation lies above or below its group is taken from the United States.',
        ),
      },
    ),
    listOecdHealthRemun.of({ doctors: 3.391, nurses: 1.6382 }, 2024),
  ),
  ZAF: joined(
    listTeamLabourGroups.of(
      row(columns2)([
        0.3579, 0.3485, 0.2378, 0.2619, 1.1584, 1.1319, 0.8861, 0.9139, 0.8941, 0.9903, 1.0747,
        0.7868, 0.6415, 0.6901, 0.6369, 0.6458, 0.5431, 0.604, 2.9349, 1.3651, 1.5601, 0.887,
        1.2112, 0.8452, 0.816, 0.8702, 0.7806, 2.0483, 2.4364, 1.8041, 1.5026, 1.584, 1.4463,
        1.4979, 2.0639, 2.2187, 1.9697, 1.6492, 2.4956, 1.7207, 3.367, 0.5975, 0.5261, 0.5187,
        0.6772, 0.8391, 0.8143, 1.4792,
      ]),
      2020,
      {
        at: 'pay_by_group of the country x US pay of the occupation relative to its group (BLS OEWS 2025)',
        note: words(
          "The country's pay for the group ",
          {
            'farm_market forest_fish subsistence farm_labour': 'farming (0.30',
            'metal_mach craft_print food_garment plant_ops assemblers': 'factory (1.01',
            'build_trades elec_trades drivers labourers refuse_other delivery lorry':
              'trades (0.81',
            'sales personal_serv fast_food cleaners shop_assist cashiers fastfood':
              'services (0.63',
            'health_pro health_assoc teachers care_personal protect primary_teach': 'care (1.42',
            'clerks_gen clerks_cust clerks_num clerks_other callcentre': 'office (0.84',
            'mgr_top mgr_admin mgr_prod mgr_hosp': 'executive (1.96',
            rest: 'knowledge (1.68',
          },
          ' times the average) is kept; how far this occupation lies above or below its group is taken from the United States.',
        ),
      },
    ),
    listOecdHealthRemun.of({ doctors: 3.0094, nurses: 1.7398 }, 2024, {
      at: words(
        'median over ',
        {
          doctors: '3 measured countries (Upper-middle income) of pay of doctors',
          nurses: '37 measured countries (all income levels) of pay of nurses',
        },
        " divided by pay of the health professionals group x this country's health professionals pay",
      ),
    }),
  ),
  ZMB: joined(
    listTeamLabourGroups.of(
      row(columns32)([
        0.8141, 0.7926, 0.5409, 0.5956, 1.7087, 1.6696, 1.307, 1.3481, 1.3188, 1.5386, 1.6696,
        1.2225, 0.9967, 1.0721, 1.2092, 1.2261, 1.031, 1.1467, 4.4106, 2.0514, 2.3445, 1.8202,
        2.0697, 1.9983, 2.1311, 1.9117, 3.8281, 4.5533, 3.3716, 2.8082, 2.9604, 2.7029, 4.9311,
        5.3008, 4.706, 3.9402, 4.664, 3.2159, 6.2927, 1.1344, 0.9987, 0.9847, 1.0521, 1.3037,
        1.9941, 2.2228,
      ]),
      2024,
      {
        at: 'pay_by_group of the country x US pay of the occupation relative to its group (BLS OEWS 2025)',
        note: words(
          "The country's pay for the group ",
          {
            'farm_market forest_fish subsistence farm_labour': 'farming (0.58',
            'metal_mach craft_print food_garment plant_ops assemblers': 'factory (1.51',
            'build_trades elec_trades drivers labourers refuse_other delivery lorry':
              'trades (1.30',
            'sales personal_serv fast_food cleaners shop_assist cashiers fastfood':
              'services (1.19',
            'health_pro health_assoc teachers protect primary_teach': 'care (2.32',
            'clerks_gen clerks_cust clerks_num clerks_other callcentre': 'office (2.04',
            'mgr_top mgr_admin mgr_prod mgr_hosp': 'executive (4.76',
            rest: 'knowledge (3.03',
          },
          ' times the average) is kept; how far this occupation lies above or below its group is taken from the United States.',
        ),
      },
    ),
    listOecdHealthRemun.of({ doctors: 5.4121, nurses: 2.6146 }, 2024),
  ),
  ZWE: joined(
    listTeamLabourGroups.of(
      row(columns33)([
        0.6917, 0.4596, 0.5061, 1.8381, 1.7961, 1.406, 1.4502, 1.4187, 1.3546, 1.4699, 1.0763,
        0.8775, 0.9439, 1.0528, 1.0675, 0.8976, 0.9984, 4.4798, 2.0836, 2.3813, 1.354, 1.8488,
        2.714, 2.6205, 2.7946, 2.5068, 3.5479, 3.1249, 2.6026, 2.7438, 2.5051, 2.5945, 5.2788,
        5.6746, 5.0379, 4.218, 4.3226, 2.9805, 5.8321, 0.9876, 0.8695, 0.8573, 0.9263, 1.1478,
        2.6149, 2.2578,
      ]),
      2014,
      {
        at: 'pay_by_group of the country x US pay of the occupation relative to its group (BLS OEWS 2025)',
        note: words(
          "The country's pay for the group ",
          {
            'farm_market subsistence farm_labour': 'farming (0.49',
            'metal_mach craft_print food_garment plant_ops assemblers': 'factory (1.55',
            'build_trades elec_trades drivers labourers refuse_other delivery lorry':
              'trades (1.08',
            'sales personal_serv fast_food cleaners shop_assist cashiers fastfood':
              'services (1.05',
            'health_pro health_assoc teachers care_personal protect primary_teach': 'care (2.31',
            'clerks_gen clerks_cust clerks_num clerks_other callcentre': 'office (2.72',
            'mgr_top mgr_admin mgr_prod mgr_hosp': 'executive (5.04',
            rest: 'knowledge (2.83',
          },
          ' times the average) is kept; how far this occupation lies above or below its group is taken from the United States.',
        ),
      },
    ),
    listOecdHealthRemun.of({ doctors: 5.497, nurses: 2.6556 }, 2024),
  ),
} satisfies ByCountry;
