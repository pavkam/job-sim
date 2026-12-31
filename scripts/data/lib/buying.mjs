// Which kinds of business a purchase of a household goes to. One table for all scripts, so that it can't differ between them.
// Our judgement; see the method m_spending_ratio_by_band. The parts of every purchase add up to 1, or nothing here loads.

/** Goods reach households through shops: of each unit, 0.3 goes to shops, 0.1 to wholesale and 0.6 to who made it. */
const goods = makers => ({
  retail: 0.3,
  wholesale: 0.1,
  ...Object.fromEntries(Object.entries(makers).map(([maker, part]) => [maker, part * 0.6])),
});

/**
 * A purchase of services and goods together. A shop may be on both sides, as with cars: it repairs them and sells the fuel.
 * So the two are added. Written over each other, the parts no longer add up to 1.
 */
const mixed = (services, partOfGoods, bought) => {
  const parts = { ...services };
  for (const [business, part] of Object.entries(bought)) {
    parts[business] = (parts[business] ?? 0) + partOfGoods * part;
  }
  return parts;
};

/** What is wrong with a table, in words: every purchase whose parts don't add up to 1. */
export const notWhole = purchases =>
  Object.entries(purchases)
    .map(([purchase, parts]) => [purchase, Object.values(parts).reduce((sum, part) => sum + part, 0)])
    .filter(([, sum]) => Math.abs(sum - 1) > 1e-9)
    .map(([purchase, sum]) => `the parts of ${purchase} add up to ${sum}`);

const whole = purchases => {
  const wrong = notWhole(purchases);
  if (wrong.length > 0) {
    throw new Error(wrong.join(', '));
  }
  return purchases;
};

/** The groups of the European household budget survey (COICOP). */
export const COICOP = whole({
  CP011: goods({ agri: 0.4, mfg_food: 0.6 }),
  CP012: goods({ mfg_food: 1 }),
  CP021: goods({ mfg_food: 1 }),
  CP022: goods({ mfg_food: 1 }),
  CP031: goods({ mfg_light: 1 }),
  CP032: goods({ mfg_light: 1 }),
  CP041: { real_estate: 1 },
  CP042: { real_estate: 1 },
  CP043: { construction: 1 },
  CP044: { utilities: 1 },
  CP045: { utilities: 1 },
  CP051: goods({ mfg_light: 1 }),
  CP052: goods({ mfg_light: 1 }),
  CP053: goods({ mfg_elec_veh: 1 }),
  CP054: goods({ mfg_process: 1 }),
  CP055: goods({ mfg_metal: 1 }),
  CP056: mixed({ personal_household: 0.5 }, 0.5, goods({ mfg_process: 1 })),
  CP061: goods({ mfg_process: 1 }),
  CP062: { health: 1 },
  CP063: { health: 1 },
  CP071: goods({ mfg_elec_veh: 1 }),
  CP072: mixed({ retail: 0.5 }, 0.5, goods({ mfg_process: 1 })),
  CP073: { transport: 1 },
  CP081: { logistics: 1 },
  CP082: goods({ mfg_elec_veh: 1 }),
  CP083: { info_comms: 1 },
  CP091: goods({ mfg_elec_veh: 1 }),
  CP092: goods({ mfg_elec_veh: 1 }),
  CP093: goods({ mfg_light: 1 }),
  CP094: { arts_sport: 0.7, info_comms: 0.3 },
  CP095: goods({ info_comms: 1 }),
  CP096: { hotels: 0.4, transport: 0.3, admin_support: 0.3 },
  CP101: { education: 1 },
  CP102: { education: 1 },
  CP103: { education: 1 },
  CP104: { education: 1 },
  CP105: { education: 1 },
  CP111: { food_service: 1 },
  CP112: { hotels: 1 },
  CP121: mixed({ personal_household: 0.5 }, 0.5, goods({ mfg_process: 1 })),
  CP123: goods({ mfg_light: 1 }),
  CP124: { social_care: 1 },
  CP125: { insurance: 1 },
  CP126: { banking: 1 },
  CP127: { legal_account: 0.5, personal_household: 0.5 },
});

/** What the American Consumer Expenditure Surveys ask for. */
export const CE = whole({
  food_home: goods({ agri: 0.4, mfg_food: 0.6 }),
  food_away: { food_service: 1 },
  alcohol: mixed({ food_service: 0.5 }, 0.5, goods({ mfg_food: 1 })),
  rent: { real_estate: 1 },
  owned_upkeep: { construction: 0.6, insurance: 0.4 },
  other_lodging: { hotels: 1 },
  utilities: { utilities: 1 },
  phone: { info_comms: 1 },
  household_operations: { personal_household: 0.6, social_care: 0.4 },
  supplies: goods({ mfg_process: 1 }),
  furnishings: goods({ mfg_light: 0.45, mfg_elec_veh: 0.35, mfg_metal: 0.2 }),
  apparel: goods({ mfg_light: 1 }),
  vehicles: goods({ mfg_elec_veh: 1 }),
  fuel: goods({ mfg_process: 1 }),
  vehicle_finance: { banking: 1 },
  vehicle_repair: { retail: 1 },
  vehicle_other: { admin_support: 0.5, public_admin: 0.5 },
  vehicle_insurance: { insurance: 1 },
  fares: { transport: 1 },
  health_insurance: { insurance: 1 },
  medical: mixed({ health: 0.8 }, 0.2, goods({ mfg_process: 1 })),
  fees: { arts_sport: 1 },
  av: mixed({ info_comms: 0.5 }, 0.5, goods({ mfg_elec_veh: 1 })),
  fun_other: mixed({ arts_sport: 0.3, prof_other: 0.2 }, 0.5, goods({ mfg_light: 1 })),
  personal_care: mixed({ personal_household: 0.6 }, 0.4, goods({ mfg_process: 1 })),
  schooling: { education: 0.9, info_comms: 0.1 },
  misc: { legal_account: 0.3, banking: 0.3, personal_household: 0.4 },
  tobacco: goods({ mfg_food: 1 }),
});

/** COICOP groups of each kind. Eating out is one kind in the survey and split by eating_out_cheap_share_by_band. */
export const KIND_CODES = {
  food_home: ['CP011', 'CP012'],
  eat_out: ['CP111'],
  travel: ['CP096', 'CP112', 'CP073'],
  leisure: ['CP094'],
  care: ['CP124'],
  rent: ['CP041', 'CP042'],
  energy: ['CP045'],
  home_repair: ['CP043'],
  goods_everyday: ['CP02', 'CP03', 'CP054', 'CP055', 'CP061', 'CP093', 'CP095'],
  goods_durable: ['CP051', 'CP052', 'CP053', 'CP071', 'CP082', 'CP091', 'CP092', 'CP123'],
};
