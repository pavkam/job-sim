import type { Iso3 } from './ids';

/**
 * Places that a list of the hardest hit leaves out, because their place in it hangs on which publisher we believe. They stay on the
 * map and can be simulated. Read in data/facts/economy.csv and data/checks on 2026-12-29:
 * - Turkmenistan: exports are 74% of GDP and investment 50% by the UN, 14% and 17% by the World Bank, and the IMF's GDP is 55%
 *   higher. With the World Bank's figures it is hit about as much as others, with the UN's most of all.
 * - Guyana: the parts of GDP are of 2005, before its oil, and for that year exports are 85% by the World Bank, 54% by the UN.
 */
export const HARD_TO_RANK: readonly Iso3[] = ['TKM', 'GUY'];
