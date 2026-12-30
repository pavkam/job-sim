/**
 * The fixed vocabulary of the model. Everything else (occupations, kinds of business) comes from data/taxonomy.
 * The build fails when data/taxonomy names other groups than these.
 */

/** Labour groups, in the order the interface shows them. Every working person is in exactly one. */
export const GROUP_IDS = [
  'farming',
  'factory',
  'trades',
  'services',
  'care',
  'office',
  'knowledge',
  'executive',
] as const;
export type GroupId = (typeof GROUP_IDS)[number];

export const GROUP_NAMES: Readonly<Record<GroupId, string>> = {
  farming: 'Farming and fishing',
  factory: 'Factory and production',
  trades: 'Building, trades and transport',
  services: 'Shops, food and hospitality',
  care: 'Care, health and teaching',
  office: 'Office and clerical',
  knowledge: 'Professionals and knowledge workers',
  executive: 'Executives, managers and lawmakers',
};

/** Where people can be when they are not working. */
export const PLACE_IDS = [
  'benefits',
  'noIncome',
  'leftWorkforce',
  'ill',
  'crime',
  'diedEarly',
] as const;
export type PlaceId = (typeof PLACE_IDS)[number];

export const PLACE_NAMES: Readonly<Record<PlaceId, string>> = {
  benefits: 'Out of work, with benefits or basic support',
  noIncome: 'Out of work, no income',
  leftWorkforce: 'Stopped looking or retired',
  ill: 'Too ill to work',
  crime: 'Living from crime or in prison',
  diedEarly: 'Died early',
};

/**
 * Everyone in the model is in exactly one node: working in a group, or in one of the places.
 * Typed arrays refer to a node by its position in NODE_IDS: the groups first, then the places.
 */
export const NODE_IDS = [...GROUP_IDS, ...PLACE_IDS] as const;
export type NodeId = GroupId | PlaceId;
export const NODE_COUNT = NODE_IDS.length;

const INDEX_OF = new Map<NodeId, number>(NODE_IDS.map((id, k) => [id, k]));

export function nodeIndex(id: NodeId): number {
  return INDEX_OF.get(id) ?? -1;
}

export function isGroup(id: string): id is GroupId {
  return (GROUP_IDS as readonly string[]).includes(id);
}

/** ISO 3166-1 alpha-3 code. */
export type Iso3 = string;
/** The code of the world as a whole, in facts and in scenarios. */
export const WORLD = 'WLD';
