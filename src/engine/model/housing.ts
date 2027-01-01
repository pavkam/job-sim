/**
 * Homes: what they are worth and how many mortgages go unpaid. A country picks how its people are housed in its definition;
 * mortgage_market is the model as it was.
 */
import { equation } from './named';
import type { Book } from './book';
import type { Implementation, Mix } from './define';
import type { Work } from './month';
import { clamp } from './numbers';
import type { Rules } from './rules';

export interface HousingSetup {
  readonly pricesSet?: boolean;
  readonly repayment?: { home(month: number): number | undefined; foreign(month: number): number };
  /** Share of mortgages unpaid at the start. */
  readonly mortgageDefaults0: number;
  /**
   * Prices of this month against those that people reckoned with when they took the loans they still owe, 0 where they came as
   * expected. A loan is owed in money, the home is worth it in prices of the day.
   */
  readonly pricesAgainstLoans?: () => number;
}

export interface Housing {
  step(month: number, work: Work, book: Book): void;
}

type Begin = (e: Rules, setup: HousingSetup) => Housing;

/** Homes bought with loans from banks: prices follow joblessness, and loans go unpaid where income is lost or a home is worth less than its loan. */
function mortgageMarket(e: Rules, setup: HousingSetup): Housing {
  return {
    step(month, { without, incomeLost }, book) {
      let homes: number;
      if (setup.pricesSet) {
        homes = book.change('housePrices', month);
      } else {
        const homesBefore = book.change('housePrices', month - 1);
        homes = homesBefore + (-e.homes * without - homesBefore) / e.homeMonths;
        book.add('housePrices', month, {
          jobless: Math.max(-0.95, homes),
          rent: 0,
          rate: 0,
          credit: 0,
        });
      }
      const bySavings = setup.repayment?.home(month);
      const missed =
        bySavings === undefined
          ? Math.max(-setup.mortgageDefaults0, e.arrears * incomeLost)
          : bySavings * (1 - setup.mortgageDefaults0);
      const currency = (setup.repayment?.foreign(month) ?? 0) * (1 - setup.mortgageDefaults0);
      // So large a fall in what is theirs does as much as losing the job. It counts for the income that is lost, and of the others
      // for those who would walk away: many where a bank can't ask for more than the home, few where they still owe the rest.
      // The loan stays as it was in money while the home is worth its price of the day, so falling prices sink a home under its
      // loan as a fall of its own price does.
      const prices = 1 + (setup.pricesAgainstLoans?.() ?? 0);
      const deepAtStart = Math.min(1, Math.max(0, -homes) / e.equity);
      const deep = Math.min(1, Math.max(0, 1 - (1 + homes) * prices) / e.equity);
      const out = clamp(bySavings === undefined ? incomeLost : bySavings + currency, 0, 1);
      const sunk = (fell: number) =>
        (bySavings === undefined ? e.arrears * fell * out : 0) +
        e.arrears * fell * e.walkAway * (1 - out);
      const bothTogether = bySavings === undefined ? e.arrears * deepAtStart * out : 0;
      const underwater = e.arrears * deepAtStart * e.walkAway * (1 - out);
      const byPrices = sunk(deep) - sunk(deepAtStart);
      book.set(
        'mortgageDefaults',
        month,
        equation(
          'mortgageDefaults',
          clamp(
            equation('defaultsBefore', setup.mortgageDefaults0) +
              equation('missing', missed) +
              equation('drop', bothTogether) +
              equation('walk', underwater) +
              equation('eroded', byPrices) +
              equation('revalued', currency),
            0,
            1,
          ),
        ),
        {
          jobless: bySavings === undefined ? missed + bothTogether : 0,
          bills: bySavings === undefined ? 0 : missed,
          currency,
          homes: underwater,
          prices: byPrices,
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
