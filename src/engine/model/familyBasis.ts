/**
 * Who counts as a parent in the facts of childCareOf.ts. Household statistics look alike and count different people, so a number from
 * another table can't simply take the place of one of these. docs/research/household_comparison.md shows by how much they differ.
 */

/** What a number of people in a kind of household, or of those at work among them, was counted on. */
export interface Basis {
  readonly from: string;
  /** Which people: those who head the household and their partners, or everybody who lives there, grown children too. */
  readonly people: 'heads and partners' | 'everybody at home';
  /** Until what age a child makes the household one with children. */
  readonly children: 'any age' | 'under 18' | 'under 25';
  readonly ages: string;
  /** For a part of people at work. Those of women and men apart, or only together. */
  readonly sexes?: 'apart' | 'together';
  /** One survey of this country, or a middle value of other countries. */
  readonly found: 'own survey' | 'other countries';
}

/** What the rule for child care reads: the ILO's groups, GED_TWAP_HHT_NB and GED_PEPR_SEX_HHT_CHL_RT. */
export const OURS: Basis = {
  from: 'ILO, by kind of household',
  people: 'heads and partners',
  children: 'any age',
  ages: '25 to 54',
  sexes: 'apart',
  found: 'own survey',
};
/** Eurostat's lfst_hhindws. Fewer live with a child under 18 than with a child of any age, in every country that has both. */
export const UNDER_18: Basis = {
  from: 'Eurostat, by kind of household',
  people: 'heads and partners',
  children: 'under 18',
  ages: '25 to 54',
  sexes: 'apart',
  found: 'own survey',
};
/** Japan's census, table 19-2. A grown son at home with his mother is in a household of a mother and her children. */
export const ALL_MEMBERS: Basis = {
  from: 'Census of Japan, members of private households',
  people: 'everybody at home',
  children: 'any age',
  ages: '25 to 54',
  sexes: 'apart',
  found: 'own survey',
};

/**
 * What the two shares and the three parts at work stand for. People who bring up a child alone are taken to work as women in such homes do,
 * as most of them are women.
 */
export const MEANS = {
  couples:
    'Heads and partners of 25 to 54 in a couple with a child of any age at home, of all people of that age',
  alone:
    'Heads of 25 to 54 without a partner and with a child of any age at home, of all people of that age',
  men: 'Of the men in such couples, those at work',
  women: 'Of the women in such couples, those at work',
  parentAlone: 'Of the women alone with a child, those at work. It stands for the men, too',
} as const;

/** Why a number on this basis can't stand where one of ours does. Empty where it can. */
export const unlike = (other: Basis): string[] =>
  (['people', 'children', 'ages', 'sexes', 'found'] as const)
    .filter(part => other[part] !== OURS[part])
    .map(part => `${part}: ${other[part] ?? 'not said'}, not ${OURS[part]!}`);

export interface Member {
  readonly age: number;
  readonly is: 'head' | 'partner' | 'child' | 'other';
  readonly childAtHome: boolean;
}
/** Whether this person counts as living with children here: as the parent, not as the child. */
export const isParent = ({ age, is, childAtHome }: Member): boolean =>
  age >= 25 && age <= 54 && childAtHome && (is === 'head' || is === 'partner');
