/** The names of the world. From the lists in model/kit/taxonomy, by scripts/world/files.mjs. */
export const GROUPS = [
  'farming',
  'factory',
  'trades',
  'services',
  'care',
  'office',
  'knowledge',
  'executive',
] as const;
export type Group = (typeof GROUPS)[number];
export const OCCUPATIONS = [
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
  'armed',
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
  'doctors',
  'nurses',
  'child_carers',
  'health_carers',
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
export type Occupation = (typeof OCCUPATIONS)[number];
export const ISCO_GROUPS = ['0', '1', '2', '3', '4', '5', '6', '7', '8', '9', '96'] as const;
export type IscoGroup = (typeof ISCO_GROUPS)[number];
export const ISIC_SECTIONS = [
  'A',
  'B',
  'C',
  'D',
  'E',
  'F',
  'G',
  'H',
  'I',
  'J',
  'K',
  'L',
  'M',
  'N',
  'O',
  'P',
  'Q',
  'R',
  'S',
  'T',
  'U',
] as const;
export type IsicSection = (typeof ISIC_SECTIONS)[number];
export const INDUSTRIES = [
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
  'public_admin',
  'education',
  'health',
  'social_care',
  'arts_sport',
  'personal_household',
] as const;
export type Industry = (typeof INDUSTRIES)[number];
export const AGES = ['0_14', '15_64', '65_plus'] as const;
export type Age = (typeof AGES)[number];
export const TENTHS = ['d1', 'd2', 'd3', 'd4', 'd5', 'd6', 'd7', 'd8', 'd9', 'd10'] as const;
export type Tenth = (typeof TENTHS)[number];
export const TAXES = [
  'other',
  'consumption',
  'income',
  'profit',
  'property',
  'social',
  'trade',
] as const;
export type Tax = (typeof TAXES)[number];
export const SPENDINGS = [
  'care',
  'food_home',
  'travel',
  'leisure',
  'rent',
  'energy',
  'home_repair',
  'goods_everyday',
  'goods_durable',
  'other',
  'eat_out',
] as const;
export type Spending = (typeof SPENDINGS)[number];
export const BUYERS = ['business', 'homes_new', 'homes_renovation', 'state'] as const;
export type Buyer = (typeof BUYERS)[number];
export const INCOME_KINDS = ['benefits', 'capital', 'self_employment', 'wages'] as const;
export type IncomeKind = (typeof INCOME_KINDS)[number];
export const CODES = [
  'ABW',
  'AFG',
  'AGO',
  'AIA',
  'ALA',
  'ALB',
  'AND',
  'ARE',
  'ARG',
  'ARM',
  'ASM',
  'ATF',
  'ATG',
  'AUS',
  'AUT',
  'AZE',
  'BDI',
  'BEL',
  'BEN',
  'BES',
  'BFA',
  'BGD',
  'BGR',
  'BHR',
  'BHS',
  'BIH',
  'BLM',
  'BLR',
  'BLZ',
  'BMU',
  'BOL',
  'BRA',
  'BRB',
  'BRN',
  'BTN',
  'BWA',
  'CAF',
  'CAN',
  'CHE',
  'CHL',
  'CHN',
  'CIV',
  'CMR',
  'COD',
  'COG',
  'COK',
  'COL',
  'COM',
  'CPV',
  'CRI',
  'CUB',
  'CUW',
  'CYM',
  'CYP',
  'CZE',
  'DEU',
  'DJI',
  'DMA',
  'DNK',
  'DOM',
  'DZA',
  'ECU',
  'EGY',
  'ERI',
  'ESH',
  'ESP',
  'EST',
  'ETH',
  'FIN',
  'FJI',
  'FLK',
  'FRA',
  'FRO',
  'FSM',
  'GAB',
  'GBR',
  'GEO',
  'GGY',
  'GHA',
  'GIB',
  'GIN',
  'GLP',
  'GMB',
  'GNB',
  'GNQ',
  'GRC',
  'GRD',
  'GRL',
  'GTM',
  'GUF',
  'GUM',
  'GUY',
  'HKG',
  'HMD',
  'HND',
  'HRV',
  'HTI',
  'HUN',
  'IDN',
  'IMN',
  'IND',
  'IOT',
  'IRL',
  'IRN',
  'IRQ',
  'ISL',
  'ISR',
  'ITA',
  'JAM',
  'JEY',
  'JOR',
  'JPN',
  'KAZ',
  'KEN',
  'KGZ',
  'KHM',
  'KIR',
  'KNA',
  'KOR',
  'KWT',
  'LAO',
  'LBN',
  'LBR',
  'LBY',
  'LCA',
  'LIE',
  'LKA',
  'LSO',
  'LTU',
  'LUX',
  'LVA',
  'MAC',
  'MAF',
  'MAR',
  'MCO',
  'MDA',
  'MDG',
  'MDV',
  'MEX',
  'MHL',
  'MKD',
  'MLI',
  'MLT',
  'MMR',
  'MNE',
  'MNG',
  'MNP',
  'MOZ',
  'MRT',
  'MSR',
  'MTQ',
  'MUS',
  'MWI',
  'MYS',
  'MYT',
  'NAM',
  'NCL',
  'NER',
  'NFK',
  'NGA',
  'NIC',
  'NIU',
  'NLD',
  'NOR',
  'NPL',
  'NRU',
  'NZL',
  'OMN',
  'PAK',
  'PAN',
  'PCN',
  'PER',
  'PHL',
  'PLW',
  'PNG',
  'POL',
  'PRI',
  'PRK',
  'PRT',
  'PRY',
  'PSE',
  'PYF',
  'QAT',
  'REU',
  'ROU',
  'RUS',
  'RWA',
  'SAU',
  'SDN',
  'SEN',
  'SGP',
  'SGS',
  'SHN',
  'SLB',
  'SLE',
  'SLV',
  'SMR',
  'SOM',
  'SPM',
  'SRB',
  'SSD',
  'STP',
  'SUR',
  'SVK',
  'SVN',
  'SWE',
  'SWZ',
  'SXM',
  'SYC',
  'SYR',
  'TCA',
  'TCD',
  'TGO',
  'THA',
  'TJK',
  'TKL',
  'TKM',
  'TLS',
  'TON',
  'TTO',
  'TUN',
  'TUR',
  'TUV',
  'TWN',
  'TZA',
  'UGA',
  'UKR',
  'URY',
  'USA',
  'UZB',
  'VAT',
  'VCT',
  'VEN',
  'VGB',
  'VIR',
  'VNM',
  'VUT',
  'WLF',
  'WSM',
  'XKX',
  'YEM',
  'ZAF',
  'ZMB',
  'ZWE',
] as const;
export type Code = (typeof CODES)[number];
export const BELIEFS = [
  'other',
  'christian',
  'unaffiliated',
  'muslim',
  'buddhist',
  'hindu',
  'jewish',
] as const;
export type Belief = (typeof BELIEFS)[number];
export const CURRENCY_CODES = [
  'other',
  'EUR',
  'own',
  'USD',
  'SGD',
  'INR',
  'XDR',
  'ZAR',
  'AUD',
  'CHF',
  'HKD',
  'CNY',
  'GBP',
  'JPY',
] as const;
export type CurrencyCode = (typeof CURRENCY_CODES)[number];
export const ASSETS = [
  'bonds',
  'business_unlisted',
  'deposits',
  'equity_listed',
  'housing',
  'pensions',
] as const;
export type Asset = (typeof ASSETS)[number];
export const COHORTS = [
  'factory',
  'farm_labour',
  'drivers',
  'labourers',
  'fast_food',
  'cleaners',
  'teachers',
  'software',
  'cashiers',
  'health',
  'builders_drivers',
  'builders',
  'business_pro',
  'call_centre',
  'care_protect',
  'care_workers',
  'clerks',
  'farm_sellers',
  'farm_workers',
  'health_teaching',
  'hospitality',
  'knowledge_other',
  'managers',
  'office_clerks',
  'protect_armed',
  'shop_market',
  'shops',
] as const;
export type Cohort = (typeof COHORTS)[number];
export const HOLDERS = ['abroad', 'banks', 'central_bank', 'funds', 'others'] as const;
export type Holder = (typeof HOLDERS)[number];
export const CLAIMS = [
  'all',
  'bonds',
  'derivatives',
  'direct',
  'loans',
  'reserves',
  'shares',
] as const;
export type Claim = (typeof CLAIMS)[number];
export const GOODS = ['food', 'fuel', 'metals', 'cocoa', 'gold', 'oil'] as const;
export type Good = (typeof GOODS)[number];
export const FIFTHS = ['q1', 'q2', 'q3', 'q4', 'q5'] as const;
export type Fifth = (typeof FIFTHS)[number];
export const HOME_TENURES = [
  'other',
  'rent_market',
  'own_mortgage',
  'own_outright',
  'rent_reduced',
] as const;
export type HomeTenure = (typeof HOME_TENURES)[number];
export const RENT_RULES = [
  'other',
  'prices',
  'landlord',
  'costs',
  'local_level',
  'steps',
  'contract_end',
] as const;
export type RentRule = (typeof RENT_RULES)[number];
export const FORECAST_YEARS = ['2026', '2027', '2028', '2029', '2030', '2031'] as const;
export type ForecastYear = (typeof FORECAST_YEARS)[number];
export const TAX_STEPS = [
  's1',
  's2',
  's3',
  's4',
  's5',
  's6',
  's7',
  's8',
  's9',
  's10',
  's11',
  's12',
] as const;
export type TaxStep = (typeof TAX_STEPS)[number];
export const TENURES = ['y1', 'y5', 'y10'] as const;
export type Tenure = (typeof TENURES)[number];
export const MEASURES = ['buys', 'money'] as const;
export type Measure = (typeof MEASURES)[number];
export const AGREEMENTS = [
  'eu_oct',
  'eu_albania',
  'uk_albania',
  'eu_andorra',
  'new_zealand_emirates',
  'eu_mercosur',
  'eu_cariforum_states',
  'uk_cariforum_states',
  'australia_new_zealand',
  'cptpp',
  'uk_australia',
  'usa_australia',
  'eu_algeria',
  'eu_bosnia_and_herzegovina',
  'eu_cameroon',
  'eu_canada',
  'eu_central_america',
  'eu_chile',
  'eu_colombia_ecuador_and_peru',
  'eu_cote_d_ivoire',
  'eu_eastern_and_southern_africa_states',
  'eu_egypt',
  'eu_faroe_islands',
  'eu_georgia',
  'eu_ghana',
  'eu_israel',
  'eu_japan',
  'eu_jordan',
  'eu_kenya',
  'eu_korea',
  'eu_kosovo',
  'eu_lebanon',
  'eu_mexico',
  'eu_moldova',
  'eu_montenegro',
  'eu_morocco',
  'eu_new_zealand',
  'eu_north_macedonia',
  'eu_pacific_states',
  'eu_palestine',
  'eu_sadc',
  'eu_san_marino',
  'eu_serbia',
  'eu_singapore',
  'eu_switzerland',
  'eu_tunisia',
  'eu_turkey',
  'eu_uk',
  'eu_ukraine',
  'eu_vietnam',
  'european_economic_area',
  'european_union',
  'usa_bahrain',
  'trans_pacific_p4',
  'uk_sacu_and_mozambique',
  'uk_canada',
  'usmca',
  'uk_switzerland_liechtenstein',
  'uk_chile',
  'usa_chile',
  'china_new_zealand',
  'uk_cote_d_ivoire',
  'uk_cameroon',
  'uk_colombia_ecuador_and_peru',
  'usa_colombia',
  'cafta_dr',
  'uk_central_america',
  'uk_egypt',
  'uk_pacific_states',
  'uk_faroe_islands',
  'uk_eastern_and_southern_africa_states',
  'uk_georgia',
  'uk_ghana',
  'uk_iceland_liechtenstein_and_norway',
  'uk_india',
  'uk_israel',
  'uk_japan',
  'uk_jordan',
  'uk_kenya',
  'uk_korea',
  'uk_kosovo',
  'uk_lebanon',
  'uk_mexico',
  'uk_moldova',
  'uk_morocco',
  'uk_new_zealand',
  'uk_north_macedonia',
  'uk_palestine',
  'uk_serbia',
  'uk_singapore',
  'uk_tunisia',
  'uk_turkey',
  'uk_ukraine',
  'uk_vietnam',
  'hong_kong_new_zealand',
  'india_new_zealand',
  'usa_israel',
  'usa_jordan',
  'korea_new_zealand',
  'korea_usa',
  'usa_morocco',
  'new_zealand_malaysia',
  'new_zealand_singapore',
  'thailand_new_zealand',
  'usa_oman',
  'usa_panama',
  'usa_peru',
  'usa_singapore',
] as const;
export type Agreement = (typeof AGREEMENTS)[number];
export const ARRANGEMENTS = [
  'peg',
  'crawl_like',
  'foreign',
  'managed',
  'stabilised',
  'board',
  'free',
  'floating',
  'crawling',
  'band',
] as const;
export type Arrangement = (typeof ARRANGEMENTS)[number];
export const MONEY_AIMS = ['promise', 'market', 'law', 'calm', 'steered', 'level'] as const;
export type MoneyAim = (typeof MONEY_AIMS)[number];
export const MONEY_LEAVINGS = ['limit', 'free', 'rationed', 'permit'] as const;
export type MoneyLeaving = (typeof MONEY_LEAVINGS)[number];
export const LAWFUL_AIMS = ['prices', 'worth', 'several', 'prices_first'] as const;
export type LawfulAim = (typeof LAWFUL_AIMS)[number];
export const DECIDERS = ['government', 'bank'] as const;
export type Decider = (typeof DECIDERS)[number];
export const LEVERS = ['amount', 'both', 'rate'] as const;
export type Lever = (typeof LEVERS)[number];
export const FARM_WORKERS = ['alone', 'employees', 'employers', 'helping'] as const;
export type FarmWorker = (typeof FARM_WORKERS)[number];
export const HOUSEHOLD_KINDS = [
  'alone',
  'couple_children',
  'couple',
  'parent_alone',
  'wider',
] as const;
export type HouseholdKind = (typeof HOUSEHOLD_KINDS)[number];
export const SEXES = ['men', 'women'] as const;
export type Sex = (typeof SEXES)[number];
export const WORKPLACE_SIZES = ['large', 'middle', 'small'] as const;
export type WorkplaceSize = (typeof WORKPLACE_SIZES)[number];
export const COMPANY_SIZES = ['500_plus', '1_4', '5_9', '10_plus', 'all', 'under_500'] as const;
export type CompanySize = (typeof COMPANY_SIZES)[number];
export const ANSWERS = ['unread', 'number', 'no', 'yes', 'no_number'] as const;
export type Answer = (typeof ANSWERS)[number];
export const BENEFIT_MONTHS = [
  'm1',
  'm2',
  'm3',
  'm4',
  'm5',
  'm6',
  'm7',
  'm8',
  'm9',
  'm10',
  'm11',
  'm12',
  'm13',
  'm14',
  'm15',
  'm16',
  'm17',
  'm18',
  'm19',
  'm20',
  'm21',
  'm22',
  'm23',
  'm24',
  'm25',
  'm28',
  'm31',
  'm37',
  'm49',
  'm55',
] as const;
export type BenefitMonth = (typeof BENEFIT_MONTHS)[number];
export const SCHOOLINGS = ['level1', 'level2', 'level3', 'level4'] as const;
export type Schooling = (typeof SCHOOLINGS)[number];
export const BORROWERS = ['companies', 'households'] as const;
export type Borrower = (typeof BORROWERS)[number];
export const ANCHORS = ['other', 'USD', 'none', 'EUR', 'composite'] as const;
export type Anchor = (typeof ANCHORS)[number];
export const RULE_LEVELS = ['union', 'national'] as const;
export type RuleLevel = (typeof RULE_LEVELS)[number];
export const BUDGET_RULES = [
  'debt',
  'debt_fall_high',
  'debt_fall',
  'deficit_cut',
  'deficit',
  'plan_longest',
  'plan',
  'structural_deficit_regions',
  'structural_deficit',
  'freeze_pay',
  'freeze_social',
] as const;
export type BudgetRule = (typeof BUDGET_RULES)[number];
export const STEERS = ['money', 'indicators', 'nothing'] as const;
export type Steer = (typeof STEERS)[number];
export const GROWTH_RULES = ['highest', 'lowest', 'of_revenue_growth'] as const;
export type GrowthRule = (typeof GROWTH_RULES)[number];
export const FUND_PARTS = [
  'surplus',
  'need',
  'all',
  'budget',
  'above_price',
  'shortfall',
  'ceiling',
  'none',
  'loan',
  'emergency',
  'return',
] as const;
export type FundPart = (typeof FUND_PARTS)[number];
export const EDGES = ['from', 'to'] as const;
export type Edge = (typeof EDGES)[number];
export type AnyName =
  | Group
  | Occupation
  | IscoGroup
  | IsicSection
  | Industry
  | Age
  | Tenth
  | Tax
  | Spending
  | Buyer
  | IncomeKind
  | Code
  | Belief
  | CurrencyCode
  | Asset
  | Cohort
  | Holder
  | Claim
  | Good
  | Fifth
  | HomeTenure
  | RentRule
  | ForecastYear
  | TaxStep
  | Tenure
  | Measure
  | Agreement
  | Arrangement
  | MoneyAim
  | MoneyLeaving
  | LawfulAim
  | Decider
  | Lever
  | FarmWorker
  | HouseholdKind
  | Sex
  | WorkplaceSize
  | CompanySize
  | Answer
  | BenefitMonth
  | Schooling
  | Borrower
  | Anchor
  | RuleLevel
  | BudgetRule
  | Steer
  | GrowthRule
  | FundPart
  | Edge;
/** A table has a cell for every name of its axis. */
export type By<K extends string, V = number> = Readonly<Record<K, V>>;
