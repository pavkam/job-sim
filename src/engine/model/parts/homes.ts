/** Homes, offices, and the banks that lend on them. */
import { nodeIndex } from '../../../contract';
import { beginFinance } from '../finance';
import { beginHousing } from '../housing';
import type { Labour } from '../labour';
import type { Work } from '../month';
import { beginRescue } from '../rescue';
import type { Setting } from './setting';

const OFFICE_GROUPS = (['office', 'knowledge', 'executive'] as const).map(nodeIndex);

/** `pricesAgainstLoans`: prices against those that people reckoned with when they borrowed, 0 where all came as expected. */
export function beginHomes(setting: Setting, { jobs }: Labour, pricesAgainstLoans: () => number) {
  const { definition, effects, jobs0, e, debts, allDebts, vacancy0, base, book } = setting;

  const housing = beginHousing(definition.housing, e, {
    mortgageDefaults0: base.mortgageDefaults,
    pricesAgainstLoans,
  });
  const finance = beginFinance(e, {
    jobs,
    jobs0,
    officeGroups: OFFICE_GROUPS,
    vacancy0,
    badLoans0: base.badLoans,
    debts,
    allDebts,
  });
  const rescue = beginRescue(effects, base.badLoans);

  return {
    moveHomes: (month: number, work: Work): void => housing.step(month, work, book),
    moveDebts: (month: number, work: Work): number => finance.step(month, work, book),
    rescueBanks: (month: number): void => rescue.step(month, book),
  };
}
