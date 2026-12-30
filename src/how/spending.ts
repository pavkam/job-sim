/** What households cut first: one effect for each kind of business, for rich and for poorer countries. */
const SPENT_ON: Readonly<Record<string, string>> = {
  agri: 'farm produce',
  mining: 'mining and quarrying',
  mfg_food: 'food, drink and tobacco factories',
  mfg_light: 'clothing, wood, paper and furniture factories',
  mfg_process: 'chemicals, plastics and building materials',
  mfg_metal: 'metal, machinery and repair',
  mfg_elec_veh: 'electronics, electrical equipment and vehicles',
  utilities: 'energy, water and waste',
  construction: 'construction',
  wholesale: 'wholesale',
  retail: 'shops and car trade',
  transport: 'road, rail, sea and air transport',
  logistics: 'warehousing, post and delivery',
  hotels: 'hotels and accommodation',
  food_service: 'restaurants, cafes and fast food',
  info_comms: 'software, media and telecoms',
  banking: 'banks and finance',
  insurance: 'insurance and pensions',
  real_estate: 'property and real estate',
  legal_account: 'legal and accounting firms',
  prof_other: 'consulting, engineering, design and research',
  admin_support: 'business support, cleaning and security services',
  public_admin: 'government services',
  education: 'education',
  health: 'hospitals, doctors and clinics',
  social_care: 'care homes and social work',
  arts_sport: 'arts, sport and entertainment',
  personal_household: 'repairs, personal and household services',
};

const GROUPS = ['rich', 'poorer'] as const;

/** What a household spends on, in the kinds of the household budget surveys. */
const CUT_ON: Readonly<Record<string, string>> = {
  food_home: 'food for home',
  eat_out_cheap: 'fast food, take-away and canteens',
  eat_out_full: 'restaurants with table service',
  travel: 'travel and holidays',
  leisure: 'sport, culture and entertainment',
  care: 'paid care and help at home',
  rent: 'housing',
  energy: 'energy at home',
  home_repair: 'repairs and upkeep of the home',
  goods_everyday: 'everyday goods such as clothes, medicines and cleaning goods',
  goods_durable: 'goods that can wait, such as cars, furniture, appliances and electronics',
  other: 'everything else',
};
const HALVES = { lower: 'poorer', upper: 'richer' } as const;

/** spending_cut_<kind>_<lower|upper>: how the poorer and the richer half of households cut each kind of their own spending. */
export const CUT_EFFECTS: readonly (readonly [id: string, words: string, half: string])[] =
  Object.entries(CUT_ON).flatMap(([kind, words]) =>
    Object.entries(HALVES).map(
      ([half, who]) => [`spending_cut_${kind}_${half}`, words, who] as const,
    ),
  );

/** construction_cut_<buyer>: how building for each kind of buyer moves in a slump, and against what. */
export const BUILD_EFFECTS: readonly (readonly [id: string, words: string, against: string])[] = [
  ['construction_cut_homes_new', 'new homes, for good', 'real household income'],
  [
    'construction_cut_homes_new_wait',
    'new homes while income stays below its own slow average',
    'real household income',
  ],
  [
    'construction_cut_homes_renovation',
    'repairs and improvements of homes',
    'real household income',
  ],
  ['construction_cut_business', 'buildings and works for businesses', 'GDP'],
  ['construction_cut_state', 'public buildings and works in the first two years of a slump', 'GDP'],
  ['construction_cut_state_late', 'public buildings and works over five years of a slump', 'GDP'],
];

/** spending_elasticity_<sector>_<rich|poorer>, with the words for its kind of business and for the countries. */
export const SPENDING_EFFECTS: readonly (readonly [
  id: string,
  words: string,
  where: (typeof GROUPS)[number],
])[] = Object.entries(SPENT_ON).flatMap(([sector, words]) =>
  GROUPS.map(group => [`spending_elasticity_${sector}_${group}`, words, group] as const),
);
