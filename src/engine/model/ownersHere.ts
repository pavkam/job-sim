/**
 * What people here who aren't short of money spend more or less because the real rate that everybody expects has moved, read from the
 * facts of the country (ownersSpend.ts holds the rule). For them this is the whole answer to the rate: the interest on loans moves only
 * what people spend who are short of money (loansHere.ts). What they don't spend they save: it is what is left of their income, and
 * goes into the book of what people own where a run keeps one (ownHere.ts). Equations: docs/model/equations.md, "What owners spend when the
 * rate moves".
 */
import { factOf, type Country, type IndicatorId, type RunOwners } from '../../contract';
import { sharesOf } from './claims';
import { ownCode } from './currency';
import { definitionOf } from './define';
import { holdersOf } from './stateDebt';
import { loansOf } from './loansHere';
import type { MoneyNow } from './month';
import type { NewRules } from './simulation';
import { beginOwnersSpend, type Owned, type OwnersSetup } from './ownersSpend';

/** What is known of the owners of a country, or what isn't: then the rate moves nothing that they spend. */
export type OwnersOf =
  | {
      readonly setup: OwnersSetup;
      /** Part of all spending that is done by people who aren't short of money. */
      readonly part: number;
    }
  | { readonly missing: readonly IndicatorId[] };

/**
 * What they owe on loans in home money, below 0: what is owned is told before debts, and whoever pays less on a loan has as much more as
 * the lender has less. Loans that follow the bank's rate are like money at the bank. The others are signed evenly over time, so half of
 * the years between two resets are still to run. Where nobody knows how fast those get a new rate, or where the law sets it, they are left in what pays for good.
 */
const owedOf = (country: Country, byCompanies?: number): Owned[] =>
  loansOf(country, 1).flatMap(({ kind, byShort }) => {
    if (kind.owedBy !== 'households' && byCompanies === undefined) {
      return [];
    }
    const owed = kind.owed0 * (kind.owedBy === 'households' ? 1 - byShort : byCompanies!);
    return [
      { amount0: -owed * kind.follows, years: 0 },
      { amount0: -owed * (1 - kind.follows - kind.byLaw), years: kind.years / 2 },
    ];
  });

/**
 * All of it in years of GDP. What they spend at the start has to be paid for by something: by what they own less what they owe, and for the
 * rest by pay and pensions still to come, one more thing that pays for good. Homes aren't named apart, so they are in that rest: what
 * living in one is worth counts as spending. One that is let belongs with companies and is there too. `moves`: how readily people move
 * spending to a later year.
 */
export function ownersOf(
  country: Country,
  moves: number,
  bonds: NonNullable<NewRules['owners']>,
  borrowers?: NewRules['borrowers'],
): OwnersOf {
  const missing = new Set<IndicatorId>();
  const known = (id: IndicatorId, category?: string): number => {
    const found = category === undefined ? factOf(country, id) : factOf(country, id, category);
    if (found === undefined) {
      missing.add(id);
    }
    return found?.value ?? 0;
  };
  // The part of the short is known for all that households own together, and taken to be the same for each kind.
  const theirs = known('household_wealth') * (1 - known('short_of_money_part_of_wealth'));
  const own = (asset: string, years: number): Owned => ({
    amount0: theirs * Math.max(0, known('wealth_by_asset', asset)),
    years,
  });
  const ahead = known('years_left_at_middle_age');
  const owned = [
    own('equity_listed', Infinity),
    own('business_unlisted', Infinity),
    own('deposits', 0),
    // Nobody says how long the bonds of people still run. Most were made by the state, so all are taken to run as long as its debt does,
    // or to pay the rate of the day as more than half of Brazil's does: then they are like money at the bank.
    own('bonds', bonds === 'bonds run for years' ? known('debt_maturity') : 0),
    // A promise to pay for as long as somebody lives. An account that belongs to the saver is worth what is in it, but nobody tells the two apart.
    own('pensions', ahead),
  ];
  const asked = known('safe_return') + known('owners_ask_for_risk');
  const part = 1 - known('short_of_money_part_of_spending');
  const shortLater = known('becomes_short_of_money');
  const spend = part * known('household_consumption');
  if (missing.size > 0) {
    return { missing: [...missing] };
  }
  // The value of a lower bill belongs to the owners here. Loans set by law and loans in foreign money stay out, as in loansHere.
  const partOfFirms = borrowers
    ? (1 - known('profit_owned_abroad')) * (1 - known('short_of_money_part_of_wealth'))
    : undefined;
  owned.push(...owedOf(country, partOfFirms));
  if (borrowers === 'companies and taxpayers') {
    // This end assumes a later change in taxes. There is no new cash transfer today. The state's book already carries the saving.
    // The part the central bank holds returns to the state but pays the current rate on reserves instead.
    const currency = ownCode(definitionOf(country).money.currency);
    const home = sharesOf(country, 'state_debt_in_currency', currency);
    if (!(home.own + home.dollar + home.euro + home.other > 0)) {
      missing.add('state_debt_in_currency');
    }
    const owed = known('public_debt') * home.own * (1 - known('short_of_money_part_of_income'));
    const central = holdersOf(country).central_bank;
    const floating = central + (1 - central) * known('state_debt_floating');
    owned.push(
      { amount0: -owed * floating, years: 0 },
      { amount0: -owed * (1 - floating), years: known('debt_maturity') },
    );
  }
  if (missing.size) {
    return { missing: [...missing] };
  }
  const toCome = spend / asked - owned.reduce((sum, { amount0 }) => sum + amount0, 0);
  if (toCome < 0) {
    throw new Error(
      `${country.iso3}: people who aren't short of money own more than what they spend is worth, so one of the facts on them is wrong`,
    );
  }
  return {
    setup: {
      owned: [...owned, { amount0: toCome, years: Infinity }],
      asked,
      moves,
      ahead,
      shortLater,
    },
    part,
  };
}

export interface OwnersHereSetup {
  readonly country: Country;
  readonly months: number;
  /** What all households spend at the start, dollars a year. */
  readonly consumption0: number;
  readonly moves: number;
  readonly bonds: NonNullable<NewRules['owners']>;
  readonly borrowers?: NewRules['borrowers'];
}

export interface OwnersHere {
  /** By month, written by `spend`. */
  readonly run: RunOwners;
  /** What they spend more this month than at the start because the rate moved, dollars a year. */
  readonly spend: (month: number, money: Pick<MoneyNow, 'expectedReal'>) => number;
}

export function beginOwnersHere({
  country,
  months,
  consumption0,
  moves,
  bonds,
  borrowers,
}: OwnersHereSetup): OwnersHere {
  const owners = ownersOf(country, moves, bonds, borrowers);
  const run: RunOwners = {
    spending: new Float64Array(months + 1),
    awayAtEnd: new Float64Array(months + 1),
    missing: 'missing' in owners ? owners.missing : [],
  };
  if ('missing' in owners) {
    return { run, spend: () => 0 };
  }
  const plan = beginOwnersSpend(owners.setup);
  return {
    run,
    spend(month, { expectedReal }) {
      if (!expectedReal) {
        return 0;
      }
      const { spending, awayAtEnd, withoutEnd } = plan(expectedReal);
      if (withoutEnd) {
        throw new Error(
          `${country.iso3}, month ${month}: the rate is expected to stay so low that owners would ask for nothing for ever, so nobody can say what they own is worth`,
        );
      }
      // Of what they spent at the start. It doesn't shrink with the jobs that are lost meanwhile.
      const more = (spending - 1) * owners.part * consumption0;
      run.spending[month] = more;
      run.awayAtEnd[month] = awayAtEnd;
      return more;
    },
  };
}
