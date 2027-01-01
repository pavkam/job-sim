/**
 * What people here own more or less than at the start, in a run (ownBook.ts holds the rule). What they and their companies take in and don't
 * spend is theirs: the same payments as `lendingOf` in accounts.ts, but what companies and people build is theirs too, and what belongs to
 * owners abroad isn't. What the capital and the homes that were added need each year to stay as they are is no income. Read from the
 * books of the run, so whatever people spend for any reason is in it once. See docs/model/lasting-shortage.md, "The rule, before any code".
 */
import type { RunOwned } from '../../contract';
import type { IncomeHolders } from './incomeHolders';
import type { Book } from './book';
import { beginOwned, type OwnedSetup, type OwedByState } from './ownBook';

export interface OwnHereSetup extends OwnedSetup {
  readonly months: number;
  /** Part of the profits made here that belongs to owners abroad. */
  readonly abroad: number;
  /** What owners here get from companies abroad more than at the start, by month, dollars a year. */
  readonly fromAbroad: ArrayLike<number> | undefined;
  readonly sentHome?: ArrayLike<number>;
  readonly holders?: IncomeHolders;
  /** The part of a home that wears out in a year. */
  readonly homesWear: number;
}

export function beginOwnHere(setup: OwnHereSetup) {
  const { months, abroad, fromAbroad, homesWear, grows } = setup;
  const book = beginOwned(setup);
  const byMonth = (): Float64Array => new Float64Array(months + 1);
  const run = {
    owned: byMonth(),
    inCompanies: byMonth(),
    inHomes: byMonth(),
    byState: byMonth(),
  } satisfies RunOwned;
  /**
   * What was built more than at the start, less what wore out of it, dollars. The stock in capital.ts counts places, which hold more or less in
   * them as the bank's rate moves. Here every dollar counts.
   */
  let homes = 0;
  let companies = 0;
  let upkeep = 0;
  return {
    run,
    spend: book.spend,
    /** What the capital that companies added needed last month to stay as it was, dollars a year. */
    upkeep: (): number => upkeep,
    /**
     * Ends a month. `replaced`: the part of all capital that is replaced in a year for it to keep step with the economy, for wear and for
     * growth (capital.ts). `state`: what it owed people here before it
     * borrowed for this month.
     */
    close(of: Book, month: number, replaced: number, state: OwedByState): void {
      upkeep = replaced * companies;
      const income =
        of.change('labourIncome', month) +
        of.change('profits', month) -
        of.part('profits', 'theft', month) +
        of.change('interestHere', month) +
        of.change('welfareCost', month) -
        of.change('taxRevenue', month) +
        of.part('taxOnProfits', 'policy', month);
      const ofOwners =
        of.change('profits', month) -
        of.change('taxOnProfits', month) -
        of.change('taxOnSpending', month) +
        of.part('taxOnSpending', 'changed', month) +
        of.part('taxOnSpending', 'duties', month) -
        upkeep;
      // Where growth is counted, homes need it too to keep step, as companies do.
      const wear = (homesWear + grows) * homes;
      const stands = companies + homes;
      const saved =
        income -
        of.change('consumption', month) -
        upkeep -
        wear -
        abroad * ofOwners +
        (fromAbroad?.[month] ?? 0) +
        (setup.sentHome?.[month] ?? 0) -
        (setup.holders?.state[month] ?? 0) +
        (setup.holders?.stateInterest[month] ?? 0);
      const forHomes =
        of.part('investment', 'homes', month) + of.part('investment', 'newHomes', month);
      homes += (forHomes - wear) / 12;
      companies += (of.change('investment', month) - forHomes - upkeep) / 12;
      book.close(saved, state, stands);
      run.owned[month] = book.owned();
      run.inCompanies[month] = companies;
      run.inHomes[month] = homes;
      run.byState[month] = state.owed;
    },
  };
}
export type OwnHere = ReturnType<typeof beginOwnHere>;
