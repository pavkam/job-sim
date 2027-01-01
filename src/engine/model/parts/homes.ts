/** Homes, offices, and the banks that lend on them. */
import { nodeIndex } from '../../../contract';
import { beginFinance } from '../finance';
import { beginHousing } from '../housing';
import type { Labour } from '../labour';
import type { Work } from '../month';
import { beginRepayment } from '../repayment';
import type { Households } from './households';
import type { Prices } from './money';
import { beginRescue } from '../rescue';
import type { Setting } from './setting';

const OFFICE_GROUPS = (['office', 'knowledge', 'executive'] as const).map(nodeIndex);

export function beginHomes(
  setting: Setting,
  labour: Labour,
  { last, dealings }: Prices,
  { incomes }: Households,
) {
  const { jobs } = labour;
  const repayment = beginRepayment(setting, labour);
  const { definition, effects, jobs0, e, debts, allDebts, vacancy0, base, book } = setting;

  const housing = beginHousing(definition.housing, e, {
    mortgageDefaults0: base.mortgageDefaults,
    pricesSet: !!setting.homeMarket?.byRents,
    pricesAgainstLoans: () => last()?.pricesAgainstLoans ?? 0,
    ...(repayment && { repayment }),
  });
  const finance = beginFinance(e, {
    jobs,
    jobs0,
    officeGroups: OFFICE_GROUPS,
    vacancy0,
    badLoans0: base.badLoans,
    debts,
    allDebts,
    capital: !!setting.banks,
    ...(repayment && { repayment }),
  });
  const rescue = beginRescue(effects, base.badLoans);

  return {
    repayment,
    moveHomes: (month: number, work: Work): void => {
      dealings.weighAgain(month, last());
      repayment?.step(month, dealings.weigh(), work.payLost);
      setting.homeMarket?.step(month, work, book, incomes.incomes(month - 1), last());
      housing.step(month, work, book);
    },
    moveDebts: (month: number, work: Work): number => {
      const bad = finance.step(month, work, book);
      setting.banks?.step(
        month,
        bad,
        book,
        repayment?.business(month) ?? 0,
        repayment?.exchange(month) ?? 0,
      );
      return bad;
    },
    rescueBanks: (month: number): void => {
      if (!setting.banks) {
        rescue.step(month, book);
      }
    },
  };
}
export type Homes = ReturnType<typeof beginHomes>;
