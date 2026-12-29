/**
 * Homes: what they are worth and how many mortgages go unpaid. A country picks how its people are housed in its definition;
 * mortgage_market is the model as it was.
 */
import type { Book } from './book';
import type { Implementation, Mix } from './define';
import type { Work } from './month';
import { clamp } from './numbers';
import type { Rules } from './rules';

export interface HousingSetup {
  /** Share of mortgages unpaid at the start. */
  readonly mortgageDefaults0: number;
}

export interface Housing {
  step(month: number, work: Work, book: Book): void;
}

type Begin = (e: Rules, setup: HousingSetup) => Housing;

/** Homes bought with loans from banks: prices follow joblessness, and loans go unpaid without work or when a home is worth less than its loan. */
function mortgageMarket(e: Rules, setup: HousingSetup): Housing {
  return {
    step(month, { without }, book) {
      const homesBefore = book.change('housePrices', month - 1);
      const homes = homesBefore + (-e.homes * without - homesBefore) / e.homeMonths;
      book.add('housePrices', month, { jobless: Math.max(-0.95, homes) });
      const missed = Math.max(-setup.mortgageDefaults0, e.arrears * without);
      // So large a fall in what is theirs does as much as losing the job. It counts for all who lost their work, and of the others
      // for those who would walk away: many where a bank can't ask for more than the home, few where they still owe the rest.
      const deep = Math.min(1, Math.max(0, -homes) / e.equity);
      const out = clamp(without, 0, 1);
      const bothTogether = e.arrears * deep * out;
      const underwater = e.arrears * deep * e.walkAway * (1 - out);
      book.set(
        'mortgageDefaults',
        month,
        clamp(setup.mortgageDefaults0 + missed + bothTogether + underwater, 0, 1),
        {
          jobless: missed + bothTogether,
          homes: underwater,
        },
      );
    },
  };
}

const HOUSING: Partial<Record<Implementation<'housing'>, Begin>> = {
  mortgage_market: mortgageMarket,
};

/** The housing of a country. definitionOf has made sure that the mix has one part, which takes all. */
export function beginHousing(
  mix: Mix<Implementation<'housing'>>,
  e: Rules,
  setup: HousingSetup,
): Housing {
  const use = mix[0]?.use ?? 'mortgage_market';
  const begin = HOUSING[use];
  if (begin === undefined) {
    throw new Error(`Housing "${use}" does not run yet`);
  }
  return begin(e, setup);
}
